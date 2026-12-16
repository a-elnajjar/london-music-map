import { Fragment } from 'react'
import { MapContainer, Marker, Polygon, Popup, TileLayer } from 'react-leaflet'
import { divIcon } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { torontoVenuesAdapter } from '../adapters/torontoVenuesAdapter.js'
import { londonVenuesAdapter } from '../adapters/londonVenuesAdapter.js'
import { londonParkingAdapter } from '../adapters/londonParkingAdapter.js'
import { usePlaces } from '../hooks/usePlaces.js'
import { nearestParking } from '../utils/nearest.js'
import './MapView.css'

// Module level so the reference stays stable between renders
const noParkingAdapter = async () => []

const parkingStyle = { color: '#1d4ed8', weight: 2, fillColor: '#3b82f6', fillOpacity: 0.35 }

const venueIcon = divIcon({
  className: 'venue-bubble',
  html: '🎵',
  iconSize: [36, 36],
  iconAnchor: [18, 44],
  popupAnchor: [0, -44],
})

const parkingIcon = divIcon({
  className: 'parking-bubble',
  html: 'P',
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  popupAnchor: [0, -15],
})

function MapView() {
  const city = new URLSearchParams(window.location.search).get('city')

  let adapter
  let parkingAdapter
  let center
  let cityName

  if (city === 'toronto') {
    adapter = torontoVenuesAdapter
    parkingAdapter = noParkingAdapter
    center = [43.6532, -79.3832]
    cityName = 'Toronto'
  } else {
    adapter = londonVenuesAdapter
    parkingAdapter = londonParkingAdapter
    center = [42.9849, -81.2453]
    cityName = 'London'
  }

  const venues = usePlaces(adapter)
  const parking = usePlaces(parkingAdapter)

  if (venues.loading || parking.loading) return <p>Loading map data...</p>
  if (venues.error) return <p>Could not load venues: {venues.error.message}</p>

  return (
    <>
      {parking.error && <p>Could not load parking: {parking.error.message}</p>}
      <MapContainer center={center} zoom={13} style={{ height: '100vh' }}>
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution={`&copy; OpenStreetMap contributors | Venue and parking data: City of ${cityName}`}
        />
        {venues.places.map((place) => {
          const nearest = nearestParking(place, parking.places)
          return (
            <Marker key={place.id} position={[place.lat, place.lng]} icon={venueIcon}>
              <Popup>
                <strong>{place.name}</strong>
                {nearest && (
                  <>
                    <br />
                    Nearest parking: {nearest.place.name}
                    <br />
                    about {nearest.meters} m away
                  </>
                )}
              </Popup>
            </Marker>
          )
        })}
        {parking.places.map((place) => (
          <Fragment key={place.id}>
            {place.polygon && (
              <Polygon positions={place.polygon} pathOptions={parkingStyle}>
                <Popup>{place.name}</Popup>
              </Polygon>
            )}
            <Marker position={[place.lat, place.lng]} icon={parkingIcon}>
              <Popup>{place.name}</Popup>
            </Marker>
          </Fragment>
        ))}
      </MapContainer>
    </>
  )
}

export default MapView
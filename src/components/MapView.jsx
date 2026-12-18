import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import { divIcon } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { torontoVenuesAdapter } from '../adapters/torontoVenuesAdapter.js'
import { londonVenuesAdapter } from '../adapters/londonVenuesAdapter.js'
import { londonParkingAdapter } from '../adapters/londonParkingAdapter.js'
import { torontoParkingAdapter } from '../adapters/torontoParkingAdapter.js'
import ParkingLayer from './ParkingLayer.jsx'
import { usePlaces } from '../hooks/usePlaces.js'
import { nearestParking } from '../utils/nearest.js'
import './MapView.css'

const venueIcon = divIcon({
  className: 'venue-bubble',
  html: '🎵',
  iconSize: [36, 36],
  iconAnchor: [18, 44],
  popupAnchor: [0, -44],
})

function MapView() {
  const city = new URLSearchParams(window.location.search).get('city')

  let adapter
  let parkingAdapter
  let center
  let cityName

  if (city === 'toronto') {
    adapter = torontoVenuesAdapter
    parkingAdapter = torontoParkingAdapter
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
          attribution={`&copy; OpenStreetMap contributors | Venue data: City of ${cityName}`}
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
        <ParkingLayer places={parking.places} />
      </MapContainer>
    </>
  )
}

export default MapView
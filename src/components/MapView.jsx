import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import { divIcon } from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { torontoVenuesAdapter } from '../adapters/torontoVenuesAdapter.js'
import { londonVenuesAdapter } from '../adapters/londonVenuesAdapter.js'
import { usePlaces } from '../hooks/usePlaces.js'
import './MapView.css'

function MapView() {
  const city = new URLSearchParams(window.location.search).get('city')

  let adapter
  let center
  let cityName

  if (city === 'toronto') {
    adapter = torontoVenuesAdapter
    center = [43.6532, -79.3832]
    cityName = 'Toronto'
  } else {
    adapter = londonVenuesAdapter
    center = [42.9849, -81.2453]
    cityName = 'London'
  }

  const { places, loading, error } = usePlaces(adapter)

  if (loading) return <p>Loading venues...</p>
  if (error) return <p>Could not load venues: {error.message}</p>

    const venueIcon = divIcon({
    className: 'venue-bubble',
    html: '🎵',
    iconSize: [36, 36],
    iconAnchor: [18, 44],   
    popupAnchor: [0, -44], 
  })

  return (
    <MapContainer center={center} zoom={13} style={{ height: '100vh' }}>
      
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution={`&copy; OpenStreetMap contributors | Venue data: City of ${cityName}`}
      />
      {places.map((place) => (
          <Marker key={place.id} position={[place.lat, place.lng]} icon={venueIcon}>
          <Popup>{place.name}</Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}

export default MapView
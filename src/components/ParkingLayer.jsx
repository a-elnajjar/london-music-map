import { Fragment, useState } from 'react'
import { Marker, Polygon, Popup, Tooltip, useMap, useMapEvents } from 'react-leaflet'
import { divIcon } from 'leaflet'
import ParkingLegend from './ParkingLegend.jsx'
import { getAccessColor, getAccessLabel } from '../utils/parkingAccess.js'

// The map starts at zoom 13. Parking only appears once the user zooms in to here.
const MIN_PARKING_ZOOM = 15

// One marker icon per colour, built once, since many lots share a colour
const iconCache = {}
function getParkingIcon(color) {
  iconCache[color] ??= divIcon({
    className: 'parking-marker',
    html: `<span class="parking-dot" style="background:${color};border-color:${color}">P</span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -15],
  })
  return iconCache[color]
}

// Many lots have no access or fee tag, so say "unknown" instead of guessing
function describe(place) {
  const access = getAccessLabel(place)
  const fee = place.fee === 'yes' ? 'Paid' : place.fee === 'no' ? 'Free' : 'Fee unknown'
  return `${place.name} · ${access} · ${fee}`
}

// Must be rendered inside a MapContainer, because it reads the map's zoom
function ParkingLayer({ places }) {
  const map = useMap()
  const [zoom, setZoom] = useState(map.getZoom())

  useMapEvents({ zoomend: () => setZoom(map.getZoom()) })

  if (zoom < MIN_PARKING_ZOOM) return null

  return (
    <>
      <ParkingLegend />
      {places.map((place) => {
        const color = getAccessColor(place)
        return (
          <Fragment key={place.id}>
            {place.polygon && (
              <Polygon
                positions={place.polygon}
                pathOptions={{ color, weight: 2, fillColor: color, fillOpacity: 0.35 }}
              >
                <Popup>{describe(place)}</Popup>
                <Tooltip className="parking-tooltip" sticky>{describe(place)}</Tooltip>
              </Polygon>
            )}
            {/* A lot with a shape shows its text on the shape, so the marker lets the
                mouse through. That way one hover gives one tooltip, not two. */}
            <Marker
              position={[place.lat, place.lng]}
              icon={getParkingIcon(color)}
              interactive={!place.polygon}
            >
              {!place.polygon && (
                <>
                  <Popup>{describe(place)}</Popup>
                  <Tooltip className="parking-tooltip" sticky>{describe(place)}</Tooltip>
                </>
              )}
            </Marker>
          </Fragment>
        )
      })}
    </>
  )
}

export default ParkingLayer

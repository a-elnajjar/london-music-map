import { ACCESS_GROUPS } from '../utils/parkingAccess.js'

// A fixed box in the corner of the map. Render it inside a MapContainer.
function ParkingLegend() {
  return (
    <div className="parking-legend">
      <strong>Parking access</strong>
      {ACCESS_GROUPS.map((group) => (
        <div key={group.key} className="parking-legend-row">
          <span className="parking-legend-swatch" style={{ background: group.color }} />
          {group.label}
        </div>
      ))}
    </div>
  )
}

export default ParkingLegend

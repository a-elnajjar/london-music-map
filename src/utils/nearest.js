import { distance, point } from '@turf/turf'

// Finds the parking place closest to a venue, in a straight line.
// Returns { place, meters }, or null when there is no parking to compare.
export function nearestParking(venue, parkingPlaces) {
  if (parkingPlaces.length === 0) return null

  // Turf takes [lng, lat], the opposite order to Leaflet
  const from = point([venue.lng, venue.lat])

  let best = null
  for (const place of parkingPlaces) {
    const km = distance(from, point([place.lng, place.lat]))
    if (best === null || km < best.km) {
      best = { place, km }
    }
  }

  return { place: best.place, meters: Math.round(best.km * 1000) }
}

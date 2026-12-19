export function createGeoJsonAdapter({
  url,
  idPrefix,
  source,
  type,
  getName,
  getId,
  filter = () => true,
   getExtras = () => ({}),
}) {
  return async function () {
    const response = await fetch(url)
    // check response
    if (!response.ok) {
      throw new Error(`Request for ${source} ${type} data failed (${response.status})`)
    }
    // parse JSON next
    const data = await response.json()
    // check features
    if (!data || !Array.isArray(data.features)) {
      throw new Error('Response was not a valid GeoJSON feature collection')
    }
    // map features to usable objects
    return data.features.flatMap((feature, index) => {
      const properties = feature.properties ?? {}
      const coordinates = getPoint(feature.geometry)

      if (!filter(properties) || !Array.isArray(coordinates) || coordinates.length < 2) {
        return []
      }

      const lng = Number(coordinates[0])
      const lat = Number(coordinates[1])
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return []
      }

      const rawName = getName(properties)
      const name =
        typeof rawName === 'string' && rawName.trim() ? rawName.trim() : `Unnamed ${type}`
      const identifier = getId(properties) ?? feature.id ?? index

      const polygon = getPolygon(feature.geometry)

      return {
        id: `${idPrefix}-${identifier}`,
        name,
        type,
        lat,
        lng,
        ...(polygon && { polygon }),
        source,
        ...getExtras(properties),
      }
    })
  }
}

// Returns [lng, lat], or null if the geometry has no usable position.
// For a polygon this is the average of the outer ring's corners.
function getPoint(geometry) {
  if (geometry?.type === 'Point') return geometry.coordinates
  if (geometry?.type === 'MultiPoint') return geometry.coordinates?.at(0)
  if (geometry?.type === 'Polygon') return averageOf(geometry.coordinates?.at(0))
  return null
}
// Average of ring corners for polygon center
function averageOf(ring) {
  if (!Array.isArray(ring) || ring.length === 0) return null
  // GeoJSON rings repeat the first corner at the end, so skip the last one
  const corners = ring.slice(0, -1)
  const lng = corners.reduce((sum, corner) => sum + Number(corner.at(0)), 0) / corners.length
  const lat = corners.reduce((sum, corner) => sum + Number(corner.at(1)), 0) / corners.length


  return [lng, lat]
}

// Returns rings of [lat, lng] for Leaflet, or null if the geometry isn't a polygon
function getPolygon(geometry) {
  if (geometry?.type !== 'Polygon') return null
    return geometry.coordinates.map((ring) => ring.map(([lng, lat]) => [lat, lng]))
}




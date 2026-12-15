export function createGeoJsonAdapter({
  url,
  idPrefix,
  source,
  type,
  getName,
  getId,
  filter = () => true,
}) {
  return async function () {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`Request for ${source} ${type} data failed (${response.status})`)
    }

    const data = await response.json()

    if (!data || !Array.isArray(data.features)) {
      throw new Error('Response was not a valid GeoJSON feature collection')
    }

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

      return {
        id: `${idPrefix}-${identifier}`,
        name,
        type,
        lat,
        lng,
        source,
      }
    })
  }
}

// Returns [lng, lat], or null if the geometry isn't a point
function getPoint(geometry) {
  if (geometry?.type === 'Point') return geometry.coordinates
  if (geometry?.type === 'MultiPoint') return geometry.coordinates?.[0]
  return null
}




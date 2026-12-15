export function createGeoJsonAdapter({ url, idPrefix, source, type, getName, getId }) {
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
      const coordinates = feature.geometry?.coordinates

      if (
        feature.geometry?.type !== 'Point' ||
        !Array.isArray(coordinates) ||
        coordinates.length < 2
      ) {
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
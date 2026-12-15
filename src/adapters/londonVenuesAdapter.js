const VENUE_URL =
  'https://opendata.london.ca/api/download/v1/items/4165357c57ab44b0ac671fff0884d696/geojson?layers=10'

export async function londonVenuesAdapter() {
  const response = await fetch(VENUE_URL)
  if (!response.ok) {
    throw new Error(`Venue request failed (${response.status})`)
  }

  const data = await response.json()

  if (!data || !Array.isArray(data.features)) {
    throw new Error('Venue response was not a valid GeoJSON feature collection')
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

    const name =
      typeof properties.Name === 'string' && properties.Name.trim()
        ? properties.Name.trim()
        : 'Unnamed venue'
    const identifier = properties.OBJECTID ?? feature.id ?? index

    return {
      id: `london-venue-${identifier}`,
      name,
      type: 'venue',
      lat,
      lng,
      source: 'london-open-data',
    }
  })
}

import { createGeoJsonAdapter } from './geoJsonAdapter.js'
const VENUE_URL =
  'https://opendata.london.ca/api/download/v1/items/4165357c57ab44b0ac671fff0884d696/geojson?layers=10'
// London venues data
export const londonVenuesAdapter = createGeoJsonAdapter({
  url: VENUE_URL,
  idPrefix: 'london-venue',
  source: 'london-open-data',
  type: 'venue',
  getName: (properties) => properties.Name,
  getId: (properties) => properties.GIS_ID ?? properties.OBJECTID,
})
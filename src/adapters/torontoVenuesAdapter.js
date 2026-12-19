import { createGeoJsonAdapter } from './geoJsonAdapter.js'
// Toronto venues data
export const torontoVenuesAdapter = createGeoJsonAdapter({
  url: `${import.meta.env.BASE_URL}data/toronto-music.geojson`,
  idPrefix: 'toronto-venue',
  source: 'toronto-open-data',
  type: 'venue',
  getName: (properties) => properties.NAME,
  getId: (properties) => properties._id,
  filter: (properties) =>
    ['Music Venues', 'Multiuse Venues'].includes(properties.CATEGORY),
})
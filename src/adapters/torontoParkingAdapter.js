import { createGeoJsonAdapter } from './geoJsonAdapter.js'

// OpenStreetMap amenity=parking (lots and garages), bundled as a snapshot.
// Data © OpenStreetMap contributors, ODbL.
export const torontoParkingAdapter = createGeoJsonAdapter({
  url: `${import.meta.env.BASE_URL}data/toronto-parking-osm.geojson`,
  idPrefix: 'toronto-parking',
  source: 'openstreetmap',
  type: 'parking',
  getName: (properties) => properties.name,
  getId: (properties) => properties.id,
  getExtras: (properties) => ({ access: properties.access, fee: properties.fee })
})

import { createGeoJsonAdapter } from './geoJsonAdapter.js'

// Off Street Parking layer: the City's municipal lots, as polygons
export const londonParkingAdapter = createGeoJsonAdapter({
  url: `${import.meta.env.BASE_URL}london-parking-lots.geojson`,
  idPrefix: 'london-parking',
  source: 'london-gis',
  type: 'parking',
  getName: (properties) => properties.LotName,
  getId: (properties) => properties.OBJECTID,
})

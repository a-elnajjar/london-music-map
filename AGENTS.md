# Agent instructions

## Project

This is a React and Leaflet practice project showing live music venues in London, Ontario, with Toronto as an additional city. See [README.md](README.md) for the current features, data sources, limitations, and roadmap.

## Current implementation

- `src/components/MapView.jsx` selects the city from the `city` URL parameter, fetches places, and renders venue markers on an OpenStreetMap tile layer.
- `src/adapters/geoJsonAdapter.js` converts GeoJSON features to the shared place shape and swaps `[lng, lat]` to `lat`/`lng`.
- `src/adapters/londonVenuesAdapter.js` loads London venue data from the City's GeoJSON endpoint.
- `src/adapters/londonParkingAdapter.js` loads bundled London municipal parking-lot polygons and markers.
- `src/adapters/torontoVenuesAdapter.js` loads `public/toronto-music.geojson` and filters its venue categories.
- `src/hooks/usePlaces.js` manages the loading, data, and error state.
- `src/utils/nearest.js` uses Turf.js to estimate the nearest London parking lot for each venue.
- Venue search and the planned venue list are not implemented.

## Development

The project already exists; do not run `npm create vite`.

```bash
npm install
npm run dev
npm run lint
npm run build
```

There is no test runner configured.

## Conventions and constraints

- Use JavaScript and follow the existing single-quote style.
- Keep each React component in its own PascalCase `.jsx` file and default-export it.
- Keep data-source specifics in adapters; map components should consume the shared place shape.
- Preserve visible City of London data and OpenStreetMap attribution.
- Keep loading and error states explicit when fetching.
- GeoJSON coordinates are `[lng, lat]`; Leaflet positions are `[lat, lng]`.
- Treat the bundled London parking GeoJSON as unverified; do not add live availability or pricing until the source and fields are confirmed. Confirm permission with the City's open data team before redistribution or publication.
- The Toronto dataset's source and licence have not yet been verified; do not imply otherwise.
- Keep changes small and explain meaningful implementation choices. This is a learning project.

# Agent instructions

## Project

This is a React and Leaflet practice project showing live music venues in London, Ontario, with Toronto as an additional city. See [README.md](README.md) for the current features, data sources, limitations, and roadmap.

## Current implementation

- `src/components/MapView.jsx` selects Toronto only when the `city` URL parameter is `toronto` (otherwise London), fetches places, and renders the map, markers, and popups on an OpenStreetMap tile layer.
- `src/adapters/geoJsonAdapter.js` converts GeoJSON features to the shared place shape and swaps `[lng, lat]` to `lat`/`lng`. An optional `getExtras` option copies extra source fields (parking `access` and `fee`) onto the place.
- `src/adapters/londonVenuesAdapter.js` loads London venue data from the City's GeoJSON endpoint.
- `src/adapters/londonParkingAdapter.js` loads the bundled OpenStreetMap parking snapshot (`public/data/london-parking-osm.geojson`) as polygons and representative markers.
- `src/adapters/torontoParkingAdapter.js` loads the bundled downtown Toronto OpenStreetMap parking snapshot (`public/data/toronto-parking-osm.geojson`) the same way.
- `src/adapters/torontoVenuesAdapter.js` loads `public/data/toronto-music.geojson` and filters to the `Music Venues` and `Multiuse Venues` categories.
- `src/hooks/usePlaces.js` manages the loading, data, and error state.
- `src/components/ParkingLayer.jsx` draws parking polygons and markers inside the map, only from zoom level 15, coloured by access, with hover and tap text for access and fee. `src/components/ParkingLegend.jsx` is its colour key.
- `src/utils/parkingAccess.js` holds the rules mapping an OpenStreetMap `access` tag to a label and a colour group (public, restricted, unknown). Change it there so the map, text, and legend stay in step.
- `src/utils/nearest.js` uses Turf.js to compare each venue to parking markers and estimate the straight-line distance to the closest one. Polygon marker positions average the outer-ring corners, so this is not a route distance or distance to a lot boundary.
- Venue search and a synchronized venue list are not implemented.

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
- The London and Toronto parking GeoJSON files are crowd-sourced OpenStreetMap snapshots (ODbL; keep the OpenStreetMap attribution). Do not add live availability or pricing; most lots have no `fee` tag. Treat a missing `access` tag as unknown, not public. Parking features need a `properties.id`.
- Toronto's open data server does not allow browser requests (no CORS headers), so keep the Toronto files bundled instead of fetching them at runtime.
- The Toronto venue dataset's source and licence have not yet been verified; do not imply otherwise. It resembles the City of Toronto “Music Venues, Spaces, Studios & Stores” dataset, but that is unconfirmed.
- Keep changes small and explain meaningful implementation choices. This is a learning project.

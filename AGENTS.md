# AGENTS.md

## Project

London Live Music & Parking Map: a React app showing live music venues in London, Ontario on a Leaflet map, with nearby City parking. It is a practice project. [README.md](README.md) holds the full spec: features by version, data sources, and the acceptance checklist.

## Current state

The app is still at the starting stage, with small practice components in `src/`. The map, adapters, hooks and utils described in the README do not exist yet, and Leaflet, React Leaflet and Turf.js are not installed.

## Commands

The project already exists, so skip `npm create vite` from the README.

- `npm install`: install dependencies
- `npm run dev`: start the dev server (usually http://localhost:5173)
- `npm run build`: production build
- `npm run lint`: lint with oxlint
- `npm run preview`: serve the production build

No test runner is set up.

When the map work starts: `npm install leaflet react-leaflet @turf/turf`, and import `leaflet/dist/leaflet.css`.

## Stack

Vite, React 19, plain JavaScript (TypeScript is a Version 3 item). Data fetching uses `fetch`. No API keys or accounts.

## Architecture

Each data source has an adapter that converts its data into one shared shape. Map components only know that shape, so a new source needs a new adapter and no map changes.

```js
// Place
{
  id: string,        // unique, e.g. "london-venue-56"
  name: string,
  type: "venue" | "parking",
  lat: number,
  lng: number,
  isFree?: boolean,  // parking only
  source: string     // e.g. "london-open-data"
}
```

Planned layout:

- `src/adapters/`: `londonVenuesAdapter.js`, `londonParkingAdapter.js`
- `src/components/`: `MapView`, `VenueLayer`, `ParkingLayer`, `VenueList`, `SearchBox`
- `src/hooks/usePlaces.js`
- `src/utils/nearest.js`: closest parking lot, using Turf.js

## Conventions

- One component per file, default export.
- Component names and filenames are PascalCase and match, with the `.jsx` extension.
- Show a loading message while fetching and an error message on failure.

## Data gotchas

- GeoJSON coordinates are `[lng, lat]`; Leaflet expects `[lat, lng]`. Swap in the adapter.
- Venue data was last edited in 2016, so some venues may have closed. Two "Lodge 1205" entries share a location.
- The parking layer and its fields are not confirmed yet. Inspect the service before writing the adapter.
- The parking service is not on the open data portal. Check with the City's open data team before publishing.
- Keep the City of London and OpenStreetMap attribution visible.

## Working with the owner

This is a learning project, and the README states that all logic is written or reviewed by hand. Keep changes small and explain them.

# London Live Music & Parking Map

A small React web app that shows live music venues in London, Ontario on an interactive map, along with nearby City parking. Click a venue to see its details and the closest parking lot.

Built as a practice project with the City of London's open data, React, and Leaflet.

**Live demo:** [London](https://a-elnajjar.github.io/london-music-map/) · [Toronto](https://a-elnajjar.github.io/london-music-map/?city=toronto)

---

## Features

### Version 1 (MVP)
- Interactive map of London, Ontario (drag, zoom)
- Live music venues shown as pins
- Click a pin to see the venue name in a popup
- Loading message while data is fetched
- Error message if data fails to load

### Version 2
- Parking lots shown as a second layer, in a different colour
- Free lots highlighted in green
- Toggle to show or hide each layer
- Click a venue to see the closest parking lot and its distance

### Version 3 (nice to have)
- Search box to find a venue by name
- Side list of venues that stays in sync with the map (click an item to zoom to its pin)
- "Near me" button that zooms to the closest venue
- Works well on a phone screen
- Converted to TypeScript

---

## Tech stack

| Part | Tool |
|---|---|
| Build tool | Vite |
| UI | React |
| Map | Leaflet + React Leaflet |
| Base map tiles | OpenStreetMap (no API key) |
| Geo calculations | Turf.js (distance, point-in-polygon) |
| Data fetching | `fetch` (later: TanStack Query) |
| Language | JavaScript first, TypeScript later |
| Hosting | Netlify or GitHub Pages |

No API keys or accounts are needed.

---

## Data sources

### Live Music Venues (City of London Open Data)
- Portal: https://opendata.london.ca/
- GeoJSON: https://opendata.london.ca/api/download/v1/items/4165357c57ab44b0ac671fff0884d696/geojson?layers=10
- 55 point features. Fields: `OBJECTID`, `Name`, `GIS_ID`, `LastEditDate`
- Licence: City of London Open Data Terms of Use

**Known issues**
- All entries were last edited in 2016, so some venues may have closed.
- "London Lodge 1205" and "Moose Lodge 1205" share the same location (likely a duplicate).
- No address, website or hours, only name and location.

### Parking (City of London map service)
- Service: https://maps.london.ca/server/rest/services/Parking/MapServer
- Tracks on-street and off-street parking and master meter locations.
- Supports GeoJSON queries.
- **To confirm:** which layer holds the lots, and what fields it has.
- **Licence note:** this service is public but not listed on the open data portal. Fine for local practice. Check with the City's open data team before publishing.

### Free parking info (manual)
From https://london.ca/parking-lot-information:
- Old East Village Lots 1 and 2: free from 7 a.m. to 11 p.m.
- Two hours of free on-street parking on Saturdays in the Richmond Row, Downtown, Midtown and Old East Village areas

---

## Architecture

The app uses an **adapter pattern** so each data source is converted into one shared shape. The map only knows about that shape, so adding a new city or a new data source means writing one new adapter, with no changes to the map.

```
City data (GeoJSON / REST)
        │
        ▼
   Adapter (one per source)
        │
        ▼
  Shared shape: Place[]
        │
        ▼
   Map components
```

### Shared data shape

```js
// Place
{
  id: string,          // unique, e.g. "london-venue-56"
  name: string,
  type: "venue" | "parking",
  lat: number,
  lng: number,
  isFree?: boolean,    // parking only
  source: string       // e.g. "london-open-data"
}
```

### Adapters
- `londonVenuesAdapter`: fetches the venues GeoJSON and returns `Place[]`
- `londonParkingAdapter`: fetches parking lots and returns `Place[]`

Note: GeoJSON coordinates are `[lng, lat]`, but Leaflet expects `[lat, lng]`. The adapter handles the swap.

---

## Project structure

```
src/
  adapters/
    londonVenuesAdapter.js
    londonParkingAdapter.js
  components/
    MapView.jsx
    VenueLayer.jsx
    ParkingLayer.jsx
    VenueList.jsx
    SearchBox.jsx
  hooks/
    usePlaces.js
  utils/
    nearest.js        // closest parking lot using Turf.js
  App.jsx
  main.jsx
```

---

## Getting started

```bash
npm create vite@latest london-music-map -- --template react
cd london-music-map
npm install leaflet react-leaflet @turf/turf
npm run dev
```

Remember to import Leaflet's CSS:

```js
import "leaflet/dist/leaflet.css";
```

---

## Acceptance checklist

- [ ] Map loads centred on London, Ontario
- [ ] All venues appear as pins
- [ ] Clicking a pin shows the venue name
- [ ] A loading message shows while fetching
- [ ] An error message shows if the fetch fails
- [ ] Parking layer shows in a different colour
- [ ] Free lots are green
- [ ] Clicking a venue shows the closest parking lot and distance
- [ ] Layers can be toggled on and off
- [ ] Layout works on a phone screen

---

## Attribution

- Venue data: City of London Open Data, used under the City's Terms of Use. This project is not affiliated with or endorsed by the City of London.
- Map tiles: © OpenStreetMap contributors

---

## AI use

GitHub Copilot was used for boilerplate and IntelliSense. All logic was written or reviewed by hand, and every AI suggestion was read and tested before being kept.

---

## Licence

MIT

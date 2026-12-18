# London Live Music Map

A React app that displays live music venues on an OpenStreetMap-based map. London, Ontario is the default city; Toronto venues are also available.

**Live demo:** [London](https://a-elnajjar.github.io/london-music-map/) · [Toronto](https://a-elnajjar.github.io/london-music-map/?city=toronto)

## Current features

- Interactive Leaflet map with venue markers and name popups
- Loading and fetch-error messages
- London venues loaded from the City of London's GeoJSON service
- London parking-lot boundaries and markers from a bundled OpenStreetMap snapshot
- London venue popups show the closest parking marker's straight-line distance, calculated with Turf.js
- Toronto venues loaded from a bundled GeoJSON file, filtered to Music Venues and Multiuse Venues
- City selection through the `city` URL parameter; any value other than `toronto` shows London
- OpenStreetMap attribution (map tiles and parking data) and City of London venue-data attribution shown on the map

Venue search, a synchronized venue list, geolocation, and TypeScript are not implemented yet.

## Tech stack

| Part | Tool |
|---|---|
| Build tool | Vite |
| UI | React 19 |
| Map | Leaflet and React Leaflet |
| Base map tiles | OpenStreetMap |
| Data fetching | `fetch` |
| Geospatial calculations | Turf.js |
| Language | JavaScript |
| Hosting | GitHub Pages |

No API keys are needed.

## Data sources and limitations

### London venues

- City of London Open Data portal: <https://opendata.london.ca/>
- GeoJSON: <https://opendata.london.ca/api/download/v1/items/4165357c57ab44b0ac671fff0884d696/geojson?layers=10>
- The dataset is documented as containing 55 point features with `OBJECTID`, `Name`, `GIS_ID`, and `LastEditDate` fields.
- The source data was last edited in 2016, so some venues may have closed. “London Lodge 1205” and “Moose Lodge 1205” share a location.
- No venue address, website, or opening hours are currently shown.
- Use is subject to the City of London's Open Data Terms of Use.

### Toronto venues

- Bundled in `public/data/toronto-music.geojson`, so the app does not fetch Toronto data from a remote service.
- The adapter includes records in the `Music Venues` and `Multiuse Venues` categories.
- Confirm and document the dataset's source and licence before redistribution or publication.

### Parking

- Source: OpenStreetMap features tagged `amenity=parking`, inside the box 42.93,-81.35 to 43.03,-81.15 (most of London, Ontario).
- Bundled as a snapshot at `public/data/london-parking-osm.geojson`, taken from the Overpass API on 2026-12-18. The app does not call Overpass at runtime because the public server is shared, rate-limited, and sometimes unavailable.
- The snapshot has 2,680 features (2,664 polygons and 16 points), including private and customer-only lots. Only 84 have a name, so most show as “Unnamed parking”.
- Some features have `fee`, `access`, `parking`, or `capacity` tags. They are saved in the file but not shown, and free versus paid is not known for most lots.
- The data is crowd-sourced, so it may be incomplete or out of date. It is licensed under the ODbL and requires the “© OpenStreetMap contributors” credit.
- To refresh the snapshot, re-run an Overpass query for `amenity=parking` in the box above with `out geom tags;`, convert the result to GeoJSON, and replace the file. Overpass rejects requests without a User-Agent (HTTP 406).
- The adapter renders polygon boundaries and a representative marker for each lot. For polygons, the marker position is the average of the outer ring's corners.
- The app compares each London venue with these representative markers and shows the closest marker's straight-line distance in metres. This is an estimate, not a walking/driving route or distance to the lot boundary. Because private lots are included, the closest lot may not be open to the public.
- Parking availability and pricing are not included. The City's parking information is at <https://london.ca/parking-lot-information>.

## Architecture

Each city's GeoJSON adapter converts its data into a shared place shape. The map renders those places without depending on each source's field names.

```text
City data (GeoJSON)
        |
        v
City adapter -> usePlaces -> MapView -> nearestParking (Turf.js)
        |
        v
Shared Place objects
```

```js
{
  id: string,
  name: string,
  type: "venue" | "parking",
  lat: number,
  lng: number,
  polygon?: Array<Array<[number, number]>>,
  source: string
}
```

GeoJSON point coordinates are `[lng, lat]`; Leaflet positions are `[lat, lng]`. The shared GeoJSON adapter performs this conversion and skips unsupported or invalid geometries/coordinates.

## Project structure

```text
src/
  adapters/
    geoJsonAdapter.js
    londonVenuesAdapter.js
    londonParkingAdapter.js
    torontoVenuesAdapter.js
  components/
    MapView.jsx
    MapView.css
  hooks/
    usePlaces.js
  utils/
    nearest.js
  App.jsx
  main.jsx
public/
  data/
    london-parking-osm.geojson
    toronto-music.geojson
```

## Getting started

The repository is already set up; do not scaffold a new Vite project.

```bash
npm install
npm run dev
```

Other project commands:

```bash
npm run lint
npm run build
npm run preview
```

Leaflet's stylesheet is imported by `src/components/MapView.jsx`.

## Roadmap

- [ ] Confirm the Toronto dataset's source and licence
- [ ] Filter the parking snapshot to public lots (drop `access=private` and similar) and show `fee` when it is tagged
- [ ] Add a repeatable script to refresh the parking snapshot
- [ ] Add live parking availability or pricing only after its fields are verified
- [ ] Add layer toggles
- [ ] Add venue search, a synchronized venue list, and a “near me” action
- [ ] Improve the mobile layout
- [ ] Consider TypeScript after the JavaScript version is established

## Attribution

- London venue data: City of London Open Data, used subject to its Terms of Use. This project is not affiliated with or endorsed by the City of London.
- Map tiles: © OpenStreetMap contributors.
- London parking data: © OpenStreetMap contributors, available under the Open Database Licence (ODbL).
- Toronto dataset attribution and licence still need verification.

## AI use

GitHub Copilot was used for boilerplate and IntelliSense. Review and test AI-generated suggestions before keeping them.

## Licence

MIT

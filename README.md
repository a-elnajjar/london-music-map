# London Live Music Map

A React app that displays live music venues on an OpenStreetMap-based map. London, Ontario is the default city; Toronto venues are also available.

**Live demo:** [London](https://a-elnajjar.github.io/london-music-map/) · [Toronto](https://a-elnajjar.github.io/london-music-map/?city=toronto)

## Current features

- Interactive Leaflet map with venue markers and name popups
- Loading and fetch-error messages
- London venues loaded from the City of London's GeoJSON service
- Parking-lot boundaries and markers from bundled OpenStreetMap snapshots (London and downtown Toronto), shown from zoom level 15
- Parking coloured by access (public, restricted, unknown) with a legend, and hover text showing access and fee
- Venue popups show the closest parking marker's straight-line distance, calculated with Turf.js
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
- The City of Toronto's open data server does not send CORS headers, so a browser cannot fetch the dataset directly from this app. Keep it bundled unless you add a proxy.
- The file looks like the City's “Music Venues, Spaces, Studios & Stores” dataset (“Music Locations - 4326”, listed under the Open Government Licence – Toronto), but this has not been confirmed.
- The adapter includes records in the `Music Venues` and `Multiuse Venues` categories.
- Confirm and document the dataset's source and licence before redistribution or publication.

### Parking

Parking comes from OpenStreetMap features tagged `amenity=parking`, bundled as snapshots taken from the Overpass API on 2026-12-18. The app does not call Overpass at runtime because the public server is shared, rate-limited, and sometimes unavailable.

| City | File | Area | Features |
|---|---|---|---|
| London | `public/data/london-parking-osm.geojson` | 42.93,-81.35 to 43.03,-81.15 (most of the city) | 2,680 (2,664 polygons, 16 points), 84 named |
| Toronto | `public/data/toronto-parking-osm.geojson` | 43.62,-79.44 to 43.69,-79.34 (downtown only, to keep the map fast) | 1,768 (1,409 polygons), 135 named |

- Most lots are unnamed and show as “Unnamed parking”. Venues outside the Toronto box have no nearby parking data.
- The snapshots include private and customer-only lots. Multipolygon relations are not included, and the adapter cannot draw `MultiPolygon` shapes, so some large lots and garages are missing and the closest lot shown may not be the real closest.
- The adapters pass each lot's `access` and `fee` tags to the map (see `getExtras` in `src/adapters/geoJsonAdapter.js`). Parking is hidden below zoom level 15. Lots are coloured green (public: `yes`, `permissive`), red (restricted: `private`, `customers`, `destination`, `permit`, `designated`, `delivery`, `no`), or grey (unknown), with a legend. Hovering or tapping a lot shows its name, access, and fee. The rules are in `src/utils/parkingAccess.js`.
- About half the lots have no `access` tag, and most have no `fee` tag, so many show as unknown. Do not treat unknown as public or free.
- The adapter renders polygon boundaries and a representative marker for each lot. For polygons, the marker position is the average of the outer ring's corners.
- The app compares each venue with these markers and shows the closest marker's straight-line distance in metres. This is an estimate, not a walking/driving route or distance to the lot boundary. Because private lots are included, the closest lot may not be open to the public.
- The data is crowd-sourced, so it may be incomplete or out of date. It is licensed under the ODbL and requires the “© OpenStreetMap contributors” credit.
- To refresh a snapshot, run an Overpass query for `amenity=parking` in the box above with `out geom tags;`, convert the result to GeoJSON (ways become closed `Polygon`s, nodes become `Point`s), and replace the file. Every feature needs `properties.id` (for example `way-123`), because the adapters use it as the place id, and the fields `name`, `access`, and `fee` where tagged. Overpass rejects requests without a User-Agent (HTTP 406), and the main server is sometimes busy, so a mirror may be needed.
- Parking availability and pricing are not included. The City of London's parking information is at <https://london.ca/parking-lot-information>.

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
  access?: string, // parking: OpenStreetMap access tag
  fee?: string, // parking: OpenStreetMap fee tag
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
    torontoParkingAdapter.js
  components/
    MapView.jsx
    MapView.css
    ParkingLayer.jsx
    ParkingLegend.jsx
  hooks/
    usePlaces.js
  utils/
    nearest.js
    parkingAccess.js
  App.jsx
  main.jsx
public/
  data/
    london-parking-osm.geojson
    toronto-music.geojson
    toronto-parking-osm.geojson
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
- [ ] Keep “nearest parking” to public and unknown lots, and consider dropping private lots from the snapshots
- [ ] Include multipolygon parking relations and draw `MultiPolygon` shapes
- [ ] Add a repeatable script to refresh the parking snapshot
- [ ] Add live parking availability or pricing only after its fields are verified
- [ ] Add layer toggles
- [ ] Add venue search, a synchronized venue list, and a “near me” action
- [ ] Improve the mobile layout
- [ ] Consider TypeScript after the JavaScript version is established

## Attribution

- London venue data: City of London Open Data, used subject to its Terms of Use. This project is not affiliated with or endorsed by the City of London.
- Map tiles: © OpenStreetMap contributors.
- Parking data (London and Toronto): © OpenStreetMap contributors, available under the Open Database Licence (ODbL).
- Toronto dataset attribution and licence still need verification.

## AI use

GitHub Copilot was used for boilerplate and IntelliSense. Review and test AI-generated suggestions before keeping them.

## Licence

MIT

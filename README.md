# London Live Music Map

A React app that displays live music venues on an OpenStreetMap-based map. London, Ontario is the default city; Toronto venues are also available.

**Live demo:** [London](https://a-elnajjar.github.io/london-music-map/) · [Toronto](https://a-elnajjar.github.io/london-music-map/?city=toronto)

## Current features

- Interactive Leaflet map with venue markers and name popups
- Loading and fetch-error messages
- London venues loaded from the City of London's GeoJSON service
- London parking boundaries and markers with name popups from a bundled, unverified GeoJSON file
- Toronto venues loaded from a bundled GeoJSON file, filtered to Music Venues and Multiuse Venues
- City selection through the `city` URL parameter; any value other than `toronto` shows London
- OpenStreetMap tile and venue-data attribution shown on the map

Venue search, a synchronized venue list, geolocation, and TypeScript are not implemented yet.

## Tech stack

| Part | Tool |
|---|---|
| Build tool | Vite |
| UI | React 19 |
| Map | Leaflet and React Leaflet |
| Base map tiles | OpenStreetMap |
| Data fetching | `fetch` |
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

- Bundled in `public/toronto-music.geojson`, so the app does not fetch Toronto data from a remote service.
- The adapter includes records in the `Music Venues` and `Multiuse Venues` categories.
- Confirm and document the dataset's source and licence before redistribution or publication.

### Parking

The app currently displays bundled parking data, but its source, service layer, and fields have not been verified. The City parking service is <https://maps.london.ca/server/rest/services/Parking/MapServer>. Confirm the data and permission with the City's open data team before publishing it.

The City lists time-limited free parking information at <https://london.ca/parking-lot-information>. Parking rules can change; verify current details before displaying them.

## Architecture

Each city's GeoJSON adapter converts its data into a shared place shape. The map renders those places without depending on each source's field names.

```text
City data (GeoJSON)
        |
        v
City adapter -> usePlaces -> MapView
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
  isFree?: boolean, // planned for parking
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
    torontoVenuesAdapter.js
  components/
    MapView.jsx
    MapView.css
  hooks/
    usePlaces.js
  App.jsx
  main.jsx
public/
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
- [ ] Inspect and confirm the City parking service's layer, fields, and permission to use
- [ ] Add parking markers and free-parking details once the source is verified
- [ ] Add layer toggles and nearest-parking details
- [ ] Add venue search, a synchronized venue list, and a “near me” action
- [ ] Improve the mobile layout
- [ ] Consider TypeScript after the JavaScript version is established

## Attribution

- London venue data: City of London Open Data, used subject to its Terms of Use. This project is not affiliated with or endorsed by the City of London.
- Map tiles: © OpenStreetMap contributors.
- Toronto dataset attribution and licence still need verification.

## AI use

GitHub Copilot was used for boilerplate and IntelliSense. Review and test AI-generated suggestions before keeping them.

## Licence

MIT

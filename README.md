# Service Directory

https://dew613.github.io/JBAServiceDirectory/

A searchable directory of services, departments, and locations. Intended for internal use. Staff can search or tap a quick filter to find a service, narrow by department, and see matching locations as a list and a map side by side.

Live data lives in [`/data`](./data). If you're the one keeping that up to date, read [`STAFF-GUIDE.md`](./STAFF-GUIDE.md)

If you just want to know how to use the site itself, that's [`VISITOR-GUIDE.md`](./VISITOR-GUIDE.md).

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- react-leaflet + OpenStreetMap for the map (no API key needed)
- Data: three JSON files, no database

I went with a static JSON data layer on purpose because it meant no backend to keep running, and deploys are just a `git push`. 

## Running it locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

## Project layout

```
data/
  departments.json     departments (name, color, description)
  services.json        services offered, linked to departments
  locations.json        physical locations, linked to services + departments
src/
  app/
    page.tsx            main page — search, filters, results
    layout.tsx            fonts, <html> shell
    globals.css            design tokens + Leaflet overrides
  components/            SearchBar, FilterChips, DepartmentFilter,
                          LocationList/Card, MapView/MapInner, etc.
  lib/
    types.ts              shared types
    data.ts                loads + types the JSON data
    search.ts               filtering logic
    hours.ts                 open/closed status
scripts/
  validate-data.js       run after editing the JSON files
```

## Editing the data

Short version — see `STAFF-GUIDE.md` for the full walkthrough. The three files in `/data` are linked by ID:

```json
// departments.json
{ "id": "job-business-academy", "name": "Job & Business Academy", "shortName": "Job & Business", "color": "#2F6FED", "description": "..." }

// services.json
{ "id": "resume-building", "name": "Resume Building", "keywords": ["resume", "cv"], "departmentIds": ["job-business-academy"] }

// locations.json
{ "id": "downtown-community-center", "name": "Downtown Community Center", "departmentIds": [...], "serviceIds": [...], "address": {...}, "coordinates": { "lat": 40.71, "lng": -74.00 }, "hours": {...} }
```


## Deploying to GitHub Pages

Because this is a fully static app, it ships as a static export and deploys through GitHub Actions.


## Config knobs

- Org timezone (for open/closed status): `ORG_TIMEZONE` in `src/lib/hours.ts`
- Colors/fonts: `tailwind.config.ts`, font imports in `src/app/layout.tsx`
- Default map center/zoom: `DEFAULT_CENTER` / `DEFAULT_ZOOM` in `src/components/MapInner.tsx`
- Which services show up as quick-filter chips: `FEATURED_SERVICE_IDS` in `src/components/FilterChips.tsx`

## Note

The data currently in `/data` is placeholder — swap it for our real departments, services, and locations before this goes live for real.

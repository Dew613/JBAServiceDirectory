# Service Directory

A searchable directory of our organization's services, departments, and locations. People can search or tap a quick filter to find a service, narrow by department, and see matching locations as a list and a map side by side.

I built this to replace the static "who does what, where" page we used to maintain by hand — now it's one small app backed by three JSON files, so anyone on the team can add a location without touching code.

Live data lives in [`/data`](./data). If you're the one keeping that up to date, read [`STAFF-GUIDE.md`](./STAFF-GUIDE.md) — it's written for that, not for developers.
If you just want to know how to use the site itself, that's [`VISITOR-GUIDE.md`](./VISITOR-GUIDE.md).

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- react-leaflet + OpenStreetMap for the map (no API key needed)
- Data: three linked JSON files, no database

I went with a static JSON data layer on purpose — it means no hosting bill, no backend to keep running, and deploys are just a `git push`. If this ever needs a real admin panel or multi-user editing, `src/lib/data.ts` is the one place that would need to change to point at a database instead.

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

After any edit:

```bash
npm run validate-data
```

It catches the mistakes that would otherwise fail silently — a typo'd department ID, a missing hours field, coordinates that don't look real.

## Deploying to GitHub Pages

This is a fully static app, so it ships as a static export and deploys through GitHub Actions.

1. Push to a GitHub repo:
   ```bash
   git init && git add . && git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. In the repo: **Settings → Pages → Source → GitHub Actions**.
3. Push to `main`. The workflow (`.github/workflows/deploy.yml`) validates the data, builds, and deploys — check the **Actions** tab for progress.

It'll be live at `https://<you>.github.io/<repo>/`. The base path is figured out automatically from the repo name, whether it's a normal project repo or a `username.github.io` user page — no config to hand-edit.

**Custom domain:** drop a `CNAME` file with your domain into `/public`, and set up DNS per [GitHub's docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site). With a custom domain on a project repo, change the workflow's base-path step to just `BASE_PATH=`.

**Preview the static build locally:**
```bash
npm run build
npx serve out
```

## Config knobs

- Org timezone (for open/closed status): `ORG_TIMEZONE` in `src/lib/hours.ts`
- Colors/fonts: `tailwind.config.ts`, font imports in `src/app/layout.tsx`
- Default map center/zoom: `DEFAULT_CENTER` / `DEFAULT_ZOOM` in `src/components/MapInner.tsx`
- Which services show up as quick-filter chips: `FEATURED_SERVICE_IDS` in `src/components/FilterChips.tsx`

## Note

The data currently in `/data` is placeholder — swap it for our real departments, services, and locations before this goes live for real.

# Updating the directory data

This is for whoever on our team is keeping the directory current — adding a new site, fixing hours, adding a service. You don't need to know how to code for any of this, just how to edit a text file carefully.

Everything lives in three files in the `data` folder:

- `departments.json` — our departments
- `services.json` — the services/programs we offer
- `locations.json` — our physical sites, and what they offer

They're linked to each other by `id`, so the same department or service can be reused across as many locations as needed instead of retyping it everywhere.

## Adding or editing a location

Open `data/locations.json`. Each location looks like this:

```json
{
  "id": "downtown-community-center",
  "name": "Downtown Community Center",
  "departmentIds": ["job-business-academy", "adult-learning-center"],
  "serviceIds": ["resume-building", "job-assistance", "esol"],
  "address": {
    "line1": "123 Main Street",
    "line2": "Suite 200",
    "city": "New York",
    "state": "NY",
    "zip": "10007"
  },
  "coordinates": { "lat": 40.7128, "lng": -74.0060 },
  "phone": "(212) 555-0148",
  "email": "downtown@example.org",
  "website": "https://example.org/downtown",
  "hours": {
    "monday": { "open": "09:00", "close": "17:00" },
    "tuesday": { "open": "09:00", "close": "17:00" },
    "wednesday": { "open": "09:00", "close": "17:00" },
    "thursday": { "open": "09:00", "close": "20:00" },
    "friday": { "open": "09:00", "close": "16:00" },
    "saturday": { "open": "10:00", "close": "14:00" },
    "sunday": null
  },
  "notes": "Walk-ins welcome Tuesday and Thursday mornings."
}
```

To add a new one, copy an existing entry (including the curly braces around it), paste it in, and change the values. A few things that matter:

- **`id`** — lowercase, hyphens instead of spaces, and it has to be unique across every location. This is what the app uses internally to keep things linked up; it's never shown to visitors.
- **`departmentIds`** and **`serviceIds`** — these must exactly match an `id` from `departments.json` or `services.json`. If a location offers something that isn't listed as a service yet, add the service first (see below), then reference it here.
- **`hours`** — every day of the week needs an entry. If we're closed that day, set it to `null` (not an empty string, not `"closed"` — just `null`, no quotes). Times are 24-hour, `"HH:MM"`, e.g. `"09:00"` and `"17:00"`.
- **`coordinates`** — this is what places the pin on the map. Right-click the exact spot on Google Maps and the lat/long will be the first thing in the menu — click it to copy, then paste the two numbers in as `lat` and `lng`. (Or use [latlong.net](https://www.latlong.net/) if that's easier.)
- **`line2`**, **`notes`** — fine to leave as an empty string `""` if there's nothing to put there.

Watch your commas: every field except the last one in a `{ }` block needs a comma after it, and JSON doesn't forgive a stray or missing one. The validator below will catch it if you get it wrong.

## Adding a new service

Open `data/services.json` and add an entry:

```json
{
  "id": "hha-training",
  "name": "HHA Training",
  "keywords": ["home health aide", "hha", "caregiver", "certification"],
  "departmentIds": ["job-business-academy"]
}
```

- **`keywords`** — put yourself in a visitor's shoes and list what they'd actually type into the search bar. The more synonyms, the more likely someone finds it. "hha" and "home health aide" are both worth listing, for example.
- **`departmentIds`** — which department(s) run this service. Most services belong to just one, but list more if it's shared.

If this is a service we want front and center as a quick-filter button on the homepage, also add its `id` to the `FEATURED_SERVICE_IDS` list near the top of `src/components/FilterChips.tsx`.

## Adding a new department

Open `data/departments.json`:

```json
{
  "id": "job-business-academy",
  "name": "Job & Business Academy",
  "shortName": "Job & Business",
  "color": "#2F6FED",
  "description": "Career training, certifications, and employment placement support."
}
```

Pick a `color` that's clearly different from our existing department colors — it's used as a visual tag across the site (map pins, filter buttons, cards), so people learn to recognize it. Any hex color works; if you want to double check two colors are distinguishable, a quick search for "hex color picker" will get you a tool that shows a preview.

## Before you save

Run this from a terminal in the project folder:

```bash
npm run validate-data
```

It reads through all three files and tells you exactly what's wrong — a location pointing at a department that doesn't exist, a missing hours entry, coordinates that are clearly off. Fix everything it flags before pushing.

## Publishing the change

Once `validate-data` comes back clean:

```bash
git add data
git commit -m "Update locations"
git push
```

That's it — the site rebuilds and redeploys on its own within a couple of minutes.

# LUMINA
Run: `npm install`, then `npm run dev`. Build: `npm run build`.

## Your artwork
Add SVGs to `public/illustrations/` (see the note there). Paths live in `src/data/constellations.json`.

## Data status
Star positions, magnitudes, names and figure lines come from d3-celestial (BSD licence in `scripts/`).
Figure lines are a convention, not an IAU standard. For 82 constellations, hemisphere, season and main stars
are calculated by `scripts/stars.py` (mean declination beyond ±10°; mean right ascension, evening sky,
northern seasons). Their descriptions are generated from that data by `scripts/text.py`, which also adds origin history.
Mythology is filled only where there is a familiar classical story; check all text before publishing.
Run `stars.py` before `text.py`.
The six featured entries have hand-written text: check it before publishing.

## Deploy (Cloudflare Pages)
Push to GitHub, create a Pages project from the repo. Build command `npm run build`, output `dist`.
Direct links to routes work because there is no `404.html`, so Pages serves the app for every path.

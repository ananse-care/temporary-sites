# Accra — Ananse Studios Accra

Astro version of the Ananse Studios Accra site.

## Setup

1. Copy your existing assets into `public/`:
   - `images/` → `public/images/`
   - `fonts/` (including `fonts.css`) → `public/fonts/`
   - `ananse-a.png` and `favicon.ico` → `public/`
2. Run:

```sh
npm install
npm run dev
```

## Structure

- `src/layouts/Layout.astro` — `<head>`, global CSS, site script
- `src/pages/index.astro` — assembles the page from sections
- `src/components/` — one component per section; `RentalCard.astro` renders each service card (details go in its slot)
- `src/styles/global.css` — original `styles.css`
- `src/scripts/main.js` — original `main.js` (bundled by Astro)

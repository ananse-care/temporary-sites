# Johannesburg — Ananse Studios Johannesburg

Astro version of the Ananse Studios Johannesburg site (home page + Johannesburg hub page).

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

## Pages

- `/` — `src/pages/index.astro` (was `index.html`)
- `/johannesburg` — `src/pages/johannesburg.astro` (was `johannesburg.html`)

## Structure

- `src/layouts/Layout.astro` — `<head>`, global CSS, site script
- `src/components/Topbar.astro`, `Header.astro`, `Footer.astro` — shared by both pages
- `src/components/home/` — sections of the home page
- `src/components/johannesburg/` — sections of the hub page
- `src/components/RentalCard.astro` — each Rentals & Services card (details go in its slot)
- `src/styles/global.css`, `src/scripts/main.js` — original styles and script

`npm run format` tidies the code with Prettier.

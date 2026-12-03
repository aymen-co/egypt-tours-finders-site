# Egypt Tours Finders website

Static marketing site for Egypt Tours Finders. The pages are built from small Node
modules into plain HTML, CSS and JS in `dist/`.

## Requirements

Node.js 20 or newer. The site itself has no runtime dependencies; Prettier is the
only dev dependency, used for formatting.

## Getting started

```bash
npm install
npm run build   # writes dist/
npm start       # builds, then serves dist/ at http://localhost:3000
```

| Script           | What it does                                 |
| ---------------- | -------------------------------------------- |
| `npm run build`  | Generates every page into `dist/`            |
| `npm start`      | Build, then serve `dist/` on port 3000       |
| `npm run serve`  | Serve an existing `dist/` without rebuilding |
| `npm run format` | Format the source with Prettier              |

Set `PORT` to change the port used by `npm start` and `npm run serve`.

## Project layout

```
src/
  config/site.mjs      contact details, image URLs, navigation
  data/                tours, destinations and customer quotes
  pages/               one module per page (home, tours, about, contact, tour)
  templates/layout.mjs document shell and the inner-page header
  components/          tour card, search box, testimonial list
  lib/format.mjs       price formatting
  styles/main.css      stylesheet, copied to dist/styles.css
  scripts/main.js      client-side tour sorting, copied to dist/main.js
  build.mjs            build script
  server.mjs           static file server for local preview
public/                static files copied as-is into dist/ (robots.txt)
dist/                  build output, not committed
```

## Editing content

Tour names, prices, durations and photos are in `src/data/tours.mjs`. Destinations
and customer quotes sit next to it. Phone numbers, email, logo and hero images are
in `src/config/site.mjs`. Images are loaded from the client's WordPress uploads
folder, so no image files are stored in this repository.

## Deploying

Run `npm run build` and publish the contents of `dist/` to any static host.

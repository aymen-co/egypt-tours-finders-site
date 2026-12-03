# Egypt Tours Finders website

Marketing site for Egypt Tours Finders with a small Node API and a SQLite database.
The pages are built from Node modules into plain HTML, CSS and JS in `dist/`. The tour
list, destinations and placeholder sample testimonials are loaded in the browser from the API, and the
contact page sends inquiries to it.

## Requirements

Node.js 22.13 or newer. The database uses the SQLite module that ships with Node, so
there is nothing to compile. Dependencies: Express (runtime) and Prettier (formatting).

## Getting started

```bash
npm install
npm start       # builds dist/, creates and seeds the database, serves on http://localhost:3000
npm test        # runs the API and validation tests
```

| Script            | What it does                                                |
| ----------------- | ----------------------------------------------------------- |
| `npm run build`   | Generates every page into `dist/`                           |
| `npm start`       | Build, then start the server (API and site together)        |
| `npm run dev`     | Start the server and restart it when server files change    |
| `npm run db:seed` | Reset tours, destinations and testimonials from `src/data/` |
| `npm test`        | Run the tests with the Node test runner                     |
| `npm run format`  | Format the source with Prettier                             |

Copy `.env.example` to `.env` to change `PORT` or `DATABASE_PATH`. The database file is
created on first start (default `data/egypt-tours.db`, not committed) and filled from the
files in `src/data/` when it is empty.

## API

All responses are JSON. Errors look like `{ "error": "validation_failed", "details": { ... } }`.

| Method | Path                | Description                                                                            |
| ------ | ------------------- | -------------------------------------------------------------------------------------- |
| GET    | `/api/health`       | `{ "status": "ok" }`                                                                   |
| GET    | `/api/tours`        | List tours. Query: `sort` (`new`, `lh`, `hl`, `az`, `za`), `featured`, `maxPrice`, `q` |
| GET    | `/api/tours/:id`    | One tour, or 404                                                                       |
| GET    | `/api/destinations` | Destination cards                                                                      |
| GET    | `/api/testimonials` | Placeholder sample testimonials                                                                        |
| POST   | `/api/inquiries`    | Store an inquiry, returns `201` with `id` and `createdAt`                              |

An inquiry needs `name`, `email` and `message`. `phone`, `tourId`, `travelDate`
(`YYYY-MM-DD`, not in the past) and `travelers` (1 to 50) are optional. Inquiries are only
stored in the local SQLite database (`inquiries` table); nothing is emailed and there is no endpoint to read them.

```bash
curl -X POST http://localhost:3000/api/inquiries \
  -H 'content-type: application/json' \
  -d '{"name":"Sara Ali","email":"sara@example.com","message":"Is the Philae tour private?","tourId":7}'
```

## Project layout

```
server/
  index.mjs            start-up: open the database, seed if empty, listen
  app.mjs              Express app (JSON body limit, API routes, static files)
  config.mjs           settings from environment variables
  routes/api.mjs       route table
  controllers/         request handling: tours, catalogue, inquiries
  models/              SQL queries
  validation.mjs       input checks for inquiries and tour queries
  middleware/errors.mjs
  db/                  schema.sql, connection, seed and reset scripts
src/
  config/site.mjs      contact details, image URLs, navigation
  data/                tours, destinations and placeholder sample testimonials (seed source)
  pages/               one module per page (home, tours, about, contact, tour)
  templates/layout.mjs document shell and the inner-page header
  components/          search box
  styles/main.css      stylesheet, copied to dist/styles.css
  scripts/main.js      client script: loads data from the API, sorting, inquiry form
  build.mjs            build script
tests/                 API and validation tests
public/                static files copied as-is into dist/ (robots.txt)
dist/                  build output, not committed
```

## Editing content

Tour names, prices, durations and photos are in `src/data/tours.mjs`; destinations and
testimonials sit next to it. The testimonials are placeholder sample text, not real customer quotes. After changing them, run `npm run db:seed` to reload the database.
Phone numbers, email, logo and hero images are in `src/config/site.mjs`. Images are loaded
from the client's WordPress uploads folder, so no image files are stored here.

## Deploying

Run `npm run build`, then `node server/index.mjs` on any host that runs Node 22.13+. Keep
the SQLite file on persistent storage.

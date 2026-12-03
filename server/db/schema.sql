CREATE TABLE IF NOT EXISTS tours (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  title     TEXT    NOT NULL,
  price     INTEGER NOT NULL CHECK (price >= 0),
  duration  TEXT    NOT NULL DEFAULT '',
  image     TEXT    NOT NULL DEFAULT '',
  featured  INTEGER NOT NULL DEFAULT 0 CHECK (featured IN (0, 1)),
  position  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS destinations (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  name       TEXT    NOT NULL UNIQUE,
  tour_count INTEGER NOT NULL DEFAULT 0,
  image      TEXT    NOT NULL DEFAULT '',
  position   INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS testimonials (
  id       INTEGER PRIMARY KEY AUTOINCREMENT,
  quote    TEXT    NOT NULL,
  author   TEXT    NOT NULL,
  role     TEXT    NOT NULL DEFAULT '',
  position INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS inquiries (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  tour_id     INTEGER REFERENCES tours (id) ON DELETE SET NULL,
  name        TEXT    NOT NULL,
  email       TEXT    NOT NULL,
  phone       TEXT    NOT NULL DEFAULT '',
  message     TEXT    NOT NULL,
  travel_date TEXT,
  travelers   INTEGER,
  created_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

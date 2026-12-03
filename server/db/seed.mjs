import { destinations } from '../../src/data/destinations.mjs';
import { testimonials } from '../../src/data/testimonials.mjs';
import { moreTours, tours } from '../../src/data/tours.mjs';

const insert = (db, sql, rows) => {
  const statement = db.prepare(sql);
  rows.forEach((row, index) => statement.run(...row, index));
};

/** Load the tours, destinations and testimonials from the files in src/data/. */
export const seed = (db) => {
  db.exec('BEGIN');
  try {
    insert(
      db,
      'INSERT INTO tours (title, price, duration, image, featured, position) VALUES (?, ?, ?, ?, ?, ?)',
      [
        ...tours.map((t) => [t.title, t.price, t.duration, t.image, 1]),
        ...moreTours.map((t) => [t.title, t.price, t.duration, t.image, 0]),
      ],
    );
    insert(
      db,
      'INSERT INTO destinations (name, tour_count, image, position) VALUES (?, ?, ?, ?)',
      destinations.map((d) => [d.name, parseInt(d.tours, 10), d.image]),
    );
    insert(
      db,
      'INSERT INTO testimonials (quote, author, role, position) VALUES (?, ?, ?, ?)',
      testimonials.map((t) => [t.quote, t.author, t.role]),
    );
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
};

/** Seed only when the database has no tours yet, so restarts never duplicate rows. */
export const seedIfEmpty = (db) => {
  const { count } = db.prepare('SELECT COUNT(*) AS count FROM tours').get();
  if (count === 0) seed(db);
};

/** Remove all catalogue rows (inquiries are kept) and load the seed data again. */
export const reseed = (db) => {
  db.exec('DELETE FROM tours; DELETE FROM destinations; DELETE FROM testimonials;');
  db.exec("DELETE FROM sqlite_sequence WHERE name IN ('tours', 'destinations', 'testimonials')");
  seed(db);
};

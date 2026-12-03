export const listDestinations = (db) =>
  db
    .prepare(
      'SELECT id, name, tour_count AS tourCount, image FROM destinations ORDER BY position',
    )
    .all();

export const listTestimonials = (db) =>
  db.prepare('SELECT id, quote, author, role FROM testimonials ORDER BY position').all();

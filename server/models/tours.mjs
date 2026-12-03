const ORDER = {
  new: 'position ASC',
  lh: 'price ASC, position ASC',
  hl: 'price DESC, position ASC',
  az: 'title COLLATE NOCASE ASC',
  za: 'title COLLATE NOCASE DESC',
};

export const SORTS = Object.keys(ORDER);

/** List tours. Every option is optional; `sort` must be one of SORTS. */
export const listTours = (db, { sort = 'new', featured, maxPrice, q } = {}) => {
  const where = [];
  const params = [];
  if (featured !== undefined) {
    where.push('featured = ?');
    params.push(featured ? 1 : 0);
  }
  if (maxPrice !== undefined) {
    where.push('price <= ?');
    params.push(maxPrice);
  }
  if (q) {
    where.push("title LIKE ? ESCAPE '\\'");
    params.push(`%${q.replace(/[\\%_]/g, '\\$&')}%`);
  }
  const clause = where.length ? `WHERE ${where.join(' AND ')}` : '';
  return db
    .prepare(
      `SELECT id, title, price, duration, image, featured FROM tours ${clause} ORDER BY ${ORDER[sort]}`,
    )
    .all(...params)
    .map(toTour);
};

export const getTour = (db, id) => {
  const row = db
    .prepare('SELECT id, title, price, duration, image, featured FROM tours WHERE id = ?')
    .get(id);
  return row ? toTour(row) : null;
};

const toTour = (row) => ({ ...row, featured: Boolean(row.featured) });

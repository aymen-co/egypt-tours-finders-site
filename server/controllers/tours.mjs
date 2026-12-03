import { getTour, listTours } from '../models/tours.mjs';
import { validateTourQuery } from '../validation.mjs';

export const list = (req, res) => {
  const { value, errors } = validateTourQuery(req.query);
  if (errors) return res.status(400).json({ error: 'validation_failed', details: errors });
  const tours = listTours(req.app.locals.db, value);
  res.json({ count: tours.length, tours });
};

export const show = (req, res) => {
  const id = Number(req.params.id);
  const tour = Number.isInteger(id) ? getTour(req.app.locals.db, id) : null;
  if (!tour) return res.status(404).json({ error: 'not_found', message: 'Tour not found.' });
  res.json(tour);
};

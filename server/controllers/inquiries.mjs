import { createInquiry } from '../models/inquiries.mjs';
import { getTour } from '../models/tours.mjs';
import { validateInquiry } from '../validation.mjs';

export const create = (req, res) => {
  const { db } = req.app.locals;
  const { value, errors } = validateInquiry(req.body);
  if (errors) return res.status(400).json({ error: 'validation_failed', details: errors });

  if (value.tourId !== null && !getTour(db, value.tourId)) {
    return res
      .status(400)
      .json({ error: 'validation_failed', details: { tourId: 'That tour does not exist.' } });
  }

  const inquiry = createInquiry(db, value);
  res.status(201).json(inquiry);
};

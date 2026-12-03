import { listDestinations, listTestimonials } from '../models/catalogue.mjs';

export const destinations = (req, res) => {
  res.json({ destinations: listDestinations(req.app.locals.db) });
};

export const testimonials = (req, res) => {
  res.json({ testimonials: listTestimonials(req.app.locals.db) });
};

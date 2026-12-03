import { Router } from 'express';
import * as catalogue from '../controllers/catalogue.mjs';
import * as inquiries from '../controllers/inquiries.mjs';
import * as tours from '../controllers/tours.mjs';

export const api = Router();

api.get('/health', (req, res) => res.json({ status: 'ok' }));
api.get('/tours', tours.list);
api.get('/tours/:id', tours.show);
api.get('/destinations', catalogue.destinations);
api.get('/testimonials', catalogue.testimonials);
api.post('/inquiries', inquiries.create);

api.use((req, res) => res.status(404).json({ error: 'not_found', message: 'Unknown API route.' }));

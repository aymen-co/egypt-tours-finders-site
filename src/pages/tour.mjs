import { page } from '../templates/layout.mjs';

/** Single tour page. The tour comes from /api/tours/:id, chosen by the ?id= query value. */
export const tourPage = () =>
  page('tours.html', 'Tour', `<div class="wrap prose" id="tour-detail"></div>`);

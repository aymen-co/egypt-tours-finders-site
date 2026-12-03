import { testimonials } from '../data/testimonials.mjs';

/** Quote grid shared by the home and about pages. */
export const testimonialList = () =>
  testimonials
    .map(
      ({ quote, author, role }) =>
        `<blockquote>“${quote}”<footer><b>${author}</b><br>${role}</footer></blockquote>`,
    )
    .join('');

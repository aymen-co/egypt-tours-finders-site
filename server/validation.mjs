const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s()-]{6,30}$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

const isRealDate = (value) => {
  if (!DATE.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
};

const text = (value) => (typeof value === 'string' ? value.trim() : '');

/**
 * Check an inquiry payload. Returns `{ value }` with clean data,
 * or `{ errors }` with one message per invalid field.
 */
export const validateInquiry = (body, { today = new Date() } = {}) => {
  const input = body && typeof body === 'object' && !Array.isArray(body) ? body : {};
  const errors = {};

  const name = text(input.name);
  if (name.length < 2 || name.length > 100) errors.name = 'Name must be 2 to 100 characters.';

  const email = text(input.email);
  if (!EMAIL.test(email) || email.length > 254) errors.email = 'Enter a valid email address.';

  const phone = text(input.phone);
  if (phone && !PHONE.test(phone)) errors.phone = 'Enter a valid phone number.';

  const message = text(input.message);
  if (message.length < 10 || message.length > 2000) {
    errors.message = 'Message must be 10 to 2000 characters.';
  }

  let tourId = null;
  if (input.tourId !== undefined && input.tourId !== null && input.tourId !== '') {
    tourId = Number(input.tourId);
    if (!Number.isInteger(tourId) || tourId < 1)
      errors.tourId = 'tourId must be a positive integer.';
  }

  let travelDate = null;
  if (input.travelDate) {
    travelDate = text(input.travelDate);
    if (!isRealDate(travelDate)) errors.travelDate = 'Use the format YYYY-MM-DD.';
    else if (travelDate < today.toISOString().slice(0, 10)) {
      errors.travelDate = 'Travel date cannot be in the past.';
    }
  }

  let travelers = null;
  if (input.travelers !== undefined && input.travelers !== null && input.travelers !== '') {
    travelers = Number(input.travelers);
    if (!Number.isInteger(travelers) || travelers < 1 || travelers > 50) {
      errors.travelers = 'Travelers must be a whole number from 1 to 50.';
    }
  }

  if (Object.keys(errors).length) return { errors };
  return { value: { name, email, phone, message, tourId, travelDate, travelers } };
};

const SORT_VALUES = ['new', 'lh', 'hl', 'az', 'za'];

/** Check the query string of GET /api/tours. */
export const validateTourQuery = (query) => {
  const errors = {};
  const value = {};

  if (query.sort !== undefined) {
    if (SORT_VALUES.includes(query.sort)) value.sort = query.sort;
    else errors.sort = `sort must be one of: ${SORT_VALUES.join(', ')}.`;
  }
  if (query.featured !== undefined) {
    if (['true', 'false'].includes(query.featured)) value.featured = query.featured === 'true';
    else errors.featured = 'featured must be true or false.';
  }
  if (query.maxPrice !== undefined) {
    const maxPrice = Number(query.maxPrice);
    if (Number.isFinite(maxPrice) && maxPrice >= 0) value.maxPrice = maxPrice;
    else errors.maxPrice = 'maxPrice must be a non-negative number.';
  }
  if (query.q !== undefined) {
    if (typeof query.q === 'string' && query.q.length <= 100) value.q = query.q.trim();
    else errors.q = 'q must be a string of at most 100 characters.';
  }

  return Object.keys(errors).length ? { errors } : { value };
};

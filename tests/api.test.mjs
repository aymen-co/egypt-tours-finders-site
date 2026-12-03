import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import { moreTours, tours } from '../src/data/tours.mjs';
import { postJson, startServer } from './helpers.mjs';

let app;
before(async () => {
  app = await startServer();
});
after(() => app.close());

const getJson = async (path) => {
  const res = await fetch(app.base + path);
  return { status: res.status, body: await res.json() };
};

describe('GET /api/tours', () => {
  it('returns every seeded tour in the original order', async () => {
    const { status, body } = await getJson('/api/tours');
    assert.equal(status, 200);
    assert.equal(body.count, tours.length + moreTours.length);
    assert.equal(body.tours[0].title, tours[0].title);
    assert.equal(body.tours[0].price, 644);
  });

  it('filters featured tours', async () => {
    const { body } = await getJson('/api/tours?featured=true');
    assert.equal(body.count, tours.length);
    assert.ok(body.tours.every((t) => t.featured));
  });

  it('sorts by price, low to high', async () => {
    const { body } = await getJson('/api/tours?sort=lh');
    const prices = body.tours.map((t) => t.price);
    assert.deepEqual(
      prices,
      [...prices].sort((a, b) => a - b),
    );
  });

  it('sorts by name, z to a', async () => {
    const { body } = await getJson('/api/tours?sort=za');
    const names = body.tours.map((t) => t.title.toLowerCase());
    assert.deepEqual(names, [...names].sort().reverse());
  });

  it('filters by max price and search text', async () => {
    const cheap = await getJson('/api/tours?maxPrice=20');
    assert.ok(cheap.body.count > 0 && cheap.body.tours.every((t) => t.price <= 20));
    const found = await getJson('/api/tours?q=philae');
    assert.ok(found.body.count >= 1);
    assert.ok(found.body.tours.every((t) => /philae/i.test(t.title)));
  });

  it('rejects bad query values', async () => {
    const { status, body } = await getJson('/api/tours?sort=random&maxPrice=abc');
    assert.equal(status, 400);
    assert.ok(body.details.sort && body.details.maxPrice);
  });
});

describe('GET /api/tours/:id', () => {
  it('returns one tour', async () => {
    const { status, body } = await getJson('/api/tours/3');
    assert.equal(status, 200);
    assert.equal(body.title, 'Hot balloon Luxor');
  });

  it('returns 404 for a missing or malformed id', async () => {
    assert.equal((await getJson('/api/tours/9999')).status, 404);
    assert.equal((await getJson('/api/tours/abc')).status, 404);
  });
});

describe('destinations and testimonials', () => {
  it('lists destinations', async () => {
    const { body } = await getJson('/api/destinations');
    assert.deepEqual(
      body.destinations.map((d) => [d.name, d.tourCount]),
      [
        ['Hurghada', 1],
        ['Luxor', 12],
        ['Aswan', 11],
      ],
    );
  });

  it('lists testimonials', async () => {
    const { body } = await getJson('/api/testimonials');
    assert.equal(body.testimonials.length, 3);
    assert.ok(body.testimonials[0].quote.length > 20);
  });
});

describe('POST /api/inquiries', () => {
  const valid = {
    name: 'Sara Ali',
    email: 'sara@example.com',
    message: 'I would like details about the Philae tour.',
    tourId: 7,
    travelers: 2,
    travelDate: '2999-01-15',
  };

  it('stores a valid inquiry', async () => {
    const res = await postJson(`${app.base}/api/inquiries`, valid);
    assert.equal(res.status, 201);
    const body = await res.json();
    const row = app.db.prepare('SELECT * FROM inquiries WHERE id = ?').get(body.id);
    assert.equal(row.email, 'sara@example.com');
    assert.equal(row.tour_id, 7);
    assert.equal(row.travelers, 2);
  });

  it('accepts an inquiry with only the required fields', async () => {
    const { name, email, message } = valid;
    const res = await postJson(`${app.base}/api/inquiries`, { name, email, message });
    assert.equal(res.status, 201);
  });

  it('reports every invalid field', async () => {
    const res = await postJson(`${app.base}/api/inquiries`, {
      name: 'A',
      email: 'nope',
      message: 'short',
      travelers: 0,
      travelDate: '2001-02-30',
    });
    assert.equal(res.status, 400);
    const { details } = await res.json();
    assert.deepEqual(Object.keys(details).sort(), [
      'email',
      'message',
      'name',
      'travelDate',
      'travelers',
    ]);
  });

  it('rejects a past travel date and an unknown tour', async () => {
    const past = await postJson(`${app.base}/api/inquiries`, {
      ...valid,
      travelDate: '2000-01-01',
    });
    assert.equal(past.status, 400);
    const unknown = await postJson(`${app.base}/api/inquiries`, { ...valid, tourId: 9999 });
    assert.equal(unknown.status, 400);
    assert.ok((await unknown.json()).details.tourId);
  });

  it('rejects malformed JSON', async () => {
    const res = await fetch(`${app.base}/api/inquiries`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: '{oops',
    });
    assert.equal(res.status, 400);
    assert.equal((await res.json()).error, 'invalid_json');
  });
});

describe('misc', () => {
  it('answers the health check and unknown API routes', async () => {
    assert.deepEqual((await getJson('/api/health')).body, { status: 'ok' });
    assert.equal((await getJson('/api/nothing')).status, 404);
  });
});

import { createApp } from '../server/app.mjs';
import { openDatabase } from '../server/db/connection.mjs';
import { seed } from '../server/db/seed.mjs';

/** Start the app on a random port with a fresh in-memory database. */
export const startServer = async () => {
  const db = openDatabase(':memory:');
  seed(db);
  const server = createApp({ db, staticDir: 'dist' }).listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  return {
    db,
    base,
    close: () => new Promise((resolve) => server.close(resolve)),
  };
};

export const postJson = (url, body) =>
  fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

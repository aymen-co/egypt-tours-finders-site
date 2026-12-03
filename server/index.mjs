import { createApp } from './app.mjs';
import { getConfig } from './config.mjs';
import { openDatabase } from './db/connection.mjs';
import { seedIfEmpty } from './db/seed.mjs';

const config = getConfig();
const db = openDatabase(config.databasePath);
seedIfEmpty(db);

createApp({ db, staticDir: config.staticDir }).listen(config.port, () =>
  console.log(`http://localhost:${config.port}`),
);

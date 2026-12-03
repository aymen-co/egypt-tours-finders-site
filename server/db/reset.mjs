import { getConfig } from '../config.mjs';
import { openDatabase } from './connection.mjs';
import { reseed } from './seed.mjs';

const db = openDatabase(getConfig().databasePath);
reseed(db);
console.log('Seeded tours, destinations and testimonials.');

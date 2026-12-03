import express from 'express';
import { errorHandler } from './middleware/errors.mjs';
import { api } from './routes/api.mjs';

/** Build the Express app. The database and the folder with the built site are passed in. */
export const createApp = ({ db, staticDir }) => {
  const app = express();
  app.disable('x-powered-by');
  app.locals.db = db;

  app.use('/api', express.json({ limit: '10kb' }), api);
  app.use(express.static(staticDir, { extensions: ['html'] }));
  app.use(errorHandler);
  return app;
};

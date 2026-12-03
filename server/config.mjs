/** Runtime settings, read from environment variables (see .env.example). */
export const getConfig = (env = process.env) => ({
  port: Number(env.PORT) || 3000,
  databasePath: env.DATABASE_PATH || 'data/egypt-tours.db',
  staticDir: env.STATIC_DIR || 'dist',
});

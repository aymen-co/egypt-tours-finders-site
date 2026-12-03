/** Turn bad JSON bodies into a 400 and anything unexpected into a plain 500. */
export const errorHandler = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.type === 'entity.parse.failed') {
    return res
      .status(400)
      .json({ error: 'invalid_json', message: 'Request body is not valid JSON.' });
  }
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'too_large', message: 'Request body is too large.' });
  }
  console.error(error);
  res.status(500).json({ error: 'server_error', message: 'Something went wrong.' });
};

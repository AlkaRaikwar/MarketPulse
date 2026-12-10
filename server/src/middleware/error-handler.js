export function errorHandler(error, req, res, _next) {
  const statusCode = Number.isInteger(error.statusCode)
    ? error.statusCode
    : Number.isInteger(error.status)
      ? error.status
      : 500;
  const isProduction = process.env.NODE_ENV === 'production';

  if (statusCode >= 500) {
    // Keep the server-side diagnostic useful without returning it to the client.
    console.error({
      requestId: req.requestId,
      name: error.name,
      message: error.message
    });
  }

  const body = {
    success: false,
    error: {
      code: error.code || 'INTERNAL_SERVER_ERROR',
      message: statusCode >= 500 && isProduction
        ? 'An unexpected error occurred'
        : error.message || 'An unexpected error occurred'
    },
    requestId: req.requestId
  };

  if (error.details && statusCode < 500) {
    body.error.details = error.details;
  }

  res.status(statusCode).json(body);
}

import { randomUUID } from 'node:crypto';

export function requestIdMiddleware(req, res, next) {
  const suppliedId = req.get('x-request-id');
  const requestId = suppliedId && /^[a-zA-Z0-9._-]{1,100}$/.test(suppliedId)
    ? suppliedId
    : randomUUID();

  req.requestId = requestId;
  res.setHeader('x-request-id', requestId);
  next();
}

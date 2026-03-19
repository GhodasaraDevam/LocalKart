const store = new Map();

const getClientIp = (req) => {
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
};

const cleanupStore = (windowMs) => {
  const now = Date.now();
  for (const [key, value] of store.entries()) {
    if (!value || value.resetAt <= now) {
      store.delete(key);
    }
  }
};

export const createRateLimiter = ({
  windowMs = 15 * 60 * 1000,
  max = 100,
  keyPrefix = 'global',
  message = 'Too many requests. Please try again later.',
} = {}) => {
  return (req, res, next) => {
    cleanupStore(windowMs);

    const now = Date.now();
    const clientIp = getClientIp(req);
    const key = `${keyPrefix}:${clientIp}`;
    const existing = store.get(key);

    if (!existing || existing.resetAt <= now) {
      store.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }

    if (existing.count >= max) {
      const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({ error: message });
    }

    existing.count += 1;
    store.set(key, existing);
    return next();
  };
};

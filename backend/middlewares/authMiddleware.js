// File: middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';

const extractToken = (req) => {
  const authHeader = req.headers?.authorization || req.headers?.Authorization;
  if (typeof authHeader === 'string' && authHeader.startsWith('Bearer ')) {
    return authHeader.split(' ')[1];
  }

  return req.cookies?.token || null;
};

export const verifyToken = (req, res, next) => {
  try {
    const token = extractToken(req);

    if (!token) {
      return res.status(401).json({ error: 'Access denied. Token missing.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {
      ...decoded,
      id: decoded?.id || decoded?.userId,
    };

    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
};

export const isSelfOrAdmin = (req, res, next) => {
  const requestUserId = Number(req.params.id);
  const authenticatedUserId = Number(req.user?.id || req.user?.userId);

  if (req.user?.role === 'ADMIN' || (requestUserId && requestUserId === authenticatedUserId)) {
    return next();
  }

  return res.status(403).json({ error: 'Access denied.' });
};


export const isSeller = (req, res, next) => {
  if (req.user && req.user.role === 'SELLER') {
    next();
  } else {
    return res.status(403).json({ error: 'Access Denied. Seller role required.' });
  }
};



export const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'ADMIN') {
    next();
  } else {
    return res.status(403).json({ error: 'Access Denied. Admin role required.' });
  }
};
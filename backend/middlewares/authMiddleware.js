// File: middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  // =======================================================
  // --> AA CHE IMPORTANT LOGS <--
  console.log("\n--- MIDDLEWARE CALLED ---");
  console.log("INCOMING TOKEN:", token);
  // =======================================================

  if (!token) {
    return res.status(401).json({ error: 'Access Denied. Token missing.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // =======================================================
    // --> AA CHE IMPORTANT LOG <--
    console.log("DECODED PAYLOAD:", decoded);
    // =======================================================
    
    req.user = decoded;
    next();
  } catch (error) {
    console.error("TOKEN VERIFICATION FAILED:", error.message);
    return res.status(400).json({ error: 'Invalid Token.' });
  }
};

export const isSeller = (req, res, next) => {
  if (req.user && req.user.role === 'SELLER') {
    next();
  } else {
    return res.status(403).json({ error: 'Access Denied. Seller role required.' });
  }
};
// File: middlewares/authMiddleware.js
import jwt from 'jsonwebtoken';

export const verifyToken = (req, res, next) => {
  try {
    // 1. Header mathi 'Authorization' nikalo (e.g., "Bearer eyJhbGciOi...")
    const authHeader = req.headers['authorization'];
    
    // 2. Check karo ke header chhe ke nahi, and "Bearer " thi start thay chhe ke nahi
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      console.log("Middleware Error: No token provided in header.");
      return res.status(401).json({ error: 'Access Denied. Token missing or malformed.' });
    }

    // 3. "Bearer " ne kadhi ne fakt token lo
    const token = authHeader.split(' ')[1];

    console.log("\n--- MIDDLEWARE CALLED ---");
    console.log("INCOMING TOKEN FROM HEADER:", token);

    // 4. Token ne verify karo
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("DECODED PAYLOAD:", decoded);

    // 5. User ni details ne request ma aagal moklo
    req.user = decoded;
    next();

  } catch (error) {
    console.error("TOKEN VERIFICATION FAILED:", error.message);
    return res.status(400).json({ error: 'Invalid or Expired Token.' });
  }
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
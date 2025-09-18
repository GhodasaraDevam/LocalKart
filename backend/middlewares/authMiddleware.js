import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  
  // const token = req.headers.authorization?.split(" ")[1];
  const token = req.cookies?.token || req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ error: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // user info in token
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};

export const isSeller = (req, res, next) => {
  if (req.user.role !== "SELLER") {
    return res.status(403).json({ error: "Only sellers allowed" });
  }
  next();
};

import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import './config/passport.js';
import cookieParser from "cookie-parser";
import { createRateLimiter } from './middlewares/rateLimiter.js';
import { securityHeaders } from './middlewares/securityHeaders.js';

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;
const allowVercelPreviews = String(process.env.ALLOW_VERCEL_PREVIEWS || 'true').toLowerCase() === 'true';

// Allowed origins list
const allowedOrigins = [
  "https://project-3-six-kappa.vercel.app", // Main live site
  "http://localhost:5173", // Localhost
  process.env.FRONTEND_URL,
  ...(process.env.FRONTEND_URLS || '').split(',').map((item) => item.trim()).filter(Boolean),
].filter(Boolean);

const globalLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  max: 300,
  keyPrefix: 'global',
  message: 'Too many requests. Please slow down.',
});

const authLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 30,
  keyPrefix: 'auth',
  message: 'Too many auth attempts. Try again in a few minutes.',
});

const checkoutLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 40,
  keyPrefix: 'checkout',
  message: 'Too many checkout requests. Please try again shortly.',
});

const adminNotifyLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 20,
  keyPrefix: 'admin-notify',
  message: 'Too many notification requests. Please try again later.',
});

app.use(cors({
  origin: function (origin, callback) {
    const originAllowed =
      !origin ||
      allowedOrigins.includes(origin) ||
      (allowVercelPreviews && typeof origin === 'string' && origin.endsWith('.vercel.app'));

    if (originAllowed) {
      callback(null, true);
    } else {
      console.log("Blocked by CORS:", origin); 
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(securityHeaders);
app.use(globalLimiter);
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.use(['/login', '/signup', '/api/auth/login', '/api/auth/register', '/request-signup-otp', '/request-phone-otp', '/forgot-password', '/reset-password/:token'], authLimiter);
app.use(['/checkout', '/api/orders/create'], checkoutLimiter);
app.use(['/admin/notify-email'], adminNotifyLimiter);

app.get("/", (req, res) => {
  res.send("<h1>LocalKart Backend API is Running Successfully! 🚀</h1>");
});

app.get('/favicon.ico', (req, res) => res.sendStatus(204));

// Make the 'uploads' folder public
app.use('/uploads', express.static('uploads'));

// All routes are in authRoutes.js
app.use('/', authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
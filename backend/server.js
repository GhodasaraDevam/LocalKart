import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import './config/passport.js';
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Allowed origins list
const allowedOrigins = [
  "https://project-3-six-kappa.vercel.app", // Main live site
  "http://localhost:5173", // Localhost
  process.env.FRONTEND_URL 
];

app.use(cors({
  origin: function (origin, callback) {
    // 1. !origin allow kare (Mobile apps/Postman mate)
    // 2. allowedOrigins ma hoy to allow kare
    // 3. origin.endsWith(".vercel.app") -> Vercel ni badhi dynamic links allow kare
    if (!origin || allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
      callback(null, true);
    } else {
      console.log("Blocked by CORS:", origin); 
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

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
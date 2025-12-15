import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import './config/passport.js';
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

// 1. Render Dynamic Port use kare che, etle aa line bahu jaruri che
const PORT = process.env.PORT || 5000;

// 2. CORS ma tamari Vercel link DIRECT muki do (Hardcode), jethi bhul na thay
const allowedOrigins = [
  "https://project-3-six-kappa.vercel.app", // <-- Aa tamari Vercel link che (Console error mathi lidhi)
  "http://localhost:5173", // Local testing mate
  process.env.FRONTEND_URL // Jo future ma variable set karo to
];

app.use(cors({
  origin: function (origin, callback) {
    // Mobile apps ke Postman ma origin undefined hoi sake che, tene allow karo
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.log("Blocked by CORS:", origin); // Logs ma dekhase kon block thayu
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

// 3. Listen ma PORT variable vapro
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
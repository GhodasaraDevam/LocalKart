import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import './config/passport.js';
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

const FRONTEND_URL = process.env.FRONTEND_URL;

app.use(cors({
  origin: [FRONTEND_URL,"http://localhost:5173"],
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.get("/",(req,res)=>{
  res.send("<h1>LocalKart Backend API</h1>")
})
app.get('/favicon.ico', (req, res) => res.sendStatus(204));

// Make the 'uploads' folder public
app.use('/uploads', express.static('uploads'));


// All routes are in authRoutes.js
app.use('/', authRoutes);

app.listen(5000, () => {
  console.log('Server is running on http://localhost:5000');
});

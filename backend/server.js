import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import researchRouter from './routes/research.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*', // Allow all origins for development ease
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Routes
app.use('/api/research', researchRouter);

// Root Endpoint
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'DeepScope AI Research Server is running.'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 DeepScope AI Server running on http://localhost:${PORT}`);
});

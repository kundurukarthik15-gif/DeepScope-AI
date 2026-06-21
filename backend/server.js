import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import researchRouter from './routes/research.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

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

// Serve static assets from the frontend build folder
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Fallback to serving the frontend's index.html for non-API routes (SPA routing)
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  } else {
    res.status(404).json({ error: 'API route not found' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 DeepScope AI Server running on http://localhost:${PORT}`);
});


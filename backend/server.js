import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';

dotenv.config();

const isProduction = process.env.NODE_ENV === 'production';
const configuredOrigins = process.env.CLIENT_URLS || process.env.CLIENT_URL || (isProduction ? '' : 'http://localhost:5173');
const allowedOrigins = configuredOrigins
  .split(',')
  .map((value) => value.trim())
  .filter(Boolean)
  .map((value) => {
    const url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) {
      throw new Error(`Invalid frontend origin in CLIENT_URLS: ${value}`);
    }
    return url.origin;
  });

if (!process.env.MONGO_URI || !process.env.JWT_SECRET || (isProduction && allowedOrigins.length === 0)) {
  console.error('Missing required environment configuration: MONGO_URI, JWT_SECRET, or production CLIENT_URLS.');
  process.exit(1);
}

const app = express();
app.use(cors({
  origin(origin, callback) {
    // Requests without an Origin header are server-to-server or same-origin.
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    console.warn(`Blocked CORS origin: ${origin}`);
    return callback(null, false);
  },
}));
app.use(express.json({ limit: '10kb' }));

app.get('/', (_req, res) => res.send('My Website API is running.'));
app.get('/health', (_req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;
  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'unavailable',
    database: databaseConnected ? 'connected' : 'disconnected',
  });
});
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');
  app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
} catch (error) {
  console.error('MongoDB connection failed:', error.message);
  process.exit(1);
}

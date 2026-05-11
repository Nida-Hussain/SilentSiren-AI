import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import { env } from './config/env';
import logger from './config/logger';

import analysisRoutes from './routes/analysis.routes';
import dispatchRoutes from './routes/dispatch.routes';
import emergencyRoutes from './routes/emergency.routes';

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN }));

// Logging Middleware
app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));

// Body Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/analysis', analysisRoutes);
app.use('/api/dispatch', dispatchRoutes);
app.use('/api/emergency', emergencyRoutes);

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start Server
app.listen(env.PORT, () => {
  logger.info(`🚀 Server running on port ${env.PORT} in ${env.NODE_ENV} mode`);
});

export default app;

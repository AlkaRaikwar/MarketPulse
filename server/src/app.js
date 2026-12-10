import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import healthRoutes from './routes/health.routes.js';
import { requestIdMiddleware } from './middleware/request-id.js';
import { notFoundHandler } from './middleware/not-found.js';
import { errorHandler } from './middleware/error-handler.js';
import { AppError } from './utils/app-error.js';

export function createApp({ clientOrigins = ['http://localhost:5173'] } = {}) {
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(requestIdMiddleware);
  app.use(cors({
    origin(origin, callback) {
      // Requests without Origin (health checks, server-to-server) are allowed.
      if (!origin || clientOrigins.includes(origin)) return callback(null, true);
      return callback(new AppError('Origin is not allowed by CORS', 403, 'CORS_ORIGIN_DENIED'));
    },
    credentials: true
  }));
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: false, limit: '1mb' }));

  app.get('/', (_req, res) => {
    res.status(200).json({
      success: true,
      data: { name: 'MarketPulse API', version: '0.1.0' }
    });
  });

  app.use('/api/health', healthRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

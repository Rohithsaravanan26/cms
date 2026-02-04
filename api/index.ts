import type { VercelRequest, VercelResponse } from '@vercel/node';
import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';

// Import configurations
import { config, validateEnv } from '../src/config/env';
import { pool } from '../src/config/database';

// Import routes
import { createAuthRouter } from '../src/routes/auth.routes';
import { createInstitutionRouter } from '../src/routes/institution.routes';
import { createCanteenRouter } from '../src/routes/canteen.routes';
import { createProductRouter } from '../src/routes/product.routes';
import { createPaymentRoutes } from '../src/routes/payment.routes';
import { createCartRoutes } from '../src/routes/cart.routes';
import { createOrderRoutes } from '../src/routes/order.routes';
import { createBillRoutes } from '../src/routes/bill.routes';
import { createVendorRoutes } from '../src/routes/vendor.routes';
import { createOrderHistoryRoutes } from '../src/routes/orderHistory.routes';
import { createProfileRoutes } from '../src/routes/profile.routes';
import { createWalletRouter } from '../src/routes/wallet.routes';
import { createSuperAdminRouter } from '../src/routes/superAdmin.routes';
import { createInstitutionConfigRoutes } from '../src/routes/institutionConfig';
import { createSuperAdminVendorsRoutes } from '../src/routes/superAdminVendors';
import { createInstitutionAdminsRoutes } from '../src/routes/institutionAdmins';

// Create Express app
const app: Application = express();

// Middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
}));

// CORS configuration for Vercel
const corsOrigins = process.env.CORS_ORIGIN 
  ? process.env.CORS_ORIGIN.split(',').map(o => o.trim())
  : ['http://localhost:3001', 'http://localhost:3000'];

app.use(cors({ 
  origin: corsOrigins,
  credentials: true 
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: config.nodeEnv,
    platform: 'vercel-serverless',
  });
});

// API info endpoint
app.get('/api/v1', (_req: Request, res: Response) => {
  res.json({
    message: 'Canteen Management System API',
    version: '1.0.0',
    platform: 'vercel-serverless',
    endpoints: {
      health: '/api/health',
      api: '/api/v1',
      auth: '/api/v1/auth',
      institutions: '/api/v1/institutions',
      canteens: '/api/v1/canteens',
      products: '/api/v1/products',
      payments: '/api/v1/payments',
      cart: '/api/v1/cart',
      orders: '/api/v1/orders',
      bills: '/api/v1/bills',
      vendor: '/api/v1/vendor',
      orderHistory: '/api/v1/order-history',
      profile: '/api/v1/profile',
    },
    websocket: {
      enabled: false,
      note: 'WebSocket not supported on Vercel serverless. Use polling or deploy backend to a platform with WebSocket support.',
    },
  });
});

// Mount routes
app.use('/api/v1/auth', createAuthRouter(pool));
app.use('/api/v1/institutions', createInstitutionRouter(pool));
app.use('/api/v1/canteens', createCanteenRouter(pool));
app.use('/api/v1/products', createProductRouter(pool));
app.use('/api/v1/payments', createPaymentRoutes(pool));
app.use('/api/v1/cart', createCartRoutes(pool));
app.use('/api/v1/orders', createOrderRoutes(pool));
app.use('/api/v1/bills', createBillRoutes(pool));
app.use('/api/v1/vendor', createVendorRoutes(pool));
app.use('/api/v1/order-history', createOrderHistoryRoutes(pool));
app.use('/api/v1/profile', createProfileRoutes(pool));
app.use('/api/v1/wallet', createWalletRouter(pool));
app.use('/api/v1/super-admin', createSuperAdminRouter(pool));
app.use('/api/v1/super-admin/institutions', createInstitutionConfigRoutes(pool));
app.use('/api/v1/super-admin/vendors', createSuperAdminVendorsRoutes(pool));
app.use('/api/v1/super-admin/org-admins', createInstitutionAdminsRoutes(pool));

// Error handling middleware
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Error:', err);
  
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  
  res.status(statusCode).json({
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message,
      timestamp: new Date().toISOString(),
    },
  });
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({
    error: {
      code: 'NOT_FOUND',
      message: 'Route not found',
      timestamp: new Date().toISOString(),
    },
  });
});

// Vercel serverless handler
export default function handler(req: VercelRequest, res: VercelResponse) {
  // Validate environment on first request
  try {
    validateEnv();
  } catch (error) {
    console.error('Environment validation failed:', error);
  }
  
  return app(req as any, res as any);
}

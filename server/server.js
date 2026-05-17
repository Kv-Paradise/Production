import express from 'express';
import "dotenv/config";
import cors from 'cors';
import { clerkMiddleware } from '@clerk/express';
import { serve } from 'inngest/express';
import { inngest, functions } from './inngest/index.js';

const requiredEnv = [
  'DATABASE_URL'
];

const missingEnv = requiredEnv.filter((key) => !process.env[key]);
if (missingEnv.length > 0) {
  throw new Error(`Missing required environment variables: ${missingEnv.join(', ')}`);
}

const app = express();

app.set('trust proxy', true);
app.use(express.json({ limit: '1mb' }));
app.use(cors());

app.get('/', (req, res) => res.status(200).json({ status: 'ok', message: 'server is running' }));

const inngestHandler = serve({ client: inngest, functions });

app.all('/api/inngest', (req, res, next) => {
  console.log(`[Inngest] ${req.method} ${req.originalUrl}`);
  try {
    return inngestHandler(req, res, next);
  } catch (error) {
    console.error('[Inngest] route error', error);
    return res.status(500).json({
      error: 'Inngest route initialization failed',
      message: error instanceof Error ? error.message : String(error),
    });
  }
});

// Apply Clerk auth middleware only after Inngest route has been mounted.
app.use('/api', clerkMiddleware());

app.use((err, req, res, next) => {
  console.error('[Server] Unhandled error:', err);
  if (res.headersSent) return next(err);
  return res.status(500).json({
    error: 'Server error',
    message: err instanceof Error ? err.message : 'Unknown server error',
  });
});

export default app;
import express from 'express';
import { healthController } from './modules/health/health.controller.js';
import { getJwks, ensureActiveKey } from './modules/auth/keys.service.js';
import { rateLimit } from './modules/rateLimit.js';

export function createApp() {
  const app = express();
  app.use('/health', healthController);
  app.use('/auth', rateLimit(50, 60000));
  app.use('/reports', rateLimit(20, 60000));
  app.get('/auth/jwks.json', async (_req, res) => {
    const jwks = await getJwks();
    res.json(jwks);
  });
  // ensure key at startup
  ensureActiveKey().catch(console.error);
  return app;
}

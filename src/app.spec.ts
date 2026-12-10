import type { Application } from 'express';
import request from 'supertest';
import * as appModule from './app';

const appExports = appModule as unknown as {
  default?: Application;
  app?: Application;
};

const app = appExports.default ?? appExports.app;

if (!app) {
  throw new Error('The Express application must be exported from src/app.ts');
}

describe('Express application', () => {
  it('handles HTTP requests and returns 404 for unregistered routes', async () => {
    const response = await request(app).get('/__unregistered_smoke_test_route__');

    expect(response.status).toBe(404);
  });

  it('exposes a health endpoint that answers 200', async () => {
    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
  });

  it('returns 404 with the standard error body for unknown routes', async () => {
    const response = await request(app).get('/api/unknown-resource');

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error');
    expect(response.body.error).toHaveProperty('code');
    expect(response.body.error).toHaveProperty('message');
  });

  it('does not leak the x-powered-by header', async () => {
    const response = await request(app).get('/health');

    expect(response.headers['x-powered-by']).toBeUndefined();
  });
});
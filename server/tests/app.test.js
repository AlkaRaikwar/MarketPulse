import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { ROLES, ROLE_VALUES } from '../src/constants/roles.js';
import { User } from '../src/models/user.model.js';
import { getEnv } from '../src/config/env.js';

const app = createApp();

test('GET / returns API identity', async () => {
  const response = await request(app).get('/');
  assert.equal(response.status, 200);
  assert.equal(response.body.data.name, 'MarketPulse API');
});

test('GET /api/health/live reports process liveness', async () => {
  const response = await request(app).get('/api/health/live');
  assert.equal(response.status, 200);
  assert.equal(response.body.data.status, 'alive');
});

test('GET /api/health/ready reports unavailable database as not ready', async () => {
  const response = await request(app).get('/api/health/ready');
  assert.equal(response.status, 503);
  assert.equal(response.body.data.status, 'not_ready');
});

test('unknown routes return a consistent 404 response', async () => {
  const response = await request(app).get('/api/does-not-exist');
  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
  assert.equal(response.body.error.code, 'ROUTE_NOT_FOUND');
  assert.ok(response.headers['x-request-id']);
});

test('disallowed browser origins receive 403', async () => {
  const response = await request(app)
    .get('/')
    .set('Origin', 'https://not-allowed.example');
  assert.equal(response.status, 403);
  assert.equal(response.body.error.code, 'CORS_ORIGIN_DENIED');
});

test('all four documented roles are represented', () => {
  assert.deepEqual(ROLE_VALUES, [
    'Admin',
    'Sales Manager',
    'Sales Representative',
    'Marketing Manager'
  ]);
  assert.equal(ROLES.ADMIN, 'Admin');
});

test('User schema requires a password hash and excludes it from JSON', () => {
  const user = new User({
    name: 'Test User',
    email: 'TEST@EXAMPLE.COM',
    passwordHash: 'hashed-value',
    role: ROLES.SALES_REPRESENTATIVE
  });

  assert.equal(user.email, 'test@example.com');
  assert.equal(user.isActive, true);
  assert.equal(user.toJSON().passwordHash, undefined);
  assert.equal(user.schema.path('passwordHash').options.select, false);
  assert.equal(user.schema.indexes().some(([keys, options]) =>
    keys.email === 1 && options.unique === true
  ), true);
});

test('environment parser rejects a missing MongoDB URI', () => {
  assert.throws(
    () => getEnv({ NODE_ENV: 'test', CLIENT_ORIGINS: 'http://localhost:5173' }),
    /MONGODB_URI is required/
  );
});

test('environment parser normalizes multiple allowed origins', () => {
  const env = getEnv({
    NODE_ENV: 'test',
    MONGODB_URI: 'mongodb://localhost:27017/marketpulse',
    CLIENT_ORIGINS: 'http://localhost:5173, https://marketpulse.example'
  });

  assert.deepEqual(env.clientOrigins, [
    'http://localhost:5173',
    'https://marketpulse.example'
  ]);
});

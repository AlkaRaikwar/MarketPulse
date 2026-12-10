import { getEnv } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { createApp } from './app.js';

let server;

async function start() {
  const env = getEnv();
  await connectDatabase(env.MONGODB_URI);

  const app = createApp({ clientOrigins: env.clientOrigins });
  server = app.listen(env.PORT, () => {
    console.info(`MarketPulse API listening on port ${env.PORT}`);
  });
}

async function shutdown(signal) {
  console.info(`${signal} received; shutting down MarketPulse API`);

  if (server) {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  }

  await disconnectDatabase();
  process.exit(0);
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

start().catch(async (error) => {
  console.error('Failed to start MarketPulse API:', error.message);
  await disconnectDatabase().catch(() => {});
  process.exit(1);
});

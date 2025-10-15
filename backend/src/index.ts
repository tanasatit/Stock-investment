import fastify from 'fastify';
import cors from '@fastify/cors';
import { userRoutes } from './api/user';
import { stockRoutes } from './api/stock';
import { websocketPlugin } from './api/websocket';

const server = fastify({
  logger: true,
});

async function main(): Promise<void> {
  try {
    // Register plugins
    await server.register(cors, {
      origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
    });

    // Register WebSocket handler
    await server.register(websocketPlugin);

    // Register route handlers
    await server.register(userRoutes, { prefix: '/api' });
    await server.register(stockRoutes, { prefix: '/api' });

    // Start server
    await server.listen({
      port: parseInt(process.env.PORT || '3001', 10),
      host: '0.0.0.0',
    });

    console.log('Server is running on http://localhost:3001');
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
}

main();

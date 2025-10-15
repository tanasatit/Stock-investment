import { FastifyInstance } from 'fastify';
import fastifyWebsocket from '@fastify/websocket';
import { redis } from '../lib/redis';

interface StockUpdate {
  symbol: string;
  price: number;
  timestamp: string;
}

export async function websocketPlugin(fastify: FastifyInstance): Promise<void> {
  await fastify.register(fastifyWebsocket);

  fastify.get('/ws', { websocket: true }, (connection, req) => {
    const { socket } = connection;

    // Create a Redis subscriber
    const subscriber = redis.duplicate();

    subscriber.subscribe('stock-updates', (err) => {
      if (err) {
        fastify.log.error(err, 'Redis subscription error');
        socket.close();
        return;
      }
    });

    subscriber.on('message', (_channel, message) => {
      try {
        const update: StockUpdate = JSON.parse(message);
        socket.send(JSON.stringify(update));
      } catch (error) {
        fastify.log.error(error, 'WebSocket message error');
      }
    });

    socket.on('close', async () => {
      try {
        await subscriber.unsubscribe();
        await subscriber.quit();
      } catch (error) {
        fastify.log.error(error, 'Error cleaning up Redis subscriber');
      }
    });
  });
}

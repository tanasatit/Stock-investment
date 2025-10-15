import { FastifyInstance, FastifyRequest } from 'fastify';
import { prisma } from '../lib/prisma';
import { redis } from '../lib/redis';

interface PriceParams {
  symbol: string;
}

interface PriceUpdateBody {
  symbol: string;
  price: number;
  currency: string;
}

export async function stockRoutes(fastify: FastifyInstance): Promise<void> {
  // Get trending stocks and highlights
  fastify.get('/trends', async (request, reply) => {
    const [stocks, highlights] = await Promise.all([
      prisma.stock.findMany({
        orderBy: { trendScore: 'desc' },
        take: 10,
      }),
      prisma.marketHighlight.findMany({
        orderBy: { timestamp: 'desc' },
        take: 5,
      }),
    ]);

    return { trends: stocks, highlights };
  });

  // Get real-time price for a symbol
  fastify.get<{
    Params: PriceParams;
  }>('/prices/:symbol', {
    schema: {
      params: {
        type: 'object',
        required: ['symbol'],
        properties: { symbol: { type: 'string' } },
      },
    },
  }, async (request, reply) => {
    const { symbol } = request.params;

    const cachedPrice = await redis.get(`price:${symbol}`);
    if (cachedPrice) return JSON.parse(cachedPrice);

    const stock = await prisma.stock.findUnique({
      where: { symbol: symbol.toUpperCase() },
    });

    if (!stock) return reply.status(404).send({ error: 'Stock not found' });

    return {
      symbol: stock.symbol,
      price: stock.latestPrice,
      currency: stock.currency,
      timestamp: stock.lastUpdated,
    };
  });

  // Update stock price
  fastify.post<{
    Body: PriceUpdateBody;
  }>('/prices/update', {
    schema: {
      body: {
        type: 'object',
        required: ['symbol', 'price', 'currency'],
        properties: {
          symbol: { type: 'string' },
          price: { type: 'number' },
          currency: { type: 'string' },
        },
      },
    },
  }, async (request, reply) => {
    const update = request.body;

    try {
      const stockData = {
        latestPrice: update.price,
        currency: update.currency,
        lastUpdated: new Date(),
        trendScore: 0,
      };

      const stock = await prisma.stock.update({
        where: { symbol: update.symbol.toUpperCase() },
        data: stockData,
      });

      await redis.setex(
        `price:${stock.symbol}`,
        60,
        JSON.stringify({
          symbol: stock.symbol,
          price: stock.latestPrice,
          currency: stock.currency,
          timestamp: stock.lastUpdated,
        })
      );

      await redis.publish('stock-updates', JSON.stringify({
        symbol: stock.symbol,
        price: stock.latestPrice,
        timestamp: stock.lastUpdated,
      }));

      return { success: true };
    } catch (error) {
      fastify.log.error(error, 'Error updating stock price');
      return reply.status(500).send({ error: 'Failed to update stock price' });
    }
  });
}

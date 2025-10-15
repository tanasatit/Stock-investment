import { FastifyInstance } from 'fastify';
import { prisma } from '../lib/prisma';
import { UserSchema } from '../models/schema';

export async function userRoutes(fastify: FastifyInstance): Promise<void> {
  // Get user preferences
  fastify.get('/preferences', {
    schema: {
      response: {
        200: {
          type: 'object',
          properties: {
            watchlist: { type: 'array', items: { type: 'string' } },
            sectors: { type: 'array', items: { type: 'string' } },
            riskTolerance: { type: 'string' },
          },
        },
        404: {
          type: 'object',
          properties: {
            error: { type: 'string' },
          },
        },
      },
    },
  }, async (request, reply) => {
    const userId = 'test-user';

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { preferences: true },
    });

    if (!user) {
      return reply.status(404).send({ error: 'User not found' });
    }

    return user.preferences;
  });

  // Update user preferences
  fastify.post('/preferences', {
    schema: {
      body: {
        type: 'object',
        required: ['watchlist', 'sectors', 'riskTolerance'],
        properties: {
          watchlist: { type: 'array', items: { type: 'string' } },
          sectors: { type: 'array', items: { type: 'string' } },
          riskTolerance: { type: 'string', enum: ['low', 'medium', 'high'] },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
          },
        },
        400: {
          type: 'object',
          properties: {
            error: { type: 'string' },
          },
        },
      },
    },
  }, async (request, reply) => {
    const userId = 'test-user';
    const preferences = request.body;

    try {
      UserSchema.shape.preferences.parse(preferences);

      await prisma.user.update({
        where: { id: userId },
        data: { preferences },
      });

      return { success: true };
    } catch (error) {
      return reply.status(400).send({ error: 'Invalid preferences format' });
    }
  });
}

import { z } from 'zod';

export const UserSchema = z.object({
  id: z.string().uuid(),
  displayName: z.string().min(1),
  email: z.string().email(),
  preferences: z.object({
    watchlist: z.array(z.string()),
    sectors: z.array(z.string()),
    riskTolerance: z.enum(['low', 'medium', 'high']),
  }),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const StockSchema = z.object({
  symbol: z.string().toUpperCase(),
  name: z.string(),
  exchange: z.string(),
  latestPrice: z.number().positive(),
  currency: z.string().length(3),
  lastUpdated: z.date(),
  trendScore: z.number().min(-1).max(1),
});

export const RecommendationSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid().optional(),
  symbol: z.string().toUpperCase(),
  rationale: z.string(),
  relevanceScore: z.number().min(0).max(1),
  createdAt: z.date(),
  source: z.enum(['AI', 'heuristic']),
});

export const MarketHighlightSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  summary: z.string(),
  relatedSymbols: z.array(z.string().toUpperCase()),
  severity: z.enum(['low', 'medium', 'high']),
  timestamp: z.date(),
});

export type User = z.infer<typeof UserSchema>;
export type Stock = z.infer<typeof StockSchema>;
export type Recommendation = z.infer<typeof RecommendationSchema>;
export type MarketHighlight = z.infer<typeof MarketHighlightSchema>;

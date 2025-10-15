# research.md

## Purpose
Resolve technical unknowns for the Stock Recommend feature and record decisions, rationale, and alternatives.

## Decisions

### Decision: Frontend framework
Decision: Use Next.js (React) with TypeScript.
Rationale: Fast developer experience, built-in SSR/SSG where helpful, easy deployment on Vercel, good ecosystem for PWAs and mobile-friendly UIs.
Alternatives considered:
- React CRA: simpler but lacks integrated routing/SSR features.
- Vue/Nuxt: comparable, but team familiarity assumed with React.

### Decision: Styling
Decision: Use Tailwind CSS for utility-first styling.
Rationale: Rapid UI iteration and small CSS bundles; fits responsive design needs.
Alternatives considered: Bootstrap, Chakra UI.

### Decision: Backend runtime
Decision: Node.js (TypeScript) with Fastify (or Express if simpler) for APIs.
Rationale: Good ecosystem for real-time integrations, fast performance, and easy JS/TS sharing between frontend and backend.
Alternatives considered: Python + FastAPI (good for AI services), but Node.js offers a unified stack.

### Decision: Database
Decision: PostgreSQL for structured user data and preferences; Redis for caching and pub/sub real-time channels.
Rationale: Strong relational features for user data, transactions; Redis provides low-latency caching and pub/sub for real-time updates.
Alternatives considered: MongoDB (less suited for relational preferences), Firebase (proprietary real-time but less flexible).

### Decision: Real-time updates
Decision: Use WebSockets with Socket.IO for real-time updates; fall back to server-sent events (SSE) or polling when necessary.
Rationale: Two-way communication allows pushing price updates and user interactions; Socket.IO has good fallbacks and client support.
Alternatives considered: SSE (simpler, one-way), third-party streaming (Pusher, Ably) for managed real-time.

### Decision: Stock data integration
Decision: Integrate with a reputable third-party stock data API (e.g., IEX Cloud, Alpha Vantage, or Finnhub). Use a server-side data ingestion service that normalizes data and publishes to Redis channels.
Rationale: Avoid direct client-side API keys; centralize normalization and caching.
Alternatives considered: Direct client API usage (less secure), paid data providers for lower latency.

### Decision: AI recommendations
Decision: Implement AI advisor as a separate service. Initially use an external large language model or hosted AI (OpenAI, Anthropic) for natural-language reasoning, paired with a rules-based filter for compliance and safety.
Rationale: Faster MVP delivery using hosted models while retaining control via rules and guardrails.
Alternatives considered: On-prem model hosting (higher cost/ops), model-free heuristics.

### Decision: Deployment
Decision: Host frontend on Vercel (Next.js) and backend on serverless or container-based services (AWS Lambda + API Gateway or AWS Fargate), with PostgreSQL on RDS and Redis via ElastiCache.
Rationale: Scales well, managed services reduce ops burden. Vercel simplifies frontend deployment and CDN.
Alternatives considered: Full container orchestration (ECS/EKS), GCP/Azure equivalents.

## Research Tasks
- Evaluate pricing and rate limits for candidate stock data providers (IEX Cloud, Finnhub, Alpha Vantage)
- Prototype Socket.IO vs SSE performance under 5k concurrent clients
- Define AI prompt templates and safety filters for financial suggestions
- Confirm regulatory/privacy constraints for storing user preferences in target markets

## Next Steps
- Create `data-model.md` defining entities and validation rules
- Draft OpenAPI contract for core endpoints
- Create `quickstart.md` with local dev steps

# Quickstart: Stock Recommend (local development)

## Prerequisites
- Node.js 20+
- PostgreSQL (local or Docker)
- Redis (local or Docker)
- yarn or npm

## Setup
1. Clone repository
2. Install dependencies

```bash
# from repository root
yarn install
```

3. Create `.env` from `.env.example` and set database/redis credentials and API keys

4. Run database migrations (example using prisma/migrations)

```bash
# example
yarn prisma migrate dev
```

5. Start backend and frontend in development

```bash
# Start backend
cd backend
yarn dev

# Start frontend (in parallel)
cd frontend
yarn dev
```

6. Open http://localhost:3000

## Notes
- For real-time testing, seed stock data or connect to a sandbox data provider.
- AI recommendations require API keys for chosen provider (set in `.env`).

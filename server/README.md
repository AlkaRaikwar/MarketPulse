# MarketPulse API

Express 5 API foundation for MarketPulse.

## Requirements
- Node.js 20+
- MongoDB local instance or MongoDB Atlas connection string

## Setup
```bash
cd server
npm install
Copy-Item .env.example .env   # PowerShell
# cp .env.example .env       # macOS/Linux
npm run dev
```

Set `MONGODB_URI` and `CLIENT_ORIGINS` in `.env`. Do not commit real credentials.

## Scripts
- `npm run dev` — start with Node watch mode.
- `npm start` — start production process.
- `npm test` — run Node test runner tests.

## Endpoints
- `GET /api/health/live` — process liveness.
- `GET /api/health/ready` — readiness; returns 503 until MongoDB is connected.

## Current implementation
This phase adds the server bootstrap, configuration validation, MongoDB connection lifecycle, HTTP middleware, health endpoints, error handling, role constants and initial User schema. Login, registration, token issuance, authorization middleware and business routes are not implemented in this phase.

## Next
Complete the authentication policy decisions, then add password hashing, login/logout/session lifecycle, authentication middleware, RBAC and integration tests.

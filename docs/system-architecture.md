# MarketPulse — System Architecture

## Architectural style
Use a modular monolith for the first release: one React client, one Express API, and one MongoDB database. Organize backend code by domain; keep route handlers thin; place business rules in services and persistence definitions/indexes in Mongoose models.

## Current backend foundation
- Express 5 application factory in `server/src/app.js`.
- Startup and graceful shutdown in `server/src/server.js`.
- Zod-based environment validation in `server/src/config/env.js`.
- Mongoose connection lifecycle in `server/src/config/database.js`.
- Helmet, explicit CORS, bounded JSON/urlencoded bodies and request IDs.
- Liveness and database-readiness routes.
- Central 404/error response handling.
- Canonical role constants and initial User schema.
- Authentication endpoints, RBAC middleware and business domains are not yet implemented.

## Logical topology
```mermaid
flowchart LR
 U[Users] --> FE[React Client - planned]
 FE -->|HTTPS JSON| API[Express API]
 API --> MW[Security, request ID, validation, auth]
 MW --> DOM[Controllers and domain services - planned]
 DOM --> DB[(MongoDB)]
 DOM -. optional .-> AI[AI Provider Adapter - planned]
```

## Backend request lifecycle
1. Express applies security headers, CORS, body limits and request ID.
2. Route-specific middleware will authenticate, authorize and validate protected requests.
3. Controller delegates to domain service.
4. Service enforces business rules and reads/writes MongoDB.
5. Controller returns safe JSON.
6. Central not-found and error middleware normalizes failures.

## Deployment topology
Vercel hosts React; Railway hosts Node/Express; MongoDB Atlas hosts production data. Configure explicit CORS origins, HTTPS, environment secrets, health checks and database network access.

## Open decisions
Tenant/workspace model, registration/provisioning, production token/session policy, sales-manager scope and AI provider remain unresolved and must be recorded before implementation.

# MarketPulse
> **Build. Analyze. Prioritize. Convert.**

MarketPulse is an educational MERN-stack B2B sales and marketing intelligence platform for target-company records, engagement insights, lead and campaign workflows, and sales analytics.

## Project status
- [x] Phase 1: project and ten-feature documentation.
- [x] Phase 2 foundation branch: Express server bootstrap, validated environment configuration, MongoDB connection lifecycle, health endpoints, common middleware and initial User model.
- [ ] Authentication endpoints, password hashing, JWT/session lifecycle and RBAC.
- [ ] Remaining eight core business modules, responsive client and deployment.

The repository is developed in phase branches. A feature is not considered complete until implementation and automated verification are present and reviewed.

## Product workflow
Admin manages users; teams create target companies and contacts; sales representatives manage leads and follow-ups; a demonstration ERP website sends activity events; the API calculates intent scores from engagement; marketing managers build target audiences; role-scoped dashboards report outcomes. AI assistance is an optional extension and must not be required for core functionality.

## Ten workstreams
1. Authentication and user management.
2. Company and account management.
3. Contact and lead management.
4. Website activity and visitor tracking.
5. Buying-intent scoring.
6. Marketing campaign management.
7. Analytics dashboard.
8. Task management and notifications.
9. Responsive neon-themed UI and UX.
10. Optional AI-powered capabilities.

Detailed requirements, implementation guides and architecture are maintained in `docs/features/`.

## Technology
- Client: React (planned).
- API: Node.js, Express 5, Mongoose.
- Database: MongoDB.
- Validation: Zod.
- Security foundation: Helmet, explicit CORS, environment validation.
- Tests: Node.js test runner and Supertest.
- Deployment target: Vercel (client), Railway (API), MongoDB Atlas (database).

## Repository structure
```text
MarketPulse/
├── client/                  # React client (planned)
├── server/
│   ├── src/
│   │   ├── config/           # environment and database
│   │   ├── constants/        # role definitions
│   │   ├── middleware/       # request IDs and error handling
│   │   ├── models/           # Mongoose models
│   │   ├── routes/           # API routes
│   │   ├── app.js
│   │   └── server.js
│   └── tests/
├── docs/
│   ├── features/             # description, README and architecture per feature
│   ├── tasks/
│   └── *.md
└── tests/                    # cross-project tests (planned)
```

## Run the backend
Requirements: Node.js 20+ and a reachable MongoDB instance.

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, use `Copy-Item .env.example .env`. Set a valid `MONGODB_URI` and allowed frontend origins in `.env`.

- `GET /api/health/live`: process liveness.
- `GET /api/health/ready`: readiness; returns 503 until MongoDB is connected.

See [server README](server/README.md) for details.

## Security and configuration
Never commit `.env`, database credentials, JWT secrets or AI provider keys. Password hashes are never returned. Backend authorization is authoritative. Tenant/workspace design, account-creation policy and production token strategy must be finalized before the related production features are implemented.

## Deployment
Vercel, Railway and MongoDB Atlas are targets only. No production deployment is claimed.

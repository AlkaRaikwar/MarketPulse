# MarketPulse
> **Build. Analyze. Prioritize. Convert.**

MarketPulse is an educational MERN-stack B2B sales and marketing intelligence platform inspired by account-based marketing and go-to-market workflows. It helps teams maintain target-company records, understand engagement, prioritize accounts, manage leads and campaigns, and monitor sales performance.

## Status
**Documentation and architecture planning.** The current repository contains frontend/backend folder scaffolding and feature task placeholders. Application code, runtime configuration, automated tests, and deployment are not yet implemented. This README describes the planned product; it does not claim the features are already working.

## End-to-end workflow
1. Admin manages users and roles.
2. Teams create target companies and associate contacts.
3. Sales representatives manage leads, interactions, and follow-up tasks.
4. A demonstration ERP website sends visitor activity events to the API.
5. The backend processes events and updates buying-intent scores (0–100).
6. Marketing managers create campaigns and define target audiences.
7. Users monitor role-scoped metrics and notifications.
8. Optional AI services summarize accounts, answer sales questions, and assist with campaign content.

## Ten workstreams
| # | Feature | Scope |
|---|---|---|
| 01 | Authentication and User Management | Registration/provisioning, login, logout, password security, JWT, profiles, RBAC |
| 02 | Company and Account Management | Company CRUD, details, search, filters, sorting, pagination, archive |
| 03 | Contact and Lead Management | Contacts, lead pipeline, assignment, notes, follow-ups, conversion |
| 04 | Website Activity and Visitor Tracking | Demo-site events, sessions, timeline, enquiry capture |
| 05 | Buying Intent Scoring Engine | Server-side scoring, normalization, classification, idempotency |
| 06 | Marketing Campaign Management | Campaign lifecycle, audience criteria, target accounts, metrics |
| 07 | Analytics Dashboard | Database-backed KPIs, charts, aggregation, role-scoped reports |
| 08 | Task Management and Notifications | Follow-up tasks, due dates, persistent and real-time notifications |
| 09 | Responsive UI and User Experience | Responsive neon-themed shell, accessible reusable components |
| 10 | AI-Powered Capabilities | Optional account summaries, sales assistant, natural-language search, campaign generation |

Features 1–8 cover the core functional modules in the supplied brief. Feature 9 captures its responsive-interface objective. Feature 10 is an optional advanced extension; the core platform must work without an AI provider or key.

## Technology direction
- Frontend: React, JavaScript, React Router, Axios/Fetch, Tailwind CSS (proposed), Recharts (proposed).
- Backend: Node.js, Express.js, REST APIs, Mongoose, bcrypt, JWT.
- Database: MongoDB (local development or MongoDB Atlas).
- Realtime: Socket.IO.
- Testing: Node.js test runner or an agreed framework, API tests, frontend tests, Postman.
- Deployment target: Vercel (frontend), Railway (backend), MongoDB Atlas (database).

## Repository layout
```text
MarketPulse/
├── client/                 # React application
├── server/                 # Express API and domain services
├── docs/
│   ├── features/           # Description, README and architecture per feature
│   ├── tasks/
│   ├── project-overview.md
│   ├── system-architecture.md
│   ├── database-design.md
│   └── api-documentation.md
├── tests/
│   ├── client/
│   └── server/
└── README.md
```

## Documentation
Each feature folder contains `description.md` (requirements and acceptance criteria), `README.md` (implementation guide and verification), and `architecture.md` (components, flow, data and security). See [project overview](docs/project-overview.md), [system architecture](docs/system-architecture.md), [database design](docs/database-design.md), and [API contract](docs/api-documentation.md).

## Local development
The scaffold is not yet runnable. Exact setup commands will be added when package manifests and scripts are implemented. Planned environment variables will be documented in `.env.example`; never commit real credentials, JWT secrets, database URLs, or AI keys.

## Security principles
Hash passwords; validate and authorize every protected API request; keep secrets in environment variables; never trust client-supplied roles, ownership or intent scores; scope records on the server; make event ingestion idempotent; and treat AI output as untrusted.

## Deployment plan
Provision MongoDB Atlas, deploy the Express API to Railway, deploy React to Vercel, configure HTTPS/CORS/cookies/secrets/health checks, then run production smoke tests. Deployment is a future milestone, not a current deployment claim.

## Requirements source
Functional scope follows the supplied **MarketPulse – AI-Powered B2B Sales & Marketing Intelligence Platform** project documentation. Unspecified decisions (tenant boundaries, registration policy, production token strategy) must be resolved explicitly before implementation.

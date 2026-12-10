# MarketPulse — System Architecture

## Architectural style
Use a modular monolith for the first release: one React client, one Express API, and one MongoDB database. Organize backend code by domain; keep route handlers thin; place business rules in services and persistence definitions/indexes in Mongoose models. This is straightforward to deploy while maintaining module boundaries.

## Logical topology
```mermaid
flowchart LR
 U[Sales and Marketing Users] --> FE[React Client]
 V[Demo ERP Website] -->|tracked events| API[Express REST API]
 FE -->|HTTPS JSON + auth| API
 API --> AUTH[Authentication and RBAC]
 API --> DOM[Controllers and Domain Services]
 DOM --> DB[(MongoDB)]
 DOM --> RT[Socket.IO]
 RT --> FE
 DOM -. optional .-> AI[AI Provider Adapter]
```

## Frontend layers
- Application shell: router, authenticated layout, sidebar, top navigation and role-aware navigation.
- Pages: dashboard, companies, company details, contacts, leads, activities, campaigns, tasks, notifications, users and profile.
- Shared components: tables, filters, forms, dialogs, status badges, score indicators, charts, skeletons and empty/error states.
- State/API: auth context, data hooks, centralized HTTP client and response normalization.
- Route guards improve UX; they are not a security boundary.

## Backend layers
- Routes map HTTP methods/paths to middleware and controllers.
- Middleware handles authentication, role/resource authorization, validation, rate limits and errors.
- Controllers translate HTTP input/output and call services.
- Services own account, CRM, tracking, scoring, campaign, analytics, task, notification and AI rules.
- Models define Mongoose schemas, references, timestamps and indexes.
- Config/utilities handle environment validation, DB connection, logging, pagination and safe response helpers.

## Request lifecycle
1. Client sends HTTPS request.
2. Security and CORS middleware validate request/origin.
3. Authentication resolves the user.
4. Authorization checks role and resource scope.
5. Validation checks params, query and body.
6. Controller calls domain service.
7. Service enforces invariants and reads/writes MongoDB.
8. Controller returns safe JSON; domain events may persist notifications and emit Socket.IO updates.
9. Central error handler maps known errors to safe HTTP responses.

## Domain boundaries
| Domain | Owns |
|---|---|
| Identity | Users, credentials, roles, profile, session/token lifecycle |
| Accounts | Company records and account ownership |
| CRM | Contacts, leads, stages, notes, assignments |
| Engagement | Visitor sessions and activity events |
| Intent | Scoring rules, idempotent processing and score breakdown |
| Campaigns | Campaign definitions, audience rules, campaign-account links |
| Analytics | Read-only aggregation and KPI calculations |
| Work management | Tasks, due dates and notifications |
| AI | Optional provider abstraction and guarded AI use cases |

## Cross-cutting requirements
Validate at API boundaries and enforce invariants in services. Use server-side pagination/filtering/sorting. Index observed query patterns. Never return password hashes, token hashes or secrets. Deduplicate event ingestion. Scope analytics before aggregation. Redact credentials and personal data from logs.

## Deployment topology
Vercel hosts React; Railway hosts Node/Express and Socket.IO; MongoDB Atlas hosts production data. Configure explicit CORS origins, HTTPS, cookie settings if applicable, health checks, environment secrets and database network access.

## Open architecture decisions
The brief does not specify tenant/workspace model, invitation flow, production token storage, audit retention or AI provider. Record decisions before implementation; this document is a proposal, not evidence of existing code.

# Analytics Dashboard — Architecture

## Responsibility
Provide a centralized dashboard with database-backed sales and marketing insights.

## Scope boundary
KPIs: companies, contacts, leads, high-intent accounts, active campaigns, converted leads, conversion rate, revenue pipeline. Charts: leads by status, companies by industry, monthly lead generation, campaign performance, high-intent accounts, representative performance.

## Component responsibilities

### Frontend
- Feature page owns route-level composition and user interaction.
- Shared components render forms, lists, details, filters, status/score indicators and feedback states.
- Feature API module uses the centralized HTTP client.
- Frontend guards improve navigation UX but never replace backend authorization.

### Backend
- Route declares endpoint and middleware order.
- Controller translates HTTP input/output and calls the domain service.
- Service enforces business rules and orchestrates persistence.
- Mongoose model defines schema, references, timestamps and indexes.
- Shared middleware handles authentication, authorization, validation and errors.

## Dependencies
Companies, Contacts, Leads, Campaigns, CampaignAccounts, Tasks, auth/RBAC and indexes.

## Planned API surface
- `GET /api/analytics/dashboard.`

## Request and data flow
1. User or demo client initiates the action.
2. React page calls its feature API module; external event sources call the API directly where appropriate.
3. Express applies authentication where required, role/resource authorization and request validation.
4. Controller delegates to the domain service.
5. Service enforces invariants and reads/writes MongoDB.
6. Controller returns a safe response.
7. If a domain event is produced, explicitly connected services (scoring, notifications or analytics) process it.
8. Client updates and renders loading, success, empty or error state.

## Invariants
- Define numerator, denominator, date window and inclusion rules for every metric.
- Apply role/assignment scope before aggregation.
- Bound date ranges and use indexed match stages.

## Failure handling and observability
- Return consistent validation, authentication, authorization, not-found and conflict errors.
- Do not expose stack traces, database internals or secrets.
- Log correlation ID, operation, outcome and latency; redact credentials and sensitive data.
- Make retried writes safe where duplicate processing is possible.
- Add operational metrics before production launch.

## Verification
- [ ] Known fixtures
- [ ] role-scoped results
- [ ] zero denominator
- [ ] date range
- [ ] empty and large datasets.

## Status and decision log
**Proposed architecture — not implemented.** Record implementation decisions, contract changes and PR links here. Resolve unspecified policies explicitly before finalizing related code.

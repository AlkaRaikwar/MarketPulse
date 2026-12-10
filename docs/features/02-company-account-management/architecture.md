# Company and Account Management — Architecture

## Responsibility
Create a centralized database of potential customer companies and support account discovery and maintenance.

## Scope boundary
Create/list/detail/update/archive companies; search, filter, sort and paginate. Fields: name, website, industry, location, employee count, annual revenue, size, status, intent score and created date.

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
Auth/RBAC, Company model, indexes, list query validation, contact/lead/activity relationships.

## Planned API surface
- `GET/POST /api/companies`
- `GET/PATCH/DELETE /api/companies/:id (DELETE uses archive semantics).`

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
- Company means a prospect/customer business account, not the MarketPulse tenant.
- Intent score is server-maintained.
- Validate numeric, URL and enum fields.
- Prefer archive when related records exist.

## Failure handling and observability
- Return consistent validation, authentication, authorization, not-found and conflict errors.
- Do not expose stack traces, database internals or secrets.
- Log correlation ID, operation, outcome and latency; redact credentials and sensitive data.
- Make retried writes safe where duplicate processing is possible.
- Add operational metrics before production launch.

## Verification
- [ ] CRUD/archive
- [ ] filter/sort/page combinations
- [ ] invalid ObjectId
- [ ] missing record
- [ ] role checks
- [ ] client cannot overwrite intent score.

## Status and decision log
**Proposed architecture — not implemented.** Record implementation decisions, contract changes and PR links here. Resolve unspecified policies explicitly before finalizing related code.

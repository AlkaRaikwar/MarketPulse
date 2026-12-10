# Buying Intent Scoring Engine — Architecture

## Responsibility
Calculate account interest from recorded engagement and prioritize sales follow-up.

## Scope boundary
Backend scoring, normalized 0–100 score, Low/Medium/High classification, breakdown, automatic recalculation and duplicate protection.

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
Activity ingestion, Company model, event idempotency, scoring service, company APIs.

## Planned API surface
- `POST /api/activities triggers scoring`
- `GET /api/companies/:id includes breakdown`
- `GET /api/companies?sort=-intentScore.`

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
- Backend-only scoring; clamp 0–100.
- Define repeat-visit window/semantics before coding.
- Persist contribution breakdown.
- Deduplicate event processing; use transaction or idempotent processing record where feasible.

## Failure handling and observability
- Return consistent validation, authentication, authorization, not-found and conflict errors.
- Do not expose stack traces, database internals or secrets.
- Log correlation ID, operation, outcome and latency; redact credentials and sensitive data.
- Make retried writes safe where duplicate processing is possible.
- Add operational metrics before production launch.

## Verification
- [ ] Every weight
- [ ] normalization
- [ ] boundaries 39/40/69/70
- [ ] duplicate event
- [ ] repeat policy
- [ ] score consistency.

## Status and decision log
**Proposed architecture — not implemented.** Record implementation decisions, contract changes and PR links here. Resolve unspecified policies explicitly before finalizing related code.

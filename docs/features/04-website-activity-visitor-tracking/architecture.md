# Website Activity and Visitor Tracking — Architecture

## Responsibility
Record potential-customer engagement on a demonstration ERP website and show activity in MarketPulse.

## Scope boundary
Demo pages: Home, Product, Pricing, About, Contact and brochure download. Capture visitor/session IDs, events, activity timeline and enquiry; enquiry may create a lead.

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
Company, Activity model, ingestion policy, tracking client, scoring event contract.

## Planned API surface
- `POST /api/activities`
- `GET /api/companies/:id/activities.`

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
- No commercial-grade anonymous company identification or IP-based enrichment.
- Validate event type, size, time and company association.
- Require eventId for idempotency.
- Minimize personal data and document consent/retention for real deployment.

## Failure handling and observability
- Return consistent validation, authentication, authorization, not-found and conflict errors.
- Do not expose stack traces, database internals or secrets.
- Log correlation ID, operation, outcome and latency; redact credentials and sensitive data.
- Make retried writes safe where duplicate processing is possible.
- Add operational metrics before production launch.

## Verification
- [ ] Valid/invalid payload
- [ ] duplicate event
- [ ] session order
- [ ] company association
- [ ] enquiry-to-lead behavior.

## Status and decision log
**Proposed architecture — not implemented.** Record implementation decisions, contract changes and PR links here. Resolve unspecified policies explicitly before finalizing related code.

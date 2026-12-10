# AI-Powered Capabilities (Advanced Extension) — Architecture

## Responsibility
Add optional AI workflows without making the core platform dependent on an AI provider.

## Scope boundary
AI account summary from activity; sales assistant recommendations; natural-language search translated into filters; campaign content generation; configurable provider adapter.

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
Company/activity/lead/campaign services, auth, provider config, prompts and rate limits.

## Planned API surface
- `POST /api/ai/account-summary`
- `POST /api/ai/sales-assistant`
- `POST /api/ai/natural-language-search`
- `POST /api/ai/campaign-content.`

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
- AI disabled without provider config.
- Never send credentials or unnecessary personal data.
- Authorization occurs before context retrieval.
- Model output is untrusted.
- Validate filters and sanitize content.
- Human approval before persistence.
- Redact secrets in logs.

## Failure handling and observability
- Return consistent validation, authentication, authorization, not-found and conflict errors.
- Do not expose stack traces, database internals or secrets.
- Log correlation ID, operation, outcome and latency; redact credentials and sensitive data.
- Make retried writes safe where duplicate processing is possible.
- Add operational metrics before production launch.

## Verification
- [ ] No-key fallback
- [ ] provider errors
- [ ] role-scoped context
- [ ] invalid filters
- [ ] prompt injection
- [ ] human review.

## Status and decision log
**Proposed architecture — not implemented.** Record implementation decisions, contract changes and PR links here. Resolve unspecified policies explicitly before finalizing related code.

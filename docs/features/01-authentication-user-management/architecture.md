# Authentication and User Management — Architecture

## Responsibility
Implement secure authentication and role-based authorization for Admin, Sales Manager, Sales Representative and Marketing Manager.

## Scope boundary
Registration or admin provisioning (policy TBD), login/logout, password hashing, JWT authentication, protected frontend/backend routes, role authorization, profile and password change.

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
Users, DB connection, environment validation, auth services/routes, validation/error middleware, client auth state.

## Planned API surface
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `PATCH /api/users/me`
- `PATCH /api/users/me/password`
- `GET/POST /api/users (admin).`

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
- Normalize email and enforce uniqueness.
- Decide production token/session strategy before launch.
- For cookies use HttpOnly, Secure in production and suitable SameSite; consider CSRF protection.
- If refresh tokens are used, hash at rest, rotate and revoke them.
- Never trust browser-supplied role or ownership.

## Failure handling and observability
- Return consistent validation, authentication, authorization, not-found and conflict errors.
- Do not expose stack traces, database internals or secrets.
- Log correlation ID, operation, outcome and latency; redact credentials and sensitive data.
- Make retried writes safe where duplicate processing is possible.
- Add operational metrics before production launch.

## Verification
- [ ] Registration and duplicate email
- [ ] correct/incorrect login
- [ ] missing/expired/revoked credential
- [ ] role and resource denial
- [ ] password change
- [ ] safe response excludes passwordHash.

## Status and decision log
**Proposed architecture — not implemented.** Record implementation decisions, contract changes and PR links here. Resolve unspecified policies explicitly before finalizing related code.

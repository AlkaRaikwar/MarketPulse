# Authentication and User Management — Feature Description

## Objective
Implement secure authentication and role-based authorization for Admin, Sales Manager, Sales Representative and Marketing Manager.

## Scope
Registration or admin provisioning (policy TBD), login/logout, password hashing, JWT authentication, protected frontend/backend routes, role authorization, profile and password change.

## Functional requirements
- [ ] Users authenticate before protected pages/APIs.
- [ ] Passwords are bcrypt hashes only.
- [ ] Backend validates credentials and permissions on every protected request.
- [ ] Invalid credentials return safe errors.
- [ ] Users only access permitted resources.
- [ ] Profile updates cannot change protected fields.

## Business and security rules
- Normalize email and enforce uniqueness.
- Decide production token/session strategy before launch.
- For cookies use HttpOnly, Secure in production and suitable SameSite; consider CSRF protection.
- If refresh tokens are used, hash at rest, rotate and revoke them.
- Never trust browser-supplied role or ownership.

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

## Testing checklist
- [ ] Registration and duplicate email
- [ ] correct/incorrect login
- [ ] missing/expired/revoked credential
- [ ] role and resource denial
- [ ] password change
- [ ] safe response excludes passwordHash.

## Acceptance criteria
- [ ] Valid users sign in; unauthorized calls fail; backend role/resource checks work; passwords are hashed and never returned; logout follows chosen session strategy.

## Status
**Planned — not implemented.** Update this section with implementation PRs, test evidence and release details.

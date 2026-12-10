# Authentication and User Management — Feature Description

## Objective
Implement secure authentication and role-based authorization for Admin, Sales Manager, Sales Representative and Marketing Manager.

## Scope
Registration or admin provisioning (policy TBD), login/logout, password hashing, JWT authentication, protected frontend/backend routes, role authorization, profile and password change.

## Functional requirements
- [ ] Users authenticate before protected pages/APIs.
- [x] Initial User schema supports name, normalized email, passwordHash, role and active state.
- [ ] Passwords are hashed before persistence; plaintext is never stored.
- [ ] Backend validates credentials and permissions on every protected request.
- [ ] Invalid credentials return safe errors.
- [ ] Users only access permitted resources.
- [ ] Profile updates cannot change protected fields.

## Business and security rules
- Normalize email and enforce a unique database index.
- Decide account creation and production token/session strategy before auth endpoints.
- For cookie credentials use HttpOnly, Secure in production and suitable SameSite; consider CSRF protection.
- If refresh tokens are used, hash at rest, rotate and revoke them.
- Never trust browser-supplied role or ownership.

## Dependencies
Backend foundation, DB connection, environment validation, User model, auth services/routes, validation/error middleware, client auth state.

## Planned API surface
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/me`
- `PATCH /api/users/me`
- `PATCH /api/users/me/password`
- `GET/POST /api/users` (admin-only user administration)

## Testing checklist
- [x] User schema role, email normalization, passwordHash exclusion and unique index.
- [ ] Registration and duplicate email.
- [ ] Correct/incorrect login.
- [ ] Missing/expired/revoked credential.
- [ ] Role and resource denial.
- [ ] Password change.
- [ ] Safe response excludes passwordHash.

## Acceptance criteria
The identity model is established. Authentication, authorization, credential lifecycle and protected profile behavior remain incomplete until the tests above pass.

## Status
**In progress — Phase 2 foundation.** See [architecture.md](architecture.md) and [backend task](../../tasks/task-02-authentication-authorization.md).

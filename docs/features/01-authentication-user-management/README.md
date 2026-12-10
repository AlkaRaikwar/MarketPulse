# Authentication and User Management

Implementation guide for this MarketPulse workstream.

## Purpose
Implement secure authentication and role-based authorization for Admin, Sales Manager, Sales Representative and Marketing Manager.

## Included functionality
Registration or admin provisioning (policy TBD), login/logout, password hashing, JWT authentication, protected frontend/backend routes, role authorization, profile and password change.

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

Full request/response schemas, authorization rules and pagination conventions belong in [the API contract](../../api-documentation.md).

## Development workflow
1. Confirm the requirements in [description.md](description.md).
2. Review [architecture.md](architecture.md) before changing source files.
3. Implement schema/service/controller/route responsibilities where applicable.
4. Implement the React page/components and API integration where applicable.
5. Add unit, integration and permission tests.
6. Update this README and the API contract when behavior changes.
7. Link the implementation PR and verification evidence below.

## Verification
- [ ] Registration and duplicate email
- [ ] correct/incorrect login
- [ ] missing/expired/revoked credential
- [ ] role and resource denial
- [ ] password change
- [ ] safe response excludes passwordHash.

## Status
**Planned — no implementation is claimed yet.**

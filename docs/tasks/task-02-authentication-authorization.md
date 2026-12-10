# Authentication and Role-Based Authorization

## Objective
Implement secure user authentication and role-based authorization.

## Scope
- User identity model with normalized unique email, password hash, active state and the four project roles.
- Registration/provisioning policy (decision required).
- Password hashing and login/logout.
- Authentication middleware and role/resource authorization.
- Safe current-user profile and password-change flows.
- Token/session lifecycle (production strategy decision required).

## Dependencies
Backend foundation, validated environment configuration, MongoDB connection, User model, centralized error handling and request validation.

## Acceptance Criteria
- Passwords are stored only as secure hashes and never returned by API responses.
- Duplicate normalized emails are rejected by a database unique index.
- Inactive users cannot authenticate.
- Protected API requests reject missing, invalid, expired or revoked credentials.
- Authorization is enforced server-side for all protected resources.
- Client-supplied role/ownership fields cannot elevate privileges.
- Login/logout and session behavior are covered by automated tests.
- Secrets are environment-configured and never committed.

## Decisions required before auth endpoints
- Account creation: self-registration, invitation, or admin-only provisioning.
- Production credential transport: secure HttpOnly cookie strategy (including CSRF controls) or Authorization header strategy.
- Access-token lifetime and whether refresh sessions are required.

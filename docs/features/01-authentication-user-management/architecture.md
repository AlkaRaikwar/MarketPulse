# Authentication and User Management — Architecture

## Responsibility
Provide identity, credential verification and role/resource authorization for MarketPulse.

## Current implementation (Phase 2)
- `server/src/constants/roles.js`: canonical role values from the project overview.
- `server/src/models/user.model.js`: Mongoose User schema with normalized email, unique index, passwordHash excluded by default, JSON serialization redaction and active flag.
- Authentication routes, password hashing, JWT issuance/verification, sessions and RBAC middleware are not implemented yet.

## Planned component responsibilities

### Frontend
- Login and account-management pages call the centralized API client.
- Auth context stores only the safe current-user representation and loading/auth state.
- Route guards improve navigation UX; backend remains authoritative.

### Backend
- Auth routes validate input and call auth services.
- Auth service verifies password hashes and creates/ends credentials according to the approved token policy.
- Authentication middleware resolves the request user.
- Authorization middleware checks role and resource scope.
- User model persists identity and credential metadata; credential material is never returned.

## Current data model
- name: required, trimmed string.
- email: required, lowercase, trimmed, unique index.
- passwordHash: required, select:false, removed from JSON/object serialization.
- role: one of Admin, Sales Manager, Sales Representative, Marketing Manager.
- isActive: boolean, defaults true.
- timestamps: createdAt and updatedAt.

## Decisions required
1. Account creation: self-registration, invitation, or admin-only provisioning.
2. Credential transport: secure HttpOnly cookie (with CSRF strategy) or Authorization header.
3. Access-token lifetime and whether refresh sessions are required.
4. Sales Manager team visibility and exact resource-level permission matrix.

## Security invariants
- Hash passwords using a suitable password-hashing algorithm before database writes.
- Never return passwordHash or token secrets.
- Reject inactive accounts.
- Never trust role or ownership from request bodies.
- Enforce authorization in backend services/routes, not only React.
- Store secrets only in environment configuration.

## Verification
See the feature description and `server/tests/app.test.js`. Authentication-specific integration tests will be added with the auth endpoints.

## Status
**In progress — foundation only.** Do not treat the current User model as a completed authentication system.

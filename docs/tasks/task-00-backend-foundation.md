# Backend Foundation

## Objective
Create a stable and testable Express/MongoDB foundation for the MarketPulse API.

## Scope
- Node.js package manifest and scripts.
- Environment validation.
- MongoDB connection/disconnection lifecycle.
- Express app factory and server bootstrap.
- Security headers, explicit CORS and body limits.
- Request IDs, not-found and centralized error handling.
- Liveness/readiness endpoints.
- Canonical project roles and initial User schema.
- Automated tests for app behavior and schema invariants.

## Dependencies
Project overview, system architecture and database design.

## Acceptance Criteria
- Server configuration fails fast with actionable messages when required environment values are absent.
- Database connection is established before API listening begins.
- Liveness endpoint works independently of database readiness.
- Readiness endpoint reports 503 when database is unavailable.
- Errors use a consistent JSON envelope and request ID.
- Password hash is excluded from ordinary User queries and JSON serialization.
- Four roles match the project overview exactly.
- Automated tests pass.

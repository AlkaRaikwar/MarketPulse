# Contact and Lead Management

Implementation guide for this MarketPulse workstream.

## Purpose
Manage people at target companies and track sales opportunities through a defined pipeline.

## Included functionality
Contact CRUD and company association; lead create, company/contact link, representative assignment, status, notes, follow-up and conversion tracking.

## Dependencies
Auth/RBAC, Companies, Contacts, Leads, tasks and notifications.

## Planned API surface
- `GET/POST /api/contacts`
- `GET/PATCH/DELETE /api/contacts/:id`
- `GET/POST /api/leads`
- `GET/PATCH /api/leads/:id.`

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
- [ ] Company/contact relationship
- [ ] assignment and visibility
- [ ] valid/invalid stages
- [ ] status notifications
- [ ] conversion reporting.

## Status
**Planned — no implementation is claimed yet.**

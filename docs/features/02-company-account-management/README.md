# Company and Account Management

Implementation guide for this MarketPulse workstream.

## Purpose
Create a centralized database of potential customer companies and support account discovery and maintenance.

## Included functionality
Create/list/detail/update/archive companies; search, filter, sort and paginate. Fields: name, website, industry, location, employee count, annual revenue, size, status, intent score and created date.

## Dependencies
Auth/RBAC, Company model, indexes, list query validation, contact/lead/activity relationships.

## Planned API surface
- `GET/POST /api/companies`
- `GET/PATCH/DELETE /api/companies/:id (DELETE uses archive semantics).`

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
- [ ] CRUD/archive
- [ ] filter/sort/page combinations
- [ ] invalid ObjectId
- [ ] missing record
- [ ] role checks
- [ ] client cannot overwrite intent score.

## Status
**Planned — no implementation is claimed yet.**

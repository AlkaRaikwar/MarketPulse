# Company and Account Management — Feature Description

## Objective
Create a centralized database of potential customer companies and support account discovery and maintenance.

## Scope
Create/list/detail/update/archive companies; search, filter, sort and paginate. Fields: name, website, industry, location, employee count, annual revenue, size, status, intent score and created date.

## Functional requirements
- [ ] Company appears after creation.
- [ ] Search by name; filter industry/location/size/status; sort by intent/revenue; paginate server-side.
- [ ] Status is Prospect, Customer or Inactive.
- [ ] Detail includes related activity.

## Business and security rules
- Company means a prospect/customer business account, not the MarketPulse tenant.
- Intent score is server-maintained.
- Validate numeric, URL and enum fields.
- Prefer archive when related records exist.

## Dependencies
Auth/RBAC, Company model, indexes, list query validation, contact/lead/activity relationships.

## Planned API surface
- `GET/POST /api/companies`
- `GET/PATCH/DELETE /api/companies/:id (DELETE uses archive semantics).`

## Testing checklist
- [ ] CRUD/archive
- [ ] filter/sort/page combinations
- [ ] invalid ObjectId
- [ ] missing record
- [ ] role checks
- [ ] client cannot overwrite intent score.

## Acceptance criteria
- [ ] Authorized users manage companies; list operations query backend; detail is scoped; score remains server-controlled.

## Status
**Planned — not implemented.** Update this section with implementation PRs, test evidence and release details.

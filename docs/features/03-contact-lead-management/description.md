# Contact and Lead Management — Feature Description

## Objective
Manage people at target companies and track sales opportunities through a defined pipeline.

## Scope
Contact CRUD and company association; lead create, company/contact link, representative assignment, status, notes, follow-up and conversion tracking.

## Functional requirements
- [ ] A company has multiple contacts.
- [ ] Contact stores name/email/phone/designation/company.
- [ ] Lead has company, optional contact, assignee and status New, Contacted, Qualified, Proposal, Negotiation, Converted or Lost.
- [ ] Representatives manage assigned leads; managers see authorized team leads.

## Business and security rules
- Validate contact belongs to selected company.
- Enforce assignment/team visibility server-side.
- Validate status transitions and record history.
- Conversion reporting uses persisted status changes.

## Dependencies
Auth/RBAC, Companies, Contacts, Leads, tasks and notifications.

## Planned API surface
- `GET/POST /api/contacts`
- `GET/PATCH/DELETE /api/contacts/:id`
- `GET/POST /api/leads`
- `GET/PATCH /api/leads/:id.`

## Testing checklist
- [ ] Company/contact relationship
- [ ] assignment and visibility
- [ ] valid/invalid stages
- [ ] status notifications
- [ ] conversion reporting.

## Acceptance criteria
- [ ] Contacts link to valid companies; leads move through defined pipeline; users see authorized leads; status/conversion persists.

## Status
**Planned — not implemented.** Update this section with implementation PRs, test evidence and release details.

# Marketing Campaign Management — Feature Description

## Objective
Allow marketing managers to create campaigns and target companies using business and intent criteria.

## Scope
Campaign CRUD/archive, target criteria, company selection, campaign-account links, lifecycle and performance.

## Functional requirements
- [ ] Target by industry, location, minimum intent score and company size.
- [ ] Status Draft, Active, Completed.
- [ ] Metrics: target companies/contacts, enquiries, converted leads, conversion rate.
- [ ] Email/ads not mandatory; demo engagement can be simulated.

## Business and security rules
- Validate dates and status transitions.
- Unique campaign/company pair.
- Decide whether audience is dynamic or snapshotted.
- Define conversion-rate denominator.

## Dependencies
Companies, Contacts, Leads, Activities, RBAC, Campaigns and CampaignAccounts.

## Planned API surface
- `GET/POST /api/campaigns`
- `GET/PATCH/DELETE /api/campaigns/:id`
- `GET /api/campaigns/:id/accounts.`

## Testing checklist
- [ ] Audience matching
- [ ] date/status
- [ ] duplicate target
- [ ] metrics against fixtures
- [ ] role restrictions.

## Acceptance criteria
- [ ] Marketing managers target eligible accounts; links are unique; metrics derive from persisted records and documented definitions.

## Status
**Planned — not implemented.** Update this section with implementation PRs, test evidence and release details.

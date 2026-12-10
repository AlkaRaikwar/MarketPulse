# Analytics Dashboard — Feature Description

## Objective
Provide a centralized dashboard with database-backed sales and marketing insights.

## Scope
KPIs: companies, contacts, leads, high-intent accounts, active campaigns, converted leads, conversion rate, revenue pipeline. Charts: leads by status, companies by industry, monthly lead generation, campaign performance, high-intent accounts, representative performance.

## Functional requirements
- [ ] Fetch dashboard from backend.
- [ ] Charts reflect actual records, update when records change, and are scoped by user permissions.
- [ ] Use MongoDB aggregation for appropriate analytics.

## Business and security rules
- Define numerator, denominator, date window and inclusion rules for every metric.
- Apply role/assignment scope before aggregation.
- Bound date ranges and use indexed match stages.

## Dependencies
Companies, Contacts, Leads, Campaigns, CampaignAccounts, Tasks, auth/RBAC and indexes.

## Planned API surface
- `GET /api/analytics/dashboard.`

## Testing checklist
- [ ] Known fixtures
- [ ] role-scoped results
- [ ] zero denominator
- [ ] date range
- [ ] empty and large datasets.

## Acceptance criteria
- [ ] KPIs/charts use API data; aggregation matches fixtures; query parameters cannot bypass scope.

## Status
**Planned — not implemented.** Update this section with implementation PRs, test evidence and release details.

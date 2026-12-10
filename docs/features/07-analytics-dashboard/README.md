# Analytics Dashboard

Implementation guide for this MarketPulse workstream.

## Purpose
Provide a centralized dashboard with database-backed sales and marketing insights.

## Included functionality
KPIs: companies, contacts, leads, high-intent accounts, active campaigns, converted leads, conversion rate, revenue pipeline. Charts: leads by status, companies by industry, monthly lead generation, campaign performance, high-intent accounts, representative performance.

## Dependencies
Companies, Contacts, Leads, Campaigns, CampaignAccounts, Tasks, auth/RBAC and indexes.

## Planned API surface
- `GET /api/analytics/dashboard.`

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
- [ ] Known fixtures
- [ ] role-scoped results
- [ ] zero denominator
- [ ] date range
- [ ] empty and large datasets.

## Status
**Planned — no implementation is claimed yet.**

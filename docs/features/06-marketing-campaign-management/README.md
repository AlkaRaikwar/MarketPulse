# Marketing Campaign Management

Implementation guide for this MarketPulse workstream.

## Purpose
Allow marketing managers to create campaigns and target companies using business and intent criteria.

## Included functionality
Campaign CRUD/archive, target criteria, company selection, campaign-account links, lifecycle and performance.

## Dependencies
Companies, Contacts, Leads, Activities, RBAC, Campaigns and CampaignAccounts.

## Planned API surface
- `GET/POST /api/campaigns`
- `GET/PATCH/DELETE /api/campaigns/:id`
- `GET /api/campaigns/:id/accounts.`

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
- [ ] Audience matching
- [ ] date/status
- [ ] duplicate target
- [ ] metrics against fixtures
- [ ] role restrictions.

## Status
**Planned — no implementation is claimed yet.**

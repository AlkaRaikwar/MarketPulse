# Website Activity and Visitor Tracking

Implementation guide for this MarketPulse workstream.

## Purpose
Record potential-customer engagement on a demonstration ERP website and show activity in MarketPulse.

## Included functionality
Demo pages: Home, Product, Pricing, About, Contact and brochure download. Capture visitor/session IDs, events, activity timeline and enquiry; enquiry may create a lead.

## Dependencies
Company, Activity model, ingestion policy, tracking client, scoring event contract.

## Planned API surface
- `POST /api/activities`
- `GET /api/companies/:id/activities.`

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
- [ ] Valid/invalid payload
- [ ] duplicate event
- [ ] session order
- [ ] company association
- [ ] enquiry-to-lead behavior.

## Status
**Planned — no implementation is claimed yet.**

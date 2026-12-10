# Website Activity and Visitor Tracking — Feature Description

## Objective
Record potential-customer engagement on a demonstration ERP website and show activity in MarketPulse.

## Scope
Demo pages: Home, Product, Pricing, About, Contact and brochure download. Capture visitor/session IDs, events, activity timeline and enquiry; enquiry may create a lead.

## Functional requirements
- [ ] Track homepage, product, pricing, brochure download, contact submission and repeat visits.
- [ ] Event stores event type, page, timestamp, session, safe metadata and company/visitor association.
- [ ] Company detail shows chronological timeline.

## Business and security rules
- No commercial-grade anonymous company identification or IP-based enrichment.
- Validate event type, size, time and company association.
- Require eventId for idempotency.
- Minimize personal data and document consent/retention for real deployment.

## Dependencies
Company, Activity model, ingestion policy, tracking client, scoring event contract.

## Planned API surface
- `POST /api/activities`
- `GET /api/companies/:id/activities.`

## Testing checklist
- [ ] Valid/invalid payload
- [ ] duplicate event
- [ ] session order
- [ ] company association
- [ ] enquiry-to-lead behavior.

## Acceptance criteria
- [ ] Demo site sends supported events; accepted events persist once and appear in correct timeline; invalid events rejected safely.

## Status
**Planned — not implemented.** Update this section with implementation PRs, test evidence and release details.

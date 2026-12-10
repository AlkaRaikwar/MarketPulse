# Buying Intent Scoring Engine

Implementation guide for this MarketPulse workstream.

## Purpose
Calculate account interest from recorded engagement and prioritize sales follow-up.

## Included functionality
Backend scoring, normalized 0–100 score, Low/Medium/High classification, breakdown, automatic recalculation and duplicate protection.

## Dependencies
Activity ingestion, Company model, event idempotency, scoring service, company APIs.

## Planned API surface
- `POST /api/activities triggers scoring`
- `GET /api/companies/:id includes breakdown`
- `GET /api/companies?sort=-intentScore.`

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
- [ ] Every weight
- [ ] normalization
- [ ] boundaries 39/40/69/70
- [ ] duplicate event
- [ ] repeat policy
- [ ] score consistency.

## Status
**Planned — no implementation is claimed yet.**

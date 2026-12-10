# Buying Intent Scoring Engine — Feature Description

## Objective
Calculate account interest from recorded engagement and prioritize sales follow-up.

## Scope
Backend scoring, normalized 0–100 score, Low/Medium/High classification, breakdown, automatic recalculation and duplicate protection.

## Functional requirements
- [ ] Weights: homepage +5; product +10; pricing +20; brochure +15; contact form +30; repeated visit +10.
- [ ] Normalize max 100.
- [ ] Classify 0–39 Low, 40–69 Medium, 70–100 High.
- [ ] Show score and breakdown.

## Business and security rules
- Backend-only scoring; clamp 0–100.
- Define repeat-visit window/semantics before coding.
- Persist contribution breakdown.
- Deduplicate event processing; use transaction or idempotent processing record where feasible.

## Dependencies
Activity ingestion, Company model, event idempotency, scoring service, company APIs.

## Planned API surface
- `POST /api/activities triggers scoring`
- `GET /api/companies/:id includes breakdown`
- `GET /api/companies?sort=-intentScore.`

## Testing checklist
- [ ] Every weight
- [ ] normalization
- [ ] boundaries 39/40/69/70
- [ ] duplicate event
- [ ] repeat policy
- [ ] score consistency.

## Acceptance criteria
- [ ] Accepted events affect score once; score is bounded; classification correct; client cannot set score; breakdown explains total.

## Status
**Planned — not implemented.** Update this section with implementation PRs, test evidence and release details.

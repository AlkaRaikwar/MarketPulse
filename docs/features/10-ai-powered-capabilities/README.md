# AI-Powered Capabilities (Advanced Extension)

Implementation guide for this MarketPulse workstream.

## Purpose
Add optional AI workflows without making the core platform dependent on an AI provider.

## Included functionality
AI account summary from activity; sales assistant recommendations; natural-language search translated into filters; campaign content generation; configurable provider adapter.

## Dependencies
Company/activity/lead/campaign services, auth, provider config, prompts and rate limits.

## Planned API surface
- `POST /api/ai/account-summary`
- `POST /api/ai/sales-assistant`
- `POST /api/ai/natural-language-search`
- `POST /api/ai/campaign-content.`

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
- [ ] No-key fallback
- [ ] provider errors
- [ ] role-scoped context
- [ ] invalid filters
- [ ] prompt injection
- [ ] human review.

## Status
**Planned — no implementation is claimed yet.**

# AI-Powered Capabilities (Advanced Extension) — Feature Description

## Objective
Add optional AI workflows without making the core platform dependent on an AI provider.

## Scope
AI account summary from activity; sales assistant recommendations; natural-language search translated into filters; campaign content generation; configurable provider adapter.

## Functional requirements
- [ ] Summaries use authorized activity.
- [ ] Sales assistant sees only permitted records.
- [ ] Natural-language filters are validated/whitelisted.
- [ ] Campaign drafts require user review.
- [ ] Core app works without AI key.
- [ ] Provider errors/timeouts/rate limits degrade gracefully.

## Business and security rules
- AI disabled without provider config.
- Never send credentials or unnecessary personal data.
- Authorization occurs before context retrieval.
- Model output is untrusted.
- Validate filters and sanitize content.
- Human approval before persistence.
- Redact secrets in logs.

## Dependencies
Company/activity/lead/campaign services, auth, provider config, prompts and rate limits.

## Planned API surface
- `POST /api/ai/account-summary`
- `POST /api/ai/sales-assistant`
- `POST /api/ai/natural-language-search`
- `POST /api/ai/campaign-content.`

## Testing checklist
- [ ] No-key fallback
- [ ] provider errors
- [ ] role-scoped context
- [ ] invalid filters
- [ ] prompt injection
- [ ] human review.

## Acceptance criteria
- [ ] AI is optional behind adapter; core works without it; outputs use authorized data and validation; user controls persistent changes.

## Status
**Planned — not implemented.** Update this section with implementation PRs, test evidence and release details.

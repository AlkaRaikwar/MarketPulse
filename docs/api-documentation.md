# MarketPulse — Planned API Contract

> Planned REST API, not endpoints already implemented. Update this contract whenever implementation changes behavior.

## Conventions
- Base path: `/api`; HTTPS in production.
- JSON bodies unless otherwise stated.
- List endpoints support page, limit, sort and relevant filters.
- Proposed success: `{ "success": true, "data": ..., "meta": ... }`.
- Proposed error: `{ "success": false, "error": { "code": "...", "message": "...", "details": ... } }`.
- 401 unauthenticated; 403 authenticated but forbidden; 404 missing resource; 400/422 invalid input (choose one convention consistently).

## Planned endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | /auth/register | Register/provision user per selected policy |
| POST | /auth/login | Authenticate |
| POST | /auth/logout | End current session/clear credential |
| GET | /auth/me | Current safe profile and role |
| PATCH | /users/me | Update own profile |
| PATCH | /users/me/password | Change password |
| GET/POST | /users | Admin list/create |
| GET/PATCH | /users/:id | Read/update user with role checks |
| GET/POST | /companies | List/create companies |
| GET/PATCH/DELETE | /companies/:id | Read/update/archive company |
| GET/POST | /contacts | List/create contacts |
| GET/PATCH/DELETE | /contacts/:id | Read/update/archive contact |
| GET/POST | /leads | List/create leads |
| GET/PATCH | /leads/:id | Read/update lead |
| POST | /activities | Ingest tracked visitor event |
| GET | /companies/:id/activities | Company timeline |
| GET/POST | /campaigns | List/create campaigns |
| GET/PATCH/DELETE | /campaigns/:id | Read/update/archive campaign |
| GET | /campaigns/:id/accounts | Campaign target accounts |
| GET/POST | /tasks | List/create tasks |
| GET/PATCH | /tasks/:id | Read/update task |
| GET | /notifications | Current user's notifications |
| PATCH | /notifications/:id/read | Mark notification read |
| GET | /analytics/dashboard | Role-scoped dashboard metrics |
| POST | /ai/account-summary | Optional AI account summary |
| POST | /ai/sales-assistant | Optional sales assistant |
| POST | /ai/natural-language-search | Convert request to validated filters |
| POST | /ai/campaign-content | Optional campaign content generation |

## Request lifecycle
Protected routes authenticate, authorize role/resource scope, validate input, call domain services, and return safe JSON. Frontend route guards never replace API authorization.

## Pagination example
`GET /api/companies?page=1&limit=20&industry=Jewellery&sort=-intentScore`
Clamp limits and whitelist sort fields; return pagination metadata.

## Contract rules
- Normal profile update cannot change role.
- Clients cannot set intent scores.
- Never return password hashes or credential material.
- Event ingestion validates event types and deduplicates by eventId.
- AI-generated filters must be mapped to a whitelist; never execute arbitrary generated queries.
- Verify resource access for company, lead, task, campaign and notification references.

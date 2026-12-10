# MarketPulse — Project Overview

## Purpose
MarketPulse is a B2B sales and marketing intelligence platform for identifying potential customer companies, understanding their engagement, prioritizing opportunities, coordinating campaigns, and monitoring sales performance. The project brief's example business sells ERP software to jewellery manufacturers, wholesalers, and retailers.

## Problem
Teams may have scattered prospect information and little visibility into which accounts are engaging. This makes it difficult to prioritize sales effort, target campaigns, and evaluate pipeline performance. MarketPulse centralizes account, contact, lead, activity, campaign, task and analytics workflows.

## Outcomes
- Centralized target-company database.
- Contacts and sales opportunities associated with companies.
- Activity capture from a demonstration business website.
- Backend-calculated buying-intent score normalized to 0–100.
- Targeted campaigns and performance reporting.
- Role-aware dashboards, follow-ups and notifications.
- Optional AI assistance without making AI a core dependency.

## Roles in the supplied brief
| Role | Responsibilities |
|---|---|
| Admin | Manage users/roles; view companies, leads, campaigns and application-wide analytics; settings |
| Sales Manager | View accounts, manage representatives, assign companies/leads, monitor conversion and sales performance |
| Sales Representative | View assigned accounts, manage assigned leads, update stages, record interactions and follow-ups |
| Marketing Manager | Create campaigns, define audiences, select target companies and monitor campaign performance |

Backend authorization is authoritative. Exact permissions and cross-role exceptions must be finalized before implementation.

## Ten workstreams
1. Authentication and user management.
2. Company and account management.
3. Contact and lead management.
4. Website activity and visitor tracking.
5. Buying-intent scoring.
6. Marketing campaign management.
7. Analytics dashboard.
8. Task management and notifications.
9. Responsive and user-friendly interface.
10. Optional AI-powered capabilities.

## Scope boundaries
The demonstration website records explicit educational-project events. Commercial-grade anonymous visitor identification and IP-based company enrichment are not required. Email delivery and advertising integrations are not mandatory; campaign engagement may be simulated or recorded through the demo website. AI is optional and must degrade gracefully without a provider key.

## Successful core workflow
An authorized user creates a company, associates contacts and leads, records visitor engagement, sees the server-calculated intent score, includes eligible accounts in a campaign, creates follow-up tasks, and views authorized analytics. Writes are validated and persisted; reads are scoped to permissions.

## Decisions required before coding
- Single-business or multi-tenant deployment. The brief does not define a tenant/workspace collection.
- Self-registration, invitation, or admin provisioning.
- Sales manager visibility: all records or assigned team only.
- Soft archive versus hard delete.
- Production access/refresh-token and cookie policy.
- AI provider and adapter policy.

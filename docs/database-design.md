# MarketPulse — Database Design

## Principles
MongoDB is the system of record. Use Mongoose schemas with validation, enums, timestamps, references and indexes. Reference independently queried/lifecycle-managed records. Avoid duplicating mutable company/contact details in leads and activities.

## Required collections from the brief
| Collection | Responsibility | Relationships |
|---|---|---|
| Users | Identity, profile and role | Assigned leads/tasks, notifications, created campaigns |
| Companies | Target business accounts | Contacts, leads, activities |
| Contacts | People at target companies | Belongs to a company; may link to leads |
| Leads | Sales opportunities and stage | Company, optional contact, assigned user |
| Activities | Website and engagement events | Company and/or visitor/session |
| Campaigns | Campaign and audience rules | Created by user; linked through CampaignAccounts |
| CampaignAccounts | Campaign-company association | Campaign and company |
| Tasks | Follow-up work | Assignee; optional company/lead |
| Notifications | Persistent user notifications | Recipient and optional related entity |

## Proposed core fields
- **Users:** name, normalized unique email, passwordHash, role (Admin, Sales Manager, Sales Representative, Marketing Manager), isActive, profile fields, timestamps. Never return passwordHash.
- **Companies:** name, website, industry, location, employeeCount, annualRevenue, size, status (Prospect, Customer, Inactive), intentScore, intentClassification, optional owner, timestamps. Score is server-maintained 0–100.
- **Contacts:** firstName, lastName, normalized email, phone, designation, required company reference, timestamps.
- **Leads:** title, company, optional contact, assignedTo, status (New, Contacted, Qualified, Proposal, Negotiation, Converted, Lost), notes, optional value/follow-up metadata, timestamps.
- **Activities:** unique eventId, optional company, visitorId, sessionId, eventType, page, occurredAt, safe metadata, timestamps. Do not use IP-based identification.
- **Campaigns:** name, description, targetCriteria (industry, location, minimum intent score, company sizes), startDate, endDate, status (Draft, Active, Completed), createdBy, timestamps.
- **CampaignAccounts:** campaign, company, optional engagement state/counters. Unique campaign/company pair.
- **Tasks:** title, description, assignedTo, optional company and lead, dueAt, status (Pending, In Progress, Completed), timestamps. Overdue is preferably derived from due date and completion.
- **Notifications:** recipient, type, title, message, optional entityType/entityId, readAt, timestamps.

## Relationship sketch
```mermaid
erDiagram
 USERS ||--o{ LEADS : assigned_to
 USERS ||--o{ TASKS : assigned_to
 USERS ||--o{ NOTIFICATIONS : receives
 USERS ||--o{ CAMPAIGNS : creates
 COMPANIES ||--o{ CONTACTS : has
 COMPANIES ||--o{ LEADS : generates
 COMPANIES ||--o{ ACTIVITIES : receives
 COMPANIES ||--o{ CAMPAIGN_ACCOUNTS : targeted_by
 CAMPAIGNS ||--o{ CAMPAIGN_ACCOUNTS : includes
 LEADS ||--o{ TASKS : follow_up
```

## Initial index plan (validate against real query patterns)
- Users: unique normalized email.
- Companies: industry/location/size/status filters; intentScore and createdAt.
- Contacts: company + createdAt; normalized email per chosen uniqueness policy.
- Leads: assignedTo + status + updatedAt; company + status.
- Activities: unique eventId; company + occurredAt; sessionId + occurredAt.
- CampaignAccounts: unique campaign + company; campaign + status.
- Tasks: assignedTo + status + dueAt; dueAt + status.
- Notifications: recipient + createdAt; recipient + readAt.

## Integrity and security
Validate ObjectIds; enforce ownership in services; use unique constraints for idempotency and relationship pairs; derive overdue where possible; prevent clients from setting scores, password hashes, roles or protected ownership; define retention/deletion policy.

## Unresolved tenant model
The brief does not define an organization/workspace collection or tenant key. This baseline does not silently add one. Before calling the product multi-tenant SaaS in production, decide whether every business-owned record needs workspaceId and how users belong to workspaces. This affects every query and authorization rule and must be decided before schema implementation.

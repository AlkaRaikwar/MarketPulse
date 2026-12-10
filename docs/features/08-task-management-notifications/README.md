# Task Management and Notifications

Implementation guide for this MarketPulse workstream.

## Purpose
Coordinate follow-ups and notify users about important sales and marketing events.

## Included functionality
Task create/assign/link to company or lead/due date/status; pending and overdue views; persistent MongoDB notifications and Socket.IO delivery.

## Dependencies
Users, Companies, Leads, Campaigns, Notifications, Socket.IO and event-producing services.

## Planned API surface
- `GET/POST /api/tasks`
- `GET/PATCH /api/tasks/:id`
- `GET /api/notifications`
- `PATCH /api/notifications/:id/read.`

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
- [ ] Task assignment
- [ ] linked record
- [ ] overdue calculation
- [ ] notification persistence
- [ ] reconnect
- [ ] recipient-only access.

## Status
**Planned — no implementation is claimed yet.**

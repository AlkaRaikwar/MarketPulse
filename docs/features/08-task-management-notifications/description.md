# Task Management and Notifications — Feature Description

## Objective
Coordinate follow-ups and notify users about important sales and marketing events.

## Scope
Task create/assign/link to company or lead/due date/status; pending and overdue views; persistent MongoDB notifications and Socket.IO delivery.

## Functional requirements
- [ ] Task states Pending, In Progress, Completed; overdue based on due date and completion.
- [ ] Notify on high-intent account, new lead assignment, approaching due date, lead status change and campaign target reached.

## Business and security rules
- Check assignee/record authorization.
- Store timestamps in UTC.
- Persist notification before socket emit.
- Deduplicate retried events.
- Define due-soon window and campaign target condition.

## Dependencies
Users, Companies, Leads, Campaigns, Notifications, Socket.IO and event-producing services.

## Planned API surface
- `GET/POST /api/tasks`
- `GET/PATCH /api/tasks/:id`
- `GET /api/notifications`
- `PATCH /api/notifications/:id/read.`

## Testing checklist
- [ ] Task assignment
- [ ] linked record
- [ ] overdue calculation
- [ ] notification persistence
- [ ] reconnect
- [ ] recipient-only access.

## Acceptance criteria
- [ ] Authorized task workflows work; overdue is consistent; required events create persistent notifications and connected users receive updates.

## Status
**Planned — not implemented.** Update this section with implementation PRs, test evidence and release details.

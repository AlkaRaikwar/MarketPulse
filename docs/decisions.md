# Architecture decision log

## Initial project structure
- Decision: use one repository with separate client/ and server/ applications.
- Reason: keeps frontend and backend independently organized while sharing project documentation and tests.
- Decision: use modular Express layers for routes, controllers, services, models, middleware, validators, and configuration.
- Reason: separates transport concerns, persistence, security, and business logic without a heavy framework.
- Status: initial scaffold; revisit when concrete requirements justify a change.

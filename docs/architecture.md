# MarketPulse architecture

MarketPulse uses a modular MERN architecture. The React client communicates with the Express REST API; the API owns validation, authorization, business rules, and persistence through Mongoose and MongoDB.

## Backend module boundaries
- config/: database and application configuration
- models/: Mongoose schemas and indexes
- controllers/: HTTP request/response orchestration
- routes/: API route declarations
- middleware/: authentication, authorization, and request middleware
- services/: business logic, including intent scoring and optional AI integrations
- validators/: request validation

## Security baseline
Passwords must be hashed with bcrypt. JWT secrets must be provided through environment variables. Authorization must be enforced by backend middleware and ownership checks where applicable. Never commit real secrets.

This is the intended initial architecture; module behavior will be documented as it is implemented.

# MarketPulse – System Architecture

## 1. Introduction

This document describes the technical architecture, system components, folder organization, communication flow, and architectural decisions for the MarketPulse application.

MarketPulse is a MERN-based B2B Sales and Marketing Intelligence Platform designed to help businesses manage company accounts, contacts, leads, website activities, buying intent, marketing campaigns, tasks, notifications, and analytics.

The purpose of this document is to establish a consistent technical reference for developers and AI-assisted development tools throughout the project lifecycle.

All implementation decisions should remain consistent with this document unless a change is explicitly reviewed and documented.

### 1.1 Architecture Goals

The architecture should provide:

- Modular and maintainable application structure.
- Separation of frontend, backend, and database responsibilities.
- Secure authentication and role-based authorization.
- Reusable frontend components and services.
- Separation of business logic from API routes and controllers.
- Scalable database organization.
- Consistent API communication.
- Reliable error handling and validation.
- Support for real-time notifications.
- Optional AI integrations without making AI a core dependency.

### 1.2 Architectural Style

MarketPulse will follow a client-server architecture using the MERN stack.

The backend will use a layered architecture to separate routing, request handling, business logic, and database operations.

The frontend will follow a component-based architecture with separate pages, reusable components, services, hooks, and application-level state management.

---

## 2. High-Level System Architecture

### 2.1 Architecture Overview

The system consists of three primary layers:

1. Presentation Layer – React frontend.
2. Application Layer – Node.js and Express backend.
3. Data Layer – MongoDB database.

External integrations will be connected through appropriate backend services.

### 2.2 System Architecture Diagram

```mermaid
flowchart TB
    U[Application Users]

    subgraph Frontend["Frontend - React.js"]
        P[Pages and Components]
        R[React Router]
        C[Context API and Local State]
        FS[Frontend API Services]
    end

    subgraph Backend["Backend - Node.js and Express.js"]
        API[REST API Routes]
        AUTH[Authentication and Authorization]
        CTRL[Controllers]
        SVC[Business Logic Services]
        RT[Socket.IO]
    end

    subgraph Database["Database - MongoDB"]
        DB[(MongoDB)]
        MODELS[Mongoose Models]
    end

    EXT[External Integrations]
    AI[Optional AI Provider]

    U --> P
    P --> R
    P --> C
    P --> FS
    FS --> API
    API --> AUTH
    AUTH --> CTRL
    CTRL --> SVC
    SVC --> MODELS
    MODELS --> DB
    SVC --> EXT
    SVC --> AI
    Backend --> RT
    RT --> Frontend
```

### 2.3 Frontend Architecture

Technology: React.js and JavaScript.

The frontend is responsible for:

- Rendering application pages and reusable UI components.
- Providing navigation through React Router.
- Managing application and component state.
- Validating user input before submission.
- Communicating with backend REST APIs.
- Displaying loading, success, and error states.
- Enforcing role-aware navigation and protected page access.
- Displaying analytics through charts and visualizations.
- Receiving real-time notifications through Socket.IO.

Frontend responsibilities must remain separate from backend business logic.

Important business rules, authentication validation, authorization, and buying intent calculations must not rely exclusively on frontend implementation.

### 2.4 Backend Architecture

Technology: Node.js and Express.js.

The backend is responsible for:

- Exposing RESTful APIs.
- Authenticating incoming requests.
- Enforcing role-based authorization.
- Validating request data.
- Executing application business logic.
- Managing MongoDB operations through Mongoose.
- Calculating buying intent scores.
- Managing campaigns, leads, and tasks.
- Generating notifications.
- Providing analytics data.
- Integrating optional external services.

The backend will use a layered architecture:

**Routes → Middleware → Controllers → Services → Models → MongoDB**

Responsibilities:

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints and HTTP methods |
| Middleware | Authentication, authorization, and request processing |
| Controllers | Handle requests and responses |
| Services | Implement business rules and application logic |
| Models | Define Mongoose schemas and database operations |
| Config | Manage database and application configuration |
| Utils | Shared helper functions |

Controllers should remain lightweight. Complex business logic should be implemented in service modules.

### 2.5 Database Architecture

Technology: MongoDB with Mongoose.

MongoDB will store application data in separate collections.

Initial collections:

| Collection | Purpose |
|---|---|
| Users | User accounts and roles |
| Companies | Potential customer companies |
| Contacts | Company-associated individuals |
| Leads | Sales opportunities |
| Activities | Website visitor activities |
| Campaigns | Marketing campaigns |
| CampaignAccounts | Campaign-to-company associations |
| Tasks | Follow-up tasks |
| Notifications | User notification records |

Mongoose will provide:

- Schema definitions.
- Field validation.
- References between related collections.
- Timestamps.
- Database indexes.
- Consistent data access.

Database schemas and detailed field definitions will be documented during database design.

---

## 3. Communication Between Components

### 3.1 Frontend and Backend Communication

The frontend and backend will communicate primarily through HTTP-based REST APIs.

Axios or Fetch API will be used for API requests.

General request flow:

1. User performs an action in the React application.
2. A frontend service sends an API request.
3. Express receives the request.
4. Middleware performs authentication, authorization, and validation.
5. The controller receives the validated request.
6. The service executes the required business logic.
7. Mongoose interacts with MongoDB when database access is required.
8. The backend returns an appropriate HTTP response.
9. The frontend updates its state and interface.

### 3.2 API Communication Rules

- Use RESTful resource-oriented endpoints.
- Use appropriate HTTP methods.
- Return consistent JSON responses.
- Use appropriate HTTP status codes.
- Validate incoming request data on the backend.
- Protect private endpoints.
- Handle invalid IDs and missing records.
- Avoid exposing passwords, secrets, or sensitive fields.
- Implement centralized error handling.

### 3.3 HTTP Method Conventions

| Method | Purpose |
|---|---|
| GET | Retrieve resources |
| POST | Create resources or execute defined actions |
| PUT | Update an existing resource |
| PATCH | Partially update a resource |
| DELETE | Delete a resource |

### 3.4 Real-Time Communication

Socket.IO will be used for real-time notifications.

The backend will generate notification events when important application activities occur.

Examples:

- A high-intent company is identified.
- A lead is assigned to a sales representative.
- A follow-up task approaches its due date.
- A lead changes status.
- A campaign reaches its target.

Notification records will also be stored in MongoDB so users can retrieve previous notifications.

Socket.IO will supplement REST APIs rather than replace them.

---

## 4. External Integrations

### 4.1 MongoDB Atlas

MongoDB Atlas may be used as the cloud-hosted database provider.

The backend will connect through a MongoDB connection string stored in environment variables.

A local MongoDB installation may also be used during development.

### 4.2 AI Provider Integration

AI functionality will be implemented as an optional extension.

Potential integrations include:

- AI-powered company summaries.
- AI sales recommendations.
- Natural-language search.
- AI-assisted campaign generation.

AI provider communication must be handled through backend services.

Provider credentials must never be exposed in frontend code.

The application must continue to support its core functionality when an AI provider is unavailable or its API key is not configured.

### 4.3 Demonstration Website Integration

A demonstration website for a fictional jewellery ERP software company will generate visitor activity events.

The website will communicate with the MarketPulse backend to record:

- Page visits.
- Pricing page visits.
- Brochure downloads.
- Contact form submissions.
- Repeated visits.

The backend will associate activities with a company or simulated visitor identity.

Commercial-grade anonymous visitor identification is not part of the initial project scope.

### 4.4 Real-Time Integration

Socket.IO will provide real-time communication between the backend and connected frontend clients.

The backend remains responsible for creating, storing, and authorizing notification records.

---

## 5. Project Folder Structure

### 5.1 Root Structure

The project will use `frontend/` and `backend/` as the primary application directories.

This naming convention will remain consistent throughout the repository.

```text
MarketPulse/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── utils/
│   │   ├── constants/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── validators/
│   │   ├── sockets/
│   │   ├── utils/
│   │   ├── constants/
│   │   ├── app.js
│   │   └── server.js
│   │
│   └── package.json
│
├── docs/
│   ├── architecture.md
│   ├── decisions.md
│   └── tasks/
│       ├── task-01-company-account-management.md
│       ├── task-02-authentication-authorization.md
│       ├── task-03-contact-lead-management.md
│       ├── task-04-website-visitor-activity-tracking.md
│       ├── task-05-buying-intent-scoring.md
│       ├── task-06-marketing-campaign-management.md
│       ├── task-07-analytics-dashboard.md
│       ├── task-08-task-management-notifications.md
│       ├── task-09-responsive-user-interface.md
│       └── task-10-ai-powered-capabilities.md
│
├── .gitignore
├── README.md
└── AGENTS.md
```

The structure represents the intended architecture. Additional files and folders may be introduced when justified by an approved feature requirement.

### 5.2 Frontend Directory Responsibilities

| Directory | Responsibility |
|---|---|
| assets/ | Images, icons, and static assets |
| components/ | Reusable UI components |
| pages/ | Application pages |
| layouts/ | Shared page layouts |
| routes/ | Route definitions and route protection |
| services/ | API communication |
| context/ | Application-level Context providers |
| hooks/ | Custom React hooks |
| utils/ | Frontend helper functions |
| constants/ | Shared frontend constants |
| styles/ | Global and reusable styles |

### 5.3 Backend Directory Responsibilities

| Directory | Responsibility |
|---|---|
| config/ | Database and application configuration |
| models/ | Mongoose schemas and models |
| controllers/ | Request and response handling |
| routes/ | API endpoint definitions |
| middleware/ | Authentication, authorization, and error handling |
| services/ | Business logic |
| validators/ | Request validation rules |
| sockets/ | Socket.IO configuration and event handling |
| utils/ | Reusable backend helper functions |
| constants/ | Shared backend constants |

### 5.4 Backend Request Processing Flow

```mermaid
flowchart TD
    A[Incoming API Request]
    B[Express Route]
    C[Authentication Middleware]
    D[Authorization Middleware]
    E[Request Validation]
    F[Controller]
    G[Service]
    H[Mongoose Model]
    I[(MongoDB)]
    J[JSON Response]
    K[Centralized Error Handler]

    A --> B
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J

    C -. Error .-> K
    D -. Error .-> K
    E -. Error .-> K
    F -. Error .-> K
    G -. Error .-> K
```

---

## 6. Application Module Architecture

The application will be divided into ten functional areas corresponding to the ten project objectives.

### 6.1 Company and Account Management

Responsible for company records, account information, search, filtering, and account status.

Primary data:
- Company details.
- Industry and location.
- Company size and estimated revenue.
- Account status.
- Buying intent score.

### 6.2 Authentication and Authorization

Responsible for user identity, authentication, and access permissions.

Primary data:
- User account.
- Email and password hash.
- Assigned role.
- Account status.
- Profile information.

### 6.3 Contact and Lead Management

Responsible for managing business contacts and sales opportunities.

Primary data:
- Contact information.
- Associated company.
- Lead details.
- Assigned representative.
- Lead status.
- Notes and follow-up information.

### 6.4 Website Visitor Activity Tracking

Responsible for receiving, validating, and storing website activity events.

Primary data:
- Visitor or company association.
- Event type.
- Visited page.
- Session identifier.
- Timestamp.
- Event metadata.

### 6.5 Buying Intent Scoring

Responsible for calculating and updating company buying intent.

Processing flow:

1. Receive a valid activity event.
2. Check whether the event has already been processed.
3. Identify the corresponding company or visitor association.
4. Apply the configured scoring rules.
5. Calculate the updated score.
6. Normalize the score to a maximum of 100.
7. Determine the intent classification.
8. Update the company record.

Scoring must be implemented on the backend.

### 6.6 Marketing Campaign Management

Responsible for campaign creation, audience selection, and campaign performance tracking.

Primary data:
- Campaign information.
- Target industry.
- Target location.
- Minimum intent score.
- Start and end dates.
- Campaign status.
- Associated companies.

### 6.7 Analytics Dashboard

Responsible for aggregating business information and presenting analytical insights.

The backend will provide dashboard metrics using database queries and MongoDB aggregation pipelines where appropriate.

The frontend will display the results using charts and reusable dashboard components.

### 6.8 Task Management and Notifications

Responsible for follow-up tasks, assignments, due dates, and notification generation.

Primary data:
- Task title and description.
- Assigned user.
- Associated company or lead.
- Due date.
- Task status.
- Notification records.

### 6.9 Responsive User Interface

Responsible for the consistent presentation and accessibility of application features.

The interface will use reusable components, shared layouts, role-aware navigation, and responsive styling.

### 6.10 AI-Powered Capabilities

Responsible for optional AI-powered features.

AI integration must be isolated from core business services so that disabling an AI provider does not affect normal application operations.

---

## 7. Authentication and Authorization Architecture

### 7.1 Authentication Strategy

MarketPulse will use JWT-based authentication.

The backend will validate user credentials and issue authentication tokens after successful login.

Protected API requests must be authenticated by backend middleware.

The frontend will use authentication state to manage protected routes and role-aware navigation.

### 7.2 User Roles

The application will support four roles:

| Role | Main Permissions |
|---|---|
| Admin | Application-wide user and system management |
| Sales Manager | Sales team, company, lead, and sales performance management |
| Sales Representative | Assigned companies, leads, interactions, and tasks |
| Marketing Manager | Marketing campaigns, target audiences, and campaign analytics |

### 7.3 Authorization Rules

- Authorization must be enforced on the backend.
- Frontend route protection alone is insufficient.
- Users must not access resources outside their permissions.
- Resource ownership and assignment rules must be checked where applicable.
- Sensitive information must not be returned in API responses.

### 7.4 Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant F as React Frontend
    participant B as Express Backend
    participant DB as MongoDB

    U->>F: Submit login credentials
    F->>B: POST /api/auth/login
    B->>DB: Find user
    DB-->>B: User record
    B->>B: Verify password
    B->>B: Generate JWT
    B-->>F: Authentication response
    F-->>U: Update authenticated interface

    U->>F: Access protected resource
    F->>B: API request with authentication
    B->>B: Validate JWT and permissions
    B->>DB: Retrieve authorized resource
    DB-->>B: Resource data
    B-->>F: API response
```

Token storage, refresh strategy, expiration, and logout invalidation details must be finalized in `docs/decisions.md` before authentication implementation.

---

## 8. Frontend State Management Strategy

### 8.1 State Management

The frontend will initially use:

- React Context API for shared application state.
- React component state for local UI state.
- Custom hooks for reusable stateful logic.
- Frontend services for API communication.

### 8.2 Context API Responsibilities

Context API may be used for:

- Authentication state.
- Current user information.
- User role.
- Shared application-level state.
- Notification state, where appropriate.

### 8.3 Local Component State

Local component state should be used for:

- Form input.
- Modal visibility.
- Dropdown state.
- Table selection.
- Temporary UI interactions.
- Component-specific loading states.

### 8.4 State Management Restrictions

Redux will not be introduced by default.

Any proposed replacement or addition to the documented state management strategy must include a technical justification and be recorded as an architectural decision before implementation.

---

## 9. API Architecture

### 9.1 API Base Structure

All backend REST endpoints will use the `/api` prefix.

Initial API resource groups:

| Resource | Base Endpoint |
|---|---|
| Authentication | `/api/auth` |
| Users | `/api/users` |
| Companies | `/api/companies` |
| Contacts | `/api/contacts` |
| Leads | `/api/leads` |
| Activities | `/api/activities` |
| Campaigns | `/api/campaigns` |
| Tasks | `/api/tasks` |
| Notifications | `/api/notifications` |
| Analytics | `/api/analytics` |

### 9.2 API Design Principles

- Follow consistent REST conventions.
- Use appropriate HTTP status codes.
- Validate request parameters and request bodies.
- Implement authentication and authorization.
- Use pagination for large collections.
- Support filtering, sorting, and searching.
- Return consistent response structures.
- Handle errors centrally.

### 9.3 API Versioning

Initial API versioning is not required for the educational implementation.

If versioning becomes necessary, it should be introduced through a documented architectural decision.

---

## 10. Database Relationship Architecture

The initial conceptual relationships are:

```mermaid
erDiagram
    USERS ||--o{ LEADS : assigned_to
    USERS ||--o{ TASKS : assigned_to
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ CAMPAIGNS : creates

    COMPANIES ||--o{ CONTACTS : has
    COMPANIES ||--o{ LEADS : generates
    COMPANIES ||--o{ ACTIVITIES : records

    CONTACTS ||--o{ LEADS : associated_with

    CAMPAIGNS ||--o{ CAMPAIGN_ACCOUNTS : targets
    COMPANIES ||--o{ CAMPAIGN_ACCOUNTS : included_in

    COMPANIES ||--o{ TASKS : associated_with
    LEADS ||--o{ TASKS : associated_with
```

This diagram represents the conceptual relationships. Exact cardinality, optional references, ownership rules, and schema fields will be finalized during database design.

### Database Design Rules

- Use Mongoose schemas for collections.
- Define appropriate field validation.
- Use references for related documents where appropriate.
- Enable timestamps for relevant records.
- Add indexes for frequently queried fields.
- Avoid unnecessary duplication.
- Validate ObjectIds.
- Protect sensitive user information.
- Prevent duplicate activity processing.

---

## 11. Error Handling and Validation Architecture

### 11.1 Backend Error Handling

The backend will implement centralized error handling.

Expected error categories:

- Validation errors.
- Authentication errors.
- Authorization errors.
- Resource not found.
- Duplicate records.
- Database errors.
- Internal server errors.

Controllers and services should return or propagate errors to the centralized error-handling middleware.

### 11.2 Frontend Error Handling

The frontend should handle:

- API request failures.
- Invalid form input.
- Unauthorized access.
- Expired authentication.
- Loading states.
- Empty data states.
- Server errors.

Error messages should be meaningful and should not expose internal implementation details.

---

## 12. Security Architecture

Security must be considered across all application layers.

### Authentication
- Use JWT-based authentication.
- Hash passwords using bcrypt.
- Validate authentication on the backend.
- Apply appropriate token expiration and invalidation rules.

### Authorization
- Implement role-based authorization middleware.
- Verify permissions for protected operations.
- Prevent unauthorized resource modification.

### Data Protection
- Store secrets in environment variables.
- Never commit actual credentials to GitHub.
- Avoid returning password hashes or sensitive information.
- Validate and sanitize user-controlled input.

### API Security
- Protect private API endpoints.
- Configure CORS appropriately.
- Validate request bodies and parameters.
- Use appropriate HTTP status codes.
- Handle invalid ObjectIds and missing records.

---

## 13. Testing Architecture

Testing will be performed at different application layers.

### Backend Testing
- Authentication and authorization.
- API request validation.
- Controller and service behavior.
- Database operations.
- Buying intent calculations.
- Duplicate activity prevention.
- Error handling.

### Frontend Testing
- Component rendering.
- Form validation.
- Protected routes.
- Role-aware navigation.
- API integration.
- Loading and error states.

### Integration Testing
- Frontend-to-backend communication.
- Authentication workflows.
- Company and lead workflows.
- Website activity tracking.
- Buying intent updates.
- Campaign operations.
- Notifications.
- Dashboard data.

Postman will be used for API testing.

The final testing framework and test organization will be established during implementation planning.

---

## 14. Configuration and Environment Management

Environment-specific configuration must be maintained separately from application source code.

Anticipated configuration categories:

| Configuration | Purpose |
|---|---|
| Server Port | Backend server configuration |
| MongoDB URI | Database connection |
| JWT Secret | Authentication token signing |
| Application Environment | Development or production mode |
| Frontend Origin | CORS configuration |
| AI API Key | Optional AI provider access |
| Frontend API URL | Backend API base URL |

Exact environment variable names and defaults will be finalized when application configuration is implemented.

An `.env.example` file must document the required variable names without containing actual secrets.

---

## 15. Architectural Constraints

The following constraints must be followed throughout development:

1. The primary architecture must remain MERN.
2. The frontend and backend must remain separate application layers.
3. Backend business logic must not be implemented exclusively in React.
4. API routes must not contain complex business logic.
5. Authentication and authorization must be enforced on the backend.
6. Buying intent scoring must be calculated on the backend.
7. Dashboard data must come from actual database records.
8. AI must remain optional.
9. Socket.IO must supplement, not replace, REST APIs.
10. Frontend state management must follow the documented Context API strategy unless formally revised.
11. Database relationships and validation must be designed before full backend implementation.
12. New dependencies and architectural changes must be technically justified and documented.

---

## 16. Architectural Decision Records

The following decisions establish the initial technical direction of MarketPulse. Detailed rationale, alternatives, and trade-offs will also be maintained in `docs/decisions.md`.

| Decision | Selected Approach |
|---|---|
| Application Architecture | Client-server architecture |
| Frontend | React.js |
| Backend | Node.js and Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| API Communication | REST |
| Authentication | JWT |
| Authorization | Role-based access control |
| Backend Structure | Layered architecture |
| Frontend State | Context API and local state |
| Real-Time Notifications | Socket.IO |
| Buying Intent Calculation | Backend service |
| Analytics | MongoDB aggregation pipelines |
| AI Integration | Optional backend integration |
| Version Control | Git and GitHub |

Any future change to these decisions must be reviewed and recorded with its reason and impact.

---

## 17. Implementation Dependencies and Order

The application will be developed incrementally.

The following is the intended high-level dependency order:

1. Project foundation and configuration.
2. Authentication and authorization.
3. Company and account management.
4. Contact and lead management.
5. Website visitor activity tracking.
6. Buying intent scoring engine.
7. Marketing campaign management.
8. Analytics dashboard.
9. Task management and notifications.
10. Responsive interface refinement and optional AI capabilities.

Some foundational UI and backend work may proceed in parallel after the architecture and shared contracts are established.

Each objective must be implemented according to its corresponding task specification under `docs/tasks/`.

---

## 18. Architecture Maintenance

This document is the technical reference for the MarketPulse project.

It must be updated whenever an approved architectural change affects:

- Application structure.
- Folder organization.
- Communication between components.
- Authentication or authorization.
- State management.
- Database relationships.
- API conventions.
- External integrations.
- Security requirements.
- Technology choices.

All significant decisions must also be recorded in `docs/decisions.md`.

Developers and AI-assisted development tools must consult this document before introducing new libraries, changing architecture, or implementing functionality that conflicts with the documented design.

---

**Document:** `docs/architecture.md`  
**Project:** MarketPulse  
**Architecture:** MERN-based Layered Client-Server Architecture  
**Status:** Initial Technical Design – Pending Review

# URL Shortener — Development Journal

## Milestone 03 — Core URL Shortening Backend (Days 3–6)

**Completed:** 2026-12-19
**Goal:** Implement and deploy a functional URL shortening API
with persistent storage, URL creation and redirection.

## Accomplishments

### Day 3 — Database Initialization

- Provisioned a MongoDB Atlas M0 cluster.
- Configured database credentials and network access rules.
- Integrated Mongoose with the Express backend.
- Implemented database connection management and health checks.

### Day 4 — Data Modeling & Persistence

- Implemented the URL schema and Mongoose model.
- Created a unique index on shortCode.
- Implemented a six-character Base62 short-code generator.
- Implemented collision handling with bounded retries.

### Day 5 — URL Creation Endpoint

- Implemented POST /api/urls.
- Added URL validation and request size limits.
- Introduced the route, controller and service layers.
- Implemented centralized error handling and basic rate limiting.

### Day 6 — URL Redirection

- Implemented GET /:code.
- Implemented HTTP 302 redirection and 404 handling.
- Optimized database lookups using indexed queries.
- Added integration tests for the URL shortening workflow.

## Technical Decisions

- Adopted a layered architecture with thin controllers,
  dedicated middleware and business logic in services.
- Used MongoDB Atlas to decouple data persistence from compute.
- Delegated short-code uniqueness enforcement to MongoDB.
- Used Node.js crypto for random short-code generation.
- Used HTTP 302 redirects to preserve future flexibility.
- Used Supertest and MongoDB Memory Server for isolated
  integration testing.

## Challenges & Solutions

- Short-code collisions: enforced database-level uniqueness
  and implemented a retry mechanism.
- Separation of responsibilities: moved validation into
  middleware and centralized application error handling.
- Test isolation: introduced a temporary MongoDB instance
  to prevent interference with production data.
- Production redirection: encountered HTTP 301 responses
  on Render. Investigating HTTPS enforcement, redirect
  headers and client redirect behavior.

## Key Takeaways

- MongoDB document modeling and indexing.
- Database connection pooling and lifecycle management.
- REST API design and HTTP status codes.
- Separation of concerns and dependency injection.
- Race conditions and database-level constraints.
- Automated integration testing.
- Production debugging and reverse proxy behavior.

## Verification

- [x] Production database connectivity verified.
- [x] URL creation returns HTTP 201.
- [x] Invalid requests return appropriate 4xx responses.
- [x] Generated URLs persist in MongoDB Atlas.
- [x] Known short codes return HTTP 302 with the correct Location.
- [x] Unknown short codes return HTTP 404.
- [x] Production redirection works end-to-end.
- [x] All backend integration tests pass.

## Next Milestone

Integrate the React frontend with the deployed REST API,
including URL submission, clipboard functionality, loading
states and error handling.

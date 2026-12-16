# URL Shortener — Development Journal

## Milestone 02 — Backend Initialization & Docker Deployment

**Completed:** 2026-12-15
**Goal:** Deploy a containerized Express API with a publicly accessible health endpoint.

### Accomplishments

- Scaffolded an Express backend using TypeScript.
- Implemented a health endpoint, centralized error handling and graceful shutdown.
- Containerized and deployed the backend as a Render Web Service.

### Technical Decisions

- Separated application configuration from server initialization to facilitate testing.
- Used a multi-stage Docker build to minimize production dependencies.
- Configured environment-based port binding and HTTP health checks.

### Challenges & Solutions

- Adopted native ECMAScript Modules (ESM) to maintain consistency across the MERN monorepo, improve compatibility with modern libraries, and align with JavaScript standards.
- Configured TypeScript with NodeNext to ensure compatibility with the Node.js production runtime.

### Key Takeaways

- Express middleware lifecycle and centralized error handling.
- Docker build stages, build context and port mapping.
- Containerized cloud deployment and service health checks.

### Verification

- Local TypeScript build and Docker container tested.
- Public health endpoint: [serverURL/health](https://url-shortener-api-31uj.onrender.com/health)

### Next Milestone

- Connect the backend to MongoDB Atlas and implement the URL data model.

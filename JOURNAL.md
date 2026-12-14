# URL Shortener — Development Journal

## Milestone [01] — [Project Initialization & Frontend Deployment.]

**Completed:** 2026-12-14
**Goal:** Create public GitHub monorepo; scaffold React/Vitefrontend; put a plain "URL Shortener — underconstruction" page on Render Static Site.

### Accomplishments

- Initialize a public GitHub monorepo and document the project architecture.
- Scaffold a React frontend using Vite and TypeScript.
- Deploy an under-construction page to Render Static Site.

### Technical Decisions

- Use a monorepo to maintain frontend and backend code in one repository.
- Deploy the frontend separately to enable early releases and minimize hosting costs.
- Enable automatic deployments from the main branch.

### Challenges & Solutions

- Monorepo deployment configuration: use client/ as the root directory and dist/ as the publish directory.

### Key Takeaways

- Understand the difference between development and production builds.
- Use npm ci and a committed lockfile for reproducible builds.
- Establish continuous deployment before implementing business logic.

### Verification

- Confirm that linting and the production build pass.
- Verify public HTTPS access and automatic redeployment after a Git push.

### Next Milestone

- Scaffold the Express API, implement a health check, containerize it with Docker, and deploy it to Render.

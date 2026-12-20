# URL Shortener

A lightweight, cloud-hosted URL shortening service built with the MERN stack. The application transforms long URLs into short, shareable links while demonstrating full-stack development, REST API design, database modeling, containerization, automated testing, and continuous deployment.

Current link (hosted on Render Static Sites): [url-shortener](https://url-shortener-88na.onrender.com/)

- [1. Requirements](#1-requirements)
- [2. Architecture](#2-architecture)
- [3. Database Design](#3-database-design)

## 1. Requirements

### 1.1 Functionnal

| ID | Requirement |
| -- | ----------- |
| F1 | Generate a unique short URL from a valid HTTP or HTTPS URL. |
| F2 | Redirect users from a shortened URL to its original destination. |
| F3 | Persist shortened URLs in a database. |
| F4 | Provide a simple, responsive user interface. |
| F5 | Allow users to copy generated short URLs. |

**Out of scope (deliberately):** user accounts, link editing/deletion, custom domains, per-click analytics (referrer, geo). The schema leaves room for accounts (`ownerId`).

### 1.2 Non-functionnal

- Performance: Support approximately 20–50 concurrent users.
- Budget: Maintain infrastructure costs below $15/month.
- Security: Enforce HTTPS, input validation, and rate limiting.
- Availability: Keep the application publicly accessible throughout development.
- Maintainability: Follow a modular architecture with automated testing.
- Deployment: Automate build, test, and deployment through a CI/CD pipeline.

## 2. Architecture

The application follows a three-tier architecture using the MERN stack.

| **Component** | **Technology** |
| ------------- | -------------- |
| Frontend | React |
| Backend | Node.js/Express.js |
| Database | MongoDB Atlas M0 |
| Containerization | VPS Docker Compose |
| CI/CD | Github Actions |
| Web Page (Static) | Render |
| Version Control | Git/Github |

### 2.1 System Overview

![Diagram](client/public/architecture.png)

The React frontend and Express backend are deployed together as a single Docker container to minimize infrastructure costs and operational complexity.

### 2.2 Repository Structure

A simple monorepo to avoid overcomplicating the project.
![Project-Structure](client/public/repository-structure.png)

### 2.3 API Endpoints

| **Method** | **Endpoint** | **Description** | **Response** |
| ---------- | ------------ | --------------- | ------------ |
| `POST` | `/api/urls` | Create a shortened URL. | `201` with code and short URL |
| `GET` | `/:shortCode` | Redirect to the original URL. | `302 Location: originalrl` |
| `GET` | `/healthz` | Deployment/Application health check. | `200 { "status": "ok" }` |

Example creation request:

```json
{
  "url": "https://example.com/some/very/long/path"
}
```

Example response:

```json
{
  "shortCode": "a7Kp2Q",
  "shortUrl": "https://your-domain.com/a7Kp2Q",
  "originalUrl": "https://example.com/some/very/long/path"
}
```

### 2.4 Deployment Strategy

- Deploy a minimal working application at the beginning of development.
- Incrementally introduce features through small, tested changes.
- Automatically deploy successful builds from the main branch.

## 3. Database Design

MongoDB stores URL mappings in a single collection named `urls`.

### 3.1 URL Schema

| **Field** | **Type** | **Constraints** |
| --------- | -------- | --------------- |
| _id | ObjectId | Primary identifier |
| originalUrl | String | Required |
| shortCode | String | Required, unique |
| createdAt | Date | Required, defaults to current date |

Example document:

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "originalUrl": "https://example.com/article",
  "shortCode": "aB3xK9",
  "createdAt": "2026-01-01T12:00:00Z"
}
```

- Unique index on shortCode to prevent collisions and ensure efficient lookups.
- createdAt can use Mongoose timestamps.
Short codes are randomly generated using a URL-safe character set. Collisions are handled by regenerating the short code.

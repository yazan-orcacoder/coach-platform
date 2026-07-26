# My Coach API

A backend portfolio project built with NestJS and TypeORM to demonstrate Domain-Driven Design, clean architecture, and pragmatic software engineering choices in a real-world multi-entity system.

## What this project demonstrates

- Domain-driven structure with explicit entities, use cases, and repositories
- Clean architecture boundaries between domain, infrastructure, and application layers
- Dependency inversion through interfaces and use-case proxies
- REST API design with validation, exception handling, and Swagger documentation
- Modular service composition for authentication, storage, and persistence
- A practical example of how to organize a non-trivial backend for maintainability and extensibility

## Prerequisites

- Node.js 18+
- Docker (for PostgreSQL)
- npm or yarn

## Quick start

1. Start the database:
   ```bash
   docker compose up -d
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the API:
   ```bash
   npm run start:dev
   ```

4. Open the API docs:
   - Swagger UI: http://localhost:9000/swagger
   - Health check: http://localhost:9000/api/health

## Environment

The app uses the values in the local environment file under the env folder. Update them if you want to point the backend at a different database or port.

## Testing

```bash
npm run test
```

## Demo credentials

When the backend starts in a non-production environment, it seeds a demo account so the app can be showcased quickly.

- Email: account0@player.com
- Password: 00aaBB##
- Role: PLAYER

## Notes for portfolio use

- This project is intentionally structured to highlight architectural thinking, not just feature completion.
- The codebase is a good example of layering, abstraction, and separation of concerns in a backend system.
- The Swagger UI and health endpoint make it easier to present the API surface during interviews or live demos.

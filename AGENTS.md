# Repository Guidelines

## Project Structure & Module Organization

FinTrack is organized as a small full stack monorepo:

```text
backend/   Java 21 Spring Boot REST API
frontend/  React + Vite user interface
```

Backend source code lives in `backend/src/main/java/br/com/portfolio/fintrack`. Current modules are grouped by feature, such as `auth` and `transaction`. Backend configuration is in `backend/src/main/resources/application.properties`.

Frontend source code lives in `frontend/src`. The main React entry point is `frontend/src/main.jsx`, and global styling is in `frontend/src/styles.css`.

## Build, Test, and Development Commands

Run backend locally:

```bash
cd backend
mvn spring-boot:run
```

Run backend tests and compilation checks:

```bash
cd backend
mvn test
```

Run frontend locally:

```bash
cd frontend
npm install
npm run dev
```

Build frontend for production:

```bash
cd frontend
npm run build
```

## Coding Style & Naming Conventions

Use Java 21 features conservatively and keep Spring components grouped by feature. Use `PascalCase` for Java classes and records, `camelCase` for methods, variables, and JSON fields. Prefer small controllers that delegate business rules to services.

Frontend code uses React function components, `camelCase` variables, and plain CSS classes in `kebab-case`. Keep formatting simple, readable, and consistent with the existing files.

## Testing Guidelines

Backend tests should use JUnit 5 through Spring Boot Test. Place tests under `backend/src/test/java` and name them with the `*Test` suffix, for example `TransactionServiceTest`.

Frontend currently has no test runner configured. Before adding larger UI behavior, introduce a focused setup such as Vitest and React Testing Library.

## Commit & Pull Request Guidelines

The initial commit uses a concise imperative message: `Add FinTrack full stack demo`. Continue with short, action-oriented commits, for example `Add transaction validation` or `Create login tests`.

Pull requests should include a summary, test commands run, screenshots for UI changes, and any setup notes. Link related issues when available.

## Security & Configuration Tips

The current login is intentionally demonstrative and uses a fixed test user. Do not treat `demo-token` as real authentication. When adding persistence, move secrets to environment variables and avoid committing `.env` files.

# Backend API

Developer-facing API entry point for the decentralized ecommerce and delivery marketplace MVP.

## API Purpose

This document is the starting point for Phase 2 API consumers. It summarizes the shared backend contract surface, the current implementation boundary, and the setup commands needed to work with the backend without reading source files first.

Most marketplace endpoints in this phase are planned contracts, not implemented routes yet. The only concrete API behavior available today is the health endpoint at `GET /api/health`.

## Planned API Base Path

The documented MVP contract root is:

```text
/api/v1
```

Frontend and later backend phases should treat `/api/v1` as the planned namespace for auth, shop, product, cart, order, and delivery endpoints.

## Transitional Versioning Note

The backend currently exposes its implemented health endpoint under:

```text
GET /api/health
```

That `/api` path is a temporary implementation detail. Documentation standardizes on `/api/v1`, and the MVP keeps a single active documented API version that we update in place instead of publishing parallel MVP versions.

## Authentication Model

Authentication is planned but not implemented yet. Current contract expectations:

- Login is expected to return a token that the client reuses on protected requests.
- Protected endpoints will require authentication at both the module level and per-endpoint level in later contract docs.
- Exact bearer token header syntax remains provisional until the auth module is implemented.
- Token expiry and refresh behavior are planned expectations, not shipped behavior.

See the shared conventions reference for the provisional auth lifecycle and endpoint field grammar:

- `.planning/phases/02-backend-api-documentation/02-shared-api-conventions.md`

## Error Format

Backend error responses use a stable JSON envelope:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "status": 400
  }
}
```

Planned auth, validation, and resource failures should use this shape. The concrete implemented route coverage in Phase 1 already uses the same response structure for centralized error handling and unknown routes.

## Environment Setup

Create a local environment file from the checked-in example:

```sh
cp backend/.env.example backend/.env
```

When running from `backend/`, use:

```sh
cp .env.example .env
```

Required variables from the current runtime validation:

- `NODE_ENV` - Must be `development`, `test`, or `production`.
- `PORT` - HTTP port, validated as an integer between `1` and `65535`.
- `DATABASE_URL` - PostgreSQL connection string used by Prisma.
- `JWT_SECRET` - JWT secret with a minimum length of 32 characters.
- `JWT_EXPIRES_IN` - Non-empty future JWT expiry setting.
- `BCRYPT_SALT_ROUNDS` - Integer bcrypt cost between `10` and `15`.

The server validates environment configuration at startup, not when the Express app is imported for tests or composition.

The current verification command does not require PostgreSQL to be running. The health route fails closed with `database.ready: false` when no database is available.

## Install

From the repository root:

```sh
npm --prefix backend install
```

Or from this directory:

```sh
npm install
```

## Development

Run the backend in watch mode:

```sh
npm --prefix backend run dev
```

## Build and Typecheck

Run TypeScript without emitting files:

```sh
npm --prefix backend run typecheck
```

Build compiled output into `backend/dist`:

```sh
npm --prefix backend run build
```

## Prisma Generation

Generate the Prisma client from `backend/prisma/schema.prisma`:

```sh
npm --prefix backend run prisma:generate
```

The schema currently contains the PostgreSQL datasource and Prisma Client generator only. Marketplace domain models are intentionally deferred to later backend plans.

## Tests

Run the backend test suite:

```sh
npm --prefix backend test
```

Run only the health route smoke tests:

```sh
npm --prefix backend run verify:health
```

## Verification

Use this deterministic verification command after installing dependencies:

```sh
npm --prefix backend run verify
```

It runs Prisma client generation, TypeScript typecheck, TypeScript build, and the health route smoke test. It does not require frontend files or marketplace domain modules.

## Detailed Contract Documents

Use these documents together:

- `.planning/phases/02-backend-api-documentation/02-shared-api-conventions.md` - Shared disclaimer, stability legend, versioning, auth, errors, environment notes, and the concrete health contract.
- `.planning/phases/02-backend-api-documentation/02-auth-shop-product-contracts.md` - Planned auth, shop, and product endpoint contracts.
- `.planning/phases/02-backend-api-documentation/02-cart-order-delivery-contracts.md` - Planned cart, order, and delivery endpoint contracts.

## Implementation Boundary

Use this rule while reading the Phase 2 docs:

- `GET /api/health` is implemented from source today.
- Most `/api/v1` marketplace endpoints are planned contracts for later phases.
- Planned docs are intentionally high-level so frontend work can align on route shape, auth expectations, error grammar, and versioning without pretending those endpoints already exist.

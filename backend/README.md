# Backend

Backend API foundation for the decentralized ecommerce and delivery marketplace MVP.

## Install

From the repository root:

```sh
npm --prefix backend install
```

Or from this directory:

```sh
npm install
```

## Environment Setup

Create a local environment file from the checked-in example:

```sh
cp backend/.env.example backend/.env
```

When running from `backend/`, use:

```sh
cp .env.example .env
```

Required variables:

- `NODE_ENV` - Runtime environment, usually `development` locally.
- `PORT` - HTTP port for `npm run dev`.
- `DATABASE_URL` - PostgreSQL connection string used by Prisma.
- `JWT_SECRET` - Secret used by future JWT authentication work.
- `JWT_EXPIRES_IN` - Future JWT expiry setting.
- `BCRYPT_SALT_ROUNDS` - Future password hashing cost setting.

The current verification command does not require PostgreSQL to be running. The health route fails closed with `database.ready: false` when no database is available.

## Development

Run the backend in watch mode:

```sh
npm --prefix backend run dev
```

The server validates environment configuration at startup and exposes health at:

```text
GET /api/health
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

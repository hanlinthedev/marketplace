# Phase 2 Shared API Conventions

## Planned Contract Disclaimer

This document defines the shared API contract vocabulary for the MVP before most marketplace modules are implemented. Unless a section explicitly says it is derived from current source code, treat the documented auth, shop, product, cart, order, and delivery endpoints as planned contracts rather than shipped behavior.

The only concrete endpoint documented from implementation in this phase is `GET /api/health`. All `/api/v1` module contracts should be read as the current plan for later phases.

## Stability Legend

- `Planned` - Direction is set, but implementation details may still change as modules are built.
- `Mostly settled` - Contract shape is expected to hold, but small request or response details may still adjust during implementation.
- `Final` - The documented behavior is already implemented or otherwise locked for MVP work.

## Global Versioning

### Planned Base Path

The shared contract root for MVP APIs is:

```text
/api/v1
```

Later backend and frontend work should use `/api/v1` as the contract namespace for marketplace endpoints.

### Transitional Versioning Note

Current implementation has not been fully aligned to `/api/v1` yet. The backend route that exists today is:

```text
GET /api/health
```

Treat `/api/health` as a temporary implementation note, not the long-term documented namespace.

### Single Active Version Policy

The MVP maintains one active documented API version. We update that version in place instead of publishing multiple concurrent MVP API versions.

## Shared Authentication Model

Authentication is a planned cross-cutting concern in Phase 2.

- Module docs will mark whether a module is public, mixed, or protected by default.
- Endpoint docs will always include an `Authentication` field so consumers do not need to infer access rules from the module heading alone.
- Login is expected to return a token that clients reuse on protected requests.
- Token expiry is expected to exist, and refresh behavior is planned, but the exact timing and refresh endpoint details are still provisional.
- The exact bearer token header syntax remains provisional until the auth module is implemented.

### Authentication Field Guidance

Use these field values consistently in later endpoint docs:

- `Authentication: None` for public endpoints.
- `Authentication: Required (planned JWT)` for protected endpoints whose exact header contract is still provisional.
- `Authentication: Mixed` only when an endpoint can return different behavior for public and authenticated callers.

## Shared Error Envelope

The backend uses this JSON error envelope for both centralized errors and unknown routes:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "status": 400
  }
}
```

### Error Notes

- Validation failures should use the shared error envelope even when request-body details are refined later.
- Planned authentication failures should document `401` for missing or invalid credentials and `403` for authenticated callers without permission.
- Unknown routes currently return `404` in the same envelope shape.
- Unhandled server errors currently return `500` with code `INTERNAL_SERVER_ERROR`.

## Environment and Setup Notes

The backend validates runtime environment at server startup. Consumers and contributors should expect these required variables:

- `NODE_ENV` - `development`, `test`, or `production`.
- `PORT` - Integer between `1` and `65535`.
- `DATABASE_URL` - PostgreSQL connection string used by Prisma.
- `JWT_SECRET` - At least 32 characters.
- `JWT_EXPIRES_IN` - Non-empty expiry configuration value.
- `BCRYPT_SALT_ROUNDS` - Integer between `10` and `15`.

Root-friendly setup commands remain:

```sh
npm --prefix backend install
cp backend/.env.example backend/.env
npm --prefix backend run dev
```

The current verification path does not require PostgreSQL to be running. When the database is unavailable, the health endpoint still responds successfully with `database.ready: false`.

## Shared Endpoint Field Grammar

Later module docs should reuse these fields:

- `Method`
- `Path`
- `Authentication`
- `Status`
- `Stability`
- `Response`
- `Validation failures`
- `Notes`

## Concrete Implemented Endpoint

### Health Check

- `Method`: `GET`
- `Path`: `/api/health`
- `Authentication`: `None`
- `Status`: Implemented in current backend source
- `Stability`: `Final`
- `Response`:

```json
{
  "status": "ok",
  "timestamp": "2026-07-07T12:34:56.000Z",
  "database": {
    "ready": true
  }
}
```

- `Validation failures`: None. This endpoint does not accept request body or query validation in the current implementation.
- `Notes`:
  - `timestamp` is generated at request time as an ISO 8601 string.
  - `database.ready` reports the result of backend database readiness checking.
  - This route is the current implemented exception to the planned `/api/v1` namespace.

## Planned Auth Lifecycle Summary

- Login is expected to issue a token in its response payload.
- Clients are expected to reuse that token for protected requests after login.
- Expiry and refresh are part of the intended MVP auth story, but the exact transport and timing details remain `Planned`.
- Later module docs should restate auth expectations at both module and endpoint scope so no protected route depends on implied behavior.

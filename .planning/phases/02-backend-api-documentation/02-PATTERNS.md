# Phase 02: backend-api-documentation - Pattern Map

**Mapped:** 2026-07-07
**Files analyzed:** 4
**Analogs found:** 4 / 4

## File Classification

Note: `02-CONTEXT.md` locks the document set shape but does not name every Phase 2 artifact. The three phase-local filenames below are inferred from Roadmap plans `02-01`, `02-02`, and `02-03` so the planner has concrete targets.

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|---|---|---|---|---|
| `backend/README.md` | documentation | transform | `backend/README.md` | exact |
| `.planning/phases/02-backend-api-documentation/02-shared-api-conventions.md` | documentation | request-response | `backend/README.md` | role-match |
| `.planning/phases/02-backend-api-documentation/02-auth-shop-product-contracts.md` | documentation | request-response | `.planning/phases/01-backend-foundation/01-04-SUMMARY.md` | partial |
| `.planning/phases/02-backend-api-documentation/02-cart-order-delivery-contracts.md` | documentation | request-response | `.planning/phases/01-backend-foundation/01-04-SUMMARY.md` | partial |

## Pattern Assignments

### `backend/README.md` (documentation, transform)

**Analog:** `backend/README.md`

Use the existing README as the main entry-doc pattern rather than creating a second backend-facing top-level doc. Keep the section flow consumer-readable and command-oriented.

**Heading and section pattern** ([backend/README.md](backend/README.md:1), lines 1-19):
```md
# Backend

Backend API foundation for the decentralized ecommerce and delivery marketplace MVP.

## Install
...
## Environment Setup
```

**Command-block pattern** ([backend/README.md](backend/README.md:7), lines 7-17):
```md
From the repository root:

```sh
npm --prefix backend install
```

Or from this directory:

```sh
npm install
```
```

**Environment variable list pattern** ([backend/README.md](backend/README.md:33), lines 33-42):
```md
Required variables:

- `NODE_ENV` - Runtime environment, usually `development` locally.
- `PORT` - HTTP port for `npm run dev`.
- `DATABASE_URL` - PostgreSQL connection string used by Prisma.
...
```

**Concrete Phase 2 carry-forward to preserve** ([backend/README.md](backend/README.md:42), lines 42-56):
```md
The current verification command does not require PostgreSQL to be running. The health route fails closed with `database.ready: false` when no database is available.

## Development
...
GET /api/health
```

Planner guidance:
- Extend this file in place.
- Reorder toward the Phase 2 entry-doc sequence from context: base URL, auth model, error format, environment/setup, then links to module contract docs.
- Preserve the root-friendly `npm --prefix backend ...` command style.

---

### `.planning/phases/02-backend-api-documentation/02-shared-api-conventions.md` (documentation, request-response)

**Analog:** `backend/README.md`

This file should behave like a compact reference document, not a summary log. Copy the README pattern for stable headings, short prose, code fences, and bullet lists.

**Section framing pattern** ([backend/README.md](backend/README.md:44), lines 44-58):
```md
## Development

Run the backend in watch mode:

```sh
npm --prefix backend run dev
```

The server validates environment configuration at startup and exposes health at:

```text
GET /api/health
```
```

**Verification/reference section pattern** ([backend/README.md](backend/README.md:96), lines 96-104):
```md
## Verification

Use this deterministic verification command after installing dependencies:

```sh
npm --prefix backend run verify
```
```

**Health endpoint source-of-truth excerpt** ([backend/src/routes/health.routes.ts](backend/src/routes/health.routes.ts:5), lines 5-26):
```ts
export type HealthResponse = {
  status: "ok";
  timestamp: string;
  database: {
    ready: boolean;
  };
};

healthRouter.get("/", async (_req, res) => {
  const databaseReady = await checkDatabaseReadiness();

  const response: HealthResponse = {
    status: "ok",
    timestamp: new Date().toISOString(),
    database: {
      ready: databaseReady,
    },
  };

  res.status(200).json(response);
});
```

Planner guidance:
- Put the global disclaimer and stability legend here.
- Document `/api/v1` as the planned contract root, and explicitly note the current implemented mismatch with `GET /api/health`.
- Include the implemented health endpoint as the only behavior-derived contract.

---

### `.planning/phases/02-backend-api-documentation/02-auth-shop-product-contracts.md` (documentation, request-response)

**Analog:** `.planning/phases/01-backend-foundation/01-04-SUMMARY.md`

There is no existing endpoint-contract markdown in the repo. The closest durable pattern is the phase summary format: front matter, one-sentence lead, then consistently repeated sections. Reuse its dense, scan-friendly structure, but replace execution history with endpoint contract tables/subsections.

**Front matter + lead pattern** ([.planning/phases/01-backend-foundation/01-04-SUMMARY.md](.planning/phases/01-backend-foundation/01-04-SUMMARY.md:1), lines 1-17 and 67-70):
```md
---
phase: 01-backend-foundation
plan: 01-04
subsystem: backend-verification
...
---

# Phase 01 Plan 01-04: First Verification Commands Summary

**Backend verification now runs Prisma generation, TypeScript typecheck/build, and health route smoke coverage from one documented command.**
```

**Repeated section pattern** ([.planning/phases/01-backend-foundation/01-04-SUMMARY.md](.planning/phases/01-backend-foundation/01-04-SUMMARY.md:79), lines 79-105):
```md
## Accomplishments

- Added ...
- Updated ...

## Decisions Made

- ...
- ...
```

**Cross-reference pattern for future readers** ([.planning/phases/01-backend-foundation/01-04-SUMMARY.md](.planning/phases/01-backend-foundation/01-04-SUMMARY.md:137), lines 137-139):
```md
## Next Phase Readiness

Phase 1 backend foundation is complete. Phase 2 can document backend API conventions and planned module contracts using the verified health route, error format, environment setup, and backend command workflow.
```

**Auth/error source excerpt to restate in every protected endpoint section** ([backend/src/middleware/error-handler.ts](backend/src/middleware/error-handler.ts:16), lines 16-30):
```ts
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const status = err instanceof HttpError ? err.status : 500;
  const code = err instanceof HttpError ? err.code : "INTERNAL_SERVER_ERROR";
  const message =
    err instanceof HttpError ? err.message : "An unexpected error occurred.";

  const response: JsonErrorResponse = {
    error: {
      code,
      message,
      status,
    },
  };

  res.status(status).json(response);
};
```

Planner guidance:
- Structure by module (`Auth`, `Shop`, `Product`) with repeated per-endpoint subsections: method, path, auth, request shape, response shape, validation failures, stability, notes.
- Because these endpoints are planned, keep payloads high-level and mark stability explicitly.
- Re-state auth and error expectations in each module doc per decision `D-08`.

---

### `.planning/phases/02-backend-api-documentation/02-cart-order-delivery-contracts.md` (documentation, request-response)

**Analog:** `.planning/phases/01-backend-foundation/01-04-SUMMARY.md`

Use the same repeated-module contract structure as the auth/shop/product contract file so the two module-doc groups read consistently.

**Repeated list-driven section pattern** ([.planning/phases/01-backend-foundation/01-04-SUMMARY.md](.planning/phases/01-backend-foundation/01-04-SUMMARY.md:96), lines 96-123):
```md
## Files Created/Modified

- `backend/package.json` - Adds ...
- `backend/README.md` - Documents ...

## Decisions Made

- ...
- ...

## Verification

- `npm --prefix backend run verify` - pass; ...
```

**404/error envelope excerpt for missing-resource and invalid-route cases** ([backend/src/middleware/not-found.ts](backend/src/middleware/not-found.ts:3), lines 3-20):
```ts
export type JsonErrorResponse = {
  error: {
    code: string;
    message: string;
    status: number;
  };
};

export const notFound: RequestHandler = (req, res) => {
  const response: JsonErrorResponse = {
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.originalUrl} was not found.`,
      status: 404,
    },
  };
```

Planner guidance:
- Mirror the contract schema used in the auth/shop/product file.
- Cover cart/order/delivery state transitions and ownership/auth expectations in prose, since implementation does not exist yet.
- Use explicit endpoint stability labels on every planned endpoint.

## Shared Patterns

### Base URL and Router Mount
**Source:** [backend/src/app.ts](backend/src/app.ts:7), [backend/src/routes/index.ts](backend/src/routes/index.ts:5)
**Apply to:** `backend/README.md`, `02-shared-api-conventions.md`
```ts
export const createApp = (routes: Router = apiRouter) => {
  const app = express();

  app.use(express.json());
  app.use("/api", routes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
};

export const apiRouter = Router();

apiRouter.use("/health", healthRouter);
```

Use this to document:
- Current implemented mount path is `/api`.
- Current implemented route is `GET /api/health`.
- Planned Phase 2 contract should standardize on `/api/v1` with a transitional note.

### Error Envelope
**Source:** [backend/src/middleware/error-handler.ts](backend/src/middleware/error-handler.ts:16), [backend/src/middleware/not-found.ts](backend/src/middleware/not-found.ts:3)
**Apply to:** All Phase 2 contract docs
```ts
const response: JsonErrorResponse = {
  error: {
    code,
    message,
    status,
  },
};
```

Document planned `401` and `403` responses using this exact envelope shape. Reuse the same envelope for validation and not-found examples where applicable.

### Environment Contract
**Source:** [backend/src/config/env.ts](backend/src/config/env.ts:5)
**Apply to:** `backend/README.md`, `02-shared-api-conventions.md`
```ts
const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  PORT: z.coerce.number().int().min(1).max(65535),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters."),
  JWT_EXPIRES_IN: z.string().min(1),
  BCRYPT_SALT_ROUNDS: z.coerce.number().int().min(10).max(15),
});
```

Document only the validated variables that exist today. Note clearly that JWT-related variables exist in env now even though auth endpoints are still planned.

### Markdown Contract Style
**Source:** [backend/README.md](backend/README.md:5), [.planning/phases/01-backend-foundation/01-04-SUMMARY.md](.planning/phases/01-backend-foundation/01-04-SUMMARY.md:71)
**Apply to:** All new markdown files
```md
## Install
...
## Environment Setup
...
## Verification
```

```md
## Accomplishments
...
## Decisions Made
...
## Verification
```

Keep headings short, use bullets for scannable facts, and use fenced blocks for commands, paths, and example payloads.

## No Analog Found

None. The repo has no existing API contract docs, but all four Phase 2 targets have usable structure analogs from the current backend README, planning summaries, and the implemented health/error/env source files.

## Metadata

**Analog search scope:** `backend/`, `backend/src/`, `.planning/phases/01-backend-foundation/`, `.planning/`
**Files scanned:** 12
**Pattern extraction date:** 2026-07-07

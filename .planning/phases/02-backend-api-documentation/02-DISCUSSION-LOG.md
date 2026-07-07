# Phase 2: Backend API Documentation - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-07-07
**Phase:** 2-Backend API Documentation
**Areas discussed:** Authentication Documentation, Documentation Structure, Planned Contract Strictness, Versioning and Base URL

---

## Authentication Documentation

| Option | Description | Selected |
|--------|-------------|----------|
| Bearer JWT now | Document `Authorization: Bearer <token>` as the standard for protected routes immediately. | |
| Auth required, token format provisional | Mark routes as protected now, but avoid locking the exact header/token contract yet. | ✓ |
| Split by endpoint type | Lock bearer JWT for some modules now, leave others softer until later phases. | |

**User's choice:** Auth required, token format provisional
**Notes:** The user still wants detailed planned auth failures documented now, including concrete `401` and `403` examples using the current error envelope. The intended token lifecycle should also be described, including login response, token reuse, and a provisional expiry/refresh story. Auth should appear both as a module-level default and a per-endpoint field.

---

## Documentation Structure

| Option | Description | Selected |
|--------|-------------|----------|
| One central API contract doc | A single Markdown file covers conventions, setup, and all modules. | |
| Split by concern | Separate docs for conventions/setup and per-module contracts. | |
| Hybrid | One main entry doc plus linked module-specific contract docs. | ✓ |

**User's choice:** Hybrid
**Notes:** The user wants a split location: a developer-facing entry doc in `backend/` and detailed contract artifacts under `.planning/phases/02-backend-api-documentation/`. The entry doc should be consumer-first. Some duplication is acceptable so module docs can stand alone and restate key auth/error expectations.

---

## Planned Contract Strictness

| Option | Description | Selected |
|--------|-------------|----------|
| Fully concrete now | Lock detailed method/path/auth/payloads/examples for every planned endpoint. | |
| Mixed strictness | Lock core shape now, leave risky details provisional. | |
| High-level only | Document endpoint intent and broad payload categories now, leaving detailed shapes/examples to implementation phases. | ✓ |

**User's choice:** High-level only
**Notes:** The docs should clearly signal planned versus implemented status. The user chose both a top-level disclaimer and endpoint-level status where useful. Endpoint stability should be explicit via a structured field, using friendly labels: `Planned`, `Mostly settled`, and `Final`.

---

## Versioning and Base URL

| Option | Description | Selected |
|--------|-------------|----------|
| Keep `/api` | Match the current implementation and keep docs simple. | |
| Introduce `/api/v1` now | Standardize on a versioned path before more endpoints are added. | ✓ |
| Hybrid wording | Document current runtime as `/api`, but note explicit versioning may come later. | |

**User's choice:** Introduce `/api/v1` now
**Notes:** The user wants `/api/v1` to be the forward contract, with a transitional note that currently implemented endpoints may still appear under `/api` until later alignment. During MVP there should be one active documented version, updated in place.

---

## the agent's Discretion

None.

## Deferred Ideas

None.

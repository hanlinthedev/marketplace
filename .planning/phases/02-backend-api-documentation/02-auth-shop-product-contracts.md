---
phase: 02-backend-api-documentation
plan: 02-02
subsystem: backend-api-documentation
status: in_progress
tags:
  - docs
  - api-contract
  - auth
  - shop
  - product
requires:
  - 02-01
provides:
  - auth-shop-product-module-contracts
affects:
  - frontend-integration-planning
tech_stack:
  - markdown
  - express
  - typescript
key_files:
  - .planning/phases/02-backend-api-documentation/02-auth-shop-product-contracts.md
decisions:
  - D-01
  - D-02
  - D-03
  - D-04
  - D-08
  - D-09
  - D-12
---

# Phase 02 Plan 02-02: Auth, Shop, and Product Contracts

**Planned module contracts for auth, shop, and product establish a standalone frontend-facing reference without freezing backend implementation details too early.**

## Planned Contract Scope

This file documents planned `/api/v1` contracts for the auth, shop, and product modules before those backend modules exist. Treat every endpoint below as provisional unless its stability field says otherwise. Request and response descriptions stay intentionally high-level so later implementation can refine field detail without contradicting the approved MVP direction.

## Shared Error Reminder

All planned failures in this file use the existing JSON error envelope:

```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "status": 400
  }
}
```

Use `401` when credentials are missing, expired, or invalid. Use `403` when the caller is authenticated but not allowed to perform the requested action.

## Auth Module

### Module auth default

- Default access mode: Mixed.
- Public by default: registration and login.
- Protected by default: profile or session-follow-up reads for the authenticated caller.
- Planned token model: login returns a reusable token, protected requests present that token, expiry is expected, and refresh or re-auth behavior remains provisional until implementation.
- Error reminder: protected auth endpoints should return `401` for missing or invalid credentials. `403` remains reserved for authenticated callers blocked by policy or role rules if such cases are introduced later.

### Endpoint: Register

- `Method`: `POST`
- `Path`: `/api/v1/auth/register`
- `Authentication`: `None`
- `Status`: Planned auth bootstrap endpoint
- `Stability`: `Mostly settled`
- `Request shape`:
  - Identity fields for account creation, such as email.
  - Secret fields for password creation and confirmation, if confirmation is kept at API level.
  - Optional lightweight profile fields such as display name may be accepted later, but are not required for the MVP contract.
- `Request example`:

```json
{
  "email": "owner@example.com",
  "password": "strong-password-123",
  "confirmPassword": "strong-password-123",
  "name": "Market Owner"
}
```

- `Response shape`:
  - Newly created user identity summary.
  - Confirmation that registration succeeded.
  - Token issuance is intentionally not locked here; implementation may return immediate login state or require a separate login step.
- `Response example`:

```json
{
  "user": {
    "id": "usr_123",
    "email": "owner@example.com",
    "name": "Market Owner"
  },
  "message": "Registration succeeded."
}
```

- `Validation rules`:
  - Email must be present and parse as a valid email address.
  - Password must be present and meet the module's minimum strength requirement.
  - Confirmation field, if accepted, must match the password.
  - Unknown or malformed body types should be rejected through the shared validation path.
- `Validation failures`:
  - `400` with the shared error envelope for malformed JSON, missing required fields, invalid email format, password mismatch, or password that does not meet baseline rules.
  - Example envelope:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Registration payload is invalid.",
    "status": 400
  }
}
```

- `Authorization failures`:
  - `401`: Not expected for this public endpoint.
  - `403`: Reserved for future policy gates such as disabled public signup; not part of the current MVP baseline.
- `Notes`:
  - This contract does not promise database-derived fields beyond a minimal user summary.
  - Email uniqueness should be enforced later even though the exact storage behavior is out of scope here.
  - If immediate token issuance is added during implementation, the response can expand without invalidating this high-level contract.

### Endpoint: Login

- `Method`: `POST`
- `Path`: `/api/v1/auth/login`
- `Authentication`: `None`
- `Status`: Planned session start endpoint
- `Stability`: `Mostly settled`
- `Request shape`:
  - Login identity field, expected to be email for the MVP.
  - Password or equivalent secret for credential verification.
- `Request example`:

```json
{
  "email": "owner@example.com",
  "password": "strong-password-123"
}
```

- `Response shape`:
  - Authenticated user summary.
  - Token material that the client reuses on later protected requests.
  - Optional expiry metadata or refresh hints.
- `Response example`:

```json
{
  "user": {
    "id": "usr_123",
    "email": "owner@example.com",
    "name": "Market Owner"
  },
  "token": {
    "value": "planned-jwt-token",
    "expiresIn": "planned-expiry-window"
  }
}
```

- `Validation rules`:
  - Email and password are both required.
  - Email must be syntactically valid.
  - Empty strings should be rejected.
- `Validation failures`:
  - `400` with the shared error envelope for malformed request bodies or missing credentials.
  - Example envelope:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Login payload is invalid.",
    "status": 400
  }
}
```

- `Authorization failures`:
  - `401` with the shared error envelope when credentials are incorrect, expired, or otherwise fail authentication.
  - `403` is not expected in the normal MVP login flow, but remains the documented response class for authenticated callers rejected by future policy constraints.
  - Example `401` envelope:

```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid credentials.",
    "status": 401
  }
}
```

- `Notes`:
  - The exact token transport is intentionally provisional. The docs commit only to token-based protected access, not a final header syntax.
  - Expiry and refresh are part of the intended lifecycle, but the refresh path may be a dedicated endpoint or a re-login flow when implementation starts.
  - Clients should treat returned token material as temporary session state suitable for protected `/api/v1` requests.

### Endpoint: Current Authenticated User

- `Method`: `GET`
- `Path`: `/api/v1/auth/me`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned protected auth follow-up endpoint
- `Stability`: `Planned`
- `Request shape`:
  - No request body.
  - Token-based caller context is required through the eventual auth transport.
- `Request example`:

```json
{}
```

- `Response shape`:
  - Current authenticated user summary.
  - Optional role or ownership hints if later phases need them.
  - No token rotation is assumed here, but implementation may add lightweight session metadata.
- `Response example`:

```json
{
  "user": {
    "id": "usr_123",
    "email": "owner@example.com",
    "name": "Market Owner",
    "roles": [
      "buyer",
      "shop_owner"
    ]
  }
}
```

- `Validation rules`:
  - Request body, if sent, is ignored or rejected based on implementation preference; the MVP contract does not require a body.
  - Caller must present valid token-based credentials.
- `Validation failures`:
  - `400` with the shared error envelope if unsupported query or body data is later rejected by implementation.
- `Authorization failures`:
  - `401` with the shared error envelope when credentials are missing, expired, malformed, or fail verification.
  - `403` with the shared error envelope when the caller is authenticated but blocked from profile access by a future account-state rule.
  - Example `403` envelope:

```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "You are not allowed to access this profile.",
    "status": 403
  }
}
```

- `Notes`:
  - This endpoint completes the planned frontend auth loop: register, login, then retrieve the current authenticated session identity.
  - The exact header name and token prefix remain provisional until auth middleware exists.
  - The user summary should stay compact enough for navbar, session restore, and ownership-aware UI checks.

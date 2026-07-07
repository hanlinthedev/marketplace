# Phase 2: Backend API Documentation - Context

**Gathered:** 2026-07-07
**Status:** Ready for planning

<domain>
## Phase Boundary

Create the backend API contract documentation that frontend integration can rely on before auth, shop, product, cart, order, and delivery modules are implemented. This phase defines how the API should be documented and how planned contracts should be presented; it does not implement the backend modules themselves.

</domain>

<decisions>
## Implementation Decisions

### Authentication Documentation
- **D-01:** Document which endpoints require authentication now, but keep the exact token/header contract provisional until implementation.
- **D-02:** Document planned `401` and `403` failures now using the existing JSON error envelope.
- **D-03:** Include the intended token lifecycle in the docs: login response, token reuse on protected requests, and a provisional expiry/refresh story.
- **D-04:** Represent auth at both levels: module-level defaults and a per-endpoint auth field.

### Documentation Structure
- **D-05:** Use a hybrid documentation set: one entry document plus linked module-specific contract documents.
- **D-06:** Keep a developer-facing entry document under `backend/`, and keep detailed Phase 2 contract artifacts under `.planning/phases/02-backend-api-documentation/`.
- **D-07:** Organize the main entry document consumer-first: base URL, auth model, error format, environment/setup, then links to module contracts.
- **D-08:** Allow some duplication across module docs so each module can restate key auth/error expectations and still stand alone.

### Planned Contract Strictness
- **D-09:** Keep not-yet-built endpoint contracts high-level in Phase 2 rather than locking detailed request/response payloads too early.
- **D-10:** Add a top-level disclaimer that these are planned contracts and use per-endpoint status where ambiguity matters.
- **D-11:** Include a structured stability field for planned endpoints.
- **D-12:** Use friendly stability labels: `Planned`, `Mostly settled`, and `Final`.

### Versioning and Base URL
- **D-13:** Standardize the documented API contract on `/api/v1`.
- **D-14:** Include a transitional note that currently implemented endpoints may still appear under `/api` until later alignment.
- **D-15:** Maintain a single active documented version during MVP and update it in place.

### the agent's Discretion
No open discretion areas were left to the agent. Planning should treat the decisions above as locked.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase Scope and Requirements
- `.planning/ROADMAP.md` — Defines Phase 2 goal, success criteria, and plan breakdown.
- `.planning/REQUIREMENTS.md` — Defines `DOCS-01`, `DOCS-02`, and `DOCS-03`, which this phase must satisfy.
- `.planning/PROJECT.md` — Carries project-wide MVP scope, exclusions, and architecture constraints.
- `.planning/STATE.md` — Captures the current project position and carry-forward decisions from Phase 1.

### Current Backend Behavior to Document
- `backend/README.md` — Current developer-facing backend setup, commands, and environment guidance that the Phase 2 entry doc should build on.
- `backend/src/routes/health.routes.ts` — Current implemented health endpoint shape and path behavior.
- `backend/src/middleware/error-handler.ts` — Canonical JSON error envelope used for planned error documentation.
- `backend/src/config/env.ts` — Current runtime environment contract and validation rules that should be reflected in setup docs.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `backend/README.md`: already contains install, env setup, dev, build, Prisma generation, and verification guidance that can seed the consumer-facing entry doc.
- `backend/src/routes/health.routes.ts`: provides the only implemented endpoint and the concrete health response shape to document.
- `backend/src/middleware/error-handler.ts`: provides the stable error envelope for planned failure documentation.
- `backend/src/config/env.ts`: provides the real environment variable set and validation constraints that Phase 2 docs should reference.

### Established Patterns
- The backend currently exposes routes under a central `/api` router, with `GET /api/health` as the implemented endpoint.
- Error responses are standardized as `{ error: { code, message, status } }`.
- Environment validation happens at server startup, not app construction time.
- Domain modules are intentionally not implemented yet, so Phase 2 contracts must be explicit about being planned rather than implementation-derived.

### Integration Points
- `backend/README.md` is the natural place for the developer-facing API entry point.
- `.planning/phases/02-backend-api-documentation/` is the place for detailed Phase 2 contract artifacts consumed by later planning work.
- Future module work in Phases 3 and 4 will need to reconcile implementation with the `/api/v1` contract defined here.

</code_context>

<specifics>
## Specific Ideas

- The documentation set should be consumer-first rather than setup-first.
- Auth documentation should describe the intended lifecycle, even though the exact bearer token contract remains provisional.
- Contract stability should use friendly labels: `Planned`, `Mostly settled`, and `Final`.
- The docs should standardize on `/api/v1` while acknowledging the temporary mismatch with the existing `/api/health` implementation.

</specifics>

<deferred>
## Deferred Ideas

None — discussion stayed within phase scope.

</deferred>

---

*Phase: 2-Backend API Documentation*
*Context gathered: 2026-07-07*

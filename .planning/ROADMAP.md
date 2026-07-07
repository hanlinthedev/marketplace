# Roadmap: Decentralized Ecommerce and Delivery Marketplace MVP

## Overview

Build the MVP as a horizontal, backend-first sequence. The roadmap starts with backend foundation, then locks API documentation, builds backend marketplace modules, completes backend verification, adds frontend infrastructure, integrates the UI with the APIs, and finishes with an end-to-end marketplace and delivery flow.

## Phases

**Phase Numbering:**

- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions marked with INSERTED

- [x] **Phase 1: Backend Foundation** - Initialize backend project, TypeScript/Express/Prisma/PostgreSQL structure, health route, config, error handling, and first verification commands. (completed 2026-07-06)
- [x] **Phase 2: Backend API Documentation** - Document health, errors, environment, and planned module API contracts before frontend work. (completed 2026-07-07)
- [ ] **Phase 3: Backend Marketplace Modules** - Implement auth, shop, and product module foundations with validation and ownership rules.
- [ ] **Phase 4: Cart, Order, and Delivery Backend Flow** - Implement buyer cart, order placement, shop order views, and delivery status workflow.
- [ ] **Phase 5: Backend Verification Hardening** - Expand backend verification across auth, validation, module contracts, and marketplace happy paths.
- [ ] **Phase 6: Frontend Setup** - Initialize React/Vite/TypeScript frontend with Chakra UI, routing, query client, and API client wrapper.
- [ ] **Phase 7: Frontend Integration and End-to-End Flow** - Connect UI to backend APIs and verify the full marketplace and delivery flow.

## Phase Details

### Phase 1: Backend Foundation

**Goal**: Create the backend folder and establish a clean, verifiable TypeScript Express foundation with PostgreSQL/Prisma wiring.
**Depends on**: Nothing (first phase)
**Requirements**: BACK-01, BACK-02, BACK-03, BACK-04, BACK-05, BACK-06
**Success Criteria** (what must be TRUE):

  1. Developer can run backend install, development, typecheck/build, and first verification commands from `backend/`.
  2. Express app exposes a health route with consistent JSON response and error handling.
  3. Environment config is loaded and validated before server startup.
  4. Prisma is configured for PostgreSQL with schema/client generation workflow documented in package scripts or docs.
  5. Backend folder structure clearly separates app setup, config, database, middleware, routes, modules, and tests/verification.

**Plans**: 4/4 plans complete

Plans:

- [x] 01-01: Initialize npm, TypeScript, package scripts, and backend folder conventions.
- [x] 01-02: Wire Express app, server entrypoint, routing shell, health route, and centralized error handling.
- [x] 01-03: Add environment validation and Prisma/PostgreSQL baseline.
- [x] 01-04: Add first verification commands for typecheck/build and health route behavior.

### Phase 2: Backend API Documentation

**Goal**: Create backend API documentation that frontend integration can use as a contract.
**Depends on**: Phase 1
**Requirements**: DOCS-01, DOCS-02, DOCS-03
**Success Criteria** (what must be TRUE):

  1. Documentation describes base URL, authentication model, error format, environment setup, and health endpoint.
  2. Documentation lists endpoint contracts for auth, shop, product, cart, order, and delivery modules.
  3. Each documented endpoint includes method, path, auth requirement, request shape, response shape, and validation failure behavior.

**Plans**: 3/3 plans complete

Plans:
**Wave 1**

- [x] 02-01-PLAN.md — Document shared API conventions and the backend-facing entry contract.

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 02-02-PLAN.md — Document auth, shop, and product API contracts.
- [x] 02-03-PLAN.md — Document cart, order, and delivery API contracts.

### Phase 3: Backend Marketplace Modules

**Goal**: Implement auth, shop, and product backend modules as the foundation for marketplace data.
**Depends on**: Phase 2
**Requirements**: AUTH-01, AUTH-02, AUTH-03, AUTH-04, AUTH-05, SHOP-01, SHOP-02, SHOP-03, SHOP-04, PROD-01, PROD-02, PROD-03, PROD-04, PROD-05
**Success Criteria** (what must be TRUE):

  1. User can register, log in, and receive a JWT while passwords are stored as bcrypt hashes.
  2. Protected endpoints reject missing or invalid JWTs with consistent errors.
  3. Shop owner can create and manage their shop-owned data while public users can list and view shops.
  4. Shop owner can create products under their shop while public users can list and view product records.
  5. Zod validation protects all module request payloads.

**Plans**: 5 plans

Plans:

- [ ] 03-01: Define Prisma models and module interfaces for auth, shop, and product.
- [ ] 03-02: Implement auth registration, login, hashing, JWT issuance, and auth middleware.
- [ ] 03-03: Implement shop module routes, services, validation, and ownership checks.
- [ ] 03-04: Implement product module routes, services, validation, and ownership checks.
- [ ] 03-05: Verify auth/shop/product API behavior against documentation.

### Phase 4: Cart, Order, and Delivery Backend Flow

**Goal**: Complete the backend marketplace transaction loop from cart to order to delivery status.
**Depends on**: Phase 3
**Requirements**: CART-01, CART-02, CART-03, CART-04, CART-05, ORDR-01, ORDR-02, ORDR-03, ORDR-04, ORDR-05, DELV-01, DELV-02, DELV-03, DELV-04
**Success Criteria** (what must be TRUE):

  1. Buyer can create/retrieve a cart and add, update, or remove product items.
  2. Cart totals are calculated from current product prices.
  3. Buyer can place an order from an active cart without payment, wallet, escrow, or bidding.
  4. Order records snapshot product, quantity, and price data.
  5. Delivery status can be created, viewed by buyer, and updated through valid transitions.

**Plans**: 5 plans

Plans:

- [ ] 04-01: Define Prisma models and interfaces for cart, order, and delivery.
- [ ] 04-02: Implement cart routes, services, validation, and totals.
- [ ] 04-03: Implement order placement and order listing for buyers and shop owners.
- [ ] 04-04: Implement delivery status workflow and transition validation.
- [ ] 04-05: Verify cart/order/delivery happy paths and invalid-state failures.

### Phase 5: Backend Verification Hardening

**Goal**: Make backend verification comprehensive enough to trust before frontend work begins.
**Depends on**: Phase 4
**Requirements**: VERF-01, VERF-02, VERF-03
**Success Criteria** (what must be TRUE):

  1. Developer can run one backend verification command that covers typecheck/build and API behavior.
  2. Verification covers auth failures, validation errors, ownership checks, and marketplace happy path.
  3. Verification instructions document PostgreSQL, Prisma migration, and Prisma client generation requirements.
  4. Backend API documentation is updated where implementation differs from planned contracts.

**Plans**: 4 plans

Plans:

- [ ] 05-01: Consolidate backend verification scripts and setup instructions.
- [ ] 05-02: Add verification coverage for auth, validation, and ownership errors.
- [ ] 05-03: Add verification coverage for full backend marketplace happy path.
- [ ] 05-04: Reconcile API documentation with verified backend behavior.

### Phase 6: Frontend Setup

**Goal**: Create the frontend application foundation without integrating all marketplace behavior yet.
**Depends on**: Phase 5
**Requirements**: FRNT-01, FRNT-02, FRNT-03, FRNT-04
**Success Criteria** (what must be TRUE):

  1. Developer can run frontend install, dev, build, and verification commands.
  2. React, TypeScript, Vite, Chakra UI, React Router, and TanStack Query are configured.
  3. Frontend has a small API client wrapper or Axios setup with backend base URL configuration.
  4. Frontend app shell has routes and layout ready for auth, shops, products, cart, orders, and delivery status.

**Plans**: 4 plans

Plans:

- [ ] 06-01: Initialize Vite React TypeScript frontend and package scripts.
- [ ] 06-02: Configure Chakra UI, app layout, and route shell.
- [ ] 06-03: Configure TanStack Query and API client wrapper.
- [ ] 06-04: Add frontend verification for build and route shell rendering.

### Phase 7: Frontend Integration and End-to-End Flow

**Goal**: Connect the frontend to backend APIs and verify the complete marketplace and delivery MVP flow.
**Depends on**: Phase 6
**Requirements**: FINT-01, FINT-02, FINT-03, FINT-04, FINT-05, E2E-01, E2E-02, E2E-03
**Success Criteria** (what must be TRUE):

  1. User can register, log in, and access authenticated frontend flows.
  2. User can browse backend shops and products in the frontend.
  3. Buyer can manage cart items and place an order through frontend screens.
  4. Buyer can view order and delivery status through frontend screens.
  5. End-to-end verification proves the full MVP flow and confirms deferred features remain out of scope.

**Plans**: 5 plans

Plans:

- [ ] 07-01: Integrate frontend auth flows with backend JWT APIs.
- [ ] 07-02: Integrate shop and product browsing.
- [ ] 07-03: Integrate cart management and order placement.
- [ ] 07-04: Integrate order history and delivery status views.
- [ ] 07-05: Add end-to-end marketplace flow verification and documentation.

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Backend Foundation | 4/4 | Complete    | 2026-07-06 |
| 2. Backend API Documentation | 3/3 | Complete    | 2026-07-07 |
| 3. Backend Marketplace Modules | 0/5 | Not started | - |
| 4. Cart, Order, and Delivery Backend Flow | 0/5 | Not started | - |
| 5. Backend Verification Hardening | 0/4 | Not started | - |
| 6. Frontend Setup | 0/4 | Not started | - |
| 7. Frontend Integration and End-to-End Flow | 0/5 | Not started | - |

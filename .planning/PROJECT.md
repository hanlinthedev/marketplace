# Decentralized Ecommerce and Delivery Marketplace MVP

## What This Is

A full-stack decentralized ecommerce and delivery marketplace MVP where shops can list products, buyers can manage carts and place orders, and delivery workflows can track fulfillment. The MVP is built backend-first as a modular monolith, then documented, verified, connected to a React frontend, and validated through an end-to-end marketplace flow.

The project intentionally avoids microservices and blockchain/payment complexity in the MVP so the core marketplace and delivery flow can be built cleanly from scratch.

## Core Value

Users can complete the core marketplace loop: authenticate, browse shop products, build a cart, place an order, and move that order through delivery status.

## Requirements

### Validated

- ✓ Backend foundation initialized and verified — Phase 1

### Active

- [ ] Backend API documentation exists before frontend integration.
- [ ] Backend verification confirms health, module contracts, validation, authentication, and marketplace API behavior.
- [ ] Frontend project is initialized with React, TypeScript, Vite, Chakra UI, React Router, TanStack Query, and an Axios or small API client wrapper.
- [ ] Frontend integrates with backend APIs for auth, shop, product, cart, order, and delivery modules.
- [ ] End-to-end marketplace flow works across backend and frontend.

### Out of Scope

- Microservices - MVP uses a modular monolith to reduce operational and integration complexity.
- Payments - order placement can exist without payment capture for the MVP.
- Wallets - decentralized identity or crypto wallet flows are deferred.
- Escrow - deferred until payment and wallet primitives exist.
- Bidding - fixed product/cart/order flow comes first.
- Notifications - not required for the core marketplace loop.
- Reviews - not required for initial purchase and delivery flow.
- Promotions - not required for initial marketplace validation.
- Media upload - product records can start without uploaded media handling.
- Kubernetes - local and simple deployment workflows are enough for MVP planning.
- Message brokers - synchronous modular monolith behavior is sufficient initially.
- Service discovery - not needed without microservices.

## Context

The desired build order is:

1. Backend first
2. Backend API documentation
3. Backend verification
4. Frontend setup
5. Frontend integration
6. End-to-end marketplace flow

The backend starts from an empty repository by creating a `backend/` folder and initializing Node.js project infrastructure. Phase 1 completed this foundation: TypeScript, Express app wiring, Prisma/PostgreSQL integration, clean folder structure, health route with database readiness, environment config, centralized error handling, backend README commands, and verification commands.

The MVP module boundaries are:

- `auth`
- `shop`
- `product`
- `cart`
- `order`
- `delivery`

The frontend should be added only after the backend foundation, API documentation, and backend verification path are clear.

## Constraints

- **Architecture**: Modular monolith - keep modules separated in code while running as one backend application.
- **Backend stack**: Node.js, TypeScript, Express, PostgreSQL, Prisma, Zod, JWT authentication, bcrypt, dotenv.
- **Frontend stack**: React, TypeScript, Vite, Chakra UI, React Router, TanStack Query, Axios or a small API client wrapper.
- **Build order**: Backend first, then backend API docs, backend verification, frontend setup, frontend integration, and end-to-end marketplace flow.
- **Scope control**: Do not implement payment, wallet, escrow, bidding, notifications, reviews, promotions, media upload, Kubernetes, message brokers, or service discovery in the MVP.
- **Planning gate**: Do not write implementation code until roadmap and Phase 1 plan are clear.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Use a modular monolith for MVP | Keeps domain boundaries clear without microservice operational overhead | - Pending |
| Build backend before frontend | API contracts and verification should stabilize before UI integration | - Pending |
| Start with backend initialization from scratch | The repository is empty and needs a clean foundation before domain modules | ✓ Good |
| Pin Prisma CLI/client to 6.19.3 for Phase 1 | Prisma 7.8.0 introduced a moderate audit finding through its CLI dependency chain during initialization | — Pending |
| Keep Prisma schema placeholder-free in Phase 1 | Domain models belong in later backend module phases, not the foundation phase | — Pending |
| Exclude payments, wallets, escrow, and marketplace extras from MVP | Core marketplace and delivery loop should validate first | - Pending |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `$gsd-transition`):
1. Requirements invalidated? -> Move to Out of Scope with reason
2. Requirements validated? -> Move to Validated with phase reference
3. New requirements emerged? -> Add to Active
4. Decisions to log? -> Add to Key Decisions
5. "What This Is" still accurate? -> Update if drifted

**After each milestone** (via `$gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check - still the right priority?
3. Audit Out of Scope - reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-07-06 after Phase 1 completion*

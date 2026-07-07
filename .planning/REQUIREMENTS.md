# Requirements: Decentralized Ecommerce and Delivery Marketplace MVP

**Defined:** 2026-07-06
**Core Value:** Users can complete the core marketplace loop: authenticate, browse shop products, build a cart, place an order, and move that order through delivery status.

## v1 Requirements

### Backend Foundation

- [x] **BACK-01**: Developer can initialize a `backend/` Node.js project from scratch with TypeScript and npm scripts for development, build, and verification.
- [x] **BACK-02**: Developer can run an Express application with centralized routing, error handling, and request JSON parsing.
- [x] **BACK-03**: Developer can load and validate backend environment configuration from `.env` values.
- [x] **BACK-04**: Developer can connect Prisma to PostgreSQL with a committed schema baseline and generated client workflow.
- [x] **BACK-05**: User or operator can call a health endpoint and receive service/database readiness information.
- [x] **BACK-06**: Developer can run first verification commands that prove TypeScript compilation and health route behavior.

### API Documentation

- [x] **DOCS-01**: Developer can read backend API documentation covering auth, shop, product, cart, order, delivery, health, error format, and environment setup.
- [x] **DOCS-02**: Developer can see request/response examples and validation rules for each MVP endpoint.
- [x] **DOCS-03**: Frontend integration can proceed from documented API contracts without reading backend internals.

### Backend Verification

- [ ] **VERF-01**: Developer can run backend verification commands for type checking, build, route behavior, validation failures, authentication failures, and happy-path marketplace APIs.
- [ ] **VERF-02**: Backend verification covers module boundaries for auth, shop, product, cart, order, and delivery.
- [ ] **VERF-03**: Backend verification documents required PostgreSQL setup and Prisma migration/client generation steps.

### Authentication

- [ ] **AUTH-01**: User can register with email and password.
- [ ] **AUTH-02**: User can log in with email and password and receive a JWT.
- [ ] **AUTH-03**: User passwords are hashed with bcrypt before storage.
- [ ] **AUTH-04**: Protected APIs reject missing or invalid JWTs.
- [ ] **AUTH-05**: Auth request payloads are validated with Zod and return consistent errors.

### Shop

- [ ] **SHOP-01**: Authenticated shop owner can create a shop.
- [ ] **SHOP-02**: User can list available shops.
- [ ] **SHOP-03**: User can view a shop detail record.
- [ ] **SHOP-04**: Shop ownership is enforced for owner-only shop actions.

### Product

- [ ] **PROD-01**: Authenticated shop owner can create a product under their shop.
- [ ] **PROD-02**: User can list products by shop.
- [ ] **PROD-03**: User can view product details.
- [ ] **PROD-04**: Product records include enough data for cart and order flows without media upload.
- [ ] **PROD-05**: Product ownership is enforced through the owning shop.

### Cart

- [ ] **CART-01**: Authenticated buyer can create or retrieve their active cart.
- [ ] **CART-02**: Authenticated buyer can add a product to their cart.
- [ ] **CART-03**: Authenticated buyer can update cart item quantity.
- [ ] **CART-04**: Authenticated buyer can remove an item from their cart.
- [ ] **CART-05**: Cart totals are calculated from current product prices.

### Order

- [ ] **ORDR-01**: Authenticated buyer can place an order from their active cart.
- [ ] **ORDR-02**: Order creation snapshots product, quantity, and price data.
- [ ] **ORDR-03**: Authenticated buyer can list their orders.
- [ ] **ORDR-04**: Shop owner can view orders for their shop.
- [ ] **ORDR-05**: Order placement works without payment, wallet, escrow, or bidding.

### Delivery

- [ ] **DELV-01**: Order can enter a delivery workflow after order placement.
- [ ] **DELV-02**: Authorized actor can update delivery status through defined MVP statuses.
- [ ] **DELV-03**: Buyer can view delivery status for their order.
- [ ] **DELV-04**: Delivery status changes are validated and reject invalid transitions.

### Frontend Setup

- [ ] **FRNT-01**: Developer can initialize a React, TypeScript, Vite frontend.
- [ ] **FRNT-02**: Frontend uses Chakra UI for UI primitives and layout.
- [ ] **FRNT-03**: Frontend uses React Router for page navigation.
- [ ] **FRNT-04**: Frontend uses TanStack Query with Axios or a small API client wrapper for backend communication.

### Frontend Integration

- [ ] **FINT-01**: User can register, log in, and keep authenticated API state in the frontend.
- [ ] **FINT-02**: User can browse shops and products from backend data.
- [ ] **FINT-03**: Buyer can manage cart items through backend APIs.
- [ ] **FINT-04**: Buyer can place an order from the frontend.
- [ ] **FINT-05**: Buyer can view order and delivery status from the frontend.

### End-to-End Flow

- [ ] **E2E-01**: A full marketplace flow works from fresh project setup through auth, shop creation, product creation, browsing, cart, order placement, and delivery status.
- [ ] **E2E-02**: End-to-end verification documents exact commands and expected outcomes.
- [ ] **E2E-03**: MVP remains a modular monolith with no microservices, service discovery, broker, Kubernetes, payment, wallet, escrow, bidding, notifications, reviews, promotions, or media upload.

## v2 Requirements

### Deferred Marketplace Capabilities

- **PAYM-01**: User can pay for orders.
- **WALT-01**: User can connect a wallet.
- **ESCR-01**: Order funds can be escrowed.
- **BID-01**: User can bid on marketplace listings.
- **NOTF-01**: User receives notifications for order and delivery events.
- **REVW-01**: Buyer can review shops or products.
- **PROM-01**: Shop owner can create promotions.
- **MEDI-01**: Shop owner can upload product media.

### Deferred Infrastructure

- **MSVC-01**: Backend can be decomposed into microservices.
- **KUBE-01**: Services can be deployed to Kubernetes.
- **BROK-01**: Async workflows can use a message broker.
- **DISC-01**: Services can use service discovery.

## Out of Scope

| Feature | Reason |
|---------|--------|
| Microservices | MVP is explicitly a modular monolith. |
| Payment | Core order and delivery flow can be validated without payment capture. |
| Wallet | Wallet integration adds identity and crypto complexity outside the MVP loop. |
| Escrow | Depends on payment and wallet primitives that are deferred. |
| Bidding | Fixed product/cart/order flow comes first. |
| Notifications | Not required to prove the core marketplace loop. |
| Reviews | Not required for initial order and delivery validation. |
| Promotions | Not required for marketplace MVP behavior. |
| Media upload | Product data can start without binary upload handling. |
| Kubernetes | Operational complexity is unnecessary for local MVP development. |
| Message brokers | Synchronous modular monolith workflows are sufficient initially. |
| Service discovery | Not needed without microservices. |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| BACK-01 | Phase 1 | Complete |
| BACK-02 | Phase 1 | Complete |
| BACK-03 | Phase 1 | Complete |
| BACK-04 | Phase 1 | Complete |
| BACK-05 | Phase 1 | Complete |
| BACK-06 | Phase 1 | Complete |
| DOCS-01 | Phase 2 | Complete |
| DOCS-02 | Phase 2 | Complete |
| DOCS-03 | Phase 2 | Complete |
| AUTH-01 | Phase 3 | Pending |
| AUTH-02 | Phase 3 | Pending |
| AUTH-03 | Phase 3 | Pending |
| AUTH-04 | Phase 3 | Pending |
| AUTH-05 | Phase 3 | Pending |
| SHOP-01 | Phase 3 | Pending |
| SHOP-02 | Phase 3 | Pending |
| SHOP-03 | Phase 3 | Pending |
| SHOP-04 | Phase 3 | Pending |
| PROD-01 | Phase 3 | Pending |
| PROD-02 | Phase 3 | Pending |
| PROD-03 | Phase 3 | Pending |
| PROD-04 | Phase 3 | Pending |
| PROD-05 | Phase 3 | Pending |
| CART-01 | Phase 4 | Pending |
| CART-02 | Phase 4 | Pending |
| CART-03 | Phase 4 | Pending |
| CART-04 | Phase 4 | Pending |
| CART-05 | Phase 4 | Pending |
| ORDR-01 | Phase 4 | Pending |
| ORDR-02 | Phase 4 | Pending |
| ORDR-03 | Phase 4 | Pending |
| ORDR-04 | Phase 4 | Pending |
| ORDR-05 | Phase 4 | Pending |
| DELV-01 | Phase 4 | Pending |
| DELV-02 | Phase 4 | Pending |
| DELV-03 | Phase 4 | Pending |
| DELV-04 | Phase 4 | Pending |
| VERF-01 | Phase 5 | Pending |
| VERF-02 | Phase 5 | Pending |
| VERF-03 | Phase 5 | Pending |
| FRNT-01 | Phase 6 | Pending |
| FRNT-02 | Phase 6 | Pending |
| FRNT-03 | Phase 6 | Pending |
| FRNT-04 | Phase 6 | Pending |
| FINT-01 | Phase 7 | Pending |
| FINT-02 | Phase 7 | Pending |
| FINT-03 | Phase 7 | Pending |
| FINT-04 | Phase 7 | Pending |
| FINT-05 | Phase 7 | Pending |
| E2E-01 | Phase 7 | Pending |
| E2E-02 | Phase 7 | Pending |
| E2E-03 | Phase 7 | Pending |

**Coverage:**

- v1 requirements: 52 total
- Mapped to phases: 52
- Unmapped: 0

---
*Requirements defined: 2026-07-06*
*Last updated: 2026-07-06 after initial definition*

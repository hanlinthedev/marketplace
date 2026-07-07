---
phase: 02-backend-api-documentation
plan: 02-03
subsystem: backend-api-documentation
status: in_progress
tags:
  - docs
  - api-contract
  - cart
  - order
  - delivery
requires:
  - 02-01
provides:
  - cart-order-delivery-module-contracts
affects:
  - frontend-integration-planning
  - phase-04-implementation-planning
tech_stack:
  - markdown
  - express
  - typescript
key_files:
  - .planning/phases/02-backend-api-documentation/02-cart-order-delivery-contracts.md
decisions:
  - D-02
  - D-08
  - D-09
  - D-12
---

# Phase 02 Plan 02-03: Cart, Order, and Delivery Contracts

**Planned module contracts for cart, order, and delivery define the buyer-to-fulfillment workflow clearly enough for downstream implementation and frontend integration without freezing premature schema detail.**

## Planned Contract Scope

This file documents planned `/api/v1` contracts for the cart, order, and delivery modules before those backend modules exist. Treat every endpoint below as provisional unless its stability field says otherwise. Request and response descriptions stay intentionally high-level so later implementation can refine field detail without contradicting the approved MVP direction.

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

## Cart Module

### Module auth default

- Default access mode: Protected.
- Buyer-protected by default: active cart retrieval and all cart item mutations.
- Ownership model: each authenticated buyer works with their own active cart and cannot read or mutate another buyer's cart through the MVP contract.
- Workflow notes:
  - The MVP assumes one active cart per buyer for open shopping activity.
  - Cart totals are derived from current product price data at read and mutation time rather than trusted from client-submitted values.
  - Cart state remains mutable until the buyer places an order.
- Error reminder: all cart endpoints should return `401` for missing or invalid credentials and `403` if an authenticated caller somehow targets a cart they do not own.

### Endpoint: Get Active Cart

- `Method`: `GET`
- `Path`: `/api/v1/cart`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned buyer cart lookup endpoint
- `Stability`: `Mostly settled`
- `Request shape`:
  - No request body.
  - Caller identity determines which active cart is returned or created for the session.
- `Request example`:

```json
{}
```

- `Response shape`:
  - Active cart summary for the authenticated buyer.
  - Item list with product reference, quantity, and buyer-visible price summary.
  - Calculated totals based on current product pricing at response time.
  - Empty-cart responses may still include a cart identifier and zero-value totals.
- `Response example`:

```json
{
  "cart": {
    "id": "cart_123",
    "status": "active",
    "currency": "USD",
    "items": [
      {
        "id": "cart_item_123",
        "productId": "prod_123",
        "quantity": 2,
        "unitPrice": "18.50",
        "lineTotal": "37.00"
      }
    ],
    "totals": {
      "itemCount": 2,
      "subtotal": "37.00"
    }
  }
}
```

- `Validation rules`:
  - No request body is required.
  - Caller must present valid token-based credentials.
  - If query parameters are introduced later for expansion or filtering, unsupported values should be rejected consistently.
- `Validation failures`:
  - `400` with the shared error envelope for malformed request data if future query validation is added.
  - Example envelope:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Cart request is invalid.",
    "status": 400
  }
}
```

- `Authorization failures`:
  - `401` with the shared error envelope when credentials are missing, expired, malformed, or fail verification.
  - `403` with the shared error envelope when the authenticated caller is blocked from the targeted cart context.
- `Ownership rules`:
  - The caller only sees their own active cart.
  - Shop owners and buyers use the same auth identity model, but cart ownership is buyer-scoped rather than shop-scoped.
- `Workflow notes`:
  - The first successful read may return an existing active cart or initialize one lazily.
  - Totals should reflect current product prices rather than stale client-calculated amounts.

### Endpoint: Add Cart Item

- `Method`: `POST`
- `Path`: `/api/v1/cart/items`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned cart mutation endpoint
- `Stability`: `Mostly settled`
- `Request shape`:
  - Product reference for the item being added.
  - Quantity to add to the active cart.
  - Client does not submit authoritative price or line-total fields.
- `Request example`:

```json
{
  "productId": "prod_123",
  "quantity": 2
}
```

- `Response shape`:
  - Updated active cart snapshot after the item is added.
  - Added line item summary and recalculated totals.
  - Server-derived price information sourced from current product data.
- `Response example`:

```json
{
  "cart": {
    "id": "cart_123",
    "status": "active",
    "items": [
      {
        "id": "cart_item_123",
        "productId": "prod_123",
        "quantity": 2,
        "unitPrice": "18.50",
        "lineTotal": "37.00"
      }
    ],
    "totals": {
      "itemCount": 2,
      "subtotal": "37.00"
    }
  }
}
```

- `Validation rules`:
  - `productId` is required.
  - `quantity` is required and must be a positive integer.
  - Client-supplied totals or price overrides should be rejected or ignored; the server remains authoritative.
  - Products that are missing or not eligible for cart placement should fail cleanly.
- `Validation failures`:
  - `400` with the shared error envelope for missing `productId`, invalid quantity, malformed body types, or unsupported fields that violate strict validation.
  - Example envelope:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Cart item payload is invalid.",
    "status": 400
  }
}
```

- `Authorization failures`:
  - `401` with the shared error envelope when credentials are missing or invalid.
  - `403` with the shared error envelope if the authenticated caller is not allowed to mutate the targeted cart.
- `Ownership rules`:
  - The active cart belongs to the authenticated buyer only.
  - Product ownership does not transfer cart mutation rights to shop owners.
- `Workflow notes`:
  - Adding the same product may merge into an existing line item or produce a single normalized line according to later implementation choice.
  - Totals are recalculated from current product prices on every mutation.

### Endpoint: Update Cart Item Quantity

- `Method`: `PATCH`
- `Path`: `/api/v1/cart/items/{itemId}`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned cart quantity update endpoint
- `Stability`: `Planned`
- `Request shape`:
  - Target cart item identifier in the route.
  - Updated quantity for the existing cart item.
- `Request example`:

```json
{
  "quantity": 3
}
```

- `Response shape`:
  - Updated active cart snapshot after quantity change.
  - Revised line total and cart subtotal based on current product price.
- `Response example`:

```json
{
  "cart": {
    "id": "cart_123",
    "status": "active",
    "items": [
      {
        "id": "cart_item_123",
        "productId": "prod_123",
        "quantity": 3,
        "unitPrice": "18.50",
        "lineTotal": "55.50"
      }
    ],
    "totals": {
      "itemCount": 3,
      "subtotal": "55.50"
    }
  }
}
```

- `Validation rules`:
  - `itemId` must be present in the route.
  - `quantity` is required and must be a positive integer.
  - Zero or negative values should be rejected rather than treated as implicit removal unless implementation later documents that behavior explicitly.
- `Validation failures`:
  - `400` with the shared error envelope for malformed route identifiers, missing quantity, or non-integer values.
- `Authorization failures`:
  - `401` with the shared error envelope for missing or invalid credentials.
  - `403` with the shared error envelope when the caller does not own the targeted cart item.
- `Ownership rules`:
  - The caller may only update items in their own active cart.
- `Workflow notes`:
  - Quantity updates should trigger the same total recalculation behavior as add-item operations.
  - Current product pricing remains authoritative at update time.

### Endpoint: Remove Cart Item

- `Method`: `DELETE`
- `Path`: `/api/v1/cart/items/{itemId}`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned cart item removal endpoint
- `Stability`: `Planned`
- `Request shape`:
  - No request body.
  - Target cart item identifier in the route.
- `Request example`:

```json
{}
```

- `Response shape`:
  - Updated cart snapshot after item removal.
  - Totals reflecting the remaining cart state, including an empty-cart case.
- `Response example`:

```json
{
  "cart": {
    "id": "cart_123",
    "status": "active",
    "items": [],
    "totals": {
      "itemCount": 0,
      "subtotal": "0.00"
    }
  }
}
```

- `Validation rules`:
  - `itemId` must be present and well-formed.
  - Request body is not required and should be ignored or rejected consistently if supplied.
- `Validation failures`:
  - `400` with the shared error envelope for malformed route identifiers or unsupported request payloads under strict validation.
- `Authorization failures`:
  - `401` with the shared error envelope for missing or invalid credentials.
  - `403` with the shared error envelope when the caller does not own the targeted cart item.
- `Ownership rules`:
  - Removal rights are limited to the owning buyer's active cart.
- `Workflow notes`:
  - Removing the final item leaves the active cart available for reuse rather than forcing immediate cart deletion.
  - Totals should be recalculated after every removal.

## Order Module

### Module auth default

- Default access mode: Protected with role-aware visibility.
- Buyer-protected by default: order placement and buyer order history.
- Shop-owner-protected by default: shop-specific order visibility.
- Ownership model:
  - Buyers can create orders from their own active cart and view their own orders.
  - Shop owners can view orders that include products from shops they own.
  - Cross-account access to unrelated orders is not allowed.
- Workflow notes:
  - Order placement snapshots product, quantity, and price information from the cart at submit time.
  - Cart-derived totals become order totals at placement time and should not retroactively change when product prices change later.
  - Payment, wallet, escrow, and bidding remain out of scope for the MVP order workflow.

### Endpoint: Place Order From Active Cart

- `Method`: `POST`
- `Path`: `/api/v1/orders`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned order placement endpoint
- `Stability`: `Mostly settled`
- `Request shape`:
  - No detailed line-item payload is required when ordering directly from the caller's active cart.
  - Delivery or fulfillment preferences may be accepted later as optional metadata, but the MVP contract does not lock them yet.
- `Request example`:

```json
{
  "cartId": "cart_123"
}
```

- `Response shape`:
  - Newly created order summary.
  - Snapshot of items, quantities, and price information captured at placement time.
  - Order status suitable for the pre-delivery stage of the workflow.
- `Response example`:

```json
{
  "order": {
    "id": "ord_123",
    "status": "placed",
    "buyerId": "usr_buyer_123",
    "items": [
      {
        "productId": "prod_123",
        "productName": "Fresh Oranges",
        "quantity": 2,
        "unitPriceSnapshot": "18.50",
        "lineTotal": "37.00"
      }
    ],
    "totals": {
      "subtotal": "37.00"
    }
  }
}
```

- `Validation rules`:
  - Caller must have an active cart with at least one valid item.
  - If `cartId` is accepted, it must match the caller's active cart context.
  - Order placement should reject client attempts to override snapshot pricing or totals.
  - Product availability or shop-state checks may refine eligibility later, but the contract requires a clean failure when the cart cannot be ordered.
- `Validation failures`:
  - `400` with the shared error envelope for empty carts, malformed payloads, mismatched cart references, or invalid order-creation inputs.
  - Example envelope:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Order placement request is invalid.",
    "status": 400
  }
}
```

- `Authorization failures`:
  - `401` with the shared error envelope for missing or invalid credentials.
  - `403` with the shared error envelope when the caller tries to place an order from a cart they do not own.
- `Ownership rules`:
  - Buyers may place orders only from their own active cart.
  - Shop owners do not place orders on behalf of other users through the MVP contract.
- `Workflow notes`:
  - Placement converts mutable cart state into immutable order snapshot data for downstream delivery and history views.
  - Successful placement may clear, archive, or replace the active cart in implementation, but the contract only requires that the order snapshot stands independently afterward.

### Endpoint: List Buyer Orders

- `Method`: `GET`
- `Path`: `/api/v1/orders`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned buyer order history endpoint
- `Stability`: `Mostly settled`
- `Request shape`:
  - No request body.
  - Optional pagination or status filtering may be added later.
- `Request example`:

```json
{}
```

- `Response shape`:
  - Collection of order summaries for the authenticated buyer.
  - Each summary includes order identity, current status, totals, and enough timing or fulfillment context for order history screens.
- `Response example`:

```json
{
  "items": [
    {
      "id": "ord_123",
      "status": "placed",
      "totals": {
        "subtotal": "37.00"
      },
      "deliveryStatus": "pending"
    }
  ]
}
```

- `Validation rules`:
  - Query values, if later supported, must stay within documented bounds.
  - Unsupported filters should be rejected consistently under strict validation.
- `Validation failures`:
  - `400` with the shared error envelope for malformed filters or unsupported query types.
- `Authorization failures`:
  - `401` with the shared error envelope for missing or invalid credentials.
  - `403` with the shared error envelope if policy later blocks the caller from accessing their own order history due to account state.
- `Ownership rules`:
  - Buyers only see orders they placed.
  - Shop-owner visibility is intentionally separated into a shop-scoped route to avoid mixed audience semantics.
- `Workflow notes`:
  - Order history should reflect snapshot data captured at placement time rather than today's product catalog state.
  - Delivery status can be included as a convenience summary once delivery records exist.

### Endpoint: Get Buyer Order Detail

- `Method`: `GET`
- `Path`: `/api/v1/orders/{orderId}`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned buyer order detail endpoint
- `Stability`: `Planned`
- `Request shape`:
  - No request body.
  - Route identifies the order being requested.
- `Request example`:

```json
{}
```

- `Response shape`:
  - Order detail for the authenticated buyer, including snapshot items, totals, and current order or delivery state.
- `Response example`:

```json
{
  "order": {
    "id": "ord_123",
    "status": "placed",
    "items": [
      {
        "productId": "prod_123",
        "productName": "Fresh Oranges",
        "quantity": 2,
        "unitPriceSnapshot": "18.50",
        "lineTotal": "37.00"
      }
    ],
    "totals": {
      "subtotal": "37.00"
    },
    "deliveryStatus": "pending"
  }
}
```

- `Validation rules`:
  - `orderId` must be present and well-formed.
  - Caller must be the buyer who placed the order unless a later route explicitly documents shared visibility.
- `Validation failures`:
  - `400` with the shared error envelope for malformed route identifiers.
- `Authorization failures`:
  - `401` with the shared error envelope for missing or invalid credentials.
  - `403` with the shared error envelope when the caller does not own the requested order.
- `Ownership rules`:
  - Buyer order detail is buyer-owned even if shop owners can access related order information through a separate route.
- `Workflow notes`:
  - This endpoint is the buyer-facing source for order snapshot details after cart state has already diverged or been cleared.

### Endpoint: List Shop Orders

- `Method`: `GET`
- `Path`: `/api/v1/shops/{shopId}/orders`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned shop-owner order visibility endpoint
- `Stability`: `Planned`
- `Request shape`:
  - No request body.
  - Route identifies the shop whose orders are being listed.
  - Optional filters such as order status may be added later.
- `Request example`:

```json
{}
```

- `Response shape`:
  - Collection of order summaries relevant to the specified shop.
  - Summaries include buyer-safe business context, ordered items belonging to the shop, and fulfillment status needed for shop operations.
- `Response example`:

```json
{
  "items": [
    {
      "id": "ord_123",
      "shopId": "shop_123",
      "status": "placed",
      "deliveryStatus": "pending",
      "items": [
        {
          "productId": "prod_123",
          "quantity": 2
        }
      ]
    }
  ]
}
```

- `Validation rules`:
  - `shopId` must be present and well-formed.
  - Caller must be authorized as an owner or manager of the specified shop according to later auth and ownership implementation.
  - Query filters, if supported, must be well-formed.
- `Validation failures`:
  - `400` with the shared error envelope for malformed shop identifiers or invalid filter values.
- `Authorization failures`:
  - `401` with the shared error envelope for missing or invalid credentials.
  - `403` with the shared error envelope when the authenticated caller does not control the specified shop.
- `Ownership rules`:
  - Access is limited to the owning shop actor for the requested shop.
  - Buyers do not use this route for their own order history.
- `Workflow notes`:
  - Shop order visibility is scoped to shop-owned lines and fulfillment needs, not unrestricted marketplace-wide order access.
  - This route is the primary handoff into delivery workflow management for shop-owned orders.

## Delivery Module

### Module auth default

- Default access mode: Protected with actor-specific visibility.
- Buyer-visible by default: delivery status reads for the buyer who placed the related order.
- Shop-owner-visible by default: delivery initialization and status updates for orders tied to shops they control.
- Ownership model:
  - Delivery records belong to an order and inherit its buyer and shop visibility constraints.
  - Buyers can observe delivery progress for their own orders.
  - Authorized shop actors can initialize and advance the delivery workflow for orders relevant to their shop.
- State transition notes:
  - MVP delivery status progression is expected to move forward through a simple lifecycle such as `pending` -> `assigned` -> `picked_up` -> `in_transit` -> `delivered`.
  - Failed or cancelled variants may be added later, but this phase only commits to forward-only validation for the core happy path.
  - Invalid backward jumps or skipped states should fail explicitly rather than being silently coerced.
- Workflow notes:
  - Delivery begins only after a valid order exists.
  - Delivery state is a fulfillment workflow layered on top of immutable order snapshot data.
  - The docs intentionally avoid locking courier-assignment payload detail before Phase 4 implementation.

### Endpoint: Initialize Delivery For Order

- `Method`: `POST`
- `Path`: `/api/v1/orders/{orderId}/delivery`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned delivery initialization endpoint
- `Stability`: `Planned`
- `Request shape`:
  - Route identifies the order entering delivery workflow.
  - Optional fulfillment metadata may be accepted later, such as assignment notes or estimated delivery windows.
  - The MVP contract does not require a courier entity or external delivery provider model.
- `Request example`:

```json
{
  "status": "pending",
  "notes": "Prepare for pickup."
}
```

- `Response shape`:
  - Delivery record linked to the order.
  - Initial delivery status and minimal fulfillment context.
  - Relationship back to the originating order for downstream tracking.
- `Response example`:

```json
{
  "delivery": {
    "id": "del_123",
    "orderId": "ord_123",
    "status": "pending",
    "notes": "Prepare for pickup."
  }
}
```

- `Validation rules`:
  - `orderId` must be present and well-formed.
  - The referenced order must exist and be eligible to enter delivery workflow.
  - If an initial status is accepted, it must be a valid starting status for the delivery lifecycle.
  - Duplicate initialization for the same order should fail cleanly or return the existing delivery according to final implementation, but the behavior must be explicit.
- `Validation failures`:
  - `400` with the shared error envelope for malformed order identifiers, invalid starting status, or payload fields that violate the accepted delivery-initialization contract.
  - Example envelope:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Delivery initialization request is invalid.",
    "status": 400
  }
}
```

- `Authorization failures`:
  - `401` with the shared error envelope when credentials are missing, expired, malformed, or fail verification.
  - `403` with the shared error envelope when the authenticated caller is not allowed to initialize delivery for the specified order.
  - Example `403` envelope:

```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "You are not allowed to initialize delivery for this order.",
    "status": 403
  }
}
```

- `Ownership rules`:
  - Buyers do not initialize delivery for arbitrary orders.
  - Only authorized shop-side actors for the related order should be able to create or trigger the delivery record.
- `State transition notes`:
  - Initialization creates the first delivery status in the workflow.
  - The starting status should be explicit and validated rather than inferred from arbitrary client values.
- `Workflow notes`:
  - This endpoint is the contract bridge between order placement and delivery tracking.
  - Once created, the delivery record becomes the source for future delivery status reads and updates.

### Endpoint: Get Delivery Status

- `Method`: `GET`
- `Path`: `/api/v1/deliveries/{deliveryId}`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned delivery status read endpoint
- `Stability`: `Mostly settled`
- `Request shape`:
  - No request body.
  - Route identifies the delivery record to retrieve.
- `Request example`:

```json
{}
```

- `Response shape`:
  - Delivery status detail for an authorized buyer or shop actor.
  - Current status, linked order identity, and optional recent transition metadata.
- `Response example`:

```json
{
  "delivery": {
    "id": "del_123",
    "orderId": "ord_123",
    "status": "in_transit",
    "updatedAt": "2026-07-07T13:45:00.000Z"
  }
}
```

- `Validation rules`:
  - `deliveryId` must be present and well-formed.
  - Caller must be related to the delivery through the order's buyer or authorized shop ownership context.
- `Validation failures`:
  - `400` with the shared error envelope for malformed route identifiers.
- `Authorization failures`:
  - `401` with the shared error envelope for missing or invalid credentials.
  - `403` with the shared error envelope when the caller is authenticated but not allowed to view the specified delivery.
- `Ownership rules`:
  - Buyers may view delivery records only for their own orders.
  - Shop owners may view delivery records only for orders tied to shops they control.
- `State transition notes`:
  - Reads expose the current status only; they do not mutate workflow state.
  - Later implementations may include a transition history, but the MVP contract only requires the current state.
- `Workflow notes`:
  - This endpoint is the buyer-facing and shop-facing source of truth for active delivery progress.
  - Order snapshot data remains in the order record; delivery reads focus on fulfillment state.

### Endpoint: Update Delivery Status

- `Method`: `PATCH`
- `Path`: `/api/v1/deliveries/{deliveryId}`
- `Authentication`: `Required (planned JWT)`
- `Status`: Planned delivery status update endpoint
- `Stability`: `Mostly settled`
- `Request shape`:
  - Route identifies the delivery record being updated.
  - Body provides the requested next delivery status.
  - Optional lightweight notes may be accepted, but the contract does not yet lock them.
- `Request example`:

```json
{
  "status": "picked_up",
  "notes": "Courier collected the package."
}
```

- `Response shape`:
  - Updated delivery record with the accepted status transition.
  - Current state after the update and any lightweight metadata retained by the workflow.
- `Response example`:

```json
{
  "delivery": {
    "id": "del_123",
    "orderId": "ord_123",
    "status": "picked_up",
    "notes": "Courier collected the package."
  }
}
```

- `Validation rules`:
  - `deliveryId` must be present and well-formed.
  - `status` is required and must be one of the documented MVP delivery statuses.
  - The requested next status must be a valid forward transition from the current state.
  - Unsupported status values or skipped-state transitions must be rejected explicitly.
- `Validation failures`:
  - `400` with the shared error envelope for malformed identifiers, missing status, unsupported status values, or invalid transition requests.
  - Example invalid transition envelope:

```json
{
  "error": {
    "code": "INVALID_DELIVERY_TRANSITION",
    "message": "The requested delivery status transition is not allowed.",
    "status": 400
  }
}
```

- `Authorization failures`:
  - `401` with the shared error envelope for missing or invalid credentials.
  - `403` with the shared error envelope when the caller is authenticated but is not an authorized actor for delivery updates on this order.
  - Example `401` envelope:

```json
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication is required to update delivery status.",
    "status": 401
  }
}
```

- `Ownership rules`:
  - Buyers can monitor delivery but should not advance status through this endpoint in the MVP baseline.
  - Authorized shop-side actors control delivery progression unless a later phase introduces a dedicated courier role.
- `State transition notes`:
  - Valid status progression should remain forward-only across the documented lifecycle.
  - Requests that attempt backward moves, duplicate terminal transitions, or skipped states should fail rather than mutate partially.
  - `delivered` should be treated as terminal for the MVP happy path unless a future phase explicitly documents exceptions.
- `Workflow notes`:
  - Delivery updates are the primary enforcement point for fulfillment state integrity in Phase 4.
  - Failure behavior for invalid transition, unauthorized access, and missing delivery resources must remain explicit so later implementation does not drift toward permissive defaults.

### Missing Resource Behavior

- Delivery routes should return `404` with the shared error envelope when the target order or delivery record does not exist.
- Example `NOT_FOUND` envelope:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "Route GET /api/v1/deliveries/del_missing was not found.",
    "status": 404
  }
}
```

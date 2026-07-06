<!-- GSD:project-start source:PROJECT.md -->

## Project

**Decentralized Ecommerce and Delivery Marketplace MVP**

A full-stack decentralized ecommerce and delivery marketplace MVP where shops can list products, buyers can manage carts and place orders, and delivery workflows can track fulfillment. The MVP is built backend-first as a modular monolith, then documented, verified, connected to a React frontend, and validated through an end-to-end marketplace flow.

The project intentionally avoids microservices and blockchain/payment complexity in the MVP so the core marketplace and delivery flow can be built cleanly from scratch.

**Core Value:** Users can complete the core marketplace loop: authenticate, browse shop products, build a cart, place an order, and move that order through delivery status.

### Constraints

- **Architecture**: Modular monolith - keep modules separated in code while running as one backend application.
- **Backend stack**: Node.js, TypeScript, Express, PostgreSQL, Prisma, Zod, JWT authentication, bcrypt, dotenv.
- **Frontend stack**: React, TypeScript, Vite, Chakra UI, React Router, TanStack Query, Axios or a small API client wrapper.
- **Build order**: Backend first, then backend API docs, backend verification, frontend setup, frontend integration, and end-to-end marketplace flow.
- **Scope control**: Do not implement payment, wallet, escrow, bidding, notifications, reviews, promotions, media upload, Kubernetes, message brokers, or service discovery in the MVP.
- **Planning gate**: Do not write implementation code until roadmap and Phase 1 plan are clear.

<!-- GSD:project-end -->

<!-- GSD:stack-start source:STACK.md -->

## Technology Stack

Technology stack not yet documented. Will populate after codebase mapping or first phase.
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->

## Conventions

Conventions not yet established. Will populate as patterns emerge during development.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->

## Architecture

Architecture not yet mapped. Follow existing patterns found in the codebase.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->

## Project Skills

No project skills found. Add skills to any of: `.claude/skills/`, `.agents/skills/`, `.cursor/skills/`, `.github/skills/`, or `.codex/skills/` with a `SKILL.md` index file.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->

## GSD Workflow Enforcement

Before using Edit, Write, or other file-changing tools, start work through a GSD command so planning artifacts and execution context stay in sync.

Use these entry points:

- `/gsd-quick` for small fixes, doc updates, and ad-hoc tasks
- `/gsd-debug` for investigation and bug fixing
- `/gsd-execute-phase` for planned phase work

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->

## Developer Profile

> Profile not yet configured. Run `/gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile` -- do not edit manually.
<!-- GSD:profile-end -->

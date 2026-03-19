# LocalKart Architecture (SIH)

## 1) High-Level System

LocalKart is a role-based hyperlocal commerce platform with three actors:
- Buyer
- Seller
- Admin

Core architecture:
- Frontend: React + Vite (SPA)
- Backend: Node.js + Express REST API
- Database: PostgreSQL via Prisma ORM
- Auth: JWT + role guards + optional Google OAuth
- Notifications: Email via Nodemailer (Gmail SMTP)

## 2) Runtime Topology

- Browser (React UI)
  - Calls backend APIs over HTTP
  - Stores auth token in storage
- Express API server
  - Validates JWT
  - Enforces role access control
  - Executes business logic (cart, checkout, order lifecycle)
- PostgreSQL
  - Persists users, shops, products, cart items, addresses, orders
- External Services
  - SMTP provider for OTP/password/order emails
  - Maps/geolocation via browser + maps links

## 3) Frontend Architecture

Main modules:
- `src/components` for pages and UI blocks
- `src/context` for app-wide state
  - `authContext`
  - `ProductContext`
  - `CartContext`
  - `FavoriteContext`
  - `ToastContext`
  - `DemoModeContext`
- `src/services` as API abstraction layer

Key UX features:
- Demo Mode guided walkthrough
- Role-based dashboards
- Dynamic track-order flow
- Location-assisted checkout
- Professional loading/empty states

## 4) Backend Architecture

Entry:
- `backend/server.js`

Layers:
- Routes: `backend/routes/authRoutes.js`
- Controllers: `backend/controllers/*`
- Middleware:
  - Auth (`verifyToken`, `isSeller`, `isAdmin`)
  - Security headers
  - Rate limiting
- Data access: Prisma client

Important controller domains:
- Auth and profile
- Buyer product browsing
- Seller product/shop management
- Cart and checkout
- Order history/tracking
- Admin control center

## 5) Data Model (Core Entities)

- `User` (BUYER/SELLER/ADMIN)
- `Shop` (seller-owned)
- `Category`
- `Product`
- `Address` (with optional latitude/longitude)
- `CartItem`
- `Order`
- `OrderItem`

Operational relation highlights:
- Buyer places order to seller with address
- Seller updates order status (`PENDING -> CONFIRMED -> SHIPPED -> DELIVERED`)
- Admin can view and manage platform state

## 6) Security and Reliability

Implemented:
- JWT-protected APIs
- Role-based access control
- Basic rate limiting (global + sensitive routes)
- Security response headers
- CORS allowlist + env-based controls
- Smoke checks for key routes

## 7) Demo Flow Mapping to Architecture

1. Discover products (public buyer APIs)
2. Add to cart (auth buyer)
3. Checkout with address/location (buyer + order creation)
4. Seller handles fulfillment (seller order APIs)
5. Buyer tracks order (tracking endpoint + map directions)
6. Admin observes platform KPIs (admin APIs)

## 8) Scalability Path (Post-SIH)

- Split monolith into services (Auth, Catalog, Orders, Notifications)
- Add Redis for caching and distributed rate limiting
- Add queue (BullMQ/RabbitMQ) for email/event processing
- Add observability stack (logs, traces, metrics)
- Add CI/CD quality gates and integration test suites

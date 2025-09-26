# Blinkit Clone – MERN (React + Node.js + Express + MongoDB)

Features covered:
1) Add products to cart (React context + localStorage).
2) Cart page shows items & prices.
3) Apply coupon with minimum order value; discount applied to total.
4) Razorpay integration: simulated by default; enable real keys to switch to live test-mode.
5) On checkout, an order is created. After 15 seconds, a delivery partner is assigned (DB initially empty for partner on order until assignment).
6) Countdown timer to delivery (ETA). After delivered, the partner becomes available and gets new orders.
7) Parallel orders supported. Prefer a different partner than the user's previous delivered order.
8) Partner history shows past deliveries; different partners for parallel orders when available.
9) Mongo behavior: order created; partner details null initially; updated after ~15 sec by order id.
10) Help & Support per order: static scripted messages + optional freeform (400 words). After 10s, a "senior executive" auto replies with a random name.

Tech:
- Frontend: React + Vite, React Router, simple state via Context.
- Backend: Express + Mongoose + dotenv + cors. Timers for assignment & delivery.
- DB: MongoDB (local or Atlas).

APIs:
- GET /api/products
- GET /api/coupons/:code
- POST /api/checkout
- GET /api/orders/:id
- GET /api/partners
- GET /api/partners/:id/history
- POST /api/support/:orderId/open
- GET /api/support/:orderId
- POST /api/support/:orderId/message

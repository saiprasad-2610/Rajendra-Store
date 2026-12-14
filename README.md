# Rajendra Traders – Grocery Store React Demo

A mobile-first responsive React + Vite prototype with customer shopping and store-admin experiences.

## Run locally

1. Install Node.js 18+.
2. Extract this ZIP.
3. Open the project folder in VS Code / terminal.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite (usually http://localhost:5173).

For a production build:

```bash
npm run build
npm run preview
```

## Demo features

- Switch between Customer App and Admin Panel using the switch in the header / mobile strip.
- Customer: home, categories, search, product details, add/remove basket items, checkout, COD, simulated online payment, order confirmation, order history and profile.
- Admin: dashboard, sales chart, orders, status updates, product add/edit/delete, inventory stock adjustment and more tools.
- Product, cart and order changes persist in browser `localStorage`.
- Responsive layout with a mobile bottom navigation designed for client demos.

## Demo limitations

This is a frontend-only prototype using seeded demo data. Razorpay checkout is simulated and does not collect money. OTP login, real-time push notifications, actual inventory/order synchronization, delivery tracking, backend APIs, database, admin authorization and production payment verification are not implemented. Product images load from Unsplash and therefore require an internet connection.

## Suggested next production steps

Build a backend (e.g. NestJS / Spring Boot), PostgreSQL database, secure admin/customer authentication, Razorpay Orders + signature verification/webhooks, inventory reservation, notification service and deployment pipeline before taking live orders.

# CodeNest, premium 3D digital marketplace

A modular Vanilla HTML/CSS/JavaScript marketplace foundation using Firebase Authentication and Cloud Firestore modules with a lightweight Three.js homepage scene. The homepage hero follows the supplied flowchart with color-coded routes, a denser parallax laptop scene and connected flow map. No React, Vue, Angular, Bootstrap or Tailwind.

## Run locally

Use a static server from the project root. Opening files directly with `file://` will block ES modules and Firebase imports.

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Connect Firebase

1. Create a Firebase project.
2. Enable Email/Password Authentication, optionally Google Authentication.
3. Create Firestore. Storage is intentionally not required for this build.
4. Copy the web config into `firebase-config.js`.
5. Deploy `firestore.rules` and `storage.rules`.
6. Grant admin users the custom claim `{ "admin": true }` with the Firebase Admin SDK. Never grant admin from the browser.

The demo works without Firebase using localStorage for catalog fallback, cart, wishlist, pending orders, contact and support data. Demo orders are always `pending`; no client code can mark them `paid`.

## Payment architecture

`checkout.js` exposes a `paymentService` abstraction. Real Stripe, PayPal, Razorpay, JazzCash or Easypaisa integrations must use a trusted server or Cloud Function to create and verify payments. Keep gateway secrets out of the frontend. Only the verified backend should update an order from `pending` to `paid`.

## Build phases included

Foundation and design system, CSS 3D homepage fallback plus Three.js scene, Firebase initialization, auth, marketplace catalog/search/filtering, product details, cart, wishlist, checkout/order creation, dashboard, orders, downloads gate, services, portfolio, blog, contact, support and claim-protected admin UI.

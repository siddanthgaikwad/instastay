# 🏨 InstaStay — Hotel Booking Platform

InstaStay is a full-stack MERN hotel booking platform built by **Gaikwad Siddanth**. It includes hotel discovery by destination/category, hotel detail pages, search, JWT authentication, wishlist/cart, booking/order flows, admin hotel/category management, Cloudinary image uploads, and a clearly labelled demo checkout (Stripe code is present but not configured on the live demo — see below).

## 🌐 Live Demo

- **Frontend:** https://stayinsta.vercel.app
- **Backend API:** https://instastay-backend.vercel.app
- **Example hotel:** https://stayinsta.vercel.app/product/deccan-pearl-suites
- **Example category:** https://stayinsta.vercel.app/category/goa

The live demo is seeded with 12 categories and 24 demo hotels across Hyderabad, Goa, Bengaluru, Mumbai, Delhi and Jaipur so recruiters can immediately browse categories, open hotel details and test search/auth flows. Seeded hotels are sample data, not real properties.

**Payments note (honest status):** Stripe is **not configured on the live demo** (no Stripe keys are set), so checkout is a labelled demo booking — it creates a booking/order and charges no card. The Stripe PaymentIntent code path only activates if you configure your own Stripe test keys.

## ✨ Features

- Browse popular hotels and destination categories
- Hotel detail pages with 3 images, location, price, guests, nearby areas and facilities
- Search hotels by city, location, category, title or description keywords
- User signup/login with JWT authentication
- Wishlist/cart flow
- Booking and order history flow
- Admin routes for creating categories and hotel posts
- Cloudinary image upload support for hotel images
- Labelled demo checkout when Stripe is not configured (the live demo); Stripe PaymentIntent code for test-mode card payments if you configure your own Stripe test keys
- Responsive React UI with Bootstrap/CoreUI components
- SPA routing on Vercel so direct hotel/category links refresh correctly

## 🛠️ Tech Stack

- **Frontend:** React, Vite, React Router, Axios, Bootstrap, CoreUI, React Toastify
- **Backend:** Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs
- **Media:** Cloudinary
- **Payments:** Demo checkout on the live demo; Stripe code present, not configured live
- **Deployment:** Vercel frontend + Vercel backend, MongoDB Atlas database

## 📁 Project Structure

```text
instastay/
├── backend/
│   ├── index.js
│   ├── package.json
│   └── src/
│       ├── config/        # MongoDB + Cloudinary config
│       ├── controller/    # User, Post, Category, Booking, Order, Bug controllers
│       ├── middlewares/   # JWT auth + admin middleware
│       ├── models/        # User, Post, Category, Booking, Order models
│       └── routes/        # API routes
└── frontend/
    ├── package.json
    ├── vercel.json        # SPA rewrite for React Router
    └── src/
        ├── components/    # Navbar, hotel cards, categories, search, footer
        ├── context/       # Auth, cart, search, booking context
        └── pages/         # Home, login, signup, hotel details, cart, payment, admin
```

## 🚀 Run Locally

Requires Node.js 20+ (the frontend uses Vite 7 and the backend Express 5).

### 1. Clone

```bash
git clone https://github.com/siddanthgaikwad/instastay.git
cd instastay
```

### 2. Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend `.env`:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>?retryWrites=true&w=majority
JWT_SECRET=replace-with-a-long-random-secret
STRIPE_SECRET_KEY=sk_test_replace_me
CLOUDINARY_CLOUD_NAME=replace-me
CLOUDINARY_API_KEY=replace-me
CLOUDINARY_API_SECRET=replace-me
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 3. Frontend

```bash
cd ../frontend
npm install
cp .env.example .env
npm run dev
```

Frontend `.env`:

```env
VITE_BASE_URL=http://localhost:3000
VITE_BASE_STRIPE_KEY=pk_test_replace_me
```

> `VITE_BASE_URL` should be the backend origin only, without `/api` at the end.

## 🔌 Main API Endpoints

- `GET /health` — health check
- `GET /api/payment/config` — reports whether Stripe is configured (`stripeConfigured`)

### Auth

- `POST /auth/api/register`
- `POST /auth/api/login`
- `GET /auth/api/user-auth`
- `GET /auth/api/admin-auth`

### Hotels / Posts

- `GET /api/post/get-all-posts`
- `GET /api/post/get-post/:slug`
- `GET /api/post/related-post/:pid/:cid`
- `GET /api/post/search/:keyword`
- `POST /api/post/create-post` — multipart form with exactly 3 `images`
- `PUT /api/post/update-post/:id`
- `DELETE /api/post/delete-post/:id`

### Categories

- `GET /api/category/get-category`
- `GET /api/category/single-category/:slug`
- `POST /api/category/create-category`
- `PUT /api/category/update-category/:id`
- `DELETE /api/category/delete-category/:id`

### Booking / Orders

- `POST /api/payment/create-payment-intent`
- `POST /api/payment/create-booking`
- `PATCH /api/payment/update-availability`
- `GET /api/payment/get-all-bookings`
- `POST /api/order/create-order`
- `GET /api/order/get-all-orders?user_id=<id>`
- `GET /api/order/current-orders`

## ☁️ Deployment Notes

- Frontend root directory on Vercel: `frontend`
- Backend root directory on Vercel: `backend`
- Frontend env: `VITE_BASE_URL`, `VITE_BASE_STRIPE_KEY`
- Backend env: `MONGODB_URI`, `JWT_SECRET`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `NODE_ENV`, `FRONTEND_URL` (CORS allowlist). `STRIPE_SECRET_KEY`/`VITE_BASE_STRIPE_KEY` are optional and are not set on the live demo, which therefore uses demo checkout.
- Never commit real `.env` files or secret keys. Use `.env.example` files as templates.

## 👤 Author

**Gaikwad Siddanth**  
GitHub: https://github.com/siddanthgaikwad  
LinkedIn: https://www.linkedin.com/in/siddanthgaikwad  
Portfolio: https://siddanthgaikwad.github.io/Personal_portfolio_website/

## Architecture
React/Vite SPA (`frontend/`) → Axios → Express API (`backend/index.js`, routes/controllers/models under `backend/src/`) → MongoDB Atlas (Mongoose). Hotel images upload to Cloudinary. JWT auth guards user/admin routes. Frontend and backend deploy as separate Vercel projects.

## Testing
No automated test suite yet (`npm test` in `backend/` is the default placeholder). Verify manually: `GET /health`, `GET /api/payment/config`, browse/search hotels, signup/login, and a demo booking. Frontend: `cd frontend && npm run build && npm run lint`.

## Docker
No Dockerfile/compose file in this repo; run the two Node services locally as above, or deploy to Vercel (see Deployment Notes).

## Limitations
- Seeded hotels/categories are sample data, not real properties or live availability/pricing.
- Stripe is not configured on the live demo: checkout is a labelled demo booking and no card is charged. Configure your own Stripe **test** keys locally to exercise the PaymentIntent path.
- Demo data can be reset; do not enter real personal/payment details.

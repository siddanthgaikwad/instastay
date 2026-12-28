# 🏨 InstaStay — Hotel Booking Platform

InstaStay is a full-stack MERN hotel booking platform built by **Gaikwad Siddanth**. It includes hotel discovery by destination/category, hotel detail pages, search, JWT authentication, wishlist/cart, booking/order flows, admin hotel/category management, Cloudinary image uploads, and Stripe-ready card payments.

## 🌐 Live Demo

- **Frontend:** https://instastay-siddanth.vercel.app
- **Backend API:** https://instastay-backend.vercel.app
- **Example hotel:** https://instastay-siddanth.vercel.app/product/deccan-pearl-suites
- **Example category:** https://instastay-siddanth.vercel.app/category/goa

The live demo is seeded with 12 demo hotels across Hyderabad, Goa, Bengaluru, Mumbai, Delhi and Jaipur so recruiters can immediately browse categories, open hotel details and test search/auth flows.

## ✨ Features

- Browse popular hotels and destination categories
- Hotel detail pages with 3 images, location, price, guests, nearby areas and facilities
- Search hotels by city, location, category, title or description keywords
- User signup/login with JWT authentication
- Wishlist/cart flow
- Booking and order history flow
- Admin routes for creating categories and hotel posts
- Cloudinary image upload support for hotel images
- Stripe PaymentIntent integration code for card payments in test mode when Stripe test keys are configured
- Responsive React UI with Bootstrap/CoreUI components
- SPA routing on Vercel so direct hotel/category links refresh correctly

## 🛠️ Tech Stack

- **Frontend:** React, Vite, React Router, Axios, Bootstrap, CoreUI, React Toastify
- **Backend:** Node.js, Express, MongoDB Atlas, Mongoose, JWT, bcryptjs
- **Media:** Cloudinary
- **Payments:** Stripe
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
- Backend env: `MONGODB_URI`, `JWT_SECRET`, `STRIPE_SECRET_KEY`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `NODE_ENV`
- Never commit real `.env` files or secret keys. Use `.env.example` files as templates.

## 👤 Author

**Gaikwad Siddanth**  
GitHub: https://github.com/siddanthgaikwad  
LinkedIn: https://www.linkedin.com/in/siddanthgaikwad  
Portfolio: https://siddanthgaikwad.github.io/Personal_portfolio_website/

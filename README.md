# NOVA STORE — E-Commerce Web Application

NOVA STORE is a responsive full-stack electronics e-commerce web application built with React, Bootstrap 5, Node.js, Express.js, MySQL, and JWT authentication.

## Features
- **Storefront & Product Discovery:** Responsive Home page with category shortcuts and featured products, plus a dynamic Product Listing page with keyword search, category/brand/price/rating filters, sorting, and pagination (36 products across 6 categories).
- **Product Details:** Interactive variant selection (color swatches, storage options, quantity stepper) along with description, specifications, and review tabs.
- **Authentication & Security:** User registration and login backed by `bcryptjs` password hashing and 24-hour JWT tokens, with protected cart and order routes.
- **Shopping Cart & Checkout:** Persistent MySQL-backed cart (`add`, `update`, `remove`), promo coupon support (`NOVA5000`), transactional order placement, itemized confirmation receipts, and order history (`/orders`).

## Tech Stack
- **Frontend:** React 18, React Router, Vite, Bootstrap 5, CSS3, Fetch API
- **Backend:** Node.js, Express.js, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`
- **Database:** MySQL (`mysql2/promise`)

## Project Structure
```text
Nova-store/
├── backend/
│   ├── middleware/auth.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── cart.js
│   │   └── products.js
│   ├── .env.example
│   ├── db.js
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── api.js
│       ├── App.jsx
│       └── styles.css
├── database.sql
└── README.md
```

## Setup Instructions

### 1. Database Setup (MySQL)
Import `database.sql` into your MySQL server:
```bash
mysql -u root -p < database.sql
```

### 2. Backend Setup (`backend/`)
```bash
cd backend
npm install
cp .env.example .env
```
Update `backend/.env` with your MySQL credentials and `JWT_SECRET`, then start the server:
```bash
npm start
```
The API runs on `http://localhost:5000`.

### 3. Frontend Setup (`frontend/`)
```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173` (proxying `/api` requests to `http://localhost:5000`).

## API Endpoints
- `GET /api/health` — API health check
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Authenticate user and return JWT
- `GET /api/products` — Search, filter (`category`, `brand`, `minPrice`, `maxPrice`, `rating`), sort (`popularity`, `price_asc`, `price_desc`, `rating`), and paginate (`page`, `limit`)
- `GET /api/products/:id` — Get single product details
- `GET /api/cart` — Get logged-in user's cart *(JWT required)*
- `POST /api/cart` — Add item to cart *(JWT required)*
- `PUT /api/cart/:id` — Update cart item quantity *(JWT required)*
- `DELETE /api/cart/:id` — Remove item from cart *(JWT required)*
- `POST /api/cart/checkout` — Place order inside a MySQL transaction and clear cart *(JWT required)*
- `GET /api/cart/orders` — Get logged-in user's order history *(JWT required)*

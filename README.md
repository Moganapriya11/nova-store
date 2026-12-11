# NOVA STORE — E-Commerce Website

A full-stack responsive e-commerce application built with **React, Bootstrap 5, Fetch API, Node.js, Express.js, MySQL, and JWT Authentication**.

## Expected Deliverables Covered
1. **Responsive customer-facing e-commerce website** (Home, Product Listing, Product Detail, Cart & Checkout, My Orders, Login/Register).
2. **Dynamic product listing** with search, category/brand/price/rating filtering, sorting, and pagination (36 seeded products — 6 per category).
3. **REST API & MySQL integration** (`backend/` + `database.sql`).
4. **Login & JWT authentication** (`POST /api/auth/register`, `POST /api/auth/login`, `authMiddleware`).
5. **Shopping cart & checkout functionality** (add, update quantity, remove, coupon `NOVA5000`, itemized order confirmation, and order history).
6. **Complete source code, SQL file, and README**.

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
# Edit .env with your MySQL password and JWT_SECRET
npm start
```
The API runs on `http://localhost:5000`.

### 3. Frontend Setup (`frontend/`)
```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173` (proxying `/api` to `http://localhost:5000`).

## API Endpoints
- `POST /api/auth/register` — Register a new user
- `POST /api/auth/login` — Login and receive JWT
- `GET /api/products` — Search, filter (`category`, `brand`, `minPrice`, `maxPrice`, `rating`), sort (`popularity`, `price_asc`, `price_desc`, `rating`)
- `GET /api/products/:id` — Get single product details
- `GET /api/cart` — Get logged-in user's cart *(JWT required)*
- `POST /api/cart` — Add item to cart *(JWT required)*
- `PUT /api/cart/:id` — Update item quantity *(JWT required)*
- `DELETE /api/cart/:id` — Remove item from cart *(JWT required)*
- `POST /api/cart/checkout` — Place order & clear cart *(JWT required)*
- `GET /api/cart/orders` — Get logged-in user's order history & purchased items *(JWT required)*

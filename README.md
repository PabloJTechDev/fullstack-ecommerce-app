# Fullstack E-Commerce App

A complete e-commerce application built with NestJS (backend) and Next.js (frontend), featuring product catalog, shopping cart, order management, and JWT authentication.

## 🏗️ Architecture

```
┌─────────────────────┐     ┌─────────────────────┐
│     Frontend         │────▶│      Backend         │
│   Next.js + Tailwind │     │   NestJS + MongoDB   │
│   Port 3000          │     │   Port 4000          │
└─────────────────────┘     └──────────┬────────────┘
                                       │
                            ┌──────────▼────────────┐
                            │       MongoDB          │
                            │       Port 27017       │
                            └───────────────────────┘
```

## ✨ Features

- 🛍️ **Product Catalog** — Browse products by category, search, product detail
- 🛒 **Shopping Cart** — Add/remove items, update quantities, persistent cart
- 📦 **Orders** — Create orders from cart, order history, status tracking
- 🔐 **Authentication** — Register, login, JWT-based auth
- 📱 **Responsive** — Mobile-first design with Tailwind CSS
- 🌱 **Seed Data** — 10 sample products pre-loaded on startup
- 🐳 **Docker** — Full stack runs with a single command

## 🚀 Quick Start

### Option 1: Docker (recommended)

```bash
docker-compose up
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- MongoDB: localhost:27017

### Option 2: Manual

**Prerequisites:** Node.js 18+, MongoDB running locally

```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run start:dev

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

## 📡 API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | ❌ | Register new user |
| POST | `/auth/login` | ❌ | Login, returns JWT |

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/products` | ❌ | List all products |
| GET | `/products/:id` | ❌ | Product detail |
| POST | `/products` | ✅ | Create product |
| PATCH | `/products/:id` | ✅ | Update product |
| DELETE | `/products/:id` | ✅ | Delete product |

### Cart
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/cart` | ✅ | Get user's cart |
| POST | `/cart/add` | ✅ | Add item to cart |
| PATCH | `/cart/update` | ✅ | Update item quantity |
| DELETE | `/cart/remove/:productId` | ✅ | Remove item |
| DELETE | `/cart/clear` | ✅ | Clear cart |

### Orders
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/orders` | ✅ | Create order from cart |
| GET | `/orders` | ✅ | User's order history |
| GET | `/orders/:id` | ✅ | Order detail |

## 📂 Project Structure

```
fullstack-ecommerce-app/
├── backend/                    # NestJS API
│   └── src/
│       ├── modules/
│       │   ├── auth/           # JWT authentication
│       │   ├── products/       # Product CRUD + seed
│       │   ├── cart/           # Shopping cart
│       │   └── orders/         # Order management
│       └── config/             # Database config
├── frontend/                   # Next.js App
│   └── src/
│       ├── app/                # Pages (home, products, cart, orders, auth)
│       ├── components/         # Navbar, ProductCard, CartItem, Footer
│       ├── context/            # AuthContext, CartContext
│       └── lib/                # API client, utils
├── docker-compose.yml
└── README.md
```

## 🛠️ Tech Stack

**Backend:**
- NestJS + TypeScript
- MongoDB + Mongoose
- JWT Authentication
- class-validator
- bcryptjs

**Frontend:**
- Next.js 16 + TypeScript
- Tailwind CSS
- Axios
- Lucide React (icons)
- React Context API

**Infrastructure:**
- Docker + Docker Compose
- Multi-stage Dockerfile builds

## 🌱 Seed Data

On first startup, the backend automatically seeds 10 products:

| Product | Category | Price (CLP) |
|---------|----------|-------------|
| Laptop Pro | Electronics | $899.990 |
| Wireless Headphones | Electronics | $149.990 |
| Smart Watch | Electronics | $299.990 |
| Classic T-Shirt | Clothing | $29.990 |
| Running Shoes | Clothing | $119.990 |
| Coffee Maker | Home | $79.990 |
| Desk Lamp | Home | $49.990 |
| TypeScript Handbook | Books | $39.990 |
| Clean Code | Books | $34.990 |
| Mechanical Keyboard | Tech | $129.990 |

## 📄 License

MIT

## 👤 Author

**Pablo Valverde** — [pablov.dev](https://pablov.dev)

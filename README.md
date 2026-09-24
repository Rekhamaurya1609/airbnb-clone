# Airbnb Property Listing Clone — Monorepo

An original, high-fidelity Airbnb-style property listing clone based on the visual and behavioral reference analysis of **"Romantic Jacuzzi 1BHK Candolim | Mirashya UG10"** in Candolim, Goa, India.

---

## Architecture Overview

```
airbnb-clone/
├── frontend/                     # Next.js 15+ App Router, React 19, TypeScript, Tailwind CSS
│   ├── src/
│   │   ├── app/                  # App Router pages, layout, loading & error boundaries
│   │   ├── components/           # Modular component structure
│   │   │   ├── common/           # LoadingSpinner, Skeleton, ErrorMessage, Icons
│   │   │   ├── layout/           # Navbar, StickySubNav, Footer, MobileReservationBar
│   │   │   ├── listing/          # Header, PhotoGrid, Amenities, Calendar, Reviews, Map
│   │   │   ├── booking/          # StickyBookingCard, GuestPicker, PriceBreakdown
│   │   │   └── modals/           # GalleryModal, AmenitiesModal, ReviewsModal, ShareModal
│   │   ├── lib/                  # Reusable ApiClient with timeout and error handling
│   │   └── types/                # TypeScript data interfaces matching reference schema
│   ├── .env.local.example        # Environment variable template
│   └── package.json
│
├── backend/                      # Node.js + Express.js REST API
│   ├── src/
│   │   ├── controllers/          # Request handlers
│   │   ├── services/             # Business logic & pricing calculation engine
│   │   ├── routes/               # /api/health, /api/listings
│   │   ├── data/                 # Canonical reference listing dataset (19 reviews, 50 amenities)
│   │   ├── middleware/           # Centralized error handler
│   │   └── server.js             # Express app entrypoint with CORS & logging
│   ├── .env.example              # Backend environment template
│   └── package.json
│
├── docs/
│   └── REFERENCE_ANALYSIS.md     # Reverse-engineered visual & behavioral blueprint (870+ lines)
│
└── reference/                    # Visual reference assets and screenshots
```

---

## Quick Start & Setup

### Prerequisites
- Node.js `v18+` (Tested on `v23.7.0`)
- npm `v9+`

### 1. Installation

Install dependencies for both frontend and backend:
```bash
# In the root directory:
npm run install:all

# Or individually:
cd backend && npm install
cd ../frontend && npm install
```

### 2. Environment Variables

Both services include example configuration files:

**Backend (`backend/.env`):**
```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Frontend (`frontend/.env.local`):**
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Running Development Servers

Start backend and frontend in separate terminals:

**Terminal 1 — Backend:**
```bash
npm run dev:backend
# Or: cd backend && npm run dev
# Running at http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
npm run dev:frontend
# Or: cd frontend && npm run dev
# Running at http://localhost:3000
```

---

## REST API Endpoints

| Method | Endpoint | Query Parameters | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/property` | — | Complete property details (title, location, capacity, rating, pricing, images, rules) |
| `GET` | `/api/amenities` | `category` (optional) | All 50 categorized amenities + top 10 display features |
| `GET` | `/api/reviews` | `tag`, `limit` (optional) | 19 reviews, 4.95 score, star distribution, and filter tags |
| `GET` | `/api/host` | — | Host profile (Mirashya Homes, 2 yrs, 1,463 reviews, 8 co-hosts) |
| `GET` | `/api/nearby-stays` | — | 3 recommended nearby stays in Candolim with rates and ratings |
| `GET` | `/api/listings/calculate-price` | `nights`, `guests`, `discountClaimed` | Dynamic live pricing calculation |
| `GET` | `/api/health` | — | Service health status, timestamp, and uptime |

---

## Reference Analysis & Documentation

For complete visual breakdown, layout grid specifications, micro-animations, keyboard accessibility, and component hierarchy, consult:
- [`docs/REFERENCE_ANALYSIS.md`](docs/REFERENCE_ANALYSIS.md)

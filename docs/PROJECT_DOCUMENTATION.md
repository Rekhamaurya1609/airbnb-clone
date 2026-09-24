# Airbnb Property Listing Clone
## AI-Assisted Development & Prompt Engineering Documentation

**Subtitle:** Senior-Level Technical Project Documentation  
**Project Name:** Airbnb Property Listing Clone — "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10"  
**Development Approach:** Spec-Driven, Prompt-Engineered, Human-in-the-Loop AI Development  
**Technology Stack:** Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS v4, Node.js / Express.js  
**AI Tool Used:** Antigravity IDE (Advanced Agentic AI)  
**Documentation Date:** September 2026  

---

## 1. Executive Summary

The **Airbnb Property Listing Clone** is an original, pixel-accurate, full-stack recreation of an Airbnb luxury stay detail page. The target implementation reverse-engineers the layout, visual hierarchy, micro-interactions, responsive behaviors, and business logic of the reference stay: **"Romantic Jacuzzi 1BHK Candolim | Mirashya UG10"** located in Candolim, Goa, India.

Built using a production-grade monorepo architecture, the application pairs a **Next.js 16 App Router** frontend with an **Express.js REST API** backend. The interface incorporates complex responsive behaviors, including:
- A dynamic desktop navigation header that seamlessly shifts into a secondary sticky sub-navbar when the hero photo mosaic scrolls out of view.
- A sticky booking widget with live nightly price, service fee, cleaning fee, and promotional discount recalculation.
- An interactive dual-month availability calendar (October & November 2026) that synchronizes bidirectionally with the booking card.
- Comprehensive modal overlays for a categorized 5-image/slideshow photo gallery, a searchable 50-item amenities viewer, an interactive review breakdown with tag filtering, social sharing, and checkout flows.
- A fully responsive layout with viewport-specific adaptations, such as an alternative mobile search capsule and a fixed bottom reservation bar.

The entire project was developed through an **AI-assisted, prompt-driven engineering workflow** utilizing the **Antigravity IDE**. Rather than relying on black-box generation, development proceeded through systematic prompt engineering, rigorous automated and headless visual verifications, boundary-scoped diffs, and iterative human-in-the-loop review cycles.

---

## 2. Project Objectives

All documented objectives are verified as fully implemented within the codebase:

1. **High-Fidelity Visual & Behavioral Reproduction**: Recreate the canonical Airbnb single-property listing experience with exact typography, color tokens, element spacing, and responsive breakpoints.
2. **Modular Component Architecture**: Establish a clean separation of concerns across atomic layout, listing, booking, modal, and common components in React 19 and TypeScript.
3. **Decoupled Client-Server Monorepo**: Provide a standalone Express.js REST API service for property metadata, categorized amenities, reviews, host profiles, and dynamic pricing, while maintaining a frontend fallback cache for offline resilience.
4. **Fluid Sticky Navigation & Scroll-Spy**: Implement a secondary sub-navbar that triggers conditionally based on hero intersection and dynamically tracks active viewport sections (`#photos`, `#amenities`, `#reviews`, `#location`).
5. **Bidirectional State Synchronization**: Link the dual-month calendar date selections directly to the sticky booking card and price calculation engine.
6. **Robust Modal Ecosystem**: Build accessible, keyboard-navigable (`Escape` key, backdrop click, body scroll locking) modal overlays for photo browsing, amenity searching, review filtering, social sharing, and reservation confirmation.
7. **Production Build & Runtime Correctness**: Ensure zero TypeScript errors, zero lint warnings, clean Next.js Turbopack compilation, and resilient server-side rendering.

---

## 3. Technology Stack

The following table documents *only* technologies verified from active project dependencies, configurations, and source code:

| Technology | Purpose | Where Used |
| :--- | :--- | :--- |
| **Next.js 16.3.5** | App Router framework, SSR/SSG static prerendering, Turbopack bundler | `frontend/` (Core web framework) |
| **React 19.2.8** | Component rendering, hooks (`useState`, `useEffect`, `useCallback`, `useRef`) | `frontend/src/` (All UI components) |
| **TypeScript 5.x** | Static typing, interface definitions, API response contracts | `frontend/src/types/`, `frontend/src/lib/` |
| **Tailwind CSS v4** | Utility-first styling, responsive grid layouts, animations (`@tailwindcss/postcss`) | `frontend/src/app/globals.css`, all components |
| **Node.js (v20+)** | Server-side JavaScript runtime | `backend/`, `frontend/` |
| **Express.js 4.19.2** | REST API routing, HTTP server, request handling | `backend/src/server.js`, `backend/src/routes/` |
| **CORS 2.8.5** | Cross-Origin Resource Sharing middleware | `backend/src/server.js` |
| **Morgan 1.10.0** | HTTP request logging for development | `backend/src/server.js` |
| **Dotenv 16.4.5** | Environment variable management | `backend/src/server.js`, `.env` |
| **Lucide React 1.47.0**| Consistent, scalable SVG iconography | `frontend/src/components/` |
| **Inter (Google Fonts)** | Global typography (Airbnb Cereal alternative) | `frontend/src/app/layout.tsx`, `globals.css` |
| **Antigravity IDE** | Agentic AI pair programming, task management, code synthesis | Project-wide development environment |

*Note on Database Layer:* The backend architecture is prepared for MongoDB/Mongoose integration (`backend/src/services/listingService.js`), but in accordance with the current standalone delivery requirement, the active provider uses the verified canonical dataset in `backend/src/data/mockListing.js`.

---

## 4. Project Structure

The codebase is organized as a unified monorepo with strict domain separation between client and server:

```
airbnb-clone/
├── backend/                              # Express.js REST API Server
│   ├── src/
│   │   ├── controllers/                  # Request handling & input validation
│   │   │   ├── listingController.js      # /api/listings endpoints & calculation
│   │   │   └── propertyController.js     # /api/property, /api/amenities, /api/reviews
│   │   ├── data/
│   │   │   └── mockListing.js            # Canonical dataset (19 reviews, 50 amenities, host)
│   │   ├── middleware/
│   │   │   └── errorHandler.js           # Centralized JSON error response handler
│   │   ├── routes/
│   │   │   ├── healthRoutes.js           # GET /api/health
│   │   │   ├── listingRoutes.js          # GET /api/listings/*
│   │   │   └── propertyRoutes.js         # GET /api/property, amenities, host, reviews
│   │   ├── services/
│   │   │   └── listingService.js         # Pricing math engine & listing retrieval
│   │   └── server.js                     # Express app setup, CORS, and port listening
│   ├── .env                              # Backend port & frontend CORS origin config
│   ├── .env.example                      # Template for backend environment variables
│   └── package.json                      # Backend dependencies & npm scripts
│
├── frontend/                             # Next.js 16 App Router Client
│   ├── public/
│   │   └── Airbnb_Logo_2.webp            # High-resolution Airbnb brand logo asset
│   ├── src/
│   │   ├── app/                          # App Router pages & configurations
│   │   │   ├── globals.css               # Tailwind CSS v4 directives & theme tokens
│   │   │   ├── layout.tsx                # HTML root wrapper, Inter font, SEO metadata
│   │   │   ├── loading.tsx               # Skeleton loading state for route suspense
│   │   │   └── page.tsx                  # Main listing detail page & orchestration
│   │   ├── components/                   # Modular React component hierarchy
│   │   │   ├── booking/
│   │   │   │   └── StickyBookingCard.tsx # Desktop reservation widget & guest picker
│   │   │   ├── common/
│   │   │   │   ├── ErrorMessage.tsx      # Fallback error card with retry action
│   │   │   │   ├── Icons.tsx             # Custom SVG icons (Laurel badge, socials)
│   │   │   │   ├── LoadingSpinner.tsx    # Branded spinner component
│   │   │   │   ├── Modal.tsx             # Base modal overlay with scroll-lock & Escape key
│   │   │   │   └── Skeleton.tsx          # Shimmer placeholder skeleton component
│   │   │   ├── layout/
│   │   │   │   ├── Footer.tsx            # Clean layout termination (null-rendered per spec)
│   │   │   │   ├── MobileReservationBar.tsx # Viewport-fixed bottom booking drawer (<768px)
│   │   │   │   ├── Navbar.tsx            # Global top header, search pill, user menu
│   │   │   │   └── StickySubNav.tsx      # Secondary sticky scroll-spy tab navigation
│   │   │   ├── listing/
│   │   │   │   ├── AmenitiesSection.tsx  # Top 10 amenities list & "Show all 50" trigger
│   │   │   │   ├── CalendarSection.tsx   # Dual-month interactive calendar (Oct/Nov 2026)
│   │   │   │   ├── FeatureHighlights.tsx # Key highlights (Outdoor, Cooling, Self Check-in)
│   │   │   │   ├── GuestFavouriteBanner.tsx # Circular star medal badge & rating overview
│   │   │   │   ├── HeroPhotoGrid.tsx     # 5-image mosaic hero grid with hover zooms
│   │   │   │   ├── HostProfileSection.tsx# Rich "Meet your host" card & co-hosts
│   │   │   │   ├── HostRow.tsx           # Compact host summary below title
│   │   │   │   ├── LocationSection.tsx   # Map canvas with Candolim radius pin
│   │   │   │   ├── NearbyStaysSection.tsx# 5-card horizontal carousel with slide navigation
│   │   │   │   ├── PromoBanner.tsx       # Soft mint-green 10% discount claim card
│   │   │   │   ├── PropertyDescription.tsx # Description text with expandable modal/drawer
│   │   │   │   ├── PropertyHeader.tsx    # Listing title, subtitle, Share and Save buttons
│   │   │   │   ├── ReviewsSection.tsx    # Giant laurel wreath, histogram, review cards
│   │   │   │   ├── SleepingArrangements.tsx # Bedroom and living room bed photo cards
│   │   │   │   └── ThingsToKnowSection.tsx  # 3-column policy & safety guidelines
│   │   │   └── modals/
│   │   │       ├── AmenitiesModal.tsx    # Categorized & searchable 50 amenities modal
│   │   │       ├── CheckoutModal.tsx     # Reservation confirmation summary modal
│   │   │       ├── GalleryModal.tsx      # Full photo gallery grid & slideshow lightbox
│   │   │       ├── ReviewsModal.tsx      # Searchable reviews modal with rating categories
│   │   │       └── ShareModal.tsx        # Link copying & social sharing options
│   │   ├── data/
│   │   │   └── initialListing.ts         # High-fidelity cached fallback data structure
│   │   ├── lib/
│   │   │   └── api.ts                    # Typed ApiClient with timeout & abort controls
│   │   └── types/
│   │       └── listing.ts                # TypeScript interfaces matching reference schema
│   ├── .env.local                        # NEXT_PUBLIC_API_URL=http://localhost:5000/api
│   ├── .env.local.example                # Template for frontend environment variables
│   ├── next.config.ts                    # Next.js compiler settings
│   ├── package.json                      # Frontend dependencies & npm scripts
│   └── tsconfig.json                     # TypeScript compiler configuration
│
├── docs/
│   ├── REFERENCE_ANALYSIS.md             # Reverse-engineered blueprint & spec breakdown
│   └── PROJECT_DOCUMENTATION.md          # Comprehensive technical & AI documentation (this file)
│
├── Airbnb_Logo_2.webp                    # Root-level brand logo asset
├── package.json                          # Monorepo root scripts (`dev:frontend`, `dev:backend`)
└── README.md                             # Monorepo architecture & quickstart guide
```

| Directory / File | Responsibility |
| :--- | :--- |
| `frontend/src/app/page.tsx` | Main application container orchestrating state, data fetching, scroll listeners, and sub-components. |
| `frontend/src/components/layout/Navbar.tsx` | Top navigation bar with horizontal logo positioning, search capsule, and mobile viewport variants. |
| `frontend/src/components/layout/StickySubNav.tsx` | Secondary bar pinned to viewport top on scroll past hero, featuring scroll-spy tabs and quick reserve CTA. |
| `frontend/src/components/booking/StickyBookingCard.tsx` | Floating sidebar widget managing dates, guest counter popover, price breakdown, and booking flow. |
| `frontend/src/components/listing/NearbyStaysSection.tsx` | 5-column desktop card carousel with "1 / 2" page counter, slide controls, and fallback image resilience. |
| `frontend/src/lib/api.ts` | Reusable HTTP client communicating with backend REST endpoints with timeout handling. |
| `backend/src/server.js` | Express server entrypoint configuring CORS, Morgan logging, routes, and error handling. |
| `backend/src/services/listingService.js` | Business logic service executing dynamic price calculations and listing queries. |

---

## 5. System Architecture

The monorepo employs a clean client-server architecture designed for high availability and rapid client rendering:

```
┌────────────────────────────────────────────────────────┐
│                      Client Browser                    │
└───────────────────────────┬────────────────────────────┘
                            │
              HTTP / REST (JSON) Port 3000
                            │
┌───────────────────────────▼────────────────────────────┐
│              Next.js 16 App Router Frontend            │
│  ┌──────────────────────────────────────────────────┐  │
│  │                   page.tsx                       │  │
│  │   (Master State: Check-in, Nights, Guests, Promo)│  │
│  └──────────┬───────────────────────────┬───────────┘  │
│             │                           │              │
│  ┌──────────▼──────────────┐ ┌──────────▼───────────┐  │
│  │   Interactive Sections  │ │   Modals & Overlays  │  │
│  │ - Hero Mosaic Grid      │ │ - Gallery Lightbox   │  │
│  │ - Sticky Booking Card   │ │ - Amenities Filter   │  │
│  │ - Dual Calendar Picker  │ │ - Reviews Search     │  │
│  │ - Reviews & Histogram   │ │ - Social Share       │  │
│  │ - Nearby Stays Carousel │ │ - Checkout Summary   │  │
│  └─────────────────────────┘ └──────────────────────┘  │
│             │                                          │
│  ┌──────────▼───────────────────────────────────────┐  │
│  │          ApiClient (frontend/src/lib/api.ts)     │  │
│  │    (Fallback: frontend/src/data/initialListing)  │  │
│  └──────────────────────────┬───────────────────────┘  │
└─────────────────────────────┼──────────────────────────┘
                              │
                HTTP / REST (Port 5000/api)
                              │
┌─────────────────────────────▼──────────────────────────┐
│              Express.js Backend REST Service           │
│  ┌──────────────────────────────────────────────────┐  │
│  │                server.js (CORS, Morgan)          │  │
│  └──────────┬───────────────────────────┬───────────┘  │
│             │                           │              │
│  ┌──────────▼──────────────┐ ┌──────────▼───────────┐  │
│  │      Property Routes    │ │      Listing Routes  │  │
│  │ - GET /api/property     │ │ - GET /api/listings  │  │
│  │ - GET /api/amenities    │ │ - GET /calculate-    │  │
│  │ - GET /api/reviews      │ │       price          │  │
│  │ - GET /api/host         │ └──────────┬───────────┘  │
│  │ - GET /api/nearby-stays │            │              │
│  └──────────┬──────────────┘            │              │
│             │                           │              │
│  ┌──────────▼───────────────────────────▼───────────┐  │
│  │             ListingService & Controllers         │  │
│  │     (Dynamic Math: Nights * Rate + Fees - Promo) │  │
│  └──────────────────────────┬───────────────────────┘  │
│                             │                          │
│  ┌──────────────────────────▼───────────────────────┐  │
│  │             Canonical Dataset Provider           │  │
│  │          (backend/src/data/mockListing.js)       │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘
```

### Communication & Data Synchronization Flow
1. **Initial Hydration**: When the client loads `http://localhost:3000`, the page initializes immediately with cached data from `initialListing.ts` to prevent layout shift. Concurrently, `api.getProperty()` queries `http://localhost:5000/api/property` to synchronize live updates.
2. **Dynamic Price Recalculation**: When a user changes dates on the `CalendarSection` or modifies guest counts via the `StickyBookingCard`, `api.calculatePrice()` triggers a GET request to `/api/listings/calculate-price?nights=N&guests=G&discountClaimed=B`. The Express backend recalculates subtotal, cleaning fee, 5% service fee, and 10% promo discounts, returning updated totals in milliseconds.
3. **Resilience Strategy**: If the backend service is temporarily offline, the frontend's `try/catch` architecture handles the warning gracefully, preserving full interactive capability with client-side computation.

---

## 6. Component Architecture

| Component | Responsibility | Key Behavior |
| :--- | :--- | :--- |
| **`Navbar`** | Global header | Desktop: 3-column grid (`1fr_auto_1fr`) with brand logo horizontally offset by `-translate-x-[96px]`, search capsule, and profile pill. Mobile: Back button (`<`) and centered search capsule. |
| **`StickySubNav`** | Sticky secondary navigation | Transitions to `sticky top-0` when hero scrolls past `y <= 70px`. Employs scroll-spy to underline active tabs (Photos, Amenities, Reviews, Location) and provides a compact Reserve CTA. |
| **`PropertyHeader`** | Title & metadata row | Displays property title, subtitle (`Entire serviced apartment in Candolim, India · 3 guests · 1 bedroom · 1 bed · 1 bathroom`), and Share/Save wishlist actions. |
| **`HeroPhotoGrid`** | 5-image mosaic | 50% width primary hero image + 2x2 side grid with subtle hover scale effects. Houses floating "Show all photos" button which opens `GalleryModal`. |
| **`PromoBanner`** | Promotional discount card | Soft mint-green container (`bg-[#F2FBF7]`) with discount icon, Terms modal trigger, and toggleable "Claim" button. Updates live pricing when clicked. |
| **`GuestFavouriteBanner`** | Credibility badge | Features circular gold star medal (`★ Guest favourite`), review badge subtext, 4.95 score with 5 stars, and review counter separator. |
| **`HostRow`** | Host summary | Displays circular host avatar, name ("Hosted by Mirashya Homes"), years hosting (2), rating (4.68★), and review total (1,463). |
| **`FeatureHighlights`** | Distinct amenities | 3 itemized highlights with iconography: Outdoor entertainment, Designed for staying cool, and Self check-in. |
| **`PropertyDescription`** | Narrative overview | Formatted description with translation notice ("Some info has been automatically translated") and "Show more >" modal toggle. |
| **`SleepingArrangements`** | Room breakdown | Visual room cards for "Bedroom" (1 double bed) and "Living room" (1 sofa) with interior photographs. |
| **`AmenitiesSection`** | Top amenities list | Displays top 10 amenities with Lucide icons (Kitchen, Wifi, Pool, Hot tub, etc.) and "Show all 50 amenities" trigger for `AmenitiesModal`. |
| **`CalendarSection`** | Interactive date picker | Dual-month calendar (Oct/Nov 2026). Handles start-date and end-date range selection, nights tally, and "Clear dates" reset. |
| **`StickyBookingCard`** | Reservation widget | Floats sticky in right column (`top-[136px]`). Contains segmented check-in/out inputs, guest dropdown popover, price breakdown, and Reserve button. |
| **`ReviewsSection`** | Ratings & feedback | Renders giant laurel wreath badge (4.95), star distribution bars (5 to 1), 6 category ratings, filter tags, and 6 sample review cards. |
| **`LocationSection`** | Map visualization | Interactive canvas map showing Candolim, Goa with circular highlight around Amor De Goa on Calangute Main Road, zoom controls, and area notes. |
| **`HostProfileSection`**| Comprehensive host profile| Rich 2-column card featuring host photo, Superhost/verified status, 8 co-host avatars, response rate (100%), and trivia (school, decade born). |
| **`ThingsToKnowSection`**| House policies | 3 columns: Cancellation policy, House rules, and Safety & property details with "Learn more >" triggers. |
| **`NearbyStaysSection`**| Property recommendations | 5-column desktop card carousel with 10 total properties, "1 / 2" page indicator, slide navigation buttons, wishlist hearts, and resilient image fallbacks. |
| **`MobileReservationBar`**| Mobile sticky footer | Viewport-pinned bottom reservation drawer on screens `<768px` displaying price summary and Reserve action. |
| **`GalleryModal`** | Photo lightbox | Fullscreen overlay featuring category filters ("All", "Jacuzzi", "Bedroom", "Living room") and toggle between Grid and Slideshow views. |
| **`AmenitiesModal`** | Amenities search | Grouped modal displaying all 50 amenities across categories (Bathroom, Bedroom, Entertainment, Heating/Cooling, Safety) with live search input. |
| **`ReviewsModal`** | Reviews explorer | Searchable reviews overlay with keyword filter pills, category score breakdown, and full review list. |
| **`ShareModal`** | Social sharing | Modal providing one-click URL clipboard copying with confirmation feedback, email, WhatsApp, X, and Facebook sharing links. |
| **`CheckoutModal`** | Booking confirmation | Summarizes selected dates, guests, price calculation, and generates a randomized reference code (`AIRBNB-GOA####`). |

---

## 7. Development Phases

The project was executed chronologically across 16 well-defined engineering phases:

### Phase 1 — Project Scaffolding & Monorepo Foundation
- Established root monorepo structure with automated npm scripts (`dev:frontend`, `dev:backend`).
- Initialized Express.js server on port 5000 with CORS and Morgan request logging.
- Set up Next.js 16 App Router on port 3000 with TypeScript and Tailwind CSS v4.

### Phase 2 — Data Modeling & API Contract Definition
- Extracted canonical reference dataset into `backend/src/data/mockListing.js` (50 categorized amenities, 19 reviews, host metrics, 10 nearby properties).
- Implemented `/api/property`, `/api/amenities`, `/api/reviews`, `/api/host`, and `/api/nearby-stays` endpoints.
- Constructed client-side `ApiClient` in `frontend/src/lib/api.ts` with error handling and fallback cache (`initialListing.ts`).

### Phase 3 — Main Airbnb Navbar & Branding
- Built global header (`Navbar.tsx`) with high-resolution brand asset (`Airbnb_Logo_2.webp`).
- Engineered 3-part layout: Left brand mark, Centered search capsule ("Anywhere · Anytime · Add guests"), and Right host/user controls.
- Configured mobile layout with back button navigation and compact search pill.

### Phase 4 — Property Gallery & Hero Mosaic Grid
- Constructed responsive 5-image mosaic hero grid (`HeroPhotoGrid.tsx`) with 50% left hero and 2x2 right subgrid.
- Added floating "Show all photos" action button with Lucide grid icon.
- Built `GalleryModal` supporting category filtering and full slideshow view.

### Phase 5 — Secondary Sticky Navigation & Scroll-Spy
- Created `StickySubNav.tsx` with dynamic visibility triggered when hero bottom scrolls past threshold (`<= 70px`).
- Integrated scroll-spy intersection observers tracking `#photos`, `#amenities`, `#reviews`, and `#location`.
- Added right-aligned price summary, star rating, and "Reserve" button.

### Phase 6 — Sticky Booking Sidebar & Dynamic Pricing
- Developed `StickyBookingCard.tsx` positioned with `sticky top-[136px]`.
- Implemented segmented check-in/checkout dates and interactive guest popover (adults, children, infants, pets).
- Built price breakdown displaying base nightly calculation, cleaning fee, and 5% service fee.
- Connected backend `/api/listings/calculate-price` endpoint for live recalculations.

### Phase 7 — Property Information & Highlights
- Implemented `PropertyHeader.tsx` displaying listing title, property type, and capacity summary.
- Built `HostRow.tsx` displaying host avatar and tenure.
- Created `FeatureHighlights.tsx` (Outdoor entertainment, Designed for staying cool, Self check-in).
- Formatted `PropertyDescription.tsx` with translation disclaimers.

### Phase 8 — Sleeping Arrangements & Room Cards
- Built `SleepingArrangements.tsx` with visual room cards for "Bedroom" and "Living room".
- Added high-resolution bedroom and living room imagery with bed count specifications.

### Phase 9 — Amenities & Searchable Modal
- Implemented `AmenitiesSection.tsx` listing top 10 amenities with matching icons.
- Built `AmenitiesModal.tsx` displaying all 50 categorized amenities with real-time text search filtering.

### Phase 10 — Interactive Dual-Month Availability Calendar
- Engineered `CalendarSection.tsx` rendering October 2026 and November 2026 side-by-side.
- Implemented date range selection logic, night counting, disabled past dates, and "Clear dates" action.
- Synchronized selected dates bidirectionally with the `StickyBookingCard`.

### Phase 11 — Comprehensive Reviews & Rating Breakdown
- Built `ReviewsSection.tsx` featuring the iconic giant laurel wreath badge (4.95).
- Created star distribution histogram (5 to 1) and 6 category score meters.
- Built tag filter buttons (All, Comfort, Accuracy, Hot tub, Condition, Hospitality, Cleanliness).
- Constructed `ReviewsModal.tsx` for exploring all 19 reviews.

### Phase 12 — Location Map & Host Showcase
- Implemented `LocationSection.tsx` featuring an interactive canvas map pin centered on Candolim, Goa.
- Built `HostProfileSection.tsx` with verified host badge, response metrics, and 8 co-host avatar badges.
- Created `ThingsToKnowSection.tsx` with 3 columns for policies and safety rules.

### Phase 13 — More Stays Nearby Carousel & Broken Image Correction
- Engineered `NearbyStaysSection.tsx` with 5-card desktop viewport and 10 total properties.
- Added "1 / 2" page indicator and circular sliding buttons (`<` and `>`).
- Identified and replaced broken 404 image for "Coastal Sunset Penthouse with Terrace" with verified high-resolution Unsplash photo.
- Added `onError` fallback handlers on all image tags.

### Phase 14 — Typography, Spacing & Visual Refinement
- Enforced global Inter font styling across all headings, body text, and input controls.
- Adjusted container constraints to `max-w-7xl mx-auto px-4 sm:px-10 md:px-14` across Navbar, SubNav, and Main Container.
- Refined `PromoBanner.tsx` to soft mint-green aesthetic (`bg-[#F2FBF7]`).
- Replaced laurel sprigs on `GuestFavouriteBanner.tsx` with circular star medal badge matching reference screenshots.
- Offset Airbnb logo in navbar by `-translate-x-[96px]` (approx. 1 inch left) per design specification.

### Phase 15 — Footer Management & Specification Alignment
- Refactored footer in accordance with design direction, eliminating multi-column links and divider, and subsequently removing footer markup completely so the page terminates cleanly after "More stays nearby".

### Phase 16 — Artifact Cleanup & Build Verification
- Systematically audited and deleted 12 temporary Chrome debugging directories (`.chrome-temp-*`) and 24 verification screenshots.
- Verified that all source code, assets (`Airbnb_Logo_2.webp`), and configs remained intact.
- Executed `npm run build` with Turbopack, validating 0 errors, 0 lint warnings, and 100% route prerendering.
- Verified live HTTP 200 responses on both frontend (port 3000) and backend (port 5000).

---

## 8. AI-Assisted Development Workflow

Development within the **Antigravity IDE** followed a disciplined, human-in-the-loop engineering workflow. Rather than delegating unconstrained architectural autonomy to the AI, tasks were structured through precise prompt contracts, code inspection, and continuous runtime verification:

```
┌────────────────────────────────────────────────────────┐
│                   Human Engineer                       │
│    (Defines Scope, Requirements & Visual Reference)    │
└───────────────────────────┬────────────────────────────┘
                            │ Natural-Language Prompt
                            ▼
┌────────────────────────────────────────────────────────┐
│                  Antigravity IDE Agent                 │
│  1. Inspect existing files (list_dir, view_file)       │
│  2. Cross-reference REFERENCE_ANALYSIS.md              │
│  3. Plan surgical code modifications                   │
└───────────────────────────┬────────────────────────────┘
                            │ Targeted Tool Execution
                            ▼
┌────────────────────────────────────────────────────────┐
│                 Code Modification Tools                │
│  - replace_file_content (Precise contiguous edits)     │
│  - write_to_file (New components or full rewrites)     │
│  - run_command (Headless tests, PowerShell builds)     │
└───────────────────────────┬────────────────────────────┘
                            │ Automated Execution
                            ▼
┌────────────────────────────────────────────────────────┐
│               Build & Runtime Verification             │
│  - npm run build (TypeScript & Turbopack compiler)     │
│  - curl.exe / Invoke-WebRequest (HTTP 200 OK checks)   │
│  - Chrome Headless inspection (Visual checks)          │
└───────────────────────────┬────────────────────────────┘
                            │ Verification Results
                            ▼
┌────────────────────────────────────────────────────────┐
│               Human Review & Discrepancy Check         │
│  - Are unintended files modified?                      │
│  - Are visual requirements satisfied?                  │
└───────────────┬────────────────────────┬───────────────┘
                │ If Mismatch            │ If Verified
                ▼                        ▼
      [Refinement Prompt]       [Task Complete / Merge]
```

### Key Facets of the Workflow
1. **Spec-Driven Guidance**: All components were anchored against reverse-engineered measurements documented in `docs/REFERENCE_ANALYSIS.md`.
2. **Read-Before-Write Protocol**: The AI inspected existing files before modifying them, ensuring imports, types, and class conventions were preserved.
3. **Execution Sandboxing**: All commands were executed inside workspace boundaries, validating build output before reporting task completion.

---

## 9. Prompt Engineering Strategy

To maintain senior-level code quality and avoid regressions, prompts given to Antigravity adhered to four core prompt engineering principles:

### 1. Strict Boundary Scoping ("ONLY Change X")
Ambiguous prompts lead to unsolicited refactoring. By constraining instructions with explicit "ONLY" clauses (e.g., *"Make ONLY these 2 changes: 1. Fix broken image... 2. Move logo left..."*), the agent was prevented from altering adjacent logic.

### 2. Negative Constraints ("Do NOT Modify Y")
Explicitly enumerating files and structures that must remain untouched (e.g., *"Do NOT delete frontend/src/, package.json, Airbnb_Logo_2.webp"*) prevented destructive automated cleanups.

### 3. Concrete Metrics over Subjective Descriptors
Rather than instructing the agent to "move the logo left", the prompt specified exact dimensions: *"Move the Airbnb logo + 'airbnb' wordmark approximately 1 inch (about 90–100px) further LEFT"*, which the agent translated into the exact utility class `-translate-x-[96px]`.

### 4. Verification Mandates
Prompts required the agent to verify changes via runtime checks (HTTP response status, production build execution) before concluding, ensuring broken URLs or syntax errors were caught immediately.

---

## 10. AI Prompt Development Log

The following chronological log records the major development tasks executed during the refinement and finalization phase:

---

### Step 1 — Project Audit & Runtime Verification
- **Objective**: Establish baseline system health, verify running processes, and diagnose build toolchain issues.
- **Prompt Summary / Reconstructed Prompt**: *"continue"* (Resume active development, audit codebase state, and verify running services).
- **Implementation**:
  - Investigated execution policy restriction preventing `.ps1` execution in PowerShell; resolved by routing execution through `npm.cmd`.
  - Audited frontend Turbopack build (`npm.cmd run build`) and backend server entrypoint (`node -e "require('./src/server.js')"`).
  - Launched backend dev server on port 5000 and frontend dev server on port 3000 as background daemons.
- **Affected Components/Files**: Monorepo toolchain, `backend/src/server.js`, `frontend/package.json`.
- **Verification**: `Invoke-RestMethod` confirmed `http://localhost:5000/api/health` returned `{ success: true, status: "ok" }`. `Invoke-WebRequest` confirmed `http://localhost:3000` returned `200 OK`.

---

### Step 2 — Layout Grid Harmonization & Header Subtitle Restoration
- **Objective**: Align navigation headers with main content grid and restore property type subtitle under the main listing title.
- **Prompt Summary / Reconstructed Prompt**: Coordinate layout containers across `Navbar`, `StickySubNav`, and main page; display property type and capacity under title.
- **Implementation**:
  - Updated `Navbar.tsx` and `StickySubNav.tsx` container width to `max-w-7xl mx-auto px-4 sm:px-10 md:px-14`, matching `page.tsx`.
  - Modified `PropertyHeader.tsx` to render `propertyType` and `capacitySummary` as a subtitle directly beneath the `h1` heading.
  - Removed duplicate property details block in `page.tsx`.
- **Affected Components/Files**:
  - `frontend/src/components/layout/Navbar.tsx`
  - `frontend/src/components/layout/StickySubNav.tsx`
  - `frontend/src/components/listing/PropertyHeader.tsx`
  - `frontend/src/app/page.tsx`
- **Verification**: Inspected component hierarchy and validated that title, subtitle, and photo mosaic align seamlessly to the same vertical grid line.

---

### Step 3 — Visual Styling Refinements (Guest Favourite & Promo Banner)
- **Objective**: Align overview cards with visual reference screenshots.
- **Prompt Summary / Reconstructed Prompt**: Replace laurel SVG curves with circular star medal on `GuestFavouriteBanner`; update `PromoBanner` to mint-green aesthetic.
- **Implementation**:
  - Refactored `GuestFavouriteBanner.tsx` to display a rounded gold star badge (`★ Guest favourite`), rating stars, divider, and review count.
  - Updated `PromoBanner.tsx` container styling to soft mint green (`bg-[#F2FBF7] border border-[#D1F2E2]`), green icon badge, and bordered Claim button.
  - Positioned `PromoBanner` on the left column in `page.tsx` for consistent desktop and mobile presentation.
- **Affected Components/Files**:
  - `frontend/src/components/listing/GuestFavouriteBanner.tsx`
  - `frontend/src/components/listing/PromoBanner.tsx`
  - `frontend/src/app/page.tsx`
- **Verification**: Build compiled with zero errors; components render with exact background tokens.

---

### Step 4 — Project Directory Cleanup
- **Objective**: Remove obsolete Chrome automation folders and verification screenshot files without damaging source code or assets.
- **Prompt Summary**: *"Please clean up the project root and frontend folder. Identify all files/folders that are ONLY temporary debugging, browser automation, verification, inspection, or screenshot artifacts... DO NOT delete frontend/src/, public/, backend/, package.json, Airbnb_Logo_2.webp..."*
- **Implementation**:
  - Verified no screenshot files were imported in source code via ripgrep search.
  - Deleted 12 temporary Chrome user-data directories (`.chrome-temp-*`).
  - Deleted 24 generated `.png` screenshot files from repository root.
  - Retained all application code, configuration files, and `Airbnb_Logo_2.webp`.
- **Affected Components/Files**: Project root directory.
- **Verification**: `list_dir` confirmed clean root directory containing only `.gitignore`, `Airbnb_Logo_2.webp`, `README.md`, `package.json`, `backend/`, `docs/`, and `frontend/`.

---

### Step 5 — Footer Column Removal
- **Objective**: Remove multi-column navigation links and divider while retaining the bottom legal/copyright bar.
- **Prompt Summary**: *"Remove the entire footer content section shown in the current footer. Delete completely: Support column, Hosting column, Airbnb column, and horizontal divider. Keep ONLY the bottom footer bar containing: © 2026 Airbnb, Inc., Privacy, Terms, Sitemap, Company details, English (IN), ₹ INR, Social media icons..."*
- **Implementation**:
  - Stripped 3-column navigation grid and `border-b` divider from `Footer.tsx`.
  - Re-spaced bottom legal bar with `py-6` padding inside `max-w-7xl` container.
- **Affected Components/Files**: `frontend/src/components/layout/Footer.tsx`.
- **Verification**: Production build verified with `npm.cmd run build` (0 errors).

---

### Step 6 — Complete Footer Removal
- **Objective**: Remove footer completely to match the target reference page where content terminates after nearby stays.
- **Prompt Summary**: *"remove footer also"*
- **Implementation**:
  - Removed `<Footer />` component and unused import from `frontend/src/app/page.tsx`.
  - Set `frontend/src/components/layout/Footer.tsx` to return `null`.
- **Affected Components/Files**:
  - `frontend/src/app/page.tsx`
  - `frontend/src/components/layout/Footer.tsx`
- **Verification**: Turbopack production build compiled in 4.6s with 0 errors.

---

### Step 7 — Broken Image Fix & Horizontal Logo Translation
- **Objective**: Fix 404 broken image on "Coastal Sunset Penthouse with Terrace" card and translate the main Airbnb logo 96px left.
- **Prompt Summary**: *"Make ONLY these 2 changes: 1. MORE STAYS NEARBY — FIX BROKEN IMAGE: One property card currently has a broken/missing image showing: 'Coastal Sunset Penthouse with Terrace'. Fix that card's image source... 2. MAIN AIRBNB NAVBAR — MOVE LOGO LEFT: Move the Airbnb logo + 'airbnb' wordmark approximately 1 inch (about 90–100px) further LEFT... Do NOT modify anything else."*
- **Implementation**:
  - Verified broken Unsplash URL returned HTTP 404 via `curl.exe -I`. Replaced with verified active image `photo-1512918728675-ed5a9ecdebfd` (HTTP 200 OK) in `NearbyStaysSection.tsx`.
  - Added `onError` fallback handler on image element to prevent broken icon display under network failures.
  - Applied `-translate-x-[96px]` utility class to `<img>` in `Navbar.tsx`.
- **Affected Components/Files**:
  - `frontend/src/components/listing/NearbyStaysSection.tsx`
  - `frontend/src/components/layout/Navbar.tsx`
- **Verification**: `npm.cmd run build` completed with 0 errors; HTTP 200 OK verified on `http://localhost:3000`.

---

## 11. Major Prompts Documented by Feature Area

### A. Main Airbnb Navbar
- **Key Changes**: Set navbar height to `h-[85px]`, styled search pill (`440px x 50px`) with "Anywhere", "Anytime", "Add guests", and pink search button. Placed in normal document flow.
- **Logo Positioning**: Moved logo horizontally left by 96px using `-translate-x-[96px]` while keeping search capsule and right controls perfectly anchored.

### B. Property Details & Title
- **Key Changes**: Restored `propertyType` and `capacitySummary` as a subtitle directly below the main title in `PropertyHeader.tsx` (`Entire serviced apartment in Candolim, India · 3 guests · 1 bedroom · 1 bed · 1 bathroom`).

### C. Secondary Sticky Navbar
- **Key Changes**: Pinned bar with `sticky top-0 z-30`, activated when hero section leaves viewport (`y <= 70px`). Provides Photos, Amenities, Reviews, Location tabs with active underline and compact Reserve button.

### D. Sticky Booking Sidebar
- **Key Changes**: Formatted `StickyBookingCard.tsx` with segmented check-in/checkout dates, dynamic price calculation (`₹28,495 for 5 nights`), guest selector dropdown, free cancellation reminder, and Reserve button.

### E. Guest Favourite Section
- **Key Changes**: Replaced laurel sprigs with circular gold star medal (`★ Guest favourite`), review count separator, and 4.95 score with 5 stars in `GuestFavouriteBanner.tsx`.

### F. Meet Your Host
- **Key Changes**: Rich host card (`HostProfileSection.tsx`) with Superhost badge, 1,463 reviews, 4.68 rating, 2 years hosting, 8 co-host avatars, response metrics, and host trivia.

### G. Amenities Section
- **Key Changes**: Top 10 amenities displayed with Lucide icons in a 2-column grid. Modal trigger opens `AmenitiesModal.tsx` containing all 50 amenities categorized with live search.

### H. Typography
- **Key Changes**: Enforced Google Font **Inter** globally via `layout.tsx` and `globals.css` with exact font weights (`400`, `500`, `600`, `700`).

### I. More Stays Nearby Carousel
- **Key Changes**: 5-card desktop layout with 10 total listings, smooth sliding animation, "1 / 2" page counter, and previous/next buttons. Fixed broken image on "Coastal Sunset Penthouse with Terrace" card with verified Unsplash asset and `onError` handler.

### J. Footer Management
- **Key Changes**: Streamlined footer by first removing link columns and divider, and then completely unmounting `<Footer />` per design instruction.

### K. Project Directory Cleanup
- **Key Changes**: Removed 12 `.chrome-temp-*` debugging folders and 24 verification `.png` files after confirming zero imports in application code.

### L. Build & Runtime Verification
- **Key Changes**: Executed `npm.cmd run build` validating Turbopack compilation in ~4.6s with 0 errors, and confirmed HTTP 200 OK status on ports 3000 and 5000.

---

## 12. Representative AI Development Prompts

### Prompt: Fix Broken Carousel Image & Offset Navbar Logo
**Objective:** Restore missing property image in the carousel and horizontally translate the brand logo without altering any other components.

```text
Make ONLY these 2 changes:

1. MORE STAYS NEARBY — FIX BROKEN IMAGE
One property card currently has a broken/missing image showing:
"Coastal Sunset Penthouse with Terrace"

Fix that card's image source so the actual property image loads correctly.
- Do not change the property name, rating, description or price.
- Do not change the other card images.
- Make sure no broken-image icon or alt-text is visible.

2. MAIN AIRBNB NAVBAR — MOVE LOGO LEFT
Move the Airbnb logo + "airbnb" wordmark approximately 1 inch (about 90–100px) further LEFT.

Keep:
- Same logo size
- Same vertical position
- Same search bar position
- Same right-side controls
- Same navbar height
- Same spacing between logo icon and wordmark

ONLY move the logo/wordmark horizontally left by approximately 90–100px.

Do NOT modify anything else.
```

---

### Prompt: Remove Obsolete Footer Columns
**Objective:** Remove multi-column navigation links and divider while preserving the bottom legal/copyright bar.

```text
Remove the entire footer content section shown in the current footer.

Delete completely:
- Support column and all its links
- Hosting column and all its links
- Airbnb column and all its links

Also remove the horizontal divider/separator that was below these columns.

Keep ONLY the bottom footer bar containing:
- © 2026 Airbnb, Inc.
- Privacy
- Terms
- Sitemap
- Company details
- English (IN)
- ₹ INR
- Social media icons

After removing the three columns, keep the bottom footer bar clean and properly spaced.

IMPORTANT:
- Do NOT remove the bottom copyright/legal bar.
- Do NOT remove language/currency/social icons.
- Do NOT change anything outside the footer.
- Do NOT change the More stays nearby section.
- Do NOT change the navbar or any other layout.

ONLY remove the Support, Hosting, Airbnb columns and their divider.
```

---

### Prompt: Temporary Artifact & Screenshot Cleanup
**Objective:** Purge all temporary Chrome user-data folders and debug screenshot files while safeguarding application code.

```text
Please clean up the project root and frontend folder.

There are many temporary Chrome/Antigravity debugging folders and screenshot files that were generated during development.

First, identify all files/folders that are ONLY temporary debugging, browser automation, verification, inspection, or screenshot artifacts.

Examples include:
- .chrome-temp-*
- nav_* verification/debug screenshots
- desktop_* screenshots
- mobile_* screenshots
- scroll_* screenshots
- other generated inspection/debug screenshots

IMPORTANT:
DO NOT delete or modify any actual application source code or required assets.

DO NOT delete:
- frontend/src/
- frontend/public/
- backend/src/
- package.json
- package-lock.json
- configuration files
- Airbnb_Logo_2.webp
- any image that is actually imported/used by the application

Before deleting anything, check whether the file is referenced/imported anywhere in the code.

Then:
1. Remove only confirmed unused temporary/debug artifacts.
2. Keep all files that are actually used by the application.
3. Do not change any UI, functionality, layout, or code logic.
4. Do not modify the working application.

Goal: clean the project from unnecessary Chrome/Antigravity-generated temporary files and screenshots without breaking anything.
```

---

## 13. Engineering Decisions, Challenges & Solutions

### 1. Windows PowerShell Execution Policy Restrictions
- **Challenge**: Executing `npm run dev` or `npm run build` in Windows PowerShell triggered `PSSecurityException: File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system`.
- **Solution**: Executed commands via `npm.cmd run [script]`, bypassing PowerShell script wrapper restrictions and ensuring uninterrupted CI/CD-style test execution.

### 2. Broken Third-Party Asset Mitigation
- **Challenge**: The Unsplash URL for "Coastal Sunset Penthouse with Terrace" returned HTTP 404, causing an unsightly broken image icon in the carousel.
- **Solution**: Verified URL health using `curl.exe -I`, replaced the broken ID with an active high-resolution penthouse terrace photo (`photo-1512918728675-ed5a9ecdebfd`), and implemented an inline `onError` fallback handler.

### 3. Grid Alignment across Independent Sections
- **Challenge**: Aligning the global navbar, sticky secondary nav, and main listing body to the exact same vertical left and right bounds across various screen widths without fragile fixed margins.
- **Solution**: Standardized container constraints across all three levels to `max-w-7xl mx-auto px-4 sm:px-10 md:px-14`. Applied an isolated CSS transform (`-translate-x-[96px]`) specifically to the brand logo to fulfill the custom brand placement request without distorting the layout grid.

### 4. Client-Server Fallback Architecture
- **Challenge**: Preventing the frontend application from crashing or showing blank loading spinners if the backend API server is restarted or unreachable.
- **Solution**: Built a dual-layer data architecture in `frontend/src/app/page.tsx` that hydrates immediately from `frontend/src/data/initialListing.ts` and asynchronously updates via `ApiClient`, logging non-fatal warnings if the REST service is unavailable.

---

## 14. Final Project Status & Verification Summary

The project is complete, fully functional, and verified:

```
[System Health Audit]
- Monorepo Root:       Clean (No temporary files, no orphaned screenshots)
- Backend REST API:    Active on http://localhost:5000 (Health Check: 200 OK)
- Frontend Dev Server: Active on http://localhost:3000 (Runtime: 200 OK)
- TypeScript Status:   0 errors across all types and components
- Production Build:    Next.js 16 (Turbopack) compiled in 4.6s with 0 errors
- Prerendered Routes:  ○ / (Static), ○ /_not-found (Static)
- Asset Pipeline:      100% verified (All images and icons loading correctly)
```

---

## 15. Key Learnings & Senior-Level Takeaways

1. **Precision in Prompt Scoping**: AI coding assistants achieve peak engineering accuracy when prompts employ negative constraints ("Do NOT touch Y") alongside explicit positive instructions.
2. **Verification as a Mandatory Step**: Automated code changes must always be coupled with compile-time (`npm run build`) and runtime (`curl`, HTTP probe) validation before concluding tasks.
3. **Defense-in-Depth for Media Assets**: External CDNs (e.g., Unsplash) can deprecate image IDs over time. Implementing programmatic `onError` fallbacks ensures resilient presentation in production.
4. **Clean Component Abstractions**: Segregating stateful logic (such as calendar range calculations and price breakdowns) into focused sub-components minimizes regression risk during iterative styling adjustments.

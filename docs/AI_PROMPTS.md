# Airbnb Property Listing Clone
## AI-Assisted Engineering & Prompt Development Report

**Document Type:** Senior-Level Engineering Report  
**Project:** Airbnb Single-Property Listing Clone ("Romantic Jacuzzi 1BHK Candolim | Mirashya UG10")  
**Methodology:** Specification-Driven, Prompt-Engineered, Human-in-the-Loop Development  
**AI Environment:** Antigravity IDE  
**Primary Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Express.js  
**Target Audience:** Faculty Reviewer / Engineering Manager  

---

### 1. Executive Summary

This report documents the design, implementation, and prompt engineering workflow used to build the **Airbnb Property Listing Clone**. The project reproduces the user interface, interactive state machines, and REST integration of a single-property Airbnb stay detail page modeled after a serviced apartment in Candolim, Goa.

The system is organized as a monorepo combining a **Next.js (App Router)** client and an **Express.js** REST API backend:

- **Dynamic Navigation:** A primary desktop header with brand logo, centered search pill, and user controls, transitioning into a sticky sub-navigation bar when the hero gallery scrolls out of view.
- **Reservation Engine:** A sticky booking sidebar supporting dynamic check-in/checkout dates, guest counter management, and live recalculation of nightly rates, cleaning fees, service fees, and optional promotional discounts.
- **Interactive Calendar:** A synchronized dual-month availability calendar (October–November 2026) bound to the reservation state.
- **Modal Dialogs:** Accessible overlays for a photo gallery, searchable amenities list, categorized review breakdown, and reservation checkout.
- **Recommendations Carousel:** A 5-card carousel with pagination controls and resilient fallback image handling.
- **Responsive Layout:** Responsive views adapting from desktop down to mobile viewports with a bottom reservation bar.

The application was developed interactively using **Antigravity IDE**. The engineering process was driven by scoped prompt contracts, explicit negative constraints, automated compilation checks, and iterative verification.

---

### 2. Technology Stack

| Technology | Purpose | Project Area |
| :--- | :--- | :--- |
| **Next.js 16** | App Router, static prerendering, client/server orchestration | `frontend/` |
| **React 19** | Component architecture, state hooks (`useState`, `useEffect`, `useCallback`) | `frontend/src/` |
| **TypeScript** | Static typing, interface definitions, API data contracts | `frontend/src/types/`, `frontend/src/lib/` |
| **Tailwind CSS** | Design system tokens, responsive utilities, transition animations | `frontend/src/app/globals.css`, components |
| **Express.js** | REST endpoints, request validation, CORS, HTTP request logging | `backend/src/server.js`, `backend/src/routes/` |
| **Lucide React** | Scalable UI iconography | `frontend/src/components/` |
| **Antigravity IDE** | Agentic AI pair programming and workspace orchestration | Development environment |

*Data Provider Architecture:* The backend service is structured with MongoDB/Mongoose models in `backend/src/services/listingService.js`. In the current deployment, it serves canonical reference data from `backend/src/data/mockListing.js` with dynamic pricing calculation endpoints.

---

### 3. System Architecture

#### 3.1 Client and Server Topology

The application operates as two decoupled services communicating over HTTP/REST:

```
┌────────────────────────────────────────────────────────┐
│                      Client Browser                    │
└───────────────────────────┬────────────────────────────┘
                            │ HTTP (Port 3000)
                            ▼
┌────────────────────────────────────────────────────────┐
│             Next.js 16 App Router Frontend             │
│  - page.tsx (Root state: dates, nights, guests)        │
│  - Reusable UI Components (Navbar, Calendar, Modals)   │
│  - ApiClient (frontend/src/lib/api.ts)                 │
│  - Hydration Cache (frontend/src/data/initialListing)  │
└───────────────────────────┬────────────────────────────┘
                            │ REST / JSON (Port 5000/api)
                            ▼
┌────────────────────────────────────────────────────────┐
│             Express.js REST API Backend                │
│  - /api/health (Service monitoring)                    │
│  - /api/property, /api/amenities, /api/reviews         │
│  - /api/listings/calculate-price (Pricing engine)      │
│  - In-memory service with database-ready abstraction   │
└────────────────────────────────────────────────────────┘
```

#### 3.2 Data Flow and State Synchronization
- **Immediate Client Hydration:** The frontend hydrates immediately from a local static dataset (`initialListing.ts`), allowing the page to render immediately from the local dataset without waiting for the initial network response.
- **Asynchronous API Sync:** The client queries the Express backend to synchronize live property data and trigger dynamic price recalculations when dates or guest counts change.
- **Fallback Computation:** If the backend is temporarily unreachable, the client falls back to local computation without disrupting user interaction.

#### 3.3 Core Component Structure

| Component | File Path | Primary Responsibility |
| :--- | :--- | :--- |
| **`Navbar`** | `components/layout/Navbar.tsx` | Top navigation with brand logo, centered search pill, and mobile view variant. |
| **`StickySubNav`** | `components/layout/StickySubNav.tsx` | Secondary scroll-spy navigation pinned to top when hero gallery scrolls past. |
| **`PropertyHeader`** | `components/listing/PropertyHeader.tsx` | Listing title, property type, capacity summary, and share/wishlist triggers. |
| **`HeroPhotoGrid`** | `components/listing/HeroPhotoGrid.tsx` | 5-photo mosaic grid with hover transitions and full gallery modal trigger. |
| **`PromoBanner`** | `components/listing/PromoBanner.tsx` | Promotional discount card with 10% discount toggle. |
| **`GuestFavouriteBanner`** | `components/listing/GuestFavouriteBanner.tsx` | Credibility banner with star medal badge, 4.95 rating, and review count. |
| **`StickyBookingCard`** | `components/booking/StickyBookingCard.tsx` | Pinned reservation sidebar with date picker, guest dropdown, and price breakdown. |
| **`CalendarSection`** | `components/listing/CalendarSection.tsx` | Dual-month interactive calendar (Oct/Nov 2026) with date range selection. |
| **`ReviewsSection`** | `components/listing/ReviewsSection.tsx` | Rating overview, star histogram, category ratings, and reviews list. |
| **`LocationSection`** | `components/listing/LocationSection.tsx` | Map container highlighting the Candolim, Goa area. |
| **`HostProfileSection`**| `components/listing/HostProfileSection.tsx` | Host profile card with Superhost status, co-host avatars, and response metrics. |
| **`NearbyStaysSection`**| `components/listing/NearbyStaysSection.tsx` | 5-column property carousel with slide pagination and image error fallbacks. |
| **Modals** | `components/modals/*` | Accessible modal dialogs for Gallery, Amenities, Reviews, Share, and Checkout. |

---

### 4. AI-Assisted Development Workflow

Development followed a structured human-in-the-loop workflow where the human engineer directed the strategy and verified outcomes, while Antigravity executed code edits, file operations, and terminal tasks:

```
[Requirement & Visual Analysis]
          │
          ▼
[Scoped Natural-Language Prompt]
          │
          ▼
[Antigravity Workspace Inspection & Code Edits]
          │
          ▼
[Automated Compilation & Runtime Test (npm run build)]
          │
          ▼
[Human Review & Output Verification]
    ├── If discrepancy detected ──> [Issue Targeted Refinement Prompt]
    └── If verified ──────────────> [Proceed to Next Feature]
```

#### Key Prompt Engineering Principles
1. **Scope Isolation:** Explicit instructions specifying exactly which components to modify prevented unrequested refactoring of stable code.
2. **Negative Constraints:** Explicitly enumerating files, directories, and assets that must not be deleted or modified maintained stability during workspace cleanups.
3. **Precise Requirements:** Replacing ambiguous visual descriptions with concrete values (e.g., translating approximately 90–100px left) enabled direct conversion into CSS transform utilities.
4. **Continuous Verification:** Running automated compiler checks (`npm.cmd run build`) and HTTP health probes after each modification provided a verification step for detecting build/runtime regressions.

---

### 5. Chronological Prompt Development Log

This section details the primary prompts given to Antigravity IDE, the technical solutions implemented, and the verification steps performed.

---

#### Prompt 1 — Project Initialization & Runtime Audit

**Objective**  
Verify system status, resolve PowerShell script execution permission barriers on Windows, and confirm that both frontend and backend development servers communicate properly.

**Prompt Given to Antigravity**
```text
continue
```

**Implementation Details**  
- Diagnosed a Windows PowerShell execution policy restriction (`PSSecurityException`) that prevented running `.ps1` scripts; resolved this by invoking npm commands through `npm.cmd`.
- Inspected the Express backend and Next.js frontend; initiated both processes as background tasks on ports 5000 and 3000.
- Executed a test production build (`npm.cmd run build`) to validate Turbopack compilation.

**Verification & Results**  
- Backend health check (`http://localhost:5000/api/health`) returned HTTP 200 with `{ status: "ok" }`.
- Frontend (`http://localhost:3000`) returned HTTP 200 with complete markup.
- Build succeeded with zero TypeScript compiler errors.

---

#### Prompt 2 — Grid Alignment & Property Subtitle Restoration

**Objective**  
Align top navigation containers with the body layout grid to eliminate horizontal drift, and restore the property subtitle (type and capacity summary) directly below the listing title.

**Reconstructed Prompt**
```text
Align the desktop navbar container with the main page grid (max-w-7xl px-4 sm:px-10 md:px-14).
Restore the property subtitle (Entire serviced apartment in Candolim, India · 3 guests · 1 bedroom · 1 bed · 1 bathroom) directly beneath the main title in PropertyHeader, and remove duplicate subtitle blocks in the body layout.
```

**Implementation Details**  
- Standardized container constraints across `Navbar.tsx`, `StickySubNav.tsx`, and `page.tsx` using a consistent wrapper utility (`max-w-7xl mx-auto px-4 sm:px-10 md:px-14`).
- Updated `PropertyHeader.tsx` to render property type and guest capacity directly beneath the primary `h1` element.
- Removed the duplicate property subtitle block previously rendered in the left column.

**Verification & Results**  
- Inspected rendered DOM; confirmed the navbar logo, listing title, and hero photo grid share the same vertical grid alignment.
- Prerendering build succeeded with zero structural warnings.

---

#### Prompt 3 — Overview Cards & Badge Visual Refinement

**Objective**  
Refine the Guest Favourite banner and promotional discount banner to match target Airbnb design specifications.

**Reconstructed Prompt**
```text
Update GuestFavouriteBanner to use a circular gold star medal badge instead of SVG laurel curves.
Style PromoBanner with a soft mint-green background and border, and place it at the top of the left column.
```

**Implementation Details**  
- Refactored `GuestFavouriteBanner.tsx` to display a rounded star medal badge, rating score (4.95), and review count with standardized spacing.
- Restyled `PromoBanner.tsx` with light mint-green background and border tokens, wiring a functional discount toggle button.
- Reordered `page.tsx` left-column layout to place the promotional banner at the top.

**Verification & Results**  
- Validated component styling and responsiveness across desktop and mobile widths.
- Build compiled with zero errors.

---

#### Prompt 4 — Workspace Hygiene & Artifact Cleanup

**Objective**  
Remove accumulated Chrome debugging profiles and generated verification screenshots from the workspace while safeguarding all application source code, assets, and project configuration.

**Prompt Given to Antigravity**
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

**Implementation Details**  
- Executed codebase searches via ripgrep to ensure no `.png` files in the root were referenced in source code or stylesheets.
- Removed 12 temporary `.chrome-temp-*` user directories.
- Removed 24 temporary `.png` screenshot files from the workspace root.
- Preserved all source directories, configuration files, and image assets (including `Airbnb_Logo_2.webp`).

**Verification & Results**  
- Workspace audit confirmed root directory contains only core repository assets (`backend/`, `frontend/`, `docs/`, `package.json`, `.gitignore`, `README.md`, `Airbnb_Logo_2.webp`).
- Executed `npm.cmd run build`; confirmed compilation remained clean with no missing asset dependencies.

---

#### Prompt 5 — Navigation Cleanup: Footer Column Removal

**Objective**  
Remove multi-column navigation links and horizontal dividers from the footer while preserving the bottom legal notices and localization controls.

**Prompt Given to Antigravity**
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

**Implementation Details**  
- Deleted the 3-column link grid (Support, Hosting, Airbnb) and preceding divider element from `Footer.tsx`.
- Retained copyright text, legal links, language/currency selectors, and social media icons in the bottom bar with balanced padding.

**Verification & Results**  
- Executed `npm.cmd run build`; verified successful compilation.
- Checked DOM rendering to ensure proper spacing around the legal bar.

---

#### Prompt 6 — Layout Streamlining: Complete Footer Removal

**Objective**  
Completely remove the footer so the listing page terminates cleanly after the "More stays nearby" section, aligning with the reference application design.

**Prompt Given to Antigravity**
```text
remove footer also
```

**Implementation Details**  
- Removed the `<Footer />` component call and import statement from `frontend/src/app/page.tsx`.
- Set `frontend/src/components/layout/Footer.tsx` to return `null` to avoid dead references.

**Verification & Results**  
- Executed `npm.cmd run build`; build succeeded in 4.6 seconds with zero errors.
- Verified in browser viewports that page content terminates directly after the recommendation carousel.

---

#### Prompt 7 — Asset Correction & Brand Mark Alignment

**Objective**  
Resolve a broken 404 image link on the "Coastal Sunset Penthouse with Terrace" card in the recommendation carousel, and translate the Airbnb brand logo approximately 1 inch (90–100px) further left.

**Prompt Given to Antigravity**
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

**Implementation Details**  
- Tested the existing Unsplash URL for card `nearby-6` via HTTP HEAD request, confirming a 404 status. Replaced it with an active, high-resolution architectural image, verified with HTTP 200 status.
- Added an inline `onError` fallback on the carousel image element to automatically substitute a verified fallback image if network failures occur.
- Applied `-translate-x-[96px]` (96px = 1 inch at 96 CSS DPI) to the logo element in `Navbar.tsx`, preserving the centered position of the search capsule and right-side controls.

**Verification & Results**  
- Verified replacement image URL via `curl.exe -I` (returned HTTP 200 OK).
- Executed `npm.cmd run build`; compilation succeeded with zero errors.
- Verified frontend response at `http://localhost:3000` (HTTP 200 OK).

---

### 6. Key Engineering Decisions

#### 1. Windows PowerShell Toolchain Interoperability
- **Context:** Executing npm scripts directly in Windows PowerShell can trigger script execution policy blocks (`PSSecurityException`).
- **Decision:** Executed npm operations through `npm.cmd` rather than `npm`. This bypassed PowerShell script restrictions without requiring system-wide execution policy modifications.

#### 2. Isolated CSS Translation vs. Grid Restructuring
- **Context:** Moving the navbar brand mark 90–100px left without shifting the centered search capsule or right-side user controls.
- **Decision:** Applied a targeted CSS transform (`-translate-x-[96px]`) directly to the brand mark container rather than changing grid column proportions or adding asymmetric padding. This left the responsive 3-column layout unaffected.

#### 3. Defensive Image Loading Strategy
- **Context:** External CDN-hosted images can experience 404 errors or upstream removal, resulting in broken image icons.
- **Decision:** Validated image endpoints with HTTP HEAD requests during development and added client-side `onError` fallback handlers to swap in a backup asset automatically if loading fails.

#### 4. Decoupled State with Local Hydration Cache
- **Context:** Direct dependence on live API responses during initial load creates risk of layout shifts or empty states during server cold starts.
- **Decision:** Bundled a local static dataset (`initialListing.ts`) for instant initial hydration, then asynchronously synchronized live data and dynamic price calculations with the Express API.

---

### 7. Project Status & Verification Summary

| Verification Dimension | Target / Focus | Documented Verification Result | Status |
| :--- | :--- | :--- | :--- |
| **Workspace Hygiene** | Remove temporary artifacts | 12 Chrome debugging directories and 24 screenshot files removed | Verified |
| **Backend REST API** | Port 5000 health endpoint | `GET /api/health` returned HTTP 200 `{ status: "ok" }` | Verified |
| **Frontend Web Client** | Port 3000 HTTP response | `GET /` returned HTTP 200 with HTML payload | Verified |
| **Production Build** | `npm.cmd run build` (Turbopack) | Zero TypeScript compiler errors; build succeeded (~4.5s) | Verified |
| **Route Compilation** | Next.js App Router | Generated routes for `/` and `/_not-found` | Verified |
| **Carousel Image Health** | Nearby stay card image source | Replacement image verified via HTTP HEAD (200 OK); fallback handler added | Verified |
| **Layout Alignment** | Responsive container structure | Standardized `max-w-7xl` container constraints verified across headers and body | Verified |

---

### 8. Engineering Learnings & Takeaways

1. **Scoping Prompts with Explicit Negative Constraints:** Natural language instructions to AI agents require clear boundaries. Explicit negative constraints ("Do NOT modify Y") prevent unintended refactoring of working code.
2. **Automated Verification Loops:** Generative code output should be paired with systematic validation. Running `npm.cmd run build` and checking HTTP endpoints after each prompt provides an early verification check against build and runtime regressions.
3. **Defensive UI Engineering for External Assets:** Reliance on third-party URLs requires client-side resilience patterns, such as `onError` event handling and local fallback assets.
4. **Layout Decoupling via Localized Transforms:** Applying localized CSS transforms for visual adjustments avoids disrupting global container grids and maintains layout stability across viewports.

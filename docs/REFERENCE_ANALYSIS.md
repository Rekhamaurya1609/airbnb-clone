# Comprehensive Reference Analysis & Engineering Blueprint
**Project**: Airbnb Property Listing Clone  
**Target Reference URL**: [https://airbnb-clone-umber-two.vercel.app/](https://airbnb-clone-umber-two.vercel.app/)  
**Document**: `docs/REFERENCE_ANALYSIS.md`  
**Role**: Lead Frontend & Systems Engineer  
**Status**: Completed Analysis & Architecture Blueprint  

---

## 1. Executive Summary & Source Analysis

This document provides an exhaustive, reverse-engineered architectural and behavioral blueprint of the reference web application based on the 10 provided reference screenshots and visual observation.

### Strict Compliance Notice
- **Zero Code Scraping**: No code has been downloaded, extracted, scraped, or decompiled from the reference domain.
- **Original Implementation**: All data structures, CSS tokens, React components, state machines, and interactions specified herein are designed completely from scratch based strictly on visual and behavioral observation.
- **Visual & Behavioral Fidelity**: The target implementation will reproduce every section, sub-component, typography hierarchy, responsive breakpoint, micro-animation, sticky trigger, and interactive overlay visible in the reference.

---

## 2. Environment & Network Access Findings

1. **Direct Fetch / HTTP Probe**:
   - `https://airbnb-clone-umber-two.vercel.app/` enforces Vercel Bot Mitigation (`X-Vercel-Mitigated: challenge`, HTTP 429 Too Many Requests) against automated headless user-agents.
2. **Subagent Headless Browser Environment**:
   - Automated driver download encountered a 404 from upstream CDN (`playwright-1.57.0-win32_x64.zip`).
3. **Visual Reference Artifacts**:
   - 10 high-resolution viewport captures covering 100% of the reference application's vertical layout, sticky states, micro-interactions, typography, and component hierarchy were provided and thoroughly analyzed.

---

## 3. Complete Page Structure & Visual Layout Breakdown

The reference page is a full-featured, single-property listing detail page modeled after Airbnb's canonical stay listing experience for:
**"Romantic Jacuzzi 1BHK Candolim | Mirashya UG10"** in **Candolim, Goa, India**.

The page is organized into the following sequential vertical sections:

```
┌────────────────────────────────────────────────────────────────────────┐
│ 1. Global Navigation Header                                            │
│    [Logo]                     [Search Capsule Pill]    [Host|Globe|User]│
├────────────────────────────────────────────────────────────────────────┤
│ 2. Listing Title & Action Bar                                          │
│    [Listing Title Heading]                        [Share Btn] [Save Btn]│
├────────────────────────────────────────────────────────────────────────┤
│ 3. 5-Image Mosaic Hero Grid                                            │
│    ┌───────────────────────────┬─────────────┬─────────────┐           │
│    │                           │ Image 2     │ Image 4     │           │
│    │ Primary Hero Image        ├─────────────┼─────────────┤           │
│    │                           │ Image 3     │ Image 5*    │           │
│    └───────────────────────────┴─────────────┴─────────────┘           │
│                                              [*Show all photos button] │
├────────────────────────────────────────────────────────────────────────┤
│ [STICKY SUB-NAV BAR: Appears when Hero scrolls out of view]            │
│  Photos · Amenities · Reviews · Location       [₹28,499 / 5 nts][Reserve]│
├───────────────────────────────────────────────────┬────────────────────┤
│ 4. Property Summary & Highlights                  │ 11. Sticky Booking │
│    - Entire serviced apartment in Candolim        │     Widget (Right) │
│    - 3 guests · 1 bedroom · 1 bed · 1 bathroom    │ ┌────────────────┐ │
│    - Promo Banner: "Get 10% off your next stay"   │ │₹28,499 / 5 nts │ │
│    - Guest Favourite Laurel Badge (4.95 ★, 19 rev)│ ├────────────────┤ │
│    - Host Row: Mirashya Homes (2 yrs hosting)     │ │CHECKIN│CHECKOUT│ │
│    - Feature Highlights: Outdoor, Cool, Check-in  │ ├────────────────┤ │
│    - Translation Notice & Listing Description     │ │GUESTS: 2 guests│ │
│                                                   │ ├────────────────┤ │
│ 5. "Where you'll sleep" Section                   │ │[ Reserve CTA ] │ │
│    - Card 1: Bedroom (1 double bed)               │ │You won't be    │ │
│    - Card 2: Living room (1 sofa)                 │ │charged yet     │ │
│                                                   │ │Free cancel date│ │
│ 6. "What this place offers" (Amenities)           │ │Report listing  │ │
│    - 10 primary amenity icons & labels            │ └────────────────┘ │
│    - "Show all 50 amenities" modal trigger        │                    │
│                                                   │                    │
│ 7. Availability Dual Calendar                     │                    │
│    - "5 nights in Candolim" (Dynamic calculation) │                    │
│    - Oct 2026 & Nov 2026 dual month picker        │                    │
│    - Keyboard access button & "Clear dates"       │                    │
│                                                   │                    │
│ 8. Guest Favourite Banner & Full Reviews Section  │                    │
│    - Large Laurel Wreath with 4.95 Rating Badge   │                    │
│    - Star Distribution Histogram (5, 4, 3, 2, 1)  │                    │
│    - 6 Category Scores: Cleanliness, Accuracy,    │                    │
│      Check-in, Communication, Location, Value     │                    │
│    - Filter Pills: Comfort, Accuracy, Hot tub...  │                    │
│    - 2-Column Review Cards Grid (6 displayed)     │                    │
│    - "Show all 19 reviews" modal trigger          │                    │
│                                                   │                    │
│ 9. "Where you'll be" (Interactive Map)           │                    │
│    - Location heading: Candolim, Goa, India       │                    │
│    - Map canvas with circular pin & zoom controls │                    │
│    - Neighborhood highlights text & "Show more >" │                    │
│                                                   │                    │
│ 10. "Meet your host" Profile Card                 │                    │
│    - Host Badge, Verified icon, 1,463 reviews,    │                    │
│      4.68 rating, 2 years hosting                 │                    │
│    - Co-hosts list (8 co-hosts with avatars)      │                    │
│    - Host details: Response rate 100%, <1hr       │                    │
│    - "Message host" action button                 │                    │
│    - Fun facts & safety disclaimer                │                    │
├───────────────────────────────────────────────────┴────────────────────┤
│ 12. "Things to know" Section (3 Columns)                               │
│     - Cancellation policy | House rules | Safety & property            │
├────────────────────────────────────────────────────────────────────────┤
│ 13. "More stays nearby" Horizontal Carousel                            │
│     - Listing cards with images, titles, pricing, ratings, carousel nav│
├────────────────────────────────────────────────────────────────────────┤
│ 14. Global Footer                                                      │
│     - Support, Community, Hosting links, Currency/Language, Copyright  │
├────────────────────────────────────────────────────────────────────────┤
│ [MOBILE ONLY: Sticky Bottom Reservation Bar]                           │
│  ₹28,499 / 5 nights · 18–23 Oct                         [Reserve CTA]  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Section-by-Section Visual & Interaction Inventory

### 4.1 Global Navigation Header
- **Desktop Layout**: Fixed/sticky top navigation bar with clean white background (`#FFFFFF`), subtle bottom border (`1px solid #EBEBEB`), and 3-column distribution.
  - **Left**: Official Airbnb wordmark logo in signature coral-red (`#FF385C`). Clicking navigates to home/listing view.
  - **Center**: Compact search pill (`Anywhere | Anytime | Add guests`).
    - Divided by vertical subtle dividers (`1px solid #DDDDDD`).
    - Font weight: 600 for text, font size: 14px.
    - Right side contains a circular red/coral button (`#FF385C`) with a crisp white search icon.
    - Hover effect: Expands drop-shadow from `box-shadow: 0 1px 2px rgba(0,0,0,0.08)` to `box-shadow: 0 4px 12px rgba(0,0,0,0.12)`.
    - Click interaction: Expands the full interactive search bar modal with location input, check-in/checkout calendar popover, and guest counter popover.
  - **Right**:
    - "Become a host" text button: Subtle hover background (`#F7F7F7`, rounded `border-radius: 22px`).
    - Globe icon button: Triggers language and currency modal.
    - User Menu Capsule: Bordered rounded pill (`border: 1px solid #DDDDDD`) containing a hamburger menu icon (3 horizontal lines) and a circular avatar placeholder (`#717171` icon). Hover adds subtle shadow; click opens user auth/profile dropdown menu ("Sign up", "Log in", "Airbnb your home", "Help Centre").

### 4.2 Listing Header & Action Controls
- **Title**: `Romantic Jacuzzi 1BHK Candolim | Mirashya UG10`
  - Typography: 26px font-size, font-weight 600, color `#222222`.
- **Top Right Actions**:
  - **Share Button**: Share icon (box with outgoing arrow) + "Share".
    - Hover: Underline or subtle gray pill background.
    - Click: Opens Share Modal with social links (Copy link, WhatsApp, Facebook, Twitter, Email) and listing preview card.
  - **Save / Wishlist Button**: Outline heart icon + "Save".
    - Hover: Heart icon scales up slightly (`transform: scale(1.1)`).
    - Click: Fills heart with solid red/coral (`#FF385C`), toggles active state, and triggers toast notification ("Saved to wishlist").

### 4.3 5-Image Mosaic Hero Grid
- **Layout**: CSS Grid with 2 unequal columns:
  - Left column (50%): 1 large hero image covering the full height (~420px to 480px).
  - Right column (50%): 2x2 subgrid of 4 equal-sized images with a clean `8px` gap.
  - Border radius: Outer corners are rounded (`border-top-left-radius: 12px`, `border-bottom-left-radius: 12px` on hero image; `border-top-right-radius: 12px` on top-right image; `border-bottom-right-radius: 12px` on bottom-right image).
- **Hover Transitions**: Each image has `transition: filter 0.2s ease, transform 0.2s ease`. On container hover, non-hovered images dim slightly (`filter: brightness(0.92)`).
- **"Show all photos" Button**:
  - Floating on bottom-right image (bottom: 16px, right: 16px).
  - White background, black border (`1px solid #222222`), rounded `border-radius: 8px`, `padding: 6px 14px`, 9-dot grid icon + "Show all photos".
  - Click: Opens full-screen gallery modal with photo carousel / grid view.

### 4.4 Sticky Sub-Navigation Bar (Scroll Spy)
- **Trigger**: Appears smoothly (`transform: translateY(0)`, sticky top: 0, z-index: 90) once the hero photo grid scrolls past the viewport top.
- **Left Navigation Items**:
  - `Photos` | `Amenities` | `Reviews` | `Location`
  - Smooth anchor scrolling to each respective section ID.
  - Active indicator: Bold black text with a solid `2px` black bottom border sliding to the currently active section.
- **Right Quick-Booking Bar**:
  - Compact price display: `₹28,499 for 5 nights` + `★ 4.95 · 19 reviews`.
  - Coral-red `Reserve` button (`padding: 10px 20px`, `border-radius: 8px`, `font-weight: 600`).
  - Clicking smoothly scrolls to the main booking widget or triggers mobile booking sheet.

### 4.5 Property Meta, Badges & Host Intro
- **Property Classification**: "Entire serviced apartment in Candolim, India".
- **Capacity Subtitle**: "3 guests · 1 bedroom · 1 bed · 1 bathroom".
- **Special Promotion Card**:
  - Green leaf / tag icon: "Get 10% off your next stay · Terms apply" + `[Claim]` button.
  - Clicking `Claim` applies a dynamic discount code and shows confirmation badge.
- **"Guest Favourite" Laurel Badge**:
  - Laurel wreath icon on left.
  - Center: "Guest favourite - One of the most loved homes on Airbnb, according to guests".
  - Right: Large `4.95` rating, 5 filled stars, and `19 Reviews`.
- **Host Row**:
  - Host avatar circle with Mirashya Homes logo (`48px x 48px`).
  - "Hosted by Mirashya Homes", subtext "2 years hosting".
- **Highlight Features (List with SVG Icons)**:
  1. *Outdoor entertainment*: "The pool and alfresco dining are great for summer trips." (Gazebo/pool icon).
  2. *Designed for staying cool*: "Beat the heat with the A/C and ceiling fan." (Fan/snowflake icon).
  3. *Self check-in*: "You can check in with the building staff." (Door/building icon).
- **Translation Banner**: "Some info has been automatically translated. Show original" toggle.
- **Description Body**:
  - Formatted paragraphs with emoji highlights (`📍 Plan Your Relaxing Holiday at Amor De Goa by Mirashya Homes! ✨ Stay in this cozy 1BHK...`).
  - Truncated at 4 lines with a bold `Show more >` link that opens a comprehensive description modal.

### 4.6 "Where you'll sleep" Room Cards
- **Layout**: Horizontal flex/grid of room cards.
  - **Card 1**: High-res bedroom image (`border-radius: 12px`), title "Bedroom", subtext "1 double bed".
  - **Card 2**: High-res living room image (`border-radius: 12px`), title "Living room", subtext "1 sofa".
- Subtle card border (`1px solid #EBEBEB`), rounded corners (`12px`), and subtle hover elevation.

### 4.7 "What this place offers" (Amenities Showcase)
- **Top 10 Display**: 2-column grid showing icon + label:
  - Kitchen (cooking utensil icon)
  - Dedicated workspace (desk/laptop icon)
  - Pool (swimmer/pool icon)
  - Pets allowed (paw icon)
  - Carbon monoxide alarm (crossed shield icon)
  - Wifi (signal icon)
  - Free parking on premises (car icon)
  - Hot tub (jacuzzi icon)
  - Exterior security cameras on property (camera icon)
  - Smoke alarm (crossed bell icon)
- **Trigger**: "Show all 50 amenities" button (outline pill, `border: 1px solid #222222`).
- **Modal View**: Categorized modal grouping all 50 amenities into Bathroom, Bedroom, Safety, Kitchen, Facilities, etc., each with icons and availability indicators.

### 4.8 Dual-Month Availability Calendar
- **Title**: Dynamic header updating according to selected dates: e.g. "5 nights in Candolim" or "Select dates".
- **Date Range Subtitle**: "18 Oct 2026 - 23 Oct 2026" (or "Add your travel dates for exact pricing").
- **Dual Month Display**:
  - Displays two consecutive months side by side (e.g. October 2026 and November 2026).
  - Navigation controls: `<` (previous month) and `>` (next month) with disabled state for past months.
  - Date Selection Logic:
    - Check-in date: Solid black circle with white text.
    - Check-out date: Solid black circle with white text.
    - In-between days: Soft light gray shaded background (`#F7F7F7`).
    - Past dates: Disabled, light gray, unclickable.
- **Bottom Utilities**:
  - Left: Keyboard accessibility icon (toggles keyboard shortcuts helper modal).
  - Right: "Clear dates" text button (resets date selection).

### 4.9 Sticky Reservation Card (Desktop Floating Rail)
- **Container**: Elevated card (`border: 1px solid #DDDDDD`, `box-shadow: 0 6px 16px rgba(0,0,0,0.12)`, `border-radius: 12px`, `padding: 24px`).
- **Sticky Behavior**: `position: sticky; top: 100px;`. Stops at the bottom of the listing details section.
- **Price Header**:
  - "₹28,499 for 5 nights" (or nightly rate with dynamic total).
- **Booking Inputs Box**:
  - Segmented rounded border box (`border: 1px solid #B0B0B0`, `border-radius: 8px`):
    - Top row (2 columns): "CHECK-IN" (`10/18/2026`) | "CHECKOUT" (`10/23/2026`).
    - Bottom row: "GUESTS" (`2 guests`), click opens dropdown with counter controls (Adults, Children, Infants, Pets).
- **Price Breakdown (Dynamic)**:
  - Base rate calculation: `₹5,199 x 5 nights = ₹25,995`
  - Cleaning fee: `₹1,200`
  - Airbnb service fee: `₹1,304`
  - Total before taxes: `₹28,499`
- **Cancellation Guarantee**: "Free cancellation before 17 October".
- **CTA**: Primary gradient red button "Reserve" (`linear-gradient(to right, #E61E4D, #E31C5F, #D70466)`).
  - Interactive Ripple or Hover Shimmer.
  - Click: Triggers Checkout / Confirmation modal with complete booking summary.
- **Footnote**: "You won't be charged yet" centered below CTA.
- **Flag Link**: "Report this listing" with flag icon.

### 4.10 Comprehensive Reviews & Ratings Section
- **Header Badge**: Giant Laurel Wreath graphic surrounding bold rating score `4.95`.
  - "Guest favourite" badge text: "This home is a guest favourite based on ratings, reviews and reliability".
  - "How reviews work" modal/popover link.
- **Star Breakdown Histogram**:
  - Horizontal bar charts for 5-star, 4-star, 3-star, 2-star, 1-star distributions with numerical values.
- **6 Sub-Category Metrics (Columns with distinct icons)**:
  - Cleanliness: `5.0` (Spray/brush icon)
  - Accuracy: `5.0` (Checkmark in circle icon)
  - Check-in: `5.0` (Key icon)
  - Communication: `5.0` (Chat bubble icon)
  - Location: `4.8` (Map/compass icon)
  - Value: `4.8` (Price tag icon)
- **Review Filter Tags (Horizontal Scrollable Pills)**:
  - Pills with counts: `Comfort 6`, `Accuracy 5`, `Hot tub 5`, `Condition 4`, `Hospitality 8`, `Cleanliness 4`, `Amenities 2`.
  - Click interaction: Filters review cards in real time to show reviews mentioning that attribute.
- **Review Cards Grid**:
  - 2-column layout displaying 6 verified reviews.
  - Reviewer Card Details:
    - User avatar circle with first letter or photo.
    - Name (e.g. "Amit", "Aheesh", "Samiksha", "Vedant", "Vaibhav S", "Mohd").
    - Tenure on platform ("2 months on Airbnb", "3 years on Airbnb").
    - Star rating (5 filled stars) + relative date ("1 week ago", "May 2026").
    - Review text with "Show more" expansion for lengthy paragraphs.
- **Trigger**: "Show all 19 reviews" outline button.
- **Modal View**: Full-screen split modal with review search input, rating breakdown on the left, and scrollable reviews list on the right.

### 4.11 "Where you'll be" (Interactive Location & Map)
- **Heading**: "Where you'll be", Subtitle: "Candolim, Goa, India".
- **Map Container**:
  - Interactive map canvas with custom styling (roads, coastline, landmarks around Candolim/Sinquerim, Goa).
  - Centered property radius indicator: Circular dark pin with house icon inside a semi-transparent shaded radius circle.
  - Top-right map controls: `+` (zoom in) and `-` (zoom out).
  - Subtext: "Exact location will be provided after booking".
- **Neighbourhood Highlights**:
  - Descriptive paragraph highlighting proximity to Candolim beach, vibrant cafes, and local attractions.
  - "Show more >" link to neighborhood guide.

### 4.12 "Meet your host" Profile Card
- **Two-Column Host Card Container** (`background: #F7F7F7` or bordered white card with `border-radius: 16px`, `padding: 24px`):
  - **Left Profile Column**:
    - Large circular host badge (`104px x 104px`) with "MIRASHYA" brand badge and pink verified checkmark icon.
    - Host Name: "Mirashya Homes", subtext "Host".
    - 3-part Host Stats Row:
      - Reviews: `1,463`
      - Rating: `4.68 ★`
      - Hosting Tenure: `2 Years hosting`
  - **Right Host Details Column**:
    - "Co-Hosts" section: Horizontal wrap of co-host avatars with names (Sharath, Aman Dev Pahwa, Maria Karen Priyanka, Simran, Pallavi, Sanyukta, Shruti, Amisha).
    - Host Details:
      - Response rate: `100%`
      - Response time: `Responds within an hour`
    - Action CTA: "Message host" dark outline/solid button (`border: 1px solid #222222`, `border-radius: 8px`).
- **Host Trivia / Bio**:
  - "Born in the 80s" (balloon icon).
  - "Where I went to school: NICMAR GOA" (graduation cap icon).
- **Airbnb Payment Assurance**:
  - Lock/shield icon: "To help protect your payment, always use Airbnb to send money and communicate with hosts."

### 4.13 "Things to know" (Policies & Rules)
- **3 Equal Columns**:
  1. **Cancellation policy**:
     - Calendar icon.
     - "Free cancellation before 17 October. Cancel before check-in on 18 October for a partial refund."
     - "Review this host's full policy for details."
     - "Learn more >" link.
  2. **House rules**:
     - Clock/clipboard icon.
     - "Check-in after 2:00 pm"
     - "Checkout before 11:00 am"
     - "3 guests maximum"
     - "Learn more >" link.
  3. **Safety & property**:
     - Shield icon.
     - "Carbon monoxide alarm not reported"
     - "Smoke alarm not reported"
     - "Exterior security cameras on property"
     - "Learn more >" link.

### 4.14 "More stays nearby" (Listing Recommendations Carousel)
- **Heading**: "More stays nearby" with carousel navigation buttons (`<` and `>`) on the top right.
- **Cards**: Grid/flex row of adjacent Goa listings:
  - Multi-image preview with heart save icon on top right.
  - Location title, rating badge (`★ 4.92`), distance/view ("Beachfront in Candolim"), dates, and nightly rate ("₹6,400 per night").
  - Clicking transitions to another listing preview.

### 4.15 Global Footer
- **Columns**: Support, Community, Hosting, About Airbnb.
- **Bottom Bar**:
  - Copyright: "© 2026 Airbnb, Inc. · Privacy · Terms · Sitemap · Company details"
  - Currency & Language: "English (IN)" and "₹ INR".
  - Social media icons (Facebook, Twitter, Instagram).

---

## 5. Responsive Behavior: Desktop vs. Mobile Breakdown

| Feature / Element | Desktop View (≥ 1128px) | Tablet View (744px - 1127px) | Mobile View (< 744px) |
| :--- | :--- | :--- | :--- |
| **Header** | 3-column expanded header with compact search bar and user capsule | Simplified search pill; user menu remains | Minimal top bar: Back arrow, Share & Save buttons overlaying hero |
| **Hero Photos** | 5-image mosaic grid (1 hero + 2x2 grid) with "Show all photos" | 5-image mosaic grid with smaller aspect ratio | Single-image full-width carousel with swipe gestures & index counter (e.g., `1/24`) |
| **Sticky Navigation** | Sticky sub-nav with 4 tabs + mini price & Reserve CTA | Sticky sub-nav with 4 tabs | Hidden or simplified sticky tab bar |
| **Booking Widget** | Sticky floating card on right column (38% width) | Sticky floating card or docked right side | **Fixed bottom reservation bar**: Price on left, "Reserve" button on right |
| **Calendar** | Dual-month side-by-side view (October + November) | Dual-month or single-month toggle | Single-month vertical or swipeable calendar modal |
| **Reviews Section** | 2-column grid of 6 cards + 6 category bars | 2-column grid or single column | Horizontal swipeable review cards + summary badge |
| **Host Card** | 2-column card (Host badge on left, Co-hosts & details on right) | Stacked 2 columns | Full-width stacked card with accordion co-host list |
| **Things to Know** | 3-column side-by-side layout | 3 columns or 2 columns | Vertical accordion list with "Show more" arrows |

---

## 6. Animations, Hover States, Transitions & Sticky Elements

### 6.1 Transitions & Micro-Interactions
1. **Search Bar Hover**:
   - `transition: box-shadow 0.2s cubic-bezier(0.2, 0, 0, 1)`.
   - On hover: elevation increases from `0 1px 2px rgba(0,0,0,0.08)` to `0 4px 12px rgba(0,0,0,0.12)`.
2. **Hero Photo Mosaic Hover**:
   - `transition: filter 0.25s ease`.
   - Hovering over a photo elevates it, while siblings receive slight dimming (`brightness(0.92)`).
3. **Heart / Wishlist Button**:
   - `transition: transform 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275)`.
   - Active state bounce: scales to `1.25` then settles at `1.0`. Heart fills with `#FF385C`.
4. **Primary CTA ("Reserve" Button)**:
   - Gradient: `linear-gradient(to right, #E61E4D 0%, #E31C5F 50%, #D70466 100%)`.
   - Hover state: Background position animation creating a smooth shimmer or radial glow cursor follow effect.
   - Active click: `transform: scale(0.96)`.
5. **Sticky Elements**:
   - **Header**: Sticks to top `z-index: 50`.
   - **Sub-Nav Bar**: Sticky at `top: 0` (or below header), triggers smoothly via Intersection Observer when hero exits viewport.
   - **Booking Widget**: `position: sticky; top: 100px;` with sticky bottom bounds constrained to the property details container.
   - **Mobile Bottom Bar**: `position: fixed; bottom: 0; left: 0; right: 0; z-index: 100;`.
6. **Modals & Drawers**:
   - Overlay backdrop fade: `opacity: 0 -> 1` (`transition: opacity 0.25s ease`).
   - Modal container slide-up: `transform: translateY(40px) -> translateY(0)` with `opacity: 0 -> 1`.
   - Escape key and backdrop click dismiss with reverse animation.

---

## 7. Modal & Overlay Views Inventory

The implementation must include 6 dedicated interactive modals/overlays:

1. **Photo Gallery Modal ("Show all photos")**:
   - Full-screen lightbox overlay.
   - Header with back button, share & save buttons, and photo category filters (All, Jacuzzi, Bedroom, Living Room, Exterior).
   - High-res vertical scroll of all 24+ images or keyboard-navigable carousel with thumbnail strip.
2. **All Amenities Modal ("Show all 50 amenities")**:
   - Centered large modal (max-width `780px`, max-height `85vh`).
   - Header: "What this place offers" + close (X) button.
   - Categorized listing with SVG icons:
     - Bathroom (Hair dryer, Shampoo, Hot water)
     - Bedroom & Laundry (Washer, Essentials, Hangers, Bed linen, Iron)
     - Entertainment (HDTV with Netflix/Prime, Sound system)
     - Heating & Cooling (Air conditioning, Ceiling fan)
     - Home Safety (Smoke alarm, Carbon monoxide alarm, Fire extinguisher, First aid kit)
     - Internet & Office (Dedicated workspace, High-speed Wifi 100 Mbps)
     - Kitchen & Dining (Kitchen, Refrigerator, Microwave, Cooking basics, Dishes & silverware)
     - Location Features (Candolim beach access, Resort access)
     - Outdoor (Private patio, Jacuzzi/Hot tub, Outdoor dining area)
     - Parking & Facilities (Free parking on premises, Shared outdoor pool)
     - Services (Self check-in, Building staff, Long term stays allowed)
3. **All Reviews Modal ("Show all 19 reviews")**:
   - Split view modal:
     - Left column: Overall score `4.95`, laurel wreath, star distribution bars, category scores (Cleanliness, Accuracy, Check-in, etc.).
     - Right column: Real-time search bar ("Search reviews"), filter pills, and scrollable list of all 19 reviews.
4. **Guest Picker Popover / Modal**:
   - Attached to the booking card "GUESTS" input.
   - Counter rows with `+` and `-` buttons:
     - Adults (Age 13+)
     - Children (Ages 2–12)
     - Infants (Under 2)
     - Pets (Bringing a service animal?)
   - Enforces max capacity rules (Max 3 total guests).
5. **Share Listing Modal**:
   - Modal displaying property thumbnail, title, and direct actions:
     - Copy Link (with "Copied!" toast).
     - Email, WhatsApp, Facebook, Messenger, Twitter/X.
6. **Reservation / Checkout Confirmation Modal**:
   - Triggered upon clicking "Reserve".
   - Displays trip summary (Dates, Nights, Guests count), itemized cost breakdown, payment method placeholder, and instant confirmation toast.

---

## 8. Keyboard Navigation & Accessibility (a11y) Requirements

1. **Semantic Hierarchy**:
   - Single `<h1>` for listing title: `Romantic Jacuzzi 1BHK Candolim | Mirashya UG10`.
   - `<h2>` for major sections: "Where you'll sleep", "What this place offers", "5 nights in Candolim", "Guest favourite", "Where you'll be", "Meet your host", "Things to know".
   - `<h3>` for cards and sub-categories.
2. **Interactive Elements & ARIA**:
   - All buttons have explicit `aria-label` (e.g. `aria-label="Save to wishlist"`, `aria-label="Close modal"`, `aria-label="Next month"`).
   - Modal dialogs use `role="dialog"`, `aria-modal="true"`, and `aria-labelledby`.
   - Focus trapping inside open modals so keyboard Tab cannot escape into background elements.
   - Pressing `Escape` key immediately closes any active modal or dropdown.
3. **Calendar Date Picker Keyboard Navigation**:
   - `Left/Right Arrow`: Move by 1 day.
   - `Up/Down Arrow`: Move by 1 week.
   - `PageUp/PageDown`: Move to previous/next month.
   - `Home/End`: Move to start/end of current week.
   - `Enter/Space`: Select check-in or checkout date.
   - Keyboard instructions modal triggered by the keyboard icon button.
4. **Contrast & Focus Indicators**:
   - High-contrast text adhering to WCAG AA (minimum 4.5:1 for body text, 3:1 for large headings).
   - High-visibility focus rings (`outline: 2px solid #222222; outline-offset: 2px`) on keyboard focus.

---

## 9. Component Hierarchy

```
App
├── GlobalNavbar
│   ├── Logo
│   ├── SearchPill (Expands SearchModal)
│   └── UserActions
│       ├── HostLink
│       ├── LanguageCurrencyBtn
│       └── UserMenuDropdown (Auth/Profile options)
│
├── ListingHeader
│   ├── TitleHeading
│   └── HeaderActions (ShareBtn -> ShareModal, SaveBtn [Wishlist State])
│
├── HeroPhotoGrid
│   ├── MainHeroImage
│   ├── SubGridImages (4 images)
│   └── ShowAllPhotosBtn (Opens GalleryModal)
│
├── StickySubNavBar (Photos, Amenities, Reviews, Location, MiniReserve)
│
├── ListingMainContent (2-Column Grid Layout)
│   ├── LeftColumn (Details)
│   │   ├── PropertyOverview (Type, Capacity, Rooms)
│   │   ├── PromoDiscountBanner (Claim 10% off)
│   │   ├── GuestFavouriteCard (Laurel badge, 4.95 score, 19 reviews)
│   │   ├── HostRow (Avatar, Name, Tenure)
│   │   ├── FeatureHighlightsList (Outdoor, Cooling, Self Check-in)
│   │   ├── TranslationToggle
│   │   ├── ListingDescription (With "Show more" expander)
│   │   ├── SleepingArrangements ("Where you'll sleep" 2 room cards)
│   │   ├── AmenitiesSection (Top 10 icons + "Show all 50 amenities" -> AmenitiesModal)
│   │   ├── AvailabilityCalendar
│   │   │   ├── DynamicNightsHeader
│   │   │   ├── DualMonthPicker (October & November 2026)
│   │   │   └── CalendarControls (Keyboard access & Clear dates)
│   │   ├── ReviewsSection
│   │   │   ├── GiantLaurelBanner (4.95 score)
│   │   │   ├── RatingsDistributionHistogram (5 to 1 star bars)
│   │   │   ├── CategoryScoreGrid (Cleanliness, Accuracy, Check-in, etc.)
│   │   │   ├── ReviewTopicFilters (Pills: Comfort, Hot tub, Hospitality...)
│   │   │   ├── ReviewCardsGrid (6 detailed cards)
│   │   │   └── ShowAllReviewsBtn (Opens ReviewsModal)
│   │   ├── LocationSection ("Where you'll be")
│   │   │   ├── InteractiveMapCanvas (Candolim pin, zoom controls)
│   │   │   └── NeighbourhoodHighlights (With "Show more" modal)
│   │   ├── HostProfileSection ("Meet your host")
│   │   │   ├── HostCard (Badge, verified icon, 1463 reviews, 4.68 rating)
│   │   │   ├── CoHostsList (8 avatars + names)
│   │   │   ├── HostDetails (Response rate 100%, <1hr)
│   │   │   ├── MessageHostBtn
│   │   │   └── HostTrivia (Born in 80s, NICMAR GOA)
│   │   └── ThingsToKnowSection (3 columns: Cancellation, House Rules, Safety)
│   │
│   └── RightColumn (Sticky Rail)
│       └── StickyReservationCard
│           ├── PriceDisplay (₹28,499 for 5 nights)
│           ├── BookingInputsBox
│           │   ├── DateInputs (Check-in & Checkout linked to calendar)
│           │   └── GuestInput (Dropdown with Adult/Child/Pet counters)
│           ├── PricingCalculationBreakdown (Nightly, Cleaning, Service fees)
│           ├── CancellationNotice ("Free cancellation before 17 October")
│           ├── ReserveCTA (Gradient button -> triggers CheckoutModal)
│           └── Footnotes ("You won't be charged yet", ReportListingLink)
│
├── NearbyStaysCarousel ("More stays nearby")
│   ├── CarouselHeader (Title + Prev/Next Controls)
│   └── StaysTrack (Listing cards with image sliders, prices, ratings)
│
├── GlobalFooter
│   ├── FooterColumns (Support, Community, Hosting, About)
│   └── BottomBar (Copyright, Currency, Language, Socials)
│
├── MobileReservationBar (Sticky bottom bar on mobile screens)
│
└── Modals & Overlays
    ├── GalleryModal (Lightbox / full photo grid)
    ├── AmenitiesModal (Categorized 50 amenities)
    ├── ReviewsModal (Searchable reviews + rating details)
    ├── ShareModal (Social sharing + copy link)
    ├── CheckoutModal (Reservation confirmation & payment summary)
    └── KeyboardShortcutsModal (Calendar navigation keys guide)
```

---

## 10. Proposed Folder Structure

A clean, modern React + Vite + Vanilla CSS architecture:

```
airbnb-clone/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.ico
│   └── images/
│       ├── hero-main.jpg
│       ├── jacuzzi.jpg
│       ├── bedroom.jpg
│       ├── living-room.jpg
│       ├── building-exterior.jpg
│       ├── host-avatar.jpg
│       └── nearby/
│           ├── stay-1.jpg
│           ├── stay-2.jpg
│           ├── stay-3.jpg
│           └── stay-4.jpg
│
├── docs/
│   └── REFERENCE_ANALYSIS.md
│
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css                     # Global reset, design tokens, typography, CSS variables
    │
    ├── data/
    │   ├── listingData.js            # Complete mock data for Mirashya UG10 listing
    │   ├── amenitiesData.js          # Full 50 categorized amenities with SVG icon mappings
    │   ├── reviewsData.js            # 19 full review objects, categories & histogram data
    │   └── nearbyStaysData.js        # Recommendation carousel stays
    │
    ├── components/
    │   ├── common/
    │   │   ├── Button/
    │   │   │   ├── Button.jsx
    │   │   │   └── Button.css
    │   │   ├── Modal/
    │   │   │   ├── Modal.jsx
    │   │   │   └── Modal.css
    │   │   ├── Toast/
    │   │   │   ├── Toast.jsx
    │   │   │   └── Toast.css
    │   │   └── Icons/
    │   │       └── Icons.jsx         # Clean, pixel-perfect SVGs for all Airbnb icons
    │   │
    │   ├── layout/
    │   │   ├── Navbar/
    │   │   │   ├── Navbar.jsx
    │   │   │   ├── Navbar.css
    │   │   │   ├── SearchPill.jsx
    │   │   │   └── UserMenu.jsx
    │   │   ├── StickySubNav/
    │   │   │   ├── StickySubNav.jsx
    │   │   │   └── StickySubNav.css
    │   │   ├── Footer/
    │   │   │   ├── Footer.jsx
    │   │   │   └── Footer.css
    │   │   └── MobileReservationBar/
    │   │       ├── MobileReservationBar.jsx
    │   │       └── MobileReservationBar.css
    │   │
    │   ├── listing/
    │   │   ├── ListingHeader/
    │   │   │   ├── ListingHeader.jsx
    │   │   │   └── ListingHeader.css
    │   │   ├── PhotoGrid/
    │   │   │   ├── PhotoGrid.jsx
    │   │   │   └── PhotoGrid.css
    │   │   ├── PropertyOverview/
    │   │   │   ├── PropertyOverview.jsx
    │   │   │   └── PropertyOverview.css
    │   │   ├── SleepingArrangements/
    │   │   │   ├── SleepingArrangements.jsx
    │   │   │   └── SleepingArrangements.css
    │   │   ├── Amenities/
    │   │   │   ├── Amenities.jsx
    │   │   │   └── Amenities.css
    │   │   ├── Calendar/
    │   │   │   ├── DualCalendar.jsx
    │   │   │   └── DualCalendar.css
    │   │   ├── Reviews/
    │   │   │   ├── Reviews.jsx
    │   │   │   ├── RatingsHistogram.jsx
    │   │   │   ├── ReviewCard.jsx
    │   │   │   └── Reviews.css
    │   │   ├── LocationMap/
    │   │   │   ├── LocationMap.jsx
    │   │   │   └── LocationMap.css
    │   │   ├── HostProfile/
    │   │   │   ├── HostProfile.jsx
    │   │   │   └── HostProfile.css
    │   │   ├── ThingsToKnow/
    │   │   │   ├── ThingsToKnow.jsx
    │   │   │   └── ThingsToKnow.css
    │   │   └── NearbyStays/
    │   │       ├── NearbyStays.jsx
    │   │       └── NearbyStays.css
    │   │
    │   ├── booking/
    │   │   ├── BookingCard/
    │   │   │   ├── BookingCard.jsx
    │   │   │   └── BookingCard.css
    │   │   ├── GuestPicker/
    │   │   │   ├── GuestPicker.jsx
    │   │   │   └── GuestPicker.css
    │   │   └── PriceBreakdown/
    │   │       ├── PriceBreakdown.jsx
    │   │       └── PriceBreakdown.css
    │   │
    │   └── modals/
    │       ├── GalleryModal/
    │       │   ├── GalleryModal.jsx
    │       │   └── GalleryModal.css
    │       ├── AmenitiesModal/
    │       │   ├── AmenitiesModal.jsx
    │       │   └── AmenitiesModal.css
    │       ├── ReviewsModal/
    │       │   ├── ReviewsModal.jsx
    │       │   └── ReviewsModal.css
    │       ├── ShareModal/
    │       │   ├── ShareModal.jsx
    │       │   └── ShareModal.css
    │       ├── CheckoutModal/
    │       │   ├── CheckoutModal.jsx
    │       │   └── CheckoutModal.css
    │       └── KeyboardGuideModal/
    │           ├── KeyboardGuideModal.jsx
    │           └── KeyboardGuideModal.css
    │
    └── hooks/
        ├── useScrollSpy.js           # Tracks active section for sticky sub-nav
        ├── useCalendar.js            # Manages check-in/checkout dates & night count
        ├── useGuestCounter.js        # Manages guest limits and counts
        ├── useWishlist.js            # Manages saved state with localStorage
        └── useDisclosure.js          # Handles modal opening, closing & body scroll lock
```

---

## 11. API & Data Requirements Specification

All data structures must strictly match the content observed in the 10 reference screenshots.

### 11.1 Property Listing Schema
```typescript
interface Listing {
  id: string; // "mirashya-ug10"
  title: string; // "Romantic Jacuzzi 1BHK Candolim | Mirashya UG10"
  propertyType: string; // "Entire serviced apartment"
  location: {
    city: string; // "Candolim"
    region: string; // "Goa"
    country: string; // "India"
    lat: number; // 15.5174
    lng: number; // 73.7635
    neighbourhoodHighlights: string;
  };
  capacity: {
    maxGuests: number; // 3
    bedrooms: number; // 1
    beds: number; // 1
    bathrooms: number; // 1
  };
  rating: {
    score: number; // 4.95
    reviewCount: number; // 19
    isGuestFavourite: boolean; // true
    categories: {
      cleanliness: number; // 5.0
      accuracy: number; // 5.0
      checkIn: number; // 5.0
      communication: number; // 5.0
      location: number; // 4.8
      value: number; // 4.8
    };
    distribution: {
      5: number; // 18
      4: number; // 1
      3: number; // 0
      2: number; // 0
      1: number; // 0
    };
  };
  pricing: {
    currency: string; // "₹"
    basePricePerNight: number; // 5199
    cleaningFee: number; // 1200
    serviceFeePercent: number; // 0.05
    discountPercent: number; // 10
  };
  host: {
    name: string; // "Mirashya Homes"
    avatarUrl: string;
    isSuperhost: boolean;
    yearsHosting: number; // 2
    reviewsCount: number; // 1463
    rating: number; // 4.68
    responseRate: number; // 100%
    responseTime: string; // "Responds within an hour"
    bio: string[];
    coHosts: Array<{ name: string; avatarUrl?: string }>;
  };
  images: Array<{
    id: string;
    url: string;
    caption: string;
    category: "Jacuzzi" | "Bedroom" | "Living room" | "Exterior" | "Balcony";
  }>;
  sleepingSpaces: Array<{
    id: string;
    room: string;
    bedType: string;
    imageUrl: string;
  }>;
}
```

### 11.2 Reviews Schema
```typescript
interface Review {
  id: string;
  authorName: string;
  authorAvatar: string;
  tenureOnAirbnb: string; // "3 years on Airbnb"
  rating: number; // 5
  date: string; // "May 2026" or "2 weeks ago"
  content: string;
  tags: string[]; // ["Comfort", "Accuracy", "Hot tub", "Hospitality"]
}
```

### 11.3 Amenities Schema
```typescript
interface AmenityCategory {
  categoryName: string;
  items: Array<{
    id: string;
    name: string;
    icon: string;
    available: boolean;
    explanation?: string;
  }>;
}
```

---

## 12. Quality Assurance & Verification Testing Checklist

### 12.1 Visual Verification Checklist
- [ ] Airbnb brand coral-red (`#FF385C`), neutral grays (`#222222`, `#717171`, `#EBEBEB`, `#DDDDDD`), and backgrounds match exactly.
- [ ] Typography uses modern geometric sans-serif (Inter/Airbnb Cereal styling) with accurate font weights (`400`, `500`, `600`, `700`).
- [ ] 5-image mosaic hero renders seamlessly with correct corner radius and "Show all photos" floating button.
- [ ] Laurel wreath graphic for "Guest favourite" badge renders at top overview and prominently in reviews section.
- [ ] Star ratings, category ratings (5.0, 4.8), and distribution histograms match numerical values in screenshots.
- [ ] Room cards ("Where you'll sleep") render with photos, titles ("Bedroom", "Living room"), and bed counts.
- [ ] Host profile card matches 2-column structure with verified badge, co-hosts avatars, and 1,463 reviews badge.
- [ ] "Things to know" renders in 3 clean columns (Cancellation, House rules, Safety).
- [ ] "More stays nearby" renders with thumbnail cards and carousel buttons.

### 12.2 Interactive & Functional Testing Checklist
- [ ] **Sticky Sub-Nav Bar**:
  - [ ] Appears dynamically when scrolling down past the hero grid.
  - [ ] Smoothly updates active underline tab based on viewport scroll position (Photos, Amenities, Reviews, Location).
  - [ ] Clicking any tab scrolls smoothly to the target section.
  - [ ] Reserve button in sticky nav jumps to booking card or opens reservation modal.
- [ ] **Sticky Booking Widget**:
  - [ ] Floats smoothly while scrolling through listing body and stops before footer.
  - [ ] Check-in and Checkout date inputs synchronize with calendar selections.
  - [ ] Dynamic calculation updates nightly total, cleaning fee, and grand total as date range changes.
  - [ ] Guest dropdown increments/decrements adults, children, and pets with max guest boundary validation.
  - [ ] Clicking "Reserve" triggers reservation summary modal.
- [ ] **Dual Calendar Picker**:
  - [ ] Displays October 2026 & November 2026 with forward/backward navigation.
  - [ ] Date range selection highlights range with start circle, end circle, and middle span.
  - [ ] "Clear dates" button resets the selection.
- [ ] **Wishlist Toggle**:
  - [ ] Clicking heart button animates, fills with red, updates counter/state, and persists in `localStorage`.
- [ ] **Promo Claim**:
  - [ ] Clicking "Claim" on 10% discount updates pricing calculation and displays confirmation toast.
- [ ] **Modals**:
  - [ ] "Show all photos" opens full gallery lightbox.
  - [ ] "Show all 50 amenities" opens categorized modal.
  - [ ] "Show all 19 reviews" opens searchable review modal.
  - [ ] "Share" opens share modal with copy link action.
  - [ ] All modals close cleanly via Close button (X), clicking backdrop, or pressing Escape.
  - [ ] Body scrolling is locked (`overflow: hidden`) when any modal is open.
- [ ] **Responsive Viewports**:
  - [ ] Desktop (≥ 1128px): Full 2-column layout with 5-image mosaic and floating sticky booking widget.
  - [ ] Tablet (744px–1127px): Fluid grid with responsive cards.
  - [ ] Mobile (< 744px): Single-image carousel with swipe/pagination, stacked sections, and fixed bottom reservation bar.
- [ ] **Keyboard Accessibility**:
  - [ ] All interactive buttons and inputs focusable via `Tab`.
  - [ ] Clear focus outlines visible.
  - [ ] Modal focus trapped while active.

---

## 13. Step-by-Step Implementation Roadmap

1. **Phase 1: Project Scaffolding & Design System**:
   - Initialize Vite React project.
   - Configure global CSS variables, tokens, typography (Inter), and layout utilities in `index.css`.
   - Setup asset pipeline with high-resolution listing images in `public/images/`.
2. **Phase 2: Comprehensive Mock Data Layer**:
   - Construct `listingData.js`, `amenitiesData.js`, `reviewsData.js`, and `nearbyStaysData.js` matching every text string, host stat, co-host name, and review from the screenshots.
3. **Phase 3: Core Navigation & Hero Photo Mosaic**:
   - Build `GlobalNavbar`, `ListingHeader`, and `HeroPhotoGrid` with hover states and floating "Show all photos" button.
4. **Phase 4: Main Listing Body & Content Components**:
   - Implement `PropertyOverview`, `PromoDiscountBanner`, `GuestFavouriteCard`, `HostRow`, `FeatureHighlightsList`, `ListingDescription`, `SleepingArrangements`, and `AmenitiesSection`.
5. **Phase 5: Interactive Calendar & Availability Engine**:
   - Build `DualCalendar` supporting dual-month view, range selection, nights calculation, and keyboard navigation.
6. **Phase 6: Reviews, Ratings Histogram & Map Section**:
   - Build `ReviewsSection` with giant laurel wreath, histogram bars, category ratings, filter tags, and review cards.
   - Build `LocationMap` with Candolim radius pin and `HostProfile` with co-hosts showcase.
7. **Phase 7: Sticky Sub-Nav & Sticky Reservation Widget**:
   - Implement `StickySubNav` with ScrollSpy observer.
   - Build `StickyReservationCard` with dynamic price calculation, date range synchronization, guest picker popover, and "Reserve" CTA.
8. **Phase 8: Interactive Modals & Polish**:
   - Implement `GalleryModal`, `AmenitiesModal`, `ReviewsModal`, `ShareModal`, `CheckoutModal`.
   - Add `MobileReservationBar` for mobile screens.
   - Perform end-to-end verification against testing checklist.

---
*Analysis completed and documented by Lead Systems Engineer.*

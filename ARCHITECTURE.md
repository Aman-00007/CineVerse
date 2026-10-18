# 🎬 CineVerse — Full-Stack Movie Ticket Booking Platform
> **Complete System Architecture & Technical Specifications**

---

## 🏛️ Architectural Overview

CineVerse is architected following the **Model-View-Controller (MVC)** architectural pattern across both the frontend React client and the backend Node.js / Express API service, with PostgreSQL providing ACID-compliant relational persistence.

```
   ┌─────────────────────────────────────────────────────────────┐
   │                     REACT 18 FRONTEND                       │
   │  ┌─────────────────┐   ┌─────────────────┐   ┌────────────┐ │
   │  │  Domain Models  │◄──┤ Controller Hooks│◄──┤ Page Views │ │
   │  │ (Data Contract) │   │ (State & Logic) │   │& Components│ │
   │  └─────────────────┘   └────────┬────────┘   └────────────┘ │
   └─────────────────────────────────┼───────────────────────────┘
                                     │ JSON / REST
                                     ▼
   ┌─────────────────────────────────────────────────────────────┐
   │                    EXPRESS.JS BACKEND                       │
   │  ┌─────────────────┐   ┌─────────────────┐   ┌────────────┐ │
   │  │   Middlewares   │──►│   Controllers   │──►│  Sequelize │ │
   │  │ (Auth/RBA/Rate) │   │ (Business Logic)│   │   Models   │ │
   │  └─────────────────┘   └────────┬────────┘   └──────┬─────┘ │
   └─────────────────────────────────┼───────────────────┼───────┘
                                     │                   │
                                     ▼                   ▼
                      ┌──────────────────────┐    ┌──────────────┐
                      │ Google Gemini 3.1 AI │    │  PostgreSQL  │
                      │  (Concierge & Sync)  │    │ (Port 4000)  │
                      └──────────────────────┘    └──────────────┘
```

---

## 📁 Repository Directory Structure

```
Movie-Ticket-web-app/
├── .github/
│   ├── workflows/ci.yml               # Automated CI Build (Node 18 & 20)
│   ├── ISSUE_TEMPLATE/                # GitHub Issue Templates
│   └── pull_request_template.md       # Standard PR Checklist
│
├── backend/                           # Express.js (MVC Pattern)
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js                  # PostgreSQL connection verification
│   │   │   └── database.js            # Sequelize connection pool configuration
│   │   ├── controllers/
│   │   │   ├── authController.js      # JWT registration, login, and profile updates
│   │   │   ├── movieController.js     # Movie CRUD, Gemini AI Search & 2026 sync
│   │   │   ├── bookingController.js   # Seat locking, transactional booking, cancellations
│   │   │   ├── paymentController.js   # Stripe PaymentIntents & UPI simulation
│   │   │   ├── theatreController.js   # Theatres & distance filtering
│   │   │   ├── showController.js      # Show schedules & tiered seat maps
│   │   │   └── aiController.js        # Google Gemini 3.1 Flash AI assistant
│   │   ├── models/                    # Sequelize ORM Relational Models
│   │   │   ├── User.js                # Customer & Admin accounts with hashed passwords
│   │   │   ├── Movie.js               # Movies, status, ratings, posters, and trailers
│   │   │   ├── Theatre.js             # Cinema locations and amenities
│   │   │   ├── Show.js                # Showtimes, screen numbers, and base pricing
│   │   │   ├── Seat.js                # Seat maps, tiers (Classic/Executive/Recliner), status
│   │   │   ├── Booking.js             # Booking records, QR codes, total amounts
│   │   │   ├── Beverage.js            # Gourmet snacks & concessions catalog
│   │   │   └── index.js               # Associations, foreign keys, and cascading rules
│   │   ├── routes/                    # RESTful Express route dispatchers
│   │   │   ├── auth.routes.js
│   │   │   ├── movie.routes.js
│   │   │   ├── theatre.routes.js
│   │   │   ├── show.routes.js
│   │   │   ├── booking.routes.js
│   │   │   ├── payment.routes.js
│   │   │   ├── beverage.routes.js
│   │   │   └── ai.routes.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js     # JWT token validation & admin role guard
│   │   │   ├── validate.middleware.js # Request payload validation schemas
│   │   │   ├── errorHandler.js        # Global error boundary
│   │   │   └── rateLimiter.js         # Express rate limiters
│   │   ├── services/
│   │   │   ├── movieData2026.js       # Curated 2026 Blockbusters master dataset
│   │   │   └── aiService.js           # Gemini API integration service
│   │   ├── scripts/
│   │   │   ├── syncMoviesToDb.js      # Automatic database synchronizer
│   │   │   ├── generateAndRunSqlUpdates.js # Raw SQL generator & executor
│   │   │   └── update_all_movies.sql  # Executable batch SQL update script
│   │   ├── utils/                     # JWT signing and verification helpers
│   │   ├── app.js                     # Express application definition
│   │   ├── server.js                  # Entry point bootstrap (Port 5000)
│   │   └── seed.js                    # Database seeder
│   ├── .env.example
│   └── package.json
│
├── frontend/                          # React 18 Application (Vite + MVC)
│   ├── src/
│   │   ├── components/                # Reusable presentation components
│   │   │   ├── Navbar.jsx             # Circular avatar, live search & navigation dropdown
│   │   │   ├── HeroBanner.jsx         # 2026 dynamic poster carousel
│   │   │   ├── MovieCard.jsx          # Interactive poster card with release actions
│   │   │   ├── BookingModal.jsx       # Physical seating layout, snack add-ons, price breakdown
│   │   │   ├── MovieManagerModal.jsx  # Admin movie management & Gemini AI search
│   │   │   ├── AiAssistantModal.jsx   # CineBot AI cinema concierge
│   │   │   ├── MiniGameModal.jsx      # Trivia quiz & Popcorn Catcher arcade
│   │   │   ├── SnacksModal.jsx        # Concessions ordering modal
│   │   │   ├── TicketsModal.jsx       # Visual cinema admission pass
│   │   │   ├── TrailerModal.jsx       # Embedded YouTube trailer player
│   │   │   └── Footer.jsx             # Cinema footer with quick links
│   │   ├── views/                     # Page views
│   │   │   ├── HomeView.jsx           # Master catalog & category views
│   │   │   ├── MovieDetailPageView.jsx# Dedicated movie detail, trailer & show selector
│   │   │   ├── MyBookingsPageView.jsx # Dashboard for active & past bookings
│   │   │   ├── UserProfilePageView.jsx# 0-100% profile score meter & preference tags
│   │   │   └── AuthModalView.jsx      # Tabbed Login / Registration with 1-Click Demo
│   │   ├── models/                    # Frontend domain contracts
│   │   │   ├── MovieModel.js
│   │   │   ├── UserModel.js
│   │   │   └── BookingModel.js
│   │   ├── controllers/               # Custom React hook controllers
│   │   │   ├── useMovieController.js
│   │   │   └── useBookingController.js
│   │   ├── services/
│   │   │   └── api.js                 # Axios API client with resilient offline fallbacks
│   │   ├── utils/
│   │   │   └── ticketPrinter.js       # Thermal-receipt & admission pass print utility
│   │   ├── index.css                  # Dark glassmorphism cinema design tokens
│   │   ├── App.jsx                    # Application routing & state coordinator
│   │   └── main.jsx                   # React DOM entry point
│   ├── .env.example
│   ├── vite.config.js                 # Proxy config ('/api' -> 'http://localhost:5000')
│   └── package.json
│
├── package.json                       # Root developer orchestration scripts
├── ARCHITECTURE.md                    # System architecture documentation
├── CONTRIBUTING.md                    # Contribution guidelines
├── SECURITY.md                        # Security policy
├── LICENSE                            # MIT License
└── README.md                          # Main project guide
```

---

## 🗄️ Relational Database Schema & Data Models

All models are managed via **Sequelize ORM** mapped to **PostgreSQL**:

```
 ┌──────────────┐         ┌──────────────┐         ┌──────────────┐
 │    users     │         │   theatres   │         │    movies    │
 ├──────────────┤         ├──────────────┤         ├──────────────┤
 │ id (PK)      │         │ id (PK)      │         │ id (PK)      │
 │ name         │         │ name         │         │ title        │
 │ email        │         │ address      │         │ description  │
 │ password_hash│         │ city         │         │ genre (arr)  │
 │ role         │         │ latitude     │         │ language(arr)│
 │ city         │         │ longitude    │         │ rating       │
 │ preferences  │         │ amenities    │         │ status       │
 └──────┬───────┘         └──────┬───────┘         │ release_date │
        │                        │                 │ poster_url   │
        │                        │                 │ trailer_url  │
        │                        │                 └──────┬───────┘
        │                 ┌──────┴───────┐                │
        │                 │    shows     │◄───────────────┘
        │                 ├──────────────┤
        │                 │ id (PK)      │
        │                 │ movie_id(FK) │
        │                 │theatre_id(FK)│
        │                 │ show_date    │
        │                 │ show_time    │
        │                 │ format       │
        │                 │ base_price   │
        │                 └──────┬───────┘
        │                        │
        │       ┌────────────────┼────────────────┐
        │       │                                 │
        ▼       ▼                                 ▼
 ┌──────────────┐                          ┌──────────────┐
 │   bookings   │                          │    seats     │
 ├──────────────┤                          ├──────────────┤
 │ id (PK)      │                          │ id (PK)      │
 │ user_id (FK) │                          │ show_id (FK) │
 │ show_id (FK) │                          │ row_label    │
 │ booking_code │                          │ seat_number  │
 │ seats (json) │                          │ seat_type    │
 │ snacks (json)│                          │ price_mult   │
 │ total_amount │                          │ status       │
 │ payment_stat │                          └──────────────┘
 └──────────────┘
```

---

## 💺 Seating Layout & Concurrency Control

### Tiered Physical Cinema Seating
- **Screen:** Curved ultra-wide screen positioned at the front.
- **Classic Tier (1.0x Base):** Rows A – C (₹250).
- **Executive Tier (1.4x Base):** Rows D – F (₹350).
- **Royal Recliner Lounge (1.8x Base):** Rows G – H (₹450).

### Concurrency & Double-Booking Prevention
When a customer selects seats and proceeds to booking:
1. A PostgreSQL transaction (`sequelize.transaction()`) is initiated.
2. Target seats are queried using `SELECT ... FOR UPDATE` (or row-level locking) to verify they are currently `'available'`.
3. If any seat is locked or reserved by another transaction, the transaction rolls back immediately with HTTP `409 Conflict`.
4. If all seats are available, their status transitions to `'booked'`, and the booking reference is committed.

---

## 🖨️ Thermal Ticket Pass Printing Architecture

The application includes an in-browser printing engine in [`frontend/src/utils/ticketPrinter.js`](file:///c:/D%20new/Movie%20Ticket/frontend/src/utils/ticketPrinter.js):

1. **Isolated Iframe Isolation:** Rather than executing `window.print()` across the whole document (which would distort layout), an invisible temporary iframe is dynamically injected into the DOM.
2. **Thermal Receipt Styling:** Features a clean, high-contrast monospace receipt layout (`Courier New`/`monospace`) with dotted dividing rules, transaction details, and barcode headers.
3. **QR Verification Code:** Renders a high-density QR code via `api.qrserver.com` encoding the booking reference, showtime, and theatre metadata.
4. **Auto-Cleanup:** The temporary iframe is automatically destroyed from the DOM after the print dialog finishes or is dismissed.

---

## 🤖 Google Gemini 3.1 Flash AI Integration

1. **AI Movie Discovery (`POST /api/movies/ai-search`):** Administrators can input any upcoming movie title. The Gemini API generates structured movie metadata:
   - Official release date, runtime, and certification.
   - Verified cast members and character roles.
   - Comprehensive synopsis and thematic tags.
   - Verified poster image and YouTube trailer embed URLs.
2. **CineBot Cinema Concierge (`POST /api/ai/chat` & `/recommend`):**
   - Natural language cinema chat assistant.
   - Mood-based film pairings with artisanal snacks.
   - Technical format guidance (e.g. IMAX 3D with 12-channel audio vs 4DX motion sensory).
   - Resilient local fallback engine if offline or lacking API keys.

---

## 💳 Payment Gateway Architecture

- **Instant Simulated UPI QR:** Generates a real-time QR code with a dynamic countdown timer for frictionless developer and customer testing.
- **Stripe `PaymentIntent`:** Complete integration utilizing `client_secret` confirmation on the client and asynchronous webhook verification on the backend.

---

## 🔐 Security Specifications

| Mechanism | Implementation Details |
|---|---|
| **Password Security** | Passwords hashed using `bcryptjs` with salt round factor of 12. |
| **Authentication** | Stateless JWT tokens containing `id` and `role`, signed with HMAC SHA-256 and configured with 7-day expiration. |
| **Authorization** | `protect` middleware ensures valid token; `adminOnly` validates administrator privilege. |
| **HTTP Security** | `helmet` configured for security headers, XSS filtering, and clickjacking protection. |
| **Rate Limiting** | `express-rate-limit` limits sensitive endpoints (auth & payments) to 100 requests per 15 minutes. |
| **Data Sanitization** | `express-validator` and `joi` validate incoming payload formats. |

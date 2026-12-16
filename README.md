# 🎬 CineVerse — Next-Gen Cinema Experience & 2026 Movie Ticket Booking Platform

[![GitHub stars](https://img.shields.io/github/stars/Aman-00007/Movie-Ticket-web-app?style=social)](https://github.com/Aman-00007/Movie-Ticket-web-app/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/Aman-00007/Movie-Ticket-web-app?style=social)](https://github.com/Aman-00007/Movie-Ticket-web-app/network/members)
[![CI Build](https://github.com/Aman-00007/Movie-Ticket-web-app/actions/workflows/ci.yml/badge.svg)](https://github.com/Aman-00007/Movie-Ticket-web-app/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![React 18](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite%20(MVC)-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Node Express](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express%20MVC-black?logo=express)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL%20%2B%20Sequelize%20ORM-336791?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Google Gemini](https://img.shields.io/badge/AI-Google%20Gemini%203.1%20Flash-8E75C2?logo=google&logoColor=white)](https://ai.google.dev/)
[![Auth](https://img.shields.io/badge/Security-JWT%20%2B%20Bcrypt%20RBAC-00E599.svg)](https://jwt.io/)

> **CineVerse** is a modern full-stack cinema ticketing, movie discovery, and theatre management platform inspired by BookMyShow, AMC Theatres, and next-gen streaming platforms. Built with a modular **React 18 + Vite** frontend (clean MVC architecture with custom controller hooks), an **Express.js MVC** backend backed by **PostgreSQL** via **Sequelize ORM**, and powered by **Google Gemini 3.1 Flash AI**.

---

## 📸 Key Highlights & Innovations

- 🎟️ **Real-Time 2026 Blockbusters & Advance Booking:** Curated roster featuring *Drishyam: The Conclusion, Hanuman Ansh, Doraemon: Castle of the Undersea Devil, Avengers: Doomsday, War 2, Spider-Man 4, Dune: Messiah, Avatar: Fire and Ash*, and *Toxic*.
- 🖨️ **Printable Thermal Admission Pass Engine (`ticketPrinter.js`):** Built-in thermal-receipt and admission pass generator rendered in an isolated printing iframe with QR verification code, seat breakdown, snacks receipt, and one-click PDF print.
- 💺 **Physical Cinema Seating Architecture:** Curved ultra-wide screen at the front with realistic tiered pricing:
  - 🪑 **Classic Seats (₹250)**: Rows A – C (front tiers).
  - 🛋️ **Executive Seats (₹350)**: Rows D – F (middle prime acoustic sweetspot).
  - ⭐ **Royal Recliner Lounge (₹450)**: Rows G – H (rear luxury recliners).
- 🔄 **Automated Database Synchronization Scripts:** Run raw PostgreSQL syncs (`npm run sync:movies` and `npm run sql:update`) to keep poster URLs, trailers, and showtimes fresh across the entire catalog.
- 🔍 **Live Multi-Field Search & Autocomplete:** Real-time search matching across Titles, Actors/Cast, Directors, Genres (*Action, Sci-Fi, Thriller*), and Languages (*Hindi, English, Telugu, Tamil, Japanese*) with keyboard navigation (`Esc` to dismiss).
- 🤖 **CineBot AI Cinema Concierge (Gemini 3.1 Flash):** Personalized movie recommendations based on mood (*Thrilled, Heartfelt, Mind-Bending*), cinema format queries (IMAX 3D vs 4DX), and intelligent offline fallbacks.
- 👤 **User Profile & Completeness Meter (0–100%):** Interactive circular avatar dropdown with progress bar, level badges (*Elite Cinephile 100%*, *Master Buff 70%+*), and preferred genres, formats, and cities.
- 🎮 **In-App Cinema Arcade:** Popcorn Catcher and dynamic film trivia quiz with unlockable promo vouchers (**`CINE20`** for 20% off, **`FIRST50`** for 50% off).
- 🍿 **Gourmet Food Ordering & In-Seat Delivery:** Add artisanal popcorn (*Caramel Crunch, Classic Butter*), cheesy nachos, and beverages with real-time bill calculations.
- 💳 **Dual Payment Gateway Simulation:** Instant UPI QR code generator with countdown timer + Stripe `PaymentIntent` card checkout.
- 🛡️ **Admin Suite & Role-Based Access Control:** Manage movies, trigger Gemini AI discovery to fetch metadata, and synchronize showtimes.

---

## 📸 Screenshots

> Follow the complete user journey — from discovering a movie to booking seats, paying, and printing your gate pass.

### 1. Home — Movie Discovery Dashboard
![Home](screenshots/home.png)

### 2. Movie Detail — Showtimes & Theatres
![Movie Detail](screenshots/movie-detail.png)

### 3. Booking — Grand Auditorium Seat Selection
![Seat Selection](screenshots/booking-seats.png)

### 4. Booking — Gourmet Snacks & Combos
![Snacks Step](screenshots/booking-snacks.png)

### 5. Booking — Payment, Coupons & Summary
![Payment](screenshots/booking-payment.png)

### 6. Ticket — Scannable QR Gate Pass
![Ticket Pass](screenshots/ticket-pass.png)

### 7. My Bookings — Passes & Cancellation
![My Bookings](screenshots/my-bookings.png)

### 8. User Profile — Completeness Meter & Preferences
![Profile](screenshots/profile.png)

### 9. AI CineBot — Cinema Concierge
![AI CineBot](screenshots/ai-cinebot.png)

### 10. Cinema Arcade — Popcorn Catcher & Trivia
![Arcade](screenshots/arcade-game.png)

### 11. Concessions — Food & Beverages
![Snacks](screenshots/snacks.png)

---

## 🏗️ Project Architecture

```
Movie-Ticket-web-app/
├── .github/
│   ├── workflows/ci.yml               # GitHub Actions CI build & verification
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md              # GitHub issue template for bugs
│   │   └── feature_request.md         # GitHub issue template for features
│   └── pull_request_template.md       # Pull request checklist
│
├── backend/                           # Express.js (MVC Pattern)
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js                  # PostgreSQL Sequelize connection & test
│   │   │   └── database.js            # Sequelize configuration
│   │   ├── controllers/
│   │   │   ├── authController.js      # JWT Auth, Register, Login, Profile updates
│   │   │   ├── movieController.js     # Movie CRUD, Gemini AI Search, Sync
│   │   │   ├── bookingController.js   # Booking engine, Concurrency locking, Cancellation
│   │   │   ├── paymentController.js   # Stripe & UPI QR simulation
│   │   │   ├── theatreController.js   # Theatres & Geolocation
│   │   │   ├── showController.js      # Showtimes & Seat Maps
│   │   │   └── aiController.js        # Gemini 3.1 Flash AI Concierge
│   │   ├── models/                    # Sequelize Models (User, Movie, Show, Seat, Booking, etc.)
│   │   ├── routes/                    # Express REST route handlers
│   │   ├── middleware/                # JWT Auth Protect & Role Validation
│   │   ├── services/
│   │   │   ├── movieData2026.js       # Curated 2026 Movie Dataset
│   │   │   └── aiService.js           # Google Gemini API connector
│   │   ├── scripts/
│   │   │   ├── syncMoviesToDb.js      # Database movie & showtime synchronizer
│   │   │   ├── generateAndRunSqlUpdates.js # Raw SQL updater for posters/trailers
│   │   │   └── update_all_movies.sql  # Generated SQL update queries
│   │   ├── utils/                     # JWT Sign/Verify helpers
│   │   ├── app.js                     # Express app setup & middleware
│   │   ├── server.js                  # Server bootstrap (Port 5000)
│   │   └── seed.js                    # Database seeder
│   ├── .env.example                   # Backend environment template
│   └── package.json
│
├── frontend/                          # React 18 SPA (Vite + MVC)
│   ├── src/
│   │   ├── components/                # Reusable UI components
│   │   │   ├── Navbar.jsx             # Circular avatar, live search & dropdown
│   │   │   ├── HeroBanner.jsx         # 2026 dynamic carousel
│   │   │   ├── MovieCard.jsx          # Poster card with booking/trailer actions
│   │   │   ├── BookingModal.jsx       # Physical seat map (Classic → Recliner) + snacks
│   │   │   ├── MovieManagerModal.jsx  # Admin movie CRUD & Gemini search
│   │   │   ├── AiAssistantModal.jsx   # CineBot AI chat assistant
│   │   │   ├── MiniGameModal.jsx      # Trivia quiz & Popcorn game
│   │   │   ├── SnacksModal.jsx        # Gourmet food ordering
│   │   │   ├── TicketsModal.jsx       # QR Code cinema pass
│   │   │   ├── TrailerModal.jsx       # YouTube trailer modal
│   │   │   └── Footer.jsx             # Cinema footer
│   │   ├── views/                     # Page-level views
│   │   │   ├── HomeView.jsx           # Main catalog & curated sections
│   │   │   ├── MovieDetailPageView.jsx# Dedicated movie detail & showtimes
│   │   │   ├── MyBookingsPageView.jsx # Bookings dashboard & cancellation
│   │   │   ├── UserProfilePageView.jsx# Profile edit & 0-100% completeness meter
│   │   │   └── AuthModalView.jsx      # Login & register modal
│   │   ├── models/                    # Client domain models
│   │   ├── controllers/               # Custom React controller hooks
│   │   ├── services/
│   │   │   └── api.js                 # Axios API client with rich offline fallbacks
│   │   ├── utils/
│   │   │   └── ticketPrinter.js       # Thermal receipt & pass HTML printer
│   │   ├── index.css                  # Dark glassmorphism cinema design system
│   │   ├── App.jsx                    # Application routing & view orchestrator
│   │   └── main.jsx                   # Vite entrypoint
│   ├── .env.example                   # Frontend environment template
│   ├── vite.config.js                 # Vite proxy & configuration
│   └── package.json
│
├── package.json                       # Root developer orchestration scripts
├── ARCHITECTURE.md                    # Deep-dive architecture & system design
├── CONTRIBUTING.md                    # Open-source contribution guidelines
├── SECURITY.md                        # Security policy & vulnerability reporting
├── LICENSE                            # MIT License
└── README.md                          # Main project guide
```

---

## ⚡ Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or v20 LTS recommended)
- [PostgreSQL](https://www.postgresql.org/) (v14 or higher; runs by default on port `4000` or `5432`)
- [Git](https://git-scm.com/)

---

### 1. Clone the Repository

```bash
git clone https://github.com/Aman-00007/Movie-Ticket-web-app.git
cd Movie-Ticket-web-app
```

---

### 2. Install Dependencies

You can install all dependencies for both backend and frontend using the root command:

```bash
npm run install:all
```

*(Or install separately inside `backend/` and `frontend/` with `npm install`)*.

---

### 3. Database Configuration

1. Create a PostgreSQL database (via **pgAdmin** or `psql`):
   ```sql
   CREATE DATABASE cineverse;
   ```

2. Configure environment variables in `backend/.env`:
   ```bash
   cp backend/.env.example backend/.env
   ```

3. Update `backend/.env` with your PostgreSQL credentials:
   ```env
   PORT=5000
   NODE_ENV=development
   CLIENT_URL=http://localhost:5173

   DB_HOST=localhost
   DB_PORT=4000
   DB_USER=postgres
   DB_PASSWORD=YOUR_POSTGRES_PASSWORD
   DB_NAME=cineverse

   JWT_SECRET=cineverse_jwt_ultra_secret_key_2026_super_secure
   JWT_EXPIRES_IN=7d

   GEMINI_API_KEY=YOUR_GOOGLE_GEMINI_API_KEY
   ```

---

### 4. Seed & Synchronize Database

Run the database seeder to populate 2026 movies, theatres, sample shows, and food concessions:

```bash
# Seed initial database records
npm run seed:db

# (Optional) Synchronize latest 2026 movies & showtimes
npm run sync:movies
```

---

### 5. Start the Application

In two separate terminal windows (or tabs):

#### Start Backend API Server:
```bash
npm run dev:backend
# API running at: http://localhost:5000
# Health check:  http://localhost:5000/health
```

#### Start Frontend Client:
```bash
npm run dev:frontend
# Vite App running at: http://localhost:5173
```

Visit **`http://localhost:5173`** in your browser!

---

## 🧪 Demo Credentials

The platform includes pre-configured demo accounts for both customer and administrator access. You can also use the **1-Click Demo Login** button in the Sign In modal.

| Role | Email | Password | Access Privileges |
|---|---|---|---|
| **VIP Cinephile (User)** | `user@cineverse.com` | `password123` | Book tickets, view profile, manage bookings, rate films, play arcade |
| **Administrator** | `admin@cineverse.com` | `admin123` | Manage 2026 movies, Gemini AI movie search, update trailers/posters |

---

## 📡 REST API Reference

### Health & System
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/health` | Server health & uptime check | Public |

### Authentication (`/api/auth`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register new user account | Public |
| `POST` | `/api/auth/login` | Authenticate user & issue JWT | Public |
| `GET` | `/api/auth/me` | Fetch logged-in user details | Protected (JWT) |
| `PUT` | `/api/auth/me` | Update profile, preferences, genres, and city | Protected (JWT) |

### Movies (`/api/movies`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/movies` | Fetch all movies with genre/language filters | Public |
| `GET` | `/api/movies/nowshowing` | Fetch currently playing movies | Public |
| `GET` | `/api/movies/upcoming` | Fetch upcoming 2026 releases | Public |
| `GET` | `/api/movies/search?q=` | Live search across title, cast, genre, director | Public |
| `GET` | `/api/movies/:id` | Fetch movie detail & shows by ID | Public |
| `POST` | `/api/movies/ai-search` | Gemini AI search & metadata generator | Admin Only |
| `POST` | `/api/movies/sync-2026` | Synchronize 2026 dataset into database | Admin Only |
| `POST` | `/api/movies` | Create movie record | Admin Only |
| `PUT` | `/api/movies/:id` | Update movie details, posters, trailers | Admin Only |
| `DELETE`| `/api/movies/:id` | Remove movie from catalog | Admin Only |

### Shows & Theatres (`/api/shows`, `/api/theatres`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `GET` | `/api/theatres` | Fetch theatres with city & distance filters | Public |
| `GET` | `/api/shows/:showId/seats` | Fetch real-time seat availability & tiers | Public |
| `GET` | `/api/shows/nearby` | Find shows near latitude/longitude coordinates | Public |

### Bookings & Payments (`/api/bookings`, `/api/payments`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/bookings` | Reserve seats & create booking with concurrency lock | Protected (JWT) |
| `GET` | `/api/bookings/my` | Retrieve booking history for active user | Protected (JWT) |
| `POST` | `/api/bookings/:id/cancel` | Cancel booking within cancellation window | Protected (JWT) |
| `POST` | `/api/payments/create-intent` | Initialize Stripe `PaymentIntent` / UPI simulation | Protected (JWT) |
| `POST` | `/api/payments/confirm` | Finalize payment & lock seats | Protected (JWT) |

### AI Concierge & Concessions (`/api/ai`, `/api/beverages`)
| Method | Endpoint | Description | Access |
|---|---|---|---|
| `POST` | `/api/ai/recommend` | Gemini AI movie recommendations | Public |
| `POST` | `/api/ai/chat` | Conversational cinema assistant chat | Public |
| `GET` | `/api/beverages` | Fetch gourmet food & drinks catalog | Public |

---

## 🖨️ Thermal Ticket Pass Printing Architecture

The application includes an in-browser printing engine in [`frontend/src/utils/ticketPrinter.js`](frontend/src/utils/ticketPrinter.js):

1. **Isolated Iframe Isolation:** Rather than executing `window.print()` across the whole document (which would distort layout), an invisible temporary iframe is dynamically injected into the DOM.
2. **Thermal Receipt Styling:** Features a clean, high-contrast monospace receipt layout (`Courier New`/`monospace`) with dotted dividing rules, transaction details, and barcode headers.
3. **QR Verification Code:** Renders a high-density QR code via `api.qrserver.com` encoding the booking reference, showtime, and theatre metadata.
4. **Auto-Cleanup:** The temporary iframe is automatically destroyed from the DOM after the print dialog finishes or is dismissed.

---

## 🛡️ Security Best Practices

- **Password Hashing:** Passwords hashed with `bcryptjs` (salt rounds: 12).
- **JWT Authentication:** Strict authorization headers (`Bearer <token>`) with 7-day expiration.
- **Role-Based Access Control:** Admin endpoints protected via `protect` and `adminOnly` middleware guards.
- **SQL Injection Prevention:** Parameterized queries and ORM modeling via Sequelize.
- **HTTP Security Headers:** Protected with `helmet` for secure HTTP headers.
- **Rate Limiting:** Guarded against brute force via `express-rate-limit`.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Please review the [CONTRIBUTING.md](CONTRIBUTING.md) guide before submitting a pull request.

---

## 📄 License

This project is open-source and licensed under the [MIT License](LICENSE).

---

## 👨‍💻 Author

**Aman**  
- GitHub: [@Aman-00007](https://github.com/Aman-00007)  
- Repository: [Movie-Ticket-web-app](https://github.com/Aman-00007/Movie-Ticket-web-app)
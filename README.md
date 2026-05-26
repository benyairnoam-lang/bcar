# Bcar

Bcar is an MVP for intelligent car matchmaking. It helps private buyers understand what kind of car fits their real needs, then connects them with a seller or dealer who has a relevant vehicle in stock.

The project includes a Hebrew RTL user experience, buyer and seller flows, OTP identity verification, vehicle matching logic, dealer inventory management, and a server-side persistence layer.

## Product Vision

Private car buyers often struggle with three questions:

- Which car actually fits my budget, lifestyle, and maintenance expectations?
- Where is that car available right now?
- Which seller should I contact first?

Bcar shortens the path between "What do I need?" and "Who should I talk to now?" by combining a guided questionnaire, a scoring-based matching engine, and seller contact workflows.

## Current MVP

The current project is a working HTML/CSS/JavaScript MVP with a Node.js and Express backend.

### Buyer Flow

- Landing page and role selection
- Buyer registration with name, email, and phone
- Email OTP identity verification before starting the questionnaire
- Multi-step car-matching questionnaire
- Matching engine based on budget, use case, region, powertrain, size, maintenance level, and other preferences
- Results screen with top vehicle matches
- Seller contact actions, including phone, WhatsApp, and in-app messages
- Seller profile modal with ratings and reviews

### Seller Flow

- Seller role selection for private sellers, car agents, and enterprise/importer leads
- Private seller onboarding and dashboard access
- Car agent registration and login flows
- Plan selection during agent registration: Starter, Growth, or Pro
- Dealer profile creation with agency details, contact person, email, phone, city, and operating region
- Agent dashboard with inventory, leads, messages, and account statistics

### Inventory Management

- Add new vehicles from the seller dashboard
- Vehicle fields include make, model, year, price, region, powertrain, size, transmission, and description
- Vehicle descriptions support up to 400 characters
- Upload up to 4 images per vehicle, with a 1.5MB limit per image
- Preview uploaded images before saving
- Delete vehicles from the dashboard
- Seller-added vehicles become available in the buyer matching flow

### Persistence

The app uses both browser-side and server-side persistence:

- `localStorage` is used as a browser-side fallback and session cache
- SQLite is used by default for local development
- PostgreSQL is supported for managed production deployments
- If the active Node.js version does not support `node:sqlite`, the server falls back to in-memory demo data so the app can still run locally

Main browser storage keys:

- `bcarVehicles`
- `bcarDealers`
- `bcarAgentAccounts`
- `bcarAgentSession`
- `bcarSystemMessages`
- `bcarSystemLeads`
- `bcarEnterpriseLeads`

## Matching Logic

The MVP uses a practical scoring model that can evolve over time. The main matching factors are:

- Purchase budget
- Primary use case
- Vehicle size
- Powertrain preference
- Geographic region
- Monthly maintenance tolerance
- Inventory availability
- Dealer and vehicle metadata

The system ranks matching vehicles and shows the strongest results first, including the relevant seller details.

## Tech Stack

- HTML
- CSS
- JavaScript
- Node.js
- Express
- SQLite through `node:sqlite`
- PostgreSQL through `pg`
- Resend for email OTP
- Twilio-ready SMS OTP support
- REST API
- RTL Hebrew UI

## Project Structure

- `index.html` - screen structure, forms, and app markup
- `styles.css` - layout, RTL styling, cards, responsive behavior, and dashboard UI
- `app.js` - frontend state, business logic, matching flow, seller dashboard, and API calls
- `server.js` - Express server, OTP endpoints, static hosting, API routes, and provider integrations
- `db/database.js` - database provider layer for SQLite, PostgreSQL, and in-memory fallback
- `lib/match-engine.js` - reusable vehicle matching helpers
- `lib/app-default-data.js` - default data extraction for server seeding
- `.env.example` - environment variable template
- `docs/EMAIL_SETUP.md` - Resend and DNS setup guide

## Getting Started

### Requirements

- Node.js with npm
- A Resend account for real email OTP
- Optional: Twilio credentials for SMS OTP

### Installation

```bash
npm install
```

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Fill in the required values:

```env
PORT=3000
OTP_SECRET=replace-with-a-strong-random-secret

RESEND_API_KEY=your-resend-api-key
RESEND_FROM_EMAIL=no-reply@send.bcar.ink
```

For SMS support, also configure:

```env
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_MESSAGING_SERVICE_SID=
# or TWILIO_FROM_NUMBER=
```

### Run Locally

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

Do not open `index.html` directly in the browser when testing OTP. Real OTP requires the Express server.

## Email OTP

The backend provides real OTP verification through:

- `POST /api/auth/send-otp`
- `POST /api/auth/verify-otp`

Email delivery uses Resend. The sender domain must be verified in Resend before real emails can be sent from it.

For domain setup, DNS records, and troubleshooting, see:

- [Email Setup Guide](docs/EMAIL_SETUP.md)

## Database Layer

The project supports two database providers:

- `sqlite` for local development
- `postgres` for managed production deployments

### SQLite

SQLite is the default provider:

```env
DB_PROVIDER=sqlite
DATABASE_PATH=./db/bcar.sqlite
```

The schema is created automatically when the server starts. Initial data is seeded from the default vehicles, dealers, and reviews.

### PostgreSQL

Use PostgreSQL with:

```env
DB_PROVIDER=postgres
DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DBNAME
PGSSL=true
```

When PostgreSQL is empty on first startup, the server attempts to import existing local data from the SQLite file.

## API Routes

### Auth

- `POST /api/auth/send-otp`
- `POST /api/auth/verify-otp`

### Data

- `GET /api/data/bootstrap`
- `PUT /api/data/vehicles`
- `PUT /api/data/dealers`
- `PUT /api/data/dealerReviews`
- `PUT /api/data/agentAccounts`
- `PUT /api/data/systemMessages`
- `PUT /api/data/systemLeads`
- `PUT /api/data/enterpriseLeads`

### Search

- `POST /api/search/vehicles`

## Business Decisions Still Open

- New cars only, used cars only, or both
- Dealer monetization model: monthly subscription, pay-per-lead, or hybrid
- Whether buyers should see one recommended seller or multiple options
- Whether the marketplace should start in one geographic region before expanding
- How live inventory should be synchronized with agencies and importers

## Suggested Next Steps

- Replace demo data with production-managed inventory
- Add authenticated user sessions
- Add admin-level dealer approval and moderation
- Improve lead routing and notification logic
- Add analytics for questionnaire completion and lead conversion
- Build production deployment configuration

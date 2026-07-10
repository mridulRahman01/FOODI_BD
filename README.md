# Foodi Clone 🍔

A food-delivery web app inspired by [foodibd.com](https://foodibd.com/), built with **Next.js (App Router) + Express + Supabase + Tailwind CSS**.

> Built for learning purposes. Layout and copy structure follow the original site; images are free Unsplash stock photos and the logo/branding is recreated, not copied.

## Architecture

```
Next.js (UI only)  →  Express API (server/)  →  Supabase (Postgres + Auth)
```

The browser never talks to the database directly. All auth and order traffic
goes through the Express API, which verifies every request and recomputes
every price server-side.

## Features

- 🏠 **Homepage** — hero with auto-rotating food carousel and location search, feature strip, popular dishes & restaurant sliders, favourite cuisines, "We deliver to" city cards, partner/rider CTAs, and an app-download section
- 🍽️ **Restaurant listing** (`/restaurants`) — Food Delivery / Pick-up / Dine-in tabs, cuisine chips, city filter, and full-text search
- 📋 **Restaurant detail** (`/restaurant/[slug]`) — cover, rating/delivery info, category nav, in-menu search, add to cart
- 🛒 **Cart drawer** — quantity controls, one-restaurant-per-order rule
- 💳 **Checkout** — delivery details, payment method selection (COD / bKash / Card); logged-in orders are priced and persisted by the API
- 📦 **Orders** (`/orders`) — account orders from the API, guest orders kept locally
- 🔐 **Auth** — email/password via the Express API with httpOnly session cookies

## Getting started

Terminal 1 — the Express API:

```bash
cd server
cp .env.example .env    # fill in your Supabase URL + anon key
npm install
npm run dev             # http://localhost:4000
```

Terminal 2 — the Next.js frontend:

```bash
npm install
npm run dev             # http://localhost:3000
```

Set up the database once: run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor (creates `profiles`, `orders`, `order_items` with row-level security).

The frontend still works without the API (browse, cart, guest demo orders); login and account orders need it running.

## Security model

| Layer | Protects against |
| --- | --- |
| **Server-side pricing** — `POST /api/orders` accepts only item ids + quantities; prices, delivery fee, minimum-order and totals are recomputed from server data | Tampered carts and totals |
| **JWT verification on every request** (`requireAuth`) — tokens checked against Supabase, so revoked sessions die immediately | Forged identities |
| **httpOnly + SameSite=Lax session cookies** — tokens never touch `localStorage` or JS; refresh token scoped to `/auth` only | XSS token theft, CSRF |
| **Row-level security stays on** — the API queries Postgres *as the user* (anon key + user JWT), so even an API bug can't cross user boundaries | Defence in depth |
| **`zod` validation on every body** — unknown fields stripped, BD phone format enforced, payload size capped at 50 KB | Injection, malformed input, flooding |
| **Rate limiting** — 10 requests/15 min on login & signup, 300/15 min overall | Credential brute-forcing, abuse |
| **`helmet` security headers + CORS allowlist** (only the configured frontend origin, with credentials) | Clickjacking, sniffing, cross-origin calls |
| **Central error handler** — internals logged server-side, clients get generic messages; login failures never reveal whether the email exists | Information leakage, user enumeration |

## Tech stack

| Layer     | Tech                                     |
| --------- | ---------------------------------------- |
| Frontend  | Next.js 16 (App Router, TypeScript)      |
| Styling   | Tailwind CSS v4                          |
| API       | Express 5 (TypeScript, helmet, zod, express-rate-limit) |
| Data/Auth | Supabase (Postgres + RLS + GoTrue auth)  |
| Icons     | lucide-react                             |
| Fonts     | Poppins via `next/font`                  |

## Project structure

```
src/
  app/               # routes: /, /restaurants, /restaurant/[slug],
                     # /checkout, /orders, /login, /signup
  components/        # Header, Hero, Slider, PopularDishes, …
  context/           # CartContext, AuthContext (session via API)
  lib/               # types, seed data, api.ts (typed API client)
server/
  src/
    app.ts           # helmet, CORS, rate limits, routes
    middleware/      # requireAuth, validate (zod), errorHandler
    routes/          # auth, orders (server-side pricing), restaurants
    data.ts          # server-side menu source of truth
supabase/
  schema.sql         # database schema + RLS policies
```

# Foodi Clone 🍔

A food-delivery web app inspired by [foodibd.com](https://foodibd.com/), built with **Next.js (App Router) + Tailwind CSS + Supabase**.

> Built for learning purposes. Layout and copy structure follow the original site; images are free Unsplash stock photos and the logo/branding is recreated, not copied.

## Features

- 🏠 **Homepage** — hero with location search, feature strip (Super fast Delivery, Live Order Tracking, Your Favorite Restaurants), popular restaurants, favourite cuisines, "We deliver to" city cards, partner/rider CTAs, and an app-download section
- 🍽️ **Restaurant listing** (`/restaurants`) — Food Delivery / Pick-up / Dine-in tabs, cuisine chips, city filter, and full-text search
- 📋 **Restaurant detail** (`/restaurant/[slug]`) — cover, rating/delivery info, category nav, in-menu search, add to cart
- 🛒 **Cart drawer** — quantity controls, one-restaurant-per-order rule, persisted in `localStorage`
- 💳 **Checkout** — delivery details, payment method selection (COD / bKash / Card), order confirmation
- 📦 **Orders** (`/orders`) — order history with statuses
- 🔐 **Auth** — Supabase email/password login & signup (with profile auto-creation)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. **The app works out of the box with bundled demo data** — no Supabase account needed to browse, use the cart, and place demo orders.

## Enabling Supabase (auth + persisted orders)

1. Create a free project at [supabase.com](https://supabase.com).
2. Copy `.env.local.example` to `.env.local` and fill in your project URL and anon key (Dashboard → Project Settings → API).
3. Run [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor. This creates `profiles`, `orders`, and `order_items` tables with row-level security.
4. Restart the dev server. Signup/login now work, and checkout persists orders to Supabase for logged-in users.

## Tech stack

| Layer     | Tech                                   |
| --------- | -------------------------------------- |
| Framework | Next.js 16 (App Router, TypeScript)    |
| Styling   | Tailwind CSS v4                        |
| Backend   | Supabase (Auth + Postgres + RLS)       |
| Icons     | lucide-react                           |
| Fonts     | Poppins via `next/font`                |

## Project structure

```
src/
  app/               # routes: /, /restaurants, /restaurant/[slug],
                     # /checkout, /orders, /login, /signup
  components/        # Header, Hero, Features, Cities, Cuisines,
                     # PartnerCTA, AppDownload, RestaurantCard,
                     # CartDrawer, Footer, Logo
  context/           # CartContext, AuthContext
  lib/               # types, seed data, Supabase clients
supabase/
  schema.sql         # database schema + RLS policies
```

# Deploying Foodi

```
Browser → foodi.vercel.app (Next.js + rewrites) → foodi-api.onrender.com (Express) → Supabase
```

The frontend proxies `/auth/*` and `/api/*` to the Express server through
Next.js rewrites, so session cookies stay first-party and no CORS or
cookie changes are needed in production.

## 1. Deploy the Express API on Render

1. Go to [render.com](https://render.com) → sign up / log in **with GitHub**.
2. Click **New +** → **Web Service** → connect the `FOODI_BD` repository.
3. Fill in the service settings:
   - **Name:** `foodi-api` (the URL becomes `https://foodi-api-XXXX.onrender.com`)
   - **Language:** Node
   - **Branch:** `master`
   - **Root Directory:** `server`   ← important
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. Under **Environment Variables**, add:

   | Key | Value |
   | --- | --- |
   | `SUPABASE_URL` | `https://YOUR_PROJECT_REF.supabase.co` |
   | `SUPABASE_ANON_KEY` | your anon public key |
   | `CLIENT_ORIGIN` | your Vercel URL (add after step 2; placeholder is fine for now) |
   | `NODE_ENV` | `production` |

   (Render sets `PORT` automatically; the server reads it.)
5. Click **Deploy Web Service** and wait for "Live".
6. Test it: open `https://foodi-api-XXXX.onrender.com/health` — you should
   see `{"ok":true}`. Copy this base URL.

> Free-tier note: the service sleeps after ~15 min of inactivity; the
> first request after that takes ~30–60 s to wake it.

## 2. Deploy the frontend on Vercel

1. Go to [vercel.com](https://vercel.com) → sign up / log in **with GitHub**.
2. **Add New…** → **Project** → import `FOODI_BD`.
3. Framework preset auto-detects **Next.js**; leave Root Directory as the
   repo root and the build settings as detected.
4. Under **Environment Variables**, add exactly one:

   | Key | Value |
   | --- | --- |
   | `API_PROXY_TARGET` | `https://foodi-api-XXXX.onrender.com` (no trailing slash) |

   Do **not** set `NEXT_PUBLIC_API_URL` — leaving it unset makes the
   browser call the Vercel domain itself, which proxies to Render.
5. Click **Deploy**. You get `https://your-project.vercel.app`.

## 3. Point everything at the final URLs

1. Back in **Render** → your service → Environment: set
   `CLIENT_ORIGIN=https://your-project.vercel.app` → Save (it redeploys).
2. In **Supabase** → Authentication → URL Configuration: set
   **Site URL** to `https://your-project.vercel.app` so signup
   confirmation emails link to the live site instead of localhost.

## 4. Verify

- Open the Vercel URL → browse, add to cart.
- Log in → DevTools → Application → Cookies: `foodi_access` should be
  `HttpOnly`, `Secure`, `SameSite=Lax`, on the **vercel.app** domain.
- Place an order → it should appear on `/orders` and in the Supabase
  `orders` table.

## Redeploys

Both platforms watch the `master` branch — every `git push` redeploys
the frontend and (if `server/` changed) the API automatically.

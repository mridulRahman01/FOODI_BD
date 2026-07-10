import { Router, type Response } from "express";
import rateLimit from "express-rate-limit";
import { z } from "zod";
import type { Session } from "@supabase/supabase-js";
import { supabaseAnon, supabaseForUser } from "../supabase.js";
import { config } from "../config.js";
import { validate } from "../middleware/validate.js";
import { ApiError } from "../middleware/errorHandler.js";
import {
  ACCESS_COOKIE,
  REFRESH_COOKIE,
  requireAuth,
  type AuthedRequest,
} from "../middleware/requireAuth.js";

const router = Router();

/** Strict limiter on credential endpoints to slow brute-force attempts. */
const credentialLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many attempts. Please try again in 15 minutes." },
});

const cookieBase = {
  httpOnly: true,
  secure: config.isProd,
  sameSite: "lax" as const,
};

function setSessionCookies(res: Response, session: Session) {
  res.cookie(ACCESS_COOKIE, session.access_token, {
    ...cookieBase,
    path: "/",
    maxAge: (session.expires_in ?? 3600) * 1000,
  });
  // Refresh token is only ever sent to /auth — smaller exposure surface.
  res.cookie(REFRESH_COOKIE, session.refresh_token, {
    ...cookieBase,
    path: "/auth",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
}

function clearSessionCookies(res: Response) {
  res.clearCookie(ACCESS_COOKIE, { ...cookieBase, path: "/" });
  res.clearCookie(REFRESH_COOKIE, { ...cookieBase, path: "/auth" });
}

const credentialsSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(6).max(72),
});

const signupSchema = credentialsSchema.extend({
  name: z.string().trim().min(2).max(80),
});

router.post(
  "/signup",
  credentialLimiter,
  validate(signupSchema),
  async (req, res) => {
    const { name, email, password } = req.body;
    const { data, error } = await supabaseAnon().auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });
    if (error) throw new ApiError(400, error.message);

    if (!data.session) {
      // Email confirmation is enabled in Supabase — no session yet.
      res.status(201).json({ needsConfirmation: true });
      return;
    }
    setSessionCookies(res, data.session);
    res.status(201).json({
      user: { id: data.user!.id, email: data.user!.email ?? null },
    });
  }
);

router.post(
  "/login",
  credentialLimiter,
  validate(credentialsSchema),
  async (req, res) => {
    const { email, password } = req.body;
    const { data, error } = await supabaseAnon().auth.signInWithPassword({
      email,
      password,
    });
    // Same generic message whether the email exists or not.
    if (error || !data.session) {
      throw new ApiError(401, "Invalid email or password");
    }
    setSessionCookies(res, data.session);
    res.json({ user: { id: data.user.id, email: data.user.email ?? null } });
  }
);

router.post("/refresh", async (req, res) => {
  const refreshToken: string | undefined = req.cookies?.[REFRESH_COOKIE];
  if (!refreshToken) throw new ApiError(401, "No session");

  const { data, error } = await supabaseAnon().auth.refreshSession({
    refresh_token: refreshToken,
  });
  if (error || !data.session || !data.user) {
    clearSessionCookies(res);
    throw new ApiError(401, "Session expired");
  }
  setSessionCookies(res, data.session);
  res.json({ user: { id: data.user.id, email: data.user.email ?? null } });
});

router.post("/logout", async (req, res) => {
  const token: string | undefined = req.cookies?.[ACCESS_COOKIE];
  if (token) {
    // Revoke the session server-side too, not just in the browser.
    await supabaseForUser(token)
      .auth.signOut()
      .catch(() => {});
  }
  clearSessionCookies(res);
  res.json({ ok: true });
});

router.get("/me", requireAuth, (req, res) => {
  res.json({ user: (req as AuthedRequest).user });
});

export default router;

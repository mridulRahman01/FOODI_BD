import type { Request, RequestHandler } from "express";
import { supabaseAnon } from "../supabase.js";
import { ApiError } from "./errorHandler.js";

export const ACCESS_COOKIE = "foodi_access";
export const REFRESH_COOKIE = "foodi_refresh";

export interface AuthedRequest extends Request {
  user: { id: string; email: string | null };
  accessToken: string;
}

/**
 * Authenticates the request from the httpOnly session cookie (or a
 * Bearer header for non-browser clients). The token is verified against
 * Supabase on every request — revoked or expired sessions are rejected.
 */
export const requireAuth: RequestHandler = async (req, _res, next) => {
  const bearer = req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];
  const token: string | undefined = req.cookies?.[ACCESS_COOKIE] ?? bearer;
  if (!token) throw new ApiError(401, "Not authenticated");

  const { data, error } = await supabaseAnon().auth.getUser(token);
  if (error || !data.user) {
    throw new ApiError(401, "Session expired or invalid");
  }

  (req as AuthedRequest).user = {
    id: data.user.id,
    email: data.user.email ?? null,
  };
  (req as AuthedRequest).accessToken = token;
  next();
};

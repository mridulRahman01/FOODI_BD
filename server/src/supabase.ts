import { createClient } from "@supabase/supabase-js";
import { config } from "./config.js";

const clientOptions = {
  auth: { persistSession: false, autoRefreshToken: false },
};

/** Anonymous client — used for auth operations (login/signup/refresh). */
export function supabaseAnon() {
  return createClient(config.supabaseUrl, config.supabaseAnonKey, clientOptions);
}

/**
 * Client acting AS the authenticated user. Queries run with the user's JWT,
 * so Postgres row-level security stays enforced as a second defence layer —
 * even a bug in this API cannot read or write another user's rows.
 */
export function supabaseForUser(accessToken: string) {
  return createClient(config.supabaseUrl, config.supabaseAnonKey, {
    ...clientOptions,
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
  });
}

"use client";

/**
 * Typed client for the Express API (server/). All requests carry the
 * httpOnly session cookie — the browser never sees or stores tokens.
 */

// Dev: talk to the local Express server directly (CORS allows it).
// Production: default to same-origin relative URLs — Next.js rewrites
// (see next.config.ts) proxy /auth/* and /api/* to the Express server,
// keeping session cookies first-party. NEXT_PUBLIC_API_URL overrides both.
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  (process.env.NODE_ENV === "production" ? "" : "http://localhost:4000");

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** Thrown when the API server itself is unreachable (not running / offline). */
export class ApiUnavailableError extends Error {
  constructor() {
    super(
      "The Foodi API is not reachable. Start it with: npm run dev --prefix server"
    );
    this.name = "ApiUnavailableError";
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...init,
      credentials: "include",
      headers: { "Content-Type": "application/json", ...init?.headers },
    });
  } catch {
    throw new ApiUnavailableError();
  }
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(res.status, body.error ?? `Request failed (${res.status})`);
  }
  return body as T;
}

export interface ApiUser {
  id: string;
  email: string | null;
}

export interface ApiOrderItem {
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface ApiOrder {
  id: string;
  restaurantName: string;
  items: ApiOrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  address: string;
  phone: string;
  paymentMethod: string;
  status: string;
  createdAt: string;
}

export const authApi = {
  login: (email: string, password: string) =>
    request<{ user: ApiUser }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  signup: (name: string, email: string, password: string) =>
    request<{ user?: ApiUser; needsConfirmation?: boolean }>("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    }),
  logout: () => request<{ ok: true }>("/auth/logout", { method: "POST" }),
  me: () => request<{ user: ApiUser }>("/auth/me"),
  refresh: () => request<{ user: ApiUser }>("/auth/refresh", { method: "POST" }),
};

export const ordersApi = {
  create: (payload: {
    items: { itemId: string; quantity: number }[];
    address: string;
    phone: string;
    note?: string;
    paymentMethod: string;
  }) =>
    request<{ order: ApiOrder }>("/api/orders", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  list: () => request<{ orders: ApiOrder[] }>("/api/orders"),
};

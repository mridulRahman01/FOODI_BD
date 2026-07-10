import type { ErrorRequestHandler } from "express";

/** Error with an HTTP status that is safe to show to clients. */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Central error handler. Known ApiErrors return their message; anything
 * else is logged server-side and returns a generic 500 so internals
 * (stack traces, SQL, library errors) never leak to clients.
 */
export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ApiError) {
    res.status(err.status).json({ error: err.message });
    return;
  }
  console.error("[unhandled]", err);
  res.status(500).json({ error: "Internal server error" });
};

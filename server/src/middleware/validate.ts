import type { RequestHandler } from "express";
import type { ZodType } from "zod";
import { ApiError } from "./errorHandler.js";

/**
 * Validates and strips the request body against a zod schema.
 * Unknown fields are removed; the first validation problem becomes a 400.
 */
export function validate(schema: ZodType): RequestHandler {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const issue = result.error.issues[0];
      const path = issue.path.join(".");
      throw new ApiError(400, path ? `${path}: ${issue.message}` : issue.message);
    }
    req.body = result.data;
    next();
  };
}

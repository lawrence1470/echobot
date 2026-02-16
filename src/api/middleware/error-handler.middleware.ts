import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { DomainError } from "../../shared/errors/domain.error";
import { logger } from "../../utils/logger";

/**
 * Global error handler middleware
 * Converts errors into appropriate HTTP responses
 */
export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) {
  // Domain errors (business logic)
  if (err instanceof DomainError) {
    return res.status(err.statusCode).json({
      error: err.message,
      code: err.code,
    });
  }

  // Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({
      error: "Validation failed",
      code: "VALIDATION_ERROR",
      details: err.errors,
    });
  }

  // Unknown errors (log and return generic message)
  logger.error("Unexpected error", {
    error: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  });

  return res.status(500).json({
    error: "Internal server error",
    code: "INTERNAL_ERROR",
  });
}

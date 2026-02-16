import type { Request, Response, NextFunction } from "express";

/**
 * CORS middleware for landing page origins
 * Allows specific origins to make cross-origin requests
 */
export function createLandingCorsMiddleware(allowedOrigins: Set<string>) {
  return (req: Request, res: Response, next: NextFunction) => {
    const origin = req.headers.origin;

    if (origin && allowedOrigins.has(origin)) {
      res.setHeader("Access-Control-Allow-Origin", origin);
    }

    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    // Handle preflight
    if (req.method === "OPTIONS") {
      res.sendStatus(204);
      return;
    }

    next();
  };
}

/**
 * Parse allowed origins from environment
 */
export function parseAllowedOrigins(envVar?: string): Set<string> {
  const defaultOrigins = [
    "http://localhost:3001",
    "http://127.0.0.1:3001",
  ];

  const envOrigins = (envVar ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return new Set([...defaultOrigins, ...envOrigins]);
}

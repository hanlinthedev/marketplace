import type { ErrorRequestHandler } from "express";

import type { JsonErrorResponse } from "./not-found.js";

export class HttpError extends Error {
  public readonly status: number;
  public readonly code: string;

  public constructor(status: number, code: string, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  const status = err instanceof HttpError ? err.status : 500;
  const code = err instanceof HttpError ? err.code : "INTERNAL_SERVER_ERROR";
  const message =
    err instanceof HttpError ? err.message : "An unexpected error occurred.";

  const response: JsonErrorResponse = {
    error: {
      code,
      message,
      status,
    },
  };

  res.status(status).json(response);
};

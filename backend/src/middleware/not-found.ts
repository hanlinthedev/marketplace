import type { RequestHandler } from "express";

export type JsonErrorResponse = {
  error: {
    code: string;
    message: string;
    status: number;
  };
};

export const notFound: RequestHandler = (req, res) => {
  const response: JsonErrorResponse = {
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.originalUrl} was not found.`,
      status: 404,
    },
  };

  res.status(404).json(response);
};

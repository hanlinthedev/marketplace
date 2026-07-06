import { Router } from "express";

export type HealthResponse = {
  status: "ok";
  timestamp: string;
  database: {
    ready: boolean;
  };
};

export const healthRouter = Router();

healthRouter.get("/", (_req, res) => {
  const response: HealthResponse = {
    status: "ok",
    timestamp: new Date().toISOString(),
    database: {
      ready: false,
    },
  };

  res.status(200).json(response);
});

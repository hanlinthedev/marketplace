import { Router } from "express";

import { checkDatabaseReadiness } from "../db/prisma.js";

export type HealthResponse = {
  status: "ok";
  timestamp: string;
  database: {
    ready: boolean;
  };
};

export const healthRouter = Router();

healthRouter.get("/", async (_req, res) => {
  const databaseReady = await checkDatabaseReadiness();

  const response: HealthResponse = {
    status: "ok",
    timestamp: new Date().toISOString(),
    database: {
      ready: databaseReady,
    },
  };

  res.status(200).json(response);
});

import express, { type Router } from "express";

import { errorHandler } from "./middleware/error-handler.js";
import { notFound } from "./middleware/not-found.js";
import { apiRouter } from "./routes/index.js";

export const createApp = (routes: Router = apiRouter) => {
  const app = express();

  app.use(express.json());
  app.use("/api", routes);
  app.use(notFound);
  app.use(errorHandler);

  return app;
};

const app = createApp();

export default app;

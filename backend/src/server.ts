import app from "./app.js";
import { env } from "./config/env.js";

const port = env.PORT;

const server = app.listen(port, () => {
  console.log(`Backend API listening on port ${port}`);
});

const shutdown = (signal: NodeJS.Signals) => {
  console.log(`Received ${signal}; shutting down HTTP server.`);
  server.close(() => {
    process.exit(0);
  });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);

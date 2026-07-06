import app from "./app.js";

const DEFAULT_PORT = 3000;
const port = Number(process.env.PORT ?? DEFAULT_PORT);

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

import { Router } from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";

import { createApp } from "../app.js";
import { HttpError } from "../middleware/error-handler.js";

describe("app routing and middleware", () => {
  it("returns health status with timestamp and database readiness", async () => {
    const response = await request(createApp()).get("/api/health").expect(200);

    expect(response.body).toEqual({
      status: "ok",
      timestamp: expect.any(String),
      database: {
        ready: false,
      },
    });
    expect(Number.isNaN(Date.parse(response.body.timestamp))).toBe(false);
  });

  it("returns a consistent JSON error for unknown routes", async () => {
    const response = await request(createApp()).get("/missing").expect(404);

    expect(response.body).toEqual({
      error: {
        code: "NOT_FOUND",
        message: "Route GET /missing was not found.",
        status: 404,
      },
    });
  });

  it("routes thrown errors through the centralized error handler", async () => {
    const routes = Router();
    routes.get("/boom", () => {
      throw new HttpError(418, "TEAPOT", "Short and stout.");
    });

    const response = await request(createApp(routes)).get("/api/boom").expect(418);

    expect(response.body).toEqual({
      error: {
        code: "TEAPOT",
        message: "Short and stout.",
        status: 418,
      },
    });
  });
});

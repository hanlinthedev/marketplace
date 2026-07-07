import { afterEach, describe, expect, it, vi } from "vitest";

const originalEnv = { ...process.env };

const requiredEnv = {
  NODE_ENV: "test",
  PORT: "3000",
  DATABASE_URL: "postgresql://marketplace_user:marketplace_password@localhost:5432/marketplace?schema=public",
  JWT_SECRET: "replace-with-a-long-random-secret",
  JWT_EXPIRES_IN: "1h",
  BCRYPT_SALT_ROUNDS: "12",
};

describe("environment configuration", () => {
  afterEach(() => {
    vi.resetModules();
    process.env = { ...originalEnv };
  });

  it("fails with a clear configuration error when a required value is missing", async () => {
    process.env = {
      ...originalEnv,
      ...requiredEnv,
    };
    delete process.env.DATABASE_URL;

    await expect(import("../config/env.js")).rejects.toThrow(
      /Invalid backend configuration: DATABASE_URL/,
    );
  });

  it("exposes validated and typed environment values", async () => {
    process.env = {
      ...originalEnv,
      ...requiredEnv,
      PORT: "4242",
      BCRYPT_SALT_ROUNDS: "11",
    };

    const { env } = await import("../config/env.js");

    expect(env).toMatchObject({
      NODE_ENV: "test",
      PORT: 4242,
      DATABASE_URL: requiredEnv.DATABASE_URL,
      JWT_SECRET: requiredEnv.JWT_SECRET,
      JWT_EXPIRES_IN: "1h",
      BCRYPT_SALT_ROUNDS: 11,
    });
  });
});

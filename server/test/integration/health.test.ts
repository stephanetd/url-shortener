import { describe, it, expect } from "vitest";
import request from 'supertest';
import app from "../../src/app";

describe("GET /healthz", () => {
  it("should report a healthy application", async () => {
    const response = await request(app).get("/healthz").expect(200);

    expect(response.body.status).toEqual("ok");
    expect(response.body.database).toEqual("connected");
  });
});

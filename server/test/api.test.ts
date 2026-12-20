import { describe, it } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { Url } from "../src/models/url.model.js";
import { setupTestDatabase } from "./helpers/database.js";
import app from "../src/app.js";

setupTestDatabase(); // Before running tests, set up the test database

describe("POST /api/urls", () => {
  it("should shorten a valid URL", async () => {
    const originalUrl = "https://www.example.com";

    const response = await request(app)
      .post("/api/urls")
      .send({ originalUrl })
      .expect(201);

    // Regex to match a 6-character alphanumeric short code
    assert.match(response.body.shortCode, /^[A-Za-z0-9]{6}$/);

    // Check that the original URL in the response matches the one sent
    assert.equal(response.body.originalUrl, originalUrl);

    // Verify that the URL was saved in the database (persistence check)
    const savedUrl = await Url.findOne({ shortCode: response.body.shortCode });

    // Ensure that the saved URL exists and matches the original URL
    assert.ok(savedUrl);
    assert.equal(savedUrl.originalUrl, originalUrl);
  });

  it("should reject a malformed URL", async () => {
    // Send a POST request with an invalid URL and expect a 400 Bad Request response
    const response = await request(app)
      .post("/api/urls")
      .send({ originalUrl: "not-a-url" })
      .expect(400);
  });

  it("should reject a javascript URL", async () => {
    // Send a POST request with a javascript URL and expect a 400 Bad Request response
    const response = await request(app)
      .post("/api/urls")
      .send({ originalUrl: "javascript:alert(1)" })
      .expect(400);
  });

  it("should reject a missing originalUrl", async () => {
    // Send a POST request without the originalUrl field and expect a 400 Bad Request response
    const response = await request(app).post("/api/urls").send({}).expect(400);
  });

  it("should reject a non string URL", async () => {
    // Send a POST request with a non-string URL and expect a 400 Bad Request response
    const response = await request(app)
      .post("/api/urls")
      .send({ originalUrl: 123 })
      .expect(400);
  });

  it("should reject a URL exceeding 2048 characters", async () => {
    // Send a POST request with the oversized URL and expect a 400 Bad Request response
    const originalUrl = "https://example.com/" + "a".repeat(2049);

    await request(app).post("/api/urls").send({ originalUrl }).expect(400);
  });

  it("should reject an oversized request body", async () => {
    // Send a POST request with an oversized request body and expect a 413 Payload Too Large response
    await request(app)
      .post("/api/urls")
      .send({ originalUrl: "a".repeat(12000) })
      .expect(413);
  });
});

describe("GET /:shortCode", () => {
  it("should redirect to the original URL", async () => {
    const originalUrl = "https://example.com";

    await Url.create({
      originalUrl,
      shortCode: "aB3xK9",
    });

    await request(app)
      .get("/aB3xK9")
      .redirects(0)
      .expect(302)
      .expect("Location", originalUrl);
  });

  it("should return 404 for an unknown short code", async () => {
    await request(app).get("/zZz999").expect(404);
  });
});

describe("GET /healthz", () => {
  it("should report a healthy application", async () => {
    const response = await request(app).get("/healthz").expect(200);

    assert.equal(response.body.status, "ok");
    assert.equal(response.body.database, "connected");
  });
});

describe("URL shortening workflow", () => {
  it("should create and resolve a shortened URL", async () => {
    const originalUrl = "https://example.com/articles?id=123";

    const response = await request(app)
      .post("/api/urls")
      .send({ originalUrl })
      .expect(201);

    const { shortCode, shortUrl } = response.body;

    assert.match(shortCode, /^[A-Za-z0-9]{6}$/);

    const generatedUrl = new URL(shortUrl);

    assert.equal(generatedUrl.pathname, `/${shortCode}`);

    await request(app)
      .get(generatedUrl.pathname)
      .redirects(0)
      .expect(302)
      .expect("Location", originalUrl);
  });
});

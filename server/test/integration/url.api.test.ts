import { it, describe, expect } from 'vitest';
import request from 'supertest';
import { Url } from '../../src/models/url.model';
import app from '../../src/app';
import { env } from '../../src/config/env';


describe("URL API Integration", () => {
  describe("POST /api/urls", () => {
    it("should create a shortened URL", async () => {
      const originalUrl = "https://www.example.com";

      const response = await request(app)
        .post("/api/urls")
        .send({ originalUrl });

      expect(response.status).toBe(201);

      expect(response.body).toMatchObject({
        shortCode: expect.any(String),
        shortUrl: expect.any(String) 
      });

      expect(response.body.shortCode).toHaveLength(6);

      // Regex to match a 6-character alphanumeric short code
      expect(response.body.shortCode).toMatch(/^[A-Za-z0-9]{6}$/);

      expect(response.body.shortUrl).toBe(`${env.PUBLIC_BASE_URL}/${response.body.shortCode}`);
    });
  });


  describe("Invalid or missing URL return 400 Bad Request", () => {
    it("should reject a malformed URL", async () => {
        // Send a POST request with an invalid URL and expect a 400 Bad Request response
        const response = await request(app)
          .post("/api/urls")
          .send({ originalUrl: "not-a-url" });
        
        expect(response.status).toBe(400);
    });

    it("should reject a javascript URL", async () => {
      // Send a POST request with a javascript URL and expect a 400 Bad Request response
      const response = await request(app)
        .post("/api/urls")
        .send({ originalUrl: "javascript:alert(1)" });

      expect(response.status).toBe(400)
    });

    it("should reject a missing originalUrl", async () => {
      // Send a POST request without the originalUrl field and expect a 400 Bad Request response
      const response = await request(app).post("/api/urls").send({}).expect(400);
    });

    it("should reject a non string URL", async () => {
      // Send a POST request with a non-string URL and expect a 400 Bad Request response
      const response = await request(app)
        .post("/api/urls")
        .send({ originalUrl: 123 });

      expect(response.status).toBe(400)
    });

    it("should reject a URL exceeding 2048 characters", async () => {
      // Send a POST request with the oversized URL and expect a 400 Bad Request response
      const originalUrl = "https://example.com/" + "a".repeat(2049);

      await request(app).post("/api/urls").send({ originalUrl }).expect(400);
    });

    it("should reject an oversized request body with 413", async () => {
      // Send a POST request with an oversized request body and expect a 413 Payload Too Large response
      const response = await request(app)
        .post("/api/urls")
        .send({ originalUrl: "a".repeat(12000) });

      expect(response.status).toBe(413)
    });
  
  });




});

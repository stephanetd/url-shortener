import { it, describe, expect } from 'vitest';
import request from 'supertest';
import { Url } from '../../src/models/url.model.js';
import app from '../../src/app.js';
import { env } from '../../src/config/env.js';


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

    it('should persist the URL in the database', async () => {
      const originalUrl = 'https://www.databasetest.org';

      const response = await request(app)
        .post('/api/urls')
        .send({ originalUrl });

      expect(response.status).toBe(201);

      const savedUrl = await Url.findOne({
        shortCode: response.body.shortCode,
      });

      expect(savedUrl).not.toBeNull();
      expect(savedUrl?.originalUrl).toBe(originalUrl);
    });
    it("should reject a invalid URL", async () => {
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

  describe("GET /:code", () => {
    it("should redirect to the original URL", async () => {
        const originalUrl = 'https://example.com';

        await Url.create({
          originalUrl,
          shortCode: 'abc123',
        });

        await request(app)
          .get('/abc123')
          .redirects(0)
          .expect(302)
          .expect('Location', originalUrl);
    });

    it("should return 400 for a short code of invalid format", async () => {
        await request(app)
          .get('/unknown')
          .expect(400);
    });

    it("should return 404 for non existing short code", async () => {
        await request(app)
          .get('/k0Lh7N')
          .expect(404);
    });
    
  });

  describe("Complete URL lifecycle", () => {
    it('should create a URL and redirect successfully', async () => {
      const originalUrl = 'https://example.com';

      const response = await request(app)
        .post('/api/urls')
        .send({ originalUrl });

      expect(response.status).toBe(201);

      await request(app)
        .get(`/${response.body.shortCode}`)
        .redirects(0)
        .expect(302)
        .expect('Location', originalUrl);
    });
  });

});

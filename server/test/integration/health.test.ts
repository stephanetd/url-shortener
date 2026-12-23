import { describe, it, expect } from "vitest";
import request from 'supertest';
import app from "../../src/app.js";

describe("GET /healthz", () => {
    it('should return HTTP 200', async () => {
        await request(app)
        .get('/healthz')
        .expect(200);
    });

    it('should return a healthy status', async () => {
        const response = await request(app)
        .get('/healthz');

        expect(response.body).toMatchObject({
        status: 'ok',
        });
    });

    it('should return JSON', async () => {
        await request(app)
        .get('/healthz')
        .expect('Content-Type', /json/);
    });
});

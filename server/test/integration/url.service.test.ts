import {it, describe, expect} from 'vitest';
import { createShortUrl, getOriginalUrl } from '../../src/services/url.service.js';

import { Url } from '../../src/models/url.model.js';

describe("URL Service integration", () => {
    describe("createShortUrl()", () => {
        it("should create a shortened URL", async () => {
            const originalUrl = "https://example.com";

            await createShortUrl(originalUrl);

            const savedUrl = await Url.findOne({
                originalUrl,
            });

            expect(savedUrl).not.toBeNull();
            expect(savedUrl?.originalUrl).toBe(originalUrl);
            expect(savedUrl?.shortCode).toHaveLength(6);
        });
    });

        it("should persists multiple distinct URLs", async () => {
            await createShortUrl("http://example.com");
            await createShortUrl("http://example.org");

            const count = await Url.countDocuments();

            expect(count).toBe(2);
        });
    
    describe("getOriginalUrl()", () => {
        it('should retrieve the original URL', async () => {
            await Url.create({
                originalUrl: 'https://example.com',
                shortCode: 'abc123',
            });

            const originalUrl = await getOriginalUrl('abc123');

            expect(originalUrl).toBe('https://example.com');
        });

        it('should return null for a missing URL', async () => {
            
            const result = await getOriginalUrl("unknown");
            expect(result).toBe(null);
        });
    });

    describe('database constraints', () => {
        it('should reject duplicate short codes', async () => {
            await Url.create({
                originalUrl: 'https://example.com',
                shortCode: 'abc123',
            });

            await expect(
                Url.create({
                originalUrl: 'https://example.org',
                shortCode: 'abc123',
                })
            ).rejects.toMatchObject({
                code: 11000,
            });
        });
    });

});

import {describe, it, expect} from 'vitest';
import { isValidUrl } from '../../src/validators/url.validator.js';

describe("isValidUrl unit tests", () => {
    describe('valid URLs', () => {
        it.each([
            "https://example.com",
            "http://example.com",
            "https://example.com/path?query=value"
        ])("should accept %s", (url) => {
            expect(isValidUrl(url)).toBe(true);
        });
    });

    describe('Invalid URLs', () => {
        it.each([
            '',
            ' ',
            'not-a-url',
            'example.com',
            'https://',
        ])("should reject %s", (url)=> {
            expect(isValidUrl(url)).toBe(false);
        });
    });

    describe('unsupported protocols', () => {
        it.each([
        'ftp://example.com',
        'javascript:alert(1)',
        'file:///etc/passwd',
        'mailto:user@example.com',
        'data:text/plain,hello',
        ])('should reject %s', (url) => {
        expect(isValidUrl(url)).toBe(false);
        });
    });
});
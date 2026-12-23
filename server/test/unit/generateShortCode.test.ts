import { describe, it, expect } from "vitest";

import { generateShortCode } from "../../src/utils/generateShortCode.js";

describe("generateShortCode Unit tests", () => {
    it('should generate a string', () => {
        expect(typeof generateShortCode()).toBe("string");
    });

    it('should generate a code of 6 characters', () => {
        expect(generateShortCode()).toHaveLength(6);
    });

    it('shoud generate a URL-safe code', () => {
        expect(generateShortCode()).toMatch(/^[a-zA-Z0-9_-]+$/)
    });
    it('should not generate an empty code', () => {
    expect(generateShortCode()).not.toBe('');
  });
});
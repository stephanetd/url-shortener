import {describe, it, expect} from 'vitest';
import { isValidUrl } from '../../../src/validators/url.validator';

describe("isValidUrl tests", () => {
    it.each([
        "https://example.com",
        "http://example.com",
        "https://example.com/path?query=value"
    ])("should accept %s", (url) => {
        expect(isValidUrl(url)).toBe(true);
    });
    it.each([
        "",
        "not-a-url",
        'ftp://example.com',
        'javascript:alert(1)',
        'file:///etc/passwd',
    ])("should reject %s", (url)=> {
        expect(isValidUrl(url)).toBe(false);
    });

});
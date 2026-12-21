export const MAX_URL_LENGTH = 2048;
export function isValidUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value.length > MAX_URL_LENGTH) return false;

  const input = value.trim();

  if (
    input.length > MAX_URL_LENGTH ||
    !/^https?:\/\/[^/\\\s?#]/i.test(input) ||
    /[\s\\\u0000-\u001f\u007f]/u.test(input)
  ) {
    return false;
  }

  try {
    const url = new URL(value);

    return (
      ['http:', 'https:'].includes(url.protocol) &&
      Boolean(url.hostname) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}
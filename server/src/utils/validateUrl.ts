export const MAX_URL_LENGTH = 2048;

export function isValidUrl(value: unknown): value is string {
    if (typeof value !== 'string') {
        return false;
    }

    const input = value.trim();

    if (
        input.length > MAX_URL_LENGTH ||
        !/^https?:\/\//i.test(input) ||
        /[\r\n\t]/.test(input)
    ) {
        return false;
    }

    try {
        const url = new URL(input);
        return (
            ['http:', 'https:'].includes(url.protocol) &&
            !url.username &&
            !url.password
        )
    } catch {
        return false;
    }
    
}
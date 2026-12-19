const configuredBaseUrl = process.env.PUBLIC_BASE_URL;

if (configuredBaseUrl && process.env.NODE_ENV !== 'production') {
    throw new Error ('PUBLIC_BASE_URL is required in production environment');
}

export const publicBaseUrl = new URL(
    configuredBaseUrl ?? 'http://localhost:3000'
);
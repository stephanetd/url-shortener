const configuredBaseUrl = process.env.NODE_ENV === 'production' ? 
                        process.env.PUBLIC_BASE_URL : 
                        'http://localhost:3000'

if (!configuredBaseUrl) {
    throw new Error("ERROR! PUBLIC_BASE_URL (dev or prod env) is required!")
}

export const publicBaseUrl = new URL(configuredBaseUrl);
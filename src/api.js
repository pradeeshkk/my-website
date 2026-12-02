const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

if (import.meta.env.PROD && !configuredApiUrl) {
  throw new Error('Set VITE_API_URL to the deployed backend origin before building for production.');
}

export const API_URL = (configuredApiUrl || 'http://localhost:5000').replace(/\/+$/, '');

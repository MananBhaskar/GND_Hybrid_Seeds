const configuredApiUrl = import.meta.env.VITE_API_URL;
const defaultApiUrl = import.meta.env.PROD ? '/api' : 'http://localhost:5000/api';

export const apiUrl = (configuredApiUrl || defaultApiUrl).replace(/\/$/, '');

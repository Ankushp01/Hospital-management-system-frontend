import axios from 'axios';

const API_BASE_URL =
    import.meta.env.VITE_API_URL ||
    import.meta.env.VITE_BACKEND_URL ||
    'http://localhost:8000/api/v1';

// In-memory access token (never persisted in localStorage/sessionStorage)
let inMemoryAccessToken = null;
let onSessionRefreshed = null;
let onSessionExpired = null;
let refreshPromise = null;

export function setInMemoryAccessToken(token) {
    inMemoryAccessToken = token || null;
}

export function getInMemoryAccessToken() {
    return inMemoryAccessToken;
}

export function registerAuthHandlers({ onRefreshed, onExpired }) {
    onSessionRefreshed = onRefreshed;
    onSessionExpired = onExpired;
}

export const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    timeout: 15000,
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
    },
});

api.interceptors.request.use(
    (config) => {
        if (inMemoryAccessToken) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${inMemoryAccessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

const AUTH_NO_REFRESH_PATHS = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout'];

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const status = error.response?.status;
        const requestUrl = originalRequest?.url || '';

        const isAuthEndpoint = AUTH_NO_REFRESH_PATHS.some((path) => requestUrl.includes(path));

        if (status === 401 && originalRequest && !originalRequest._retry && !isAuthEndpoint) {
            originalRequest._retry = true;

            try {
                if (!refreshPromise) {
                    refreshPromise = api
                        .post('/auth/refresh')
                        .then((res) => {
                            const sessionData = res.data?.data;
                            if (!sessionData?.accessToken) {
                                throw new Error('Refresh did not return access token');
                            }
                            setInMemoryAccessToken(sessionData.accessToken);
                            if (onSessionRefreshed) {
                                onSessionRefreshed(sessionData);
                            }
                            return sessionData.accessToken;
                        })
                        .finally(() => {
                            refreshPromise = null;
                        });
                }

                const newAccessToken = await refreshPromise;
                originalRequest.headers = originalRequest.headers || {};
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                setInMemoryAccessToken(null);
                if (onSessionExpired) {
                    onSessionExpired();
                }
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

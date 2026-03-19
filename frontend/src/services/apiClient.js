import axios from 'axios';
import { BASE_URL } from '../components/helper';

const AUTH_STORAGE_KEY = 'user';
const TOKEN_STORAGE_KEY = 'token';
const REMEMBER_KEY = 'rememberMe';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const rememberMe = localStorage.getItem(REMEMBER_KEY) === 'true';
  const token = rememberMe
    ? localStorage.getItem(TOKEN_STORAGE_KEY)
    : sessionStorage.getItem(TOKEN_STORAGE_KEY) || localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = Number(error?.response?.status || 0);
    const rawMessage =
      error?.response?.data?.error ||
      error?.response?.data?.message ||
      '';
    const message = String(rawMessage).toLowerCase();

    const tokenIssue =
      message.includes('invalid or expired token') ||
      message.includes('token missing') ||
      message.includes('access denied') ||
      (message.includes('token') && (message.includes('invalid') || message.includes('expired')));

    if ((status === 400 || status === 401 || status === 403) && tokenIssue) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      localStorage.removeItem(REMEMBER_KEY);
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);

      if (error?.response?.data) {
        error.response.data.error = 'Session expired. Please login again.';
      }

      window.dispatchEvent(
        new CustomEvent('localkart:auth-expired', {
          detail: { reason: rawMessage || 'Token expired' },
        })
      );
    }

    return Promise.reject(error);
  }
);

export const unwrapResponse = (response) => response?.data;

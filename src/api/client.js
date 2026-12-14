import axios from "axios";
import { API_BASE_URL } from "../lib/config";
import { SESSION_EXPIRED_EVENT, clearSession, getToken } from "../lib/session";

export const api = axios.create({ baseURL: API_BASE_URL });

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const hadToken = Boolean(error.config?.headers?.Authorization);
    const isUnauthorized = error.response?.status === 401;

    // Requests can opt out (e.g. a wrong current password on change-password).
    if (isUnauthorized && hadToken && !error.config?.skipSessionExpiry) {
      clearSession();
      window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
    }
    return Promise.reject(error);
  }
);

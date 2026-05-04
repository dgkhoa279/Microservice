import axios, { AxiosError } from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '../store/authStore';
import type { ApiError } from '../types/api';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

export const axiosClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().accessToken;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError<ApiError>) => {
    const normalizedError: ApiError = error.response?.data || {
      code: error.response?.status || 500,
      message: error.message || 'Network error or server is down',
      timestamp: new Date().toISOString(),
    };

    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }

    return Promise.reject(normalizedError);
  }
);

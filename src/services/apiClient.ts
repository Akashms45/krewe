import {
  type AxiosError,
  type AxiosInstance,
  create,
  isAxiosError,
  type InternalAxiosRequestConfig,
} from 'axios';

import { ENV } from '@/constants';
import { type ApiError } from '@/types';

/**
 * Shared Axios instance configured from public environment variables.
 * Extend the interceptors below when integrating a backend or auth layer in future projects.
 */
export const apiClient: AxiosInstance = create({
  baseURL: ENV.API_BASE_URL,
  timeout: ENV.API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Future: attach authorization headers, correlation IDs, etc.
    return config;
  },
  (error: unknown) => Promise.reject(normalizeApiError(error)),
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(normalizeApiError(error)),
);

export function normalizeApiError(error: unknown): ApiError {
  if (isAxiosError(error)) {
    const axiosError = error as AxiosError<{ message?: string }>;
    return {
      message: axiosError.response?.data?.message ?? axiosError.message ?? 'Network request failed',
      statusCode: axiosError.response?.status ?? null,
      code: axiosError.code,
      details: axiosError.response?.data,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
      statusCode: null,
    };
  }

  return {
    message: 'An unexpected error occurred',
    statusCode: null,
  };
}

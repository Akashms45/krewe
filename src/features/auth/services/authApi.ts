import { apiClient, API_ENDPOINTS } from '@/services';

/**
 * Auth API service — ready to connect to your backend.
 * Currently UI uses local Redux state in src/store/slices/kreweSlice.ts.
 */
export const authApi = {
  sendOtp: (phone: string) => apiClient.post(API_ENDPOINTS.auth.sendOtp, { phone }),
  verifyOtp: (phone: string, code: string) =>
    apiClient.post(API_ENDPOINTS.auth.verifyOtp, { phone, code }),
  logout: () => apiClient.post(API_ENDPOINTS.auth.logout),
};

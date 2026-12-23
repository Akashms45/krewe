import { apiClient, API_ENDPOINTS } from '@/services';

/**
 * Account, settings, notifications & safety API service — ready to connect to your backend.
 */
export const accountApi = {
  getMe: () => apiClient.get(API_ENDPOINTS.account.me),
  updateProfile: (payload: Record<string, unknown>) =>
    apiClient.patch(API_ENDPOINTS.account.profile, payload),
  updateSettings: (payload: Record<string, unknown>) =>
    apiClient.patch(API_ENDPOINTS.account.settings, payload),
  listNotifications: () => apiClient.get(API_ENDPOINTS.account.notifications),
  markAllNotificationsRead: () => apiClient.post(API_ENDPOINTS.account.notificationsReadAll),
  listBlocked: () => apiClient.get(API_ENDPOINTS.account.blocked),
  unblock: (userId: string) => apiClient.delete(`${API_ENDPOINTS.account.blocked}/${userId}`),
  submitReport: (reason: string) => apiClient.post(API_ENDPOINTS.account.reports, { reason }),
  deleteAccount: () => apiClient.delete(API_ENDPOINTS.account.me),
};

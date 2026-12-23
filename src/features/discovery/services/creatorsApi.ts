import { apiClient, API_ENDPOINTS } from '@/services';

/**
 * Creators discovery API service — ready to connect to your backend.
 */
export const creatorsApi = {
  list: (params?: { query?: string; category?: string; maxBudget?: number }) =>
    apiClient.get(API_ENDPOINTS.creators.list, { params }),
  getById: (id: string) => apiClient.get(API_ENDPOINTS.creators.byId(id)),
  getCategories: () => apiClient.get(API_ENDPOINTS.creators.categories),
  toggleSave: (id: string) => apiClient.post(API_ENDPOINTS.creators.save(id)),
  submitReview: (id: string, payload: { rating: number; comment: string }) =>
    apiClient.post(API_ENDPOINTS.creators.reviews(id), payload),
};

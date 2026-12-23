import { apiClient, API_ENDPOINTS } from '@/services';

/**
 * Posts & creator workspace API service — ready to connect to your backend.
 */
export const postsApi = {
  list: () => apiClient.get(API_ENDPOINTS.posts.list),
  getById: (id: string) => apiClient.get(API_ENDPOINTS.posts.byId(id)),
  create: (payload: {
    title: string;
    category: string;
    caption: string;
    tags: string[];
    status: 'published' | 'draft';
  }) => apiClient.post(API_ENDPOINTS.posts.create, payload),
  toggleLike: (id: string) => apiClient.post(API_ENDPOINTS.posts.like(id)),
  toggleSave: (id: string) => apiClient.post(API_ENDPOINTS.posts.save(id)),
};

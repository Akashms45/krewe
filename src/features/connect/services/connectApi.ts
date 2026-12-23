import { apiClient, API_ENDPOINTS } from '@/services';

/**
 * Enquiries & messaging API service — ready to connect to your backend.
 */
export const connectApi = {
  sendEnquiry: (payload: {
    creatorId: string;
    deliverable: string;
    budget: string;
    timeline: string;
    message: string;
  }) => apiClient.post(API_ENDPOINTS.connect.enquiries, payload),
  listThreads: () => apiClient.get(API_ENDPOINTS.connect.threads),
  sendMessage: (threadId: string, text: string) =>
    apiClient.post(API_ENDPOINTS.connect.threadMessages(threadId), { text }),
};

/**
 * Central API endpoint constants.
 * Update paths here when connecting your real backend API.
 */
export const API_ENDPOINTS = {
  auth: {
    sendOtp: '/auth/otp/send',
    verifyOtp: '/auth/otp/verify',
    logout: '/auth/logout',
  },
  creators: {
    list: '/creators',
    byId: (id: string) => `/creators/${id}`,
    categories: '/creators/categories',
    save: (id: string) => `/creators/${id}/save`,
    reviews: (id: string) => `/creators/${id}/reviews`,
  },
  posts: {
    list: '/posts',
    byId: (id: string) => `/posts/${id}`,
    create: '/posts',
    like: (id: string) => `/posts/${id}/like`,
    save: (id: string) => `/posts/${id}/save`,
  },
  connect: {
    enquiries: '/enquiries',
    threads: '/messages/threads',
    threadMessages: (threadId: string) => `/messages/threads/${threadId}`,
  },
  account: {
    me: '/account/me',
    profile: '/account/profile',
    settings: '/account/settings',
    notifications: '/account/notifications',
    notificationsReadAll: '/account/notifications/read-all',
    blocked: '/account/blocked',
    reports: '/account/reports',
  },
} as const;

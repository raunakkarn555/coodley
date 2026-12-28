import { api } from '../api';

export const inboxApi = {
  list: (type = 'all') => api.post('/admin-inbox', { action: 'list', type }),
  markRead: (entryId) => api.post('/admin-inbox', { action: 'markRead', entryId }),
  delete: (entryId) => api.post('/admin-inbox', { action: 'delete', entryId }),
};

export const analyticsApi = {
  get: (days = 14) => api.post('/admin-analytics', { days }),
};

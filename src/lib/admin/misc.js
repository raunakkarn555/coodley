import { api } from '../api';

export const settingsApi = {
  get: (key) => api.post('/admin-settings', { action: 'get', key }),
  getAll: () => api.post('/admin-settings', { action: 'get' }),
  update: (key, data) => api.post('/admin-settings', { action: 'update', key, data }),
};

export const publishQueueApi = {
  list: () => api.post('/publish-queue', { action: 'list' }),
  clear: () => api.post('/publish-queue', { action: 'clear' }),
};

export const deployApi = {
  trigger: () => api.post('/deploy', {}),
};

export const exportApi = {
  page: (collectionName, cursor) => api.post('/admin-export', { collection: collectionName, cursor }),
};

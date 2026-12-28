import { api } from '../api';

const call = (payload) => api.post('/admin-posts', payload);

export const postsApi = {
  create: (fields) => call({ action: 'create', ...fields }),
  update: (postId, fields) => call({ action: 'update', postId, ...fields }),
  delete: (postId) => call({ action: 'delete', postId }),
  publish: (postId) => call({ action: 'publish', postId }),
  unpublish: (postId) => call({ action: 'unpublish', postId }),
};

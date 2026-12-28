import { api } from '../api';

const call = (payload) => api.post('/admin-ebooks', payload);

export const ebooksApi = {
  create: (title) => call({ action: 'create', title }),
  update: (ebookId, fields) => call({ action: 'update', ebookId, ...fields }),
  delete: (ebookId) => call({ action: 'delete', ebookId }),
  publish: (ebookId) => call({ action: 'publish', ebookId }),
  unpublish: (ebookId) => call({ action: 'unpublish', ebookId }),
  getFile: (ebookId) => call({ action: 'getFile', ebookId }),
};

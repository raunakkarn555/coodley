import { api } from '../api';

export const projectsApi = {
  list: (status = 'pending') => api.post('/admin-projects', { action: 'list', status }),
  approve: (projectId) => api.post('/admin-projects', { action: 'approve', projectId }),
  reject: (projectId) => api.post('/admin-projects', { action: 'reject', projectId }),
};

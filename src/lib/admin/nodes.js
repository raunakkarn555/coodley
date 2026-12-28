import { api } from '../api';

const call = (payload) => api.post('/admin-nodes', payload);

export const nodesApi = {
  create: (fields) => call({ action: 'create', ...fields }),
  update: (nodeId, fields) => call({ action: 'update', nodeId, ...fields }),
  rename: (nodeId, title) => call({ action: 'rename', nodeId, title }),
  reorder: (nodeId, { beforeId, afterId }) => call({ action: 'reorder', nodeId, beforeId, afterId }),
  move: (nodeId, newParentId) => call({ action: 'move', nodeId, newParentId }),
  duplicate: (nodeId) => call({ action: 'duplicate', nodeId }),
  archive: (nodeId) => call({ action: 'archive', nodeId }),
  restore: (nodeId) => call({ action: 'restore', nodeId }),
  delete: (nodeId) => call({ action: 'delete', nodeId }),
  publish: (nodeId) => call({ action: 'publish', nodeId }),
  unpublish: (nodeId) => call({ action: 'unpublish', nodeId }),
  saveBody: (nodeId, bodyMd, resources) => call({ action: 'saveBody', nodeId, bodyMd, resources }),
};

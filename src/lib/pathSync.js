import { api } from './api';

/** Cloud copy status + units (free trial allowance or Orbit plan). Never throws: offline = local only. */
export async function fetchPathStatus() {
  try {
    return await api.get('/path-sync');
  } catch {
    return null;
  }
}

/** Save to the cloud. Returns the server answer, or null when the server can't be reached. */
export async function savePathToCloud(units) {
  try {
    return await api.put('/path-sync', { units });
  } catch {
    return null;
  }
}

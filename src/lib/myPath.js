// "My Path": which units a learner picked for the Progress Tracker.
// Stored in this browser's localStorage (same model as the free-plan progress). The tracker is a
// static page, so it reads the same key directly: see public/tools/progress-tracker/index.html.
export const PATH_KEY = 'coodley-my-path';

export function getMyPath() {
  if (typeof window === 'undefined') return null;
  try {
    const p = JSON.parse(window.localStorage.getItem(PATH_KEY) || 'null');
    return p && Array.isArray(p.units) && p.units.length ? p : null;
  } catch {
    return null;
  }
}

export function saveMyPath(uid, units) {
  try {
    window.localStorage.setItem(PATH_KEY, JSON.stringify({ uid, units, updatedAt: Date.now() }));
    return true;
  } catch {
    return false;
  }
}

export function clearMyPath() {
  try { window.localStorage.removeItem(PATH_KEY); } catch { /* ignore */ }
}

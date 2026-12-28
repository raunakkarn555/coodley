// Remembers the course page a visitor tried to enroll from, so login or Google signup returns them there.
const KEY = 'coodley-after-login';
export const saveReturn = (path) => { try { sessionStorage.setItem(KEY, path); } catch { /* storage blocked */ } };
export const readReturn = () => { try { return sessionStorage.getItem(KEY); } catch { return null; } };
export const clearReturn = () => { try { sessionStorage.removeItem(KEY); } catch { /* storage blocked */ } };

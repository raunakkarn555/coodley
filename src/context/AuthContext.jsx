import { effectivePlan } from '../lib/cloudAccess';
import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onIdTokenChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { api } from '../lib/api';

const AuthContext = createContext(null);

/**
 * Wraps the whole app. Tracks the Firebase Auth user + the `role` custom
 * claim (user/editor/admin/owner — see netlify/functions/_lib/requireRole.js
 * for the server-side source of truth; this is UX only).
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [claims, setClaims] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paid, setSubscription] = useState(null);
  const [grant, setGrant] = useState(null);

  useEffect(() => {
    // `auth` is null during SSG prerender (Node, no browser) and in local
    // dev before .env has real Firebase keys — see src/lib/firebase.js.
    // Stay in a resolved "logged out" state rather than crashing.
    if (!auth) {
      setLoading(false);
      return undefined;
    }
    return onIdTokenChanged(auth, async (firebaseUser) => {
        if (!firebaseUser) {
          setUser(null);
          try { localStorage.removeItem('coodley-signed-in'); } catch { /* storage blocked */ }
          setClaims(null);
          setLoading(false);
          return;
        }
        setUser(firebaseUser);
        // The static /study/ pages have no Firebase; this flag tells them someone is signed in.
        try { localStorage.setItem('coodley-signed-in', '1'); } catch { /* storage blocked */ }
        try {
          const result = await firebaseUser.getIdTokenResult();
          setClaims(result.claims);
        } catch {
          setClaims(null);
        }
        setLoading(false);
      });
  }, []);

  // Make sure users/{uid} exists. The server creates it on the first /me call
  // (and counts the signup in stats). Best-effort + once per uid per tab —
  // never blocks or breaks login if the Function is unavailable.
  useEffect(() => {
    if (!user?.uid || typeof window === 'undefined') return;
    const key = `coodley:me:${user.uid}`;
    try {
      if (window.sessionStorage.getItem(key)) return;
    } catch {
      /* storage blocked — just try */
    }
    api
      .get('/me')
      .then(() => {
        try {
          window.sessionStorage.setItem(key, '1');
        } catch {
          /* ignore */
        }
      })
      .catch(() => {});
  }, [user?.uid]);

  // Live Orbit-plan state from users/{uid}.subscription (written only by the
  // server after a verified Cashfree payment — see netlify/functions/_lib/subscription.js).
  useEffect(() => {
    if (!user || !db) {
      setSubscription(null);
      setGrant(null);
      return undefined;
    }
    return onSnapshot(
      doc(db, 'users', user.uid),
      (snap) => {
        const sub = snap.data()?.subscription;
        const ms = sub?.expiresAt?.toMillis ? sub.expiresAt.toMillis() : sub?.expiresAtISO ? Date.parse(sub.expiresAtISO) : 0;
        setSubscription(sub ? { status: sub.status, plan: sub.plan, expiresAtMs: ms } : null);
        const g = snap.data()?.cloudGrant;
        setGrant(g ? { permanent: !!g.permanent, expiresAtMs: g.expiresAt?.toMillis ? g.expiresAt.toMillis() : 0 } : null);
      },
      () => { setSubscription(null); setGrant(null); },
    );
  }, [user]);

  const role = claims?.role || (user ? 'user' : null);

  // Orbit access = admin/owner (lifetime), a free grant from the admin panel, or an active paid plan.
  const subscription = effectivePlan(role, paid, grant);
  const isCloud = !!subscription && subscription.status === 'active' && subscription.expiresAtMs > Date.now();

  // Emails are sent by our own Netlify Function (branded, from the Coodley
  // domain → inbox, not spam). If that function / email provider is
  // unavailable we fall back to Firebase's default email so the flow never breaks.
  const sendVerification = useCallback(async () => {
    if (!auth.currentUser) throw new Error('No user is currently signed in.');
    try {
      await api.post('/send-auth-email', { type: 'verify' });
    } catch (err) {
      if (err?.status === 429) {
        const e = new Error('Too many requests');
        e.code = 'auth/too-many-requests';
        throw e;
      }
      await sendEmailVerification(auth.currentUser);
    }
  }, []);

  const signup = useCallback(
    async (email, password) => {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      // Account already exists at this point — if the email can't be sent, the
      // user can hit "Email Dobara Bhejo" on the verify page.
      await sendVerification().catch(() => {});
      return cred.user;
    },
    [sendVerification],
  );

  const login = useCallback(async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  }, []);

  const loginWithGoogle = useCallback(async () => {
    const provider = new GoogleAuthProvider();
    const cred = await signInWithPopup(auth, provider);
    return cred.user;
  }, []);

  const logout = useCallback(() => signOut(auth), []);

  const resetPassword = useCallback(async (email) => {
    try {
      await api.post('/send-auth-email', { type: 'reset', email });
    } catch (err) {
      if (err?.status === 429) {
        const e = new Error('Too many requests');
        e.code = 'auth/too-many-requests';
        throw e;
      }
      await sendPasswordResetEmail(auth, email);
    }
  }, []);

  /**
   * Force a fresh ID token — call this right after a role change (e.g.
   * an owner just promoted you) so the new custom claim takes effect
   * immediately in this tab, instead of waiting for the old token to
   * expire (~1h) or the next natural refresh.
   */
  const refreshToken = useCallback(async () => {
    if (!auth.currentUser) return null;
    const result = await auth.currentUser.getIdTokenResult(true);
    setClaims(result.claims);
    return result;
  }, []);

  const value = useMemo(
    () => ({
      user,
      claims,
      role,
      loading,
      subscription,
      isCloud,
      signup,
      login,
      loginWithGoogle,
      logout,
      resetPassword,
      sendVerification,
      refreshToken,
    }),
    [user, claims, role, loading, subscription, isCloud, signup, login, loginWithGoogle, logout, resetPassword, sendVerification, refreshToken],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}

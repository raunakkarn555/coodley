import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc, getDocs, collection, query, where, updateDoc } from 'firebase/firestore';
import { EmailAuthProvider, reauthenticateWithCredential, updatePassword } from 'firebase/auth';
import { db, auth } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { authErrorMessage } from '../../lib/authErrors';
import { useToast } from '../../components/ui/Toast';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Skeleton from '../../components/ui/Skeleton';

function DashboardSettingsPage() {
  const { user, logout, resetPassword } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [emailPrefs, setEmailPrefs] = useState({ productUpdates: true, weeklyDigest: false });
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [resetSending, setResetSending] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isPasswordAccount = user?.providerData?.some((p) => p.providerId === 'password');

  useEffect(() => {
    if (!user || !db) return;
    getDoc(doc(db, 'users', user.uid))
      .then((snap) => setEmailPrefs(snap.data()?.emailPrefs || { productUpdates: true, weeklyDigest: false }))
      .finally(() => setLoading(false));
  }, [user]);

  const toggleEmailPref = async (key) => {
    const next = { ...emailPrefs, [key]: !emailPrefs[key] };
    setEmailPrefs(next);
    try {
      await updateDoc(doc(db, 'users', user.uid), { emailPrefs: next });
    } catch (err) {
      showToast(err.message || 'Could not save.', 'error');
    }
  };

  const sendResetLink = async () => {
    setPasswordError('');
    setResetSending(true);
    try {
      await resetPassword(user.email);
      showToast('Reset link sent. Check your inbox and spam folder.');
    } catch (err) {
      setPasswordError(authErrorMessage(err));
    } finally {
      setResetSending(false);
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    setPasswordError('');
    if (newPassword.length < 6) return setPasswordError('The new password must be at least 6 characters.');
    setPasswordSaving(true);
    try {
      const cred = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(auth.currentUser, cred);
      await updatePassword(auth.currentUser, newPassword);
      setCurrentPassword('');
      setNewPassword('');
      showToast('Password changed.');
    } catch (err) {
      setPasswordError(authErrorMessage(err));
    } finally {
      setPasswordSaving(false);
    }
  };

  const downloadData = async () => {
    setExporting(true);
    try {
      const [userSnap, progressSnap, bookmarksSnap, notesSnap] = await Promise.all([
        getDoc(doc(db, 'users', user.uid)),
        getDocs(query(collection(db, 'progress'), where('uid', '==', user.uid))),
        getDocs(query(collection(db, 'bookmarks'), where('uid', '==', user.uid))),
        getDocs(query(collection(db, 'notes'), where('uid', '==', user.uid))),
      ]);
      const payload = {
        profile: userSnap.data(),
        progress: progressSnap.docs.map((d) => d.data()),
        bookmarks: bookmarksSnap.docs.map((d) => d.data()),
        notes: notesSnap.docs.map((d) => d.data()),
        exportedAt: new Date().toISOString(),
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'coodley-my-data.json';
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      showToast(err.message || 'Export failed.', 'error');
    } finally {
      setExporting(false);
    }
  };

  const deleteAccount = async () => {
    await api.post('/delete-account', {});
    showToast('Account deleted.');
    await logout();
    navigate('/', { replace: true });
  };

  if (loading) return <Skeleton height="300px" />;

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Settings</h1>
      </div>

      <div style={{ maxWidth: '560px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', marginBottom: '12px' }}>Email preferences</h3>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '.86rem', color: 'var(--text2)', marginBottom: '8px' }}>
            <input type="checkbox" checked={emailPrefs.productUpdates} onChange={() => toggleEmailPref('productUpdates')} />
            Product updates (naye tracks, major features)
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '.86rem', color: 'var(--text2)' }}>
            <input type="checkbox" checked={emailPrefs.weeklyDigest} onChange={() => toggleEmailPref('weeklyDigest')} />
            Weekly progress digest
          </label>
        </div>

        {isPasswordAccount && (
          <div>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', marginBottom: '12px' }}>Change password</h3>
            {passwordError && <div className="auth-error">{passwordError}</div>}
            <form onSubmit={changePassword}>
              <div className="auth-field">
                <label className="admin-field-label" htmlFor="current-password">
                  Current password
                </label>
                <input id="current-password" type="password" className="admin-input" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
              </div>
              <div className="auth-field">
                <label className="admin-field-label" htmlFor="new-password">
                  New password
                </label>
                <input id="new-password" type="password" className="admin-input" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required minLength={6} />
              </div>
              <button type="submit" className="btn-primary" style={{ padding: '8px 18px', fontSize: '.84rem' }} disabled={passwordSaving}>
                {passwordSaving ? 'Updating…' : 'Update password'}
              </button>
              <div style={{ marginTop: '12px', fontSize: '.82rem', color: 'var(--text3)' }}>
                Forgot your current password?{' '}
                <button
                  type="button"
                  onClick={sendResetLink}
                  disabled={resetSending}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'var(--accent)', fontWeight: 600, cursor: 'pointer', fontSize: 'inherit' }}
                >
                  {resetSending ? 'Sending…' : 'Email me a reset link'}
                </button>{' '}
                (check your spam folder too).
              </div>
            </form>
          </div>
        )}

        <div>
          <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', marginBottom: '12px' }}>Your data</h3>
          <button type="button" className="btn-ghost" onClick={downloadData} disabled={exporting}>
            {exporting ? 'Preparing…' : 'Download my data (JSON)'}
          </button>
        </div>

        <div style={{ padding: '18px', background: 'rgba(245,101,101,0.08)', border: '1px solid rgba(245,101,101,0.25)', borderRadius: 'var(--radius)' }}>
          <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1rem', marginBottom: '8px', color: '#f56565' }}>Danger zone</h3>
          <p style={{ fontSize: '.82rem', color: 'var(--text2)', marginBottom: '12px' }}>
            Deleting your account permanently removes your progress, bookmarks and notes. This cannot be undone.
          </p>
          <button type="button" className="btn-ghost" style={{ color: '#f56565', borderColor: 'rgba(245,101,101,0.3)' }} onClick={() => setConfirmDelete(true)}>
            Delete my account
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete your account permanently?"
        body="This cannot be undone. Your progress, bookmarks, notes and account will all be deleted."
        confirmLabel="Yes, delete everything"
        danger
        onConfirm={deleteAccount}
        onClose={() => setConfirmDelete(false)}
      />
    </div>
  );
}

export const Component = DashboardSettingsPage;
export default DashboardSettingsPage;

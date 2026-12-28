import { useEffect, useState } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { updateProfile } from 'firebase/auth';
import { db, auth } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { useToast } from '../../components/ui/Toast';
import Avatar from '../../components/dashboard/Avatar';
import Skeleton from '../../components/ui/Skeleton';
import UpgradeNotice from '../../components/ui/UpgradeNotice';
import Icon from '../../components/ui/Icon';
import { BUILTIN_AVATARS } from '../../config/avatars';

function ProfilePage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [displayName, setDisplayName] = useState('');
  const [photoURL, setPhotoURL] = useState(null);
  const [saving, setSaving] = useState(false);
  const [avatarTab, setAvatarTab] = useState('builtin');
  const [linkInput, setLinkInput] = useState('');
  const [avatarSaving, setAvatarSaving] = useState(false);
  const [avatarError, setAvatarError] = useState('');
  const [avatarQuota, setAvatarQuota] = useState(false);

  const hasGoogle = user?.providerData?.some((p) => p.providerId === 'google.com');

  useEffect(() => {
    if (!user || !db) return;
    getDoc(doc(db, 'users', user.uid))
      .then((snap) => {
        const data = snap.data();
        setDisplayName(data?.displayName || user.displayName || '');
        setPhotoURL(data?.photoURL || user.photoURL || null);
      })
      .finally(() => setLoading(false));
  }, [user]);

  const saveName = async () => {
    setSaving(true);
    try {
      await updateDoc(doc(db, 'users', user.uid), { displayName });
      if (auth.currentUser) await updateProfile(auth.currentUser, { displayName });
      showToast('Profile saved.');
    } catch (err) {
      showToast(err.message || 'Could not save.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const applyAvatar = async (type, value) => {
    setAvatarError('');
    setAvatarQuota(false);
    setAvatarSaving(true);
    try {
      const res = await api.post('/set-avatar', { type, value });
      setPhotoURL(res.photoURL);
      showToast('Avatar updated.');
    } catch (err) {
      setAvatarError(err.message || 'Could not set the avatar.');
      setAvatarQuota(!!err.quotaExceeded);
    } finally {
      setAvatarSaving(false);
    }
  };

  if (loading) return <Skeleton height="200px" />;

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Profile</h1>
      </div>

      <div style={{ maxWidth: '560px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Avatar photoURL={photoURL} displayName={displayName} email={user?.email} size={64} />
          <div>
            <p style={{ fontFamily: 'var(--font-head)' }}>{displayName || 'No name set'}</p>
            <p style={{ color: 'var(--text3)', fontSize: '.82rem' }}>{user?.email}</p>
          </div>
        </div>

        <div>
          <label className="admin-field-label" htmlFor="profile-name">
            Display name
          </label>
          <input id="profile-name" className="admin-input" value={displayName} onChange={(e) => setDisplayName(e.target.value)} style={{ marginBottom: '10px' }} />
          <button type="button" className="btn-primary" style={{ padding: '8px 18px', fontSize: '.84rem' }} onClick={saveName} disabled={saving}>
            {saving ? 'Saving…' : 'Save name'}
          </button>
        </div>

        <div>
          <p className="admin-field-label">Avatar</p>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
            {hasGoogle && (
              <button type="button" className="btn-ghost" style={avatarTab === 'google' ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : undefined} onClick={() => setAvatarTab('google')}>
                Google photo
              </button>
            )}
            <button type="button" className="btn-ghost" style={avatarTab === 'builtin' ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : undefined} onClick={() => setAvatarTab('builtin')}>
              Built-in
            </button>
            <button type="button" className="btn-ghost" style={avatarTab === 'link' ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : undefined} onClick={() => setAvatarTab('link')}>
              Image link
            </button>
          </div>

          <UpgradeNotice message={avatarError} upgrade={avatarQuota} />

          {avatarTab === 'google' && (
            <button type="button" className="btn-primary" disabled={avatarSaving} onClick={() => applyAvatar('google')}>
              Use my Google photo
            </button>
          )}

          {avatarTab === 'builtin' && (
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {BUILTIN_AVATARS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  disabled={avatarSaving}
                  onClick={() => applyAvatar('builtin', a.id)}
                  style={{ width: '52px', height: '52px', borderRadius: '50%', background: `${a.color}33`, border: '2px solid transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  aria-label={a.id}
                >
                  <Icon name={a.icon} size={24} color={a.color} />
                </button>
              ))}
            </div>
          )}

          {avatarTab === 'link' && (
            <div style={{ display: 'flex', gap: '8px' }}>
              <input className="admin-input" placeholder="https://images.pexels.com/..." value={linkInput} onChange={(e) => setLinkInput(e.target.value)} />
              <button type="button" className="btn-primary" disabled={avatarSaving || !linkInput} onClick={() => applyAvatar('link', linkInput)}>
                Use
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export const Component = ProfilePage;
export default ProfilePage;

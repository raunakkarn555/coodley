import { useEffect, useState } from 'react';
import { settingsApi } from '../../lib/admin/misc';
import { IMAGE_HOSTS } from '../../config/imageHosts';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/ui/Toast';
import Skeleton from '../../components/ui/Skeleton';
import ExportBackup from '../../components/admin/ExportBackup';

export default function SettingsPage() {
  const { role } = useAuth();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [general, setGeneral] = useState({ siteName: '', tagline: '', socials: {}, announcement: { enabled: false, text: '' }, featuredTracks: [] });
  const [extraHosts, setExtraHosts] = useState([]);
  const [newHost, setNewHost] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const all = await settingsApi.getAll();
        setGeneral({
          siteName: all.general?.siteName || 'Coodley',
          tagline: all.general?.tagline || '',
          socials: all.general?.socials || {},
          announcement: all.general?.announcement || { enabled: false, text: '' },
          featuredTracks: all.general?.featuredTracks || [],
        });
        setExtraHosts(all.imageHosts?.extraHosts || []);
      } catch (err) {
        showToast(err?.message || 'Settings load nahi ho paaye.', 'error');
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveGeneral = async () => {
    setSaving(true);
    try {
      await settingsApi.update('general', general);
      showToast('Settings saved.');
    } catch (err) {
      showToast(err.message || 'Save fail ho gaya.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const addHost = async () => {
    const h = newHost.trim().toLowerCase();
    if (!h) return;
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(h)) return showToast('Bare hostname do, jaise cdn.example.com', 'error');
    const next = [...extraHosts, h];
    try {
      await settingsApi.update('imageHosts', { extraHosts: next });
      setExtraHosts(next);
      setNewHost('');
      showToast('Host added.');
    } catch (err) {
      showToast(err.message || 'Add fail ho gaya.', 'error');
    }
  };

  const removeHost = async (h) => {
    const next = extraHosts.filter((x) => x !== h);
    try {
      await settingsApi.update('imageHosts', { extraHosts: next });
      setExtraHosts(next);
    } catch (err) {
      showToast(err.message || 'Remove fail ho gaya.', 'error');
    }
  };

  if (loading) return <Skeleton height="300px" />;

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Settings</h1>
      </div>

      <div style={{ maxWidth: '640px', display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '36px' }}>
        <div>
          <label className="admin-field-label" htmlFor="set-name">
            Site name
          </label>
          <input id="set-name" className="admin-input" value={general.siteName} onChange={(e) => setGeneral((g) => ({ ...g, siteName: e.target.value }))} />
        </div>
        <div>
          <label className="admin-field-label" htmlFor="set-tagline">
            Tagline
          </label>
          <input id="set-tagline" className="admin-input" value={general.tagline} onChange={(e) => setGeneral((g) => ({ ...g, tagline: e.target.value }))} />
        </div>
        <div>
          <label className="admin-field-label" htmlFor="set-github">
            GitHub URL
          </label>
          <input
            id="set-github"
            className="admin-input"
            value={general.socials.github || ''}
            onChange={(e) => setGeneral((g) => ({ ...g, socials: { ...g.socials, github: e.target.value } }))}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input
            id="set-announce-enabled"
            type="checkbox"
            checked={general.announcement.enabled}
            onChange={(e) => setGeneral((g) => ({ ...g, announcement: { ...g.announcement, enabled: e.target.checked } }))}
          />
          <label htmlFor="set-announce-enabled" style={{ fontSize: '.85rem', color: 'var(--text2)' }}>
            Announcement bar enabled
          </label>
        </div>
        <input
          className="admin-input"
          placeholder="Announcement text"
          value={general.announcement.text}
          onChange={(e) => setGeneral((g) => ({ ...g, announcement: { ...g.announcement, text: e.target.value } }))}
        />

        <button type="button" className="btn-primary auth-submit" style={{ width: 'fit-content' }} onClick={saveGeneral} disabled={saving}>
          {saving ? 'Saving…' : 'Save settings'}
        </button>
      </div>

      <div style={{ maxWidth: '640px' }}>
        <h3 style={{ fontFamily: 'var(--font-head)', marginBottom: '8px' }}>Allowed image hosts</h3>
        <p style={{ fontSize: '.82rem', color: 'var(--text2)', marginBottom: '12px' }}>
          The built-in list below can never be narrowed from here (only extended) — it&apos;s the hard-coded default in{' '}
          <code>src/config/imageHosts.js</code>.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '16px' }}>
          {IMAGE_HOSTS.map((h) => (
            <div key={h.host} style={{ fontSize: '.82rem', color: 'var(--text2)' }}>
              {h.host} <span style={{ color: 'var(--text3)' }}>— {h.label}</span>
            </div>
          ))}
        </div>

        <h4 style={{ fontSize: '.85rem', marginBottom: '8px' }}>Additional hosts (your Settings)</h4>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          <input className="admin-input" placeholder="cdn.example.com" value={newHost} onChange={(e) => setNewHost(e.target.value)} />
          <button type="button" className="btn-ghost" onClick={addHost}>
            Add
          </button>
        </div>
        {extraHosts.length === 0 ? (
          <p style={{ fontSize: '.8rem', color: 'var(--text3)' }}>Koi extra host add nahi kiya gaya.</p>
        ) : (
          extraHosts.map((h) => (
            <div key={h} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.82rem', color: 'var(--text2)', padding: '4px 0' }}>
              {h}
              <button type="button" onClick={() => removeHost(h)} style={{ background: 'none', border: 'none', color: '#f56565', cursor: 'pointer' }}>
                Remove
              </button>
            </div>
          ))
        )}
        <p style={{ fontSize: '.76rem', color: 'var(--text3)', marginTop: '10px' }}>
          Note: adding a host here does NOT automatically update the CSP <code>img-src</code> in{' '}
          <code>netlify.toml</code> — that stays synced only with the hard-coded list via{' '}
          <code>scripts/sync-csp.js</code> at build time. A host added here is allowed by the server-side validator
          (imageValidate.js), but images from it will be blocked by the browser&apos;s CSP until the site is rebuilt with
          that host added to <code>src/config/imageHosts.js</code> too.
        </p>
      </div>

      {role === 'owner' && <ExportBackup />}
    </div>
  );
}
export const Component = SettingsPage;

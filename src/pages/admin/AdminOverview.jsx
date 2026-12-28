import Icon from '../../components/ui/Icon';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { collection, getCountFromServer, query, where } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import Skeleton from '../../components/ui/Skeleton';

function StatCard({ label, value, loading }) {
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '20px' }}>
      <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '8px' }}>{label}</p>
      {loading ? <Skeleton width="60px" height="28px" /> : <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.6rem' }}>{value}</p>}
    </div>
  );
}

export default function AdminOverview() {
  const { role } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!db) return;
    let cancelled = false;

    async function load() {
      try {
        const [usersCount, draftsCount, publishedCount, pendingCount] = await Promise.all([
          getCountFromServer(collection(db, 'users')),
          getCountFromServer(query(collection(db, 'nodes'), where('status', '==', 'draft'))),
          getCountFromServer(query(collection(db, 'nodes'), where('status', '==', 'published'))),
          getCountFromServer(query(collection(db, 'deployQueue'), where('deployed', '==', false))),
        ]);
        if (cancelled) return;
        setStats({
          users: usersCount.data().count,
          drafts: draftsCount.data().count,
          published: publishedCount.data().count,
          pending: pendingCount.data().count,
        });
      } catch {
        if (!cancelled) setStats({ users: '—', drafts: '—', published: '—', pending: '—' });
      }
    }

    load().finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Overview</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: '14px', marginBottom: '28px' }}>
        <StatCard label="Total users" value={stats?.users} loading={loading} />
        <StatCard label="Draft nodes" value={stats?.drafts} loading={loading} />
        <StatCard label="Published nodes" value={stats?.published} loading={loading} />
        <StatCard label="Pending deploys" value={stats?.pending} loading={loading} />
      </div>

      <h2 className="shell-h2">Quick actions</h2>
      <div className="shell-tiles">
        <Link to="/admin/content" className="shell-tile"><Icon name="layers" size={20} /><strong>Content Tree</strong><span>Add and edit lessons</span></Link>
        <Link to="/admin/publish-queue" className="shell-tile"><Icon name="upload" size={20} /><strong>Publish Queue</strong><span>{stats?.pending ?? '…'} waiting to deploy</span></Link>
        <Link to="/admin/image-links" className="shell-tile"><Icon name="image" size={20} /><strong>Image Links</strong><span>Manage and check images</span></Link>
        {role === 'owner' && <Link to="/admin/users" className="shell-tile"><Icon name="users" size={20} /><strong>Users</strong><span>Manage accounts and roles</span></Link>}
      </div>

      <details className="shell-tips">
        <summary>Firestore quota tips</summary>
          <ul style={{ fontSize: '.82rem', color: 'var(--text2)', display: 'flex', flexDirection: 'column', gap: '6px', paddingLeft: '18px' }}>
            <li>Spark plan free tier: ~50K reads / 20K writes / 20K deletes per day.</li>
            <li>Content Tree loads from <code>meta/tree</code> in ONE read, not a full nodes scan.</li>
            <li>Batch multiple edits, then hit &ldquo;Deploy&rdquo; once — each deploy also costs a Netlify build minute.</li>
            <li>&ldquo;Check image links&rdquo; runs in batches of 25 — don&apos;t spam it on a large library.</li>
            <li>Autosave in the Node Editor is debounced — avoid leaving many tabs open and typing at once.</li>
          </ul>
      </details>
    </div>
  );
}
export const Component = AdminOverview;

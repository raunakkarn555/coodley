import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import SEO from '../components/seo/SEO';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import AdminSidebar from '../components/admin/AdminSidebar';
import { publishQueueApi } from '../lib/admin/misc';
import { useAuth } from '../context/AuthContext';
import '../styles/shell-premium.css';

const RANK = { user: 0, editor: 1, admin: 2, owner: 3 };

/**
 * Real admin shell (Phase 3): role gate (editor+) + sidebar (Overview,
 * Content Tree, Blog, Image Links, Publish Queue, Users(owner),
 * Settings(admin+)) + pending deploy-queue badge, mobile responsive.
 *
 * The role check lives here (rather than in a separate wrapper route
 * component) deliberately: vite-react-ssg's static-path crawler mishandles
 * a route tree with two STACKED pathless layout routes (an auth-gate
 * route with no `path`, wrapping ANOTHER pathless layout route) — it
 * prerenders the inner routes at the site root instead of under /admin.
 * Collapsing the gate and the shell into one component removes the
 * double-pathless nesting and fixes that. Sub-sections that need a
 * STRICTER role (users: owner, settings: admin+) are fine as separate
 * gate components in App.jsx because they sit at their own named path
 * segment ('users', 'settings'), not stacked pathlessly on top of this one.
 */
export default function AdminLayout() {
  const { user, role, loading } = useAuth();
  const location = useLocation();
  const [pendingCount, setPendingCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    publishQueueApi
      .list()
      .then((data) => setPendingCount(data?.items?.length || 0))
      .catch(() => setPendingCount(0));
  }, [user]);

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text3)' }}>Loading…</p>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if ((RANK[role] ?? 0) < RANK.editor) return <Navigate to="/dashboard" replace />;

  return (
    <>
      <SEO title="Admin" noindex />
      <Navbar />
      <div className="admin-shell">
        <AdminSidebar pendingCount={pendingCount} />
        <main className="admin-main">
          <Outlet context={{ pendingCount, refreshPendingCount: () => publishQueueApi.list().then((d) => setPendingCount(d?.items?.length || 0)) }} />
        </main>
      </div>
      <Footer />
    </>
  );
}

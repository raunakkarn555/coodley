import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import SEO from '../components/seo/SEO';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import { useAuth } from '../context/AuthContext';
import '../styles/shell-premium.css';
import { db } from '../lib/firebase';
import { migrateLocalProgress } from '../lib/localProgress';

/**
 * Real dashboard shell (Phase 5): auth gate + sidebar (Overview, My
 * Progress, Bookmarks, Notes, Profile, Settings). On first mount after
 * login, runs the one-time guest→Firestore progress migration (see
 * src/lib/localProgress.js) — safe to run on every visit, it no-ops
 * after the first successful run per browser.
 */
export default function DashboardLayout() {
  const { user, loading, isCloud, subscription } = useAuth();
  const location = useLocation();

  useEffect(() => {
    // Orbit plan only: copy this browser's local progress up to the cloud (once per recharge).
    if (!user || !db || !isCloud) return;
    migrateLocalProgress(user.uid, { doc, getDoc, setDoc, db }, subscription?.expiresAtMs).catch(() => {
      // Best-effort — a failed sync just retries on the next visit; never block the dashboard.
    });
  }, [user, isCloud, subscription?.expiresAtMs]);

  if (loading) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text3)' }}>Loading…</p>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;

  return (
    <>
      <SEO title="Dashboard" noindex />
      <Navbar />
      <div className="admin-shell">
        <DashboardSidebar />
        <main className="admin-main">
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  );
}

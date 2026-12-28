import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';
import RequireAuth from './guards/RequireAuth';
import RequireRole from './guards/RequireRole';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/ui/Toast';
import RouteError from './components/ui/RouteError';

// Public pages are eagerly bundled with the shared PublicLayout (small,
// text-first pages — no real benefit to lazy-splitting them yet).
import Home, { loader as homeLoader } from './pages/public/Home';
import About from './pages/public/About';
import Learn, { loader as learnLoader } from './pages/public/Learn';
import Roadmap, { loader as roadmapLoader } from './pages/public/Roadmap';
import Verify from './pages/public/Verify';
import AiReality from './pages/public/AiReality';
import { makeAiSub, AI_SUB_SLUGS } from './pages/public/AiRealitySub';
import Community from './pages/public/Community';
import CommunityRules from './pages/public/CommunityRules';
import CommunityProjects from './pages/public/CommunityProjects';
import Tools from './pages/public/Tools';
import Donate from './pages/public/Donate';
import Contact from './pages/public/Contact';
import Terms from './pages/public/Terms';
import Privacy from './pages/public/Privacy';
import CookiePolicy from './pages/public/CookiePolicy';
import HtmlSitemap from './pages/public/HtmlSitemap';
import { CoursesHub, CoursePage } from './pages/public/Courses';
import CloudSync from './pages/public/CloudSync';
import Guide from './pages/public/Guide';
import CodePlayground from './pages/public/CodePlayground';
import { COURSES } from './config/courses';
import AllCourses from './pages/public/AllCourses';
import Revise from './pages/public/Revise';
import Certificate from './pages/public/Certificate';
import EnglishPractice from './pages/public/EnglishPractice';
import ProfileCard from './pages/public/ProfileCard';
import NotFound from './pages/public/NotFound';
import LearnStage, { getStaticPaths as learnStageStaticPaths } from './pages/public/learn/LearnStage';
import LearnUnit, { getStaticPaths as learnUnitStaticPaths } from './pages/public/learn/LearnUnit';
import LearnNode, { getStaticPaths as learnNodeStaticPaths, loader as learnNodeLoader } from './pages/public/learn/LearnNode';
import BlogList, { loader as blogListLoader } from './pages/public/blog/BlogList';
import BlogPost, { getStaticPaths as blogPostStaticPaths, loader as blogPostLoader } from './pages/public/blog/BlogPost';
import Search, { loader as searchLoader } from './pages/public/Search';
import EbookList, { loader as ebookListLoader } from './pages/public/ebooks/EbookList';
import EbookDetail, { getStaticPaths as ebookStaticPaths, loader as ebookLoader } from './pages/public/ebooks/EbookDetail';

// Auth / dashboard / admin pages are noindex and only reachable client-side
// (see netlify.toml SPA fallback), so they're lazy-loaded to keep the
// public bundle small. Phase 2/3/5 fill these in for real.

// Wraps the entire route tree — a pathless layout route is the standard
// react-router v6.4+ way to make context providers available to every
// page (including during SSG render; AuthProvider's Firebase listeners
// simply no-op server-side since there's no browser `window`).
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // In-page anchor (#section): scroll to that element once it exists.
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    // New page: always start at the top (instant — global CSS has smooth scrolling).
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

function RootProviders() {
  return (
    <ToastProvider>
      <AuthProvider>
        <ScrollToTop />
        <Outlet />
      </AuthProvider>
    </ToastProvider>
  );
}

// Wrapping each RequireRole(roles) call in its own named, prop-free
// component lets it be passed as `Component` (the route config needs a
// bare component reference, not a JSX element with props, to work
// cleanly with vite-react-ssg's lazy/static-path handling).
function OwnerGate() {
  return <RequireRole roles={['owner']} />;
}
function AdminPlusGate() {
  return <RequireRole roles={['admin']} />;
}

const appRoutes = [
  {
    path: '/',
    Component: PublicLayout,
    children: [
      { index: true, Component: Home, loader: homeLoader },
      { path: 'about', Component: About },
      { path: 'learn', Component: Learn, loader: learnLoader },
      { path: 'learn/roadmap', Component: Roadmap, loader: roadmapLoader },
      { path: 'learn/roadmap/:unit', Component: LearnUnit, getStaticPaths: learnUnitStaticPaths },
      { path: 'learn/roadmap/:unit/:stage', Component: LearnStage, getStaticPaths: learnStageStaticPaths },
      {
        path: 'learn/*',
        Component: LearnNode,
        loader: learnNodeLoader,
        getStaticPaths: learnNodeStaticPaths,
      },
      { path: 'blog', Component: BlogList, loader: blogListLoader },
      {
        path: 'blog/:slug',
        Component: BlogPost,
        loader: blogPostLoader,
        getStaticPaths: blogPostStaticPaths,
      },
      { path: 'ebooks', Component: EbookList, loader: ebookListLoader },
      {
        path: 'ebooks/:slug',
        Component: EbookDetail,
        loader: ebookLoader,
        getStaticPaths: ebookStaticPaths,
      },
      { path: 'search', Component: Search, loader: searchLoader },
      { path: 'courses', Component: CoursesHub },
      { path: 'courses/all', Component: AllCourses },
      { path: 'cloud-sync', Component: CloudSync },
      { path: 'guide', Component: Guide },
      { path: 'revise', Component: Revise },
      { path: 'certificate', Component: Certificate },
      { path: 'verify', Component: Verify },
      { path: 'english-practice', Component: EnglishPractice },
      { path: 'profile-card', Component: ProfileCard },
      ...COURSES.map((c) => ({ path: `courses/${c.slug}`, Component: () => <CoursePage slug={c.slug} /> })),
      { path: 'ai-reality', Component: AiReality },
      ...AI_SUB_SLUGS.map((slug) => ({ path: `ai-reality/${slug}`, Component: makeAiSub(slug) })),
      { path: 'community', Component: Community },
      { path: 'community/rules', Component: CommunityRules },
      { path: 'community/projects', Component: CommunityProjects },
      {
        // Single-level RequireAuth gate (not stacked with another
        // pathless layout) — see the AdminLayout/DashboardLayout comments
        // for why stacking two pathless routes breaks vite-react-ssg's
        // static-path crawler; this shape (one gate, one lazy index
        // child) is the same working pattern as /admin/users.
        path: 'community/submit',
        Component: RequireAuth,
        children: [
          {
            index: true,
            lazy: () => import('./pages/community/SubmitProject'),
            entry: 'src/pages/community/SubmitProject.jsx',
          },
        ],
      },
      { path: 'tools', Component: Tools },
      { path: 'tools/code-playground', Component: CodePlayground },
      { path: 'support', Component: Donate },
      { path: 'contact', Component: Contact },
      { path: 'legal/terms', Component: Terms },
      { path: 'legal/privacy', Component: Privacy },
      { path: 'legal/cookie-policy', Component: CookiePolicy },
      { path: 'legal/sitemap', Component: HtmlSitemap },
      { path: '404', Component: NotFound },
      { path: '*', Component: NotFound },
    ],
  },
  {
    path: '/login',
    lazy: () => import('./pages/auth/Login'),
    entry: 'src/pages/auth/Login.jsx',
  },
  {
    path: '/signup',
    lazy: () => import('./pages/auth/Signup'),
    entry: 'src/pages/auth/Signup.jsx',
  },
  {
    path: '/forgot-password',
    lazy: () => import('./pages/auth/ForgotPassword'),
    entry: 'src/pages/auth/ForgotPassword.jsx',
  },
  {
    path: '/reset-password',
    lazy: () => import('./pages/auth/ResetPassword'),
    entry: 'src/pages/auth/ResetPassword.jsx',
  },
  {
    path: '/verify-email',
    lazy: () => import('./pages/auth/VerifyEmailNotice'),
    entry: 'src/pages/auth/VerifyEmailNotice.jsx',
  },
  {
    // DashboardLayout does its own auth check internally (see the
    // comment in src/layouts/DashboardLayout.jsx — same double-pathless-
    // nesting issue as AdminLayout, same fix: one component, not a
    // separate gate route wrapping a separate layout route).
    path: '/dashboard',
    Component: DashboardLayout,
    children: [
      {
        index: true,
        lazy: () => import('./pages/dashboard/Overview'),
        entry: 'src/pages/dashboard/Overview.jsx',
      },
      {
        path: 'courses',
        lazy: () => import('./pages/dashboard/MyCoursesPage'),
        entry: 'src/pages/dashboard/MyCoursesPage.jsx',
      },
      {
        path: 'welcome',
        lazy: () => import('./pages/dashboard/WelcomePage'),
        entry: 'src/pages/dashboard/WelcomePage.jsx',
      },
      {
        path: 'my-path',
        lazy: () => import('./pages/dashboard/MyPathPage'),
        entry: 'src/pages/dashboard/MyPathPage.jsx',
      },
      {
        path: 'progress',
        lazy: () => import('./pages/dashboard/ProgressPage'),
        entry: 'src/pages/dashboard/ProgressPage.jsx',
      },
      {
        path: 'billing',
        lazy: () => import('./pages/dashboard/BillingPage'),
        entry: 'src/pages/dashboard/BillingPage.jsx',
      },
      {
        path: 'ebooks',
        lazy: () => import('./pages/dashboard/EbooksPage'),
        entry: 'src/pages/dashboard/EbooksPage.jsx',
      },
      {
        path: 'bookmarks',
        lazy: () => import('./pages/dashboard/BookmarksPage'),
        entry: 'src/pages/dashboard/BookmarksPage.jsx',
      },
      {
        path: 'notes',
        lazy: () => import('./pages/dashboard/NotesPage'),
        entry: 'src/pages/dashboard/NotesPage.jsx',
      },
      {
        path: 'profile',
        lazy: () => import('./pages/dashboard/ProfilePage'),
        entry: 'src/pages/dashboard/ProfilePage.jsx',
      },
      {
        path: 'settings',
        lazy: () => import('./pages/dashboard/SettingsPage'),
        entry: 'src/pages/dashboard/SettingsPage.jsx',
      },
    ],
  },
  {
    // Minimum role to even see the admin shell is 'editor' (per project
    // spec: admin workspace access = editor/admin/owner). Individual
    // destructive actions inside admin (publish, delete, settings, users)
    // require higher roles and are re-checked server-side regardless —
    // see requireRole() in every netlify/functions/admin-*.js file.
    // AdminLayout itself does the editor+ role gate (and the sidebar
    // shell) — see the comment in src/layouts/AdminLayout.jsx for why
    // this is ONE component rather than a separate gate route wrapping
    // a separate layout route.
    path: '/admin',
    Component: AdminLayout,
    children: [
      {
        index: true,
        lazy: () => import('./pages/admin/AdminOverview'),
        entry: 'src/pages/admin/AdminOverview.jsx',
      },
      {
        path: 'content',
        lazy: () => import('./pages/admin/ContentTree'),
        entry: 'src/pages/admin/ContentTree.jsx',
      },
      {
        path: 'content/:nodeId',
        lazy: () => import('./pages/admin/NodeEditor'),
        entry: 'src/pages/admin/NodeEditor.jsx',
      },
      {
        path: 'blog',
        lazy: () => import('./pages/admin/blog/BlogList'),
        entry: 'src/pages/admin/blog/BlogList.jsx',
      },
      {
        path: 'blog/:postId',
        lazy: () => import('./pages/admin/blog/BlogEditor'),
        entry: 'src/pages/admin/blog/BlogEditor.jsx',
      },
      {
        // Ebook store admin (price, file link, SEO) — owner only, re-checked server-side in admin-ebooks.js.
        path: 'ebooks',
        Component: OwnerGate,
        children: [
          {
            index: true,
            lazy: () => import('./pages/admin/ebooks/EbookList'),
            entry: 'src/pages/admin/ebooks/EbookList.jsx',
          },
          {
            path: ':ebookId',
            lazy: () => import('./pages/admin/ebooks/EbookEditor'),
            entry: 'src/pages/admin/ebooks/EbookEditor.jsx',
          },
        ],
      },
      {
        path: 'image-links',
        lazy: () => import('./pages/admin/ImageLinksPage'),
        entry: 'src/pages/admin/ImageLinksPage.jsx',
      },
      {
        path: 'publish-queue',
        lazy: () => import('./pages/admin/PublishQueuePage'),
        entry: 'src/pages/admin/PublishQueuePage.jsx',
      },
      {
        path: 'community',
        lazy: () => import('./pages/admin/CommunityAdmin'),
        entry: 'src/pages/admin/CommunityAdmin.jsx',
      },
      {
        path: 'inbox',
        lazy: () => import('./pages/admin/InboxPage'),
        entry: 'src/pages/admin/InboxPage.jsx',
      },
      {
        // Analytics is admin+ (not editor) — same AdminPlusGate pattern as Settings below.
        path: 'analytics',
        Component: AdminPlusGate,
        children: [
          {
            index: true,
            lazy: () => import('./pages/admin/AnalyticsPage'),
            entry: 'src/pages/admin/AnalyticsPage.jsx',
          },
        ],
      },
      {
        // Owner-only screen — RequireRole wraps just this subtree a
        // second time at a higher minimum, nested inside the
        // editor-level /admin gate above.
        path: 'users',
        Component: OwnerGate,
        children: [
          {
            index: true,
            lazy: () => import('./pages/admin/UsersPage'),
            entry: 'src/pages/admin/UsersPage.jsx',
          },
        ],
      },
      {
        path: 'cloud-access',
        Component: AdminPlusGate,
        children: [
          {
            index: true,
            lazy: () => import('./pages/admin/CloudAccessPage'),
            entry: 'src/pages/admin/CloudAccessPage.jsx',
          },
        ],
      },
      {
        path: 'roles',
        Component: AdminPlusGate,
        children: [
          {
            index: true,
            lazy: () => import('./pages/admin/RolesGuidePage'),
            entry: 'src/pages/admin/RolesGuidePage.jsx',
          },
        ],
      },
      {
        path: 'usage',
        Component: AdminPlusGate,
        children: [
          {
            index: true,
            lazy: () => import('./pages/admin/UsagePage'),
            entry: 'src/pages/admin/UsagePage.jsx',
          },
        ],
      },
      {
        // Settings is admin+ (not owner-only) per spec.
        path: 'settings',
        Component: AdminPlusGate,
        children: [
          {
            index: true,
            lazy: () => import('./pages/admin/SettingsPage'),
            entry: 'src/pages/admin/SettingsPage.jsx',
          },
        ],
      },
    ],
  },
];

export const routes = [{ Component: RootProviders, ErrorBoundary: RouteError, children: appRoutes }];

export default routes;

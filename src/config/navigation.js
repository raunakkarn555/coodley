// Coodley — navigation + footer link config (SINGLE SOURCE OF TRUTH).
//
// Navbar, MobileMenu, Footer (React) and the static pages' navbar/footer
// (scripts/lib/shell-html.js → public/tools/progress-tracker/index.html)
// ALL read from this file, so links, labels and icons can never drift
// between pages. Edit links here, nowhere else.
//
// URL rule: every internal link is a clean URL — no ".html" anywhere.

import { UNIT_NAV } from './syllabusNav.js';

export { UNIT_NAV };
export const UNIT_COLOR = { green: '#3de8b0', blue: '#5ba4f5', yellow: '#f4b942', purple: '#a87cf5', orange: '#fb923c', pink: '#f472b6', teal: '#2dd4bf' };

export const SITE_NAME = 'Coodley';
export const SITE_TAGLINE =
  'India’s most honest full-stack development learning platform. From CS basics to production developer, completely free.';

export const GITHUB_URL = 'https://github.com/raunakkarn555/coodley';
export const CONTACT_EMAIL = 'ozopal55@gmail.com';

// ── Auth / account routes ──
export const authRoutes = {
  login: '/login',
  signup: '/signup',
  dashboard: '/dashboard',
  admin: '/admin',
};

// Desktop = `shortLabel || label`, mobile menu = `label`.
// `dropdown: 'list'` → small menu from `children`; `dropdown: 'units'` → mega menu built from UNIT_NAV.
// The parent link itself is still a real page (works without hover / on touch).
export const primaryNav = [
  {
    label: 'Learn',
    href: '/learn/',
    icon: 'book',
    dropdown: 'list',
    children: [
      { label: 'Courses', desc: 'Free courses: pick what you need', href: '/courses/', icon: 'rocket' },
      { label: 'Revise', desc: 'Spaced repetition quiz', href: '/revise/', icon: 'brain' },
      { label: 'English practice', desc: '12-week speaking plan', href: '/english-practice/', icon: 'mic' },
      { label: 'All Modules', desc: 'The full curriculum in one place', href: '/learn/', icon: 'book' },
      { label: 'Full Roadmap', desc: `${UNIT_NAV.length} units, step-by-step`, href: '/learn/roadmap/', icon: 'compass' },
      { label: 'Blog', desc: 'Articles from Coodley', href: '/blog/', icon: 'notebook' },
      { label: 'Reading Material', desc: 'Every topic in simple Hinglish', href: '/study/', icon: 'notebook' },
      { label: 'Progress Tracker', desc: 'Tick off your progress', href: '/tools/progress-tracker/', icon: 'chart' },
      { label: 'Code Playground', desc: 'Run HTML, CSS and JS', href: '/tools/code-playground/', icon: 'code' },
      { label: 'Free Tools', desc: 'Developer tools', href: '/tools/', icon: 'wrench' },
    ],
  },
  { label: 'Units', href: '/learn/roadmap/', icon: 'layers', dropdown: 'units' },
  { label: 'Roadmap', href: '/learn/roadmap/', icon: 'compass' },
  { label: 'Ebooks', href: '/ebooks/', icon: 'shoppingBag' },
  { label: 'AI Reality', href: '/ai-reality/', icon: 'alert', className: 'ai-link' },
];

// Only in the mobile menu (no room in the desktop bar).
export const mobileExtraNav = [
  { label: 'Community', href: '/community/', icon: 'users' },
  { label: 'Progress Tracker', href: '/tools/progress-tracker/', icon: 'chart' },
  { label: 'Code Playground', href: '/tools/code-playground/', icon: 'code' },
];

export const footerSocial = [
  { label: 'Support', href: '/support/', icon: 'heart', style: { color: '#a87cf5', borderColor: 'rgba(168,124,245,0.3)' } },
];

// Columns are kept about the same length; units use short names in a two-column list.
export const footerColumns = [
  {
    title: 'Learn',
    links: [
      { label: 'All Modules', href: '/learn/', icon: 'book' },
      { label: 'Roadmap', href: '/learn/roadmap/', icon: 'compass' },
      { label: 'Reading Material', href: '/study/', icon: 'notebook' },
      { label: 'Ebooks', href: '/ebooks/', icon: 'shoppingBag' },
      { label: 'AI Reality', href: '/ai-reality/', icon: 'alert' },
    ],
  },
  {
    title: 'Tools & Help',
    links: [
      { label: 'How to use', href: '/guide/', icon: 'info' },
      { label: 'Code Playground', href: '/tools/code-playground/', icon: 'code' },
      { label: 'Progress Tracker', href: '/tools/progress-tracker/', icon: 'chart' },
      { label: 'Certificates', href: '/certificate/', icon: 'trophy' },
      { label: 'Free Tools', href: '/tools/', icon: 'wrench' },
    ],
  },
  {
    title: 'Units',
    className: 'footer-units',
    links: [
      { label: 'Frontend', href: '/learn/roadmap/frontend/', icon: 'laptop' },
      { label: 'Backend', href: '/learn/roadmap/backend/', icon: 'server' },
      { label: 'Databases', href: '/learn/roadmap/databases/', icon: 'database' },
      { label: 'DSA', href: '/learn/roadmap/dsa/', icon: 'brain' },
      { label: 'System Design', href: '/learn/roadmap/system-design/', icon: 'layout' },
      { label: 'Job Prep', href: '/learn/roadmap/job-preparation/', icon: 'briefcase' },
      { label: 'CS Basics', href: '/learn/roadmap/cs-fundamentals/', icon: 'device' },
      { label: 'OOP & LLD', href: '/learn/roadmap/oop-lld/', icon: 'layers' },
      { label: 'AI', href: '/learn/roadmap/ai-for-developers/', icon: 'bot' },
      { label: 'English', href: '/learn/roadmap/english-for-work/', icon: 'mic' },
    ],
  },
  {
    title: 'Community',
    links: [
      { label: 'Community', href: '/community/', icon: 'users' },
      { label: 'Projects', href: '/community/projects/', icon: 'folder' },
      { label: 'About Us', href: '/about/', icon: 'info' },
      { label: 'Contact Us', href: '/contact/', icon: 'mail' },
      { label: 'Support', href: '/support/', icon: 'heart', color: '#a87cf5' },
    ],
  },
  {
    title: 'Account',
    links: [
      // auth: 'guest' → only when logged out; 'user' → only when logged in.
      { label: 'Log in', href: authRoutes.login, icon: 'login', auth: 'guest' },
      { label: 'Create Account', href: authRoutes.signup, icon: 'userPlus', auth: 'guest' },
      { label: 'Dashboard', href: authRoutes.dashboard, icon: 'dashboard', auth: 'user' },
      { label: 'Log out', action: 'logout', icon: 'logout', auth: 'user' },
      { label: 'Email Us', href: `mailto:${CONTACT_EMAIL}`, icon: 'mail' },
      { label: 'Terms of Service', href: '/legal/terms/', icon: 'file' },
      { label: 'Privacy Policy', href: '/legal/privacy/', icon: 'lock' },
    ],
  },
];

export const footerLegal = [
  { label: 'Terms', href: '/legal/terms/' },
  { label: 'Privacy', href: '/legal/privacy/' },
  { label: 'Guidelines', href: '/community/rules/' },
  { label: 'Sitemap', href: '/legal/sitemap/' },
  { label: 'Search', href: '/search/' },
  { label: 'Verify Certificate', href: '/verify/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'Support', href: '/support/', icon: 'heartFill', color: '#a87cf5' },
];

// Pages that are real static files (NOT React routes). Links to these must be
// plain <a> (full page load), never router <Link>/navigate(), otherwise the
// client router would show its 404 page.
export const STATIC_PATH_PREFIXES = ['/tools/progress-tracker', '/study'];

export function isStaticPath(href) {
  return typeof href === 'string' && STATIC_PATH_PREFIXES.some((p) => href === p || href.startsWith(`${p}/`));
}

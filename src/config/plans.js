// Coodley — plan features & daily limits (SINGLE SOURCE OF TRUTH).
//
// Imported by BOTH the browser (Billing page, upgrade prompts) and the
// Netlify Functions (netlify/functions/_lib/quota.js), so what the page
// promises is exactly what the server enforces. Plain ESM, no browser APIs.
//
// Free plan  → every action below is limited PER USER PER DAY (resets at midnight IST).
// Orbit plan → monthly recharge, UNLIMITED requests + the cloud-only features.

/** Free-plan daily limits, per user. Orbit plan = unlimited (these are never checked). */
export const FREE_DAILY_LIMITS = {
  ebookDownload: 5,
  feedback: 20,
  projectSubmit: 3,
  avatarChange: 5,
};

/**
 * My Path cloud sync: a small one-time FREE allowance (lifetime, not daily) so a learner can try it.
 * After this many cloud saves the account simply stays on the normal (this-browser-only) mode;
 * nobody is charged automatically. Orbit plan = unlimited saves.
 */
export const FREE_PATH_SYNC_SAVES = 5;

/** Human labels for the usage meters / upgrade messages. */
export const QUOTA_LABELS = {
  ebookDownload: 'Ebook downloads',
  feedback: 'Lesson feedback & reports',
  projectSubmit: 'Project submissions',
  avatarChange: 'Avatar changes',
};

/** Default Orbit-member ebook discount (%). An ebook can override it with its own cloudDiscountPercent. */
export const DEFAULT_CLOUD_EBOOK_DISCOUNT = 20;

/** Rows of the Free vs Orbit comparison table. `true`/`false` render as tick/cross. */
export const PLAN_FEATURES = [
  { icon: 'book', label: 'All lessons (free account)', free: true, cloud: true },
  { icon: 'pin', label: 'Mark complete, bookmarks & notes', free: true, cloud: true },
  { icon: 'save', label: 'Progress Tracker', free: 'Saved in this browser', cloud: 'Synced on all devices' },
  { icon: 'layers', label: 'My Path cloud sync (your chosen units)', free: `${FREE_PATH_SYNC_SAVES} free saves (trial), then only in this browser`, cloud: 'Unlimited, on all devices' },
  { icon: 'cloud', label: 'Orbit lesson-progress sync', free: false, cloud: true },
  { icon: 'inbox', label: 'Ebook downloads', free: `${FREE_DAILY_LIMITS.ebookDownload} / day`, cloud: 'Unlimited' },
  { icon: 'pencil', label: 'Course completion certificate', free: false, cloud: 'After completing an enrolled course' },
  { icon: 'thumbsUp', label: 'Lesson feedback & reports', free: `${FREE_DAILY_LIMITS.feedback} / day`, cloud: 'Unlimited' },
  { icon: 'rocket', label: 'Project showcase submissions', free: `${FREE_DAILY_LIMITS.projectSubmit} / day`, cloud: 'Unlimited' },
  { icon: 'user', label: 'Avatar changes', free: `${FREE_DAILY_LIMITS.avatarChange} / day`, cloud: 'Unlimited' },
  { icon: 'sparkles', label: 'Discount on paid ebooks', free: false, cloud: `${DEFAULT_CLOUD_EBOOK_DISCOUNT}% off` },
];

/** Pre-launch switch: set to true (and redeploy) to start selling Orbit, after LAUNCH_USERS users. */
export const ORBIT_LIVE = false;
export const LAUNCH_USERS = 200;

/** Paid plan name shown to users. Internal ids (order plan 'cloud', isCloud, /cloud-sync/) stay as they are. */
export const PLAN_NAME = 'Coodley Orbit';

/** Recharge choices in months; any whole number up to MAX_PLAN_MONTHS can also be typed. */
export const PLAN_MONTH_OPTIONS = [
  { months: 1, label: '1 month' },
  { months: 2, label: '2 months' },
  { months: 6, label: '6 months' },
  { months: 12, label: '1 year' },
];
export const MAX_PLAN_MONTHS = 36;
/** Struck-through price per month shown next to the real price. */
export const REGULAR_MONTH_PRICE = 299;

/** Days of access for `months`. With the default 30-day month, every 12 months adds 5 days (1 year = 365). */
export const planDays = (months, base = 30) => months * base + (base === 30 ? Math.floor(months / 12) * 5 : 0);

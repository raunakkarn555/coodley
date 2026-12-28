// Facts about Coodley for Coodley AI. Courses, plan limits and ad text come from the
// same config files the site uses. Only the parts that match the question are sent,
// so the free Cloudflare quota lasts longer. Update TERMS/ORBIT if those pages change.
import { COURSES } from '../../../src/config/courses.js';
import { FREE_DAILY_LIMITS, FREE_PATH_SYNC_SAVES, DEFAULT_CLOUD_EBOOK_DISCOUNT, MAX_PLAN_MONTHS, ORBIT_LIVE, LAUNCH_USERS } from '../../../src/config/plans.js';
import { ADS_SHORT } from '../../../src/config/policy.js';

const price = Number(process.env.CLOUD_PLAN_PRICE_INR) || 39;

const BASE = `Coodley (coodley.in) is a learning platform for students in India. All lessons are free with a free account. It has courses, a roadmap, reading pages in simple Hinglish, Progress Tracker, Code Playground, Revise quiz, English practice, ebooks, blog and community. Paid plan: Coodley Orbit. ${ADS_SHORT} No job or salary is guaranteed.`;

const ORBIT = `Coodley Orbit (includes Orbit sync): Rs ${price} per month, one-time recharge of 1 to ${MAX_PLAN_MONTHS} months, no auto-debit, paid by Cashfree (UPI, cards, netbanking, wallets).
Free plan: all lessons; progress and tracker saved only in this browser; ${FREE_PATH_SYNC_SAVES} free My Path cloud saves (one-time trial, no automatic charge); per day ${FREE_DAILY_LIMITS.ebookDownload} ebook downloads, ${FREE_DAILY_LIMITS.feedback} feedback/reports, ${FREE_DAILY_LIMITS.projectSubmit} project submissions, ${FREE_DAILY_LIMITS.avatarChange} avatar changes.
Orbit: progress, tracker and My Path synced on all devices; unlimited downloads, feedback, submissions and avatar changes; course certificates; ${DEFAULT_CLOUD_EBOOK_DISCOUNT}% off paid ebooks. When it ends, sync stops and the browser copy keeps working.
Certificate: needs an active Orbit plan, enrollment in the course and all its topics ticked. It is not a degree or government-recognised qualification. Buy from Dashboard > Plan & Billing.`;

const TERMS = `Main terms (summary; full text on the Terms page): Under 18 needs a parent or guardian's permission. One account per person, do not share or sell it. An active plan payment is generally non-refundable. If money was cut but the plan did not start, or you paid twice, contact within 7 days with the order ID. Donations are voluntary, generally non-refundable and unlock no feature. Do not copy, resell or scrape Coodley content; no spam, harassment or hacking. Accounts breaking terms can be suspended. You can delete your account from Dashboard > Settings. The service is "as is"; liability is limited to fees paid in the last 12 months. Contact: Contact page or ozopal55@gmail.com.`;

/** @param {string} text the latest user messages */
export function siteInfo(text) {
  const q = text.toLowerCase();
  const parts = [BASE];
  if (!ORBIT_LIVE) parts.push(`Coodley has just launched. Orbit sync and premium features (including certificates) are NOT active yet and cannot be bought; they start after ${LAUNCH_USERS} users. The Orbit details below are the planned ones. Donations help launch on the main domain.`);
  if (/orbit|sync|plan|price|pric|paid|pay|recharge|subscri|cost|fee|free|certificate|limit|kitne|paisa|rupee|rupaye/.test(q)) parts.push(ORBIT);
  if (/term|condition|rule|policy|refund|cancel|delete|account|privacy|donat|niyam|shart/.test(q)) parts.push(TERMS);
  const named = COURSES.filter((c) => q.includes(c.short.toLowerCase()) || q.includes(c.slug)).slice(0, 4);
  if (/course|batch|syllabus|padh|seekh|learn/.test(q) || named.length) {
    parts.push(`Courses (all free): ${COURSES.map((c) => c.short).join(', ')}.`);
    parts.push(...named.map((c) => `${c.title}: ${c.tagline} Duration: ${c.duration}. Needs: ${c.needs || 'no experience'}`));
  }
  return parts.join('\n\n');
}

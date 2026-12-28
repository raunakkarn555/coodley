// Pages and courses that Coodley AI can suggest as links. [title, url, extra search words]
import { COURSES } from './courses.js';

export const SITE_PAGES = [
  ['All courses', '/courses/', 'course courses batch konse'],
  ['Full roadmap', '/learn/roadmap/', 'roadmap path units start shuru'],
  ['All modules', '/learn/', 'learn modules topics syllabus padhai'],
  ['Reading material', '/study/', 'reading notes study material'],
  ['How Orbit sync works', '/cloud-sync/', 'orbit sync cloud plan price paid subscription recharge device'],
  ['Terms of Service', '/legal/terms/', 'terms conditions rules refund payment'],
  ['Privacy Policy', '/legal/privacy/', 'privacy data'],
  ['Certificates', '/certificate/', 'certificate certificates'],
  ['Verify a certificate', '/verify/', 'verify verification'],
  ['Progress Tracker', '/tools/progress-tracker/', 'progress tracker track'],
  ['Code Playground', '/tools/code-playground/', 'playground compiler editor run code'],
  ['Free tools', '/tools/', 'tools'],
  ['Revise quiz', '/revise/', 'revise revision quiz test'],
  ['English practice', '/english-practice/', 'english speaking practice'],
  ['Ebooks', '/ebooks/', 'ebook ebooks books'],
  ['Blog', '/blog/', 'blog articles'],
  ['AI Reality', '/ai-reality/', 'ai reality jobs future'],
  ['Community', '/community/', 'community'],
  ['Community projects', '/community/projects/', 'project projects showcase submit'],
  ['How to use Coodley', '/guide/', 'guide how use help kaise'],
  ['Support Coodley', '/support/', 'support donate donation ads'],
  ['Contact us', '/contact/', 'contact email complaint problem'],
  ['About Coodley', '/about/', 'about coodley'],
];

const words = (s) => ` ${s.toLowerCase().replace(/[^a-z0-9+#]+/g, ' ')} `;
const GENERIC = new Set(['what', 'is', 'are', 'the', 'how', 'to', 'me', 'my', 'kya', 'hai', 'hain', 'ke', 'ka', 'ki', 'of', 'in', 'on', 'for', 'and', 'can', 'do', 'course', 'courses', 'coodley', 'page', 'about', 'free']);

export function findPages(q) {
  const tokens = words(q).split(' ').filter((w) => w.length > 1);
  const full = words(q);
  const specific = tokens.filter((w) => !GENERIC.has(w));
  const courses = COURSES.filter((c) => full.includes(words(c.short)) || specific.some((w) => c.slug === w))
    .map((c) => ({ title: c.title, url: `/courses/${c.slug}/` }));
  const pages = SITE_PAGES
    .map(([title, url, keys]) => ({ title, url, score: tokens.filter((w) => !['how', 'use', 'about', 'coodley'].includes(w) && words(keys).includes(` ${w} `)).length }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score);
  return [...courses.slice(0, 2), ...pages].slice(0, 3).map(({ title, url }) => ({ title, url }));
}

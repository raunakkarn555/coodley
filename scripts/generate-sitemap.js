#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = process.env.SITE_URL || 'https://coodley.in';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const cacheFile = path.join(root, '.build-cache', 'published.json');
const distDir = path.join(root, 'dist');

const { nodes = [], posts = [], ebooks = [] } = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};

// Roadmap unit pages (src/config/syllabus.json) + static reading-material hubs (public/study).
const syllabusFile = path.join(root, 'src', 'config', 'syllabus.json');
const syllabus = fs.existsSync(syllabusFile) ? JSON.parse(fs.readFileSync(syllabusFile, 'utf8')) : { units: [] };
const unitUrls = syllabus.units.flatMap((u) => [
  { loc: `/learn/roadmap/${u.slug}/`, priority: '0.7' },
  ...u.stages.map((s) => ({ loc: `/learn/roadmap/${u.slug}/${s.slug}/`, priority: '0.6' })),
]);
const studyDir = path.join(root, 'public', 'study');
const studyUrls = [];
if (fs.existsSync(studyDir)) {
  studyUrls.push({ loc: '/study/', priority: '0.7' });
  for (const stage of fs.readdirSync(studyDir, { withFileTypes: true })) {
    if (!stage.isDirectory()) continue;
    studyUrls.push({ loc: `/study/${stage.name}/`, priority: '0.6' });
    for (const topic of fs.readdirSync(path.join(studyDir, stage.name), { withFileTypes: true })) {
      if (topic.isDirectory()) studyUrls.push({ loc: `/study/${stage.name}/${topic.name}/`, priority: '0.5' });
    }
  }
}

const staticUrls = [
  { loc: '/', priority: '1.0' },
  { loc: '/about/', priority: '0.6' },
  { loc: '/guide/', priority: '0.6' },
  { loc: '/tools/code-playground/', priority: '0.7' },
  { loc: '/learn/', priority: '0.9' },
  { loc: '/learn/roadmap/', priority: '0.7' },
  { loc: '/tools/progress-tracker/', priority: '0.6' },
  { loc: '/courses/', priority: '0.9' },
  { loc: '/courses/all/', priority: '0.8' },
  { loc: '/courses/full-stack/', priority: '0.8' },
  { loc: '/courses/cpp/', priority: '0.8' },
  { loc: '/courses/java/', priority: '0.8' },
  { loc: '/courses/docker/', priority: '0.8' },
  { loc: '/courses/redis/', priority: '0.8' },
  { loc: '/courses/aptitude-reasoning/', priority: '0.8' },
  { loc: '/courses/maths-for-ai/', priority: '0.8' },
  { loc: '/courses/english-grammar/', priority: '0.8' },
  { loc: '/courses/communication-skills/', priority: '0.8' },
  { loc: '/courses/confidence-body-language/', priority: '0.8' },
  { loc: '/courses/react-native/', priority: '0.8' },
  { loc: '/courses/data-analytics/', priority: '0.8' },
  { loc: '/courses/english/', priority: '0.8' },
  { loc: '/courses/html-mastery/', priority: '0.8' },
  { loc: '/courses/css-mastery/', priority: '0.8' },
  { loc: '/courses/javascript-mastery/', priority: '0.8' },
  { loc: '/courses/typescript/', priority: '0.8' },
  { loc: '/courses/nodejs-express/', priority: '0.8' },
  { loc: '/courses/sql-mongodb/', priority: '0.8' },
  { loc: '/courses/react-nextjs/', priority: '0.8' },
  { loc: '/courses/placement-crash/', priority: '0.8' },
  { loc: '/courses/git-linux/', priority: '0.8' },
  { loc: '/courses/frontend/', priority: '0.8' },
  { loc: '/courses/backend/', priority: '0.8' },
  { loc: '/courses/dsa/', priority: '0.8' },
  { loc: '/courses/databases/', priority: '0.8' },
  { loc: '/courses/system-design/', priority: '0.8' },
  { loc: '/courses/cs-fundamentals/', priority: '0.8' },
  { loc: '/courses/lld/', priority: '0.8' },
  { loc: '/courses/python/', priority: '0.8' },
  { loc: '/courses/devops-cloud/', priority: '0.8' },
  { loc: '/courses/oop-mastery/', priority: '0.8' },
  { loc: '/courses/gen-ai-llm-rag/', priority: '0.8' },
  { loc: '/courses/ai/', priority: '0.8' },
  { loc: '/courses/job-prep/', priority: '0.8' },
  { loc: '/revise/', priority: '0.6' },
  { loc: '/english-practice/', priority: '0.6' },
  { loc: '/ai-reality/', priority: '0.6' },
  { loc: '/blog/', priority: '0.7' },
  { loc: '/ebooks/', priority: '0.8' },
  { loc: '/community/', priority: '0.5' },
  { loc: '/tools/', priority: '0.5' },
  { loc: '/support/', priority: '0.3' },
  { loc: '/contact/', priority: '0.3' },
];

function urlEntry({ loc, lastmod, priority = '0.5', images = [] }) {
  const imageTags = images
    .map((img) => `<image:image><image:loc>${escapeXml(img.url)}</image:loc>${img.alt ? `<image:caption>${escapeXml(img.alt)}</image:caption>` : ''}</image:image>`)
    .join('');
  return `<url><loc>${SITE_URL}${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}<priority>${priority}</priority>${imageTags}</url>`;
}

function escapeXml(s) {
  return String(s).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
}

const nodeUrls = nodes.map((n) =>
  urlEntry({
    loc: `/learn/${n.fullPath}`,
    lastmod: n.updatedAt,
    priority: n.nodeType === 'lesson' ? '0.8' : '0.7',
    images: n.banner?.url ? [{ url: n.banner.url, alt: n.banner.alt }] : [],
  }),
);

const postUrls = posts.map((p) =>
  urlEntry({
    loc: `/blog/${p.slug}`,
    lastmod: p.updatedAt || p.publishedAt,
    priority: '0.6',
    images: p.cover?.url ? [{ url: p.cover.url, alt: p.cover.alt }] : [],
  }),
);

const ebookUrls = ebooks.map((e) =>
  urlEntry({
    loc: `/ebooks/${e.slug}/`,
    lastmod: e.updatedAt || e.publishedAt,
    priority: '0.8',
    images: e.cover?.url ? [{ url: e.cover.url, alt: e.cover.alt }] : [],
  }),
);

const staticEntries = [...staticUrls, ...unitUrls, ...studyUrls].map((u) => urlEntry(u));

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${[...staticEntries, ...nodeUrls, ...postUrls, ...ebookUrls].join('\n')}
</urlset>
`;

fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml);
console.log(`✔ generate-sitemap: wrote ${staticEntries.length + nodeUrls.length + postUrls.length + ebookUrls.length} URLs to dist/sitemap.xml`);

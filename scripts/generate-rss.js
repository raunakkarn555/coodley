#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_URL = process.env.SITE_URL || 'https://coodley.in';
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const cacheFile = path.join(root, '.build-cache', 'published.json');
const distDir = path.join(root, 'dist');

const { posts = [] } = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};

function escapeXml(s) {
  return String(s || '').replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[c]));
}

const sorted = [...posts].sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0));

const items = sorted
  .map(
    (p) => `<item>
  <title>${escapeXml(p.title)}</title>
  <link>${SITE_URL}/blog/${p.slug}</link>
  <guid>${SITE_URL}/blog/${p.slug}</guid>
  <description>${escapeXml(p.metaDescription || '')}</description>
  <pubDate>${p.publishedAt ? new Date(p.publishedAt).toUTCString() : ''}</pubDate>
</item>`,
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>Coodley Blog</title>
  <link>${SITE_URL}/blog/</link>
  <description>Honest, free full-stack development content for Indian developers.</description>
  <language>en-IN</language>
${items}
</channel>
</rss>
`;

fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(path.join(distDir, 'rss.xml'), xml);
console.log(`✔ generate-rss: wrote ${sorted.length} posts to dist/rss.xml`);

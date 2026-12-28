#!/usr/bin/env node
// Runs after fetch-build-data.js. A lightweight STATIC check (URL format +
// allow-listed host) over every banner/cover/ogImage in the published
// content cache — NOT a live HEAD request (that's what the admin
// workspace's "Check image links" batch tool is for; doing it here too
// would make every deploy slower and flaky on network hiccups). Prints a
// warning report; never fails the build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isAllowedImageHost } from '../src/config/imageHosts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const cacheFile = path.resolve(__dirname, '..', '.build-cache', 'published.json');

if (!fs.existsSync(cacheFile)) {
  console.warn('⚠ check-build-images: no .build-cache/published.json found — skipping (did fetch-build-data run?).');
  process.exit(0);
}

const { nodes, posts, ebooks = [] } = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
const problems = [];

function check(url, label) {
  if (!url) return;
  let ok = false;
  try {
    ok = new URL(url).protocol === 'https:' && isAllowedImageHost(url);
  } catch {
    ok = false;
  }
  if (!ok) problems.push(`${label}: ${url}`);
}

nodes.forEach((n) => {
  check(n.banner?.url, `node "${n.title}" (/${n.fullPath}) banner`);
  check(n.ogImage?.url, `node "${n.title}" (/${n.fullPath}) ogImage`);
  if (n.banner?.url && !n.banner?.alt) problems.push(`node "${n.title}" (/${n.fullPath}) banner has NO alt text`);
});

posts.forEach((p) => {
  check(p.cover?.url, `post "${p.title}" (/blog/${p.slug}) cover`);
  if (p.cover?.url && !p.cover?.alt) problems.push(`post "${p.title}" (/blog/${p.slug}) cover has NO alt text`);
});

ebooks.forEach((e) => {
  check(e.cover?.url, `ebook "${e.title}" (/ebooks/${e.slug}) cover`);
  if (e.cover?.url && !e.cover?.alt) problems.push(`ebook "${e.title}" (/ebooks/${e.slug}) cover has NO alt text`);
});

if (problems.length === 0) {
  console.log('✔ check-build-images: no broken or non-allow-listed image URLs found.');
} else {
  console.warn(`⚠ check-build-images: ${problems.length} image issue(s) found (build continues):`);
  problems.forEach((p) => console.warn(`  - ${p}`));
}

#!/usr/bin/env node
// Runs after fetch-build-data.js, BEFORE the vite-react-ssg build (so
// public/search-index.json exists when Vite copies public/ into dist/).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const cacheFile = path.join(root, '.build-cache', 'published.json');
const outFile = path.join(root, 'public', 'search-index.json');

const { nodes = [], posts = [], ebooks = [] } = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};

// Roadmap units + stages from the generated syllabus (src/config/syllabus.json).
const syllabusFile = path.join(root, 'src', 'config', 'syllabus.json');
const syllabus = fs.existsSync(syllabusFile) ? JSON.parse(fs.readFileSync(syllabusFile, 'utf8')) : { units: [] };
const unitEntries = syllabus.units.flatMap((u) => [
  { type: 'unit', title: `Unit ${u.n} — ${u.name}`, description: `${u.stages.length} stages, ${u.count} topics (${u.months})`, url: `/learn/roadmap/${u.slug}/` },
  ...u.stages.map((s) => ({ type: 'stage', title: `Stage ${s.num} — ${s.name}`, description: `Unit ${u.n} — ${u.name}`, url: `/learn/roadmap/${u.slug}/${s.slug}/` })),
]);

const index = [
  ...unitEntries,
  ...nodes.map((n) => ({
    type: n.nodeType,
    title: n.title,
    description: n.description || n.metaDescription || '',
    url: `/learn/${n.fullPath}`,
  })),
  ...posts.map((p) => ({
    type: 'post',
    title: p.title,
    description: p.metaDescription || '',
    url: `/blog/${p.slug}`,
  })),
  ...ebooks.map((e) => ({
    type: 'ebook',
    title: e.title,
    description: e.metaDescription || e.description || '',
    url: `/ebooks/${e.slug}/`,
  })),
];

fs.writeFileSync(outFile, JSON.stringify(index));
console.log(`✔ generate-search-index: wrote ${index.length} entries to public/search-index.json`);

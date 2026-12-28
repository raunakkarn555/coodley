#!/usr/bin/env node
// Runs alongside generate-search-index.js, before the Vite build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const cacheFile = path.join(root, '.build-cache', 'published.json');
const outFile = path.join(root, 'public', 'track-index.json');

const { nodes = [] } = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};

function countLessons(trackId) {
  // A node's `ancestors` array includes every ancestor id — counting
  // lessons whose ancestors include this track id covers nested
  // modules/phases/chapters at any depth, not just direct children.
  return nodes.filter((n) => n.nodeType === 'lesson' && (n.ancestors || []).includes(trackId)).length;
}

const tracks = nodes
  .filter((n) => n.nodeType === 'track')
  .map((t) => ({ id: t.id, title: t.title, fullPath: t.fullPath, lessonCount: countLessons(t.id) }));

fs.writeFileSync(outFile, JSON.stringify(tracks));
console.log(`✔ generate-track-index: wrote ${tracks.length} tracks to public/track-index.json`);

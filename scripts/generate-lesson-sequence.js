#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const cacheFile = path.join(root, '.build-cache', 'published.json');
const outFile = path.join(root, 'public', 'lesson-sequence.json');

const { nodes = [] } = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};

const byId = new Map(nodes.map((n) => [n.id, { ...n, children: [] }]));
const roots = [];
byId.forEach((n) => {
  if (n.parentId && byId.has(n.parentId)) byId.get(n.parentId).children.push(n);
  else roots.push(n);
});
const sortRec = (list) => {
  list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  list.forEach((n) => sortRec(n.children));
};
sortRec(roots);

const sequence = [];
function walk(list) {
  list.forEach((n) => {
    if (n.nodeType === 'lesson') {
      sequence.push({ id: n.id, title: n.title, fullPath: n.fullPath, trackId: n.ancestors?.[0] || n.parentId, estMinutes: n.estMinutes || null });
    }
    if (n.children.length) walk(n.children);
  });
}
walk(roots);

fs.writeFileSync(outFile, JSON.stringify(sequence));
console.log(`✔ generate-lesson-sequence: wrote ${sequence.length} lessons to public/lesson-sequence.json`);

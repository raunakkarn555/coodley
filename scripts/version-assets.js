// public/assets/css and public/assets/js keep the same file name after every deploy, but
// netlify.toml tells browsers to cache /assets/* for a year. Without a version in the URL,
// returning visitors keep the OLD stylesheet and scripts (old footer, old tracker sync).
// This build step adds ?v=<content hash> to every link to those files.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const versions = new Map();
for (const dir of ['css', 'js']) {
  for (const name of readdirSync(`dist/assets/${dir}`)) {
    const hash = createHash('sha256').update(readFileSync(`dist/assets/${dir}/${name}`)).digest('hex').slice(0, 10);
    versions.set(`/assets/${dir}/${name}`, hash);
  }
}

const REF = /(["'])(\/assets\/(?:css|js)\/[\w.-]+)\1/g;
let changed = 0;
const walk = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, e.name);
    if (e.isDirectory()) walk(file);
    else if (e.name.endsWith('.html') || e.name === 'sw.js') {
      const old = readFileSync(file, 'utf8');
      const next = old.replace(REF, (m, q, url) => (versions.has(url) ? `${q}${url}?v=${versions.get(url)}${q}` : m));
      if (next !== old) { writeFileSync(file, next); changed += 1; }
    }
  }
};
walk('dist');
console.log(`✔ version-assets: ${changed} files updated`);

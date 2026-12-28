// The CSP in netlify.toml does not allow inline <script> blocks, but the static build writes
// router data and the loader hash into every page, and the Progress Tracker is one big inline
// script. Move each one into its own file so the CSP can stay strict.
// Also writes app-shell.html: an empty page for client-only routes (login, dashboard, admin).
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = 'dist/assets/inline';
mkdirSync(OUT, { recursive: true });

// <script> tags with no src and no type (JSON-LD has a type and is not executed).
const INLINE = /<script>([\s\S]*?)<\/script>/g;
const written = new Set();
let pages = 0;

const walk = (dir) => {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, e.name);
    if (e.isDirectory()) walk(file);
    else if (e.name.endsWith('.html')) {
      const html = readFileSync(file, 'utf8');
      const next = html.replace(INLINE, (tag, code) => {
        const name = `${createHash('sha256').update(code).digest('hex').slice(0, 16)}.js`;
        if (!written.has(name)) { writeFileSync(join(OUT, name), code); written.add(name); }
        return `<script src="/assets/inline/${name}"></script>`;
      });
      if (next !== html) { writeFileSync(file, next); pages += 1; }
    }
  }
};
walk('dist');

// Client-only routes must not start from the Home page's HTML.
const home = readFileSync('dist/index.html', 'utf8');
const open = home.indexOf('<div id="root"');
const start = home.indexOf('>', open) + 1;
const tags = /<div\b|<\/div>/g;
tags.lastIndex = start;
let depth = 1;
let end = -1;
for (let m = tags.exec(home); m; m = tags.exec(home)) {
  depth += m[0] === '</div>' ? -1 : 1;
  if (depth === 0) { end = m.index; break; }
}
if (open < 0 || end < 0) throw new Error('externalize-inline: could not find #root in dist/index.html');
const shell = (home.slice(0, start) + home.slice(end))
  .replace(/<script src="\/assets\/inline\/[^"]+"><\/script>/g, (tag) => (readFileSync(`dist${tag.split('"')[1]}`, 'utf8').includes('__staticRouterHydrationData') ? '' : tag))
  .replace(/<link[^>]*rel="canonical"[^>]*>/g, '')
  .replace(/<meta[^>]*name="robots"[^>]*>/g, '')
  .replace('</head>', '<meta name="robots" content="noindex"></head>');
writeFileSync('dist/app-shell.html', shell);
console.log(`✔ externalize-inline: ${pages} pages, ${written.size} script files, app-shell.html written`);

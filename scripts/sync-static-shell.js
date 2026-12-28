#!/usr/bin/env node
// Regenerates the navbar + footer inside static (non-React) pages from the
// shared config, so they are always identical to the React pages' shell.
// Runs before every build (see package.json "build"); also run it manually
// after editing src/config/navigation.js:   npm run sync-shell
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderFooter, renderNav } from './lib/shell-html.js';
import { writeFooterCss } from './lib/footer-css.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

// Add more static pages here if you ever add them.
const STATIC_PAGES = ['public/tools/progress-tracker/index.html'];

function inject(html, name, body) {
  const re = new RegExp(`(<!-- SHELL:${name}:START[^>]*-->)[\\s\\S]*?(<!-- SHELL:${name}:END -->)`);
  if (!re.test(html)) throw new Error(`sync-static-shell: SHELL:${name} markers not found`);
  return html.replace(re, (_, start, end) => `${start}\n${body}\n${end}`);
}

writeFooterCss(root);
// The tracker is a static page, so it gets its own copy of the Coodley AI styles.
fs.copyFileSync(path.join(root, 'src/styles/coodley-ai.css'), path.join(root, 'public/tools/progress-tracker/coodley-ai.css'));

for (const rel of STATIC_PAGES) {
  const file = path.join(root, rel);
  const raw = fs.readFileSync(file, 'utf8');
  const crlf = raw.includes('\r\n');
  let html = raw.replace(/\r\n/g, '\n');
  html = inject(html, 'NAV', renderNav());
  html = inject(html, 'FOOTER', renderFooter());
  fs.writeFileSync(file, crlf ? html.replace(/\n/g, '\r\n') : html);
  console.log(`sync-static-shell: ${rel} updated.`);
}

#!/usr/bin/env node
// Every rename/move in the admin workspace writes a `redirects/{oldPath}`
// doc (see netlify/functions/admin-nodes.js) so old links/search-engine
// listings 301 to the new URL instead of 404ing. This turns that
// collection into Netlify's plain-text `_redirects` file at the publish
// root, read alongside netlify.toml's `[[redirects]]` rules (Netlify
// merges both — _redirects entries take priority).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const cacheFile = path.join(root, '.build-cache', 'published.json');
const distDir = path.join(root, 'dist');
const outFile = path.join(distDir, '_redirects');

const { redirects = [] } = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, 'utf8')) : {};

const lines = redirects.map((r) => `/learn/${r.from}  /learn/${r.to}  301`);

// Preserve any hand-written redirects already in dist/_redirects (there
// usually won't be any — netlify.toml covers the SPA/admin rules — but
// don't clobber one if a future phase adds static entries to public/_redirects).
const existing = fs.existsSync(outFile) ? fs.readFileSync(outFile, 'utf8') : '';

fs.mkdirSync(distDir, { recursive: true });
fs.writeFileSync(outFile, `${existing}${existing ? '\n' : ''}${lines.join('\n')}\n`);
console.log(`✔ generate-redirects: wrote ${lines.length} redirect(s) to dist/_redirects`);

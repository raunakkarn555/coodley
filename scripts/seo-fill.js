// Build step: fills SEO tags that some built pages do not have. Existing tags are never changed.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SITE = 'https://coodley.in'; // apply-site-url.js (next step) swaps in the real address
const PRIVATE = /^(admin|dashboard|community\/submit|verify-email)(\/|$)/;
let changed = 0;

function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const file = join(dir, e.name);
    if (e.isDirectory()) walk(file);
    else if (e.name.endsWith('.html')) fill(file);
  }
}

function fill(file) {
  const html = readFileSync(file, 'utf8');
  const head = html.split('</head>')[0];
  const path = relative('dist', file).split(sep).join('/');
  const add = [];
  if (PRIVATE.test(path)) {
    if (!/<title/.test(head)) add.push('<title>Coodley account</title>');
    if (!/name="robots"/.test(head)) add.push('<meta name="robots" content="noindex, nofollow">');
  } else if (!/noindex/.test(head)) {
    if (!head.includes('og:image"')) add.push(`<meta property="og:image" content="${SITE}/og-default.png">`);
    if (!head.includes('twitter:card')) add.push('<meta name="twitter:card" content="summary_large_image">');
  }
  if (!add.length || !html.includes('</head>')) return;
  writeFileSync(file, html.replace('</head>', () => `${add.join('')}</head>`));
  changed += 1;
}

walk('dist');
// Open /version.txt on the live site to check which build is deployed.
writeFileSync('dist/version.txt', `coodley-v261 built ${new Date().toISOString()}\n`);
console.log(`✔ seo-fill: ${changed} pages updated`);

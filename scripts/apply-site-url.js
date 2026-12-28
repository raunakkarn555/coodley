// Last build step: point every link in dist/ at the address this site is really served from.
// Netlify sets URL to the main site address (yourname.netlify.app now, your own domain later),
// so a domain change only needs a new deploy.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DEFAULT = 'https://coodley.in';
const clean = (v) => (v || '').trim().replace(/\/+$/, '');
const override = [process.env.SITE_URL, process.env.VITE_SITE_URL].map(clean).find((v) => v && v !== DEFAULT);
const target = override || clean(process.env.URL) || DEFAULT;

if (target === DEFAULT) {
  console.log('✔ apply-site-url: keeping', DEFAULT);
} else {
  const host = new URL(target).host;
  // Leaves email addresses (name@coodley.in) and subdomains untouched.
  const bare = /(?<![@\w.-])coodley\.in(?![\w-])/g;
  let changed = 0;
  const walk = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const file = join(dir, e.name);
      if (e.isDirectory()) walk(file);
      else if (/\.(html|js|json|xml|txt|webmanifest)$/.test(e.name)) {
        const old = readFileSync(file, 'utf8');
        const next = old.replaceAll(DEFAULT, target).replace(bare, host);
        if (next !== old) { writeFileSync(file, next); changed += 1; }
      }
    }
  };
  walk('dist');
  console.log(`✔ apply-site-url: ${changed} files now use ${target}`);
}

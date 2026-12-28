// Build step: old "name.html" pages left in the repo would be served instead of the new
// "name/" pages. netlify.toml redirects every such old address, so remove those files.
import { existsSync, readFileSync, rmSync } from 'node:fs';

const rules = readFileSync('netlify.toml', 'utf8').matchAll(/from = "(\/[^"*:]+\.html)"/g);
const legacy = new Set([...rules].map((m) => m[1]).filter((p) => !p.endsWith('/index.html')));
legacy.add('/tools/progress-tracker.html');

for (const path of legacy) {
  const file = `dist${path}`;
  if (!existsSync(file)) continue;
  rmSync(file);
  console.log(`✔ remove-legacy-pages: removed old ${path}`);
}

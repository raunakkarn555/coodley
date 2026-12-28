// vite-react-ssg prerenders our `/404` route to dist/404/index.html.
// Netlify's real-404 convention (see netlify.toml: redirect "/* -> /404.html"
// with status 404) needs the file at the publish root, so copy it there.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.resolve(__dirname, '..', 'dist');
const src = path.join(dist, '404', 'index.html');
const dest = path.join(dist, '404.html');

if (!fs.existsSync(src)) {
  throw new Error(`postbuild-404: expected ${src} to exist — did the /404 route fail to prerender?`);
}
fs.copyFileSync(src, dest);
console.log('postbuild-404: dist/404.html written.');

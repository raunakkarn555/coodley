import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

// Dev/preview only: static (non-React) pages live in public/tools/<name>/ and public/study/<stage>/<topic>/ (index.html).
// Production (Netlify) serves "/tools/<name>/" from the folder's index.html automatically,
// but Vite's dev server hands every unknown path to the React router, which showed the
// 404 page for /tools/progress-tracker/. This maps the clean folder URL to its index.html.
function staticToolPages() {
  const rewrite = (req, _res, next) => {
    const url = (req.url || '').split('?')[0];
    // Code Playground runner: answer locally so `npm run dev` works without Netlify.
    if (url === '/.netlify/functions/playground-frame') {
      import('./netlify/functions/playground-frame.js').then(({ handler }) => handler()).then((r) => {
        _res.writeHead(r.statusCode, r.headers);
        _res.end(r.body);
      }).catch(next);
      return;
    }
    // /tools/<name>/  and  /study/<stage>/  and  /study/<stage>/<topic>/  -> their index.html
    // (and the /study/ index itself)
    const m = url.match(/^\/((?:tools\/[\w-]+)|(?:study(?:\/[\w-]+(?:\/[\w-]+)?)?))\/?$/);
    if (m && fs.existsSync(path.resolve('public', m[1], 'index.html'))) {
      req.url = `/${m[1]}/index.html`;
    }
    next();
  };
  return {
    name: 'coodley-static-tool-pages',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), staticToolPages()],

  // Dev server (single `server` block — the old config declared it twice,
  // and the second silently overwrote the first).
  server: {
    // 'localhost' (not '127.0.0.1'): Netlify CLI waits on `localhost`, which on
    // Windows/Node 18+ resolves to IPv6 ::1 first. Binding to 127.0.0.1 only
    // makes that check time out ("Timed out waiting for port 5173").
    host: 'localhost',
    port: 5173,
    strictPort: true,
    // Only used when running plain `vite` (npm run dev:csr) next to
    // `netlify functions:serve --port 9999`. With `netlify dev` (port 8888)
    // Netlify already serves /.netlify/functions itself.
    proxy: {
      '/.netlify/functions': {
        target: 'http://127.0.0.1:9999',
        changeOrigin: true,
      },
    },
  },

  build: {
    outDir: 'dist',
  },

  ssgOptions: {
    // Clean URLs: /learn/roadmap/ -> dist/learn/roadmap/index.html
    // (so the browser never shows ".html" in the address bar)
    dirStyle: 'nested',
    formatting: 'minify',
  },
});

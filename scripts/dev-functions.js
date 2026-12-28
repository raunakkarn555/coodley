// Coodley — tiny local Netlify-Functions server (no Netlify CLI needed).
//
// Serves every netlify/functions/*.js at http://127.0.0.1:9999/.netlify/functions/<name>,
// which is exactly where vite.config.js proxies `/.netlify/functions` in dev.
//
//   terminal 1:  npm run dev:functions      (this file, reads .env)
//   terminal 2:  npm run dev:csr            (Vite on http://localhost:5173)
//
// On start it imports every function once and prints OK / FAILED, so a broken
// import (missing package, wrong Node version, syntax error) is visible
// immediately instead of showing up as a vague 502 in the browser.
// Function files are re-imported when they change; after editing something
// inside netlify/functions/_lib restart this script.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const PORT = Number(process.env.FUNCTIONS_PORT || 9999);
const DIR = path.resolve('netlify/functions');
const PREFIX = '/.netlify/functions/';

function listFunctions() {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.js'))
    .map((f) => f.slice(0, -3))
    .sort();
}

async function loadHandler(name) {
  const file = path.join(DIR, `${name}.js`);
  const url = `${pathToFileURL(file).href}?v=${fs.statSync(file).mtimeMs}`;
  const mod = await import(url);
  if (typeof mod.handler !== 'function') throw new Error(`${name}.js does not export a "handler" function`);
  return mod.handler;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (!url.pathname.startsWith(PREFIX)) return send(res, 404, { 'Content-Type': 'text/plain' }, 'Not a function path');

  const name = url.pathname.slice(PREFIX.length).replace(/\/+$/, '');
  if (!/^[\w-]+$/.test(name) || !fs.existsSync(path.join(DIR, `${name}.js`))) {
    return send(res, 404, { 'Content-Type': 'application/json' }, JSON.stringify({ ok: false, error: `Function "${name}" not found.` }));
  }

  const started = Date.now();
  try {
    const handler = await loadHandler(name);
    const rawBody = await readBody(req);
    const event = {
      path: url.pathname,
      httpMethod: req.method,
      headers: req.headers, // node already lower-cases header names
      queryStringParameters: Object.fromEntries(url.searchParams),
      body: rawBody.length ? rawBody.toString('utf8') : null,
      isBase64Encoded: false,
    };
    const result = (await handler(event, {})) || {};
    send(res, result.statusCode || 200, result.headers || {}, result.body || '');
    console.log(`${req.method} ${name} → ${result.statusCode || 200} (${Date.now() - started}ms)`);
  } catch (err) {
    // Same shape Netlify returns when a function crashes before/outside its own try/catch.
    console.error(`${req.method} ${name} → CRASH`, err);
    send(
      res,
      502,
      { 'Content-Type': 'application/json' },
      JSON.stringify({ errorType: err?.name || 'Error', errorMessage: String(err?.message || err) }),
    );
  }
});

server.listen(PORT, '127.0.0.1', async () => {
  console.log(`\nCoodley functions server → http://127.0.0.1:${PORT}${PREFIX}<name>   (Node ${process.version})`);
  const need = ['FIREBASE_PROJECT_ID', 'FIREBASE_CLIENT_EMAIL', 'FIREBASE_PRIVATE_KEY'].filter((k) => !process.env[k]);
  if (need.length) console.log(`⚠  Missing in .env: ${need.join(', ')}   (start with: npm run dev:functions)`);
  if (Number(process.versions.node.split('.')[0]) < 22) console.log('⚠  firebase-admin 14 needs Node >= 22 — please upgrade Node.');

  console.log('\nChecking every function loads…');
  let failed = 0;
  for (const name of listFunctions()) {
    try {
      await loadHandler(name);
      console.log(`  ✔ ${name}`);
    } catch (err) {
      failed += 1;
      console.log(`  ✘ ${name}  →  ${String(err?.message || err).split('\n')[0]}`);
    }
  }
  console.log(failed ? `\n${failed} function(s) failed to load — fix the first error above (usually: run "npm install").\n` : '\nAll functions loaded. Now run "npm run dev:csr" in another terminal.\n');
});

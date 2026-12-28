// GET /.netlify/functions/playground-frame
// Runner page for /tools/code-playground/. It runs the learner's own code, so it has its
// OWN policy: netlify.toml's strict CSP and X-Frame-Options are not applied to function
// responses. "sandbox allow-scripts" (without allow-same-origin) gives it an opaque origin,
// so the code cannot read Coodley cookies or storage; default-src 'none' blocks network calls.
const HTML = `<!doctype html><meta charset="utf-8"><script>
addEventListener('message', function run(e) {
  if (e.source !== parent || typeof e.data.doc !== 'string') return;
  removeEventListener('message', run);
  document.open(); document.write(e.data.doc); document.close();
});
parent.postMessage({ pg: 'ready' }, '*');
</script>`;

export const handler = async () => ({
  statusCode: 200,
  headers: {
    'Content-Type': 'text/html; charset=utf-8',
    'Content-Security-Policy':
      "sandbox allow-scripts; default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; style-src 'unsafe-inline'; img-src data:; frame-ancestors 'self'",
    'X-Content-Type-Options': 'nosniff',
  },
  body: HTML,
});

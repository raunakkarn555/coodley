// Coodley — server-side validation for pasted image links.
//
// Threat model: a staff member pastes a URL that ends up fetched
// server-side (this HEAD check) and later embedded as an <img src> for
// every visitor. Two things to prevent:
//   1. SSRF — the URL pointing at an internal/private service instead of
//      a real image ("http://169.254.169.254/...", "http://localhost:9000/...").
//      Defense: https-only + a small, explicit hostname allow-list (never
//      resolve/fetch an arbitrary user-supplied host at all), re-checked
//      on every redirect hop.
//   2. Not actually an image — a page URL, a 404, an HTML error page.
//      Defense: HEAD request, check Content-Type starts with "image/".
import { ALLOWED_IMAGE_HOSTS } from '../../../src/config/imageHosts.js';

const MAX_REDIRECTS = 3;
const TIMEOUT_MS = 5000;

export class ImageValidationError extends Error {
  constructor(message, hint) {
    super(message);
    this.hint = hint;
  }
}

function hostAllowed(hostname, extraAllowedHosts = []) {
  const allow = new Set([...ALLOWED_IMAGE_HOSTS, ...extraAllowedHosts].map((h) => h.toLowerCase()));
  return allow.has(hostname.toLowerCase());
}

function parseHttpsUrl(raw) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw new ImageValidationError('This is not a valid URL.', 'Paste the full URL, e.g. https://images.pexels.com/...');
  }
  if (url.protocol !== 'https:') {
    throw new ImageValidationError('Only https:// links are allowed.', 'http:// URLs are not allowed, for security.');
  }
  return url;
}

/**
 * Validates + HEAD-checks an image URL. `extraAllowedHosts` lets
 * siteSettings add hosts beyond the hard-coded imageHosts.js list (an
 * owner can widen it from Settings; they can never narrow the built-in
 * list from the client, since this file is server-only).
 *
 * Returns `{ ok: true, finalUrl, contentType, host }` or throws
 * ImageValidationError with a Hinglish `hint` safe to show in the UI.
 */
export async function validateImageUrl(rawUrl, { extraAllowedHosts = [] } = {}) {
  let url = parseHttpsUrl(rawUrl);

  if (!hostAllowed(url.hostname, extraAllowedHosts)) {
    throw new ImageValidationError(
      `${url.hostname} is not an allow-listed image host.`,
      'Allowed: Pexels, Unsplash, jsDelivr, GitHub raw. An admin can add a new host in Settings.',
    );
  }

  let hops = 0;
  // We follow redirects manually (not `redirect: 'follow'`) so every hop's
  // host gets re-validated against the allow-list — a first-hop
  // allow-listed URL could otherwise 302 to an arbitrary internal host.
  for (;;) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let res;
    try {
      const doFetch = (method, extra = {}) =>
        fetch(url.toString(), {
          method,
          redirect: 'manual',
          signal: controller.signal,
          headers: { 'User-Agent': 'Coodley-ImageLinkValidator/1.0', ...extra },
        });
      res = await doFetch('HEAD');
      // Some CDNs reject HEAD (403/405/501) — retry as a 1-byte ranged GET.
      if ([400, 403, 405, 501].includes(res.status)) {
        res = await doFetch('GET', { Range: 'bytes=0-0' });
      }
    } catch (err) {
      if (err.name === 'AbortError') {
        throw new ImageValidationError('The image server did not respond within 5 seconds.', 'Check the link or try another image.');
      }
      throw new ImageValidationError('Could not reach the image URL.', 'Is the link correct? Sometimes this is temporary.');
    } finally {
      clearTimeout(timeout);
    }

    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
      hops += 1;
      if (hops > MAX_REDIRECTS) {
        throw new ImageValidationError('Too many redirects.', 'Use a stable direct image link.');
      }
      const next = new URL(res.headers.get('location'), url);
      url = parseHttpsUrl(next.toString());
      if (!hostAllowed(url.hostname, extraAllowedHosts)) {
        throw new ImageValidationError(
          `Redirect ${url.hostname} , which is not allow-listed.`,
          'This link does not point directly to a trusted CDN.',
        );
      }
      continue; // fetch the redirect target
    }

    if (!res.ok && res.status !== 206) {
      throw new ImageValidationError(`Image URL ${res.status} is returning an error.`, 'Check the link — it may have expired or be wrong.');
    }

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.startsWith('image/')) {
      throw new ImageValidationError(
        'This is not an image — it may be a page URL.',
        'Right-click the image → "Copy image address"; do not copy the page URL.',
      );
    }

    return { ok: true, finalUrl: url.toString(), contentType, host: url.hostname };
  }
}

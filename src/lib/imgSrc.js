import { hostOf } from '../config/imageHosts';

/**
 * Given an external image link + a desired width, return a resized URL for
 * that specific host. Coodley never uploads or resizes images itself (Spark
 * plan has no Storage) — every image is a link, so sizing has to happen via
 * whatever query params / path segments the source CDN understands.
 */
export function imgSrc(url, width) {
  if (!url) return url;
  const host = hostOf(url);
  if (!host) return url;

  try {
    if (host === 'images.pexels.com') {
      const u = new URL(url);
      u.searchParams.set('auto', 'compress');
      u.searchParams.set('cs', 'tinysrgb');
      if (width) u.searchParams.set('w', String(width));
      return u.toString();
    }
    if (host === 'images.unsplash.com') {
      const u = new URL(url);
      if (width) u.searchParams.set('w', String(width));
      u.searchParams.set('q', '80');
      u.searchParams.set('fm', 'webp');
      return u.toString();
    }
    if (host === 'i.pinimg.com' && width) {
      // Pinterest CDN encodes size as a path segment, e.g. /564x/...
      return url.replace(/\/\d+x\//, `/${width}x/`);
    }
    // cdn.jsdelivr.net, raw.githubusercontent.com, and anything else: no
    // resize capability, return unchanged.
    return url;
  } catch {
    return url;
  }
}

/**
 * Build a srcset string for a handful of common widths. Hosts with no
 * resize capability collapse to a single 1x entry (harmless).
 */
export function imgSrcSet(url, widths = [400, 800, 1200]) {
  if (!url) return undefined;
  return widths.map((w) => `${imgSrc(url, w)} ${w}w`).join(', ');
}

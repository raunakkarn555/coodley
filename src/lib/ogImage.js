import { hostOf, IMAGE_HOSTS, isAllowedImageHost } from '../config/imageHosts';

const DEFAULT_OG_IMAGE = 'https://coodley.in/og-default.png';

/**
 * WhatsApp/LinkedIn/Twitter unfurl bots fetch the og:image URL directly,
 * completely outside our CSP — a "caution"/"warning" host (Pixabay,
 * Pinterest) might rate-limit or block bot user-agents, breaking link
 * previews. Rather than risk that, only ever use a node/post's own image
 * as og:image when it's on an "ok" or "recommended" host; anything else
 * (including hosts not in the allow-list at all) falls back to the
 * site's default OG image.
 */
export function resolveOgImage(imageUrl) {
  if (!imageUrl || !isAllowedImageHost(imageUrl)) return DEFAULT_OG_IMAGE;
  const host = hostOf(imageUrl);
  const entry = IMAGE_HOSTS.find((h) => h.host === host);
  if (entry && (entry.risk === 'caution' || entry.risk === 'warning')) return DEFAULT_OG_IMAGE;
  return imageUrl;
}

export { DEFAULT_OG_IMAGE };

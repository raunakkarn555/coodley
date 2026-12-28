import { Head } from 'vite-react-ssg';

const SITE_URL = import.meta.env.VITE_SITE_URL || 'https://coodley.in';
const SITE_NAME = 'Coodley';

/**
 * Central SEO component. Title template "%s | Coodley". Every public page
 * should render this once near the top. `noindex` is used for
 * auth/dashboard/admin routes. `jsonLd` accepts one or more schema.org
 * objects (falsy entries are skipped), each rendered as its own
 * <script type="application/ld+json">. `preloadImage` emits a
 * <link rel="preload" as="image"> for a page's LCP hero image.
 */
export default function SEO({
  title,
  description,
  path = '/',
  ogImage,
  ogType = 'website',
  noindex = false,
  jsonLd = [],
  preloadImage,
}) {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — India's Free Full Stack Web Development Learning Platform`;
  const canonical = `${SITE_URL}${path}`;
  const image = ogImage || `${SITE_URL}/og-default.png`;
  const ldList = (Array.isArray(jsonLd) ? jsonLd : [jsonLd]).filter(Boolean);

  return (
    <Head>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={canonical} />
      {/* Single-market site (India) — en-IN alternate + x-default both point at the same canonical URL. */}
      <link rel="alternate" hrefLang="en-IN" href={canonical} />
      <link rel="alternate" hrefLang="x-default" href={canonical} />

      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content="en_IN" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={image} />

      {preloadImage && <link rel="preload" as="image" href={preloadImage} fetchPriority="high" />}

      {ldList.map((ld, i) => (
        <script key={i} type="application/ld+json">{JSON.stringify(ld)}</script>
      ))}
    </Head>
  );
}

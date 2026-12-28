// Coodley — schema.org JSON-LD builders. Pass the result(s) to <SEO jsonLd={...} />.
const SITE_URL = 'https://coodley.in';
const SITE_NAME = 'Coodley';
const LOGO_URL = `${SITE_URL}/og-default.png`; // see README "Default OG image"

export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    sameAs: [],
  };
}

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

/** For a track/module (a grouping of lessons). */
export function courseLd(node) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: node.title,
    description: node.metaDescription || node.description || '',
    provider: { '@type': 'Organization', name: SITE_NAME, sameAs: SITE_URL },
    url: `${SITE_URL}/learn/${node.fullPath}`,
    inLanguage: 'en-IN',
    isAccessibleForFree: node.access !== 'paid',
  };
}

/** For a single lesson page. */
export function learningResourceLd(node) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: node.title,
    description: node.metaDescription || node.description || '',
    url: `${SITE_URL}/learn/${node.fullPath}`,
    educationalLevel: node.difficulty || undefined,
    timeRequired: node.estMinutes ? `PT${node.estMinutes}M` : undefined,
    isAccessibleForFree: node.access !== 'paid',
    inLanguage: 'en-IN',
    dateModified: node.updatedAt || undefined,
  };
}

export function breadcrumbListLd(items) {
  // items: [{ name, url }], root-first
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function blogPostingLd(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription || '',
    image: post.cover?.url ? [post.cover.url] : undefined,
    datePublished: post.publishedAt || undefined,
    dateModified: post.updatedAt || post.publishedAt || undefined,
    author: { '@type': 'Organization', name: SITE_NAME },
    publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: LOGO_URL } },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
  };
}

/** Optional — only emit when a lesson actually has a Q&A-shaped resources/FAQ section. */
export function faqPageLd(faqs) {
  if (!faqs?.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** Product schema for a paid/free ebook (price + availability → Google product rich results). */
export function ebookProductLd(ebook) {
  const url = `${SITE_URL}/ebooks/${ebook.slug}/`;
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: ebook.title,
    description: ebook.metaDescription || ebook.description || '',
    image: ebook.cover?.url ? [ebook.cover.url] : undefined,
    sku: ebook.id,
    category: ebook.category || 'Ebook',
    keywords: (ebook.tags || []).join(', ') || undefined,
    inLanguage: ebook.language || undefined,
    brand: { '@type': 'Organization', name: SITE_NAME },
    url,
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Format', value: 'PDF ebook' },
      ebook.pages ? { '@type': 'PropertyValue', name: 'Pages', value: String(ebook.pages) } : null,
    ].filter(Boolean),
    offers: {
      '@type': 'Offer',
      url,
      price: String(ebook.price || 0),
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: SITE_NAME },
    },
  };
}

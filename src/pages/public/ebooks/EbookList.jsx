import { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import SEO from '../../../components/seo/SEO';
import Breadcrumbs from '../../../components/ui/Breadcrumbs';
import Section from '../../../components/ui/Section';
import EbookCard from '../../../components/ebooks/EbookCard';
import { getAllEbooks } from '../../../lib/build/content';
import { fetchPublishedEbooks } from '../../../lib/ebooksLive';

export async function loader() {
  return { ebooks: await getAllEbooks() };
}

export default function EbookList() {
  const { ebooks: built } = useLoaderData();
  const [ebooks, setEbooks] = useState(built);
  const [category, setCategory] = useState('All');

  // Build-time list first (SEO + instant paint), then the live list so a newly published ebook shows up right away.
  useEffect(() => {
    let cancelled = false;
    fetchPublishedEbooks()
      .then((live) => live && !cancelled && setEbooks(live))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = ['All', ...new Set(ebooks.map((e) => e.category).filter(Boolean))];
  const shown = category === 'All' ? ebooks : ebooks.filter((e) => e.category === category);

  return (
    <>
      <SEO
        title="Ebooks"
        description="Coodley ebooks — web development, DSA and career guides. Free and paid ebooks, direct PDF download."
        path="/ebooks/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Coodley Ebooks',
          itemListElement: built.map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://coodley.in/ebooks/${e.slug}/`, name: e.title })),
        }}
      />
      <div className="page-pad">
        <Breadcrumbs items={[{ label: 'Ebooks', href: '/ebooks/' }]} />
        <Section eyebrow="Store" title="Coodley Ebooks" subtitle="Free and paid ebooks — pay and download the PDF instantly. Orbit plan members get a discount on paid ebooks.">
          {categories.length > 2 && (
            <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '28px' }}>
              {categories.map((c) => (
                <button key={c} type="button" onClick={() => setCategory(c)} className="topic-pill" style={c === category ? { background: 'var(--accent-dim)', color: 'var(--accent)', borderColor: 'transparent' } : undefined}>
                  {c}
                </button>
              ))}
            </div>
          )}
          {shown.length === 0 ? (
            <p style={{ textAlign: 'center', color: 'var(--text2)' }}>Ebooks coming soon.</p>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
              {shown.map((e) => (
                <EbookCard key={e.id} ebook={e} />
              ))}
            </div>
          )}
        </Section>
      </div>
    </>
  );
}

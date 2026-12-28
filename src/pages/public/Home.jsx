import { useLoaderData } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import SmartImage from '../../components/content/SmartImage';
import { organizationLd, websiteLd } from '../../lib/jsonLd';
import { getAllEbooks, getAllNodes, getAllPosts, getCounts } from '../../lib/build/content';
import HomeShowcase from './HomeShowcase';

export async function loader() {
  const [counts, nodes, posts, ebooks] = await Promise.all([getCounts(), getAllNodes(), getAllPosts(), getAllEbooks()]);
  const latestEbooks = [...ebooks].sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || ''))).slice(0, 3);
  const latestLessons = nodes
    .filter((n) => n.nodeType === 'lesson')
    .sort((a, b) => new Date(b.publishedAt || 0) - new Date(a.publishedAt || 0))
    .slice(0, 3)
    .map((n) => ({ id: n.id, title: n.title, fullPath: n.fullPath, description: n.description, banner: n.banner }));
  const latestPosts = posts.slice(0, 3).map((p) => ({ id: p.id, title: p.title, slug: p.slug, metaDescription: p.metaDescription, cover: p.cover }));
  return { counts, latestLessons, latestPosts, latestEbooks };
}

export default function Home() {
  const data = useLoaderData();
  const counts = data?.counts || { lessons: 0, tracks: 0, posts: 0 };
  const latestLessons = data?.latestLessons || [];
  const latestPosts = data?.latestPosts || [];
  const latestEbooks = data?.latestEbooks || [];


  return (
    <>
      <SEO
        title={null}
        description="India's most honest full-stack web development learning platform. Free step-by-step roadmap from CS basics to React, Node.js, DSA, System Design. No paywall. No fake promises. Built for Indian students."
        path="/"
        jsonLd={[organizationLd(), websiteLd()]}
      />
      <HomeShowcase />

      {(latestLessons.length > 0 || latestPosts.length > 0 || latestEbooks.length > 0) && (
        <section style={{ padding: '72px clamp(20px,5%,80px)', borderTop: '1px solid var(--border)' }}>
          <div className="reveal" style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div className="section-eyebrow">Real numbers, real content</div>
            <h2 className="section-title">On Coodley so far</h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>
              {counts.tracks} tracks · {counts.lessons} lessons · {counts.posts} blog posts — and growing.
            </p>
          </div>

          {latestLessons.length > 0 && (
            <div style={{ marginBottom: '40px' }}>
              <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', marginBottom: '16px' }}>Latest lessons</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
                {latestLessons.map((l) => (
                  <a
                    key={l.id}
                    href={`/learn/${l.fullPath}`}
                    style={{ display: 'block', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden', background: 'var(--surface)', textDecoration: 'none', color: 'inherit' }}
                  >
                    {l.banner?.url && <SmartImage src={l.banner.url} alt={l.banner.alt} width={400} height={200} widths={[300, 500]} />}
                    <div style={{ padding: '16px' }}>
                      <h4 style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '6px' }}>{l.title}</h4>
                      <p style={{ color: 'var(--text2)', fontSize: '.84rem' }}>{l.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {latestPosts.length > 0 && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', marginBottom: '16px' }}>From the blog</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
                {latestPosts.map((p) => (
                  <a
                    key={p.id}
                    href={`/blog/${p.slug}`}
                    style={{ display: 'block', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden', background: 'var(--surface)', textDecoration: 'none', color: 'inherit' }}
                  >
                    {p.cover?.url && <SmartImage src={p.cover.url} alt={p.cover.alt} width={400} height={200} widths={[300, 500]} />}
                    <div style={{ padding: '16px' }}>
                      <h4 style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '6px' }}>{p.title}</h4>
                      <p style={{ color: 'var(--text2)', fontSize: '.84rem' }}>{p.metaDescription}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {latestEbooks.length > 0 && (
            <div style={{ marginTop: '40px' }}>
              <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', marginBottom: '16px' }}>New ebooks</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
                {latestEbooks.map((e) => (
                  <a key={e.id} href={`/ebooks/${e.slug}`} style={{ display: 'block', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden', background: 'var(--surface)', textDecoration: 'none', color: 'inherit' }}>
                    {e.cover?.url && <SmartImage src={e.cover.url} alt={e.cover.alt} width={400} height={200} widths={[300, 500]} />}
                    <div style={{ padding: '16px' }}>
                      <h4 style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '6px' }}>{e.title}</h4>
                      <p style={{ color: 'var(--text2)', fontSize: '.84rem' }}>{e.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </>
  );
}

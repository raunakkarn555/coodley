import { useMemo, useState } from 'react';
import { useLoaderData, useSearchParams } from 'react-router-dom';
import SEO from '../../../components/seo/SEO';
import SmartImage from '../../../components/content/SmartImage';
import { getAllPosts } from '../../../lib/build/content';
import Breadcrumbs from '../../../components/ui/Breadcrumbs';

const PAGE_SIZE = 9;

export async function loader() {
  const posts = await getAllPosts();
  return {
    posts: posts.map((p) => ({
      id: p.id,
      title: p.title,
      slug: p.slug,
      metaDescription: p.metaDescription,
      cover: p.cover,
      category: p.category,
      tags: p.tags || [],
      publishedAt: p.publishedAt,
      readingTime: p.readingTime,
    })),
  };
}

export default function BlogList() {
  const { posts } = useLoaderData();
  const [params, setParams] = useSearchParams();
  const [page, setPage] = useState(1);

  const categories = useMemo(() => ['all', ...new Set(posts.map((p) => p.category).filter(Boolean))], [posts]);
  const activeCategory = params.get('category') || 'all';

  const filtered = useMemo(
    () => (activeCategory === 'all' ? posts : posts.filter((p) => p.category === activeCategory)),
    [posts, activeCategory],
  );

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const setCategory = (cat) => {
    setPage(1);
    if (cat === 'all') setParams({});
    else setParams({ category: cat });
  };

  return (
    <>
      <SEO title="Blog" description="Coodley blog — honest, free content on web development, careers and learning for Indian developers." path="/blog/" />
      <div className="page-pad">
        <Breadcrumbs items={[{ label: 'Blog', href: '/blog/' }]} />
        <div className="reveal" style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div className="section-eyebrow">Blog</div>
          <h1 className="section-title">Writing from Coodley</h1>
        </div>

        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '32px' }}>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className="topic-pill"
              style={c === activeCategory ? { background: 'var(--accent-dim)', color: 'var(--accent)', borderColor: 'transparent' } : undefined}
            >
              {c}
            </button>
          ))}
        </div>

        {pageItems.length === 0 ? (
          <p style={{ textAlign: 'center', color: 'var(--text2)' }}>No posts found.</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px', maxWidth: '1100px', margin: '0 auto' }}>
            {pageItems.map((p) => (
              <a
                key={p.id}
                href={`/blog/${p.slug}`}
                style={{ display: 'block', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden', background: 'var(--surface)', textDecoration: 'none', color: 'inherit' }}
              >
                {p.cover?.url && <SmartImage src={p.cover.url} alt={p.cover.alt} width={400} height={220} widths={[300, 500, 700]} />}
                <div style={{ padding: '18px' }}>
                  {p.category && <p style={{ fontSize: '.72rem', color: 'var(--accent)', marginBottom: '6px', textTransform: 'uppercase' }}>{p.category}</p>}
                  <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.05rem', marginBottom: '6px' }}>{p.title}</h2>
                  <p style={{ color: 'var(--text2)', fontSize: '.86rem', marginBottom: '10px' }}>{p.metaDescription}</p>
                  <p style={{ fontSize: '.74rem', color: 'var(--text3)' }}>
                    {p.publishedAt ? new Date(p.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''} · {p.readingTime} min read
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}

        {pageCount > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '36px' }}>
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setPage(n)}
                className="btn-ghost"
                style={{ padding: '6px 14px', ...(n === page ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : {}) }}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

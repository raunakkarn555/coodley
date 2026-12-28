import { Link, useLoaderData } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import 'highlight.js/styles/github-dark.css';
import Breadcrumbs from '../../../components/ui/Breadcrumbs';
import SEO from '../../../components/seo/SEO';
import SmartImage from '../../../components/content/SmartImage';
import { remarkPlugins, rehypePlugins, markdownComponents } from '../../../lib/markdown';
import { blogPostingLd } from '../../../lib/jsonLd';
import { resolveOgImage } from '../../../lib/ogImage';
import { getAllPosts, getPostBySlug } from '../../../lib/build/content';
import ShareButton from '../../../components/ui/ShareButton';

const SITE_URL = 'https://coodley.in';

export async function getStaticPaths() {
  const posts = await getAllPosts();
  return posts.map((p) => `blog/${p.slug}`);
}

export async function loader({ params }) {
  const post = await getPostBySlug(params.slug);
  if (!post) throw new Response('Not found', { status: 404 });
  const allPosts = await getAllPosts();
  const related = allPosts
    .filter((p) => p.id !== post.id && (p.category === post.category || (p.tags || []).some((t) => (post.tags || []).includes(t))))
    .slice(0, 3);
  return { post, related };
}

function ShareButtons({ url, title }) {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const links = [
    { label: 'X', href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}` },
    { label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { label: 'WhatsApp', href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}` },
  ];
  return (
    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ padding: '6px 14px', fontSize: '.8rem' }}>
          {l.label}
        </a>
      ))}
      <ShareButton path={new URL(url, 'https://coodley.in').pathname} title={title} label="Copy link" style={{ padding: '6px 14px', fontSize: '.8rem' }} />
    </div>
  );
}

export default function BlogPost() {
  const { post, related } = useLoaderData();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const crumbs = [{ label: 'Blog', href: '/blog/' }, { label: post.title, href: `/blog/${post.slug}` }];

  return (
    <>
      <SEO
        title={post.title}
        description={post.metaDescription}
        path={`/blog/${post.slug}`}
        ogImage={post.cover?.url ? resolveOgImage(post.cover.url) : undefined}
        preloadImage={post.cover?.url}
        ogType="article"
        jsonLd={blogPostingLd(post)}
      />
      <article style={{ maxWidth: '760px', margin: '0 auto', padding: 'calc(var(--nav-h) + 48px) clamp(20px,5%,48px) 72px' }}>
        <Breadcrumbs items={crumbs} style={{ margin: '0 0 16px' }} />

        {post.category && <p style={{ fontSize: '.74rem', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '8px' }}>{post.category}</p>}
        <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '2rem', marginBottom: '10px' }}>{post.title}</h1>
        <p style={{ color: 'var(--text3)', fontSize: '.82rem', marginBottom: '24px' }}>
          {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) : ''} · {post.readingTime} min read
        </p>

        {post.cover?.url && (
          <div style={{ marginBottom: '28px' }}>
            <SmartImage src={post.cover.url} alt={post.cover.alt} width={760} height={380} widths={[500, 760, 1100]} loading="eager" />
          </div>
        )}

        <div className="md-body">
          <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins} components={markdownComponents}>
            {post.bodyMd || ''}
          </ReactMarkdown>
        </div>

        {(post.tags || []).length > 0 && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '28px' }}>
            {post.tags.map((t) => (
              <span key={t} className="topic-pill">
                {t}
              </span>
            ))}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '32px', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
          <span style={{ fontSize: '.82rem', color: 'var(--text3)' }}>Share:</span>
          <ShareButtons url={url} title={post.title} />
        </div>

        {related.length > 0 && (
          <div style={{ marginTop: '48px' }}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '1.1rem', marginBottom: '16px' }}>Related posts</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '16px' }}>
              {related.map((r) => (
                <Link key={r.id} to={`/blog/${r.slug}`} style={{ color: 'var(--accent)', fontSize: '.88rem' }}>
                  {r.title} →
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}

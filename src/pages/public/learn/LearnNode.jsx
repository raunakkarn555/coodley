import { useEffect, useState } from 'react';
import { Link, useLoaderData, useLocation } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import ReactMarkdown from 'react-markdown';
import 'highlight.js/styles/github-dark.css';
import Breadcrumbs from '../../../components/ui/Breadcrumbs';
import SEO from '../../../components/seo/SEO';
import SmartImage from '../../../components/content/SmartImage';
import { remarkPlugins, rehypePlugins, markdownComponents, extractToc } from '../../../lib/markdown';
import { courseLd, learningResourceLd } from '../../../lib/jsonLd';
import { resolveOgImage } from '../../../lib/ogImage';
import { useReadingProgress } from '../../../hooks/useReadingProgress';
import MarkCompleteButton from '../../../components/lesson/MarkCompleteButton';
import BookmarkButton from '../../../components/lesson/BookmarkButton';
import NotesPanel from '../../../components/lesson/NotesPanel';
import LessonFeedback from '../../../components/lesson/LessonFeedback';
import ShareButton from '../../../components/ui/ShareButton';
import {
  getAllNodes,
  getAncestors,
  getChildren,
  getLessonBody,
  getLessonSequence,
  getNodeByPath,
  getSiblings,
  getSubtree,
} from '../../../lib/build/content';
import Icon from '../../../components/ui/Icon';
import LearnTrackPage from './LearnTrack';
import EnrollNotice from '../../../components/courses/EnrollNotice';
import { TRACKS, TRACK_PATHS, resolveTrackRoute } from '../../../config/learnTracks';


export async function getStaticPaths() {
  const nodes = await getAllNodes();
  const cms = nodes.map((n) => `learn/${n.fullPath}`);
  // Syllabus-driven track/lesson guides fill in any path the CMS has not published.
  return [...cms, ...TRACK_PATHS.filter((p) => !cms.includes(p))];
}

// IMPORTANT: this loader must NEVER throw. vite-react-ssg's dev server calls
// loaders through a middleware that does not catch thrown Responses/Errors,
// so a throw (e.g. a track that isn't published yet, or an empty local
// content cache) kills the request and the browser shows
// "TypeError: Failed to fetch". Instead we return `{ notFound: true }` and
// the page renders a friendly "not available" view.
export async function loader({ params }) {
  try {
    return await loadLearnNode({ params });
  } catch (err) {
    console.error('[learn loader]', err);
    return { notFound: true };
  }
}

async function loadLearnNode({ params }) {
  // Tolerate leading/trailing slashes: /learn/dsa/ -> "dsa"
  const splat = (params['*'] || '').replace(/^\/+|\/+$/g, '');
  const node = await getNodeByPath(splat);
  if (!node) {
    const trackRoute = resolveTrackRoute(splat);
    if (trackRoute) return { trackRoute };
    // A prerendered path always has a node; this branch is hit for paths
    // that are not published (yet) and during local dev with an empty or
    // stale content cache.
    return { notFound: true, requestedPath: splat };
  }

  const [ancestors, rawChildren, siblings] = await Promise.all([getAncestors(node), getChildren(node.id), getSiblings(node)]);

  // Enrich each child with its OWN child count (so a sub-module shows
  // "12 items" instead of nothing) — getChildren() only returns one
  // level, it doesn't nest grandchildren.
  const children = await Promise.all(
    rawChildren.map(async (c) => ({ ...c, childCount: c.nodeType === 'lesson' ? 0 : (await getChildren(c.id)).length })),
  );

  let lessonBody = null;
  let toc = [];
  let prev = null;
  let next = null;
  if (node.nodeType === 'lesson') {
    const fullBody = await getLessonBody(node.id);
    if (node.access === 'paid') {
      // SECURITY: never let the full paid body reach the client — it
      // would otherwise be embedded verbatim in the prerendered HTML AND
      // in the static-loader-data JSON (readable via "view source" or by
      // fetching that JSON directly), completely defeating the paywall.
      // Only a short word-count-limited teaser is sent.
      const teaserWords = (fullBody?.bodyMd || '').trim().split(/\s+/).slice(0, 40).join(' ');
      lessonBody = fullBody ? { bodyMd: '', teaser: teaserWords, resources: [] } : null;
      toc = []; // a TOC would also reveal the paid lesson's structure/headings for free
    } else {
      lessonBody = fullBody;
      toc = extractToc(fullBody?.bodyMd || '');
    }
    const sequence = await getLessonSequence();
    const idx = sequence.findIndex((l) => l.id === node.id);
    prev = idx > 0 ? sequence[idx - 1] : null;
    next = idx >= 0 && idx < sequence.length - 1 ? sequence[idx + 1] : null;
  }

  // The top-level ancestor (or the node itself, if it IS the root track)
  // drives the tree sidebar on lesson pages — shows the WHOLE nested
  // track structure (not just one level), so deeply nested lessons still
  // show up in the sidebar.
  const rootAncestor = ancestors[0] || node;
  const subtree = node.nodeType === 'lesson' ? await getSubtree(rootAncestor.id) : null;

  return { node, ancestors, children, siblings, lessonBody, toc, prev, next, rootAncestor, subtree };
}

function AccordionChildren({ items }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {items.map((c) => (
        <Link
          key={c.id}
          to={`/learn/${c.fullPath}`}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 18px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            textDecoration: 'none',
            color: 'inherit',
          }}
        >
          <div>
            <p style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '4px' }}>{c.title}</p>
            {c.description && <p style={{ color: 'var(--text2)', fontSize: '.82rem' }}>{c.description}</p>}
          </div>
          <span style={{ fontSize: '.72rem', color: 'var(--text3)', textAlign: 'right', flexShrink: 0, marginLeft: '12px' }}>
            {c.nodeType !== 'lesson' ? `${c.childCount ?? 0} items` : c.estMinutes ? `${c.estMinutes} min` : ''}
          </span>
        </Link>
      ))}
    </div>
  );
}

function TreeSidebarGroup({ node, currentId, depth = 0 }) {
  const [open, setOpen] = useState(true);
  const hasChildren = node.children?.length > 0;
  const isCurrent = node.id === currentId;

  return (
    <div style={{ paddingLeft: `${depth * 12}px` }}>
      {node.nodeType === 'lesson' ? (
        <Link
          to={`/learn/${node.fullPath}`}
          style={{
            display: 'block',
            padding: '6px 10px',
            fontSize: '.84rem',
            borderRadius: 'var(--radius-sm)',
            color: isCurrent ? 'var(--accent)' : 'var(--text2)',
            background: isCurrent ? 'var(--accent-dim)' : 'transparent',
            textDecoration: 'none',
          }}
        >
          {node.title}
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          style={{ display: 'block', width: '100%', textAlign: 'left', padding: '6px 10px', fontSize: '.8rem', color: 'var(--text3)', background: 'none', border: 'none', cursor: hasChildren ? 'pointer' : 'default', textTransform: 'uppercase', letterSpacing: '.03em' }}
        >
          {hasChildren ? (open ? '▾ ' : '▸ ') : ''}
          {node.title}
        </button>
      )}
      {hasChildren && open && node.children.map((c) => <TreeSidebarGroup key={c.id} node={c} currentId={currentId} depth={depth + 1} />)}
    </div>
  );
}

// CMS lessons sit under a track slug; that track's roadmap chapter tells which unit (and course) it is.
function unitOfPath(fullPath) {
  const [trackSlug, lessonSlug] = fullPath.split('/');
  const track = TRACKS.find((t) => t.slug === trackSlug);
  const chapter = (track?.lessons.find((l) => l.slug === lessonSlug) || track?.lessons[0])?.chapters[0];
  if (!chapter) return {};
  const [unit, stage] = chapter.slice(1).split('-');
  return { unitId: `u${unit}`, stageId: `s${unit}-${stage}` };
}

function LessonPage({ node, ancestors, lessonBody, toc, prev, next, rootAncestor, subtree }) {
  const progress = useReadingProgress();
  const isPaid = node.access === 'paid';

  // Reading a lesson needs an account. The prerendered HTML still contains the lesson (SEO),
  // so the first client render matches it (no hydration mismatch) and the login wall is
  // applied right after mount, once Firebase has reported whether anyone is signed in.
  const { user, loading: authLoading } = useAuth();
  const location = useLocation();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const showContent = !mounted || (!authLoading && !!user);
  const needsLogin = mounted && !authLoading && !user;
  const crumbs = [{ label: 'Learn', href: '/learn/' }, ...ancestors.map((a) => ({ label: a.title, href: `/learn/${a.fullPath}` })), { label: node.title, href: `/learn/${node.fullPath}` }];

  return (
    <>
      <SEO
        title={node.title}
        description={node.metaTitle ? node.metaDescription : node.description}
        path={`/learn/${node.fullPath}`}
        ogImage={node.banner?.url ? resolveOgImage(node.banner.url) : undefined}
        preloadImage={node.banner?.url}
        ogType="article"
        jsonLd={learningResourceLd(node)}
      />
      <div className="learn-progress" style={{ position: 'fixed', top: 'var(--nav-h)', left: 0, right: 0, height: '3px', background: 'var(--border)', zIndex: 30 }}>
        <div style={{ height: '100%', width: `${progress}%`, background: 'var(--accent)', transition: 'width .1s linear' }} />
      </div>

      <div className="learn-lesson-grid" style={{ gap: '32px', padding: 'calc(var(--nav-h) + 32px) clamp(20px,4%,48px) 72px', maxWidth: '1200px', margin: '0 auto' }}>
        <aside className="learn-tree-sidebar" style={{ position: 'sticky', top: 'calc(var(--nav-h) + 20px)', alignSelf: 'start', maxHeight: 'calc(100vh - var(--nav-h) - 40px)', overflowY: 'auto' }}>
          <p style={{ fontSize: '.72rem', color: 'var(--text3)', textTransform: 'uppercase', marginBottom: '10px' }}>{rootAncestor?.title || node.title}</p>
          {subtree && <TreeSidebarGroup node={subtree} currentId={node.id} />}
        </aside>

        <article style={{ minWidth: 0 }}>
          <Breadcrumbs items={crumbs} style={{ margin: '0 0 16px' }} />
          <EnrollNotice {...unitOfPath(node.fullPath)} />

          <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.8rem', marginBottom: '8px' }}>{node.title}</h1>
          {node.description && <p style={{ color: 'var(--text2)', marginBottom: '20px' }}>{node.description}</p>}

          <div style={{ display: 'flex', gap: '10px', fontSize: '.78rem', color: 'var(--text3)', marginBottom: '20px', flexWrap: 'wrap' }}>
            {node.difficulty && <span className="topic-pill">{node.difficulty}</span>}
            {node.estMinutes && <span className="topic-pill">~{node.estMinutes} min</span>}
          </div>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '24px', flexWrap: 'wrap' }}>
            <MarkCompleteButton nodeId={node.id} trackId={rootAncestor?.id || node.parentId} />
            <BookmarkButton nodeId={node.id} nodeTitle={node.title} nodeFullPath={node.fullPath} />
            <ShareButton path={`/learn/${node.fullPath}`} title={node.title} />
          </div>

          {node.banner?.url && (
            <div style={{ marginBottom: '28px' }}>
              <SmartImage src={node.banner.url} alt={node.banner.alt} width={800} height={400} widths={[500, 800, 1200]} loading="eager" />
            </div>
          )}

          {showContent && toc.length > 0 && (
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '16px 20px', marginBottom: '28px' }}>
              <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '8px', textTransform: 'uppercase' }}>In this lesson</p>
              {toc.map((t) => (
                <a key={t.id} href={`#${t.id}`} style={{ display: 'block', fontSize: '.85rem', color: 'var(--text2)', padding: '3px 0', paddingLeft: `${(t.level - 2) * 14}px` }}>
                  {t.text}
                </a>
              ))}
            </div>
          )}

          {!showContent ? (
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '28px', textAlign: 'center' }}>
              {needsLogin ? (
                <>
                  <p style={{ fontFamily: 'var(--font-head)', marginBottom: '8px' }}><Icon name="lock" size={16} inline />  Log in to read this lesson</p>
                  <p style={{ color: 'var(--text2)', fontSize: '.88rem', marginBottom: '16px' }}>
                    Coodley is free — you only need a free account so your progress, bookmarks and notes can be saved.
                  </p>
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/login" state={{ from: location }} className="btn-primary">
                      Log in
                    </Link>
                    <Link to="/signup" state={{ from: location }} className="btn-ghost">
                      Create a free account
                    </Link>
                  </div>
                </>
              ) : (
                <p style={{ color: 'var(--text3)' }}>Loading…</p>
              )}
            </div>
          ) : isPaid ? (
            <div style={{ background: 'var(--amber-bg)', border: '1px solid rgba(244,185,66,0.3)', borderRadius: 'var(--radius)', padding: '28px', textAlign: 'center' }}>
              <p style={{ fontFamily: 'var(--font-head)', marginBottom: '8px' }}><Icon name="lock" size={16} inline />  This lesson is paid content</p>
              <p style={{ color: 'var(--text2)', fontSize: '.88rem', marginBottom: '16px' }}>
                {lessonBody?.teaser ? `${lessonBody.teaser}…` : 'Upgrade to get access.'}
              </p>
              <Link to="/support/" className="btn-primary">
                Learn about unlocking
              </Link>
            </div>
          ) : (
            <div className="md-body">
              {lessonBody?.bodyMd ? (
                <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins} components={markdownComponents}>
                  {lessonBody.bodyMd}
                </ReactMarkdown>
              ) : (
                <p style={{ color: 'var(--text3)' }}>Content is coming soon.</p>
              )}
            </div>
          )}

          {showContent && !isPaid && (
            <>
              <div style={{ marginTop: '32px', paddingTop: '20px', borderTop: '1px solid var(--border)' }}>
                <LessonFeedback nodeId={node.id} />
              </div>
              <NotesPanel nodeId={node.id} nodeTitle={node.title} nodeFullPath={node.fullPath} />
            </>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '48px', paddingTop: '24px', borderTop: '1px solid var(--border)', gap: '16px' }}>
            {prev ? (
              <Link to={`/learn/${prev.fullPath}`} className="btn-ghost">
                ← {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link to={`/learn/${next.fullPath}`} className="btn-primary">
                {next.title} →
              </Link>
            )}
          </div>
        </article>
      </div>
    </>
  );
}

function ContainerPage({ node, ancestors, children }) {
  const crumbs = [{ label: 'Learn', href: '/learn/' }, ...ancestors.map((a) => ({ label: a.title, href: `/learn/${a.fullPath}` })), { label: node.title, href: `/learn/${node.fullPath}` }];
  const totalMinutes = (children || []).reduce((sum, c) => sum + (c.estMinutes || 0), 0);

  return (
    <>
      <SEO
        title={node.title}
        description={node.metaDescription || node.description}
        path={`/learn/${node.fullPath}`}
        ogImage={node.banner?.url ? resolveOgImage(node.banner.url) : undefined}
        preloadImage={node.banner?.url}
        jsonLd={courseLd(node)}
      />
      <div style={{ padding: 'calc(var(--nav-h) + 48px) clamp(20px,5%,80px) 72px', maxWidth: '880px', margin: '0 auto' }}>
        <Breadcrumbs items={crumbs} style={{ margin: '0 0 16px' }} />

        {node.banner?.url && (
          <div style={{ marginBottom: '24px' }}>
            <SmartImage src={node.banner.url} alt={node.banner.alt} width={800} height={320} widths={[500, 800, 1200]} loading="eager" />
          </div>
        )}

        <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.9rem', marginBottom: '8px' }}>{node.title}</h1>
        {node.description && <p style={{ color: 'var(--text2)', marginBottom: '8px' }}>{node.description}</p>}
        <p style={{ color: 'var(--text3)', fontSize: '.8rem', marginBottom: '28px' }}>
          {(children || []).length} items{totalMinutes ? ` · ~${Math.round(totalMinutes / 60)} hrs total` : ''}
        </p>
        <ShareButton path={`/learn/${node.fullPath}`} title={node.title} style={{ marginBottom: 24 }} />

        {children?.length > 0 ? (
          <AccordionChildren items={children} />
        ) : (
          <p style={{ color: 'var(--text3)' }}>Content will be published soon.</p>
        )}
      </div>
    </>
  );
}

function LearnNotAvailable({ requestedPath }) {
  return (
    <>
      <SEO title="Content not available" description="This learning page isn't published yet." path={`/learn/${requestedPath || ''}`} noindex />
      <div style={{ padding: 'calc(var(--nav-h) + 72px) clamp(20px,5%,80px) 96px', maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontSize: '2.4rem', marginBottom: '12px' }}><Icon name="construction" size={40} /></p>
        <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.5rem,5vw,2rem)', marginBottom: '10px' }}>This page is not available yet</h1>
        <p style={{ color: 'var(--text2)', marginBottom: '28px', lineHeight: 1.7 }}>
          {requestedPath ? <>“<code>/learn/{requestedPath}</code>” has not been published yet. </> : null}
          Content is coming soon — explore the other tracks meanwhile.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/learn/" className="btn-primary">
            See all tracks
          </Link>
          <Link to="/learn/roadmap/" className="btn-ghost">
            Roadmap
          </Link>
        </div>
      </div>
    </>
  );
}

function LearnNode() {
  const data = useLoaderData();
  if (data?.trackRoute) return <LearnTrackPage route={data.trackRoute} />;
  if (!data || data.notFound || !data.node) return <LearnNotAvailable requestedPath={data?.requestedPath} />;
  if (data.node.nodeType === 'lesson') return <LessonPage {...data} />;
  return <ContainerPage {...data} />;
}

export const Component = LearnNode;
export default LearnNode;

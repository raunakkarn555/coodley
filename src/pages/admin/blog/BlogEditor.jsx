import { offerDeploy } from '../../../lib/admin/goLive';
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import { postsApi } from '../../../lib/admin/posts';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../components/ui/Toast';
import Skeleton from '../../../components/ui/Skeleton';
import ImageLinkPicker from '../../../components/admin/ImageLinkPicker';
import SeoPanel from '../../../components/admin/SeoPanel';
import MarkdownEditor from '../../../components/admin/MarkdownEditor';
import ConfirmDialog from '../../../components/ui/ConfirmDialog';
import Icon from '../../../components/ui/Icon';

const AUTOSAVE_DELAY = 2000;

export default function BlogEditor() {
  const { postId } = useParams();
  const { role } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saveState, setSaveState] = useState('idle');
  const [publishBlocked, setPublishBlocked] = useState(null);
  const [confirmPublish, setConfirmPublish] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [tagInput, setTagInput] = useState('');

  const timer = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      if (!db) return;
      const snap = await getDoc(doc(db, 'posts', postId));
      if (cancelled) return;
      setPost(snap.exists() ? { id: postId, ...snap.data() } : null);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [postId]);

  const patch = (fields) => {
    setPost((p) => ({ ...p, ...fields }));
    setSaveState('dirty');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => save({ ...post, ...fields }), AUTOSAVE_DELAY);
  };

  const save = async (current) => {
    setSaveState('saving');
    try {
      await postsApi.update(postId, {
        title: current.title,
        bodyMd: current.bodyMd,
        cover: current.cover,
        metaTitle: current.metaTitle,
        metaDescription: current.metaDescription,
        tags: current.tags,
        category: current.category,
        scheduledAt: current.scheduledAt,
      });
      setSaveState('saved');
    } catch (err) {
      setSaveState('error');
      showToast(err.message || 'Save fail ho gaya.', 'error');
    }
  };

  const addTag = () => {
    const t = tagInput.trim();
    if (!t || (post.tags || []).includes(t)) return;
    patch({ tags: [...(post.tags || []), t] });
    setTagInput('');
  };

  const handlePublish = async () => {
    setPublishBlocked(null);
    try {
      if (timer.current) clearTimeout(timer.current);
      await save(post); // publish the latest edits, not the last autosave
      await postsApi.publish(postId);
      showToast('Published!');
      setPost((p) => ({ ...p, status: 'published' }));
      await offerDeploy(showToast);
    } catch (err) {
      if (err.status === 422 && err.details?.problems) setPublishBlocked(err.details.problems);
      else showToast(err.message || 'Publish fail ho gaya.', 'error');
    } finally {
      setConfirmPublish(false);
    }
  };

  const handleUnpublish = async () => {
    await postsApi.unpublish(postId);
    showToast('Unpublished.');
    setPost((p) => ({ ...p, status: 'draft' }));
  };

  const handleDelete = async () => {
    await postsApi.delete(postId);
    showToast('Post deleted.');
    navigate('/admin/blog');
  };

  if (loading) return <Skeleton height="300px" />;
  if (!post) {
    return (
      <div>
        <p style={{ color: 'var(--text2)' }}>Post nahi mila.</p>
        <button type="button" className="btn-ghost" onClick={() => navigate('/admin/blog')}>
          ← Blog list
        </button>
      </div>
    );
  }

  const canPublish = ['admin', 'owner'].includes(role);

  return (
    <div>
      <div className="admin-topbar">
        <div>
          <button type="button" className="btn-ghost" style={{ padding: '4px 10px', fontSize: '.78rem', marginBottom: '8px' }} onClick={() => navigate('/admin/blog')}>
            ← Blog
          </button>
          <h1 className="admin-h1">{post.title}</h1>
          <span className={`admin-badge ${post.status}`}>{post.status}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '.78rem', color: 'var(--text3)' }}>
            {{ idle: '', dirty: 'Unsaved…', saving: 'Saving…', saved: <><Icon name="check" size={12} inline /> Saved</>, error: <><Icon name="x" size={12} inline /> Failed</> }[saveState]}
          </span>
          <button type="button" className="btn-ghost" style={{ color: '#f56565' }} onClick={() => setConfirmDelete(true)}>
            Delete
          </button>
          {canPublish &&
            (post.status === 'published' ? (
              <button type="button" className="btn-ghost" onClick={handleUnpublish}>
                Unpublish
              </button>
            ) : (
              <button type="button" className="btn-primary" onClick={() => setConfirmPublish(true)}>
                Publish
              </button>
            ))}
        </div>
      </div>

      {publishBlocked && (
        <div className="auth-error" style={{ marginBottom: '16px' }}>
          <strong>Publish nahi ho saka:</strong>
          <ul style={{ marginTop: '6px', paddingLeft: '18px' }}>
            {publishBlocked.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="rg-main-side" style={{ gap: '24px', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label className="admin-field-label" htmlFor="post-title">
              Title
            </label>
            <input id="post-title" className="admin-input" value={post.title} onChange={(e) => patch({ title: e.target.value })} style={{ fontSize: '1rem' }} />
          </div>

          <ImageLinkPicker value={post.cover} onChange={(cover) => patch({ cover })} label="Cover image" />

          <div className="rg-2" style={{ gap: '12px' }}>
            <div>
              <label className="admin-field-label" htmlFor="post-category">
                Category
              </label>
              <input id="post-category" className="admin-input" value={post.category || ''} onChange={(e) => patch({ category: e.target.value })} />
            </div>
            <div>
              <label className="admin-field-label" htmlFor="post-schedule">
                Schedule for (optional)
              </label>
              <input id="post-schedule" type="datetime-local" className="admin-input" value={post.scheduledAt || ''} onChange={(e) => patch({ scheduledAt: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="admin-field-label">Tags</label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input
                className="admin-input"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                placeholder="e.g. career"
              />
              <button type="button" className="btn-ghost" onClick={addTag}>
                Add
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {(post.tags || []).map((t) => (
                <span key={t} className="topic-pill" style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                  {t}
                  <button
                    type="button"
                    onClick={() => patch({ tags: post.tags.filter((x) => x !== t) })}
                    style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="admin-field-label">Body ({post.readingTime || 1} min read)</label>
            <MarkdownEditor value={post.bodyMd || ''} onChange={(bodyMd) => patch({ bodyMd })} />
          </div>
        </div>

        <div style={{ position: 'sticky', top: '20px' }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '18px' }}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '14px' }}>SEO</h3>
            <SeoPanel
              title={post.title}
              metaTitle={post.metaTitle}
              metaDescription={post.metaDescription}
              canonicalUrl={post.canonicalUrl}
              keywords={post.tags || []}
              slug={post.fullPath}
              altPresent={!!post.cover?.alt}
              bodyMd={post.bodyMd}
              onChange={(p) => patch(p.keywords ? { tags: p.keywords } : p)}
            />
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmPublish}
        title="Publish this post?"
        body="Post public blog pe live ho jaayega (deploy ke baad)."
        confirmLabel="Publish"
        onConfirm={handlePublish}
        onClose={() => setConfirmPublish(false)}
      />
      <ConfirmDialog
        open={confirmDelete}
        title="Delete this post?"
        body="Ye action undo nahi ho sakta."
        confirmLabel="Delete"
        danger
        onConfirm={handleDelete}
        onClose={() => setConfirmDelete(false)}
      />
    </div>
  );
}
export const Component = BlogEditor;

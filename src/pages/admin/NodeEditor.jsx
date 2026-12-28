import { offerDeploy } from '../../lib/admin/goLive';
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchNode, fetchLessonBody } from '../../lib/admin/nodeDoc';
import { nodesApi } from '../../lib/admin/nodes';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../components/ui/Toast';
import Skeleton from '../../components/ui/Skeleton';
import ImageLinkPicker from '../../components/admin/ImageLinkPicker';
import SeoPanel from '../../components/admin/SeoPanel';
import MarkdownEditor from '../../components/admin/MarkdownEditor';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import Icon from '../../components/ui/Icon';

const AUTOSAVE_DELAY = 2000;

export default function NodeEditor() {
  const { nodeId } = useParams();
  const { role } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [node, setNode] = useState(null);
  const [bodyMd, setBodyMd] = useState('');
  const [loading, setLoading] = useState(true);
  const [saveState, setSaveState] = useState('idle'); // idle | dirty | saving | saved | error
  const [publishBlocked, setPublishBlocked] = useState(null);
  const [confirmPublish, setConfirmPublish] = useState(false);

  const metaTimer = useRef(null);
  const bodyTimer = useRef(null);
  const originalTitle = useRef('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    Promise.all([fetchNode(nodeId), fetchLessonBody(nodeId)]).then(([n, body]) => {
      if (cancelled) return;
      setNode(n);
      originalTitle.current = n?.title || '';
      setBodyMd(body?.bodyMd || '');
      setLoading(false);
    });
    return () => {
      cancelled = true;
    };
  }, [nodeId]);

  // Warn on tab close with unsaved changes.
  useEffect(() => {
    const onBeforeUnload = (e) => {
      if (saveState === 'dirty' || saveState === 'saving') {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [saveState]);

  const patchNode = (patch) => {
    setNode((n) => ({ ...n, ...patch }));
    setSaveState('dirty');
    if (metaTimer.current) clearTimeout(metaTimer.current);
    metaTimer.current = setTimeout(() => saveMeta({ ...node, ...patch }), AUTOSAVE_DELAY);
  };

  const saveMeta = async (current) => {
    setSaveState('saving');
    try {
      if (current.title !== originalTitle.current) {
        const res = await nodesApi.rename(nodeId, current.title);
        originalTitle.current = current.title;
        setNode((n) => ({ ...n, slug: res.slug, fullPath: res.fullPath }));
      }
      const {
        title, // eslint-disable-line no-unused-vars
        ...rest
      } = current;
      await nodesApi.update(nodeId, {
        description: rest.description,
        banner: rest.banner,
        metaTitle: rest.metaTitle,
        metaDescription: rest.metaDescription,
        canonicalUrl: rest.canonicalUrl,
        ogImage: rest.ogImage,
        keywords: rest.keywords,
        difficulty: rest.difficulty,
        estMinutes: rest.estMinutes,
        access: rest.access,
      });
      setSaveState('saved');
    } catch (err) {
      setSaveState('error');
      showToast(err.message || 'Save fail ho gaya.', 'error');
    }
  };

  const handleBodyChange = (next) => {
    setBodyMd(next);
    setSaveState('dirty');
    if (bodyTimer.current) clearTimeout(bodyTimer.current);
    bodyTimer.current = setTimeout(async () => {
      setSaveState('saving');
      try {
        await nodesApi.saveBody(nodeId, next);
        setSaveState('saved');
      } catch (err) {
        setSaveState('error');
        showToast(err.message || 'Body save fail ho gaya.', 'error');
      }
    }, AUTOSAVE_DELAY);
  };

  const handlePublishClick = async () => {
    setPublishBlocked(null);
    try {
      await nodesApi.publish(nodeId);
      showToast('Published! Publish Queue me deploy ke liye add ho gaya.');
      setNode((n) => ({ ...n, status: 'published' }));
      setConfirmPublish(false);
      await offerDeploy(showToast);
    } catch (err) {
      if (err.status === 422 && err.details?.problems) {
        setPublishBlocked(err.details.problems);
      } else {
        showToast(err.message || 'Publish fail ho gaya.', 'error');
      }
      setConfirmPublish(false);
    }
  };

  const handleUnpublish = async () => {
    try {
      await nodesApi.unpublish(nodeId);
      showToast('Unpublished.');
      setNode((n) => ({ ...n, status: 'draft' }));
    } catch (err) {
      showToast(err.message || 'Unpublish fail ho gaya.', 'error');
    }
  };

  if (loading) {
    return (
      <div>
        <Skeleton height="32px" width="240px" style={{ marginBottom: '16px' }} />
        <Skeleton height="200px" />
      </div>
    );
  }

  if (!node) {
    return (
      <div>
        <p style={{ color: 'var(--text2)' }}>Node nahi mila.</p>
        <button type="button" className="btn-ghost" onClick={() => navigate('/admin/content')}>
          ← Content Tree pe wapas jao
        </button>
      </div>
    );
  }

  const canPublish = ['admin', 'owner'].includes(role);

  return (
    <div>
      <div className="admin-topbar">
        <div>
          <button type="button" className="btn-ghost" style={{ padding: '4px 10px', fontSize: '.78rem', marginBottom: '8px' }} onClick={() => navigate('/admin/content')}>
            ← Content Tree
          </button>
          <h1 className="admin-h1">{node.title}</h1>
          <p style={{ fontSize: '.78rem', color: 'var(--text3)' }}>
            /{node.fullPath} · <span className={`admin-badge ${node.status}`}>{node.status}</span>
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '.78rem', color: saveState === 'error' ? '#f56565' : 'var(--text3)' }}>
            {{ idle: '', dirty: 'Unsaved changes…', saving: 'Saving…', saved: <><Icon name="check" size={12} inline /> Saved</>, error: <><Icon name="x" size={12} inline /> Save failed</> }[saveState]}
          </span>
          {canPublish &&
            (node.status === 'published' ? (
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
            <label className="admin-field-label" htmlFor="node-title">
              Title
            </label>
            <input
              id="node-title"
              className="admin-input"
              value={node.title}
              onChange={(e) => patchNode({ title: e.target.value })}
              style={{ fontSize: '1rem' }}
            />
          </div>

          <div>
            <label className="admin-field-label" htmlFor="node-desc">
              Description
            </label>
            <textarea
              id="node-desc"
              className="admin-textarea admin-input"
              rows={2}
              value={node.description || ''}
              onChange={(e) => patchNode({ description: e.target.value })}
            />
          </div>

          <ImageLinkPicker value={node.banner} onChange={(banner) => patchNode({ banner })} label="Banner image" />

          <div className="rg-3" style={{ gap: '12px' }}>
            <div>
              <label className="admin-field-label" htmlFor="node-difficulty">
                Difficulty
              </label>
              <select id="node-difficulty" className="admin-select" value={node.difficulty || ''} onChange={(e) => patchNode({ difficulty: e.target.value || null })}>
                <option value="">—</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="admin-field-label" htmlFor="node-time">
                Est. minutes
              </label>
              <input id="node-time" type="number" min="0" className="admin-input" value={node.estMinutes ?? ''} onChange={(e) => patchNode({ estMinutes: e.target.value ? Number(e.target.value) : null })} />
            </div>
            <div>
              <label className="admin-field-label" htmlFor="node-access">
                Access
              </label>
              <select id="node-access" className="admin-select" value={node.access || 'free'} onChange={(e) => patchNode({ access: e.target.value })}>
                <option value="free">Free</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>

          {node.nodeType === 'lesson' && (
            <div>
              <label className="admin-field-label">Lesson content</label>
              <MarkdownEditor value={bodyMd} onChange={handleBodyChange} />
            </div>
          )}
        </div>

        <div style={{ position: 'sticky', top: '20px' }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '18px' }}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '14px' }}>SEO</h3>
            <SeoPanel
              title={node.title}
              metaTitle={node.metaTitle}
              metaDescription={node.metaDescription}
              canonicalUrl={node.canonicalUrl}
              keywords={node.keywords || []}
              slug={node.fullPath}
              altPresent={!!node.banner?.alt}
              bodyMd={bodyMd}
              onChange={patchNode}
            />
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmPublish}
        title="Publish this node?"
        body="Ye node public site pe live ho jaayega (agla deploy ke baad). Publish Queue me deploy entry add ho jaayegi."
        confirmLabel="Publish"
        onConfirm={handlePublishClick}
        onClose={() => setConfirmPublish(false)}
      />
    </div>
  );
}
export const Component = NodeEditor;

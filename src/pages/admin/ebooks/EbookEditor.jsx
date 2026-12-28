import { offerDeploy } from '../../../lib/admin/goLive';
import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../../lib/firebase';
import { ebooksApi } from '../../../lib/admin/ebooks';
import { useToast } from '../../../components/ui/Toast';
import Skeleton from '../../../components/ui/Skeleton';
import ImageLinkPicker from '../../../components/admin/ImageLinkPicker';
import SeoPanel from '../../../components/admin/SeoPanel';
import MarkdownEditor from '../../../components/admin/MarkdownEditor';
import ConfirmDialog from '../../../components/ui/ConfirmDialog';
import Icon from '../../../components/ui/Icon';
import { DEFAULT_CLOUD_EBOOK_DISCOUNT } from '../../../config/plans';

const AUTOSAVE_DELAY = 2000;
const panel = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '18px' };
const numOrNull = (v) => (v === '' || v == null ? null : Math.max(0, parseInt(v, 10) || 0));

export default function EbookEditor() {
  const { ebookId } = useParams();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [ebook, setEbook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saveState, setSaveState] = useState('idle');
  const [publishBlocked, setPublishBlocked] = useState(null);
  const [confirmPublish, setConfirmPublish] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [tagInput, setTagInput] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [fileSaved, setFileSaved] = useState('');
  const timer = useRef(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!db) return;
      const snap = await getDoc(doc(db, 'ebooks', ebookId));
      if (cancelled) return;
      setEbook(snap.exists() ? { id: ebookId, ...snap.data() } : null);
      setLoading(false);
      if (snap.exists() && snap.data().hasFile) {
        try {
          const f = await ebooksApi.getFile(ebookId);
          if (!cancelled) {
            setFileUrl(f.downloadUrl || '');
            setFileSaved(f.downloadUrl || '');
          }
        } catch {
          /* link stays empty — owner can re-enter it */
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [ebookId]);

  const save = async (c) => {
    setSaveState('saving');
    try {
      await ebooksApi.update(ebookId, {
        title: c.title,
        subtitle: c.subtitle || '',
        author: c.author || '',
        description: c.description || '',
        bodyMd: c.bodyMd || '',
        cover: c.cover || null,
        price: c.price || 0,
        compareAtPrice: c.compareAtPrice ?? null,
        cloudDiscountPercent: c.cloudDiscountPercent ?? null,
        pages: c.pages || 0,
        language: c.language || '',
        category: c.category || '',
        tags: c.tags || [],
        metaTitle: c.metaTitle || '',
        metaDescription: c.metaDescription || '',
        faqs: (c.faqs || []).filter((f) => f.question?.trim() && f.answer?.trim()),
      });
      setSaveState('saved');
    } catch (err) {
      setSaveState('error');
      showToast(err.message || 'Save fail ho gaya.', 'error');
    }
  };

  const patch = (fields) => {
    setEbook((e) => ({ ...e, ...fields }));
    setSaveState('dirty');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => save({ ...ebook, ...fields }), AUTOSAVE_DELAY);
  };

  const saveFile = async () => {
    try {
      await ebooksApi.update(ebookId, { downloadUrl: fileUrl.trim() });
      setFileSaved(fileUrl.trim());
      setEbook((e) => ({ ...e, hasFile: true }));
      showToast('Download link saved.');
    } catch (err) {
      showToast(err.details?.[0]?.message || err.message || 'Link save nahi hua.', 'error');
    }
  };

  const addTag = () => {
    const t = tagInput.trim();
    if (!t || (ebook.tags || []).includes(t)) return;
    patch({ tags: [...(ebook.tags || []), t] });
    setTagInput('');
  };

  const setFaq = (i, key, value) => patch({ faqs: (ebook.faqs || []).map((f, idx) => (idx === i ? { ...f, [key]: value } : f)) });

  const handlePublish = async () => {
    setPublishBlocked(null);
    try {
      if (timer.current) clearTimeout(timer.current);
      await save(ebook); // make sure the latest edits are what gets validated
      await ebooksApi.publish(ebookId);
      showToast('Published! Store page pe live ho jayega.');
      setEbook((e) => ({ ...e, status: 'published' }));
      await offerDeploy(showToast);
    } catch (err) {
      if (err.status === 422 && err.details?.problems) setPublishBlocked(err.details.problems);
      else showToast(err.message || 'Publish fail ho gaya.', 'error');
    } finally {
      setConfirmPublish(false);
    }
  };

  const handleUnpublish = async () => {
    await ebooksApi.unpublish(ebookId);
    showToast('Unpublished.');
    setEbook((e) => ({ ...e, status: 'draft' }));
  };

  const handleDelete = async () => {
    await ebooksApi.delete(ebookId);
    showToast('Ebook deleted.');
    navigate('/admin/ebooks');
  };

  if (loading) return <Skeleton height="300px" />;
  if (!ebook) {
    return (
      <div>
        <p style={{ color: 'var(--text2)' }}>Ebook nahi mila.</p>
        <button type="button" className="btn-ghost" onClick={() => navigate('/admin/ebooks')}>
          ← Ebooks
        </button>
      </div>
    );
  }

  const isFree = !ebook.price;
  const cloudPct = ebook.cloudDiscountPercent ?? DEFAULT_CLOUD_EBOOK_DISCOUNT;
  const cloudPrice = isFree ? 0 : Math.max(1, Math.round(ebook.price * (1 - cloudPct / 100)));

  return (
    <div>
      <div className="admin-topbar">
        <div>
          <button type="button" className="btn-ghost" style={{ padding: '4px 10px', fontSize: '.78rem', marginBottom: '8px' }} onClick={() => navigate('/admin/ebooks')}>
            ← Ebooks
          </button>
          <h1 className="admin-h1">{ebook.title}</h1>
          <span className={`admin-badge ${ebook.status}`}>{ebook.status}</span>
          {ebook.status === 'published' && (
            <a href={`/ebooks/${ebook.slug}/`} target="_blank" rel="noopener noreferrer" style={{ marginLeft: '10px', fontSize: '.8rem', color: 'var(--accent)' }}>
              View live <Icon name="arrowUpRight" size={12} inline />
            </a>
          )}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{ fontSize: '.78rem', color: 'var(--text3)' }}>
            {{ idle: '', dirty: 'Unsaved…', saving: 'Saving…', saved: <><Icon name="check" size={12} inline /> Saved</>, error: <><Icon name="x" size={12} inline /> Failed</> }[saveState]}
          </span>
          <button type="button" className="btn-ghost" style={{ color: '#f56565' }} onClick={() => setConfirmDelete(true)}>
            Delete
          </button>
          {ebook.status === 'published' ? (
            <button type="button" className="btn-ghost" onClick={handleUnpublish}>
              Unpublish
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={() => setConfirmPublish(true)}>
              Publish
            </button>
          )}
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
            <label className="admin-field-label" htmlFor="eb-title">Title</label>
            <input id="eb-title" className="admin-input" value={ebook.title} onChange={(e) => patch({ title: e.target.value })} style={{ fontSize: '1rem' }} />
          </div>

          <div className="rg-2" style={{ gap: '12px' }}>
            <div>
              <label className="admin-field-label" htmlFor="eb-sub">Subtitle</label>
              <input id="eb-sub" className="admin-input" value={ebook.subtitle || ''} onChange={(e) => patch({ subtitle: e.target.value })} />
            </div>
            <div>
              <label className="admin-field-label" htmlFor="eb-author">Author</label>
              <input id="eb-author" className="admin-input" value={ebook.author || ''} onChange={(e) => patch({ author: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="admin-field-label" htmlFor="eb-desc">Short description ({(ebook.description || '').length}/300) — store card pe dikhta hai</label>
            <textarea id="eb-desc" className="admin-input" rows={3} maxLength={300} value={ebook.description || ''} onChange={(e) => patch({ description: e.target.value })} />
          </div>

          <ImageLinkPicker value={ebook.cover} onChange={(cover) => patch({ cover })} label="Cover image" />

          <div style={panel}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '14px' }}>
              <Icon name="shoppingBag" size={15} inline /> Pricing
            </h3>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '.88rem', marginBottom: '12px', cursor: 'pointer' }}>
              <input type="checkbox" checked={isFree} onChange={(e) => patch({ price: e.target.checked ? 0 : 99, compareAtPrice: null })} />
              Free ebook (login ke baad download)
            </label>
            {!isFree && (
              <>
                <div className="rg-2" style={{ gap: '12px' }}>
                  <div>
                    <label className="admin-field-label" htmlFor="eb-price">Price (₹)</label>
                    <input id="eb-price" type="number" min="10" className="admin-input" value={ebook.price} onChange={(e) => patch({ price: numOrNull(e.target.value) ?? 0 })} />
                  </div>
                  <div>
                    <label className="admin-field-label" htmlFor="eb-mrp">MRP / compare-at (₹, optional)</label>
                    <input id="eb-mrp" type="number" min="0" className="admin-input" value={ebook.compareAtPrice ?? ''} onChange={(e) => patch({ compareAtPrice: numOrNull(e.target.value) })} placeholder="e.g. 499" />
                  </div>
                </div>
                <div style={{ marginTop: '12px', maxWidth: '260px' }}>
                  <label className="admin-field-label" htmlFor="eb-cloud">Orbit member discount (%)</label>
                  <input id="eb-cloud" type="number" min="0" max="90" className="admin-input" value={ebook.cloudDiscountPercent ?? ''} onChange={(e) => patch({ cloudDiscountPercent: numOrNull(e.target.value) })} placeholder={`Default ${DEFAULT_CLOUD_EBOOK_DISCOUNT}`} />
                </div>
                <p style={{ marginTop: '10px', fontSize: '.78rem', color: 'var(--text3)' }}>
                  Orbit members pay ₹{cloudPrice} · baaki sab ₹{ebook.price}. Minimum price ₹10 (payment gateway).
                </p>
              </>
            )}
          </div>

          <div style={panel}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '6px' }}>
              <Icon name="download" size={15} inline /> Ebook file link (private)
            </h3>
            <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '10px' }}>
              Apni PDF ka https link daalo (Google Drive / Dropbox / apna host). Ye link public page pe kabhi nahi dikhta — sirf purchase / free-claim ke baad user ko milta hai.
            </p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input className="admin-input" value={fileUrl} onChange={(e) => setFileUrl(e.target.value)} placeholder="https://…" />
              <button type="button" className="btn-ghost" onClick={saveFile} disabled={!fileUrl.trim() || fileUrl.trim() === fileSaved}>
                Save link
              </button>
            </div>
            {ebook.hasFile && fileUrl.trim() === fileSaved && fileSaved && (
              <p style={{ marginTop: '8px', fontSize: '.78rem', color: 'var(--accent)' }}>
                <Icon name="checkCircle" size={13} inline /> Link saved
              </p>
            )}
          </div>

          <div className="rg-2" style={{ gap: '12px' }}>
            <div>
              <label className="admin-field-label" htmlFor="eb-pages">Pages</label>
              <input id="eb-pages" type="number" min="0" className="admin-input" value={ebook.pages || ''} onChange={(e) => patch({ pages: numOrNull(e.target.value) ?? 0 })} />
            </div>
            <div>
              <label className="admin-field-label" htmlFor="eb-lang">Language</label>
              <input id="eb-lang" className="admin-input" value={ebook.language || ''} onChange={(e) => patch({ language: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="admin-field-label" htmlFor="eb-cat">Category</label>
            <input id="eb-cat" className="admin-input" value={ebook.category || ''} onChange={(e) => patch({ category: e.target.value })} />
          </div>

          <div>
            <label className="admin-field-label">Tags (SEO keywords)</label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <input className="admin-input" value={tagInput} onChange={(e) => setTagInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())} placeholder="e.g. javascript" />
              <button type="button" className="btn-ghost" onClick={addTag}>Add</button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {(ebook.tags || []).map((t) => (
                <span key={t} className="topic-pill" style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
                  {t}
                  <button type="button" onClick={() => patch({ tags: ebook.tags.filter((x) => x !== t) })} style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}>×</button>
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="admin-field-label">Full description (markdown — what&apos;s inside, who it&apos;s for)</label>
            <MarkdownEditor value={ebook.bodyMd || ''} onChange={(bodyMd) => patch({ bodyMd })} />
          </div>

          <div style={panel}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '6px' }}>FAQs (Google rich results ke liye)</h3>
            {(ebook.faqs || []).map((f, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '12px' }}>
                <input className="admin-input" placeholder="Question" value={f.question} onChange={(e) => setFaq(i, 'question', e.target.value)} />
                <textarea className="admin-input" rows={2} placeholder="Answer" value={f.answer} onChange={(e) => setFaq(i, 'answer', e.target.value)} />
                <button type="button" className="btn-ghost" style={{ alignSelf: 'flex-start', padding: '4px 10px', fontSize: '.76rem' }} onClick={() => patch({ faqs: ebook.faqs.filter((_, idx) => idx !== i) })}>Remove</button>
              </div>
            ))}
            {(ebook.faqs || []).length < 10 && (
              <button type="button" className="btn-ghost" onClick={() => patch({ faqs: [...(ebook.faqs || []), { question: '', answer: '' }] })}>
                <Icon name="plus" size={13} inline /> Add FAQ
              </button>
            )}
          </div>
        </div>

        <div style={{ position: 'sticky', top: '20px' }}>
          <div style={panel}>
            <h3 style={{ fontFamily: 'var(--font-head)', fontSize: '.95rem', marginBottom: '14px' }}>SEO</h3>
            <SeoPanel
              title={ebook.title}
              metaTitle={ebook.metaTitle}
              metaDescription={ebook.metaDescription}
              keywords={ebook.tags || []}
              slug={ebook.fullPath}
              altPresent={!!ebook.cover?.alt}
              bodyMd={ebook.bodyMd}
              onChange={(p) => patch(p.keywords ? { tags: p.keywords } : p)}
            />
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={confirmPublish}
        title="Publish this ebook?"
        body="Ebook public store pe live ho jaayega (SEO page agle deploy ke baad; store list turant)."
        confirmLabel="Publish"
        onConfirm={handlePublish}
        onClose={() => setConfirmPublish(false)}
      />
      <ConfirmDialog
        open={confirmDelete}
        title="Delete this ebook?"
        body="Ye action undo nahi ho sakta. Jin logon ne kharida hai unki library se bhi hat jaayega."
        confirmLabel="Delete"
        danger
        onConfirm={handleDelete}
        onClose={() => setConfirmDelete(false)}
      />
    </div>
  );
}
export const Component = EbookEditor;

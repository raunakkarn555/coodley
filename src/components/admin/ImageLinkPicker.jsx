import { useEffect, useState } from 'react';
import Modal from '../ui/Modal';
import { sourceOf, isAllowedImageHost, IMAGE_HOSTS } from '../../config/imageHosts';
import { imageLinksApi } from '../../lib/admin/imageLinks';
import Icon from '../ui/Icon';

const RISK_STYLES = {
  recommended: { color: 'var(--accent)', label: <><Icon name="check" size={12} inline /> Recommended</> },
  ok: { color: 'var(--text2)', label: 'OK' },
  caution: { color: '#f5a623', label: <><Icon name="alert" size={12} inline /> Caution</> },
  warning: { color: '#f56565', label: <><Icon name="alert" size={12} inline /> Warning</> },
};

function riskFor(url) {
  if (!url) return null;
  try {
    const host = new URL(url).hostname;
    return IMAGE_HOSTS.find((h) => h.host === host) || null;
  } catch {
    return null;
  }
}

/**
 * Props:
 *   value: { url, alt, width, height, source, credit, creditUrl } | null
 *   onChange(value)
 *   label: field label (e.g. "Banner image", "OG image", "Cover image")
 *   ogWarningOnly: for OG images the spec only wants a stable-host
 *     warning, not the full risk-hint UI — pass true to simplify.
 */
export default function ImageLinkPicker({ value, onChange, label = 'Image', autoOpen = false, onClose }) {
  const [open, setOpen] = useState(autoOpen);

  const close = () => {
    setOpen(false);
    onClose?.();
  };
  const [tab, setTab] = useState('paste');
  const [url, setUrl] = useState(value?.url || '');
  const [alt, setAlt] = useState(value?.alt || '');
  const [credit, setCredit] = useState(value?.credit || '');
  const [creditUrl, setCreditUrl] = useState(value?.creditUrl || '');
  const [naturalSize, setNaturalSize] = useState(null);
  const [imgError, setImgError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [recent, setRecent] = useState([]);
  const [loadingRecent, setLoadingRecent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setUrl(value?.url || '');
    setAlt(value?.alt || '');
    setCredit(value?.credit || '');
    setCreditUrl(value?.creditUrl || '');
    setError('');
    setImgError(false);
  }, [open, value]);

  useEffect(() => {
    if (open && tab === 'recent' && recent.length === 0) {
      setLoadingRecent(true);
      imageLinksApi
        .list(30)
        .then(setRecent)
        .catch(() => setError('Recently used links load nahi ho paaye.'))
        .finally(() => setLoadingRecent(false));
    }
  }, [open, tab, recent.length]);

  const risk = riskFor(url);
  const looksLikePageUrl = url && !url.match(/\.(jpg|jpeg|png|webp|gif|avif|svg)(\?|$)/i) && !isAllowedImageHost(url);

  const handleSaveNew = async () => {
    setError('');
    if (!url) return setError('Image URL zaroori hai.');
    if (!alt.trim()) return setError('Alt text zaroori hai — bina alt ke publish nahi hoga.');
    setSaving(true);
    try {
      const saved = await imageLinksApi.save({
        url,
        alt: alt.trim(),
        source: sourceOf(url),
        credit: credit.trim(),
        creditUrl: creditUrl.trim(),
        width: naturalSize?.width,
        height: naturalSize?.height,
      });
      onChange({
        url: saved.url,
        alt: saved.alt,
        width: saved.width,
        height: saved.height,
        source: saved.source,
        credit: saved.credit,
        creditUrl: saved.creditUrl,
      });
      close();
    } catch (err) {
      setError(err.message || 'Image save nahi ho paayi.');
    } finally {
      setSaving(false);
    }
  };

  const handlePickRecent = (link) => {
    onChange({
      url: link.url,
      alt: link.alt,
      width: link.width,
      height: link.height,
      source: link.source,
      credit: link.credit,
      creditUrl: link.creditUrl,
    });
    close();
  };

  return (
    <div>
      {!autoOpen && <label className="admin-field-label">{label}</label>}
      {!autoOpen && value?.url ? (
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '8px' }}>
          <img
            src={value.url}
            alt={value.alt || ''}
            style={{ width: '96px', height: '60px', objectFit: 'cover', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: '.82rem', color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value.url}</p>
            <p style={{ fontSize: '.76rem', color: value.alt ? 'var(--text3)' : '#f56565' }}>
              {value.alt ? `Alt: ${value.alt}` : <><Icon name="alert" size={12} inline /> No alt text set</>}
            </p>
          </div>
          <button type="button" className="btn-ghost" onClick={() => setOpen(true)}>
            Change
          </button>
        </div>
      ) : (
        !autoOpen && (
          <button type="button" className="btn-ghost" onClick={() => setOpen(true)} style={{ marginBottom: '8px' }}>
            + Add image link
          </button>
        )
      )}

      <Modal open={open} onClose={close} title={`${label} — Image Link Picker`}>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
          <button
            type="button"
            className="btn-ghost"
            style={tab === 'paste' ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : undefined}
            onClick={() => setTab('paste')}
          >
            Paste link
          </button>
          <button
            type="button"
            className="btn-ghost"
            style={tab === 'recent' ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : undefined}
            onClick={() => setTab('recent')}
          >
            Recently used
          </button>
        </div>

        {error && <div className="auth-error">{error}</div>}

        {tab === 'paste' ? (
          <div>
            <label className="admin-field-label" htmlFor="ilp-url">
              Image URL
            </label>
            <input
              id="ilp-url"
              className="admin-input"
              placeholder="https://images.pexels.com/photos/..."
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setImgError(false);
                setNaturalSize(null);
              }}
              style={{ marginBottom: '8px' }}
            />

            {looksLikePageUrl && (
              <p style={{ fontSize: '.78rem', color: '#f5a623', marginBottom: '8px' }}>
                <Icon name="alert" size={13} inline /> Ye page URL lag raha hai, image address nahi. Image pe right-click → &ldquo;Copy image address&rdquo; karo.
              </p>
            )}

            {url && (
              <div style={{ marginBottom: '12px' }}>
                <div
                  style={{
                    background: 'var(--bg2)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px',
                    display: 'flex',
                    justifyContent: 'center',
                    minHeight: '120px',
                    alignItems: 'center',
                  }}
                >
                  {imgError ? (
                    <p style={{ color: '#f56565', fontSize: '.82rem' }}>Image load nahi ho paayi — link check karo.</p>
                  ) : (
                    <img
                      src={url}
                      alt="preview"
                      style={{ maxWidth: '100%', maxHeight: '220px', borderRadius: 'var(--radius-sm)' }}
                      onLoad={(e) => setNaturalSize({ width: e.target.naturalWidth, height: e.target.naturalHeight })}
                      onError={() => setImgError(true)}
                    />
                  )}
                </div>
                {naturalSize && (
                  <p className="admin-counter">
                    {naturalSize.width}×{naturalSize.height}px · Source: {sourceOf(url)}
                  </p>
                )}
                {risk && risk.risk !== 'ok' && (
                  <p style={{ fontSize: '.78rem', color: RISK_STYLES[risk.risk]?.color, marginTop: '4px' }}>
                    {RISK_STYLES[risk.risk]?.label} — {risk.note}
                  </p>
                )}
                {!risk && url && !isAllowedImageHost(url) && (
                  <p style={{ fontSize: '.78rem', color: '#f56565', marginTop: '4px' }}>
                    <Icon name="alert" size={13} inline /> Ye host allow-listed nahi hai. Save karne par server reject kar dega — Settings me admin naya
                    host add kar sakta hai.
                  </p>
                )}
              </div>
            )}

            <label className="admin-field-label" htmlFor="ilp-alt">
              Alt text <span style={{ color: '#f56565' }}>*required*</span>
            </label>
            <input
              id="ilp-alt"
              className="admin-input"
              placeholder="Ek Indian developer laptop pe code likh raha hai"
              value={alt}
              onChange={(e) => setAlt(e.target.value)}
              style={{ marginBottom: '10px' }}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '14px' }}>
              <div>
                <label className="admin-field-label" htmlFor="ilp-credit">
                  Credit (optional)
                </label>
                <input id="ilp-credit" className="admin-input" value={credit} onChange={(e) => setCredit(e.target.value)} />
              </div>
              <div>
                <label className="admin-field-label" htmlFor="ilp-credit-url">
                  Credit URL (optional)
                </label>
                <input id="ilp-credit-url" className="admin-input" value={creditUrl} onChange={(e) => setCreditUrl(e.target.value)} />
              </div>
            </div>

            <button type="button" className="btn-primary auth-submit" onClick={handleSaveNew} disabled={saving}>
              {saving ? 'Validating & saving…' : 'Save & use this image'}
            </button>
          </div>
        ) : (
          <div>
            {loadingRecent && <p style={{ color: 'var(--text2)' }}>Loading…</p>}
            {!loadingRecent && recent.length === 0 && (
              <p style={{ color: 'var(--text2)', fontSize: '.86rem' }}>Abhi tak koi saved image link nahi hai.</p>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', maxHeight: '360px', overflowY: 'auto' }}>
              {recent.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handlePickRecent(link)}
                  style={{
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    padding: 0,
                    cursor: 'pointer',
                    background: 'var(--bg2)',
                  }}
                  title={link.alt}
                >
                  <img src={link.url} alt={link.alt} style={{ width: '100%', height: '70px', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

import { useState } from 'react';
import Icon from '../ui/Icon';

const SITE_URL = 'https://coodley.in';

function scoreChecklist({ metaTitle, metaDescription, altPresent, slug, bodyMd, hasH1 }) {
  const checks = [
    { label: 'Title length (1-60 chars)', pass: !!metaTitle && metaTitle.length <= 60 },
    { label: 'Description length (1-160 chars)', pass: !!metaDescription && metaDescription.length <= 160 },
    { label: 'Banner/cover has alt text', pass: !!altPresent },
    { label: 'Slug is clean (lowercase, hyphenated)', pass: !!slug && /^[a-z0-9-/]+$/.test(slug) },
    { label: 'Has an H1 in the body', pass: !!hasH1 },
    { label: 'Body has 300+ words', pass: (bodyMd || '').trim().split(/\s+/).filter(Boolean).length >= 300 },
  ];
  const passed = checks.filter((c) => c.pass).length;
  return { checks, score: Math.round((passed / checks.length) * 100) };
}

export default function SeoPanel({
  title,
  metaTitle,
  metaDescription,
  canonicalUrl,
  keywords = [],
  slug,
  altPresent,
  bodyMd,
  onChange,
}) {
  const [keywordInput, setKeywordInput] = useState('');
  const hasH1 = /^#\s+.+/m.test(bodyMd || '');
  const { checks, score } = scoreChecklist({ metaTitle, metaDescription, altPresent, slug, bodyMd, hasH1 });

  const addKeyword = () => {
    const k = keywordInput.trim();
    if (!k || keywords.includes(k)) return;
    onChange({ keywords: [...keywords, k] });
    setKeywordInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      <div>
        <label className="admin-field-label" htmlFor="seo-meta-title">
          Meta title
        </label>
        <input
          id="seo-meta-title"
          className="admin-input"
          value={metaTitle || ''}
          maxLength={80}
          onChange={(e) => onChange({ metaTitle: e.target.value })}
        />
        <p className={`admin-counter ${(metaTitle || '').length > 60 ? 'over' : ''}`}>{(metaTitle || '').length}/60</p>
      </div>

      <div>
        <label className="admin-field-label" htmlFor="seo-meta-desc">
          Meta description
        </label>
        <textarea
          id="seo-meta-desc"
          className="admin-textarea admin-input"
          rows={3}
          value={metaDescription || ''}
          maxLength={200}
          onChange={(e) => onChange({ metaDescription: e.target.value })}
        />
        <p className={`admin-counter ${(metaDescription || '').length > 160 ? 'over' : ''}`}>{(metaDescription || '').length}/160</p>
      </div>

      <div>
        <label className="admin-field-label" htmlFor="seo-canonical">
          Canonical URL (optional — leave blank to use the default)
        </label>
        <input
          id="seo-canonical"
          className="admin-input"
          placeholder={`${SITE_URL}/${slug || ''}`}
          value={canonicalUrl || ''}
          onChange={(e) => onChange({ canonicalUrl: e.target.value })}
        />
      </div>

      <div>
        <label className="admin-field-label">Keywords</label>
        <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
          <input
            className="admin-input"
            value={keywordInput}
            onChange={(e) => setKeywordInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addKeyword())}
            placeholder="e.g. dsa in hindi"
          />
          <button type="button" className="btn-ghost" onClick={addKeyword}>
            Add
          </button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {keywords.map((k) => (
            <span key={k} className="topic-pill" style={{ display: 'inline-flex', gap: '6px', alignItems: 'center' }}>
              {k}
              <button
                type="button"
                onClick={() => onChange({ keywords: keywords.filter((x) => x !== k) })}
                style={{ background: 'none', border: 'none', color: 'inherit', cursor: 'pointer', padding: 0 }}
                aria-label={`Remove ${k}`}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      {/* SERP preview */}
      <div>
        <p className="admin-field-label">Google preview</p>
        <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '14px' }}>
          <p style={{ color: '#8ab4f8', fontSize: '1.05rem', marginBottom: '2px', fontFamily: 'arial, sans-serif' }}>
            {metaTitle || title || 'Untitled'}
          </p>
          <p style={{ color: '#5f6a72', fontSize: '.8rem', marginBottom: '4px' }}>
            {SITE_URL}/{slug || ''}
          </p>
          <p style={{ color: 'var(--text2)', fontSize: '.85rem' }}>{metaDescription || 'No description set yet.'}</p>
        </div>
      </div>

      {/* Checklist score */}
      <div>
        <p className="admin-field-label">SEO checklist — {score}%</p>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {checks.map((c) => (
            <li key={c.label} style={{ fontSize: '.82rem', color: c.pass ? 'var(--accent)' : 'var(--text3)' }}>
              {c.pass ? <Icon name="check" size={12} inline /> : <Icon name="circle" size={12} inline />} {c.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

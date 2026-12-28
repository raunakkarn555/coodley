import { useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import 'highlight.js/styles/github-dark.css';
import { remarkPlugins, rehypePlugins, markdownComponents } from '../../lib/markdown';
import ImageLinkPicker from './ImageLinkPicker';
import Icon from '../ui/Icon';

const TOOLBAR = [
  { label: 'H2', insert: ({ sel }) => `## ${sel || 'Heading'}` },
  { label: 'Bold', insert: ({ sel }) => `**${sel || 'bold text'}**` },
  { label: 'Code', insert: ({ sel }) => `\`\`\`js\n${sel || 'code here'}\n\`\`\`` },
  { label: 'Table', insert: () => '| Col A | Col B |\n| --- | --- |\n| a | b |' },
  { label: 'Tip', insert: ({ sel }) => `> 💡 ${sel || 'Tip: ...'}` },
  { label: 'Warning', insert: ({ sel }) => `> ⚠️ ${sel || 'Warning: ...'}` },
];

export default function MarkdownEditor({ value, onChange, minHeight = 420 }) {
  const [tab, setTab] = useState('write');
  const [pickerOpen, setPickerOpen] = useState(false);
  const textareaRef = useRef(null);

  const applyInsert = (fn) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const sel = value.slice(start, end);
    const inserted = fn({ sel });
    const next = value.slice(0, start) + inserted + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + inserted.length, start + inserted.length);
    });
  };

  const insertImage = (image) => {
    applyInsert(() => `![${image.alt}](${image.url})`);
    setPickerOpen(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
        {TOOLBAR.map((t) => (
          <button key={t.label} type="button" className="btn-ghost" style={{ padding: '6px 10px', fontSize: '.78rem' }} onClick={() => applyInsert(t.insert)}>
            {t.label}
          </button>
        ))}
        <button type="button" className="btn-ghost" style={{ padding: '6px 10px', fontSize: '.78rem' }} onClick={() => setPickerOpen(true)}>
          <Icon name="image" size={14} inline /> Insert image link
        </button>
        <div style={{ flex: 1 }} />
        <button
          type="button"
          className="btn-ghost"
          style={{ padding: '6px 10px', fontSize: '.78rem', ...(tab === 'write' ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : {}) }}
          onClick={() => setTab('write')}
        >
          Write
        </button>
        <button
          type="button"
          className="btn-ghost"
          style={{ padding: '6px 10px', fontSize: '.78rem', ...(tab === 'preview' ? { borderColor: 'var(--accent)', color: 'var(--accent)' } : {}) }}
          onClick={() => setTab('preview')}
        >
          Preview
        </button>
      </div>

      {tab === 'write' ? (
        <textarea
          ref={textareaRef}
          className="admin-textarea admin-input"
          style={{ minHeight, fontSize: '.87rem', lineHeight: 1.6 }}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Likhna shuru karo... Markdown supported hai (headings, **bold**, lists, tables, code blocks)."
        />
      ) : (
        <div className="md-body" style={{ minHeight, border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '18px', background: 'var(--bg2)' }}>
          {value?.trim() ? (
            <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins} components={markdownComponents}>
              {value}
            </ReactMarkdown>
          ) : (
            <p style={{ color: 'var(--text3)' }}>Kuch likho toh preview yahan dikhega.</p>
          )}
        </div>
      )}

      {pickerOpen && (
        <ImageLinkPicker
          value={null}
          onChange={insertImage}
          label="Insert image into body"
          autoOpen
          onClose={() => setPickerOpen(false)}
        />
      )}
    </div>
  );
}

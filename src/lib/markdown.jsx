import { cloneElement, useState } from 'react';
import remarkGfm from 'remark-gfm';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypeHighlight from 'rehype-highlight';
import rehypeSlug from 'rehype-slug';
import GithubSlugger from 'github-slugger';
import { visit } from 'unist-util-visit';
import { ALLOWED_IMAGE_HOSTS } from '../config/imageHosts';
import Icon from '../components/ui/Icon';

// Extend the default sanitize schema (which already strips <script>,
// event handlers, javascript: URLs, etc.) to additionally allow the
// className rehype-highlight adds to <code>/<span> for syntax colors.
export const sanitizeSchema = {
  ...defaultSchema,
  attributes: {
    ...defaultSchema.attributes,
    code: [...(defaultSchema.attributes?.code || []), ['className']],
    span: [...(defaultSchema.attributes?.span || []), ['className']],
    a: [...(defaultSchema.attributes?.a || []), ['target'], ['rel']],
    // rehype-slug adds an id to every heading — keep it, so in-page TOC
    // anchors (#some-heading) actually land on the right element. It
    // runs BEFORE sanitize in the pipeline below, so without this the
    // id would otherwise get stripped right back out.
    h1: [...(defaultSchema.attributes?.h1 || []), ['id']],
    h2: [...(defaultSchema.attributes?.h2 || []), ['id']],
    h3: [...(defaultSchema.attributes?.h3 || []), ['id']],
    h4: [...(defaultSchema.attributes?.h4 || []), ['id']],
  },
};

/**
 * A rehype plugin: strips (replaces with a visible placeholder) any
 * <img> whose src host isn't in the image-host allow-list. Markdown
 * authors are expected to only ever get image URLs from
 * ImageLinkPicker (server-validated on save), but this is a second,
 * independent guard — same defense-in-depth idea as
 * netlify/functions/_lib/imageValidate.js on the server side.
 */
export function rehypeImageHostFilter() {
  return (tree) => {
    visit(tree, 'element', (node) => {
      if (node.tagName !== 'img' || !node.properties?.src) return;
      let host;
      try {
        host = new URL(node.properties.src).hostname;
      } catch {
        host = null;
      }
      if (!host || !ALLOWED_IMAGE_HOSTS.includes(host)) {
        node.tagName = 'span';
        node.properties = { className: ['md-blocked-image'] };
        node.children = [{ type: 'text', value: `[Image blocked: ${host || 'invalid URL'} is not an allowed host]` }];
      }
    });
  };
}

export const remarkPlugins = [remarkGfm];
// Order matters: slug headings first (adds id), THEN sanitize (which
// would otherwise strip an id added after it ran), then highlight code,
// then our own host filter last.
export const rehypePlugins = [rehypeSlug, [rehypeSanitize, sanitizeSchema], rehypeHighlight, rehypeImageHostFilter];

/**
 * Build-time TOC extractor: pulls H2/H3 headings out of raw Markdown and
 * slugs them with the SAME algorithm rehype-slug uses (github-slugger),
 * so the ids line up exactly with what actually renders.
 */
export function extractToc(markdown) {
  const slugger = new GithubSlugger();
  const toc = [];
  const lines = (markdown || '').split('\n');
  let inCodeFence = false;
  for (const line of lines) {
    if (/^```/.test(line.trim())) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;
    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/[#*_`]/g, '').trim();
      toc.push({ level, text, id: slugger.slug(text) });
    }
  }
  return toc;
}

/**
 * Custom component overrides for react-markdown:
 *   - blockquote: renders as a styled "callout" box. Authors write
 *     ordinary Markdown blockquotes; if the first line starts with a
 *     recognized emoji (💡 tip, ⚠️ warning, ✅ success, 📌 note), the
 *     callout is colored accordingly — no special syntax to learn.
 */
const CALLOUT_MAP = {
  '💡': { tone: 'accent', label: 'Tip', icon: 'lightbulb' },
  '⚠️': { tone: 'amber', label: 'Warning', icon: 'alert' },
  '✅': { tone: 'accent', label: 'Success', icon: 'checkCircle' },
  '📌': { tone: 'text', label: 'Note', icon: 'pin' },
};

/** Remove the leading emoji (the authoring marker) from the first text node — the callout shows an icon instead. */
function stripLeadingMarker(children, marker) {
  let done = false;
  const walk = (node) => {
    if (done) return node;
    if (typeof node === 'string') {
      if (!node.trim()) return node;
      done = true;
      return node.replace(/^\s*/, '').replace(marker, '').replace(/^\s+/, '');
    }
    if (Array.isArray(node)) return node.map(walk);
    if (node?.props?.children !== undefined) return cloneElement(node, undefined, walk(node.props.children));
    return node;
  };
  return walk(children);
}

function firstTextOf(children) {
  for (const child of children) {
    if (typeof child === 'string') {
      if (child.trim()) return child; // skip whitespace-only text nodes between block elements
      continue;
    }
    if (child?.props?.children) {
      const nested = firstTextOf(Array.isArray(child.props.children) ? child.props.children : [child.props.children]);
      if (nested) return nested;
    }
  }
  return '';
}

function textContent(node) {
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(textContent).join('');
  if (node?.props?.children) return textContent(node.props.children);
  return '';
}

/** `pre` override: wraps rehype-highlight's output with a "Copy" button (spec: "code copy" on lesson pages). */
function CodeBlock({ children, node: _astNode, ...rest }) {
  const [copied, setCopied] = useState(false);
  const code = textContent(children);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard API unavailable (very old browser / insecure context) — silently no-op
    }
  };

  return (
    <div style={{ position: 'relative' }}>
      <button
        type="button"
        onClick={onCopy}
        style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          background: 'var(--bg3)',
          border: '1px solid var(--border2)',
          color: 'var(--text2)',
          borderRadius: 'var(--radius-sm)',
          fontSize: '.72rem',
          padding: '4px 10px',
          cursor: 'pointer',
        }}
      >
        {copied ? <><Icon name="check" size={13} inline /> Copied</> : 'Copy'}
      </button>
      <pre {...rest}>{children}</pre>
    </div>
  );
}

export const markdownComponents = {
  pre: CodeBlock,
  blockquote({ children }) {
    const text = firstTextOf(Array.isArray(children) ? children : [children]);
    const emoji = Object.keys(CALLOUT_MAP).find((e) => text.trim().startsWith(e));
    const callout = emoji ? CALLOUT_MAP[emoji] : null;
    if (!callout) {
      return <blockquote className="md-blockquote">{children}</blockquote>;
    }
    return (
      <div className={`md-callout md-callout-${callout.tone}`}>
        <strong>
          <Icon name={callout.icon} size={15} inline /> {callout.label}
        </strong>
        <div>{stripLeadingMarker(children, emoji)}</div>
      </div>
    );
  },
};

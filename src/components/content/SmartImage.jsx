import { useState } from 'react';
import { imgSrc, imgSrcSet } from '../../lib/imgSrc';

const FALLBACK =
  'data:image/svg+xml;charset=UTF-8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450">
      <rect width="800" height="450" fill="#101525"/>
      <text x="50%" y="50%" font-family="sans-serif" font-size="20" fill="#4d5e72" text-anchor="middle" dy=".3em">Image unavailable</text>
    </svg>`,
  );

/**
 * Renders an image that lives entirely on an external CDN (Pexels, Unsplash,
 * jsDelivr, etc.) — Coodley's Spark plan has no Storage, so there is no
 * upload path, only links. Handles sizing, lazy loading, layout-shift-safe
 * width/height, a graceful onError fallback, and an optional photo credit.
 */
export default function SmartImage({
  src,
  alt,
  width,
  height,
  widths = [400, 800, 1200],
  sizes = '(max-width: 700px) 100vw, 700px',
  loading = 'lazy',
  credit,
  creditUrl,
  className,
  style,
}) {
  const [errored, setErrored] = useState(false);

  if (!src || errored) {
    return (
      <img
        src={FALLBACK}
        alt={alt || ''}
        width={width}
        height={height}
        className={className}
        style={style}
      />
    );
  }

  return (
    <figure style={{ margin: 0, position: 'relative' }} className={className}>
      <img
        src={imgSrc(src, width || 800)}
        srcSet={imgSrcSet(src, widths)}
        sizes={sizes}
        alt={alt || ''}
        width={width}
        height={height}
        loading={loading}
        decoding="async"
        onError={() => setErrored(true)}
        style={{ display: 'block', maxWidth: '100%', height: 'auto', ...style }}
      />
      {credit ? (
        <figcaption
          style={{
            fontSize: '.7rem',
            color: 'var(--text3)',
            marginTop: '4px',
          }}
        >
          Photo:{' '}
          {creditUrl ? (
            <a href={creditUrl} target="_blank" rel="noopener noreferrer nofollow">
              {credit}
            </a>
          ) : (
            credit
          )}
        </figcaption>
      ) : null}
    </figure>
  );
}

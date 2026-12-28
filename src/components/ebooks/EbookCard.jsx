import { Link } from 'react-router-dom';
import SmartImage from '../content/SmartImage';
import Icon from '../ui/Icon';
import { rupees } from '../../lib/ebooksLive';
import { DEFAULT_CLOUD_EBOOK_DISCOUNT } from '../../config/plans';

export function cloudPriceOf(ebook) {
  if (!(ebook.price > 0)) return 0;
  const pct = Number.isFinite(ebook.cloudDiscountPercent) ? ebook.cloudDiscountPercent : DEFAULT_CLOUD_EBOOK_DISCOUNT;
  return Math.max(1, Math.round(ebook.price * (1 - pct / 100)));
}

export function PriceTag({ ebook, size = '1.15rem' }) {
  const free = !(ebook.price > 0);
  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
      <strong style={{ fontFamily: 'var(--font-head)', fontSize: size, color: free ? 'var(--accent)' : 'var(--text)' }}>{rupees(ebook.price)}</strong>
      {!free && ebook.compareAtPrice > ebook.price && (
        <>
          <s style={{ color: 'var(--text3)', fontSize: '.85rem' }}>₹{ebook.compareAtPrice}</s>
          <span style={{ fontSize: '.72rem', color: 'var(--accent)', background: 'var(--accent-dim)', padding: '2px 8px', borderRadius: '99px', fontWeight: 700 }}>
            {Math.round((1 - ebook.price / ebook.compareAtPrice) * 100)}% OFF
          </span>
        </>
      )}
    </span>
  );
}

export default function EbookCard({ ebook }) {
  return (
    <Link
      to={`/ebooks/${ebook.slug}/`}
      style={{ display: 'flex', flexDirection: 'column', border: '1px solid var(--border)', borderRadius: 'var(--radius)', overflow: 'hidden', background: 'var(--surface)', textDecoration: 'none', color: 'inherit' }}
    >
      {ebook.cover?.url && <SmartImage src={ebook.cover.url} alt={ebook.cover.alt || ebook.title} width={400} height={300} widths={[300, 500, 700]} />}
      <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
        {ebook.category && <p style={{ fontSize: '.72rem', color: 'var(--accent)', textTransform: 'uppercase' }}>{ebook.category}</p>}
        <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.05rem' }}>{ebook.title}</h2>
        {ebook.subtitle && <p style={{ color: 'var(--text3)', fontSize: '.8rem' }}>{ebook.subtitle}</p>}
        <p style={{ color: 'var(--text2)', fontSize: '.86rem', flex: 1 }}>{ebook.description}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
          <PriceTag ebook={ebook} />
          <span style={{ fontSize: '.78rem', color: 'var(--text3)' }}>
            <Icon name="book" size={13} inline /> {ebook.pages ? `${ebook.pages} pages · ` : ''}PDF
          </span>
        </div>
      </div>
    </Link>
  );
}

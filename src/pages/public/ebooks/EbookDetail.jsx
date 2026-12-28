import { showReceipt } from '../../../components/billing/PaymentReceipt';
import FaqList from '../../../components/ui/FaqList';
import { useEffect, useRef, useState } from 'react';
import { Link, useLoaderData, useLocation, useParams, useSearchParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import 'highlight.js/styles/github-dark.css';
import SEO from '../../../components/seo/SEO';
import Breadcrumbs from '../../../components/ui/Breadcrumbs';
import SmartImage from '../../../components/content/SmartImage';
import Icon from '../../../components/ui/Icon';
import UpgradeNotice from '../../../components/ui/UpgradeNotice';
import EbookCard, { PriceTag, cloudPriceOf } from '../../../components/ebooks/EbookCard';
import { remarkPlugins, rehypePlugins, markdownComponents } from '../../../lib/markdown';
import { ebookProductLd, faqPageLd } from '../../../lib/jsonLd';
import { resolveOgImage } from '../../../lib/ogImage';
import { getAllEbooks, getEbookBySlug } from '../../../lib/build/content';
import { fetchPublishedEbooks } from '../../../lib/ebooksLive';
import { api } from '../../../lib/api';
import { openCashfreeCheckout } from '../../../lib/cashfreeCheckout';
import { useAuth } from '../../../context/AuthContext';
import { useToast } from '../../../components/ui/Toast';
import ShareButton from '../../../components/ui/ShareButton';

const MODE = import.meta.env.VITE_CASHFREE_MODE || 'sandbox';

export async function getStaticPaths() {
  const ebooks = await getAllEbooks();
  return ebooks.map((e) => `ebooks/${e.slug}`);
}

// Never 404 here: a brand-new ebook (published after the last deploy) is not in the build snapshot,
// so the page falls back to loading it live from Firestore.
export async function loader({ params }) {
  const ebook = await getEbookBySlug(params.slug);
  const all = await getAllEbooks();
  const related = all.filter((e) => e.slug !== params.slug && ebook && e.category === ebook.category).slice(0, 3);
  return { ebook, related };
}

export default function EbookDetail() {
  const { slug } = useParams();
  const { ebook: built, related } = useLoaderData();
  const { user, isCloud } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const [params, setParams] = useSearchParams();

  const [ebook, setEbook] = useState(built);
  const [notFound, setNotFound] = useState(false);
  const [owned, setOwned] = useState(false);
  const [phone, setPhone] = useState('');
  const [busy, setBusy] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState('');
  const [quotaHit, setQuotaHit] = useState(false);
  const verifiedRef = useRef(false);

  // Live copy (price edits, or an ebook newer than the build).
  useEffect(() => {
    let cancelled = false;
    fetchPublishedEbooks()
      .then((list) => {
        if (!list || cancelled) return;
        const live = list.find((e) => e.slug === slug);
        if (live) setEbook(live);
        else if (!built) setNotFound(true);
      })
      .catch(() => !built && !cancelled && setNotFound(true));
    return () => {
      cancelled = true;
    };
  }, [slug, built]);

  // Does this user already own it?
  useEffect(() => {
    if (!user || !ebook) return undefined;
    let cancelled = false;
    api
      .get('/my-ebooks')
      .then((res) => !cancelled && setOwned(res.ebooks.some((b) => b.id === ebook.id)))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user, ebook]);

  // Back from Cashfree (?order_id=…): verify with the server, then unlock the download.
  useEffect(() => {
    const orderId = params.get('order_id');
    if (!orderId || !user || verifiedRef.current) return;
    verifiedRef.current = true;
    setVerifying(true);
    (async () => {
      try {
        for (let i = 0; i < 5; i += 1) {
          const res = await api.post('/verify-payment', { orderId });
          if (res.active) {
            setOwned(true);
            showReceipt(res);
            showToast('Payment successful — ebook unlocked!');
            return;
          }
          if (res.status && !['ACTIVE', 'PENDING'].includes(res.status)) break;
          await new Promise((r) => setTimeout(r, 2500));
        }
        setError('Payment is not confirmed yet. If money was deducted, the ebook will appear in Dashboard → My Ebooks in a few minutes — otherwise write to us from the contact page.');
      } catch (err) {
        setError(err.message || 'Could not verify the payment.');
      } finally {
        setVerifying(false);
        const next = new URLSearchParams(params);
        next.delete('order_id');
        setParams(next, { replace: true });
      }
    })();
  }, [params, user, setParams, showToast]);

  if (!ebook) {
    return (
      <>
        <SEO title="Ebook" path={`/ebooks/${slug}/`} noindex />
        <div className="page-pad" style={{ textAlign: 'center' }}>
          <p style={{ color: 'var(--text2)' }}>{notFound ? 'Ebook not found.' : 'Loading…'}</p>
          {notFound && (
            <Link to="/ebooks/" className="btn-primary" style={{ marginTop: '16px' }}>
              See all ebooks
            </Link>
          )}
        </div>
      </>
    );
  }

  const free = !(ebook.price > 0);
  const url = `/ebooks/${ebook.slug}/`;
  const myPrice = isCloud ? cloudPriceOf(ebook) : ebook.price;

  const download = async () => {
    setError('');
    setQuotaHit(false);
    setBusy(true);
    try {
      const res = await api.post('/ebook-download', { ebookId: ebook.id });
      setOwned(true);
      window.open(res.url, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setError(err.message || 'Could not download.');
      setQuotaHit(!!err.quotaExceeded);
    } finally {
      setBusy(false);
    }
  };

  const buy = async () => {
    setError('');
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Enter a valid 10-digit mobile number (required for payment).');
      return;
    }
    setBusy(true);
    try {
      const order = await api.post('/create-order', { type: 'ebook', ebookId: ebook.id, phone });
      await openCashfreeCheckout(order.paymentSessionId, order.env || MODE);
    } catch (err) {
      setError(err.message || 'Could not start the payment.');
      setBusy(false);
    }
  };

  const faqs = (ebook.faqs || []).filter((f) => f.question && f.answer);

  return (
    <>
      <SEO
        title={ebook.metaTitle || ebook.title}
        description={ebook.metaDescription || ebook.description}
        path={url}
        ogImage={ebook.cover?.url ? resolveOgImage(ebook.cover.url) : undefined}
        preloadImage={ebook.cover?.url}
        ogType="product"
        jsonLd={[ebookProductLd(ebook), faqPageLd(faqs)]}
      />
      <article className="page-pad">
        <Breadcrumbs items={[{ label: 'Ebooks', href: '/ebooks/' }, { label: ebook.title, href: url }]} style={{ margin: '0 auto 24px' }} />

        <div className="ebook-hero" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '36px', maxWidth: '1000px', margin: '0 auto', alignItems: 'start' }}>
          {ebook.cover?.url && (
            <div style={{ borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid var(--border)' }}>
              <SmartImage src={ebook.cover.url} alt={ebook.cover.alt || ebook.title} width={500} height={380} widths={[400, 600, 900]} loading="eager" />
            </div>
          )}
          <div>
            {ebook.category && <p style={{ fontSize: '.74rem', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '8px' }}>{ebook.category}</p>}
            <h1 style={{ fontFamily: 'var(--font-head)', fontSize: '1.9rem', marginBottom: '8px' }}>{ebook.title}</h1>
            {ebook.subtitle && <p style={{ color: 'var(--text2)', marginBottom: '14px' }}>{ebook.subtitle}</p>}
            <p style={{ color: 'var(--text3)', fontSize: '.82rem', marginBottom: '18px', display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              {ebook.author && <span><Icon name="user" size={13} inline /> {ebook.author}</span>}
              {ebook.pages > 0 && <span><Icon name="fileText" size={13} inline /> {ebook.pages} pages</span>}
              <span><Icon name="download" size={13} inline /> PDF</span>
              {ebook.language && <span>{ebook.language}</span>}
            </p>
            <ShareButton path={`/ebooks/${ebook.slug}/`} title={ebook.title} style={{ marginBottom: 18 }} />

            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '20px' }}>
              <div style={{ marginBottom: '14px' }}>
                {isCloud && !free ? (
                  <>
                    <PriceTag ebook={{ ...ebook, price: myPrice, compareAtPrice: ebook.price }} size="1.5rem" />
                    <p style={{ fontSize: '.78rem', color: 'var(--accent)', marginTop: '4px' }}>
                      <Icon name="cloud" size={13} inline /> Orbit member price
                    </p>
                  </>
                ) : (
                  <PriceTag ebook={ebook} size="1.5rem" />
                )}
              </div>

              <UpgradeNotice message={error} upgrade={quotaHit} />
              {verifying && <p style={{ color: 'var(--text2)', fontSize: '.86rem', marginBottom: '12px' }}>Verifying payment…</p>}

              {owned || (free && user) ? (
                <button type="button" className="btn-primary auth-submit" onClick={download} disabled={busy}>
                  <Icon name="download" size={15} inline /> {busy ? 'Preparing…' : owned ? 'Download PDF' : 'Download free PDF'}
                </button>
              ) : !user ? (
                <Link to="/login" state={{ from: location }} className="btn-primary auth-submit" style={{ display: 'flex' }}>
                  {free ? 'Log in to download free' : 'Log in to buy'}
                </Link>
              ) : (
                <>
                  <label htmlFor="eb-phone" style={{ display: 'block', fontSize: '.78rem', color: 'var(--text3)', marginBottom: '6px' }}>
                    Mobile number (for the payment receipt)
                  </label>
                  <input id="eb-phone" className="auth-input" inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} style={{ marginBottom: '12px' }} />
                  <button type="button" className="btn-primary auth-submit" onClick={buy} disabled={busy || verifying}>
                    <Icon name="shoppingBag" size={15} inline /> {busy ? 'Opening payment…' : `Buy now — ₹${myPrice}`}
                  </button>
                  <p style={{ fontSize: '.74rem', color: 'var(--text3)', marginTop: '10px' }}>Secure payment by Cashfree (UPI, cards, netbanking). After purchase, the PDF is always available in Dashboard → My Ebooks.</p>
                </>
              )}

              {!free && !isCloud && !owned && (
                <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginTop: '12px' }}>
                  <Icon name="sparkles" size={13} inline /> Orbit plan members pay ₹{cloudPriceOf(ebook)} —{' '}
                  <Link to="/dashboard/billing" style={{ color: 'var(--accent)' }}>see plan</Link>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="md-body" style={{ maxWidth: '760px', margin: '48px auto 0' }}>
          <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins} components={markdownComponents}>
            {ebook.bodyMd || ''}
          </ReactMarkdown>
        </div>

        {faqs.length > 0 && (
          <section style={{ maxWidth: '760px', margin: '48px auto 0' }}>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.2rem', marginBottom: '14px' }}>Frequently asked questions</h2>
            <FaqList items={faqs} />
          </section>
        )}

        {(ebook.tags || []).length > 0 && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', maxWidth: '760px', margin: '28px auto 0' }}>
            {ebook.tags.map((t) => (
              <span key={t} className="topic-pill">{t}</span>
            ))}
          </div>
        )}

        {related.length > 0 && (
          <section style={{ maxWidth: '1000px', margin: '56px auto 0' }}>
            <h2 style={{ fontFamily: 'var(--font-head)', fontSize: '1.2rem', marginBottom: '16px' }}>More ebooks</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '20px' }}>
              {related.map((r) => (
                <EbookCard key={r.id} ebook={r} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}

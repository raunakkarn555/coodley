import { showReceipt } from '../../components/billing/PaymentReceipt';
import FaqList from '../../components/ui/FaqList';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import SEO from '../../components/seo/SEO';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { openCashfreeCheckout } from '../../lib/cashfreeCheckout';
import Icon from '../../components/ui/Icon';
import Breadcrumbs from '../../components/ui/Breadcrumbs';
import SupportNote from '../../components/ui/SupportNote';
import { faqPageLd } from '../../lib/jsonLd';

import CloudPrice from '../../components/billing/CloudPrice';
import '../../styles/support.css';
import { CASHFREE_ENABLED, UPI_REQUEST_TEXT } from '../../config/support';
import { CONTACT_EMAIL } from '../../config/navigation';

const UPI_LINK = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('UPI ID for supporting Coodley')}&body=${encodeURIComponent(UPI_REQUEST_TEXT)}`;
const UPI_STEPS = [['Ask for the UPI ID', 'Send us the ready email.'], ['Get our reply', 'We share the UPI ID with you.'], ['Pay any amount', 'Use any UPI app you like.']];

const PRESETS = [20, 50, 100, 500];
const PRESET_NAMES = { 20: 'Chai', 50: 'Snack', 100: 'Lunch', 500: 'Big thanks' };
const STEPS = [['Pick an amount', 'Choose one or type your own.'], ['Pay on Cashfree', 'UPI, cards or netbanking.'], ['Get confirmation', 'We verify the order and say thank you.']];
const MODE = import.meta.env.VITE_CASHFREE_MODE || 'sandbox';

const ALL_FAQS = [
  { question: 'Will Coodley ever have ads?', answer: 'There are no ads now. As long as donations and the Orbit plan cover running costs, ads will not appear. If funds fall short as load grows, ads may be added as a last resort, with no popups, autoplay or mid-lesson ads, and this page and the Privacy and Cookie policies will be updated first.' },
  { question: 'Does Coodley have ads?', answer: 'No. There are no ads, and reading is completely free with a free account. Donating does not remove any ads because there are none to remove.' },
  { question: 'Do I get anything extra for donating?', answer: 'No. Donations are voluntary and do not buy any feature. All lessons and reading material are the same for everyone. Sync across devices comes from the separate Orbit plan, not from donating.' },
  { question: 'How is a donation different from the Orbit plan?', answer: 'A donation is one-time support. Coodley Orbit is a paid recharge (1 month or longer) that keeps your progress and tracker in the cloud so they sync across devices. On the Free plan, data stays in this browser.' },
  { question: 'Is payment safe?', answer: 'Payment happens on Cashfree checkout (UPI, cards, netbanking). Coodley never sees or stores your card or UPI details; we only confirm the order status.' },
  { question: 'Why is a mobile number required?', answer: 'Cashfree needs it to create an order. We send it only for the payment. See the Privacy Policy for details.' },
  { question: 'Money was deducted but the payment is not confirmed?', answer: 'Wait a few minutes; the page verifies the order itself. If it still does not show, write to us on the Contact page with your order ID.' },
  { question: 'Do you provide a tax receipt or 80G?', answer: 'We do not claim any tax benefit. If you need an invoice or receipt, ask on the Contact page.' },
];

const FAQS = CASHFREE_ENABLED
  ? ALL_FAQS
  : [
      ...ALL_FAQS.filter((f) => !/payment|mobile number|Money was deducted/i.test(f.question)),
      { question: 'How do I pay?', answer: `Online checkout is not available yet. Ask for the UPI ID by email at ${CONTACT_EMAIL}, then pay from any UPI app. Never share your UPI PIN or OTP with anyone.` },
    ];

const USES = [
  ['server', 'Hosting and database', 'The cost of the servers that run the site, tracker sync and login.'],
  ['pencil', 'Writing and verifying content', 'Writing each topic in simple Hinglish and rechecking facts. This takes the most time.'],
  ['wrench', 'Tools and maintenance', 'Domain, build tools, bug fixes and keeping older content current.'],
];

const FREE_WAYS = [
  ['users', 'Tell a friend', 'If a friend wants to start from zero, sharing the Coodley link is enough.'],
  ['alert', 'Report a mistake', 'If a fact or code looks wrong, tell us on the Contact page. Everyone benefits.'],
  ['checkCircle', 'Use the tracker', 'Study a little every day and tick it off. That helps the most.'],
];

export default function Donate() {
  const { user, loading: authLoading } = useAuth();
  const location = useLocation();
  const [params, setParams] = useSearchParams();
  const [amount, setAmount] = useState(50);
  const [custom, setCustom] = useState('');
  const [phone, setPhone] = useState('');
  const [paying, setPaying] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [thanks, setThanks] = useState(false);
  const [error, setError] = useState('');
  const verifiedRef = useRef(false);

  const finalAmount = custom ? Number(custom) : amount;

  // Back from Cashfree (?order_id=…): confirm with the server, then say thanks.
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
            setThanks(true);
            showReceipt(res);
            return;
          }
          await new Promise((r) => setTimeout(r, 2500));
        }
        setError('Payment is not confirmed yet. If money was deducted, write to us on the Contact page with your order ID.');
      } catch (err) {
        setError(err.message || 'Could not verify the payment.');
      } finally {
        setVerifying(false);
        const next = new URLSearchParams(params);
        next.delete('order_id');
        setParams(next, { replace: true });
      }
    })();
  }, [params, user, setParams]);

  const donate = async () => {
    setError('');
    if (!Number.isInteger(finalAmount) || finalAmount < 10 || finalAmount > 50000) {
      setError('Amount must be a whole number from ₹10 to ₹50,000.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Enter a valid 10-digit mobile number (Cashfree requires it).');
      return;
    }
    setPaying(true);
    try {
      const order = await api.post('/create-order', { type: 'donation', phone, amount: finalAmount });
      await openCashfreeCheckout(order.paymentSessionId, order.env || MODE);
    } catch (err) {
      setError(err.message || 'Payment could not be started.');
      setPaying(false);
    }
  };

  return (
    <>
      <SEO
        title="Support"
        description="Coodley is free and will stay free. Donations are voluntary and there are no ads. See where the money goes and how a donation differs from the Orbit plan."
        path="/support/"
        jsonLd={[faqPageLd(FAQS)]}
      />
      <div className="page-pad dn">
        <Breadcrumbs items={[{ label: 'Support', href: '/support/' }]} />

        <section className="dn-hero">
          <span className="dn-heart" aria-hidden="true"><Icon name="heartFill" size={34} /></span>
                    <h1>
            Coodley is free, and will stay free.
          </h1>
          <p className="dn-lead">
            There are no ads here and no paywall on lessons. Running the site and keeping content accurate still takes money and time. If Coodley helped you learn something, you can support it here. If not, that is completely fine.
          </p>
          <ul className="dn-chips">
            <li>No ads right now</li>
            <li>Voluntary donations</li>
            <li>Same content for everyone</li>
          </ul>
          <div className="dn-cta">
            <a href="#give" className="btn-primary">Support Coodley</a>
            <a href="#free-ways" className="btn-ghost">Help for free</a>
          </div>
        </section>

        <section className="dn-main dn-premium">
          <div className="dn-aside">
            <h2>Where the money goes</h2>
            <ul className="dn-uses">
              {USES.map(([ic, t, d]) => (
                <li key={t}>
                  <span className="dn-ico">
                    <Icon name={ic} size={18} />
                  </span>
                  <div>
                    <b>{t}</b>
                    <p>{d}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="dn-honest">We do not publish cost or income figures that we cannot confirm. The list above only shows categories of work.</p>
          </div>

          <div className="donate-box dn-box" id="give">
            {!CASHFREE_ENABLED ? (
              <div style={{ textAlign: 'center' }}>
                <h3 className="dn-box-h">Support Coodley with UPI</h3>
                <p style={{ color: 'var(--text2)', marginBottom: '18px' }}>Online payment is not set up yet. Email us and we will send you our UPI ID. Any amount helps.</p>
                <a href={UPI_LINK} className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Ask for UPI ID by email
                </a>
                <p style={{ color: 'var(--text2)', fontSize: '.84rem', marginTop: '12px', overflowWrap: 'anywhere' }}>Or write to <strong>{CONTACT_EMAIL}</strong></p>
                <p style={{ color: 'var(--text3)', fontSize: '.76rem', marginTop: '12px' }}>We will never ask for your UPI PIN or OTP. Donations are voluntary and do not buy any feature.</p>
              </div>
            ) : thanks ? (
              <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '2.2rem', marginBottom: '8px' }}><Icon name="heartFill" size={36} color="#a87cf5" /></p>
                <h3 style={{ fontFamily: 'var(--font-head)', marginBottom: '8px' }}>Thank you!</h3>
                <p style={{ color: 'var(--text2)', marginBottom: '18px' }}>We received your support. It keeps Coodley running.</p>
                <Link to="/learn/" className="btn-primary">
                  Back to learning →
                </Link>
              </div>
            ) : authLoading ? (
              <p style={{ textAlign: 'center', color: 'var(--text3)' }}>Loading…</p>
            ) : !user ? (
              <div style={{ textAlign: 'center' }}>
                <h3 className="dn-box-h">Log in to support</h3>
                <p style={{ color: 'var(--text2)', marginBottom: '18px' }}>A free account links the payment to you, so it can be confirmed smoothly.</p>
                <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <Link to="/login" state={{ from: location }} className="btn-primary">
                    Log in
                  </Link>
                  <Link to="/signup" state={{ from: location }} className="btn-ghost">
                    Create a free account
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <h3 className="dn-box-h">The price of a tea, or any amount</h3>
                <div className="amount-row">
                  {PRESETS.map((a) => (
                    <button
                      key={a}
                      type="button"
                      aria-pressed={!custom && amount === a}
                      className={`amount-btn${!custom && amount === a ? ' active' : ''}`}
                      onClick={() => {
                        setAmount(a);
                        setCustom('');
                      }}
                    >
                      <b>₹{a}</b>
                      <small>{PRESET_NAMES[a]}</small>
                    </button>
                  ))}
                </div>

                <label htmlFor="don-custom" style={{ display: 'block', fontSize: '.78rem', color: 'var(--text3)', marginBottom: '6px' }}>
                  Or enter an amount (₹10 – ₹50,000)
                </label>
                <input id="don-custom" className="auth-input" inputMode="numeric" placeholder="Custom amount" value={custom} onChange={(e) => setCustom(e.target.value.replace(/\D/g, '').slice(0, 5))} style={{ marginBottom: '14px' }} />

                <label htmlFor="don-phone" style={{ display: 'block', fontSize: '.78rem', color: 'var(--text3)', marginBottom: '6px' }}>
                  Mobile number (for Cashfree payment)
                </label>
                <input id="don-phone" className="auth-input" inputMode="numeric" maxLength={10} placeholder="10-digit mobile number" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} style={{ marginBottom: '14px' }} />

                {error && (
                  <div className="auth-error" style={{ marginBottom: '12px' }}>
                    {error}
                  </div>
                )}
                {verifying && <p style={{ color: 'var(--text2)', fontSize: '.86rem', marginBottom: '12px' }}>Verifying payment…</p>}

                <button type="button" className="btn-primary" onClick={donate} disabled={paying || verifying} style={{ width: '100%', justifyContent: 'center' }}>
                  {paying ? 'Opening payment…' : `Support with ₹${finalAmount || 0}`}
                </button>
                <p style={{ color: 'var(--text3)', fontSize: '.76rem', marginTop: '12px', textAlign: 'center' }}>Secure payment by Cashfree · UPI, cards, netbanking. Donations are voluntary and do not buy any feature.</p>
              </>
            )}
          </div>
        </section>

        <ol className="dn-steps" aria-label="How it works">
          {(CASHFREE_ENABLED ? STEPS : UPI_STEPS).map(([t, d]) => <li key={t}><b>{t}</b><span>{d}</span></li>)}
        </ol>

        <SupportNote variant="full" />

        <section className="dn-sec" aria-labelledby="dn-compare">
          <h2 id="dn-compare">Donation or Orbit plan: which do you need?</h2>
          <p className="dn-sub">They are different things. A donation is support; the Orbit plan is a feature.</p>
          <div className="dn-cmp">
            <article className="plan-card">
              <h3><Icon name="save" size={18} inline /> Free</h3>
              <ul>
                <li>All lessons and reading material</li>
                <li>Progress and Tracker in this browser</li>
                <li>Dashboard progress report</li>
              </ul>
              <p className="plan-price">₹0</p>
            </article>
            <article className="plan-card">
              <h3><Icon name="heart" size={18} inline /> Donation</h3>
              <ul>
                <li>One-time voluntary support</li>
                <li>Does not buy any feature</li>
                <li>Content stays the same for everyone</li>
              </ul>
              <p className="plan-price">From ₹10 <small>any amount</small></p>
            </article>
            <article className="plan-card featured">
              <h3><Icon name="cloud" size={18} inline /> Orbit sync</h3>
              <ul>
                <li>Progress and Tracker in the cloud</li>
                <li>Sync across all devices</li>
                <li>Restore on a new device</li>
                <li>Course completion certificates</li>
              </ul>
              <CloudPrice />
              <Link to="/dashboard/billing" className="btn-ghost" style={{ marginTop: '12px', display: 'inline-flex' }}>
                Plan &amp; Billing →
              </Link>
            </article>
          </div>
        </section>

        <section className="dn-sec" id="free-ways" aria-labelledby="dn-free">
          <h2 id="dn-free">Not donating? These help a lot too</h2>
          <div className="dn-free">
            {FREE_WAYS.map(([ic, t, d]) => (
              <article key={t} className="dn-freecard">
                <Icon name={ic} size={20} />
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="dn-sec" aria-labelledby="dn-faq">
          <h2 id="dn-faq">Common questions</h2>
          <div className="ar-faq">
            <FaqList items={FAQS} />
          </div>
        </section>
      </div>
    </>
  );
}

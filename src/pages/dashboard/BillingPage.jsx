import { showReceipt } from '../../components/billing/PaymentReceipt';
import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';
import { openCashfreeCheckout } from '../../lib/cashfreeCheckout';
import { useToast } from '../../components/ui/Toast';
import Icon from '../../components/ui/Icon';
import { PlanCompare, UsageMeters } from '../../components/billing/PlanPanels';
import SupportNote from '../../components/ui/SupportNote';

import CloudPrice, { PRICE, inr } from '../../components/billing/CloudPrice';
import PlanPicker from '../../components/billing/PlanPicker';
import LaunchNotice from '../../components/billing/LaunchNotice';
import { ORBIT_LIVE } from '../../config/plans';
const MODE = import.meta.env.VITE_CASHFREE_MODE || 'sandbox';

const card = { background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '22px' };

function fmt(ms) {
  return new Date(ms).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function BillingPage() {
  const { user, isCloud, subscription } = useAuth();
  const { showToast } = useToast();
  const [params, setParams] = useSearchParams();
  const [phone, setPhone] = useState('');
  const [months, setMonths] = useState(1);
  const [paying, setPaying] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [error, setError] = useState('');
  const verifiedRef = useRef(false);

  // Back from Cashfree (?order_id=...): ask the server to verify with Cashfree, then activate.
  useEffect(() => {
    const orderId = params.get('order_id');
    if (!orderId || !user || verifiedRef.current) return;
    verifiedRef.current = true;
    setVerifying(true);

    (async () => {
      try {
        // The webhook may land a moment after the redirect — retry a few times.
        for (let i = 0; i < 5; i += 1) {
          const res = await api.post('/verify-payment', { orderId });
          if (res.active) {
            showToast('Payment successful. Coodley Orbit is active!');
            showReceipt(res);
            return;
          }
          if (res.status && !['ACTIVE', 'PENDING'].includes(res.status)) break;
          await new Promise((r) => setTimeout(r, 2500));
        }
        setError('Payment is not confirmed yet. If money was deducted, the plan will activate automatically in a few minutes; otherwise write to us from the contact page.');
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

  const pay = async () => {
    setError('');
    if (!months) {
      setError('Choose how many months you want.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError('Enter a valid 10-digit mobile number (Cashfree needs it for the payment).');
      return;
    }
    setPaying(true);
    try {
      const order = await api.post('/create-order', { phone, months });
      await openCashfreeCheckout(order.paymentSessionId, order.env || MODE);
    } catch (err) {
      setError(err.message || 'Could not start the payment.');
      setPaying(false);
    }
  };

  return (
    <div>
      <div className="admin-topbar">
        <h1 className="admin-h1">Plan &amp; Billing</h1>
      </div>

      <div style={{ ...card, marginBottom: '20px', borderColor: isCloud ? 'var(--border-glow)' : 'var(--border)' }}>
        <p style={{ fontSize: '.78rem', color: 'var(--text3)', marginBottom: '6px' }}>Current plan</p>
        {isCloud ? (
          <>
            <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.3rem', marginBottom: '6px' }}><Icon name="cloud" size={20} inline /> Orbit plan — active</p>
            <p style={{ color: 'var(--text2)', fontSize: '.88rem' }}>
              {subscription.permanent ? 'Lifetime access, free of charge. No recharge needed.'
                : subscription.source === 'grant' ? `Free access given by an admin, valid till ${fmt(subscription.expiresAtMs)}.`
                  : `Valid till ${fmt(subscription.expiresAtMs)}. Recharge before it ends to keep cloud sync on (time stacks on top).`}
            </p>
          </>
        ) : (
          <>
            <p style={{ fontFamily: 'var(--font-head)', fontSize: '1.3rem', marginBottom: '6px' }}><Icon name="save" size={20} inline /> Free plan</p>
            <p style={{ color: 'var(--text2)', fontSize: '.88rem' }}>
              {subscription?.expiresAtMs ? `Your Orbit plan ended on ${fmt(subscription.expiresAtMs)}. Your data is safe — recharge to turn cloud sync back on.` : 'Progress & tracker are saved in this browser (localStorage) — free forever.'}
            </p>
          </>
        )}
      </div>

      {!ORBIT_LIVE && <LaunchNotice />}
      <UsageMeters />
      <CloudPrice />
      <PlanCompare price={PRICE} />
      <p style={{ fontSize: '.86rem', color: 'var(--text2)', lineHeight: 1.7, margin: '0 0 16px' }}>
        Why the Orbit plan is paid: cloud sync adds server load. When the free trial ends your account returns to normal mode on its own; no money is charged automatically.{' '}
        <Link to="/cloud-sync/" style={{ color: 'var(--accent)' }}>All about Orbit sync</Link>
      </p>
      <SupportNote variant="short" />

      {ORBIT_LIVE && !subscription?.permanent && (
      <div style={card}>
        <p style={{ fontFamily: 'var(--font-head)', marginBottom: '6px' }}>{isCloud ? 'Recharge Coodley Orbit' : 'Get Coodley Orbit'}</p>
        <p style={{ color: 'var(--text2)', fontSize: '.84rem', marginBottom: '14px' }}>
          Secure payment by Cashfree (UPI, cards, netbanking, wallets). One-time payment, no auto-debit. Time adds on top of any days you still have.
        </p>
        <PlanPicker months={months} onChange={setMonths} />

        <label htmlFor="bill-phone" style={{ display: 'block', fontSize: '.78rem', color: 'var(--text3)', marginBottom: '6px' }}>
          Mobile number (for the payment receipt)
        </label>
        <input
          id="bill-phone"
          className="auth-input"
          inputMode="numeric"
          maxLength={10}
          placeholder="10-digit mobile number"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
          style={{ maxWidth: '260px', marginBottom: '14px' }}
        />

        {error && <div className="auth-error" style={{ marginBottom: '12px' }}>{error}</div>}
        {verifying && <p style={{ color: 'var(--text2)', fontSize: '.86rem', marginBottom: '12px' }}>Verifying payment…</p>}

        <button type="button" className="btn-primary" onClick={pay} disabled={paying || verifying || !months}>
          {paying ? 'Opening payment…' : months ? `Pay ${inr(PRICE * months)} — ${isCloud ? 'Recharge' : 'Start'} ${months} month${months > 1 ? 's' : ''}` : 'Choose months'}
        </button>
      </div>
      )}
    </div>
  );
}

export const Component = BillingPage;
export default BillingPage;

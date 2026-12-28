import { REGULAR_MONTH_PRICE, planDays } from '../../config/plans';

export const PRICE = Number(import.meta.env.VITE_CLOUD_PLAN_PRICE_INR || 39);
// Struck-through monthly price. Set VITE_CLOUD_PLAN_REGULAR_PRICE_INR=0 to hide it.
export const REGULAR = Number(import.meta.env.VITE_CLOUD_PLAN_REGULAR_PRICE_INR ?? REGULAR_MONTH_PRICE);

export const inr = (n) => `₹${n.toLocaleString('en-IN')}`;

/** Plan price block for `months` months: struck-through price, offer price and saving. */
export default function CloudPrice({ months = 1 }) {
  const total = PRICE * months;
  const regular = REGULAR * months;
  const off = regular > total;
  const days = planDays(months);
  return (
    <div className="cp">
      {off && <span className="cp-badge">{Math.round((1 - total / regular) * 100)}% off</span>}
      <p className="cp-row">
        {off && <><span className="sr-only">Regular price </span><s>{inr(regular)}</s><span className="sr-only">, offer price </span></>}
        <b>{inr(total)}</b>
        <span>/ {days} days</span>
      </p>
      <p className="cp-note">
        {off ? `You save ${inr(regular - total)}. ` : ''}One-time payment. No automatic charge.
      </p>
    </div>
  );
}

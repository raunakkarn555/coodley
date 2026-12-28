import { useState } from 'react';
import { MAX_PLAN_MONTHS, PLAN_MONTH_OPTIONS } from '../../config/plans';
import CloudPrice, { PRICE, inr } from './CloudPrice';
import '../../styles/plan-picker.css';

/** Choose how long to buy. `months` is 0 while the custom box is empty or invalid. */
export default function PlanPicker({ months, onChange }) {
  const [custom, setCustom] = useState(false);
  const [text, setText] = useState('3');
  const pick = (m) => { setCustom(false); onChange(m); };
  const type = (value) => {
    const clean = value.replace(/\D/g, '').slice(0, 2);
    setText(clean);
    const n = Number(clean);
    onChange(n >= 1 && n <= MAX_PLAN_MONTHS ? n : 0);
  };

  return (
    <fieldset className="pp">
      <legend>How long?</legend>
      <div className="pp-grid">
        {PLAN_MONTH_OPTIONS.map((o) => (
          <label key={o.months} className="pp-opt">
            <input type="radio" name="pp-months" checked={!custom && months === o.months} onChange={() => pick(o.months)} />
            <b>{o.label}</b>
            <span>{inr(PRICE * o.months)}</span>
          </label>
        ))}
        <label className="pp-opt">
          <input type="radio" name="pp-months" checked={custom} onChange={() => { setCustom(true); type(text); }} />
          <b>Custom</b>
          <span>Your months</span>
        </label>
      </div>
      {custom && (
        <label className="pp-custom">
          Number of months (1 to {MAX_PLAN_MONTHS})
          <input className="auth-input" inputMode="numeric" value={text} onChange={(e) => type(e.target.value)} />
        </label>
      )}
      {months > 0
        ? <CloudPrice months={months} />
        : <p className="pp-err" role="alert">Enter a whole number from 1 to {MAX_PLAN_MONTHS}.</p>}
    </fieldset>
  );
}

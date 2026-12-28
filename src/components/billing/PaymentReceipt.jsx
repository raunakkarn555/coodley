import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../../styles/receipt.css';

function Receipt({ data, onClose }) {
  const [torn, setTorn] = useState(false);
  const item = data.donation ? 'Donation' : data.ebook ? 'Ebook purchase' : `Coodley Orbit${data.months ? ` (${data.months} month${data.months > 1 ? 's' : ''})` : ''}`;
  const total = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(data.amount || 0);
  return (
    <div className="rcpt" role="dialog" aria-modal="true" aria-label="Payment receipt" onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <div className="rcpt-box">
        <div className="rcpt-printer">
          <div className="rcpt-screen"><span>Total paid<b>{total}</b></span><span role="status">Paid</span></div>
          <div className="rcpt-actions">
            <button type="button" autoFocus onClick={() => (torn ? window.print() : setTorn(true))}>{torn ? 'Print or save PDF' : 'Tear off'}</button>
            <button type="button" onClick={onClose}>Close</button>
          </div>
          <i className="rcpt-slot" />
        </div>
        <div className="rcpt-clip">
          <div className={`rcpt-paper${torn ? ' torn' : ''}`}>
            <h2>Coodley</h2>
            <p className="c">Payment receipt</p>
            <hr />
            <p>Order: {data.orderId}</p>
            <p>{new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</p>
            <hr />
            <p className="row"><span>{item}</span><span>{total}</span></p>
            {data.expiresAt && <p className="row"><span>Valid till</span><span>{new Date(data.expiresAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</span></p>}
            <hr />
            <p className="row total"><span>Total</span><span>{total}</span></p>
            <div className="rcpt-bars" />
            <p className="c">Thank you. Happy learning!</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Opens the printed-bill popup after a verified payment. */
export function showReceipt(data) {
  const host = document.body.appendChild(document.createElement('div'));
  const root = createRoot(host);
  root.render(<Receipt data={data} onClose={() => { root.unmount(); host.remove(); }} />);
}

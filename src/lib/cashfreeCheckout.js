// Coodley — Cashfree Checkout (browser). Loads Cashfree's official JS SDK on demand
// (allowed in the CSP: https://sdk.cashfree.com) and opens the hosted checkout.
const SDK_URL = 'https://sdk.cashfree.com/js/v3/cashfree.js';
let sdkPromise = null;

function loadSdk() {
  if (typeof window === 'undefined') return Promise.reject(new Error('Browser only.'));
  if (window.Cashfree) return Promise.resolve(window.Cashfree);
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = SDK_URL;
      el.async = true;
      el.onload = () => (window.Cashfree ? resolve(window.Cashfree) : reject(new Error('Cashfree SDK failed to initialise.')));
      el.onerror = () => {
        sdkPromise = null;
        reject(new Error('Could not load the payment window. Check your connection / ad-blocker and try again.'));
      };
      document.head.appendChild(el);
    });
  }
  return sdkPromise;
}

/** Redirects the browser to Cashfree's hosted checkout for the given payment session. */
export async function openCashfreeCheckout(paymentSessionId, mode = 'sandbox') {
  const Cashfree = await loadSdk();
  const cashfree = Cashfree({ mode: mode === 'production' ? 'production' : 'sandbox' });
  return cashfree.checkout({ paymentSessionId, redirectTarget: '_self' });
}

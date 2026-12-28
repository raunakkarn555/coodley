// Support page settings.
// Online payment (Cashfree) is not set up yet, so the Support page asks people to request the
// UPI ID by email (CONTACT_EMAIL in config/navigation.js). When Cashfree is ready, set VITE_CASHFREE_ENABLED=true in Netlify.
export const CASHFREE_ENABLED = import.meta.env.VITE_CASHFREE_ENABLED === 'true';

export const UPI_REQUEST_TEXT = 'Hi, I would like to support Coodley. Please share your UPI ID.';

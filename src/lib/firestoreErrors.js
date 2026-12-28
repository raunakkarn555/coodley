/** True for Firestore's "resource-exhausted" error (daily quota hit). */
export function isQuotaExceeded(err) {
  return err?.code === 'resource-exhausted' || /resource-exhausted/i.test(err?.message || '');
}

/** A short, friendly Hinglish message for any Firestore error — quota gets its own copy. */
export function friendlyFirestoreError(err) {
  if (isQuotaExceeded(err)) {
    return "Today’s free Firestore quota is used up. Try again later (or tomorrow) — your data is safe, it just cannot be saved or loaded right now.";
  }
  const code = err?.code ? String(err.code).replace('firestore/', '') : '';
  if (code === 'permission-denied') return 'Permission denied (permission-denied). Log out and log in again — if it still happens, deploy the Firestore rules.';
  if (code === 'failed-precondition') return 'A Firestore index is missing (failed-precondition).';
  if (code === 'unavailable') return 'Network / Firestore is not available right now. Check your internet and try again.';
  if (import.meta.env?.DEV && err) console.error('[firestore]', err);
  return `Something went wrong${code ? ` (${code})` : ''}. Please try again later.`;
}

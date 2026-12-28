// Maps Firebase Auth error codes to friendly Hinglish messages.
const MESSAGES = {
  'auth/invalid-email': 'The email address is not in a valid format.',
  'auth/user-disabled': 'This account has been disabled. Contact support.',
  'auth/user-not-found': 'No account was found with this email.',
  'auth/wrong-password': 'Incorrect password. Please try again.',
  'auth/invalid-credential': 'Incorrect email or password.',
  'auth/email-already-in-use': 'An account with this email already exists. Try logging in.',
  'auth/weak-password': 'The password must be at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Please try again later.',
  'auth/popup-closed-by-user': 'The Google popup was closed. Please try again.',
  'auth/network-request-failed': 'Check your internet connection and try again.',
  'auth/requires-recent-login': 'For security, please log in again and retry.',
};

export function authErrorMessage(err) {
  const code = err?.code || '';
  return MESSAGES[code] || 'Something went wrong. Please try again.';
}

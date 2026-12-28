import { isRouteErrorResponse, useRouteError } from 'react-router-dom';

/**
 * Friendly replacement for react-router's default "Unexpected Application
 * Error!" screen. Used as the root route's ErrorBoundary (see App.jsx), so any
 * loader/render error shows a clean page with a way back instead of a stack
 * trace. Uses plain <a> tags (full reload) on purpose — after an error the
 * router state may be broken, so a hard navigation is the safest way out.
 */
export default function RouteError() {
  const error = useRouteError();
  const isResponse = isRouteErrorResponse(error);
  const status = isResponse ? error.status : null;
  const title = status === 404 ? 'Page not found' : 'Something went wrong';
  const message =
    status === 404
      ? "This page does not exist or is not published yet."
      : 'Something went wrong while loading the page. Try again, or go back to the home page.';

  if (import.meta.env.DEV && error) console.error('[RouteError]', error);

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '32px clamp(16px,5%,48px)',
        background: 'var(--bg)',
        color: 'var(--text)',
        fontFamily: 'var(--font-body)',
      }}
    >
      <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent)', fontSize: '.8rem', letterSpacing: '2px', marginBottom: '12px' }}>
        {status ? `ERROR ${status}` : 'ERROR'}
      </p>
      <h1 style={{ fontFamily: 'var(--font-head)', fontSize: 'clamp(1.6rem,5vw,2.4rem)', marginBottom: '12px' }}>{title}</h1>
      <p style={{ color: 'var(--text2)', maxWidth: '460px', lineHeight: 1.7, marginBottom: '28px' }}>{message}</p>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <a href="/" className="btn-primary">
          Home
        </a>
        <a href="/learn/" className="btn-ghost">
          Learn
        </a>
        <button type="button" className="btn-ghost" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    </main>
  );
}

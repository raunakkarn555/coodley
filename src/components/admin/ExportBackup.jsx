import { useState } from 'react';
import { exportApi } from '../../lib/admin/misc';

const COLLECTIONS = ['nodes', 'lessonBodies', 'posts', 'imageLinks', 'siteSettings', 'redirects', 'slugs', 'users'];

export default function ExportBackup() {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState({});
  const [error, setError] = useState('');

  const run = async () => {
    setRunning(true);
    setError('');
    const backup = {};
    try {
      for (const collectionName of COLLECTIONS) {
        backup[collectionName] = [];
        let cursor;
        do {
          const res = await exportApi.page(collectionName, cursor);
          backup[collectionName].push(...res.items);
          cursor = res.nextCursor;
          setProgress((p) => ({ ...p, [collectionName]: backup[collectionName].length }));
        } while (cursor);
      }

      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `coodley-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err.message || 'Export fail ho gaya.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div style={{ maxWidth: '640px', marginTop: '36px' }}>
      <h3 style={{ fontFamily: 'var(--font-head)', marginBottom: '8px' }}>Export backup (JSON)</h3>
      <p style={{ fontSize: '.82rem', color: 'var(--text2)', marginBottom: '10px' }}>
        Reads every document in {COLLECTIONS.join(', ')} (paginated, 200 at a time) and downloads it as one JSON
        file. <strong>This costs real Firestore reads</strong> — one per document — so don&apos;t run it casually on a
        large database.
      </p>
      {error && <div className="auth-error">{error}</div>}
      {running && (
        <div style={{ marginBottom: '10px', fontSize: '.8rem', color: 'var(--text2)' }}>
          {Object.entries(progress).map(([c, n]) => (
            <div key={c}>
              {c}: {n} docs read…
            </div>
          ))}
        </div>
      )}
      <button type="button" className="btn-ghost" onClick={run} disabled={running}>
        {running ? 'Exporting…' : 'Export backup (JSON)'}
      </button>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { friendlyFirestoreError } from '../../lib/firestoreErrors';
import Icon from '../ui/Icon';

const AUTOSAVE_DELAY = 1500;

export default function NotesPanel({ nodeId, nodeTitle, nodeFullPath }) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [body, setBody] = useState('');
  const [status, setStatus] = useState('idle');
  const timer = useRef(null);
  const docId = user ? `${user.uid}_${nodeId}` : null;

  useEffect(() => {
    if (!open || !user || !db) return;
    getDoc(doc(db, 'notes', docId)).then((snap) => setBody(snap.data()?.body || ''));
  }, [open, user, docId]);

  if (!user) return null; // notes are a signed-in-only feature

  const onChange = (e) => {
    const value = e.target.value;
    setBody(value);
    setStatus('dirty');
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      setStatus('saving');
      try {
        const now = new Date().toISOString();
        await setDoc(
          doc(db, 'notes', docId),
          { uid: user.uid, nodeId, nodeTitle, nodeFullPath, body: value, updatedAt: now, createdAt: now },
          { merge: true },
        );
        setStatus('saved');
      } catch (err) {
        setStatus(friendlyFirestoreError(err));
      }
    }, AUTOSAVE_DELAY);
  };

  return (
    <div style={{ marginTop: '16px' }}>
      <button type="button" className="btn-ghost" onClick={() => setOpen((o) => !o)}>
        <Icon name="fileText" size={14} inline /> Notes <Icon name={open ? 'chevronDown' : 'chevronRight'} size={14} inline />
      </button>
      {open && (
        <div style={{ marginTop: '10px' }}>
          <textarea
            className="admin-textarea admin-input"
            rows={5}
            value={body}
            onChange={onChange}
            placeholder="Write your notes here. Only you can see them."
          />
          <p style={{ fontSize: '.74rem', color: 'var(--text3)', marginTop: '4px' }}>
            {status === 'dirty' ? 'Unsaved…' : status === 'saving' ? 'Saving…' : status === 'saved' ? <><Icon name="check" size={12} inline /> Saved</> : ''}
          </p>
        </div>
      )}
    </div>
  );
}

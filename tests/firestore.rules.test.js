// Firestore security rules tests.
//
// These run against the LOCAL Firestore emulator, not production — no
// real Firebase project or network access is touched. Run with:
//
//   npm run test:rules
//
// which wraps this in `firebase emulators:exec` so the emulator starts,
// the tests run, and it shuts down automatically. Requires the Firebase
// CLI locally (`npm i -g firebase-tools`) — not available in this build
// sandbox, so these are provided as ready-to-run source, not executed
// here. See README "Testing" section.
import { afterAll, beforeAll, beforeEach, describe, test } from 'vitest';
import fs from 'node:fs';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from '@firebase/rules-unit-testing';
import { Timestamp, doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';

let testEnv;

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: 'coodley-rules-test',
    firestore: {
      rules: fs.readFileSync('firestore.rules', 'utf8'),
      host: '127.0.0.1',
      port: 8080,
    },
  });
});

afterAll(async () => {
  await testEnv?.cleanup();
});

beforeEach(async () => {
  await testEnv.clearFirestore();
});

// ── helpers ──────────────────────────────────────────────
const anon = () => testEnv.unauthenticatedContext().firestore();
const asUser = (uid) => testEnv.authenticatedContext(uid, { role: 'user' }).firestore();
const asEditor = (uid) => testEnv.authenticatedContext(uid, { role: 'editor' }).firestore();
const asAdmin = (uid) => testEnv.authenticatedContext(uid, { role: 'admin' }).firestore();
const asOwner = (uid) => testEnv.authenticatedContext(uid, { role: 'owner' }).firestore();

async function seed(fn) {
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    await fn(ctx.firestore());
  });
}

// ── nodes (content) ─────────────────────────────────────
describe('nodes/{nodeId}', () => {
  beforeEach(async () => {
    await seed(async (db) => {
      await setDoc(doc(db, 'nodes/published-1'), { status: 'published', title: 'Published' });
      await setDoc(doc(db, 'nodes/draft-1'), { status: 'draft', title: 'Draft' });
    });
  });

  test('anon CAN read a published node', async () => {
    await assertSucceeds(getDoc(doc(anon(), 'nodes/published-1')));
  });

  test('anon CANNOT read a draft node', async () => {
    await assertFails(getDoc(doc(anon(), 'nodes/draft-1')));
  });

  test('signed-in user CANNOT read a draft node', async () => {
    await assertFails(getDoc(doc(asUser('u1'), 'nodes/draft-1')));
  });

  test('editor CAN read a draft node', async () => {
    await assertSucceeds(getDoc(doc(asEditor('e1'), 'nodes/draft-1')));
  });

  test('editor CANNOT write a node directly from the client (server-only)', async () => {
    await assertFails(setDoc(doc(asEditor('e1'), 'nodes/new-node'), { status: 'draft', title: 'x' }));
  });

  test('admin CANNOT write a node directly from the client either (server-only)', async () => {
    await assertFails(updateDoc(doc(asAdmin('a1'), 'nodes/published-1'), { title: 'hacked' }));
  });
});

// ── meta/tree — staff only ──────────────────────────────
describe('meta/tree', () => {
  beforeEach(async () => {
    await seed(async (db) => {
      await setDoc(doc(db, 'meta/tree'), { nodes: [] });
    });
  });

  test('anon CANNOT read meta/tree', async () => {
    await assertFails(getDoc(doc(anon(), 'meta/tree')));
  });

  test('regular user CANNOT read meta/tree', async () => {
    await assertFails(getDoc(doc(asUser('u1'), 'meta/tree')));
  });

  test('editor CAN read meta/tree', async () => {
    await assertSucceeds(getDoc(doc(asEditor('e1'), 'meta/tree')));
  });
});

// ── imageLinks — staff only ──────────────────────────────
describe('imageLinks/{id}', () => {
  beforeEach(async () => {
    await seed(async (db) => {
      await setDoc(doc(db, 'imageLinks/link-1'), { url: 'https://images.pexels.com/x.jpg' });
    });
  });

  test('regular user CANNOT read imageLinks', async () => {
    await assertFails(getDoc(doc(asUser('u1'), 'imageLinks/link-1')));
  });

  test('admin CAN read imageLinks', async () => {
    await assertSucceeds(getDoc(doc(asAdmin('a1'), 'imageLinks/link-1')));
  });
});

// ── siteSettings — publicly readable, never client-writable ──
describe('siteSettings/{key}', () => {
  beforeEach(async () => {
    await seed(async (db) => {
      await setDoc(doc(db, 'siteSettings/general'), { siteName: 'Coodley' });
    });
  });

  test('anon CAN read siteSettings', async () => {
    await assertSucceeds(getDoc(doc(anon(), 'siteSettings/general')));
  });

  test('owner still CANNOT write siteSettings from the client (server-only)', async () => {
    await assertFails(updateDoc(doc(asOwner('o1'), 'siteSettings/general'), { siteName: 'Hacked' }));
  });
});

// ── users/{uid} — self read/update, role/disabled locked ──
describe('users/{uid}', () => {
  beforeEach(async () => {
    await seed(async (db) => {
      await setDoc(doc(db, 'users/u1'), { role: 'user', displayName: 'Original Name' });
    });
  });

  test('user CAN read their own doc', async () => {
    await assertSucceeds(getDoc(doc(asUser('u1'), 'users/u1')));
  });

  test('user CANNOT read another user\'s doc', async () => {
    await assertFails(getDoc(doc(asUser('u1'), 'users/u2')));
  });

  test('staff CAN read any user\'s doc', async () => {
    await seed(async (db) => setDoc(doc(db, 'users/u2'), { role: 'user' }));
    await assertSucceeds(getDoc(doc(asAdmin('a1'), 'users/u2')));
  });

  test('user CAN update their own displayName', async () => {
    await assertSucceeds(updateDoc(doc(asUser('u1'), 'users/u1'), { displayName: 'New Name' }));
  });

  test('ROLE ESCALATION: user CANNOT set their own role field', async () => {
    await assertFails(updateDoc(doc(asUser('u1'), 'users/u1'), { role: 'owner' }));
  });

  test('user CANNOT set their own disabled field to false (self-reactivate)', async () => {
    await assertFails(updateDoc(doc(asUser('u1'), 'users/u1'), { disabled: false }));
  });

  test('CROSS-USER: user CANNOT update another user\'s doc', async () => {
    await seed(async (db) => setDoc(doc(db, 'users/u2'), { role: 'user' }));
    await assertFails(updateDoc(doc(asUser('u1'), 'users/u2'), { displayName: 'Hijacked' }));
  });
});

// ── progress/{uid_nodeId} — strict ownership + field allow-list ──
describe('progress/{docId}', () => {
  // Cloud progress needs an active Orbit plan (users/{uid}.subscription, server-written).
  beforeEach(async () => {
    const future = Timestamp.fromMillis(Date.now() + 10 * 24 * 60 * 60 * 1000);
    await seed(async (db) => {
      await setDoc(doc(db, 'users/u1'), { uid: 'u1', subscription: { status: 'active', plan: 'cloud', expiresAt: future } });
    });
  });

  test('FREE user (no active Orbit plan) CANNOT write cloud progress', async () => {
    await assertFails(
      setDoc(doc(asUser('u9'), 'progress/u9_lesson-1'), {
        uid: 'u9',
        nodeId: 'lesson-1',
        completed: true,
        completedAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      }),
    );
  });

  test('user CANNOT grant themselves a subscription', async () => {
    await seed(async (db) => {
      await setDoc(doc(db, 'users/u8'), { uid: 'u8', role: 'user' });
    });
    await assertFails(updateDoc(doc(asUser('u8'), 'users/u8'), { subscription: { status: 'active' } }));
  });

  test('user CAN create their own progress doc with the correct id pattern', async () => {
    await assertSucceeds(
      setDoc(doc(asUser('u1'), 'progress/u1_lesson-1'), {
        uid: 'u1',
        nodeId: 'lesson-1',
        completed: true,
        completedAt: '2026-01-01T00:00:00.000Z',
        updatedAt: '2026-01-01T00:00:00.000Z',
      }),
    );
  });

  test('CROSS-USER: user CANNOT create a progress doc claiming another uid', async () => {
    await assertFails(
      setDoc(doc(asUser('u1'), 'progress/u2_lesson-1'), {
        uid: 'u2',
        nodeId: 'lesson-1',
        completed: true,
      }),
    );
  });

  test('user CANNOT create a progress doc with an extra/unexpected field', async () => {
    await assertFails(
      setDoc(doc(asUser('u1'), 'progress/u1_lesson-2'), {
        uid: 'u1',
        nodeId: 'lesson-2',
        completed: true,
        notAllowedField: 'sneaky',
      }),
    );
  });

  test('user CANNOT read another user\'s progress doc', async () => {
    await seed(async (db) =>
      setDoc(doc(db, 'progress/u2_lesson-1'), { uid: 'u2', nodeId: 'lesson-1', completed: true }),
    );
    await assertFails(getDoc(doc(asUser('u1'), 'progress/u2_lesson-1')));
  });
});

// ── auditLog / rateLimits — always denied to clients, even owner ──
describe('server-only collections', () => {
  test('owner CANNOT read auditLog from the client', async () => {
    await seed(async (db) => setDoc(doc(db, 'auditLog/entry-1'), { type: 'test' }));
    await assertFails(getDoc(doc(asOwner('o1'), 'auditLog/entry-1')));
  });

  test('anon CANNOT read or write rateLimits', async () => {
    await assertFails(setDoc(doc(anon(), 'rateLimits/some-key'), { count: 1 }));
  });
});

// ── unknown collections — deny by default ──────────────────
describe('default deny', () => {
  test('an undeclared collection is denied to everyone', async () => {
    await assertFails(getDoc(doc(asOwner('o1'), 'somethingNotDeclared/doc1')));
  });
});

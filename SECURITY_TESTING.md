# Phase 2 — Security Testing Checklist

Run through this after `firebase deploy --only firestore:rules` and before
moving on to Phase 3. Nothing here should be skipped — this is the layer
that keeps a normal user out of `/admin` and out of other users' data.

## 1. Automated: Firestore rules tests

```bash
npm i -g firebase-tools   # once
firebase login
npm run test:rules
```

`tests/firestore.rules.test.js` has 20 cases covering: anonymous reads,
signed-in `user` vs `editor` vs `admin` vs `owner` reads, role escalation
attempts (a user trying to set their own `role` or `disabled` field),
cross-user reads/writes (progress docs, user docs), and confirming
`auditLog` / `rateLimits` / `nodes` writes are rejected from the client
even for an `owner` (all writes are server-only, via `firebase-admin` in
Netlify Functions, which bypasses these rules by design).

**All cases must pass** before deploying rules to production.

## 2. Manual: role gates

- [ ] Sign up a brand-new account → hitting `/admin` redirects to `/dashboard` (not a blank page, not a crash)
- [ ] Hitting `/dashboard` while logged out redirects to `/login`, and logging in sends you back to the page you wanted (`location.state.from`)
- [ ] `npm run make-owner -- you@example.com` → log out, log back in → `/admin` is now reachable
- [ ] From that owner account, call `admin-users` to set another test account's role to `editor` → that account can reach `/admin` after refreshing their token, but a plain `user` still can't

## 3. Manual: Netlify Functions

- [ ] `curl https://<site>/.netlify/functions/admin-ping` with **no** `Authorization` header → `401`
- [ ] Same call with a valid **user**-role token → `403`
- [ ] Same call with a valid **admin**-role token → `200`
- [ ] `admin-users` called by a non-owner (even `admin`) → `403`
- [ ] `admin-users` called by the owner trying to demote **themselves** → `403` with the self-demote message
- [ ] `admin-users` called by the owner trying to demote the **last remaining owner** (if it's not them) → `403` with the last-owner message
- [ ] Right after a role change, the OLD token (grab it before the change) still fails on the next protected call — confirms `revokeRefreshTokens` is working, not just the client-side claim cache

## 4. Manual: rate limiting

- [ ] Hit any rate-limited function (once Phase 5's `contact-form` exists) more than the limit within the window → `429` with a `Retry-After` header
- [ ] Confirm the `rateLimits` collection is NOT readable from the client (covered by the rules test too, but worth eyeballing in the Firestore console with a test user signed in via the browser devtools)

## 5. Manual: CORS

- [ ] Calling a function from a totally different origin (e.g. `https://evil.example.com` via `fetch` in that page's devtools) gets blocked by the browser due to the `Access-Control-Allow-Origin` mismatch

## 6. Phase 5 — user data isolation

- [ ] Sign in as user A, bookmark/note a lesson → sign in as user B → confirm B's Bookmarks/Notes pages are empty (not A's)
- [ ] Try reading `progress/{A's uid}_{nodeId}` while signed in as B via the browser console (`getDoc`) → denied
- [ ] Mark a paid-access lesson complete as a guest (logged out) → sign up → confirm the guest progress migrated into Firestore exactly once (check `localStorage['coodley-guest-progress-migrated']` is set, and re-login doesn't duplicate/re-import)
- [ ] `contact.js`: submit the form with the honeypot (`website`) field filled via devtools → returns success but nothing lands in `inbox` or email
- [ ] `submit-project.js`: submit 6 projects within an hour → the 6th gets `429`
- [ ] `delete-account.js`: delete a test account → confirm the Auth user, `users/{uid}`, and all their `progress`/`bookmarks`/`notes` docs are gone, and they can no longer log in
- [ ] `admin-projects.js` approve/reject: an `editor` role gets `403` on approve/reject but `200` on list

## 7. Config sanity

- [ ] `.env` is in `.gitignore` and was never committed (`git log --all -- .env` is empty)
- [ ] Firebase Console → Authentication → Settings → Authorized domains includes your real domain (and `localhost` for dev) — sign-in silently fails on unauthorized domains
- [ ] `FIREBASE_PRIVATE_KEY` in Netlify's env var UI has literal `\n` (not real newlines) — Netlify env vars are single-line; `firebaseAdmin.js` un-escapes them
- [ ] `npm run check-firebase` passes in a Netlify build log once real Firebase env vars are set (Phase 2 onward this should never be skipped in production)

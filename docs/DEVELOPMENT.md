# Coodley

India's free, honest, full-stack + DSA learning platform — no paywall, no fake guarantees.

This is the **Phase 1** React foundation: the original static site has been
ported into a Vite + React + `vite-react-ssg` app with the exact same
design (colors, typography, spacing, animations — nothing changed
visually), plus a proper component structure, routing, and SEO base ready
for the phases that follow (Auth, Admin/CMS, Content, Community,
Dashboard, Payments).

## Stack

- **Vite** + **React 18**
- **react-router-dom** for routing
- **vite-react-ssg** for static pre-rendering (every public route ships as
  real, crawlable HTML — good SEO, fast first paint)
- Plain CSS (`src/styles/tokens.css` + `global.css`, ported verbatim from
  the original `assets/css/main.css`) — no CSS framework, so the design
  stays pixel-identical
- **Firebase** — Auth (email/password + Google) + Firestore, **Spark
  (free) plan only**. No Storage bucket, no Cloud Functions for Firebase —
  server logic lives in Netlify Functions instead (below).
- **Netlify** — static hosting + Functions (Node, `firebase-admin` for
  server-side auth/Firestore access) — see `.env.example`
- **@dnd-kit** (Content Tree drag-reorder), **react-markdown** + plugins
  (lesson/post body editing and preview)

## Getting started

```bash
npm install
cp .env.example .env   # fill in your Firebase config — see "Firebase setup" below
npm run dev
```

> **Admin panel / dashboard / contact form need the Netlify Functions running.**
> `npm run dev` alone starts only the React site, so every `/.netlify/functions/*`
> call fails with `ECONNREFUSED 127.0.0.1:9999` (shown as a 502 in the UI). Use
> `npm i -g netlify-cli`, fill `.env` (Firebase service-account keys + `IP_HASH_SALT`,
> Node >= 22), then run **`npm run dev:full`** and open <http://localhost:8888>.
> Alternative: `npm run dev:functions` in one terminal + `npm run dev:csr` in another.

## Firebase setup (Phase 2)

Coodley runs on Firebase's **Spark (free) plan** — Auth + Firestore only.
Never enable/use Firebase Storage, Cloud Functions for Firebase, or
scheduled exports; they aren't part of this project's design until the
Phase 7 Blaze migration.

1. **Create the project** — [Firebase console](https://console.firebase.google.com) → Add project.
2. **Enable Authentication** → Sign-in method → turn on **Email/Password** and **Google**.
3. **Enable Firestore** → Create database → production mode → pick a region close to India (e.g. `asia-south1`).
4. **Web app config** (client, safe to expose) → Project settings → Your apps → Add app → Web. Copy the config into `.env`:
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_APP_ID=...
   ```
5. **Service account** (server-only, NEVER exposed to the client) → Project settings → Service accounts → Generate new private key. From the downloaded JSON, fill in:
   ```
   FIREBASE_PROJECT_ID=...
   FIREBASE_CLIENT_EMAIL=...
   FIREBASE_PRIVATE_KEY=...          # keep the \n escapes literal, don't convert to real newlines
   ```
   Set the same three in **Netlify → Site settings → Environment variables** for production/preview
   (Netlify env vars are single-line, so `FIREBASE_PRIVATE_KEY` must keep its `\n` escapes — `firebaseAdmin.js` un-escapes them at runtime).
6. **Authorized domains** → Authentication → Settings → Authorized domains → add your real domain (Firebase auto-adds `localhost` and your `*.netlify.app` preview domain, but double check custom domains).
7. **Custom password-reset page** (optional but recommended) → Authentication → Templates → Password reset → Edit template → set the action URL to `https://<your-domain>/reset-password` so the email link opens `src/pages/auth/ResetPassword.jsx` instead of Firebase's default hosted page.
   **Verification / reset emails (spam fix)** — these are now sent by `netlify/functions/send-auth-email.js` via Resend, branded "Coodley" (no Firebase project id in subject/footer). To land in the inbox: Resend → Domains → add `coodley.in` and add the SPF + DKIM (+ DMARC) DNS records it shows, then set `RESEND_API_KEY` and `EMAIL_FROM="Coodley <noreply@coodley.in>"` in Netlify env vars. Until configured, the app falls back to Firebase's default emails. The links open `/verify-email` and `/reset-password` on the site itself, so the Firebase "action URL" template setting is no longer needed.
8. **Deploy security rules**:
   ```bash
   npm i -g firebase-tools
   firebase login
   firebase use --add          # pick your project, give it an alias
   firebase deploy --only firestore:rules
   ```
9. **Bootstrap the first owner** (after that person has signed up once through `/signup`):
   ```bash
   node --env-file=.env scripts/make-owner.js -- you@example.com
   ```
   They then need to log out and back in (or the app calls `refreshToken()`) for the `owner` role to take effect.

`npm run build` runs `scripts/check-firebase.js` first, which does one
cheap Firestore read to confirm the service-account env vars are valid —
it warns and continues if they're not set yet (fine for early local
Phase 1-2 work), but should never fail silently once real credentials are
expected in CI.

## Admin workspace (Phase 3)

Reachable at `/admin` (editor+ role required — see `src/layouts/AdminLayout.jsx`).

- **Overview** — user/node/pending-deploy counts, quota tips. (`auditLog` is
  server-only by design, so a "recent activity" feed isn't shown here —
  would need a dedicated read-only export Function.)
- **Content Tree** (`/admin/content`) — loads `meta/tree` in **one read**
  (not a full `nodes` scan), add/rename/duplicate/archive/restore/delete,
  drag-to-reorder within a level (`@dnd-kit`, fractional `order` values —
  only the moved node is rewritten, not the whole sibling list), a
  "Move to…" dialog for re-parenting (deliberately separate from drag,
  to avoid an accidental subtree move from a fumbled drag).
- **Node Editor** (`/admin/content/:nodeId`) — metadata, banner via the
  Image Link Picker, difficulty/time/access, a Markdown editor with live
  preview for lesson bodies, an SEO panel (counters, SERP preview,
  checklist score), 2s-debounced autosave, and a "Publish" button that's
  blocked server-side (see `admin-nodes.js`'s `publish` action) until alt
  text, meta title/description, and a valid slug are all in place.
- **Blog** (`/admin/blog`) — same pattern as nodes: list, editor with
  cover image, tags, category, optional schedule date, Markdown body,
  SEO panel, publish gate.
- **Image Links** (`/admin/image-links`) — the saved-link library, search,
  delete, and a paginated "Check image links" batch re-validator (25 at a
  time, so it never times out a single Function call on a large library).
- **Publish Queue** (`/admin/publish-queue`) — every publish/unpublish
  queues a `deployQueue` entry; "Deploy site" (admin+) triggers the
  Netlify build hook, rate-limited to once per 2 minutes site-wide (not
  per-IP — see `netlify/functions/deploy.js`).
- **Users** (`/admin/users`, owner-only) — role changes and disable/enable,
  wired to Phase 2's `admin-users.js` (self-demote and last-owner blocks
  still apply).
- **Settings** (`/admin/settings`, admin+) — site name/tagline/socials/
  announcement bar, plus an **additional** image-host allow-list (the
  built-in list in `imageHosts.js` can only be extended here, never
  narrowed) and an owner-only **Export backup (JSON)** tool that pages
  through Firestore collections and downloads one assembled file.

### Image Link Picker + validation

Since this runs on Firebase's Spark plan (no Storage bucket), every image
is an external link. `ImageLinkPicker` (paste a URL → live preview → save)
is reused for node banners, OG images, and blog covers. On save, the URL
is validated **server-side** (`netlify/functions/_lib/imageValidate.js`):
https-only, a small hostname allow-list (SSRF defense — never fetches an
arbitrary host), a HEAD request checking `Content-Type: image/*`, and
redirect hops re-validated against the allow-list too. The same allow-list
drives the CSP `img-src` (`scripts/sync-csp.js`, Phase 1).

### Markdown pipeline

`src/lib/markdown.jsx` is the shared pipeline (`react-markdown` +
`remark-gfm` + `rehype-sanitize` + `rehype-highlight` + a custom
`rehypeImageHostFilter` that blanks out any `<img>` pointing at a
non-allow-listed host as a second, independent guard). Blockquotes
starting with 💡/⚠️/✅/📌 render as styled callouts — no special syntax to
learn. Phase 4's public-site renderer should reuse this exact module
rather than re-implementing it.

### Known Phase 3 simplifications

- `meta/tree` sharding (if it ever exceeds ~900KB) is detected and
  surfaced as a warning (`netlify/functions/_lib/tree.js`,
  `sizeWarning`), but **not** auto-sharded — that needs a human decision
  about the scheme once a tree is actually that large.
- `auditLog` has no admin UI viewer yet (it's intentionally unreadable
  from the client per `firestore.rules`, even by owners) — would need a
  dedicated export Function in a later phase.
- The Content Tree's drag-and-drop only reorders within one parent level;
  moving a node to a different parent always goes through the explicit
  "Move to…" dialog.

## Public site (Phase 4)

Every public page that shows real content (`/`, `/learn/`, `/learn/roadmap/`,
`/learn/*` tracks/modules/lessons, `/blog/`, `/blog/:slug`) is built
**entirely at build time** from Firestore — zero Firestore reads happen
when a visitor loads the site:

1. `scripts/fetch-build-data.js` runs first, fetching every `status ==
   'published'` node, its lesson body, every published post, site
   settings, and redirects **once**, caching it to `.build-cache/published.json`.
2. Every route's `loader`/`getStaticPaths` (via `src/lib/build/content.js`,
   which is guarded so none of this — nor `node:fs` — ends up in the
   client bundle) reads from that cache file, not Firestore again.
3. `vite-react-ssg` prerenders every resulting path to real, crawlable
   HTML, plus a small JSON payload per page (`dist/static-loader-data/`)
   that client-side navigation reads instead of re-fetching.
4. `scripts/generate-search-index.js` (prebuild → `public/search-index.json`,
   consumed client-side by `/search`), `generate-sitemap.js`,
   `generate-rss.js`, and `generate-redirects.js` (all postbuild, reading
   the same cache) round out the SEO surface.

If Firestore is unreachable or credentials are missing, `fetch-build-data.js`
either fails the build (real credentials present but the request fails —
"Firestore fail = build fail") or writes an empty cache (no credentials
configured yet, e.g. a fresh clone) so the site still builds, just with no
content — see `SEO_AUDIT.md` for the full pre-launch checklist.

### Lesson pages

A single component (`src/pages/public/learn/LearnNode.jsx`) renders
every node type: non-lesson nodes (track/module/phase/chapter) get an
accordion-style listing of their children with item counts; lesson nodes
get the full reading page — tree sidebar (the whole track's nested
structure, current lesson highlighted), a build-time-extracted
table of contents (`rehype-slug` + a matching `github-slugger` pass over
the raw Markdown, so TOC links and heading ids always match), a reading
progress bar, syntax-highlighted code blocks with a copy button, and
sitewide prev/next navigation (depth-first across the whole tree, not
just siblings).

**Paid content (`node.access === 'paid'`)** only ever sends a ~40-word
teaser to the client — the loader deliberately never includes the full
`bodyMd` in that case, because it would otherwise be readable straight
out of the prerendered HTML or the `static-loader-data` JSON via "view
source", regardless of what the UI chooses to render. There's no
unlock/payment flow yet ; today it's a teaser + a link to
`/support/`.

### Markdown pipeline reuse

`src/lib/markdown.jsx` (built in Phase 3 for the admin editor's preview)
is the exact same pipeline used here for real lesson/post rendering — one
sanitize schema, one host-filtered image guard, one callout/code-block
style, admin preview and public site never drift apart.

## User dashboard + community (Phase 5)

### Dashboard (`/dashboard`)

Overview (streak, weekly-activity SVG, track-wise % — computed from
`public/track-index.json` and `public/lesson-sequence.json`, two more
build-time static files alongside `search-index.json`, so none of this
costs a Firestore read beyond the user's own `progressSummary`), My
Progress, Bookmarks, Notes, Profile (name + avatar — Google photo /
built-in preset / custom image link via the same SSRF-safe validator as
the admin Image Link Picker, just without requiring editor+ role —
`set-avatar.js`), and Settings (email prefs, password change, **Download
my data**, **Delete my account** — `delete-account.js` removes the Auth
user and every Firestore doc that references their uid in one
server-side operation).

### Progress tracking

Lesson pages (`src/components/lesson/`) get a Mark Complete button, a
Bookmark toggle, a Notes panel, and a 👍/👎 + "report an error" widget.
Mark Complete works for **guests too** — `src/lib/localProgress.js`
tracks it in `localStorage` and migrates it into Firestore exactly once,
automatically, the first time that browser logs in
(`DashboardLayout`'s `migrateLocalProgress` call — never overwrites real
Firestore progress if some already exists).

Completing a lesson writes the individual `progress/{uid}_{nodeId}` doc
AND merges a lightweight aggregate into `users/{uid}.progressSummary`
(total count, per-track counts, a capped list of active dates) so the
Dashboard Overview reads **one** doc instead of querying the whole
progress collection on every visit.

### Community

**Weekly Challenge** is just a `siteSettings/weeklyChallenge` doc an
admin edits directly in the admin Settings screen's `general` key (title/
description/enabled) — no separate CRUD needed for something this simple.
**Project Showcase**: signed-in users submit via `submit-project.js`
(rate-limited, image validated, always lands as `status: 'pending'`);
admins approve/reject from `/admin/community`; the public listing only
ever queries `status == 'approved'`.

### Feedback, contact, and moderation

- `feedback.js` — the lesson 👍/👎 widget increments a per-lesson counter
  doc (not one row per vote); "report an error" and the public contact
  form (`contact.js`, honeypot + optional Cloudflare Turnstile + rate
  limit + `_lib/email.js`) both land in a staff-only `inbox` collection,
  reviewable at `/admin/inbox`.
- `_lib/email.js` posts to Resend's API if `RESEND_API_KEY` is set;
  otherwise it logs the email instead of failing the submission — same
  graceful-degrade pattern as the Firebase/Turnstile checks elsewhere.

### Analytics (admin+, `/admin/analytics`)

Daily rollup counters only (`stats/{yyyy-mm-dd}.signups`,
`stats/{yyyy-mm-dd}.completions.{nodeId}`) — **not** raw per-visitor event
rows. Signups increment inside `me.js` (the natural once-per-account hook,
since that's exactly where a new `users/{uid}` doc gets created).
Completions increment via `track-event.js`, called best-effort alongside
the direct Firestore progress write. Deliberately **not** tracking page
views (would mean a Function call + a write on every single page load,
expensive on Spark) — "top lessons" is derived from completions instead.

### Quota handling

`src/lib/firestoreErrors.js` detects Firestore's `resource-exhausted`
error and `<QuotaBanner/>` shows a friendly Hinglish message instead of a
crash, used across the dashboard pages that do client-side Firestore reads.

## Testing

```bash
npm run test:rules   # Firestore rules tests, needs the Firebase emulator (firebase-tools)
```

See `SECURITY_TESTING.md` for the full manual QA checklist (role gates,
Netlify Function auth, rate limiting, CORS), and `SEO_AUDIT.md` for the
pre-launch SEO/performance checklist (sitemap, JSON-LD, Open Graph,
Core Web Vitals, and the one-time `public/og-default.png` asset this
repo doesn't include yet).

`npm run dev` uses `vite-react-ssg dev`, which behaves like a normal Vite
dev server (HMR, etc.) while keeping the same route table used for the
production build.

## Building

```bash
npm run build
```

This runs, in order:
1. `scripts/check-firebase.js` — one cheap Firestore read to confirm the
   service-account env vars are valid (warns and continues if unset —
   fine for early local work; should never be skipped once real
   credentials are expected).
2. `scripts/sync-csp.js` — regenerates the CSP `img-src` directive in
   `netlify.toml` from `src/config/imageHosts.js` (the single source of
   truth for which external image CDNs are trusted). **Never hand-edit
   the `img-src` line in `netlify.toml`** — edit `imageHosts.js` instead
   and rebuild.
3. `scripts/fetch-build-data.js` — fetches every published node/post/
   setting/redirect **once** via firebase-admin, caching it to
   `.build-cache/published.json` (gitignored). Every route loader and the
   steps below read from this cache instead of hitting Firestore again.
4. `scripts/check-build-images.js` — a static (non-network) scan of every
   banner/cover/ogImage URL in the cache, warning about non-allow-listed
   hosts or missing alt text. Never fails the build.
5. `scripts/generate-search-index.js`, `generate-track-index.js`, and
   `generate-lesson-sequence.js` — write `public/search-index.json`,
   `public/track-index.json`, and `public/lesson-sequence.json`
   **before** the Vite build, so they get copied into `dist/` along with
   everything else in `public/` (the latter two power the Dashboard's
   track-wise % and "continue learning" without extra Firestore reads).
6. `vite-react-ssg build` — prerenders every public route (including
   every published lesson/track/post, via `getStaticPaths`) to static
   HTML in `dist/`.
7. `scripts/postbuild-404.js` — copies the prerendered `/404/index.html`
   to `dist/404.html` so Netlify's real-404 convention works (see
   `netlify.toml`: unmatched routes get a genuine `404` status, not a
   soft SPA fallback).
8. `scripts/generate-sitemap.js`, `generate-rss.js`, `generate-redirects.js`
   — write `dist/sitemap.xml`, `dist/rss.xml`, and `dist/_redirects` from
   the same cache.

## Project structure

```
src/
  components/
    layout/     Navbar, MobileMenu, Footer
    ui/         Button, Badge, Card, Section, Breadcrumbs, Modal, Toast, Skeleton, ThemeToggle
    content/    SmartImage, LegalPage, AuthCard
    seo/        SEO (title/canonical/OG/JSON-LD)
  layouts/      PublicLayout, DashboardLayout (shell), AdminLayout (shell)
  context/      AuthContext (Firebase Auth state + role claim + auth actions)
  guards/       RequireAuth, RequireRole (client-side UX gates — see note below)
  pages/
    public/     Home (dynamic), About, Learn (dynamic), Roadmap (dynamic),
                learn/LearnNode (dynamic track/module/lesson pages), blog/BlogList,
                blog/BlogPost (dynamic), Search, AI Reality, Community(+Rules/Projects),
                Tools, Donate, Contact, Terms, Privacy, Cookie Policy, Sitemap, 404
    auth/       Login, Signup, ForgotPassword, ResetPassword, VerifyEmailNotice — all real
    dashboard/  DashboardHome (shell — real progress/overview lands Phase 5)
    admin/      AdminOverview, ContentTree, NodeEditor, blog/BlogList, blog/BlogEditor,
                ImageLinksPage, UsersPage, SettingsPage, PublishQueuePage — all real (Phase 3)
  components/
    admin/      AdminSidebar, ImageLinkPicker, SeoPanel, MarkdownEditor, ExportBackup
  config/       navigation.js (nav + footer links), imageHosts.js (image CDN allow-list)
  lib/          firebase.js (client SDK init), api.js (authenticated fetch wrapper),
                imgSrc.js (host-aware image resizing), authErrors.js (Hinglish error messages),
                markdown.jsx (shared react-markdown pipeline), jsonLd.js (schema.org builders),
                ogImage.js (safe-host OG image fallback)
    admin/      nodes.js, posts.js, imageLinks.js, misc.js (settings/queue/deploy/export),
                tree.js, nodeDoc.js, users.js — thin wrappers around the admin-* Functions
                (writes) or direct staff-rule Firestore reads (reads — see README note)
    build/      content.js — SSR-only (`import.meta.env.SSR`-guarded) data layer every
                route loader/getStaticPaths reads from .build-cache/published.json
  hooks/        useTheme, useMobileMenu, useScrollReveal
  styles/       tokens.css (CSS variables, ported as-is), global.css (rest of main.css
                + admin workspace + auth form + markdown/callout CSS added in Phase 2-3)
netlify/functions/
  _lib/         firebaseAdmin.js, auth.js, requireRole.js, response.js, validate.js (zod),
                cors.js, rateLimit.js (Firestore-backed), crypto.js (hashing utilities),
                slug.js, imageValidate.js (SSRF-safe), batch.js, tree.js, order.js (Phase 3),
                email.js (Resend, graceful no-op if unconfigured), turnstile.js (Phase 5)
  me.js         GET own profile, creates users/{uid} on first login
  admin-ping.js role-gated health check (401 / 403 / 200 smoke test)
  admin-users.js owner-only: setRole / disable / enable, self-demote + last-owner blocks
  admin-nodes.js    content tree CRUD/move/reorder/duplicate/archive/publish (editor/admin+)
  admin-posts.js    blog post CRUD/publish (editor/admin+)
  admin-image-links.js  save/list/search/delete/batch-check image links
  admin-settings.js     site settings get/update (editor read, admin+ write)
  admin-export.js       owner-only paginated Firestore backup reads
  publish-queue.js      list/clear pending deploy-queue entries
  deploy.js             triggers the Netlify build hook (admin+, rate-limited)
  set-avatar.js         any signed-in user — Google/built-in/custom-link avatar (Phase 5)
  delete-account.js     self-service full account deletion (Phase 5)
  submit-project.js     community project showcase submission (Phase 5)
  admin-projects.js     approve/reject project submissions (Phase 5)
  feedback.js           lesson helpful-vote + error report → inbox (Phase 5)
  contact.js            public contact form: honeypot + Turnstile + email (Phase 5)
  admin-inbox.js        list/mark-read contact + report entries (Phase 5)
  track-event.js        best-effort daily completions rollup increment (Phase 5)
  admin-analytics.js    bounded-range daily stats read (admin+, Phase 5)
public/
  tools/progress-tracker/index.html   the original tool, served as a static file at /tools/progress-tracker/
  assets/                       legacy CSS/JS the static tracker page still references
firestore.rules            security rules — published-only public reads, staff reads,
                            strict self-only writes on users/progress/bookmarks/notes,
                            server-only writes on nodes/posts/imageLinks/settings/etc.
firebase.json, firestore.indexes.json   Firebase CLI config (rules deploy, emulators)
tests/firestore.rules.test.js   20 rules tests (run via `npm run test:rules`)
scripts/
  make-owner.js            bootstrap the first owner by email
  check-firebase.js        build-time Firebase credential sanity check
  sync-csp.js              regenerates netlify.toml's CSP img-src from imageHosts.js
  fetch-build-data.js      ONE Firestore round-trip → .build-cache/published.json (Phase 4)
  check-build-images.js    static image-URL/alt-text report, warns only (Phase 4)
  generate-search-index.js prebuild → public/search-index.json (Phase 4)
  postbuild-404.js         copies the prerendered /404 page to dist/404.html
  generate-sitemap.js      postbuild → dist/sitemap.xml (Phase 4)
  generate-rss.js          postbuild → dist/rss.xml (Phase 4)
  generate-redirects.js    postbuild → dist/_redirects, from the `redirects` collection (Phase 4)
```

**A note on the guards:** `RequireAuth` / `RequireRole` only stop a
logged-out or under-privileged browser from *flashing* protected UI
before redirecting — they are not the security boundary. The real
boundary is server-side: every Netlify Function calls `requireUser` /
`requireRole` (`netlify/functions/_lib/`), and `firestore.rules`
independently enforces the same ownership/role checks against Firestore
directly. Even with JS disabled or the client guard bypassed, no
unauthorized read or write should be possible.

## Design fidelity

Every color, font, spacing and animation value in `tokens.css` /
`global.css` is copied verbatim from the original `assets/css/main.css` —
nothing was redesigned in this phase. Home, About and the 404 page keep
their **exact original markup** (same classes, same SVGs, same
scroll-reveal behaviour) via a one-time HTML port, now driven by shared
`<Navbar>` / `<Footer>` components instead of duplicated per-page markup.

## What's a placeholder vs. real

**Real (Phase 1):** routing, layouts, design tokens, Navbar/Footer/MobileMenu,
SEO base, image-link system (`SmartImage` + `imgSrc.js` +
`imageHosts.js`), Home/About/404 (full original content), and a real page
for every link that used to 404 (Learn, Roadmap, AI Reality, Community,
Tools, Donate, Contact, Terms, Privacy, Cookie Policy, Sitemap).

**Real (Phase 2):** Firebase Auth (email/password + Google), signup /
login / forgot-password / reset-password / email-verification flows,
role-based authorization end-to-end — custom claims on the ID token,
server-side `requireRole` in every protected Netlify Function, and
independent enforcement in `firestore.rules` — plus the rate limiter,
CORS lock-down, and hashing utilities every later phase's functions will
reuse.

**Real (Phase 3):** the whole `/admin` workspace — Content Tree, Node
Editor, Blog, Image Links (+ server-side SSRF-safe validation), Publish
Queue, Users, Settings — all backed by real Netlify Functions and
`firestore.rules`, not mocked data. See "Admin workspace" above for the
full breakdown, including the few deliberate simplifications (no
`meta/tree` auto-sharding, no audit-log viewer yet).

**Real (Phase 4):** the public-facing rendering of everything authored in
the admin workspace — Home (dynamic "latest lessons/posts" + real
counts), Learn hub, Roadmap, every track/module/lesson page, the blog
list + post pages, search, sitemap.xml, rss.xml, auto-generated 301
redirects, and the full JSON-LD/OG/hreflang SEO layer. See "Public site
(Phase 4)" above.

**Real (Phase 5):** the full user dashboard (Overview/Progress/Bookmarks/
Notes/Profile/Settings), guest→account progress migration, lesson
Mark-Complete/Bookmark/Notes/Feedback widgets, Community's Weekly
Challenge + Project Showcase (submit/approve/public listing), the
contact form, and admin Inbox + Analytics. See "User dashboard +
community (Phase 5)" above.

**Shells only / static:** `AI Reality` and `Tools` stay as the static
(non-loader-driven) pages from Phase 1.

## Progress Tracker

`public/tools/progress-tracker/index.html` is the original tool ported as-is —
same design, same Chart.js-based charts, served as a plain static file at
`/tools/progress-tracker/` (not a React route) since it's a large,
already-self-contained page. It's linked from the Tools page, the footer,
and the mobile menu.

---

## Shared shell (navbar / footer) — single source of truth

- `src/config/navigation.js` (+ `src/config/icons.js`) defines every nav, footer and auth link.
- React: `Navbar`, `MobileMenu`, `Footer`, `AuthButtons` read from it. `Footer` is rendered by
  **every** layout (public, auth pages via `AuthCard`, dashboard, admin).
- Static pages (Progress Tracker): `npm run sync-shell` regenerates their navbar/footer between the
  `SHELL:NAV` / `SHELL:FOOTER` markers (runs automatically in `npm run build`).
- URLs are always clean (no `.html`). Legacy `/tools/progress-tracker.html` 301-redirects (see `netlify.toml`).
- Static (non-React) paths must be listed in `STATIC_PATH_PREFIXES` so links use a normal `<a>`.

## Plans & payments (Cashfree)

- **Account required** for everything (reading lessons, marking progress, Progress Tracker).
- **Free plan** — lesson progress + Progress Tracker are saved in the browser's `localStorage`.
  The dashboard shows the progress report and links to `/tools/progress-tracker/`.
- **Cloud plan** (monthly recharge, default ₹39 / 30 days) — progress + tracker are saved in the cloud
  (Firestore) and sync across devices. When the plan ends, sync pauses and the local copy keeps working.
- Payments: **Cashfree** (`create-order` → hosted checkout → `verify-payment` + `cashfree-webhook`).
  Set `CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY`, `CASHFREE_ENV` (+ plan price vars) — see `.env.example` —
  and register `https://<domain>/.netlify/functions/cashfree-webhook` in the Cashfree dashboard.
- Re-deploy Firestore rules after updating: `firebase deploy --only firestore:rules`.


## Ebook store, plan limits & breadcrumbs

**Selling ebooks (owner only)** — Admin → *Ebooks*: create an ebook, set price (or tick *Free*), MRP, Cloud-member discount, cover, full description, FAQs and the SEO panel, paste the private **https download link** (Drive/Dropbox/your host), then *Publish*. It appears on `/ebooks/` immediately (live Firestore read) and gets its own pre-rendered SEO page `/ebooks/<slug>/` (Product + FAQ + Breadcrumb JSON-LD, sitemap, search index) after the next deploy. Buyers pay via Cashfree (same keys as the Cloud plan), then download from the ebook page or Dashboard → *My Ebooks*. The file link is stored in `ebookFiles/{id}` (never client-readable) and only returned by `ebook-download` after purchase / free claim. **Deploy the new rules**: `firebase deploy --only firestore:rules` (adds `ebooks`, `ebookFiles`, `ebookPurchases`, `usage`).

**Plans** — `src/config/plans.js` is the single source of truth: Free = daily limits per user (ebook downloads, lesson feedback, project submissions, avatar changes; resets at midnight IST), Cloud = unlimited + cloud sync + ebook discount. The server enforces them (`netlify/functions/_lib/quota.js`); Dashboard → Plan & Billing shows the comparison table and today's usage. Change a limit there and both sides follow.

**Breadcrumbs** — `src/components/ui/Breadcrumbs.jsx` renders the trail and its `BreadcrumbList` JSON-LD together; used on all public pages.

## Study pages (Learning pages)

Static, CSP-safe beginner lessons live in `public/study/` and are generated from
`scripts/study/*.cjs` by `npm run study`. They are linked from the Progress Tracker
(topic name + "📖 Padho"). See `LEARNING_PAGE_PROMPT.md` for the full prompt/spec to add the next stages.

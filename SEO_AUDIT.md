# Phase 4 — SEO Audit Checklist

Run through this after a build, before the site goes live, and again
after any major content push.

## 0. Before first launch (one-time)

- [ ] Add a real `public/og-default.png` (1200×630px, Coodley-branded) — this repo does not include one; `SEO.jsx` and `ogImage.js` both reference `/og-default.png` as the fallback Open Graph image, so until it exists, link previews will show a broken image.

## 1. Build-time correctness

- [ ] `npm run build` completes with `✔ check-build-images` reporting zero issues (or a deliberately accepted, understood list)
- [ ] `dist/sitemap.xml` exists and its URL count roughly matches published node + post counts (see the "generate-sitemap" build log line)
- [ ] `dist/rss.xml` exists and lists the most recent published posts
- [ ] `public/search-index.json` was generated BEFORE the Vite build (check build log order) and `dist/search-index.json` exists in the final output
- [ ] `dist/_redirects` exists if there are any renamed/moved nodes, and each old path 301s to the new one

## 2. Per-page checks (spot-check a handful of lesson pages + the blog + home)

- [ ] `<title>` is unique and under ~60 chars (the admin SEO panel's counter enforces this at publish time — verify it rendered correctly)
- [ ] `<meta name="description">` is present and under ~160 chars
- [ ] `<link rel="canonical">` points at the real URL (no trailing-slash mismatches, no `www.`)
- [ ] `<link rel="alternate" hreflang="en-IN">` and `hreflang="x-default"` are present
- [ ] Open Graph tags (`og:title`, `og:description`, `og:image`, `og:type`) are present and `og:image` is a resolvable, allow-listed (or default) image — test with a real unfurl (paste the URL into a WhatsApp/Slack/Twitter compose box)
- [ ] JSON-LD validates — paste a few page URLs into [Google's Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Every `<img>` has non-empty `alt` text (enforced at publish time in the admin workspace, but double-check a few live pages)
- [ ] The hero/banner image is `loading="eager"` (not lazy) and has a `<link rel="preload" as="image">` — check a lesson page's `<head>` in view-source

## 3. Structural / crawlability

- [ ] `robots.txt` disallows `/admin/`, `/dashboard/`, `/login`, `/search` and nothing else
- [ ] `robots.txt`'s `Sitemap:` line matches the real sitemap URL
- [ ] No internal link points at a `.html`-style or otherwise un-prerendered URL that would 404
- [ ] Breadcrumb JSON-LD on lesson/blog pages matches the VISIBLE breadcrumb trail exactly (Google penalizes mismatches)
- [ ] 404 page (`/404.html`, wired via `netlify.toml`'s `/* -> /404.html status 404`) returns a real HTTP 404 status — verify with `curl -I https://coodley.in/this-does-not-exist`

## 4. Performance / Core Web Vitals (quick pass)

- [ ] Run Lighthouse (or PageSpeed Insights) on the homepage and one lesson page
- [ ] LCP element is the hero/banner image, not a late-loading web font or script
- [ ] No layout shift from images missing `width`/`height` (SmartImage sets these from the stored banner dimensions — verify nodes actually have `width`/`height` saved, which only happens if the author let the Image Link Picker's preview load before saving)
- [ ] Fonts load via the existing `index.html` `<link rel="preconnect">` to Google Fonts — confirm it's still there after any template edits

## 5. Known Phase 4 scope boundaries

- `AI Reality`, `Community`, `Tools` pages are still the static (non-loader-driven) pages built in Phase 1 — only `Home`, `Learn`/`Roadmap`, lesson/track pages, and the `Blog` are wired to real Firestore-sourced build-time data in this phase.
- The search page is a simple client-side substring filter over a flat JSON index — fine for a catalog of a few hundred items, but not a real ranked search engine. If the content library grows large, consider Algolia/Typesense (same idea noted in `admin-image-links.js`'s search).
- Paid-content gating (`node.access === 'paid'`) only shows a teaser + "Unlock" CTA — there's no actual payment/unlock flow yet (that's Phase 6A).

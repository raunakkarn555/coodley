#!/usr/bin/env node
/* Coodley — Study page generator.
 * Reads scripts/study/*.cjs content → writes static, CSP-safe pages to public/study/…
 * and (re)writes the STUDY_LINKS map inside the Progress Tracker.
 * Run:  node scripts/generate-study-pages.cjs        (also wired as `npm run study`)
 * To add the next stage: copy scripts/study/ch*.cjs, add a STAGES entry below. See LEARNING_PAGE_PROMPT.md */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'study');
const TRACKER = path.join(ROOT, 'public', 'tools', 'progress-tracker', 'index.html');

const EXTRAS = { ...require('./study/extras-aptmath.cjs'), ...require('./study/extras-da.cjs'), ...require('./study/extras-devops.cjs'), ...require('./study/extras-python.cjs'), ...require('./study/extras-genai.cjs'), ...require('./study/extras-a.cjs'), ...require('./study/extras-b.cjs'), ...require('./study/extras-c.cjs'), ...require('./study/extras-d.cjs'), ...require('./study/extras-e.cjs'), ...require('./study/extras-f.cjs'), ...require('./study/extras-g.cjs'), ...require('./study/extras-h.cjs'), ...require('./study/extras-i.cjs'), ...require('./study/extras-j.cjs'), ...require('./study/extras-k.cjs'), ...require('./study/extras-l.cjs'), ...require('./study/extras-m.cjs'), ...require('./study/extras-n.cjs'), ...require('./study/extras-o.cjs'), ...require('./study/extras-p.cjs'), ...require('./study/extras-q.cjs'), ...require('./study/extras-r.cjs'), ...require('./study/extras-s.cjs'), ...require('./study/extras-t.cjs'), ...require('./study/extras-u.cjs'), ...require('./study/extras-v.cjs'), ...require('./study/extras-w.cjs'), ...require('./study/extras-x.cjs'), ...require('./study/extras-y.cjs'), ...require('./study/extras-z.cjs'), ...require('./study/extras-aa.cjs'), ...require('./study/extras-ab.cjs'), ...require('./study/extras-ac.cjs'), ...require('./study/extras-ad.cjs'), ...require('./study/extras-ae.cjs'), ...require('./study/extras-af.cjs'), ...require('./study/extras-ag.cjs'), ...require('./study/extras-ah.cjs'), ...require('./study/extras-ai.cjs'), ...require('./study/extras-aj.cjs'), ...require('./study/extras-ak.cjs'), ...require('./study/extras-al.cjs'), ...require('./study/extras-am.cjs'), ...require('./study/extras-an.cjs'), ...require('./study/extras-ao.cjs'), ...require('./study/extras-ap.cjs'), ...require('./study/extras-aq.cjs'), ...require('./study/extras-ar.cjs'), ...require('./study/extras-as.cjs'), ...require('./study/extras-at.cjs'), ...require('./study/extras-au.cjs'), ...require('./study/extras-av.cjs'), ...require('./study/extras-aw.cjs'), ...require('./study/extras-ax.cjs'), ...require('./study/extras-ay.cjs'), ...require('./study/extras-az.cjs'), ...require('./study/extras-ba.cjs'), ...require('./study/extras-bb.cjs'), ...require('./study/extras-bc.cjs'), ...require('./study/extras-bd.cjs'), ...require('./study/extras-be.cjs'), ...require('./study/extras-bf.cjs'), ...require('./study/extras-bg.cjs'), ...require('./study/extras-bh.cjs'), ...require('./study/extras-bi.cjs'), ...require('./study/extras-bj.cjs'), ...require('./study/extras-bk.cjs'), ...require('./study/extras-bl.cjs'), ...require('./study/extras-bm.cjs'), ...require('./study/extras-bn.cjs'), ...require('./study/extras-bo.cjs'), ...require('./study/extras-bp.cjs'), ...require('./study/extras-bq.cjs'), ...require('./study/extras-br.cjs'), ...require('./study/extras-bs.cjs'), ...require('./study/extras-bt.cjs'), ...require('./study/extras-bu.cjs'), ...require('./study/extras-bv.cjs'), ...require('./study/extras-bw.cjs'), ...require('./study/extras-bx.cjs'), ...require('./study/extras-by.cjs'), ...require('./study/extras-bz.cjs'), ...require('./study/extras-ca.cjs'), ...require('./study/extras-cb.cjs'), ...require('./study/extras-cc.cjs'), ...require('./study/extras-cd.cjs'), ...require('./study/extras-ce.cjs'), ...require('./study/extras-cf.cjs'), ...require('./study/extras-cg.cjs'), ...require('./study/extras-ch.cjs'), ...require('./study/extras-ci.cjs'), ...require('./study/extras-cj.cjs'), ...require('./study/extras-ck.cjs'), ...require('./study/extras-cl.cjs'), ...require('./study/extras-cm.cjs'), ...require('./study/extras-cn.cjs'), ...require('./study/extras-co.cjs'), ...require('./study/extras-cp.cjs'), ...require('./study/extras-cq.cjs'), ...require('./study/extras-cr.cjs'), ...require('./study/extras-cs.cjs'), ...require('./study/extras-ct.cjs'), ...require('./study/extras-cu.cjs'), ...require('./study/extras-cv.cjs'), ...require('./study/extras-cw.cjs'), ...require('./study/extras-cx.cjs'), ...require('./study/extras-cy.cjs'), ...require('./study/extras-cz.cjs'), ...require('./study/extras-da.cjs'), ...require('./study/extras-db.cjs'), ...require('./study/extras-dc.cjs'), ...require('./study/extras-dd.cjs'), ...require('./study/extras-de.cjs'), ...require('./study/extras-df.cjs'), ...require('./study/extras-dg.cjs'), ...require('./study/extras-dh.cjs'), ...require('./study/extras-di.cjs'), ...require('./study/extras-dj.cjs'), ...require('./study/extras-dk.cjs'), ...require('./study/extras-dl.cjs'), ...require('./study/extras-dm.cjs'), ...require('./study/extras-dn.cjs'), ...require('./study/extras-do.cjs'), ...require('./study/extras-dp.cjs'), ...require('./study/extras-dq.cjs'), ...require('./study/extras-dr.cjs'), ...require('./study/extras-ds.cjs'), ...require('./study/extras-dt.cjs'), ...require('./study/extras-du.cjs'), ...require('./study/extras-dv.cjs'), ...require('./study/extras-dw.cjs'), ...require('./study/extras-dx.cjs'), ...require('./study/extras-dy.cjs'), ...require('./study/extras-dz.cjs'), ...require('./study/extras-ea.cjs'), ...require('./study/extras-eb.cjs'), ...require('./study/extras-ec.cjs'), ...require('./study/extras-ed.cjs'), ...require('./study/extras-ee.cjs'), ...require('./study/extras-ef.cjs'), ...require('./study/extras-eg.cjs'), ...require('./study/extras-eh.cjs'), ...require('./study/extras-ei.cjs'), ...require('./study/extras-ej.cjs'), ...require('./study/extras-ek.cjs'), ...require('./study/extras-el.cjs'), ...require('./study/extras-em.cjs'), ...require('./study/extras-en.cjs'), ...require('./study/extras-eo.cjs'), ...require('./study/extras-ep.cjs'), ...require('./study/extras-eq.cjs'), ...require('./study/extras-er.cjs'), ...require('./study/extras-es.cjs'), ...require('./study/extras-et.cjs'), ...require('./study/extras-eu.cjs'), ...require('./study/extras-ev.cjs'), ...require('./study/extras-ew.cjs'), ...require('./study/extras-ex.cjs'), ...require('./study/extras-ey.cjs'), ...require('./study/extras-ez.cjs'), ...require('./study/extras-fa.cjs'), ...require('./study/extras-fb.cjs'), ...require('./study/extras-fc.cjs'), ...require('./study/extras-fd.cjs'), ...require('./study/extras-fe.cjs'), ...require('./study/extras-ff.cjs'), ...require('./study/extras-fg.cjs'), ...require('./study/extras-fh.cjs'), ...require('./study/extras-fi.cjs'), ...require('./study/extras-fj.cjs'), ...require('./study/extras-fk.cjs'), ...require('./study/cpp-java-start.cjs').extras, ...require('./study/dsa-start.cjs').extras, ...require('./study/sd-start.cjs').extras, ...require('./study/docker-redis.cjs').extras, ...require('./study/cpp-java-adv.cjs').extras };
const STAGES = [
  { id: 's1-1', dir: 'stage-1-1', name: 'Stage 1.1 — HTML5 & Accessibility', short: 'Stage 1.1', chapters: [
    { id: 'c1-1-4', name: 'HTML Bilkul Shuru Se', topics: [...require('./study/ch148-a.cjs')] },
    { id: 'c1-1-1', name: 'HTML5 Foundations', topics: [...require('./study/ch1-a.cjs'), ...require('./study/ch1-b.cjs')] },
    { id: 'c1-1-2', name: 'Accessibility (a11y) — Non-Negotiable', topics: require('./study/ch2.cjs') },
    { id: 'c1-1-3', name: 'HTML Essentials — Interview, Performance & SEO', topics: require('./study/ch1-c.cjs') },
  ] },
  { id: 's1-2', dir: 'stage-1-2', name: 'Stage 1.2 — CSS Mastery', short: 'Stage 1.2', chapters: [
    { id: 'c1-2-6', name: 'CSS Bilkul Shuru Se', topics: [...require('./study/ch149-a.cjs')] },
    { id: 'c1-2-1', name: 'CSS Core — Every Selector & Property', topics: [...require('./study/ch3-a.cjs'), ...require('./study/ch3-b.cjs'), ...require('./study/ch3-c.cjs')] },
    { id: 'c1-2-2', name: 'Flexbox — Complete Reference', topics: require('./study/ch4.cjs') },
    { id: 'c1-2-3', name: 'CSS Grid — Complete Reference', topics: require('./study/ch5.cjs') },
    { id: 'c1-2-4', name: 'Responsive Design & Modern CSS', topics: require('./study/ch6.cjs') },
    { id: 'c1-2-5', name: 'CSS Essentials & Modern Features', topics: [...require('./study/ch6-b.cjs'), ...require('./study/ch6-c.cjs')] },
  ] },
  { id: 's1-3', dir: 'stage-1-3', name: 'Stage 1.3 — JavaScript Mastery', short: 'Stage 1.3', chapters: [
    { id: 'c1-3-7', name: 'JavaScript Bilkul Shuru Se', topics: [...require('./study/ch150-a.cjs')] },
    { id: 'c1-3-1', name: 'JS Core — The Non-Negotiables', topics: [...require('./study/ch7-a.cjs'), ...require('./study/ch7-b.cjs'), ...require('./study/ch7-c.cjs'), ...require('./study/ch7-d.cjs')] },
    { id: 'c1-3-2', name: 'Arrays & Objects — Daily Tools', topics: [...require('./study/ch8-a.cjs'), ...require('./study/ch8-b.cjs'), ...require('./study/ch8-c.cjs'), ...require('./study/ch8-d.cjs'), ...require('./study/ch8-e.cjs')] },
    { id: 'c1-3-3', name: 'ES6+ Modern JavaScript', topics: [...require('./study/ch9-a.cjs'), ...require('./study/ch9-b.cjs'), ...require('./study/ch9-c.cjs')] },
    { id: 'c1-3-4', name: 'Async JavaScript — Critical', topics: [...require('./study/ch10-a.cjs'), ...require('./study/ch10-b.cjs'), ...require('./study/ch10-c.cjs'), ...require('./study/ch10-d.cjs')] },
    { id: 'c1-3-5', name: 'Prototypes, this & OOP', topics: [...require('./study/ch11-a.cjs')] },
    { id: 'c1-3-6', name: 'JS Essentials — Errors, Timers, Regex & More', topics: [...require('./study/ch11-b.cjs'), ...require('./study/ch11-c.cjs')] },
  ] },
  { id: 's1-4', dir: 'stage-1-4', name: 'Stage 1.4 — DOM, Browser APIs & Tooling', short: 'Stage 1.4', chapters: [
    { id: 'c1-4-1', name: 'DOM Manipulation', topics: [...require('./study/ch12-a.cjs'), ...require('./study/ch12-b.cjs'), ...require('./study/ch12-c.cjs'), ...require('./study/ch12-d.cjs'), ...require('./study/ch12-e.cjs')] },
    { id: 'c1-4-2', name: 'Browser Storage & APIs', topics: [...require('./study/ch13-a.cjs'), ...require('./study/ch13-b.cjs')] },
    { id: 'c1-4-3', name: 'Build Tools, Bundlers & Dev Tooling', topics: [...require('./study/ch14-a.cjs'), ...require('./study/ch14-b.cjs'), ...require('./study/ch14-c.cjs'), ...require('./study/ch14-d.cjs')] },
  ] },
  { id: 's1-5', dir: 'stage-1-5', name: 'Stage 1.5 — React Complete', short: 'Stage 1.5', chapters: [
    { id: 'c1-5-1', name: 'React Fundamentals', topics: [...require('./study/ch15-a.cjs'), ...require('./study/ch15-b.cjs'), ...require('./study/ch15-c.cjs')] },
    { id: 'c1-5-2', name: 'React Hooks — Core', topics: [...require('./study/ch16-a.cjs'), ...require('./study/ch16-b.cjs'), ...require('./study/ch16-c.cjs'), ...require('./study/ch16-d.cjs'), ...require('./study/ch16-e.cjs'), ...require('./study/ch16-f.cjs'), ...require('./study/ch16-g.cjs')] },
    { id: 'c1-5-3', name: 'React Patterns & Architecture', topics: [...require('./study/ch17-a.cjs'), ...require('./study/ch17-b.cjs'), ...require('./study/ch17-c.cjs'), ...require('./study/ch17-d.cjs'), ...require('./study/ch17-e.cjs')] },
    { id: 'c1-5-4', name: 'React Router & State Management', topics: [...require('./study/ch18-a.cjs'), ...require('./study/ch18-b.cjs'), ...require('./study/ch18-c.cjs'), ...require('./study/ch18-d.cjs')] },
    { id: 'c1-5-5', name: 'Next.js — Production React', topics: [...require('./study/ch19-a.cjs'), ...require('./study/ch19-b.cjs'), ...require('./study/ch19-c.cjs'), ...require('./study/ch19-d.cjs'), ...require('./study/ch19-e.cjs'), ...require('./study/ch19-f.cjs')] },
    { id: 'c1-5-6', name: 'TypeScript with React', topics: [...require('./study/ch20-a.cjs'), ...require('./study/ch20-b.cjs'), ...require('./study/ch20-c.cjs'), ...require('./study/ch20-d.cjs')] },
  ] },
  { id: 's1-6', dir: 'stage-1-6', name: 'Stage 1.6 — Production Frontend Engineering', short: 'Stage 1.6', chapters: [
    { id: 'c1-6-1', name: 'Web Performance & Core Web Vitals', topics: [...require('./study/ch21-a.cjs'), ...require('./study/ch21-b.cjs'), ...require('./study/ch21-c.cjs'), ...require('./study/ch21-d.cjs')] },
    { id: 'c1-6-2', name: 'Storybook & Design Systems', topics: [...require('./study/ch22-a.cjs'), ...require('./study/ch22-b.cjs'), ...require('./study/ch22-c.cjs'), ...require('./study/ch22-d.cjs')] },
    { id: 'c1-6-3', name: 'Frontend Testing — Vitest, RTL & Playwright', topics: [...require('./study/ch23-a.cjs'), ...require('./study/ch23-b.cjs'), ...require('./study/ch23-c.cjs'), ...require('./study/ch23-d.cjs')] },
    { id: 'c1-6-4', name: 'UI/UX & Figma Basics', topics: [...require('./study/ch24-a.cjs'), ...require('./study/ch24-b.cjs'), ...require('./study/ch24-c.cjs'), ...require('./study/ch24-d.cjs')] },
    { id: 'c1-6-5', name: 'React Native Overview', topics: [...require('./study/ch25-a.cjs'), ...require('./study/ch25-b.cjs'), ...require('./study/ch25-c.cjs'), ...require('./study/ch25-d.cjs')] },
  ] },
  { id: 's1-7', dir: 'stage-1-7', name: 'Stage 1.7 — TypeScript: Basic to Advanced', short: 'Stage 1.7', chapters: [
    { id: 'c1-7-1', name: 'TypeScript ki Shuruaat', topics: [...require('./study/ch144-a.cjs')] },
    { id: 'c1-7-2', name: 'Core TypeScript', topics: [...require('./study/ch144-b.cjs')] },
    { id: 'c1-7-3', name: 'Advanced Types', topics: [...require('./study/ch144-c.cjs')] },
    { id: 'c1-7-4', name: 'Real Projects me TypeScript', topics: [...require('./study/ch144-d.cjs')] },
  ] },
  { id: 's2-1', dir: 'stage-2-1', name: 'Stage 2.1 — Node.js Runtime', short: 'Stage 2.1', chapters: [
    { id:'c2-1-2', name:'Node.js ki Shuruaat', topics:[...require('./study/ch147-a.cjs')] },
    { id: 'c2-1-1', name: 'Node.js Core', topics: [...require('./study/ch26-a.cjs'), ...require('./study/ch26-b.cjs'), ...require('./study/ch26-c.cjs'), ...require('./study/ch26-d.cjs')] },
    { id:'c2-1-3', name:'Node.js Production Skills', topics:[...require('./study/ch147-b.cjs')] },
  ] },
  { id: 's2-2', dir: 'stage-2-2', name: 'Stage 2.2 — Express.js & REST APIs', short: 'Stage 2.2', chapters: [
    { id: 'c2-2-1', name: 'Express.js Fundamentals', topics: [...require('./study/ch27-a.cjs'), ...require('./study/ch27-b.cjs'), ...require('./study/ch27-c.cjs'), ...require('./study/ch27-d.cjs')] },
    { id: 'c2-2-2', name: 'Authentication & Security', topics: [...require('./study/ch28-a.cjs'), ...require('./study/ch28-b.cjs'), ...require('./study/ch28-c.cjs'), ...require('./study/ch28-d.cjs'), ...require('./study/ch28-e.cjs')] },
    { id: 'c2-2-3', name: 'Advanced API Patterns', topics: [...require('./study/ch29-a.cjs'), ...require('./study/ch29-b.cjs'), ...require('./study/ch29-c.cjs'), ...require('./study/ch29-d.cjs')] },
    { id:'c2-2-4', name:'Express in Real Projects', topics:[...require('./study/ch147-c.cjs')] },
  ] },
  { id: 's2-3', dir: 'stage-2-3', name: 'Stage 2.3 — Testing', short: 'Stage 2.3', chapters: [
    { id: 'c2-3-1', name: 'Backend Testing', topics: [...require('./study/ch30-a.cjs'), ...require('./study/ch30-b.cjs'), ...require('./study/ch30-c.cjs')] },
  ] },
  { id: 's2-4', dir: 'stage-2-4', name: 'Stage 2.4 — DevOps & Deployment', short: 'Stage 2.4', chapters: [
    { id:'c2-4-8', name:'Docker — Start here', topics:require('./study/docker-redis.cjs').dockerStart },
    { id: 'c2-4-1', name: 'Docker & Containers', topics: [...require('./study/ch31-a.cjs'), ...require('./study/ch31-b.cjs')] },
    { id:'c2-4-9', name:'Docker — Advanced', topics:require('./study/docker-redis.cjs').dockerAdv },
    { id: 'c2-4-2', name: 'CI/CD & Cloud Deployment', topics: [...require('./study/ch32-a.cjs'), ...require('./study/ch32-b.cjs'), ...require('./study/ch32-c.cjs')] },
  ] },
  { id: 's2-5', dir: 'stage-2-5', name: 'Stage 2.5 — Production Backend Engineering', short: 'Stage 2.5', chapters: [
    { id: 'c2-5-1', name: 'tRPC & End-to-End Type Safety', topics: [...require('./study/ch33-a.cjs'), ...require('./study/ch33-b.cjs'), ...require('./study/ch33-c.cjs')] },
    { id: 'c2-5-2', name: 'Monorepos — Turborepo & pnpm Workspaces', topics: [...require('./study/ch34-a.cjs'), ...require('./study/ch34-b.cjs'), ...require('./study/ch34-c.cjs')] },
    { id: 'c2-5-3', name: 'Observability — Logging, Metrics & Sentry', topics: [...require('./study/ch35-a.cjs'), ...require('./study/ch35-b.cjs'), ...require('./study/ch35-c.cjs'), ...require('./study/ch35-d.cjs')] },
    { id: 'c2-5-4', name: 'Payments Integration — Razorpay, Cashfree & Stripe', topics: [...require('./study/ch36-a.cjs'), ...require('./study/ch36-b.cjs'), ...require('./study/ch36-c.cjs'), ...require('./study/ch36-d.cjs'), ...require('./study/ch36-e.cjs')] },
    { id: 'c2-5-5', name: 'Background Jobs & Queues — BullMQ', topics: [...require('./study/ch37-a.cjs'), ...require('./study/ch37-b.cjs'), ...require('./study/ch37-c.cjs'), ...require('./study/ch37-d.cjs')] },
    { id: 'c2-5-6', name: 'File Uploads — S3, Cloudinary & Presigned URLs', topics: [...require('./study/ch38-a.cjs'), ...require('./study/ch38-b.cjs'), ...require('./study/ch38-c.cjs'), ...require('./study/ch38-d.cjs')] },
  ] },
  { id: 's3-1', dir: 'stage-3-1', name: 'Stage 3.1 — SQL & PostgreSQL', short: 'Stage 3.1', chapters: [
    { id: 'c3-1-5', name: 'SQL Bilkul Shuru Se', topics: [...require('./study/ch151-a.cjs')] },
    { id: 'c3-1-1', name: 'SQL Foundations', topics: [...require('./study/ch39-a.cjs'), ...require('./study/ch39-b.cjs'), ...require('./study/ch39-c.cjs'), ...require('./study/ch39-d.cjs')] },
    { id: 'c3-1-2', name: 'SQL Joins & Advanced Queries', topics: [...require('./study/ch40-a.cjs'), ...require('./study/ch40-b.cjs'), ...require('./study/ch40-c.cjs')] },
    { id: 'c3-1-3', name: 'PostgreSQL Deep Dive', topics: [...require('./study/ch41-a.cjs'), ...require('./study/ch41-b.cjs'), ...require('./study/ch41-c.cjs'), ...require('./study/ch41-d.cjs')] },
    { id: 'c3-1-4', name: 'ORMs — Prisma & Drizzle', topics: [...require('./study/ch42-a.cjs'), ...require('./study/ch42-b.cjs'), ...require('./study/ch42-c.cjs')] },
    { id: 'c3-1-6', name: 'SQL Advanced & Production', topics: [...require('./study/ch151-b.cjs')] },
  ] },
  { id:'s3-2', dir:'stage-3-2', name:'Stage 3.2 — NoSQL Databases', short:'Stage 3.2', chapters:[
    { id: 'c3-2-3', name: 'MongoDB Bilkul Shuru Se', topics: [...require('./study/ch152-a.cjs')] },
    { id: 'c3-2-1', name: 'MongoDB', topics: [...require('./study/ch43-a.cjs'), ...require('./study/ch43-b.cjs'), ...require('./study/ch43-c.cjs'), ...require('./study/ch43-d.cjs')] },
    { id: 'c3-2-4', name: 'MongoDB Advanced & Production', topics: [...require('./study/ch152-b.cjs')] },
    { id:'c3-2-8', name:'Redis — Start here', topics:require('./study/docker-redis.cjs').redisStart },
    { id: 'c3-2-2', name: 'Redis', topics: [...require('./study/ch44-a.cjs'), ...require('./study/ch44-b.cjs'), ...require('./study/ch44-c.cjs'), ...require('./study/ch44-d.cjs')] },
    { id:'c3-2-9', name:'Redis — Advanced', topics:require('./study/docker-redis.cjs').redisAdv },
  ] },
  { id:'s3-3', dir:'stage-3-3', name:'Stage 3.3 — Database Design & Optimization', short:'Stage 3.3', chapters:[
    { id:'c3-3-1', name:'Schema Design & Performance', topics:[...require('./study/ch45-a.cjs'), ...require('./study/ch45-b.cjs'), ...require('./study/ch45-c.cjs'), ...require('./study/ch45-d.cjs')] },
  ] },
  { id:'s4-1', dir:'stage-4-1', name:'Stage 4.1 — Language Fundamentals', short:'Stage 4.1', chapters:[
    { id:'c4-1-5', name:'DSA — Shuru se (language aur Big-O)', topics:require('./study/dsa-start.cjs').topics },
    { id:'c4-1-3', name:'C++ — Shuru se (Beginner to OOP)', topics:require('./study/cpp-java-start.cjs').cpp },
    { id:'c4-1-1', name:'C++ for Competitive Programming', topics:[...require('./study/ch46-a.cjs'), ...require('./study/ch46-b.cjs'), ...require('./study/ch46-c.cjs'), ...require('./study/ch46-d.cjs')] },
    { id:'c4-1-6', name:'C++ — Advanced', topics:require('./study/cpp-java-adv.cjs').cpp },
    { id:'c4-1-4', name:'Java — Shuru se (Beginner to OOP)', topics:require('./study/cpp-java-start.cjs').java },
    { id:'c4-1-2', name:'Java for DSA & Interviews', topics:[...require('./study/ch47-a.cjs'), ...require('./study/ch47-b.cjs'), ...require('./study/ch47-c.cjs'), ...require('./study/ch47-d.cjs')] },
    { id:'c4-1-7', name:'Java — Advanced', topics:require('./study/cpp-java-adv.cjs').java },
  ] },
  { id:'s4-2', dir:'stage-4-2', name:'Stage 4.2 — Complexity & Core Patterns', short:'Stage 4.2', chapters:[
    { id:'c4-2-1', name:'Time & Space Complexity', topics:[...require('./study/ch48-a.cjs'), ...require('./study/ch48-b.cjs')] },
    { id:'c4-2-2', name:'Two Pointers & Sliding Window', topics:[...require('./study/ch49-a.cjs'), ...require('./study/ch49-b.cjs')] },
    { id:'c4-2-3', name:'Prefix Sum & Difference Array', topics:[...require('./study/ch50-a.cjs'), ...require('./study/ch50-b.cjs')] },
  ] },
  { id:'s4-3', dir:'stage-4-3', name:'Stage 4.3 — Data Structures', short:'Stage 4.3', chapters:[
    { id:'c4-3-1', name:'Arrays & Strings', topics:[...require('./study/ch51-a.cjs'), ...require('./study/ch51-b.cjs'), ...require('./study/ch51-c.cjs')] },
    { id:'c4-3-2', name:'Hash Maps & Sets', topics:[...require('./study/ch52-a.cjs'), ...require('./study/ch52-b.cjs')] },
    { id:'c4-3-3', name:'Stacks & Queues', topics:[...require('./study/ch53-a.cjs'), ...require('./study/ch53-b.cjs'), ...require('./study/ch53-c.cjs')] },
    { id:'c4-3-4', name:'Linked Lists', topics:[...require('./study/ch54-a.cjs'), ...require('./study/ch54-b.cjs'), ...require('./study/ch54-c.cjs'), ...require('./study/ch54-d.cjs')] },
    { id:'c4-3-5', name:'Trees & Binary Search Trees', topics:[...require('./study/ch55-a.cjs'), ...require('./study/ch55-b.cjs'), ...require('./study/ch55-c.cjs'), ...require('./study/ch55-d.cjs')] },
    { id:'c4-3-6', name:'Heaps & Priority Queues', topics:[...require('./study/ch56-a.cjs'), ...require('./study/ch56-b.cjs'), ...require('./study/ch56-c.cjs')] },
    { id:'c4-3-7', name:'Tries & Advanced Structures', topics:[...require('./study/ch57-a.cjs'), ...require('./study/ch57-b.cjs'), ...require('./study/ch57-c.cjs')] },
  ] },
  { id:'s4-4', dir:'stage-4-4', name:'Stage 4.4 — Algorithms', short:'Stage 4.4', chapters:[
    { id:'c4-4-1', name:'Sorting Algorithms', topics:[...require('./study/ch58-a.cjs'), ...require('./study/ch58-b.cjs'), ...require('./study/ch58-c.cjs'), ...require('./study/ch58-d.cjs')] },
    { id:'c4-4-2', name:'Binary Search — All Patterns', topics:[...require('./study/ch59-a.cjs'), ...require('./study/ch59-b.cjs')] },
    { id:'c4-4-3', name:'Recursion & Backtracking', topics:[...require('./study/ch60-a.cjs'), ...require('./study/ch60-b.cjs'), ...require('./study/ch60-c.cjs'), ...require('./study/ch60-d.cjs')] },
    { id:'c4-4-4', name:'Graph Algorithms', topics:[...require('./study/ch61-a.cjs'), ...require('./study/ch61-b.cjs'), ...require('./study/ch61-c.cjs'), ...require('./study/ch61-d.cjs')] },
    { id:'c4-4-5', name:'Dynamic Programming — Complete', topics:[...require('./study/ch62-a.cjs'), ...require('./study/ch62-b.cjs'), ...require('./study/ch62-c.cjs'), ...require('./study/ch62-d.cjs')] },
    { id:'c4-4-6', name:'Greedy Algorithms', topics:[...require('./study/ch63-a.cjs'), ...require('./study/ch63-b.cjs')] },
  ] },
  { id:'s4-5', dir:'stage-4-5', name:'Stage 4.5 — Interview Practice', short:'Stage 4.5', chapters:[
    { id:'c4-5-1', name:'Problem-Solving Framework', topics:[...require('./study/ch64-a.cjs'), ...require('./study/ch64-b.cjs')] },
    { id:'c4-5-2', name:'LeetCode Study Plan', topics:[...require('./study/ch65-a.cjs'), ...require('./study/ch65-b.cjs')] },
  ] },
  { id:'s4-6', dir:'stage-4-6', name:'Stage 4.6 — Advanced Algorithms & Patterns', short:'Stage 4.6', chapters:[
    { id:'c4-6-1', name:'Bit Manipulation', topics:[...require('./study/ch66-a.cjs'), ...require('./study/ch66-b.cjs'), ...require('./study/ch66-c.cjs')] },
    { id:'c4-6-2', name:'Union-Find (DSU)', topics:[...require('./study/ch67-a.cjs'), ...require('./study/ch67-b.cjs'), ...require('./study/ch67-c.cjs'), ...require('./study/ch67-d.cjs')] },
    { id:'c4-6-3', name:'Number Theory & Combinatorics', topics:[...require('./study/ch68-a.cjs'), ...require('./study/ch68-b.cjs'), ...require('./study/ch68-c.cjs'), ...require('./study/ch68-d.cjs')] },
    { id:'c4-6-4', name:'Segment Tree & Fenwick Tree', topics:[...require('./study/ch69-a.cjs'), ...require('./study/ch69-b.cjs'), ...require('./study/ch69-c.cjs'), ...require('./study/ch69-d.cjs')] },
    { id:'c4-6-5', name:'Advanced Graphs — MST, Shortest Paths & SCC', topics:[...require('./study/ch70-a.cjs'), ...require('./study/ch70-b.cjs'), ...require('./study/ch70-c.cjs'), ...require('./study/ch70-d.cjs')] },
    { id:'c4-6-6', name:'Advanced DP — Bitmask, Digit & Tree DP', topics:[...require('./study/ch71-a.cjs'), ...require('./study/ch71-b.cjs'), ...require('./study/ch71-c.cjs'), ...require('./study/ch71-d.cjs')] },
    { id:'c4-6-7', name:'String Algorithms — KMP, Z & Rolling Hash', topics:[...require('./study/ch72-a.cjs'), ...require('./study/ch72-b.cjs'), ...require('./study/ch72-c.cjs'), ...require('./study/ch72-d.cjs')] },
    { id:'c4-6-8', name:'Intervals & Monotonic Stack/Queue Patterns', topics:[...require('./study/ch73-a.cjs'), ...require('./study/ch73-b.cjs'), ...require('./study/ch73-c.cjs'), ...require('./study/ch73-d.cjs')] },
  ] },
  { id:'s5-1', dir:'stage-5-1', name:'Stage 5.1 — Foundations', short:'Stage 5.1', chapters:[
    { id:'c5-1-8', name:'System Design — Start here', topics:require('./study/sd-start.cjs').topics },
    { id:'c5-1-1', name:'Core System Design Concepts', topics:[...require('./study/ch74-a.cjs'), ...require('./study/ch74-b.cjs'), ...require('./study/ch74-c.cjs')] },
    { id:'c5-1-2', name:'Caching Deep Dive', topics:[...require('./study/ch75-a.cjs'), ...require('./study/ch75-b.cjs'), ...require('./study/ch75-c.cjs')] },
    { id:'c5-1-3', name:'Databases in System Design', topics:[...require('./study/ch76-a.cjs'), ...require('./study/ch76-b.cjs')] },
  ] },
  { id:'s5-2', dir:'stage-5-2', name:'Stage 5.2 — Messaging & Real-Time', short:'Stage 5.2', chapters:[
    { id:'c5-2-1', name:'Message Queues & Event Systems', topics:[...require('./study/ch77-a.cjs'), ...require('./study/ch77-b.cjs')] },
    { id:'c5-2-2', name:'Real-Time Systems', topics:[...require('./study/ch78-a.cjs'), ...require('./study/ch78-b.cjs')] },
  ] },
  { id:'s5-3', dir:'stage-5-3', name:'Stage 5.3 — Microservices & Infrastructure', short:'Stage 5.3', chapters:[
    { id:'c5-3-1', name:'Microservices Architecture', topics:[...require('./study/ch79-a.cjs'), ...require('./study/ch79-b.cjs')] },
    { id:'c5-3-2', name:'Kubernetes & Cloud Basics', topics:[...require('./study/ch80-a.cjs'), ...require('./study/ch80-b.cjs')] },
  ] },
  { id:'s5-4', dir:'stage-5-4', name:'Stage 5.4 — System Design Practice', short:'Stage 5.4', chapters:[
    { id:'c5-4-1', name:'Classic System Design Problems', topics:[...require('./study/ch81-a.cjs'), ...require('./study/ch81-b.cjs'), ...require('./study/ch81-c.cjs'), ...require('./study/ch81-d.cjs')] },
  ] },
  { id:'s6-1', dir:'stage-6-1', name:'Stage 6.1 — Resume & Portfolio', short:'Stage 6.1', chapters:[
    { id:'c6-1-1', name:'Resume Crafting', topics:[...require('./study/ch82-a.cjs'), ...require('./study/ch82-b.cjs')] },
    { id:'c6-1-2', name:'Portfolio Website & GitHub', topics:[...require('./study/ch83-a.cjs'), ...require('./study/ch83-b.cjs')] },
  ] },
  { id:'s6-2', dir:'stage-6-2', name:'Stage 6.2 — Interview Skills', short:'Stage 6.2', chapters:[
    { id:'c6-2-1', name:'Technical Interview Preparation', topics:[...require('./study/ch84-a.cjs'), ...require('./study/ch84-b.cjs')] },
    { id:'c6-2-2', name:'Behavioral Interviews', topics:[...require('./study/ch85-a.cjs'), ...require('./study/ch85-b.cjs')] },
    { id:'c6-2-3', name:'Job Search & Negotiation', topics:[...require('./study/ch86-a.cjs'), ...require('./study/ch86-b.cjs'), ...require('./study/ch86-c.cjs')] },
    { id:'c6-2-4', name:'Target Company Preparation', topics:[...require('./study/ch87-a.cjs')] },
  ] },
  { id:'s6-3', dir:'stage-6-3', name:'Stage 6.3 — Full-Stack Capstone Projects', short:'Stage 6.3', chapters:[
    { id:'c6-3-1', name:'Capstone Projects', topics:[...require('./study/ch88-a.cjs'), ...require('./study/ch88-b.cjs'), ...require('./study/ch88-c.cjs')] },
  ] },
  { id:'s6-4', dir:'stage-6-4', name:'Stage 6.4 — Placements, Career & Professional Skills', short:'Stage 6.4', chapters:[
    { id:'c6-4-1', name:'Aptitude & Reasoning for Campus Placements', topics:[...require('./study/ch89-a.cjs'), ...require('./study/ch89-b.cjs'), ...require('./study/ch89-c.cjs')] },
    { id:'c6-4-2', name:'Open Source Contribution Guide', topics:[...require('./study/ch90-a.cjs'), ...require('./study/ch90-b.cjs'), ...require('./study/ch90-c.cjs')] },
    { id:'c6-4-3', name:'Freelancing & Getting Your First Client', topics:[...require('./study/ch91-a.cjs'), ...require('./study/ch91-b.cjs'), ...require('./study/ch91-c.cjs')] },
    { id:'c6-4-4', name:'LinkedIn & Personal Branding', topics:[...require('./study/ch92-a.cjs'), ...require('./study/ch92-b.cjs'), ...require('./study/ch92-c.cjs')] },
    { id:'c6-4-5', name:'Agile, Scrum & Working in a Team', topics:[...require('./study/ch93-a.cjs'), ...require('./study/ch93-b.cjs'), ...require('./study/ch93-c.cjs')] },
  ] },
  { id:'s7-1', dir:'stage-7-1', name:'Stage 7.1 — Operating Systems', short:'Stage 7.1', chapters:[
    { id:'c7-1-1', name:'Processes & Threads', topics:[...require('./study/ch94-a.cjs'), ...require('./study/ch94-b.cjs'), ...require('./study/ch94-c.cjs')] },
    { id:'c7-1-2', name:'CPU Scheduling & Synchronization', topics:[...require('./study/ch95-a.cjs'), ...require('./study/ch95-b.cjs'), ...require('./study/ch95-c.cjs')] },
    { id:'c7-1-3', name:'Deadlocks', topics:[...require('./study/ch96-a.cjs'), ...require('./study/ch96-b.cjs')] },
    { id:'c7-1-4', name:'Memory Management & Virtual Memory', topics:[...require('./study/ch97-a.cjs'), ...require('./study/ch97-b.cjs'), ...require('./study/ch97-c.cjs')] },
    { id:'c7-1-5', name:'File Systems, I/O & Disk Scheduling', topics:[...require('./study/ch98-a.cjs'), ...require('./study/ch98-b.cjs'), ...require('./study/ch98-c.cjs')] },
  ] },
  { id:'s7-2', dir:'stage-7-2', name:'Stage 7.2 — Computer Networks', short:'Stage 7.2', chapters:[
    { id:'c7-2-1', name:'Network Fundamentals & Layered Models', topics:[...require('./study/ch99-a.cjs'), ...require('./study/ch99-b.cjs'), ...require('./study/ch99-c.cjs')] },
    { id:'c7-2-2', name:'IP Addressing, Subnetting & Routing', topics:[...require('./study/ch100-a.cjs'), ...require('./study/ch100-b.cjs'), ...require('./study/ch100-c.cjs')] },
    { id:'c7-2-3', name:'Transport Layer — TCP & UDP', topics:[...require('./study/ch101-a.cjs'), ...require('./study/ch101-b.cjs'), ...require('./study/ch101-c.cjs')] },
    { id:'c7-2-4', name:'Application Layer — DNS, HTTP, HTTPS & TLS', topics:[...require('./study/ch102-a.cjs'), ...require('./study/ch102-b.cjs'), ...require('./study/ch102-c.cjs')] },
    { id:'c7-2-5', name:'Network Security & Troubleshooting', topics:[...require('./study/ch103-a.cjs'), ...require('./study/ch103-b.cjs')] },
  ] },
  { id:'s7-3', dir:'stage-7-3', name:'Stage 7.3 — DBMS Theory', short:'Stage 7.3', chapters:[
    { id:'c7-3-1', name:'DBMS Fundamentals, ER Model & Normalization', topics:[...require('./study/ch104-a.cjs'), ...require('./study/ch104-b.cjs'), ...require('./study/ch104-c.cjs')] },
    { id:'c7-3-2', name:'Transactions & ACID', topics:[...require('./study/ch105-a.cjs'), ...require('./study/ch105-b.cjs'), ...require('./study/ch105-c.cjs')] },
    { id:'c7-3-3', name:'Concurrency Control & Recovery', topics:[...require('./study/ch106-a.cjs'), ...require('./study/ch106-b.cjs'), ...require('./study/ch106-c.cjs')] },
    { id:'c7-3-4', name:'Indexing, Storage & Query Processing', topics:[...require('./study/ch107-a.cjs'), ...require('./study/ch107-b.cjs'), ...require('./study/ch107-c.cjs')] },
    { id:'c7-3-5', name:'SQL vs NoSQL, CAP & Scaling Theory', topics:[...require('./study/ch108-a.cjs'), ...require('./study/ch108-b.cjs'), ...require('./study/ch108-c.cjs')] },
  ] },
  { id:'s7-4', dir:'stage-7-4', name:'Stage 7.4 — Linux & Bash CLI', short:'Stage 7.4', chapters:[
    { id:'c7-4-5', name: 'Terminal ki Shuruaat', topics: [...require('./study/ch145-a.cjs')] },
    { id:'c7-4-1', name:'Linux Basics & Filesystem', topics:[...require('./study/ch109-a.cjs'), ...require('./study/ch109-b.cjs'), ...require('./study/ch109-c.cjs')] },
    { id:'c7-4-2', name:'Text Processing, Pipes & Redirection', topics:[...require('./study/ch110-a.cjs'), ...require('./study/ch110-b.cjs'), ...require('./study/ch110-c.cjs')] },
    { id:'c7-4-3', name:'Bash Scripting & Automation', topics:[...require('./study/ch111-a.cjs'), ...require('./study/ch111-b.cjs'), ...require('./study/ch111-c.cjs')] },
    { id:'c7-4-4', name:'Processes, Services, Networking & Servers on Linux', topics:[...require('./study/ch112-a.cjs'), ...require('./study/ch112-b.cjs'), ...require('./study/ch112-c.cjs')] },
  ] },
  { id:'s7-5', dir:'stage-7-5', name:'Stage 7.5 — Git & GitHub Advanced', short:'Stage 7.5', chapters:[
    { id:'c7-5-4', name: 'Git Basics — Pehla Commit se Pehla Push', topics: [...require('./study/ch146-a.cjs')] },
    { id:'c7-5-1', name:'Git Internals & Branching Strategy', topics:[...require('./study/ch113-a.cjs'), ...require('./study/ch113-b.cjs'), ...require('./study/ch113-c.cjs')] },
    { id:'c7-5-2', name:'Rewriting History & Power Tools', topics:[...require('./study/ch114-a.cjs'), ...require('./study/ch114-b.cjs'), ...require('./study/ch114-c.cjs')] },
    { id:'c7-5-3', name:'GitHub Collaboration & Automation', topics:[...require('./study/ch115-a.cjs'), ...require('./study/ch115-b.cjs'), ...require('./study/ch115-c.cjs')] },
  ] },
  { id:'s8-1', dir:'stage-8-1', name:'Stage 8.1 — OOP Foundations & SOLID', short:'Stage 8.1', chapters:[
    { id:'c8-1-4', name:'OOP Bilkul Shuru Se', topics:[...require('./study/ch160-a.cjs')] },
    { id:'c8-1-1', name:'OOP Pillars & Core Concepts', topics:[...require('./study/ch116-a.cjs'), ...require('./study/ch116-b.cjs'), ...require('./study/ch116-c.cjs')] },
    { id:'c8-1-2', name:'SOLID Principles & Clean Code', topics:[...require('./study/ch117-a.cjs'), ...require('./study/ch117-b.cjs'), ...require('./study/ch117-c.cjs')] },
    { id:'c8-1-3', name:'UML & Design Process for LLD Rounds', topics:[...require('./study/ch118-a.cjs'), ...require('./study/ch118-b.cjs'), ...require('./study/ch118-c.cjs')] },
  ] },
  { id:'s8-2', dir:'stage-8-2', name:'Stage 8.2 — Design Patterns', short:'Stage 8.2', chapters:[
    { id:'c8-2-1', name:'Creational Patterns', topics:[...require('./study/ch119-a.cjs'), ...require('./study/ch119-b.cjs'), ...require('./study/ch119-c.cjs')] },
    { id:'c8-2-2', name:'Behavioural Patterns', topics:[...require('./study/ch120-a.cjs'), ...require('./study/ch120-b.cjs'), ...require('./study/ch120-c.cjs')] },
    { id:'c8-2-3', name:'Structural Patterns', topics:[...require('./study/ch121-a.cjs'), ...require('./study/ch121-b.cjs'), ...require('./study/ch121-c.cjs')] },
  ] },
  { id:'s8-3', dir:'stage-8-3', name:'Stage 8.3 — LLD Problems', short:'Stage 8.3', chapters:[
    { id:'c8-3-1', name:'Classic LLD Problems — Part 1', topics:[...require('./study/ch122-a.cjs'), ...require('./study/ch122-b.cjs'), ...require('./study/ch122-c.cjs')] },
    { id:'c8-3-2', name:'Classic LLD Problems — Part 2', topics:[...require('./study/ch123-a.cjs'), ...require('./study/ch123-b.cjs'), ...require('./study/ch123-c.cjs')] },
    { id:'c8-3-3', name:'Classic LLD Problems — Part 3 (Practice Set)', topics:[...require('./study/ch124-a.cjs'), ...require('./study/ch124-b.cjs'), ...require('./study/ch124-c.cjs')] },
  ] },
  { id:'s9-1', dir:'stage-9-1', name:'Stage 9.1 — LLM Foundations & APIs', short:'Stage 9.1', chapters:[
    { id:'c9-1-3', name:'Gen AI Bilkul Shuru Se', topics:[...require('./study/ch161-a.cjs')] },
    { id:'c9-1-1', name:'How LLMs Work (Developer View)', topics:[...require('./study/ch125-a.cjs'), ...require('./study/ch125-b.cjs'), ...require('./study/ch125-c.cjs')] },
    { id:'c9-1-2', name:'Calling LLM APIs from Node.js & React', topics:[...require('./study/ch126-a.cjs'), ...require('./study/ch126-b.cjs'), ...require('./study/ch126-c.cjs')] },
  ] },
  { id:'s9-2', dir:'stage-9-2', name:'Stage 9.2 — Prompting, Embeddings & RAG', short:'Stage 9.2', chapters:[
    { id:'c9-2-1', name:'Prompt Engineering', topics:[...require('./study/ch127-a.cjs'), ...require('./study/ch127-b.cjs'), ...require('./study/ch127-c.cjs')] },
    { id:'c9-2-2', name:'Embeddings & Vector Databases', topics:[...require('./study/ch128-a.cjs'), ...require('./study/ch128-b.cjs'), ...require('./study/ch128-c.cjs')] },
    { id:'c9-2-3', name:'RAG — Retrieval Augmented Generation', topics:[...require('./study/ch129-a.cjs'), ...require('./study/ch129-b.cjs'), ...require('./study/ch129-c.cjs')] },
  ] },
  { id:'s9-3', dir:'stage-9-3', name:'Stage 9.3 — Agents, Tools & AI Workflow', short:'Stage 9.3', chapters:[
    { id:'c9-3-1', name:'Tool Calling & Agent Basics', topics:[...require('./study/ch130-a.cjs'), ...require('./study/ch130-b.cjs'), ...require('./study/ch130-c.cjs')] },
    { id:'c9-3-2', name:'AI-Assisted Coding Workflow', topics:[...require('./study/ch131-a.cjs'), ...require('./study/ch131-b.cjs'), ...require('./study/ch131-c.cjs')] },
    { id:'c9-3-3', name:'Evaluating & Testing AI Output', topics:[...require('./study/ch132-a.cjs'), ...require('./study/ch132-b.cjs'), ...require('./study/ch132-c.cjs')] },
  ] },
  { id:'s9-4', dir:'stage-9-4', name:'Stage 9.4 — Build & Ship an AI Feature', short:'Stage 9.4', chapters:[
    { id:'c9-4-1', name:'End-to-End AI Feature Project', topics:[...require('./study/ch133-a.cjs'), ...require('./study/ch133-b.cjs'), ...require('./study/ch133-c.cjs')] },
  ] },
  { id:'s10-0', dir:'english-from-zero', name:'Stage 10.0 — English Bilkul Zero Se', short:'Stage 10.0', chapters:[
    { id:'c10-0-1', name:'English Bilkul Zero Se', topics:require('./study/soft-skills.cjs').zero },
  ] },
  { id:'s10-1', dir:'stage-10-1', name:'Stage 10.1 — Sounds & Grammar for Speaking', short:'Stage 10.1', chapters:[
    { id:'c10-1-1', name:'Pronunciation & Sounds', topics:require('./study/ch134-a.cjs') },
    { id:'c10-1-2', name:'Grammar Core — Sentences & Tenses', topics:require('./study/ch135-a.cjs') },
    { id:'c10-1-3', name:'Grammar for Real Conversation — Modals to Prepositions', topics:require('./study/ch136-a.cjs') },
  ] },
  { id:'s10-2', dir:'stage-10-2', name:'Stage 10.2 — Vocabulary & Speaking Patterns', short:'Stage 10.2', chapters:[
    { id:'c10-2-1', name:'Vocabulary System', topics:require('./study/ch137-a.cjs') },
    { id:'c10-2-2', name:'Speaking Patterns & Daily Conversation', topics:require('./study/ch138-a.cjs') },
  ] },
  { id:'s10-3', dir:'stage-10-3', name:'Stage 10.3 — Workplace English', short:'Stage 10.3', chapters:[
    { id:'c10-3-1', name:'Meetings & Discussions', topics:require('./study/ch139-a.cjs') },
    { id:'c10-3-2', name:'Updates, Feedback & Hard Conversations', topics:require('./study/ch140-a.cjs') },
    { id:'c10-3-3', name:'Presentations, Email & Interviews', topics:require('./study/ch141-a.cjs') },
  ] },
  { id:'s10-4', dir:'stage-10-4', name:'Stage 10.4 — Practice System & Fluency', short:'Stage 10.4', chapters:[
    { id:'c10-4-1', name:'Listening, Shadowing & Daily Practice', topics:require('./study/ch142-a.cjs') },
    { id:'c10-4-2', name:'Confidence, Mistakes & the 12-Week Plan', topics:require('./study/ch143-a.cjs') },
  ] },
  { id:'s10-5', dir:'english-grammar-practice', name:'Stage 10.5 — Grammar Practice', short:'Stage 10.5', chapters:[
    { id:'c10-5-1', name:'Grammar Practice', topics:require('./study/soft-skills.cjs').drills },
  ] },
  { id:'s10-6', dir:'english-advanced-speaking', name:'Stage 10.6 — Advanced Speaking', short:'Stage 10.6', chapters:[
    { id:'c10-6-1', name:'Advanced Speaking', topics:require('./study/soft-skills.cjs').advanced },
  ] },
  { id:'s11-1', dir:'stage-11-1', name:'Stage 11.1 — Python Basics', short:'Stage 11.1', chapters:[
    { id:'c11-1-1', name:'Python Bilkul Shuru Se', topics:require('./study/ch162-a.cjs').basics },
  ] },
  { id:'s11-2', dir:'stage-11-2', name:'Stage 11.2 — Advanced Python, DSA, Data & AI', short:'Stage 11.2', chapters:[
    { id:'c11-2-1', name:'Advanced Python aur aage ka raasta', topics:require('./study/ch162-a.cjs').advanced },
  ] },
  { id:'s11-3', dir:'stage-11-3', name:'Stage 11.3 — Concurrency, Regex & Web Frameworks', short:'Stage 11.3', chapters:[
    { id:'c11-3-1', name:'Threads, Processes, Regex, FastAPI aur Django', topics:require('./study/ch163-a.cjs') },
  ] },
  { id:'s12-1', dir:'stage-12-1', name:'Stage 12.1 — DevOps & Cloud Basics', short:'Stage 12.1', chapters:[
    { id:'c12-1-1', name:'DevOps aur Cloud Bilkul Shuru Se', topics:require('./study/ch164-a.cjs').basics },
  ] },
  { id:'s12-2', dir:'stage-12-2', name:'Stage 12.2 — Cloud, Kubernetes, Terraform & SRE', short:'Stage 12.2', chapters:[
    { id:'c12-2-1', name:'Advanced Cloud aur DevOps', topics:require('./study/ch164-a.cjs').advanced },
  ] },
  { id:'s13-1', dir:'quant-basics', name:'Stage 13.1 — Quant Basics', short:'Stage 13.1', chapters:[
    { id:'c13-1-1', name:'Quant Basics', topics:require('./study/apt-maths.cjs').s131 },
  ] },
  { id:'s13-2', dir:'quant-advanced', name:'Stage 13.2 — Quant Advanced', short:'Stage 13.2', chapters:[
    { id:'c13-2-1', name:'Quant Advanced', topics:require('./study/apt-maths.cjs').s132 },
  ] },
  { id:'s13-3', dir:'logical-reasoning', name:'Stage 13.3 — Logical Reasoning', short:'Stage 13.3', chapters:[
    { id:'c13-3-1', name:'Logical Reasoning', topics:require('./study/apt-maths.cjs').s133 },
  ] },
  { id:'s14-1', dir:'maths-foundations', name:'Stage 14.1 — Foundations from Class 10', short:'Stage 14.1', chapters:[
    { id:'c14-1-1', name:'Foundations from Class 10', topics:require('./study/apt-maths.cjs').s141 },
  ] },
  { id:'s14-2', dir:'linear-algebra', name:'Stage 14.2 — Linear Algebra', short:'Stage 14.2', chapters:[
    { id:'c14-2-1', name:'Linear Algebra', topics:require('./study/apt-maths.cjs').s142 },
  ] },
  { id:'s14-3', dir:'calculus', name:'Stage 14.3 — Calculus and Optimization', short:'Stage 14.3', chapters:[
    { id:'c14-3-1', name:'Calculus and Optimization', topics:require('./study/apt-maths.cjs').s143 },
  ] },
  { id:'s14-4', dir:'probability-statistics', name:'Stage 14.4 — Probability and Statistics', short:'Stage 14.4', chapters:[
    { id:'c14-4-1', name:'Probability and Statistics', topics:require('./study/apt-maths.cjs').s144 },
  ] },
  { id:'s15-1', dir:'communication-skills', name:'Stage 15.1 — Communication Skills', short:'Stage 15.1', chapters:[
    { id:'c15-1-1', name:'Communication Skills', topics:require('./study/soft-skills.cjs').comm },
  ] },
  { id:'s15-2', dir:'body-language', name:'Stage 15.2 — Body Language', short:'Stage 15.2', chapters:[
    { id:'c15-2-1', name:'Body Language', topics:require('./study/soft-skills.cjs').body },
  ] },
  { id:'s15-3', dir:'confidence-building', name:'Stage 15.3 — Confidence Building', short:'Stage 15.3', chapters:[
    { id:'c15-3-1', name:'Confidence Building', topics:require('./study/soft-skills.cjs').confidence },
  ] },
  { id:'s16-1', dir:'react-native-basics', name:'Stage 16.1 — React Native Basics', short:'Stage 16.1', chapters:[
    { id:'c16-1-1', name:'React Native Basics', topics:require('./study/react-native.cjs').basics },
  ] },
  { id:'s16-2', dir:'react-native-advanced', name:'Stage 16.2 — React Native Advanced and Publishing', short:'Stage 16.2', chapters:[
    { id:'c16-2-1', name:'React Native Advanced and Publishing', topics:require('./study/react-native.cjs').pro },
  ] },
  { id:'s17-1', dir:'excel-for-data-analysis', name:'Stage 17.1 — Excel and Google Sheets', short:'Stage 17.1', chapters:[
    { id:'c17-1-1', name:'Excel and Google Sheets', topics:require('./study/data-analytics.cjs').excel },
  ] },
  { id:'s17-2', dir:'pandas-data-cleaning', name:'Stage 17.2 — pandas and Data Cleaning', short:'Stage 17.2', chapters:[
    { id:'c17-2-1', name:'pandas and Data Cleaning', topics:require('./study/data-analytics.cjs').pandas },
  ] },
  { id:'s17-3', dir:'data-visualization', name:'Stage 17.3 — Data Visualization', short:'Stage 17.3', chapters:[
    { id:'c17-3-1', name:'Data Visualization', topics:require('./study/data-analytics.cjs').viz },
  ] },
  { id:'s17-4', dir:'power-bi', name:'Stage 17.4 — Power BI', short:'Stage 17.4', chapters:[
    { id:'c17-4-1', name:'Power BI', topics:require('./study/data-analytics.cjs').bi },
  ] },
  { id:'s17-5', dir:'business-analytics-projects', name:'Stage 17.5 — Business Analytics, Projects and Interview', short:'Stage 17.5', chapters:[
    { id:'c17-5-1', name:'Business Analytics, Projects and Interview', topics:require('./study/data-analytics.cjs').biz },
  ] },
  { id:'s17-6', dir:'advanced-analytics', name:'Stage 17.6 — Advanced Analytics', short:'Stage 17.6', chapters:[
    { id:'c17-6-1', name:'Advanced Analytics', topics:require('./study/data-analytics.cjs').adv },
  ] },
];

// Keyword folder names for SEO-friendly URLs: /study/<subject>/<topic>/
const STUDY_SLUGS = require('../src/config/studySlugs.json');
STAGES.forEach((s) => { if (!STUDY_SLUGS[s.id]) throw new Error('Add ' + s.id + ' to src/config/studySlugs.json'); s.dir = STUDY_SLUGS[s.id]; });

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = (s) => esc(s).replace(/@@(.+?)@@|\[\[(.+?)\]\](?!\])/g, (m, a, b) => '<code>' + (a !== undefined ? a : b) + '</code>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const write = (p, c) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, c); };

const CSS = `:root{--bg:#07090f;--bg2:#0c0f1a;--bg3:#111827;--bg4:#1a2235;--fg:#e8edf5;--muted:#9aa9bd;--accent:#3de8b0;--accent-ink:#04120c;--amber:#f4a942;--red:#f56565;--blue:#5ba4f5;--purple:#9d7cf5;--border:rgba(255,255,255,.1);--code:#0a0e18;--shadow:0 10px 30px rgba(0,0,0,.35);color-scheme:dark}
[data-theme=light]{--bg:#f3f5f9;--bg2:#fff;--bg3:#eef1f8;--bg4:#e2e7f3;--fg:#0c1220;--muted:#475a70;--accent:#00805b;--accent-ink:#fff;--amber:#a85d00;--red:#c01f1f;--blue:#1d4ed8;--purple:#6d28d9;--border:rgba(0,0,0,.12);--code:#f6f8fc;--shadow:0 8px 24px rgba(20,30,60,.08);color-scheme:light}
*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{font-family:'DM Sans',system-ui,sans-serif;background:var(--bg);color:var(--fg);line-height:1.75;font-size:clamp(16px,1.2vw + 13px,18px);overflow-x:hidden}
.ic{width:1.15em;height:1.15em;flex:none;vertical-align:-.2em}
.skip{position:absolute;left:-9999px}.skip:focus{left:10px;top:10px;background:var(--accent);color:var(--accent-ink);padding:8px 14px;border-radius:8px;z-index:99}
a{color:var(--accent)}a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid var(--amber);outline-offset:3px;border-radius:8px}
.site{position:sticky;top:0;z-index:20;background:color-mix(in srgb,var(--bg2) 92%,transparent);backdrop-filter:blur(10px);border-bottom:1px solid var(--border)}
.site-in{max-width:1080px;margin:0 auto;display:flex;align-items:center;gap:10px 16px;padding:8px 16px;flex-wrap:wrap}
.logo{display:flex;align-items:center;gap:9px;font:800 1.15rem 'Bricolage Grotesque',system-ui,sans-serif;color:var(--fg);text-decoration:none}
.logo svg{width:30px;height:30px}
.links{display:flex;gap:4px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}.links::-webkit-scrollbar{display:none}
.links a{display:inline-flex;align-items:center;gap:7px;white-space:nowrap;text-decoration:none;color:var(--muted);padding:8px 12px;border-radius:10px;font-size:.88rem;font-weight:500}
.links a:hover{background:var(--bg3);color:var(--fg)}.links a.on{color:var(--accent);background:color-mix(in srgb,var(--accent) 12%,transparent)}
.icbtn{display:inline-grid;place-items:center;width:42px;height:42px;border-radius:12px;border:1px solid var(--border);background:var(--bg3);color:var(--fg);cursor:pointer}
.t-sun{display:none}[data-theme=light] .t-sun{display:inline}[data-theme=light] .t-moon{display:none}
@media (max-width:760px){.links{order:3;flex-basis:100%;padding-bottom:2px}.site-in{padding:8px 12px}.logo{flex:1}}
.bar{height:4px;background:var(--bg4)}.bar i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--blue))}
.wrap{max-width:820px;margin:0 auto;padding:0 16px}
.crumbs{max-width:820px;margin:0 auto;padding:16px 16px 0}.crumbs ol{display:flex;flex-wrap:wrap;gap:4px 2px;list-style:none;font-size:.82rem;color:var(--muted);align-items:center}
.crumbs li{display:inline-flex;align-items:center;gap:2px;min-width:0}.crumbs li+li::before{content:'';width:14px;height:14px;margin:0 2px;background:currentColor;opacity:.5;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9 18 6-6-6-6'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9 18 6-6-6-6'/%3E%3C/svg%3E") center/contain no-repeat}
.crumbs a{display:inline-flex;align-items:center;gap:5px;color:var(--muted);text-decoration:none;padding:3px 6px;border-radius:7px}.crumbs a:hover{color:var(--accent);background:var(--bg3)}
.crumbs [aria-current]{color:var(--fg);font-weight:600;padding:3px 6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:58vw}
main{max-width:820px;margin:0 auto;padding:18px 16px 56px}
.hero{display:flex;gap:16px;align-items:flex-start;margin:6px 0 14px}
.badge{flex:none;width:clamp(52px,9vw,68px);height:clamp(52px,9vw,68px);border-radius:18px;display:grid;place-items:center;color:var(--accent-ink);background:linear-gradient(135deg,var(--accent),var(--blue));box-shadow:0 8px 22px rgba(61,232,176,.25)}
.badge .ic{width:56%;height:56%}
h1{font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:clamp(1.65rem,5.2vw,2.5rem);line-height:1.2;overflow-wrap:anywhere}
h2{display:flex;align-items:center;gap:10px;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:clamp(1.15rem,3vw,1.4rem);margin:0 0 12px;line-height:1.3}
h2 .ic{color:var(--accent)}h3{font-size:1.05rem;margin:14px 0 6px}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 20px}.chip{display:inline-flex;align-items:center;gap:6px;font-size:.78rem;padding:4px 12px;border-radius:99px;border:1px solid var(--border);background:var(--bg3);color:var(--muted)}
.card{background:var(--bg2);border:1px solid var(--border);border-radius:18px;padding:clamp(16px,3vw,24px);margin-bottom:16px;box-shadow:var(--shadow);overflow-wrap:anywhere}
.story{border-left:5px solid var(--amber)}.story h2 .ic{color:var(--amber)}
.warn{border-left:5px solid var(--red)}.warn h2 .ic{color:var(--red)}.ok{border-left:5px solid var(--accent)}
.deep{border-left:5px solid var(--purple)}.deep h2 .ic{color:var(--purple)}.deep h3{color:var(--fg)}.deep p+h3{margin-top:18px}
ul.pts{padding-left:22px}ul.pts li{margin:10px 0}
code{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:.86em;background:var(--bg4);padding:2px 7px;border-radius:6px;overflow-wrap:anywhere}
pre{font-family:'JetBrains Mono',ui-monospace,monospace;font-size:clamp(.74rem,2.4vw,.84rem);line-height:1.65;background:var(--code);border:1px solid var(--border);border-radius:12px;padding:14px;overflow-x:auto;white-space:pre;-webkit-overflow-scrolling:touch;tab-size:2}
pre code{background:none;padding:0;font-size:inherit;overflow-wrap:normal}
iframe{display:block;width:100%;height:clamp(230px,52vw,330px);border:1px solid var(--border);border-radius:12px;background:#fff;margin-top:8px}
.lbl{font-size:.74rem;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;margin:14px 0 6px;font-weight:700}
.note{display:flex;gap:9px;color:var(--muted);font-size:.9rem;margin-top:12px;align-items:flex-start}.note .ic{margin-top:.3em;color:var(--amber)}
.tw{overflow-x:auto;border:1px solid var(--border);border-radius:12px;-webkit-overflow-scrolling:touch}
table{border-collapse:collapse;width:100%;font-size:.92rem;min-width:420px}caption{caption-side:top;text-align:left;font-weight:700;padding:12px 14px;background:var(--bg3)}
th,td{padding:10px 14px;text-align:left;vertical-align:top;border-top:1px solid var(--border)}thead th{background:var(--bg4);font-size:.8rem;text-transform:uppercase;letter-spacing:.05em;color:var(--muted)}tbody th{font-weight:700}
@media (max-width:640px){table{min-width:0}thead{position:absolute;left:-9999px}tr{display:block;border-top:1px solid var(--border);padding:8px 0}th,td{display:block;border:0;padding:5px 14px}td[data-l]::before,th[data-l]::before{content:attr(data-l);display:block;font-size:.7rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted);font-weight:700}}
.x{display:grid;grid-template-columns:1fr 1fr;gap:14px}@media (max-width:720px){.x{grid-template-columns:1fr}}
.x h3{display:flex;align-items:center;gap:8px;margin:0 0 8px}.x .ic{color:var(--blue)}.x ul{list-style:none;display:grid;gap:8px}
.x a,.x .soon{display:block;text-decoration:none;color:var(--fg);background:var(--bg3);border:1px solid var(--border);border-radius:12px;padding:10px 12px;font-size:.92rem;line-height:1.5}.x a:hover{border-color:var(--accent)}
.x b{display:block}.x small{display:block;color:var(--muted);font-size:.82rem}.x .soon{border-style:dashed}.x .soon em{font-style:normal;font-size:.68rem;color:var(--amber);text-transform:uppercase;letter-spacing:.08em;font-weight:700}
details{background:var(--bg3);border:1px solid var(--border);border-radius:12px;padding:12px 16px;margin-top:10px}summary{cursor:pointer;font-weight:600;min-height:28px}details p{margin-top:8px;color:var(--accent)}
.can{list-style:none;padding:0}.can li{display:flex;gap:10px;margin:8px 0}.can .ic{color:var(--accent);margin-top:.28em}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:48px;background:var(--accent);color:var(--accent-ink);border:0;border-radius:12px;padding:12px 22px;font:700 1rem 'DM Sans',system-ui,sans-serif;cursor:pointer;text-decoration:none;margin:10px 0 4px;max-width:100%;text-align:center}
.btn.done{background:var(--bg4);color:var(--accent);border:1px solid var(--accent)}
.nav{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:22px}@media (max-width:600px){.nav{grid-template-columns:1fr}}
.nav a{display:flex;flex-direction:column;gap:2px;text-decoration:none;color:var(--fg);background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:14px 16px;font-size:.92rem}.nav a:hover{border-color:var(--accent)}.nav small{display:flex;align-items:center;gap:6px;color:var(--muted)}.nav .nx{text-align:right;align-items:flex-end}.nav .nx small{flex-direction:row-reverse}
.hub h2{margin-top:24px}.row{display:flex;gap:12px;align-items:center;padding:12px 14px;border:1px solid var(--border);border-radius:14px;margin:8px 0;background:var(--bg2);text-decoration:none;color:var(--fg)}.row:hover{border-color:var(--accent)}.row .n{font-family:'JetBrains Mono',monospace;color:var(--muted);min-width:2em;font-size:.85rem}.row .ti{color:var(--accent);display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:var(--bg4);flex:none}.row .t{flex:1;min-width:0}.row .d{display:none;color:var(--accent)}.row.is-done .d{display:inline}
.foot{border-top:1px solid var(--border);background:var(--bg2);margin-top:20px}.foot-in{max-width:1080px;margin:0 auto;padding:28px 16px;display:grid;grid-template-columns:1.4fr repeat(3,1fr);gap:22px}
@media (max-width:820px){.foot-in{grid-template-columns:1fr 1fr}}@media (max-width:480px){.foot-in{grid-template-columns:1fr}}
.foot h4{font-size:.75rem;text-transform:uppercase;letter-spacing:.09em;color:var(--muted);margin-bottom:8px}.foot ul{list-style:none;display:grid;gap:2px}.foot a{display:inline-flex;gap:8px;align-items:center;color:var(--fg);text-decoration:none;padding:5px 0;font-size:.92rem}.foot a:hover{color:var(--accent)}.foot p{color:var(--muted);font-size:.88rem}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important;animation:none!important}}
.udd{position:static}.udd>summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:7px;padding:8px 12px;border-radius:10px;color:var(--muted);font-size:.88rem;font-weight:500;min-height:42px}.udd>summary::-webkit-details-marker{display:none}.udd>summary:hover,.udd[open]>summary{background:var(--bg3);color:var(--fg)}
.udd-c{width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-2px);opacity:.7}.udd[open] .udd-c{transform:rotate(-135deg)}
.site-in{position:relative}.udd-panel{position:absolute;left:0;right:0;top:100%;margin:6px 12px 0;background:var(--bg2);border:1px solid var(--border);border-radius:16px;box-shadow:var(--shadow);padding:14px 16px 18px;max-height:calc(100vh - 90px);overflow-y:auto}
.udd-head{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid var(--border)}.udd-head a{text-decoration:none;font-weight:700;font-size:.86rem;background:color-mix(in srgb,var(--accent) 14%,transparent);padding:6px 12px;border-radius:99px}
.udd-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px 20px}@media (max-width:900px){.udd-grid{grid-template-columns:repeat(2,1fr)}}@media (max-width:560px){.udd-grid{grid-template-columns:1fr}}
.udd-unit ul{list-style:none;margin:4px 0 0}.udd-unit a{display:block;text-decoration:none;color:var(--muted);padding:5px 8px;border-radius:8px;font-size:.84rem;line-height:1.4}.udd-unit a:hover{color:var(--fg);background:var(--bg3)}
.udd-unit a.udd-t{color:var(--fg);font-weight:700;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:.95rem;border-left:3px solid var(--uc);border-radius:0 8px 8px 0}.udd-t b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:6px;background:color-mix(in srgb,var(--uc) 20%,transparent);color:var(--uc);font:700 .72rem 'JetBrains Mono',monospace;margin-right:7px}.udd-unit i{font-style:normal;color:var(--uc);font-family:'JetBrains Mono',monospace;font-size:.74rem}

.row{min-width:0}.row .t{min-width:0;overflow-wrap:anywhere}.row .sub{display:block;font-size:.78rem;color:var(--muted);font-weight:400}.soonrow{opacity:.72;border-style:dashed}
@media print{.site,.foot,.nav,.btn,.crumbs{display:none}}`;
const JS = `(function(){
var S='devpath-v3',T='coodley-study-theme',b=document.body;
try{var th=localStorage.getItem(T);if(th)document.documentElement.setAttribute('data-theme',th)}catch(e){}
function get(){try{return JSON.parse(localStorage.getItem(S)||'{}')}catch(e){return{}}}
var tg=document.getElementById('theme');
if(tg)tg.addEventListener('click',function(){var n=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem(T,n)}catch(e){}});
var done=document.getElementById('done'),tx=document.getElementById('done-txt');
if(done){var k='t-'+b.dataset.ch+'-'+b.dataset.ti;
 function paint(){var d=get()[k];tx.textContent=d?'Tracker me DONE hai (hatane ke liye dobara dabao)':'Maine samajh liya — tracker me tick lagao';done.classList.toggle('done',!!d)}
 paint();
 done.addEventListener('click',function(){var d=get();if(d[k])delete d[k];else d[k]=Date.now();try{localStorage.setItem(S,JSON.stringify(d))}catch(e){}paint()});}
var rows=document.querySelectorAll('.row[data-k]'),n=0;rows.forEach(function(r){if(get()[r.dataset.k]){r.classList.add('is-done');n++}});
var c=document.getElementById('count');if(c)c.textContent=n+' / '+rows.length+' topics poore';
})();`;
const FONTS = '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700;800&family=DM+Sans:wght@400;500;700&family=JetBrains+Mono&display=swap">';
const LOGO = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#07090f"/><path d="M42 22.5A14 14 0 1 0 42 41.5" fill="none" stroke="#3de8b0" stroke-width="7" stroke-linecap="round"/></svg>`;
const NAV = [['home', 'Home', '/'], ['book', 'Courses', '/learn/'], ['compass', 'Roadmap', '/learn/roadmap/'], ['cap', 'Reading Material', '/study/'], ['trend', 'Progress Tracker', '/tools/progress-tracker/'], ['tool', 'Tools', '/tools/'], ['users', 'Community', '/community/']];
// Unit slugs/names for breadcrumbs (must match src/config/syllabusMeta.js).
// Guided project, screen chitra aur extra detail.
const SHOTS = require('./study/shots.cjs');
const PROJECT = require('./study/guided-project.cjs');
STAGES.find((s) => s.id === 's17-4').chapters.push({ id: 'c17-4-2', name: 'Guided Project: Raw Data se Dashboard', topics: PROJECT.topics });
Object.entries({ ...require('./study/da-deep.cjs'), ...PROJECT.deep }).forEach(([k, d]) => { const x = EXTRAS[k] || { before: [], after: [] }; EXTRAS[k] = { ...x, deep: [...(x.deep || []), ...d] }; });
const shotsFor = (slug) => PROJECT.shots[slug] || SHOTS[slug] || [];

const UNITS = { 17: ['Unit 17 — Data Analytics', 'data-analytics'], 16: ['Unit 16 — React Native', 'react-native'], 15: ['Unit 15 — Communication & Confidence', 'communication-confidence'], 13: ['Unit 13 — Aptitude & Reasoning', 'aptitude-reasoning'], 14: ['Unit 14 — Maths for AI & Data', 'maths-for-ai-data'], 1: ['Unit 1 — Frontend', 'frontend'], 2: ['Unit 2 — Backend', 'backend'], 3: ['Unit 3 — Databases', 'databases'], 4: ['Unit 4 — DSA (C++ & Java)', 'dsa'], 5: ['Unit 5 — System Design', 'system-design'], 6: ['Unit 6 — Job Preparation', 'job-preparation'], 7: ['Unit 7 — CS Fundamentals', 'cs-fundamentals'], 8: ['Unit 8 — OOP & Low Level Design', 'oop-lld'], 9: ['Unit 9 — AI for Developers', 'ai-for-developers'], 10: ['Unit 10 — English for Work', 'english-for-work'], 11: ['Unit 11 — Python Programming', 'python'], 12: ['Unit 12 — DevOps & Cloud', 'devops-cloud'] };
const unitCrumb = (st) => { const u = UNITS[st.id.slice(1).split('-')[0]]; return [u[0], `/learn/roadmap/${u[1]}/`, 'layers']; };

// Units dropdown for the study header — data comes from src/config/syllabusNav.js (auto-generated).
const UNIT_NAV = (() => { try { const s = fs.readFileSync(path.join(ROOT, 'src', 'config', 'syllabusNav.js'), 'utf8'); return JSON.parse(s.slice(s.indexOf('['), s.lastIndexOf(']') + 1)); } catch (e) { return []; } })();
const UCOL = { green: '#3de8b0', blue: '#5ba4f5', yellow: '#f4b942', purple: '#a87cf5', orange: '#fb923c', pink: '#f472b6', teal: '#2dd4bf' };
const unitsMenu = () => `<details class="udd"><summary>${ic('layers')}Units<span class="udd-c" aria-hidden="true"></span></summary><div class="udd-panel"><div class="udd-head"><a href="/learn/roadmap/">Full Roadmap</a><a href="/study/">Reading Material</a></div><div class="udd-grid">${UNIT_NAV.map((u) => `<div class="udd-unit" style="--uc:${UCOL[u.color]}"><a class="udd-t" href="${u.href}"><b>${u.n}</b>${esc(u.label)}</a><ul>${u.stages.map((s) => `<li><a href="${s.href}"><i>${esc(s.num)}</i> ${esc(s.name)}</a></li>`).join('')}</ul></div>`).join('')}</div></div></details>`;
const header = (active) => `${SPRITE}<a class="skip" href="#main">Seedha content par jao</a>
<header class="site"><div class="site-in"><a class="logo" href="/" aria-label="Coodley home">${LOGO}Coodley</a>
<nav class="links" aria-label="Important links">${NAV.map(([i, l, h]) => `<a href="${h}"${h === active ? ' class="on" aria-current="page"' : ''}>${ic(i)}${l}</a>`).join('')}</nav>
${unitsMenu()}
<button id="theme" class="icbtn" type="button" aria-label="Dark / Light badlo">${ic('moon', 't-moon')}${ic('sun', 't-sun')}</button></div></header>`;
const footer = () => `<footer class="foot"><div class="foot-in">
<div><a class="logo" href="/">${LOGO}Coodley</a><p style="margin-top:10px">India ka free, honest full-stack + DSA learning platform. Bilkul shuru se, simple Hinglish me.</p></div>
<div><h4>Learn</h4><ul><li><a href="/learn/">${ic('book')}All Courses</a></li><li><a href="/learn/roadmap/">${ic('compass')}Full Roadmap (10 Units)</a></li><li><a href="/study/">${ic('cap')}Reading Material</a></li><li><a href="/learn/roadmap/frontend/">${ic('monitor')}Unit 1 — Frontend</a></li><li><a href="/learn/roadmap/backend/">${ic('cpu')}Unit 2 — Backend</a></li><li><a href="/learn/roadmap/databases/">${ic('box')}Unit 3 — Databases</a></li></ul></div>
<div><h4>More Units</h4><ul><li><a href="/learn/roadmap/dsa/">${ic('braces')}Unit 4 — DSA</a></li><li><a href="/learn/roadmap/system-design/">${ic('layout')}Unit 5 — System Design</a></li><li><a href="/learn/roadmap/job-preparation/">${ic('target')}Unit 6 — Job Prep</a></li><li><a href="/learn/roadmap/cs-fundamentals/">${ic('cpu')}Unit 7 — CS Fundamentals</a></li><li><a href="/learn/roadmap/oop-lld/">${ic('layers')}Unit 8 — OOP &amp; LLD</a></li><li><a href="/learn/roadmap/ai-for-developers/">${ic('sparkles')}Unit 9 — AI for Developers</a></li><li><a href="/learn/roadmap/english-for-work/">${ic('mic')}Unit 10 — English for Work</a></li></ul></div>
<div><h4>Coodley</h4><ul><li><a href="/tools/progress-tracker/">${ic('trend')}Progress Tracker</a></li><li><a href="/tools/">${ic('tool')}Free Tools</a></li><li><a href="/community/">${ic('users')}Community</a></li><li><a href="/about/">${ic('smile')}About</a></li><li><a href="/contact/">${ic('mail')}Contact</a></li><li><a href="/support/">${ic('heart')}Support</a></li><li><a href="/legal/privacy/">${ic('lock')}Privacy</a></li><li><a href="/legal/sitemap/">${ic('map')}Sitemap</a></li></ul></div>
</div></footer>`;
const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items.map(([l, h, i], k) => k === items.length - 1 ? `<li><span aria-current="page">${esc(l)}</span></li>` : `<li><a href="${h}">${i ? ic(i) : ''}${esc(l)}</a></li>`).join('')}</ol></nav>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([l, h], k) => ({ '@type': 'ListItem', position: k + 1, name: l, ...(k < items.length - 1 ? { item: 'https://coodley.in' + h } : {}) })) }).replace(/</g, '\\u003c')}</script>`;
const head = (title, desc, canon) => `<!DOCTYPE html>
<html lang="hi" data-theme="dark"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)} | Coodley</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="https://coodley.in${canon}"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="${esc(title)} | Coodley"><meta property="og:description" content="${esc(desc)}"><meta name="twitter:card" content="summary">
${FONTS}<link rel="stylesheet" href="/study/study.css"></head>`;
const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><symbol id="s-layout" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></symbol><symbol id="s-blocks" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></symbol><symbol id="s-type" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7V4h16v3M9 20h6M12 4v16"/></symbol><symbol id="s-list" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></symbol><symbol id="s-link" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></symbol><symbol id="s-image" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/></symbol><symbol id="s-formInput" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h.01M10 12h4"/></symbol><symbol id="s-tag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2 2 0 0 0 2.82 0l7.18-7.18a2 2 0 0 0 0-2.82z"/><circle cx="7.5" cy="7.5" r="1.5"/></symbol><symbol id="s-tag2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z"/><path d="M8 9h8M8 13h8M8 17h5"/></symbol><symbol id="s-checkSquare" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 11 3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></symbol><symbol id="s-table" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/></symbol><symbol id="s-film" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.2"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/></symbol><symbol id="s-atSign" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/></symbol><symbol id="s-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></symbol><symbol id="s-cpu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></symbol><symbol id="s-cube" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></symbol><symbol id="s-wrench" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/></symbol><symbol id="s-heart" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/></symbol><symbol id="s-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></symbol><symbol id="s-sliders" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></symbol><symbol id="s-keyboard" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/></symbol><symbol id="s-scan" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><rect x="7" y="7" width="10" height="10" rx="1"/></symbol><symbol id="s-contrast" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/></symbol><symbol id="s-map" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/></symbol><symbol id="s-volume" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></symbol><symbol id="s-headphones" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2zM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2z"/></symbol><symbol id="s-clipboard" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></symbol><symbol id="s-activity" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></symbol><symbol id="s-mic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/></symbol><symbol id="s-book" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></symbol><symbol id="s-bulb" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/></symbol><symbol id="s-warn" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3z"/><path d="M12 9v4M12 17h.01"/></symbol><symbol id="s-help" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/></symbol><symbol id="s-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></symbol><symbol id="s-target" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></symbol><symbol id="s-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol><symbol id="s-eye" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol><symbol id="s-smile" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></symbol><symbol id="s-sparkles" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17v4M17 19h4"/></symbol><symbol id="s-home" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></symbol><symbol id="s-left" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></symbol><symbol id="s-right" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></symbol><symbol id="s-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></symbol><symbol id="s-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></symbol><symbol id="s-cap" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6"/></symbol><symbol id="s-layers" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/></symbol><symbol id="s-history" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/></symbol><symbol id="s-ffwd" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m13 19 9-7-9-7zM2 19l9-7-9-7z"/></symbol><symbol id="s-columns" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 3v18"/></symbol><symbol id="s-search" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol><symbol id="s-compass" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m16.24 7.76-1.8 5.4a2 2 0 0 1-1.27 1.27L7.76 16.24l1.8-5.4a2 2 0 0 1 1.27-1.27z"/></symbol><symbol id="s-trend" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="m7 14 4-4 4 4 5-6"/></symbol><symbol id="s-tool" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/></symbol><symbol id="s-users" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></symbol><symbol id="s-clock2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol><symbol id="s-code" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></symbol><symbol id="s-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></symbol><symbol id="s-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></symbol><symbol id="s-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></symbol>/*MORE_ICONS*/<symbol id="s-move" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20"/></symbol><symbol id="s-box" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><rect x="8" y="8" width="8" height="8" rx="1"/></symbol><symbol id="s-hash" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></symbol><symbol id="s-branch" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3v12"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/></symbol><symbol id="s-pointer" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m4 4 7.07 17 2.51-7.39L21 11.07z"/></symbol><symbol id="s-copy" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></symbol><symbol id="s-ruler" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="8" width="20" height="8" rx="1"/><path d="M6 8v4M10 8v3M14 8v4M18 8v3"/></symbol><symbol id="s-palette" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r=".6"/><circle cx="17.5" cy="10.5" r=".6"/><circle cx="8.5" cy="7.5" r=".6"/><circle cx="6.5" cy="12.5" r=".6"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.5-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16c3.3 0 6-2.7 6-6 0-4.9-4.5-8.6-10-8.6z"/></symbol><symbol id="s-alignLeft" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 6H3M15 12H3M17 18H3"/></symbol><symbol id="s-frame" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 6H2M22 18H2M6 2v20M18 2v20"/></symbol><symbol id="s-droplet" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></symbol><symbol id="s-variable" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21s-4-3-4-9 4-9 4-9M16 3s4 3 4 9-4 9-4 9M15 9l-6 6M9 9l6 6"/></symbol><symbol id="s-zap" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9z"/></symbol><symbol id="s-rotate" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></symbol><symbol id="s-maximize" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/></symbol><symbol id="s-filter" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 3H2l8 9.46V19l4 2v-8.54z"/></symbol><symbol id="s-calc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h8"/></symbol><symbol id="s-scroll" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h12a2 2 0 0 0 2-2v-2H10v2a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v3h4"/><path d="M19 17V5a2 2 0 0 0-2-2H4"/></symbol><symbol id="s-toggle" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="5" width="22" height="14" rx="7"/><circle cx="16" cy="12" r="3"/></symbol><symbol id="s-grid" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></symbol><symbol id="s-flex" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="4" height="16" rx="1"/><rect x="10" y="4" width="4" height="10" rx="1"/><rect x="17" y="4" width="4" height="13" rx="1"/></symbol><symbol id="s-align" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3v18"/><rect x="7" y="6" width="13" height="4" rx="1"/><rect x="7" y="14" width="8" height="4" rx="1"/></symbol><symbol id="s-wrap" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h14a3 3 0 0 1 0 6H6"/><path d="m9 9-3 3 3 3"/><path d="M3 18h7"/></symbol><symbol id="s-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></symbol><symbol id="s-monitor" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></symbol><symbol id="s-printer" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/></symbol><symbol id="s-braces" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M16 3h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1"/></symbol><symbol id="s-swap" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/></symbol><symbol id="s-ban" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m5.7 5.7 12.6 12.6"/></symbol><symbol id="s-quote" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h6v6H7a3 3 0 0 0 3 3M14 6h6v6h-3a3 3 0 0 0 3 3"/></symbol><symbol id="s-repeat" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/></symbol><symbol id="s-fx" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H7a3 3 0 0 0-3 3M4 12h8M8 12v6a2 2 0 0 1-2 2M15 10l5 8M20 10l-5 8"/></symbol><symbol id="s-package" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/></symbol></svg>`;
const ic = (n, cls = '') => `<svg class="ic ${cls}" aria-hidden="true" focusable="false"><use href="#s-${n}"/></svg>`;
const flat = [];
STAGES.forEach((st) => st.chapters.forEach((ch) => ch.topics.forEach((t) => flat.push({ st, ch, t }))));
const url = (st, t) => `/study/${st.dir}/${t.slug}/`;
const links = {};
flat.forEach(({ st, ch, t }) => { links[`${ch.id}-${t.i}`] = url(st, t); });

const xref = (st, list, none) => list.length ? `<ul>${list.map(([r, why]) => {
  if (r[0] === '~') return `<li><div class="soon"><b>${esc(r.slice(1))}</b><small>${fmt(why)}</small><em>Aane wala</em></div></li>`;
  const x = flat.find((o) => o.t.slug === r);
  if (!x) throw new Error('Unknown slug in extras: ' + r);
  return `<li><a href="${url(x.st, x.t)}"><b>${esc(x.t.title)}</b><small>${fmt(why)}</small></a></li>`;
}).join('')}</ul>` : `<p class="note">${none}</p>`;
const lbl = (h) => esc(String(h).replace(/\[\[|\]\]|@@/g, ''));
const compare = (c) => `<div class="tw"><table><caption>${fmt(c.title)}</caption><thead><tr>${c.head.map((h) => `<th scope="col">${fmt(h)}</th>`).join('')}</tr></thead><tbody>${c.rows.map((r) => `<tr>${r.map((v, k) => k === 0 ? `<th scope="row" data-l="${lbl(c.head[0] || 'Baat')}">${fmt(v)}</th>` : `<td data-l="${lbl(c.head[k])}">${fmt(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

function topicPage(n) {
  const { st, ch, t } = flat[n];
  const X = EXTRAS[t.slug] || { deep: [], before: [], after: [] };
  const prev = flat[n - 1], next = flat[n + 1];
  const sib = flat.filter((o) => o.st === st), ln = sib.indexOf(flat[n]) + 1, tot = sib.length;
  const pct = Math.round((ln / tot) * 100);
  const nav = (x, dir) => x ? `<a href="${url(x.st, x.t)}" rel="${dir}"${dir === 'next' ? ' class="nx"' : ''}><small>${dir === 'prev' ? ic('left') + 'Pichla topic' : ic('right') + 'Agla topic'}</small>${esc(x.t.title)}</a>` : '<span></span>';
  const mins = Math.max(6, Math.round((t.points.join(' ').length + t.hook.length + (X.deep || []).join(' ').length) / 130));
  const bc = [['Home', '/', 'home'], ['Roadmap', '/learn/roadmap/', 'compass'], unitCrumb(st), [st.short, `/study/${st.dir}/`, null], [ch.name, `/study/${st.dir}/#${ch.id}`, null], [t.title, url(st, t), null]];
  return `${head(`${t.title} — Seedhi bhasha me`, `${t.title}: bilkul shuru se, simple Hinglish me — kahani, gehri detail, compare table, code, galtiyan aur quiz. Coodley ${st.short}.`, url(st, t))}
<body data-ch="${ch.id}" data-ti="${t.i}">
${header('/study/')}
<div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(st.short)} ka progress: topic ${ln} / ${tot}"><i style="width:${pct}%"></i></div>
${crumbs(bc)}
<main id="main">
<div class="hero"><div class="badge">${ic(t.icon)}</div><div><h1>${esc(t.title)}</h1><p class="note" style="margin:4px 0 0">${esc(st.short)} · ${esc(ch.name)} · Topic ${ln}/${tot}</p></div></div>
<div class="chips"><span class="chip">${ic('clock')}~${mins} min</span><span class="chip">${ic('smile')}Bilkul shuru se</span><span class="chip">${ic(t.code.demo ? 'eye' : (t.code.icon || 'code'))}${t.code.demo ? 'Live demo' : (t.code.chip || 'Code example')}</span></div>
<section class="card story" aria-labelledby="h-story"><h2 id="h-story">${ic('sparkles')}Pehle ek kahani</h2><p>${fmt(t.hook)}</p></section>
<section class="card" aria-labelledby="h-what"><h2 id="h-what">${ic('book')}Ab seedhi baat</h2><ul class="pts">${t.points.map((p) => `<li>${fmt(p)}</li>`).join('')}</ul></section>
${X.deep && X.deep.length ? `<section class="card deep" aria-labelledby="h-deep"><h2 id="h-deep">${ic('search')}Aur gehrai me</h2>${X.deep.map(([h, p]) => `<h3>${fmt(h)}</h3><p>${fmt(p)}</p>`).join('')}</section>` : ''}
${shotsFor(t.slug).length ? `<section class="card" aria-labelledby="h-shot"><h2 id="h-shot">${ic('eye')}Screen par aisa dikhega</h2>${shotsFor(t.slug).map((v) => `<div class="tw">${v}</div>`).join('')}<p class="note">${ic('bulb')}<span>Ye samjhane ke liye banaya gaya chitra hai, asli screenshot nahi. Tumhare version me buttons ki jagah thodi alag ho sakti hai.</span></p></section>
` : ''}<section class="card" aria-labelledby="h-code"><h2 id="h-code">${ic(t.code.icon || 'code')}${t.code.h || 'Khud dekho'}</h2><div class="lbl">${t.code.lbl || 'Code'}</div><pre tabindex="0"><code>${esc(t.code.shown || t.code.src)}</code></pre>
${t.code.demo ? `<div class="lbl">Browser me ye aisa dikhega</div><iframe title="Live demo: ${esc(t.title)}" sandbox="allow-forms" loading="lazy" srcdoc="${esc(`<!DOCTYPE html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><body style="font:16px/1.6 system-ui;color:#111;background:#fff;padding:12px">${t.code.src}`)}"></iframe>` : ''}
${t.code.note ? `<p class="note">${ic('bulb')}<span>${fmt(t.code.note)}</span></p>` : ''}</section>
${X.compare ? `<section class="card" aria-labelledby="h-cmp"><h2 id="h-cmp">${ic('columns')}Compare karo — fark samjho</h2>${compare(X.compare)}</section>` : ''}
<section class="card" aria-labelledby="h-x"><h2 id="h-x">${ic('compass')}Ye kahan jodta hai?</h2><div class="x">
<div><h3>${ic('history')}Pehle padha tha</h3>${xref(st, X.before || [], 'Ye is stage ka pehla topic hai — pehle se kuch aana zaroori nahi.')}</div>
<div><h3>${ic('ffwd')}Aage kahan kaam aayega</h3>${xref(st, X.after || [], 'Aage ke topics jald judenge.')}</div></div></section>
<section class="card warn" aria-labelledby="h-bad"><h2 id="h-bad">${ic('warn')}Aam galtiyan (bachke raho!)</h2><ul class="pts">${t.mistakes.map((p) => `<li>${fmt(p)}</li>`).join('')}</ul></section>
<section class="card" aria-labelledby="h-q"><h2 id="h-q">${ic('help')}Khud ko test karo</h2><p>Pehle dimaag me jawab socho, phir kholo:</p>${t.quiz.map((q) => `<details><summary>${fmt(q.q)}</summary><p>${fmt(q.a)}</p></details>`).join('')}</section>
<section class="card ok" aria-labelledby="h-rec"><h2 id="h-rec">${ic('check')}Yaad rakho</h2><p><strong>${fmt(t.recap)}</strong></p><div class="lbl">Ab tum ye kar sakte ho</div><ul class="can">${t.can.map((p) => `<li>${ic('target')}<span>${fmt(p)}</span></li>`).join('')}</ul>
<button id="done" class="btn" type="button">${ic('check')}<span id="done-txt">Maine samajh liya — tracker me tick lagao</span></button><p class="note">${ic('bulb')}<span>Dost ko bina dekhe samjha sako, tabhi tick lagao. Na samjho to tracker me "?" doubt flag lagao aur ye page dobara padho.</span></p></section>
<nav class="nav" aria-label="Topics ke beech">${nav(prev, 'prev')}${nav(next, 'next')}</nav>
</main>${footer()}<script src="/study/study.js"></script><script src="/assets/js/support-popup.js" defer></script></body></html>`;
}

function hubPage(st) {
  let n = 0;
  const body = st.chapters.map((ch) => `<h2 id="${ch.id}">${ic('layers')}${esc(ch.name)}</h2>` + ch.topics.map((t) => { n++; return `<a class="row" data-k="t-${ch.id}-${t.i}" href="${url(st, t)}"><span class="n">${String(n).padStart(2, '0')}</span><span class="ti">${ic(t.icon)}</span><span class="t">${esc(t.title)}</span><span class="d">${ic('check')}</span></a>`; }).join('')).join('');
  const bc = [['Home', '/', 'home'], ['Reading Material', '/study/', 'cap'], unitCrumb(st), [st.short, `/study/${st.dir}/`, null]];
  return `${head(`${st.name} — Seekhne ka ghar`, `${st.name}: har topic ek chhoti kahani, code aur quiz ke saath. Hinglish me, bilkul shuru se.`, `/study/${st.dir}/`)}
<body class="hub">${header('/study/')}${crumbs(bc)}
<main id="main"><div class="hero"><div class="badge">${ic('cap')}</div><div><h1>${esc(st.name)}</h1><p class="note" style="margin:4px 0 0"><span id="count">${flat.filter((o) => o.st === st).length} topics</span></p></div></div>
<p class="note">${ic('bulb')}<span>Upar se neeche order me padho. Har topic ke end me <strong>"Maine samajh liya"</strong> dabao — tracker me apne aap tick lag jayega.</span></p><div class="hub">${body}${testBank(st).length >= 4 ? `<h2>${ic('clock')}Stage test</h2><a class="btn" href="/study/${st.dir}/test/">Timed test do</a>` : ''}</div></main>${footer()}<script src="/study/study.js"></script><script src="/assets/js/support-popup.js" defer></script></body></html>`;
}

// Timed test per stage, built from that stage's quiz questions.
const testBank = (st) => flat.filter((o) => o.st === st).flatMap(({ t }) => (t.quiz || []).map((q) => [q.q, q.a].map((x) => String(x).replace(/@@(.+?)@@|\[\[(.+?)\]\](?!\])/g, (m, a, b) => (a !== undefined ? a : b)).replace(/\*\*(.+?)\*\*/g, '$1'))));
function testPage(st) {
  const data = testBank(st), n = Math.min(20, data.length), path_ = `/study/${st.dir}/test/`;
  const bc = [['Home', '/', 'home'], ['Reading Material', '/study/', 'cap'], [st.short, `/study/${st.dir}/`, null], ['Stage test', path_, null]];
  return `${head(`${st.name} — Timed test`, `${st.name} ka timed test: ${n} sawaal, score aur sahi jawab.`, path_)}
<body>${header('/study/')}${crumbs(bc)}
<main id="main"><h1>${esc(st.short)} — Timed test</h1><p>${n} sawaal, ${Math.ceil(n * 0.75)} minute. Time khatam hote hi test apne aap jama ho jayega. Pass: 70%.</p><p id="best" class="note"></p>
<p id="clock" role="timer" style="position:sticky;top:64px;z-index:5;background:var(--bg);font-weight:700"></p><button id="start" class="btn" type="button">Test shuru karo</button><div id="test"></div></main>
<script type="application/json" id="qdata">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>${footer()}<script src="/study/study.js"></script><script src="/study/test.js"></script></body></html>`;
}

function indexPage() {
  const syl = (() => { try { return require('../src/config/syllabus.json'); } catch (e) { return { units: [] }; } })();
  const built = new Map(STAGES.map((s) => [s.id, s]));
  const unitBlocks = syl.units.map((u) => {
    const um = UNITS[u.n];
    const rows = u.stages.map((s) => {
      const b = built.get(s.id);
      if (b) {
        const cnt = flat.filter((o) => o.st === b).length;
        return `<a class="row" href="/study/${b.dir}/"><span class="n">${esc(s.num)}</span><span class="ti">${ic('book')}</span><span class="t">${esc(s.name)}<small class="sub">${b.chapters.length} chapters · ${cnt} topics ready</small></span><span class="d">${ic('right')}</span></a>`;
      }
      return `<div class="row soonrow"><span class="n">${esc(s.num)}</span><span class="ti">${ic('clock')}</span><span class="t">${esc(s.name)}<small class="sub">${s.chapters.length} chapters · ${s.count} topics · reading pages jald</small></span></div>`;
    }).join('');
    const ready = u.stages.filter((s) => built.has(s.id)).length;
    return `<h2 id="${um[1]}">${ic('layers')}<a href="/learn/roadmap/${um[1]}/" style="color:inherit;text-decoration:none">${esc(um[0])}</a></h2><p class="note" style="margin:0 0 6px"><span>${esc(u.months)} · ${u.stages.length} stages · ${u.count} topics · ${ready ? ready + ' stage(s) ready' : 'jald aa raha hai'} · <a href="/learn/roadmap/${um[1]}/">Unit ki poori detail</a></span></p>${rows}`;
  }).join('');
  const total = flat.length;
  const bc = [['Home', '/', 'home'], ['Reading Material', '/study/', 'cap']];
  return `${head('Reading Material — Seedhi bhasha me padho', `Coodley ka reading material: har topic ek chhoti kahani, simple Hinglish, code, galtiyan aur quiz ke saath. ${total}+ topic pages, unit-wise.`, '/study/')}
<body class="hub">${header('/study/')}${crumbs(bc)}
<main id="main"><div class="hero"><div class="badge">${ic('cap')}</div><div><h1>Reading Material</h1><p class="note" style="margin:4px 0 0"><span id="count">${total} topic pages ready</span></p></div></div>
<p class="note">${ic('bulb')}<span>Bilkul shuru se, simple Hinglish me. Unit 1 (Frontend) ke saare stages ready hain; baaki units ke pages ek-ek karke aa rahe hain. Order me padho aur har topic ke end me <strong>"Maine samajh liya"</strong> dabao — Progress Tracker me tick lag jayega.</span></p>
<div class="hub">${unitBlocks}</div></main>${footer()}<script src="/study/study.js"></script><script src="/assets/js/support-popup.js" defer></script></body></html>`;
}

// ---- write pages ----
fs.rmSync(path.join(OUT), { recursive: true, force: true });
// Enrollment notice assets live beside this script so they survive every regeneration.
const noticeFile = (f) => fs.readFileSync(path.join(__dirname, 'study', f), 'utf8');
write(path.join(OUT, 'study.css'), CSS + '\n' + noticeFile('enroll-notice.css') + '\n' + noticeFile('share.css'));
write(path.join(OUT, 'study.js'), JS + '\n' + noticeFile('enroll-notice.js') + '\n' + noticeFile('share.js'));
flat.forEach((_, n) => write(path.join(OUT, flat[n].st.dir, flat[n].t.slug, 'index.html'), topicPage(n)));
STAGES.forEach((st) => write(path.join(OUT, st.dir, 'index.html'), hubPage(st)));
write(path.join(OUT, 'index.html'), indexPage());
write(path.join(OUT, 'test.js'), noticeFile('test.js'));
STAGES.filter((st) => testBank(st).length >= 4).forEach((st) => write(path.join(OUT, st.dir, 'test', 'index.html'), testPage(st)));
write(path.join(OUT, 'links.json'), JSON.stringify(links, null, 2) + '\n');

// ---- patch tracker (idempotent) ----
let tr = fs.readFileSync(TRACKER, 'utf8');
const NL = tr.includes('\r\n') ? '\r\n' : '\n';
const block = `/* STUDY-LINKS:start (auto-generated by scripts/generate-study-pages.cjs) */${NL}const STUDY_LINKS=${JSON.stringify(links)};${NL}/* STUDY-LINKS:end */`;
if (tr.includes('/* STUDY-LINKS:start')) tr = tr.replace(/\/\* STUDY-LINKS:start[\s\S]*?\/\* STUDY-LINKS:end \*\//, () => block);
else tr = tr.replace('function buildTopicRow(', () => block + NL + 'function buildTopicRow(');
if (!tr.includes('.study-pill')) tr = tr.replace('/* ===== COMPANION ===== */', () => `.study-pill{display:inline-flex;align-items:center;gap:5px;margin:0 6px 4px 0;padding:2px 10px;border-radius:99px;font-size:.66rem;font-weight:800;text-decoration:none;color:#07090f;background:var(--accent);font-family:var(--font-mono)}${NL}.study-pill:hover{filter:brightness(1.1)}${NL}.study-link{color:inherit;text-decoration:underline dotted var(--accent);text-underline-offset:3px}${NL}.study-link:hover{color:var(--accent)}${NL}/* ===== COMPANION ===== */`);
if (!tr.includes('study-link"')) {
  const a = '<div class="topic-name${done?\' done\':\'\'}" id="tn-${key}">${topicName.replace(/</g,\'&lt;\').replace(/>/g,\'&gt;\')}</div>';
  if (!tr.includes(a)) throw new Error('Tracker topic-name template changed — update the generator patch.');
  const nameHtml = "${topicName.replace(/</g,'&lt;').replace(/>/g,'&gt;')}";
  const b = '<div class="topic-name${done?\' done\':\'\'}" id="tn-${key}">${STUDY_LINKS[chId+\'-\'+ti]?`<a class="study-link" href="${STUDY_LINKS[chId+\'-\'+ti]}" title="Is topic ka learning page kholo">' + nameHtml + '</a>`:`' + nameHtml + '`}</div>';
  tr = tr.replace(a, () => b);
  const c = '<div class="topic-cat ${catClass[topicCat]||\'tc-theory\'}">${catLabels[topicCat]||\'📖 Theory\'}</div>';
  if (!tr.includes(c)) throw new Error('Tracker topic-cat template changed — update the generator patch.');
  tr = tr.replace(c, () => c + "\n      ${STUDY_LINKS[chId+'-'+ti]?`<a class=\"study-pill\" href=\"${STUDY_LINKS[chId+'-'+ti]}\"><svg class=\"ico\" aria-hidden=\"true\"><use href=\"#i-book\"/></svg> Padho</a>`:''}");
}
tr = tr.replace('📖 Padho', '<svg class="ico" aria-hidden="true"><use href="#i-book"/></svg> Padho');
fs.writeFileSync(TRACKER, tr);
// Quiz bank for the /revise/ spaced-repetition page: [trackerKey, title, href, [[q,a],...]]
const plain = (x) => String(x).replace(/@@(.+?)@@|\[\[(.+?)\]\]/g, (m, p1, p2) => (p1 !== undefined ? p1 : p2)).replace(/\*\*(.+?)\*\*/g, '$1');
const bank = flat.filter(({ t }) => t.quiz && t.quiz.length).map(({ st, ch, t }) => [`${ch.id}-${t.i}`, t.title, url(st, t), t.quiz.map((q) => [plain(q.q), plain(q.a)])]);
fs.writeFileSync(path.join(__dirname, '..', 'public', 'quiz-bank.json'), JSON.stringify(bank));
console.log(`quiz bank: ${bank.length} topics, ${bank.reduce((n, b) => n + b[3].length, 0)} questions`);
console.log(`study: ${flat.length} topic pages + ${STAGES.length} hub(s) → public/study ; tracker linked (${Object.keys(links).length})`);

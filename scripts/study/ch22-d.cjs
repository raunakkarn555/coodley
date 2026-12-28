// Stage 1.6 · Chapter c1-6-2 (Storybook & Design Systems) · topics 12-13
module.exports = [
{ i:12, slug:'build-design-system-project', icon:'wrench', title:'Project: a small design system — tokens, 10 components, Storybook site deployed, published on npm',
  hook:`Ye is chapter ka **capstone** hai — jaise **ghar ka naksha poora hone ke baad asli ghar banana.** Tum **apna chhota design system** banaoge: **tokens, 10 components, Storybook site (live URL), aur npm par package.** Recruiter ke liye ye **bahut strong** hai: "is bande ko **component API, a11y, docs, release** sab aata hai." **Chhota par poora** banao — 10 achhe components 50 adhoore se behtar.`,
  points:[
    `**Scope tay karo (pehle):** naam (jaise **"Chai UI"**), **10 components**: Button, Input, Textarea/Select, Checkbox/Switch, Modal, Toast, Tabs, Tooltip/Popover, Card, Badge/Avatar. **Dark mode** + **TypeScript** + **a11y** (WCAG AA). **Kya nahi:** data table, date picker (bade hain). **Scope kam, quality zyada.**`,
    `**Repo setup:** **Vite library mode** (ya tsup) + React + TypeScript; **Storybook**; **Vitest/RTL** (ya Storybook tests); **ESLint + Prettier**; **changesets**. Folder: [[src/tokens]], [[src/components/*]], [[.storybook]], [[docs]]. Git me **chhote commits.**`,
    `**Phase 1 — Tokens:** primitive + semantic ([[tokens.css]]), spacing/type/radius/shadow/motion, **light + dark.** Storybook me **Tokens page (MDX)** jisme rang swatches. **Ek jagah se** sab.`,
    `**Phase 2 — Components (ek-ek):** har component: **TypeScript props (JSDoc)**, **tokens**, **native props pass-through**, **a11y** (keyboard, focus-visible, ARIA), **stories (har state + edge)**, **autodocs**, **chhota test** (kam se kam interaction/smoke). **Complex behavior (Modal, Tabs, Tooltip, Popover)** ke liye **headless library (Radix)** use karo, wrapper me.`,
    `**Phase 3 — Quality:** **a11y addon** har story par clean (dono theme), **interaction tests** (Modal Esc, Tabs arrow keys, Toast dismiss), **visual regression** (Chromatic ya Playwright) shared components par. **Lint + typecheck + test CI** me.`,
    `**Phase 4 — Docs:** Storybook **Introduction (MDX):** install, quick start, **principles**, **theming/dark mode kaise**, **contribution guide**, **Do/Don't** har component me. **README** me live Storybook link, screenshot, **install snippet.**`,
    `**Phase 5 — Deploy Storybook:** [[npm run build-storybook]] → **Netlify/Vercel/GitHub Pages/Cloudflare Pages** par static deploy. **Live URL** README me. (Chromatic hosting bhi ek option — plan/limit **verify karo.**)`,
    `**Phase 6 — npm publish:** [[package.json]] ([[exports]], [[types]], [[files]], [[peerDependencies]] react), **changesets** se **v0.1.0**, [[npm pack --dry-run]], [[npm publish --access public]] (scoped). **Test app** (alag Vite app) me [[npm i]] karke import chalao — **asli check.** CI se **automatic release** (GitHub Actions + changesets) bonus.`,
    `**Case study (README/blog):** **problem** (kyun design system), **decisions** (tokens do star, Radix wrapper, semver), **trade-offs**, **a11y approach**, **kya seekha**, **live links** (Storybook + npm + GitHub). **Numbers:** components 10, stories N, a11y violations 0 (automated), bundle size (named import se kitna), test coverage.`,
    `**Jaanch-suchi:** (1) 10 components, tokens se? (2) Light + dark? (3) Har state ki story? (4) a11y addon clean + haath se keyboard/screen reader? (5) Types export? (6) Storybook deployed? (7) npm par publish + test app me import? (8) peerDependencies React? (9) CHANGELOG/semver? (10) README + case study? (11) CI (lint/type/test)? (12) Licence?`,
    `**Galtiyan:** (1) **50 adhoore components** (10 poore behtar). (2) **Docs/stories skip.** (3) **npm par publish karke test na karna** (import toot sakta). (4) **a11y sirf tool par** chhodna. (5) **Hardcoded rang** kahin kahin. (6) **React bundle** kar dena. (7) **Case study na likhna** (kaam dikhta nahi).`
  ],
  code:{demo:false, src:`# Project ka roadmap (6 phase) — har phase ke baad commit/tag
#
# Phase 1  tokens        tokens.css (primitive+semantic, light+dark) + Storybook Tokens page
# Phase 2  components    Button Input Select Checkbox Modal Toast Tabs Tooltip Card Badge
#                        (har ek: types+JSDoc, tokens, a11y, stories, autodocs, test)
# Phase 3  quality       a11y addon (dono theme), interaction tests, visual regression, CI
# Phase 4  docs          Introduction.mdx, Theming.mdx, Contributing.mdx, Do/Don't
# Phase 5  deploy        build-storybook -> Netlify/Vercel/Pages (live URL)
# Phase 6  publish       changesets -> v0.1.0 -> npm publish -> test app me install+import

# Folder (udaharan)
chai-ui/
  src/
    tokens/            tokens.css
    components/        Button/ Input/ Modal/ Toast/ Tabs/ ...
    index.ts           <- public API
  .storybook/          main.ts  preview.ts (tokens import + theme switcher)
  .changeset/          config.json
  .github/workflows/   ci.yml (lint, typecheck, test, build-storybook)  release.yml
  README.md            <- live Storybook link + install + screenshot + case study

# Release (terminal)
npx changeset                 # minor: "Add Tabs and Tooltip"
npx changeset version         # 0.1.0 + CHANGELOG
npm run build && npm pack --dry-run
npm publish --access public

# Test app (alag folder) — asli check
npm create vite@latest ds-test -- --template react-ts
cd ds-test && npm i @mycompany/chai-ui
# import { Button } from "@mycompany/chai-ui"; import "@mycompany/chai-ui/styles.css";`, note:`6 phase me banao: tokens, components, quality, docs, Storybook deploy, npm publish. Publish ke baad alag test app me install karke import zaroor chalao. Chhote, poore components (10) adhoore bahut components se behtar. Plan/limits aur commands version ke saath badal sakte hain — verify karo.`},
  mistakes:[
    `**Bahut saare adhoore components** banana aur **npm publish ke baad test app me import na karna.** 10 poore components; alag app me install karke asli check.`,
    `**Docs, a11y aur case study skip** karna. Storybook docs, a11y (tool + haath), README me live links aur decisions/trade-offs likho — wahi portfolio ki jaan.`],
  quiz:[
    {q:`Design system project ke 6 phase kya hain?`, a:`**Tokens → Components → Quality (a11y, interaction, visual, CI) → Docs → Storybook deploy → npm publish** (aur test app me install karke check).`},
    {q:`Is project ko portfolio me kaise dikhayein?`, a:`Live Storybook URL + npm package + GitHub, README me case study: problem, decisions (tokens, headless wrapper, semver), a11y approach, trade-offs, numbers (components, stories, violations, bundle size).`}],
  recap:`Capstone: chhota design system — tokens (light+dark), 10 components (types, tokens, a11y, stories, docs, tests), quality (a11y addon, interaction, visual, CI), docs (MDX), Storybook deploy, npm publish (changesets, peer React) + test app. Case study README. 10 poore adhoore 50 se behtar.`,
  can:[`Tokens se npm tak ek poora design system pipeline bana sakte ho.`, `Project ko live links aur case study ke saath portfolio me dikha sakte ho.`]},

{ i:13, slug:'interview-reusable-component-library', icon:'help', title:'Interview: How would you build a reusable component library for a team?',
  hook:`Interviewer ye isliye poochta hai kyunki wo dekhna chahta hai ki tum **sirf component likh sakte ho** ya **ek team ke liye system soch** sakte ho: **API, a11y, docs, testing, release, adoption.** Jawab ka dhaancha: **"Samjho (kaun use karega) → Buniyaad (tokens) → Components (API) → Quality (a11y/tests) → Docs (Storybook) → Release (semver) → Adoption/Governance."** Chhote kaam se shuru karo, **sab ek saath nahi.**`,
  points:[
    `**Interviewer kya dekhta hai:** (1) **Users ko samajhna** (devs, designers; kitni teams). (2) **Tokens + theming.** (3) **API design** (composition, variants). (4) **Accessibility.** (5) **Testing + docs.** (6) **Versioning/release.** (7) **Adoption aur governance** (log use kyun karenge). (8) **Trade-offs** (build vs buy).`,
    `**Kadam 0 — Samjho (shuru me sawal):** \"**Kitne teams/apps? Kaun se frameworks? Designer ka Figma hai? Brand ek ya kai? a11y ki zaroorat? Pehle se kuch hai?**\" Bina context ke library banana **galat.** **Build vs buy** ka sawal: pehle **headless (Radix) + tokens** se shuru ya poora **MUI/Chakra** — time vs customisation.`,
    `**Kadam 1 — Tokens (buniyaad):** **design tokens** (primitive + semantic, CSS variables), **Figma ke saath sync** (Figma variables / Style Dictionary). **Theming/dark mode** shuru se. Components sirf tokens.`,
    `**Kadam 2 — Components aur API:** **kam, aam components** se shuru (Button, Input, Modal...). **Composition > configuration**, **variant string union**, **native props pass-through**, **ref/className**, **controlled+uncontrolled**, **TypeScript types.** Complex behavior ke liye **headless library** wrapper.`,
    `**Kadam 3 — Accessibility (default me):** keyboard, focus, ARIA **component me hi** (user par nahi). **a11y addon + haath se screen reader.** Library ka bada fayda yahi: **ek baar sahi, har jagah sahi.**`,
    `**Kadam 4 — Testing:** **unit/interaction** (Testing Library/Storybook play), **a11y** (axe), **visual regression** (Chromatic/Playwright) shared components par, **type tests**, **CI** me. **Stories hi tests.**`,
    `**Kadam 5 — Docs (Storybook):** **autodocs + MDX**, **kab use/Do-Don't**, **live playground (Controls)**, **Tokens page**, **Getting started.** **Docs ke bina library use hi nahi hoti.**`,
    `**Kadam 6 — Packaging aur release:** **npm (private/public registry)**, **ESM + types + CSS**, **peerDependencies React**, **semver + changesets + CHANGELOG**, **CI release**, **deprecation policy**, **migration guides.** Monorepo (pnpm/turborepo) agar kai packages — **verify karo.**`,
    `**Kadam 7 — Adoption aur governance:** **owner team**, **contribution process** (naya component kaise maange/jode), **office hours/Slack channel**, **adoption naapo** (kitne apps/components use), **breaking changes ka communication**, **ek app me pehle pilot.** Sabse badi mushkil **tech nahi, logon ko apnaana** hai.`,
    `**Follow-up sawal (taiyar raho):** \"**Kab library nahi banani?**\" (ek app, chhoti team). \"**Breaking change kaise sambhalte?**\" (deprecate minor me, major me hatao, codemod/migration guide). \"**Design aur code sync kaise?**\" (tokens + Figma variables + same naming). \"**Styling approach?**\" (CSS variables + CSS Modules/Tailwind/vanilla-extract — trade-offs). \"**Bundle size?**\" (tree-shaking, named exports, per-component entry). \"**SSR/RSC compatibility?**\" ('use client' markers — verify karo). \"**Adoption kaise badhaoge?**\"`,
    `**Zubani jawab (apne shabdon me bolo):** \"Main pehle poochhta hoon kitni teams aur apps use karengi aur designers ka kya setup hai. Phir design tokens se shuru karta hoon — primitive aur semantic, CSS variables, taaki theming aur dark mode aasaan ho. Components chhote aur aam rakhta hoon, composition aur variant props ke saath, native props pass-through, aur complex behavior ke liye Radix jaisi headless library ke upar wrapper. Accessibility default me, Storybook me docs, a11y aur interaction tests, aur visual regression. Package npm par semver aur changesets ke saath, React peer dependency. Aur sabse zaroori — owner team, contribution process aur adoption, kyunki library tab tak safal nahi jab tak teams use na karein.\"`,
    `**Taiyari:** (1) Ye **7 kadam** yaad karo, har ek me **ek udaharan** apne **design system project** se. (2) **Trade-offs** ke 2-3 jawab (build vs buy, styling, versioning). (3) **Governance/adoption** zaroor bolo — junior chhod dete. (4) Zubani jawab do baar.`,
    `**Aam galtiyan jawab me:** (1) **Seedha components** ginana, tokens/a11y/docs/release bhool jaana. (2) **Governance/adoption** na bolna. (3) **Sab kuch zero se** (headless library ka zikr nahi). (4) **Breaking change ki yojana nahi.** (5) **Sawal nahi poochhna.** (6) **Pehle din 50 components** ka plan.`
  ],
  code:{demo:false, src:`// Jawab ka dhaancha — 8 kadam, ek page par
//
// 0) SAMJHO      kitni teams/apps? frameworks? designer/Figma? brand ek/kai? a11y? build vs buy?
// 1) TOKENS      primitive + semantic, CSS variables, light/dark, Figma sync
// 2) COMPONENTS  chhote aur aam; composition, variant union, native props, ref/className,
//                controlled+uncontrolled, TypeScript; complex -> headless (Radix) wrapper
// 3) A11Y        keyboard/focus/ARIA default me; a11y addon + haath se screen reader
// 4) TESTING     interaction (play), a11y (axe), visual regression, CI
// 5) DOCS        Storybook autodocs + MDX, Do/Don't, Controls, Tokens page
// 6) RELEASE     npm, ESM+types+CSS, peer React, semver+changesets, deprecation, migration guide
// 7) ADOPTION    owner, contribution process, pilot app, adoption metrics, communication
//
// Chhota udaharan jo bol sakte ho:
//   "Maine apne design system me tokens do star rakhe, 10 components Radix ke upar wrapper
//    karke banaye, har story par a11y addon chalaya, Storybook deploy kiya aur changesets se
//    v0.1.0 npm par nikala — phir alag test app me install karke import check kiya."`, note:`Jawab ka dhaancha: samjho, tokens, components/API, a11y, testing, docs, release, adoption. Apne design system project ka asli udaharan aur governance/adoption ka zikr jawab ko senior banata hai.`},
  mistakes:[
    `**Seedha components ginana** aur **governance/adoption bhool jaana.** Pehle context poochho, phir tokens, API, a11y, tests, docs, release; ant me owner/contribution/adoption.`,
    `**Sab kuch zero se** likhne ka plan aur **breaking change ki yojana na hona.** Headless library + tokens se shuru; deprecate minor me, hatao major me, migration guide do.`],
  quiz:[
    {q:`Interview: Team ke liye reusable component library kaise banaoge? (kram)`, a:`**Samjho** (teams, Figma, build vs buy) → **Tokens/theming** → **Components/API** (composition, variants, headless wrapper) → **A11y** → **Testing** (interaction, a11y, visual) → **Docs** (Storybook) → **Release** (npm, semver, changesets) → **Adoption/governance.**`},
    {q:`Library ko sach me safal kaise banate ho?`, a:`Tech se zyada **adoption**: owner team, contribution process, docs, pilot app, adoption metrics, breaking changes ka saaf communication aur migration guide.`}],
  recap:`8 kadam: samjho, tokens, components/API, a11y, testing, docs, release, adoption/governance. Headless wrapper, composition, semver+changesets, peer React. Follow-ups: kab nahi, breaking changes, design-code sync, styling, bundle, SSR. Apne design system project ka udaharan. Zubani jawab.`,
  can:[`Team ke liye component library ka plan 8 kadam me 2 minute me bata sakte ho.`, `Governance, adoption aur breaking-change policy ko jawab me jod sakte ho.`]},
];

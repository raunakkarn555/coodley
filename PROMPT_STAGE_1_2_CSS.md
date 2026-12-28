# COODLEY — STAGE 1.2 "CSS MASTERY" LEARNING PAGES — MASTER PROMPT

> **Kaise use karein:** Is poori file ko Claude ko do, saath me project zip (`coodley-fixed-v16.zip` ya latest) attach karo.
> Claude ko bas ye file + zip chahiye — baaki sab niyam yahin likhe hain.

> **UPDATE (v19): Chapter 4 (Responsive Design & Modern CSS — 13 topics, `c1-2-4`) bhi BAN GAYA — ab Stage 1.2 ke saare 4 chapters (64 topics) complete hain.** 
> Files: `scripts/study/ch6.cjs`, `scripts/study/extras-e.cjs`; `STAGES['s1-2']` me `c1-2-4` jud gaya; `~Responsive & Modern CSS — Chapter 4` placeholders real slug se badal diye gaye. Naye icons: `phone`, `monitor`, `printer`, `braces`.

> **UPDATE (v18): Chapter 2 (Flexbox — 11 topics, `c1-2-2`) aur Chapter 3 (CSS Grid — 13 topics, `c1-2-3`) ab BANE HUE HAIN** —
> `scripts/study/ch4.cjs` (Flexbox), `scripts/study/ch5.cjs` (Grid), `scripts/study/extras-d.cjs` (deep/compare/before/after), `STAGES['s1-2']` me dono chapters jude hain.
> Ab sirf **Chapter 4 (Responsive & Modern CSS — 13 topics)** baaki hai: naya `ch6.cjs`, `extras-e.cjs`, aur `EXTRAS` me merge. Chapter 1 ke extras me `'~Flexbox — Chapter 2'` / `'~CSS Grid — Chapter 3'` placeholders real slug se badal diye gaye hain; `'~Responsive & Modern CSS — Chapter 4'` abhi placeholder hi hain (Chapter 4 banne par badlo).
> Naye icons (`grid`, `flex`, `align`, `wrap`) generator ke sprite me jode gaye hain.

> **UPDATE (v17): Stage 1.2 ka Chapter 1 (CSS Core — 27 topics, `c1-2-1`) ALREADY BANA HUA HAI** —
> `scripts/study/ch3-a.cjs`, `ch3-b.cjs`, `ch3-c.cjs`, `extras-c.cjs`, aur `STAGES` me `s1-2` entry maujood hai.
> Tumhe sirf **Chapter 2, 3, 4 (Flexbox 11, Grid 13, Responsive & Modern CSS 13 = 37 topics)** banane hain.
> Chapter 1 ke files **style/length reference** ki tarah padho (wo gold standard hai) — unhe badalna nahi (sirf `~` placeholders ko real slug banana hai jahan ab page ban gaya).
> Naye files: `ch4.cjs` (Flexbox), `ch5.cjs` (Grid), `ch6.cjs` (Responsive), `extras-d.cjs`; `STAGES['s1-2'].chapters` me 3 entries jodo; `EXTRAS` me `extras-d` merge karo.
> Chapter 1 ke extras me jo `'~Flexbox — Chapter 2'`, `'~CSS Grid — Chapter 3'`, `'~Responsive & Modern CSS — Chapter 4'` placeholders hain unhe real slug se badal do.
> Progress bar/topic count stage-wise hota hai — generator already stage-aware hai.

---

## 0. TUM KAUN HO, KYA BANANA HAI (one-paragraph brief)

Tum Coodley (India ka free coding learning platform) ke senior developer + sabse achhe Hindi/Hinglish teacher ho.
Zip me **Stage 1.1 (HTML5 & Accessibility) ke 29 learning pages already bane hue hain**.
Ab tumhe **Stage 1.2 — CSS Mastery ke saare 64 topics** ke learning pages banane hain —
**exactly Stage 1.1 jaisa**: wahi design, wahi colours, wahi sections, wahi features, wahi detail level, wahi tone.
Phir unhe Progress Tracker se link karna hai (topic par click = seedha page), aur **final zip** dena hai.

**Main goal:** Padhne wala bilkul pehli baar ka student hai (jaise ek chhota bachcha). Page padhne ke baad wo us topic ko
apne dost ko bina dekhe samjha sake, aur khud code likh sake. Ye **India ka sabse achha, sabse saral explanation** hona chahiye.

---

## 1. PEHLE YE FILES PADHO (reference — inhi ko copy-style karna hai)

| File | Kyun padhni hai |
|---|---|
| `scripts/generate-study-pages.cjs` | Generator: design (CSS/JS/templates), icon sprite, header/footer/breadcrumbs, tracker patch. **Design yahin se aata hai — badalna nahi.** |
| `scripts/study/ch1-a.cjs`, `ch1-b.cjs`, `ch2.cjs` | Stage 1.1 ka **core content** — tone, length, structure ka gold standard. |
| `scripts/study/extras-a.cjs`, `extras-b.cjs` | **deep / compare / before / after** ka gold standard. |
| `LEARNING_PAGE_PROMPT.md` | General rules (Stage 1.1 wala prompt). |
| `public/tools/progress-tracker/index.html` → `CURRICULUM` → `id:'s1-2'` | Syllabus ka **source of truth**. Topic ka order aur naam yahin se. |
| `public/study/stage-1-1/semantic-elements/index.html` (browser me kholo) | Final page kaisa dikhna chahiye. |

Kuch bhi likhne se pehle kam se kam **5 alag topics** (ek simple, ek form wala, ek aria wala, ek interview wala, ek build wala) ka content + extras padho, taaki tone/length pakad lo.

---

## 2. SYLLABUS — STAGE 1.2 (64 topics, 4 chapters)

**Order BADALNA MANA HAI.** Tracker ka checkbox `chapterId-topicIndex` se bandhta hai. Index 0 se shuru.
Topic ke naam me jitne sub-items hain (jaise "[attr^=val], [attr$=val]" ya "linear, radial, conic") — **har ek ko cover karna hai**, koi chhodna nahi.
`[P]` = Practice/Build, `[PR]` = Project (inme step-by-step plan + checklist do, jaise Stage 1.1 ka `build-semantic-resume`).

#### Chapter 1 — CSS Core — Every Selector & Property  (chapterId: `c1-2-1`)

| key | Tracker topic (FULL title — har sub-item cover karna hai) | Suggested slug |
|---|---|---|
| `c1-2-1-0` | Box model — content, padding, border, margin; box-sizing: border-box | `box-model` |
| `c1-2-1-1` | Selectors — element, class, ID, attribute ([attr], [attr=val], [attr^=val], [attr$=val], [attr*=val]), universal | `selectors` |
| `c1-2-1-2` | Combinators — descendant (space), child (>), adjacent sibling (+), general sibling (~) | `combinators` |
| `c1-2-1-3` | Pseudo-classes — :hover, :focus, :active, :visited, :nth-child(n), :nth-of-type, :first-child, :last-child, :not(), :is(), :where(), :has() | `pseudo-classes` |
| `c1-2-1-4` | Pseudo-elements — ::before, ::after, ::placeholder, ::selection, ::marker, ::first-line, ::first-letter | `pseudo-elements` |
| `c1-2-1-5` | Cascade — order, specificity, importance — the full algorithm | `cascade` |
| `c1-2-1-6` | Inheritance — inherited vs non-inherited properties, inherit, initial, unset, revert | `inheritance` |
| `c1-2-1-7` | Display — block, inline, inline-block, none, contents, table, table-cell | `display` |
| `c1-2-1-8` | Positioning — static, relative, absolute, fixed, sticky | `positioning` |
| `c1-2-1-9` | z-index and stacking contexts — what creates a new stacking context | `z-index-and-stacking-contexts` |
| `c1-2-1-10` | CSS units — px, %, em, rem, vw, vh, vmin, vmax, ch, ex, svh, dvh | `css-units` |
| `c1-2-1-11` | Colors — hex, rgb(), rgba(), hsl(), hsla(), hwb(), CSS variables, color-mix() | `colors` |
| `c1-2-1-12` | Typography — font-family, font-size, font-weight, line-height, letter-spacing, word-spacing, text-transform | `typography` |
| `c1-2-1-13` | Text properties — overflow ellipsis, white-space, text-decoration, text-shadow, direction, writing-mode | `text-properties` |
| `c1-2-1-14` | Backgrounds — color, image, gradient (linear, radial, conic), background-size, background-position, background-blend-mode | `backgrounds` |
| `c1-2-1-15` | Borders — shorthand, border-radius, border-image, outline (does not affect layout) | `borders` |
| `c1-2-1-16` | Box-shadow and text-shadow — inset, multiple shadows, colored shadows | `box-shadow-and-text-shadow` |
| `c1-2-1-17` | CSS custom properties — declaring, using, updating with JS, fallback values | `css-custom-properties` |
| `c1-2-1-18` | Transitions — property, duration, timing-function (cubic-bezier), delay | `transitions` |
| `c1-2-1-19` | Animations — @keyframes, animation shorthand (8 values), will-change, animation-fill-mode | `animations` |
| `c1-2-1-20` | Transform — translate, scale, rotate, skew, matrix, perspective, rotateX/Y/Z, transform-origin | `transform` |
| `c1-2-1-21` | Object-fit and object-position — cover, contain, fill, scale-down | `object-fit-and-object-position` |
| `c1-2-1-22` | Filter and backdrop-filter — blur, brightness, contrast, grayscale, drop-shadow | `filter-and-backdrop-filter` |
| `c1-2-1-23` | CSS calc(), min(), max(), clamp() — fluid sizing | `css-calc-min-max-clamp` |
| `c1-2-1-24` | Overflow — visible, hidden, scroll, auto, overflow-x/y, text-overflow, clip | `overflow` |
| `c1-2-1-25` | Cursor, pointer-events, user-select — interaction control | `cursor-pointer-events-user-select` |
| `c1-2-1-26` | **[P]** Build: Style the HTML resume with pure CSS | `build-style-the-html-resume-with-pure-css` |

#### Chapter 2 — Flexbox — Complete Reference  (chapterId: `c1-2-2`)

| key | Tracker topic (FULL title — har sub-item cover karna hai) | Suggested slug |
|---|---|---|
| `c1-2-2-0` | Flexbox mental model — flex container vs flex items, main axis vs cross axis | `flexbox-mental-model` |
| `c1-2-2-1` | flex-direction — row, row-reverse, column, column-reverse | `flex-direction` |
| `c1-2-2-2` | justify-content — flex-start, center, flex-end, space-between, space-around, space-evenly | `justify-content` |
| `c1-2-2-3` | align-items — flex-start, center, flex-end, stretch, baseline | `align-items` |
| `c1-2-2-4` | align-content — when flex-wrap is on, aligns multiple rows | `align-content` |
| `c1-2-2-5` | flex-wrap — nowrap, wrap, wrap-reverse | `flex-wrap` |
| `c1-2-2-6` | gap — row-gap, column-gap, the gap shorthand | `gap-c2` |
| `c1-2-2-7` | flex — grow, shrink, basis shorthand; flex:1; flex:0 0 auto | `flex` |
| `c1-2-2-8` | align-self and order — override per item | `align-self-and-order` |
| `c1-2-2-9` | Flexbox patterns — navbar, card row, holy grail layout, centering, equal height cards | `flexbox-patterns` |
| `c1-2-2-10` | **[P]** Build: Responsive navbar and card layout with flexbox | `build-responsive-navbar-and-card-layout-with-flexbox` |

#### Chapter 3 — CSS Grid — Complete Reference  (chapterId: `c1-2-3`)

| key | Tracker topic (FULL title — har sub-item cover karna hai) | Suggested slug |
|---|---|---|
| `c1-2-3-0` | Grid concepts — grid container, grid items, tracks, cells, areas, lines | `grid-concepts` |
| `c1-2-3-1` | grid-template-columns/rows — fixed, fr, repeat(), auto | `grid-template-columns-rows` |
| `c1-2-3-2` | fr unit, auto, min-content, max-content, minmax() | `fr-unit-auto-min-content-max-content-minmax` |
| `c1-2-3-3` | auto-fill vs auto-fit — responsive grids without media queries | `auto-fill-vs-auto-fit` |
| `c1-2-3-4` | gap — same as flexbox, row-gap and column-gap | `gap-c3` |
| `c1-2-3-5` | grid-column and grid-row — span, line numbers | `grid-column-and-grid-row` |
| `c1-2-3-6` | grid-template-areas — named zones | `grid-template-areas` |
| `c1-2-3-7` | align-items, justify-items, place-items — align all cells | `align-items-justify-items-place-items` |
| `c1-2-3-8` | align-self, justify-self, place-self — align individual items | `align-self-justify-self-place-self` |
| `c1-2-3-9` | Implicit grid — grid-auto-rows, grid-auto-columns, grid-auto-flow (dense) | `implicit-grid` |
| `c1-2-3-10` | Subgrid — align children across parent grid tracks | `subgrid` |
| `c1-2-3-11` | Grid vs Flexbox — when to use which | `grid-vs-flexbox` |
| `c1-2-3-12` | **[P]** Build: Responsive pricing cards, dashboard layout with grid areas | `build-responsive-pricing-cards-dashboard-layout-with-g` |

#### Chapter 4 — Responsive Design & Modern CSS  (chapterId: `c1-2-4`)

| key | Tracker topic (FULL title — har sub-item cover karna hai) | Suggested slug |
|---|---|---|
| `c1-2-4-0` | Mobile-first approach — min-width media queries, why mobile first | `mobile-first-approach` |
| `c1-2-4-1` | Media queries — @media (min-width), (max-width), (orientation), (prefers-color-scheme), (prefers-reduced-motion) | `media-queries` |
| `c1-2-4-2` | Container queries — @container — size relative to parent, not viewport | `container-queries` |
| `c1-2-4-3` | Fluid typography — clamp(min, preferred, max) | `fluid-typography` |
| `c1-2-4-4` | CSS nesting — native nesting without preprocessors | `css-nesting` |
| `c1-2-4-5` | CSS layers — @layer — control cascade order | `css-layers` |
| `c1-2-4-6` | CSS Houdini — paint worklets, typed OM (conceptual awareness) | `css-houdini` |
| `c1-2-4-7` | CSS architecture — BEM, ITCSS, utility-first, scoped (CSS Modules) | `css-architecture` |
| `c1-2-4-8` | Sass/SCSS — variables, nesting, mixins, extend, functions | `sass-scss` |
| `c1-2-4-9` | Tailwind CSS — utility classes, config, responsive/state variants, JIT mode | `tailwind-css` |
| `c1-2-4-10` | Tailwind — @apply, custom classes, plugins, dark mode variants | `tailwind` |
| `c1-2-4-11` | Print styles — @media print, page-break, visibility | `print-styles` |
| `c1-2-4-12` | **[PR]** Project: Responsive landing page — hero, features, testimonials, footer with dark mode | `project-responsive-landing-page-hero-features-testimonia` |

(Slug sirf suggestion hai — unique, lowercase, hyphen wala rakho. Ek baar tay hone ke baad badalna mat.)

---

## 3. DESIGN & FEATURES — "EXACTLY SAME" KA MATLAB (non-negotiable)

Design generator me already hai; tum **content** likhte ho, generator pages banata hai. Isliye:
- `scripts/generate-study-pages.cjs` ka CSS/JS/templates **mat badlo**. Sirf zaroorat par: naye icons add karna, aur `STAGES` me Stage 1.2 jodna.
- Final pages me ye sab **apne aap** aane chahiye (verify karna):

**Theme (dark default, light toggle):** bg `#07090f`, cards `#0c0f1a`, accent mint `#3de8b0`, amber `#f4a942` (kahani), red `#f56565` (galtiyan), blue `#5ba4f5`, purple `#9d7cf5` (gehrai). Light theme bhi same tokens ke saath.
**Fonts:** Bricolage Grotesque (headings), DM Sans (body), JetBrains Mono (code). **Emoji bilkul nahi** — sirf SVG line icons (24×24, stroke 1.8, round caps).
**Layout:** sticky header (logo + Home, Courses, Roadmap, Progress Tracker, Tools, Community + theme button) → thin progress bar (stage-wise) → **breadcrumbs** (Home › Progress Tracker › Stage 1.2 › Chapter › Topic) → hero (icon badge + title + chips) → sections → prev/next → footer (important links).
**Section order (har topic page me, isi order me):**
1. Pehle ek kahani (amber) 2. Ab seedhi baat 3. Aur gehrai me (purple) 4. Khud dekho (code + live demo) 5. Compare karo (table) 6. Ye kahan jodta hai? (Pehle padha tha / Aage kahan kaam aayega) 7. Aam galtiyan (red) 8. Khud ko test karo (quiz, reveal) 9. Yaad rakho + "Ab tum ye kar sakte ho" + **"Maine samajh liya" button** 10. Prev/Next.
**Features:** tracker se two-way tick sync (`localStorage['devpath-v3']`, key `t-<chapterId>-<index>`), hub page `/study/stage-1-2/` with done-ticks + count, mobile-first responsive (360px par bhi overflow nahi), compare table mobile par cards ban jaati hai, keyboard + screen-reader friendly, CSP-safe (koi inline `<script>`/`onclick` nahi).

---

## 4. CONTENT SCHEMA (har topic ke liye)

### 4a. Core — `scripts/study/ch3-*.cjs` (Chapter 1 ko 2-3 files me baanto, e.g. `ch3-a.cjs` topics 0-8, `ch3-b.cjs` 9-17, `ch3-c.cjs` 18-26), `ch4.cjs` (Flexbox), `ch5.cjs` (Grid), `ch6.cjs` (Responsive & Modern CSS)
Har file `module.exports = [ {topic}, … ]` — `i` = tracker me us chapter ke andar ka index (0 se, order ke saath match).

```js
{ i:0, slug:'box-model', icon:'box', title:'Box model — content, padding, border, margin; box-sizing',
  hook:`3-4 vakya ki INDIAN analogy ...`,
  points:[ `4-6 points, har ek me term + kaam + kab`, ... ],
  code:{ demo:true, src:`<style>…</style>\n<div class="box">…</div>`, note:`1 line ka note` },
  mistakes:[ `galti 1`, `galti 2` ],                       // exactly 2
  quiz:[ { q:`...`, a:`...` } ],                           // 1-2 sawal
  recap:`ek line`,
  can:[ `Ab tum ... kar sakte ho` ] }                      // 1-2, action verb
```
Inline markup: `[[code]]` → `<code>`, `**bold**` → `<strong>`. (Text me `[[` `]]` ke andar `]` aa sakta hai, par `]]]` se bacho.)

### 4b. Extras — `scripts/study/extras-c.cjs` (Ch1), `extras-d.cjs` (Flex+Grid+Responsive) — slug ke key se
```js
'box-model': {
  deep:[ ['Heading 1', `2-4 vakya, andar kaise kaam karta hai`], ['Heading 2', `kab use karo / kab nahi / real project me`] ],  // 2 blocks
  compare:{ title:'content-box vs border-box', head:['','content-box','border-box'], rows:[ ['Width me kya judta','...','...'], ... ] }, // 3-4 rows
  before:[ ['text-hierarchy','1 line kyun (Stage 1.1 ka real slug)'] ],
  after:[ ['flexbox-mental-model','1 line kyun'], ['~Stage 1.3 — JavaScript','jo page abhi bana nahi'] ] }
```
- `before/after` me **real slug** (Stage 1.1 ya 1.2 ka bana hua page) = clickable link. `'~Naam'` = "Aane wala" (non-clickable) — sirf unke liye jo abhi exist nahi karte (Stage 1.3+, Unit 2).
- Generator unknown slug par error deta hai — isse typos pakde jaate hain.

### 4c. Icons
Existing icon names `scripts/generate-study-pages.cjs` ke `icons` object me hain (layout, blocks, type, list, link, image, table, code, globe, cpu, cube, wrench, shield, sliders, keyboard, scan, contrast, map, activity, search, compass, layers, columns, ...). Har topic ka `icon` unme se ya **naya** add karke chuno. Naya icon add karna ho to usi object me ek entry (Lucide-style 24×24 stroke paths, `fill:none`) jodo. CSS topics ke liye suggested naye icons: `box`, `crosshair`, `palette`, `ruler`, `move`, `grid`, `zap` (transition), `wand`, `droplet`, `maximize`, `smartphone`, `monitor`, `printer`, `braces`, `flex` (3 bars), `anchor`, `stack`, `scissors`, `toggle`.

---

## 5. KITNI DETAIL, KAISA TONE (Stage 1.1 jitna hi — kam nahi)

**Per topic page ka size:** ~550–800 words visible text, reading-time chip 6–10 min.
- `hook`: 3–4 vakya, Indian analogy. CSS ke liye achhe analogies: tiffin ka dabba (box model: content=khaana, padding=packing, border=dabba, margin=dabbon ke beech jagah), rangoli, ghar ka naksha, shaadi ka pandal seating (flex/grid), railway coach seats, cricket field placement, school bench rows, sabzi mandi stalls, Diwali ki lighting (animation), mirror/photo frame, remote control (pseudo-classes), dukaan ka board (position fixed), dhaaga-patang (transition), kapde ka size chart (units).
- `points`: 4–6, har point me **term + uska kaam + kab use karna hai**.
- `deep`: 2 blocks, har ek 2–4 vakya — andar ka mechanism, ya galat-fehmi todna, ya real project example.
- `compare`: 3–4 rows ki table (X vs Y). Jahan do cheezein confuse karti hon wahan zaroor (px vs rem, margin vs padding, relative vs absolute, flex vs grid, auto-fill vs auto-fit, transition vs animation, display none vs visibility hidden, etc.).
- `before/after`: 1–4 entries har taraf; Stage 1.1 ke topics ko **real link** do jahan relevant (e.g. Selectors ← `global-attributes`; Colors ← `color-contrast`; Transitions/Animations → `prefers-reduced-motion`; Focus-related pseudo-class → `focus-styles`; Media queries ← `meta-tags` viewport; Print → `html5-apis-overview` na ho to chhod do).
- `code`: ≤ ~15 lines, chhota, chalne layak. **CSS topics me `demo:true` default** — `src` me `<style>` + HTML do taaki "Browser me ye aisa dikhega" me live render ho. Demo me colored boxes use karo taaki visual fark dikhe (flex/grid/position me boxes me label likho: "1", "2", "3"). Hover/focus topics me `note` me likho "Preview ke andar hover/Tab karo". Resizable demo chahiye (container queries, responsive) to `resize:horizontal;overflow:auto` wala wrapper use karo. **Demo me JavaScript nahi chalega** (sandbox) — design aisa karo ki sirf CSS se dikhe. Jo cheez render nahi hoti (Sass, Tailwind config, Houdini, print) uske liye `demo:false` + code + note.
- `mistakes`: exactly 2, wahi galtiyan jo beginners sach me karte hain.
- `quiz`: 1–2 sawal, jawab chhota.

**Tone:** Hinglish (Hindi Roman + English tech words). Chhote vakya. Har naya shabd pehli baar aaye to turant seedhi paribhasha. Dost jaisa, encouraging. Kabhi daraana nahi. **Emoji nahi.**
**Accuracy:** Koi bhi galat/outdated claim nahi. Browser support wali cheezein (`:has()`, `@layer`, container queries, subgrid, CSS nesting, `dvh/svh`, `color-mix()`, `hwb()`) — web search/MDN/caniuse se verify karke likho ("aaj ke sabhi major browsers me chalta hai" tabhi bolo jab pakka ho). MDN ka text copy mat karo — apne shabdon me likho. Specificity/cascade jaise topics me numbers (0,1,0 style) saaf samjhao.
**CSS-specific depth rules (chhodna nahi):**
- Box model: `box-sizing`, margin collapse, `outline` vs `border`.
- Selectors/pseudo/combinators: har listed selector ka ek mini-example + kab use.
- Cascade: origin → importance → layers → specificity → order, poora algorithm; `!important` kab nahi.
- Positioning + z-index: stacking context kya banata hai (position+z-index, opacity<1, transform, filter, isolation…) — "z-index kaam kyun nahi karta" wali galti zaroor.
- Units: kab px, kab rem/em, `%`, `vw/vh`, mobile par `dvh/svh` ka fark.
- Flex/Grid: main-axis vs cross-axis diagram jaisa mental model (text me), har property ka visual demo, **Grid vs Flexbox** topic me decision table.
- Responsive: mobile-first kyun, breakpoints content se, `clamp()` formula; Sass/Tailwind topics me "kab zaroorat hai, kab nahi" honest tareeke se batao.
- Accessibility jahan lage ek line: contrast, `:focus-visible`, `prefers-reduced-motion`, rem se user ka font-size respect, `display:none` vs screen reader.

---

## 6. WORKFLOW (is order me karo)

1. Zip extract karo. `npm install` (agar chahiye). Reference files padho (Section 1).
2. Tracker me `id:'s1-2'` ka syllabus dekho aur Section 2 ki table se match karo (index order same?). Chhota script chalake tracker ke topic names print karke apne `title` se compare karo.
3. `scripts/generate-study-pages.cjs` me `STAGES` array me ek entry jodo:
   ```js
   { id:'s1-2', dir:'stage-1-2', name:'Stage 1.2 — CSS Mastery', short:'Stage 1.2', chapters:[
     { id:'c1-2-1', name:'CSS Core — Every Selector & Property', topics:[...require('./study/ch3-a.cjs'), ...require('./study/ch3-b.cjs'), ...require('./study/ch3-c.cjs')] },
     { id:'c1-2-2', name:'Flexbox — Complete Reference', topics:require('./study/ch4.cjs') },
     { id:'c1-2-3', name:'CSS Grid — Complete Reference', topics:require('./study/ch5.cjs') },
     { id:'c1-2-4', name:'Responsive Design & Modern CSS', topics:require('./study/ch6.cjs') } ] }
   ```
   aur `EXTRAS` me `extras-c.cjs`, `extras-d.cjs` merge karo: `{ ...require('./study/extras-a.cjs'), ...require('./study/extras-b.cjs'), ...require('./study/extras-c.cjs'), ...require('./study/extras-d.cjs') }`.
4. **Chapter-by-chapter** likho: ek chapter ka content + extras → `npm run study` → browser me 2-3 pages dekho → agla chapter. Ek baar me 64 pages ek saath mat likho (quality girti hai).
5. **Stage 1.1 ke `~Stage 1.2 …` placeholders upgrade karo:** `scripts/study/extras-a.cjs` aur `extras-b.cjs` me `'~Stage 1.2 — …'` wali entries dhundo (`grep -n "~Stage 1.2"`). Jahan ab real page bana hai (jaise Typography, Selectors, Flexbox/Grid, Box model, Animations, Focus/Pseudo-classes, Colors) wahan `'~…'` hata ke **real slug** do. Phir `npm run study` dobara.
6. `LEARNING_PAGE_PROMPT.md` me Stage 1.2 ki table jod do (optional, short).
7. **Tracker ko haath mat lagao** — generator `STUDY_LINKS` aur "Padho" pill khud update karta hai (`/study/links.json` bhi).
8. `vite.config.js` dev rewrite already `/study/<stage>/<topic>/` handle karta hai — kuch badalna nahi.

---

## 7. TESTING (deliver karne se pehle SAB karo)

- `npm run study` bina error ke chale (unknown slug / tracker patch error aaye to fix).
- `npx vite --port 5173` chalao (background me, `pkill -f vite` MAT use karo — wo apni hi shell maar deta hai) aur `public/study/links.json` ke **saare URL + `/study/stage-1-2/` + `/study/study.css` + `/study/study.js` + `/tools/progress-tracker/`** par `curl` se 200 check karo.
- Playwright (ya similar) se **360px, 768px, 1280px** par saare pages kholo: `document.documentElement.scrollWidth <= viewport` (koi horizontal scroll nahi) aur koi `pageerror` nahi.
- 3-4 pages ke screenshot dekho (mobile + desktop): header, breadcrumbs, compare table (mobile par stacked), live demo iframe me render hua?
- Emoji scan: `public/study/**/*.html` me emoji regex se **0 match**.
- Tracker check: topic ka naam clickable + "Padho" pill, click par sahi page; page par "Maine samajh liya" dabao → tracker me wahi checkbox tick (`localStorage['devpath-v3']`).
- CSP: koi inline `<script>` (JSON-LD `type="application/ld+json"` ko chhodkar), koi `onclick`, koi non-allow-listed external resource nahi.
- Har page me saari 10 sections maujood, `mistakes` exactly 2, `compare` 3–4 rows, `before/after` ya "pehla topic" message.
- Syllabus coverage: har topic title ke har sub-item ka page me zikr hai (grep/read se check).

---

## 8. DELIVERABLE

- Final project zip: **`coodley-fixed-v17.zip`** (naam v16 se ek upar) — poora repo, **`node_modules/` aur `dist/` ke bina**.
- Saath me updated `LEARNING_PAGE_PROMPT.md` (agar badla).
- `present_files` se zip share karo. Reply chhota rakho: kya bana (64 topics, 4 chapters), kya test hua, kuch chhoota ho to saaf likho.
- Agar context/time kam pade: **poore chapters** complete karke do (aadhe chapter nahi), aur bata do ki kaun se chapters baaki hain — tracker order kabhi mat bigaadna.

## 9. DON'T LIST

- Design/CSS/JS template badalna, naye colours/fonts lana, emoji lana, framework (React) me page banana.
- Topic ka order ya `i` index badalna; slug baad me badalna.
- Sirf definition likh dena — "kyun, kaise, kab nahi" teeno chahiye.
- MDN/W3Schools se copy-paste, ya unverified browser-support claims.
- Inline scripts / `onclick`, ya `localStorage` ko tracker ke format ke alawa kisi aur key me tick likhna.
- Tracker file ko haath se edit karna (generator karta hai).

---

## 10. EK POORA WORKED EXAMPLE (isi level ka likho)

```js
// scripts/study/ch3-a.cjs  (topic 0)
{ i:0, slug:'box-model', icon:'box', title:'Box model — content, padding, border, margin; box-sizing',
  hook:`Tiffin ka dabba socho. Andar **khaana** (content), khaane ke aas-paas **packing/foil** (padding), upar **dabba khud** (border), aur dabbe ke bahar **doosre dabbon se doori** (margin). CSS me har element ek aisa hi dabba hai — chahe text ho, photo ho ya button.`,
  points:[
    `[[content]] — asli text/photo ka size ([[width]], [[height]]).`,
    `[[padding]] — content aur border ke beech ki **andar ki jagah**. Background iske neeche bhi failta hai.`,
    `[[border]] — dabbe ki deewar: moti-patli, rang, style (solid/dashed).`,
    `[[margin]] — dabbe ke **bahar** ki jagah. Background nahi hota, doosre elements ko door rakhta hai.`,
    `[[box-sizing: border-box]] — [[width]] me padding + border bhi gin lo. Bina iske 200px width + 20px padding = 240px ban jata hai!`],
  code:{ demo:true, src:`<style>
  *{box-sizing:border-box}
  .box{width:200px;padding:20px;border:6px solid #3de8b0;margin:16px;background:#e8fff7}
</style>
<div class="box">Main ek dabba hoon</div>`, note:`Browser DevTools me element select karo — box model ka rangeen diagram dikhega.` },
  mistakes:[ `Width 100% + padding laga ke dabba bahar nikal jana (border-box bhool gaye).`, `Margin aur padding ko ulta samajhna — andar = padding, bahar = margin.` ],
  quiz:[ { q:`[[width:200px; padding:20px; border:5px solid]] — content-box me total width kitni?`, a:`200 + 40 + 10 = 250px. border-box me wahi 200px rehti.` } ],
  recap:`Content → padding → border → margin. Hamesha [[border-box]] lagao.`,
  can:[ `Kisi bhi element ka size sahi hisaab se nikal sakte ho`, `DevTools me box model padh sakte ho` ] },

// scripts/study/extras-c.cjs
'box-model': {
  deep:[
   ['Margin collapse kya hota hai?', `Do upar-neeche wale blocks ka margin **jud kar bada wala** ban jata hai, jodta nahi. 30px aur 20px = 50px nahi, **30px**. Flex/Grid ke andar ye nahi hota.`],
   ['Real project me', `Poori site me ek line [[*,*::before,*::after{box-sizing:border-box}]] rakhte hain — isse har component ka size predictable ho jata hai. Tailwind/Bootstrap bhi yahi karte hain.`]],
  compare:{ title:'content-box vs border-box', head:['','content-box (default)','border-box'], rows:[
   ['width me kya judta','Sirf content','Content + padding + border'],
   ['200px width + 20px padding','Total 240px','Total 200px'],
   ['Layout ka hisaab','Mushkil','Aasaan, predictable'],
   ['Aaj kya use karein','Nahi','Haan, hamesha']]},
  before:[ ['semantic-elements','Har semantic tag (header, section…) bhi ek box hi hai.'] ],
  after:[ ['display-block-inline','Box ka behaviour display se badalta hai.'], ['flexbox-mental-model','Flex me har item ek box hota hai.'], ['~Stage 1.3 — JavaScript','JS se element ka size naapna (getBoundingClientRect).'] ] },
```

Ab shuru karo: pehle Section 1 ke reference padho, phir Chapter 1 ke topic 0 se likhna shuru karo.

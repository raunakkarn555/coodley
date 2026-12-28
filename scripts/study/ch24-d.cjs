// Stage 1.6 · Chapter c1-6-4 (UI/UX & Figma Basics) · topics 12-13
module.exports = [
{ i:12, slug:'build-portfolio-figma-to-code', icon:'wrench', title:'Build: design your portfolio in Figma, then implement it pixel-perfect with HTML/CSS or React',
  hook:`Ye **chhota-sa ghar banwana** hai: **pehle naksha (Figma), phir ghar (code)** — aur ghar naksha **jaisa hi** ho. Tum **apna portfolio** pehle **Figma me design** karoge, phir **HTML/CSS ya React me hubahu** banaoge. Ye **ek project me 3 skill** dikhata: **design sense, design-to-code, aur tokens/system thinking.** Recruiter ke liye **"design-to-code project stands out"** — kyunki zyadatar developers ye nahi karte.`,
  points:[
    `**Kyun portfolio:** **sabse asli** (tumhara apna), **sab jagah kaam aata**, aur **jis cheez ko tum design aur code dono karte** wo **tumhari kahani** hai. **Seekhne ka bonus:** content tumhara — "lorem ipsum" nahi.`,
    `**Phase 0 — Plan (content aur goal):** **Kaun dekhega?** (recruiter, client, freelance leads). **Kya dikhana?** (2-4 projects, about, skills, contact). **Ek goal:** "interview ke liye bulaye." **Content likho pehle** (text, project descriptions, links) — **design content ke hisaab se**, ulta nahi. **Sections:** Hero, Projects, About/Skills, Contact, (blog/resume link).`,
    `**Phase 1 — Research (chhota):** **5-8 achhe portfolios dekho** (developers/designers), **kya pasand/kya nahi** note. **Kya chhodna:** bahut animations, heavy intro. **Mood board** (Figma me rang/font ke udaharan). **Apna "personal brand":** 2-3 shabd (saaf, vibrant, minimal).`,
    `**Phase 2 — Foundation (tokens):** **Figma Variables/Styles:** **colors** (primary, neutrals 9 shades, semantic) **AA contrast**, **type scale** (1-2 fonts), **spacing (8-pt)**, **radius**, **shadow**; **light + dark modes**. **Ye hi code ke tokens banenge.**`,
    `**Phase 3 — Wireframe (mobile-first):** pehle **mobile (390)** low-fi — sections ka order, hierarchy, CTA. Phir **desktop (1440)**. **User flow:** recruiter 30 second me kya dekhe (naam, kya karte, 2 best projects, contact).`,
    `**Phase 4 — High-fi design (Figma):** **auto layout se**, **components** (Button, Card, Nav, Section heading, Tag) **variants ke saath**, **8-pt grid**, **sab states** (hover/focus), **mobile + desktop** (+ tablet agar chaaho). **Naming** saaf (layers, pages). **Dev-ready:** "Ready for dev" status, **assets** export-ready (SVG icons, optimized images).`,
    `**Phase 5 — Prototype/test (chhota):** **home → project detail** flow clickable; **2-3 dosto/senior** ko dikhao: "30 second me kya samjhe?" **Feedback** → design sudhaaro.`,
    `**Phase 6 — Implement (code):** **Stack chuno:** **plain HTML/CSS** (sabse seedha, design-to-code seekhne ko), ya **React + Vite/Next.js** (components jaise Figma). **Tokens pehle:** Figma Variables → **[[tokens.css]]** (CSS custom properties) **naam match.** **Components Figma ke jaise** (Button, Card). **Semantic HTML**, **mobile-first CSS**, **8-pt tokens**, **fluid type ([[clamp]])**, **a11y** (alt, labels, focus, contrast, skip link).`,
    `**"Pixel-perfect" ka sach:** matlab **design se mel** (spacing, size, font, rang, alignment) — **par 1px ke bahar bhi poora responsive** chale. **Figma 1440/390 par match**, **beech ke sizes me soch-samajh se.** **Tools:** **overlay** (Figma screenshot ko page par transparent rakho — PerfectPixel jaisa extension/DevTools overlay — **verify karo**), **DevTools se spacing naapo**, **Dev Mode se compare.** **Tokens se likho** (hardcoded nahi) to apne aap match.`,
    `**Phase 7 — Polish:** **hover/focus states**, **dark mode** ([[data-theme]]), **reduced motion**, **images optimize** (WebP/AVIF, width/height, lazy — performance chapter), **fonts** (swap, subset), **SEO meta** (title, description, OG image), **favicon**, **404.** **Lighthouse 90+** (Performance, A11y, SEO, Best practices) — **chapter 1 ka kaam yahan.** **Accessibility audit** (axe, keyboard).`,
    `**Phase 8 — Test aur ship:** **asli phone** par, **360/390/768/1024/1440**, **Slow 4G**, **zoom 200%**, **screen reader quick check.** **Deploy** (Vercel/Netlify/GitHub Pages/Cloudflare Pages), **custom domain** (optional), **Analytics** (privacy-friendly, optional). **Playwright/RTL ka ek chhota test** (testing chapter) — bonus.`,
    `**Phase 9 — Case study (portfolio ke andar):** **ek project page: "Is portfolio ko maine kaise banaya"** — **design process** (research, moodboard, tokens, Figma screenshots), **design vs code compare** (side-by-side), **challenges aur decisions**, **numbers** (Lighthouse scores, load time, a11y). **Figma file ka public view link** (aap chaaho to). **Ye hi "design-to-code" ka saboot.**`,
    `**Jaanch-suchi:** (1) Content pehle? (2) Tokens (Variables → CSS) naam match? (3) Components + variants Figma me? (4) Mobile-first? (5) 8-pt grid, type scale, AA contrast? (6) Figma vs code overlay match? (7) Semantic HTML + a11y? (8) Responsive (360–1440)? (9) Dark mode (agar chaaho)? (10) Lighthouse 90+? (11) Deployed + live link? (12) Case study (before/after, decisions)? (13) 30-second test se feedback?`,
    `**Galtiyan:** (1) **Content ke bina design** (lorem ipsum). (2) **Bahut fancy** (heavy animations/3D) — performance aur a11y gaye. (3) **Figma me sirf desktop.** (4) **Tokens nahi, hardcoded px/hex.** (5) **Design aur code ke naam alag.** (6) **"Pixel-perfect" sirf 1440 par**, beech me toota. (7) **Template copy** (apna nahi). (8) **A11y/performance chhodna.** (9) **Case study na likhna.** (10) **Live deploy nahi** (sirf screenshots). (11) **Sab projects daal dena** (best 2-4). (12) **Asli logos/brand assets** unki permission ke bina.`
  ],
  code:{demo:false, src:`# Portfolio: Figma -> Code roadmap (9 phase)
#
# 0 Plan        goal, audience, content (text/projects) pehle
# 1 Research    5-8 portfolios, moodboard, personal brand (2-3 shabd)
# 2 Foundation  Figma Variables/Styles: colors (AA), type scale, 8-pt spacing, radius, light/dark
# 3 Wireframe   mobile (390) pehle, phir desktop (1440); 30-second recruiter flow
# 4 High-fi     auto layout, components+variants, states, naming, Ready for dev
# 5 Prototype   home -> project detail; 2-3 logon ka feedback
# 6 Implement   tokens.css (Figma naam match) -> components -> semantic HTML -> mobile-first CSS
# 7 Polish      hover/focus, dark mode, reduced motion, images/fonts optimise, SEO meta
# 8 Test+Ship   asli phone, 360-1440, Slow 4G, zoom, axe; deploy
# 9 Case study  design vs code compare, decisions, Lighthouse numbers

# Folder (plain HTML/CSS ya React — dono chalte)
portfolio/
  index.html  (ya src/ with React components)
  styles/
    tokens.css       <- Figma Variables ka CSS roop
    base.css         <- reset, typography, body
    components.css   <- .btn, .card, .tag, .nav
  assets/            <- SVG icons, WebP/AVIF images
  README.md          <- live link + Figma link + case study

/* tokens.css — Figma Variables se naam match */
:root {
  --color-bg: #f8fafc;  --color-text: #0f172a;  --color-primary: #2563eb;
  --space-2: 8px; --space-4: 16px; --space-6: 24px; --space-8: 32px; --space-12: 48px;
  --radius-md: 8px;
  --text-md: 1rem; --text-xl: 1.5rem; --text-3xl: 2.5rem;
}
[data-theme="dark"] { --color-bg: #0b1220; --color-text: #e8edf5; --color-primary: #60a5fa; }

/* Pixel-perfect jaanch: Figma frame ka screenshot page par overlay (opacity 50%) — DevTools/extension
   se; spacing DevTools me naapo; Figma Dev Mode se compare (tokens ke naam se likho). */

# Case study ka dhaancha (portfolio ke andar)
#   Problem -> Research/moodboard -> Tokens -> Figma screens -> Design vs Code (side-by-side)
#   -> Challenges/decisions -> Numbers (Lighthouse 9x, LCP 1.8s, a11y 100) -> Seekh`, note:`Pehle content aur Figma foundation (tokens), phir code me tokens ke naam match karke implement karo. Pixel-perfect ka matlab design se mel par responsive bhi; tokens se likho to apne aap match hota hai. Lighthouse, a11y aur performance ka dhyan rakho, aur case study me design vs code compare dikhao. Overlay extensions aur tool features verify karo.`},
  mistakes:[
    `**Content ke bina design** karna aur **tokens ki jagah hardcoded px/hex.** Pehle content likho; Figma Variables ko CSS custom properties me naam match karke jodo.`,
    `**"Pixel-perfect" sirf 1440 par** aur **a11y/performance chhodna.** 390 aur 1440 dono par mel, beech me responsive; Lighthouse 90+ aur a11y check.`],
  quiz:[
    {q:`Design-to-code portfolio ke mukhya phase kya hain?`, a:`Plan/content → research → foundation (tokens) → wireframe (mobile-first) → high-fi Figma (components, states) → prototype/test → implement (tokens.css, semantic HTML) → polish (a11y, performance, dark mode) → test aur deploy → case study.`},
    {q:`Pixel-perfect ka sahi matlab aur kaise hasil karein?`, a:`Design ke spacing/size/font/rang se mel, par beech ke sizes me bhi responsive. Tokens se likho (hardcoded nahi), Figma overlay aur DevTools se naapo, Dev Mode se compare.`}],
  recap:`Portfolio design-to-code: plan/content, research, tokens (Figma Variables → CSS), mobile-first wireframe, high-fi (auto layout, components, states), prototype test, implement (naam match, semantic, mobile-first), polish (a11y, perf, dark), deploy, case study (design vs code). Pixel-perfect = mel + responsive. Lighthouse 90+.`,
  can:[`Apna portfolio Figma me design karke tokens ke saath code me utaar sakte ho.`, `Design vs code compare aur numbers ke saath case study likh sakte ho.`]},

{ i:13, slug:'interview-designer-collaboration-handoff', icon:'users', title:'Interview: How do you collaborate with designers and handle design-to-code handoff?',
  hook:`Developer aur designer **ek hi imarat ke do mistri** hain — ek **naksha** banata, doosra **deewar uthata.** Naksha aur deewar me **faasla** ho to ghar tedha. Interviewer ye isliye poochta hai kyunki **teams me sabse bada ghaata** designer-developer ke beech ke **"galat-fehmi"** se hota hai. Dhaancha: **"Shuru se saath → saath ki bhasha (tokens/components) → handoff checklist → states/edge cases → review/QA → feedback loop."**`,
  points:[
    `**Interviewer kya dekhta hai:** (1) **Shuru se saath** (handoff aakhri me nahi). (2) **Common bhasha** (tokens, components). (3) **Poochhne ki aadat** (edge cases). (4) **Respect/communication** ("designer bhi sahi"). (5) **Practical process** (Figma, Storybook, review). (6) **Trade-offs** ( feasibility, performance, a11y ).`,
    `**Principle 1 — Handoff nahi, "saath-saath":** design **khatam hone ke baad** developer ko "phenkna" galat. **Shuru se** (kickoff, wireframe stage) developer **feasibility** batata ("ye animation heavy", "ye API se aayega"), designer **kaaran** batata. **Chhoti, baar-baar baat** (weekly sync, Slack, Figma comments) — ek badi handoff meeting nahi.`,
    `**Principle 2 — Ek common bhasha: design system + tokens:** **Figma Variables/Styles = CSS tokens** (naam match), **Figma components = code components** (Button, Input, Card), **variants = props.** Isse "ye 16px?" ki jagah "[[space-4]]". **Storybook** = living docs jahan designer **code ke asli components** dekh sake. **Design system sab ka sach ka ek source.**`,
    `**Handoff checklist (designer se):** (1) **Tokens/variables** ke naam. (2) **Components jo pehle se hain** (naya nahi). (3) **Sab states:** hover, focus, active, disabled, **loading, empty, error, success, offline.** (4) **Responsive behavior:** 320/768/1440 par, kya badlega (stack, hide, truncate). (5) **Edge cases:** bahut lamba text, 0/1/1000 items, kharab image, Hindi text. (6) **Animations:** duration, easing, trigger, reduced-motion. (7) **A11y:** focus order, labels, alt text, contrast, keyboard. (8) **Assets:** SVG icons, optimised images (format/sizes). (9) **Content:** asli copy, error messages. (10) **"Ready for dev" status, version/changes.**`,
    `**Developer kya karta (apni taraf):** **Dev Mode se inspect**, **tokens se match** (copy-paste nahi), **maujooda components reuse**, **poochhta jab kuch na ho** (state/edge), **early feedback** ("ye pattern asaan/mehnga"), **chhote steps me demo** (Storybook/preview link) — **designer ko pehle dikhao, aakhir me nahi.**`,
    `**"Design vs code" ke farak ko kaise sambhaalte:** **Figma ek screen size dikhata**, code **sab sizes** — **developer tay karta (designer se milkar)** beech ke breakpoints. **Browser rendering** alag (font smoothing, scrollbar). **Pixel-perfect nahi, "design ke iraade se mel"** — par **spacing/hierarchy/rang** me mel. **Visual QA:** designer ke saath **side-by-side review** (preview link), **overlay**, **checklist.**`,
    `**Review aur QA process:** **PR me Storybook/preview link**, **designer review** (comment), **visual regression tests** (Chromatic/Playwright — design system chapter) se **unintended change** pakdo, **a11y check (axe)**, **design QA ticket** ("spacing 12 ki jagah 16"). **Bug vs change-request** alag batao (tay hone par badlav = naya kaam).`,
    `**Disagreement sambhalna:** **dono ka maksad user/product.** **Data/test se faisla** ("5 users test"), **trade-off batao** ("ye animation LCP badhata; alternative ye"), **prototype/spike** se dikhao (2-4 ghante), **respect** ("designer ka domain UX/visual; mera feasibility/performance"). **"Nahi ho sakta" mat bolo** — **"aise ho sakta, ye keemat"** bolo. **Ego nahi.**`,
    `**Feasibility, performance, a11y ko design me laana:** **performance budget** ("hero image 150KB"), **a11y** (contrast tokens pehle se AA), **kya mehnga** ( bahut custom animation, bahut fonts ). **Design system ke andar** rakhne se ye **default me sahi.** **Developer = guardrails.**`,
    `**Tools (verify karo, badalte rehte):** **Figma (Dev Mode, Variables, comments)**, **Storybook** (living components), **Chromatic** (visual review), **Style Dictionary/Tokens Studio** (token sync), **Code Connect** (Figma ↔ code components), **Slack/Loom** (video walkthrough), **Jira/Linear** (design QA tickets). **Tool se zyada process.**`,
    `**Udaharan (jawab me bolo):** "Pichhle project me designer ne **modal ka sirf default state** diya tha. Maine **checklist se poochha:** loading, error, bahut lamba content, mobile par kaise? Hum **15 minute call** par aaye, usne **states aur mobile behavior** banaya. Maine **Storybook link** share kiya, usne **do jagah spacing** theek karwayi. **Tokens match** the isliye hum dono ek hi bhasha me baat kar sake."`,
    `**Follow-up sawal (taiyar raho):** "**Design system nahi hai to?**" (chhota shuru — tokens + 5 components, designer ke saath naming). "**Designer ne aisa design diya jo implement mushkil?**" (feasibility batao, alternative do, prototype dikhao). "**Pixel-perfect kitna zaroori?**" (intent par mel, tokens se). "**Design badal gaya dev ke beech?**" (scope/change-request, versioning, early sync). "**Developer ko design skill kyun?**" (behtar sawal, edge cases, products). "**Designer jo code nahi jaanta, usse?**" (Storybook, preview links, simple bhasha). "**Remote/async me?**" (Loom, Figma comments, written spec).`,
    `**Zubani jawab (apne shabdon me):** "Main designer ke saath shuru se judta hoon, handoff ke aakhri me nahi — wireframe stage par hi feasibility aur performance par feedback deta hoon. Hum ek common bhasha rakhte hain: Figma variables aur components code ke tokens aur components se naam me match karte hain, aur Storybook living docs hai. Handoff par ek checklist: saare states — loading, empty, error — responsive behavior, edge cases, animations aur accessibility. Main Dev Mode se inspect karta hoon par tokens se likhta hoon, copy-paste nahi, aur preview link se designer ko jaldi dikha kar review leta hoon. Disagreement ho to data ya chhote prototype se faisla karta hoon aur 'nahi ho sakta' ki jagah 'ho sakta hai, ye keemat' bolta hoon."`,
    `**Aam galtiyan jawab me:** (1) **"Designer jo de, wahi banata hoon"** (poochhna nahi). (2) **Handoff = aakhri me phenkna.** (3) **States/edge cases ka zikr nahi.** (4) **Tokens/design system ka zikr nahi.** (5) **Dev Mode copy-paste.** (6) **"Designers samajhte nahi"** wala rukh (respect nahi). (7) **Process/review/QA nahi.** (8) **Udaharan nahi.** (9) **"Pixel-perfect ya kuch nahi"** (dogma).`
  ],
  code:{demo:false, src:`// Jawab ka dhaancha — 6 kadam
//
// 1) SAATH SHURU SE     wireframe stage par feasibility/performance feedback, chhoti baar-baar baat
// 2) COMMON BHASHA      Figma Variables/Styles = CSS tokens ; Figma components = code components
//                       variants = props ; Storybook = living docs
// 3) HANDOFF CHECKLIST  tokens, reuse, STATES (loading/empty/error), responsive, edge cases,
//                       animation, a11y, assets, content, "Ready for dev"
// 4) SAMJHO/POOCHHO     Dev Mode inspect; guess nahi; tokens se likho; edge cases poochho
// 5) REVIEW/QA          preview/Storybook link, designer review, visual regression, axe, design-QA ticket
// 6) FEEDBACK LOOP      data/prototype se faisla; "ho sakta hai, ye keemat"; retro
//
// Handoff checklist (designer se):
//   [ ] Tokens/variables ke naam       [ ] Maujooda components reuse
//   [ ] States: hover focus disabled loading empty error success offline
//   [ ] Responsive: 320 / 768 / 1440 par kya badlega
//   [ ] Edge cases: lamba text, 0/1/1000 items, Hindi text, kharab image
//   [ ] Animation: duration/easing/reduced-motion   [ ] A11y: focus order, labels, contrast
//   [ ] Assets: SVG icons, optimised images         [ ] Content: asli copy/errors
//
// Chhota udaharan jo bol sakte ho:
//   "Modal ka sirf default state aaya tha. Maine states aur mobile behavior poochha,
//    15 min call, designer ne banaya, Storybook link se review, tokens match the isliye
//    hum ek hi bhasha me the."`, note:`Jawab ka dhaancha: shuru se saath, common bhasha (tokens/components), handoff checklist, poochhna, review aur QA, aur feedback loop. Disagreement me data ya prototype aur "ho sakta hai, ye keemat" jaisi bhasha. Apna asli udaharan jodo. Tools ke features verify karo.`},
  mistakes:[
    `**"Designer jo de wahi banata hoon"** (states/edge cases poochhe bina) aur **handoff ko aakhri me phenkna.** Shuru se saath judo, checklist se states aur edge cases poochho.`,
    `**Tokens/design system ka zikr na karna** aur **"nahi ho sakta"** bolna. Common bhasha (tokens, components, Storybook) batao; "aise ho sakta hai, ye keemat" jaisa trade-off bolo.`],
  quiz:[
    {q:`Interview: Designers ke saath collaboration aur handoff kaise handle karte ho?`, a:`**Shuru se saath** (feasibility feedback) → **common bhasha** (Figma variables/components = tokens/components, Storybook) → **handoff checklist** (states, responsive, edge cases, animation, a11y, assets) → Dev Mode se inspect par tokens se likhna → **review/QA** (preview link, visual regression, axe) → data/prototype se disagreement.`},
    {q:`Design aur code me farak aaye to kaise sambhaalte?`, a:`Figma ek size dikhata, code sab sizes — beech ke breakpoints designer ke saath tay; "intent se mel" (spacing, hierarchy, rang) par zor, tokens se likho; side-by-side visual QA aur overlay; bug aur change-request alag.`}],
  recap:`6 kadam: shuru se saath, common bhasha (tokens/components/Storybook), handoff checklist (states, responsive, edge cases, animation, a11y, assets), poochho + Dev Mode + tokens, review/QA (preview, visual regression, axe), feedback loop (data/prototype, "ho sakta, ye keemat"). Udaharan. Dogma nahi.`,
  can:[`Designer ke saath collaboration aur handoff ka jawab 2 minute me de sakte ho.`, `Handoff checklist se states aur edge cases pehle hi pakad sakte ho.`]},
];

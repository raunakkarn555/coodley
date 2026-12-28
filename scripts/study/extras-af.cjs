// Extra depth for Stage 1.6 · Chapter 4 (UI/UX & Figma Basics) · topics 0-13 (keyed by slug)
module.exports = {
'ux-vs-ui-process': {
  deep:[
    ['Developer ko UX kyun aana chahiye', `Jo developer sirf "design jaisa banata" wo **adhoora** hai. UX samajhne wala **behtar sawal** poochta (empty state me kya? error par kya?), **edge cases** pakadta, aur **chhote UX faisle** khud sambhaal leta (button ka naam, error ka tone). Yahi **senior developer** ki pehchaan hai — "bas code" nahi, **product** banata hai.`],
    ['Research kitna kam bhi kaam kare', `Bade research ki zaroorat nahi. **5 asli users se 20 minute baat** bahut kuch batati hai. Jab tak asli log nahi dekhe, **"mujhe lagta hai"** andaza hai, saboot nahi. **Khud ko user maanna** sabse aam galti — tum **jaante** ho app kaise bani, user nahi.`]],
  compare:{title:'UX vs UI', head:['Pehlu','UX','UI'], rows:[
    ['Sawal','Kaam kaise hota?','Kaisa dikhta?'],
    ['Kya','Research, flow, structure, feedback','Rang, typography, buttons, spacing'],
    ['Nakaami','Sundar par bekaar','Kaam kare par kharab dikhe'],
    ['Rishta','Poora anubhav','UX ka dikhne wala hissa']]},
  before:[['why-react','Product ke liye UI banane ki neev.'],['what-is-a-design-system','Design system ka vichaar.']],
  after:[['visual-design-principles','Screen ko saaf kaise banayein.'],['figma-basics-auto-layout','Design ka tool: Figma.']] },

'visual-design-principles': {
  deep:[
    ['Squint test aur 5-second test', `Aankh **halki band** karke screen dekho — jo **sabse pehle** dikhta wahi tumhari **hierarchy** hai. Wo **sabse zaroori** cheez hai ya nahi? **5-second test:** kisi ko 5 sec dikhao, poochho "kya yaad?" — jo yaad na aaye wo **dab gaya.** Dono **muft** aur turant.`],
    ['Whitespace kaam hai, bekaar nahi', `Bhida hua UI **thaka deta** aur hierarchy bigaadta. Khaali jagah **groups alag** karti, **dhyan** zaroori cheez par laati. Par itni bhi nahi ki cheezein bikhri lagein — **proximity** (judi cheezein paas) aur **whitespace** (alag cheezein door) ka **santulan** hi kala hai.`]],
  compare:{title:'Principle aur uska kaam', head:['Principle','Kaam','Galti'], rows:[
    ['Hierarchy','Kya pehle dikhe','Sab bada/bold'],
    ['Contrast','Zaroori ko alag karna','Do-teen primary buttons'],
    ['Proximity','Judi cheezein paas','Label door'],
    ['Whitespace','Saans, dhyan','Bhida UI']]},
  before:[['ux-vs-ui-process','UX aur UI.']],
  after:[['typography-design','Text ka design.'],['colour-theory-design','Rang ka design.']] },

'typography-design': {
  deep:[
    ['Type scale se hierarchy', `Random sizes (13, 17, 22) ki jagah **ek ratio** (jaise 1.25) se banaya hua set. Isse **hierarchy saaf**, design lay me, aur faisle kam. **Tokens** me daalo; Figma text styles aur CSS variables ka naam match rahe. **Body 16px** se chhota nahi — mobile par padhna mushkil.`],
    ['Hindi aur Devanagari ki alag zarooratein', `Latin font Devanagari ko **support nahi** karta — **Noto Sans Devanagari, Mukta, Hind** jaise chuno. Matra ke liye **line-height zyada** (~1.6-1.8) aur size thoda bada. **Hinglish** me Latin aur Devanagari ka baseline/size **match** karo. Fonts ki availability **verify karo.**`]],
  compare:{title:'Typography ke niyam', head:['Cheez','Achha','Galat'], rows:[
    ['Fonts','1-2','3+'],
    ['Body size','16px+','12px'],
    ['Line-height (body)','1.4-1.6','1.0'],
    ['Line length','45-75 akshar','120 akshar']]},
  before:[['visual-design-principles','Hierarchy.'],['typography','CSS typography.'],['font-optimisation','Fonts ka performance.']],
  after:[['colour-theory-design','Rang.'],['layout-grid-8-point','Layout.']] },

'colour-theory-design': {
  deep:[
    ['Kam rang, zyada shades', `UI me indradhanush nahi — **ek primary + neutrals (9-10 shades) + semantic (success/warning/danger/info).** Har rang ke **50-900 shades** tokens me. **60-30-10** se santulan: 60% neutral, 30% secondary, 10% accent. **Accent kam = asardaar.**`],
    ['Rang akele par bharosa nahi', `Rang-andh log aur kam-dikhne wale users ke liye **error sirf laal** kaafi nahi — **icon + text** bhi. **Link underline.** **Chart me labels/patterns.** WCAG AA: normal text **4.5:1**, bada text aur UI **3:1.** Rang ka sanskritik arth bhi dekho (laal Bharat me shubh bhi hai).`]],
  compare:{title:'Contrast ratios (WCAG)', head:['Cheez','AA','AAA'], rows:[
    ['Normal text','4.5:1','7:1'],
    ['Bada text (18pt+ / 14pt bold)','3:1','4.5:1'],
    ['UI components, icons','3:1','-']]},
  before:[['typography-design','Typography.'],['color-contrast','Contrast ki buniyaad.'],['design-tokens','Rang tokens.']],
  after:[['layout-grid-8-point','Layout.'],['theming-dark-mode-strategy','Dark mode me rang.']] },

'layout-grid-8-point': {
  deep:[
    ['Spacing me faisle kam', `"12 ya 14px?" ki behes **8-point scale** (8, 16, 24, 32...) se khatam. **4 half-step.** Design (Figma) aur code (CSS tokens) **ek hi scale**. Isse developers aur designers **ek bhasha** bolte. **Touch target 44px+** bhi isi soch se.`],
    ['12-column kyun', `12 ko **2, 3, 4, 6** se barabar baanta ja sakta, to ek grid me kai layouts (2x6, 3x4, 4x3). Desktop 12, tablet 8, mobile 4 aam hai. **Grid todo to jaanbujh kar** (full-bleed hero), anjaane me nahi.`]],
  compare:{title:'Spacing tokens', head:['Token','Value','Kab'], rows:[
    ['space-2','8px','Judi cheezein'],
    ['space-4','16px','Card padding'],
    ['space-6','24px','Gutter'],
    ['space-12','48px','Section ke beech']]},
  before:[['visual-design-principles','Proximity aur whitespace.'],['design-tokens','Spacing tokens.']],
  after:[['figma-basics-auto-layout','Auto layout me spacing.'],['mobile-first-responsive-design','Responsive grid.']] },

'figma-basics-auto-layout': {
  deep:[
    ['Auto layout = Flexbox', `Frame par **Shift+A:** direction = [[flex-direction]], gap = [[gap]], padding = [[padding]], alignment = [[justify-content/align-items]], **Hug** = auto, **Fill** = [[flex-grow]], **Fixed** = [[width]]. Content badle to frame **apne aap** badle. Isliye design **seedha CSS me** soch sakte ho.`],
    ['Components aur variants = React', `**Main component** + **instances** (copies); main badlo to sab badle. **Variants** (Type, Size, State) + **properties** (boolean, text, instance swap) = **props.** **Naming code se match:** [[Button]] ke variants [[variant/size/disabled]]. Yahin se **design system** shuru hota.`]],
  compare:{title:'Figma ↔ Code', head:['Figma','Code'], rows:[
    ['Frame','div'],
    ['Auto layout','Flexbox'],
    ['Component','React component'],
    ['Variant / property','Prop']]},
  before:[['layout-grid-8-point','Spacing scale.'],['flexbox-mental-model','Flexbox ka dimaagi model.']],
  after:[['figma-dev-mode-handoff','Developer ka Figma.'],['figma-prototyping-user-flows','Prototype.']] },

'figma-dev-mode-handoff': {
  deep:[
    ['Generated CSS reference hai, code nahi', `Dev Mode **absolute px aur hardcoded hex** deta, tumhare **tokens/components nahi.** Isse seedha copy karoge to design aur code **alag** ho jaayenge. **Figma Variables ↔ CSS custom properties** (naam match), **Figma mode ↔ data-theme.** "Nearest token guess" mat karo — **designer se poochho.**`],
    ['Design me ek hi screen size dikhta', `Figma me 390 aur 1440 dikhte; **beech ke sizes** (320, 768) ka behavior **tumhe tay** karna (designer se milkar). **States** (hover, error, empty) na ho to **poochho.** **Handoff checklist** isi liye hai.`]],
  compare:{title:'Dev Mode: kya lo, kya nahi', head:['Cheez','Karo'], rows:[
    ['Spacing/typography','Inspect karke tokens se match'],
    ['Generated CSS','Reference, copy-paste nahi'],
    ['Icons','SVG export, currentColor'],
    ['Images','WebP/AVIF, sahi size']]},
  before:[['figma-basics-auto-layout','Figma basics.'],['design-tokens','Tokens.'],['theming-dark-mode-strategy','Modes aur theme.']],
  after:[['figma-prototyping-user-flows','Prototype.'],['interview-designer-collaboration-handoff','Interview.']] },

'figma-prototyping-user-flows': {
  deep:[
    ['Sasta test, mehnga bug', `Code likhne ke baad badlav **10x mehnga.** Prototype me **1 din me** idea test: 5 users ko kaam do, **think aloud**, tum **chup** raho. Har atakna ek design bug. **Fidelity sawal ke hisaab se:** flow ka sawal → low-fi; feel ka sawal → high-fi.`],
    ['Prototype spec nahi hai', `Prototype **dikhata**, par data, validation, network **nahi.** Developer ko dikhao par **states, edge cases, data** alag likho. "Prototype jaisa" ka matlab poora behavior nahi. **Smart animate** ke liye **layer naam match** zaroori.`]],
  compare:{title:'Fidelity', head:['Level','Kab','Banane me'], rows:[
    ['Low-fi (boxes)','Flow/structure ka sawal','Ghante'],
    ['Mid-fi','Layout check','Aadha din'],
    ['High-fi (animation)','Feel/stakeholder','Din']]},
  before:[['ux-vs-ui-process','Flow aur wireframe.'],['figma-basics-auto-layout','Figma basics.']],
  after:[['common-ui-patterns-states','UI patterns aur states.'],['usability-heuristics-testing','Usability test.']] },

'common-ui-patterns-states': {
  deep:[
    ['Har state design karo', `Default ke alawa: **hover, focus, disabled, loading (skeleton), empty (CTA), error (kya hua + upay), offline, success.** Production me **error aur empty** sabse zyada marte, par designs me chhoot jaate. Har component/screen ke liye **states ki list** banao.`],
    ['Error aur empty ki bhasha', `**Error:** "Error 500" nahi — "Order load nahi ho paya, shayad internet band hai. Dobara koshish karein." **Blame nahi**, **upay saath**, user ka data bacha. **Empty:** chhota icon + saaf message + **ek action.** Khaali screen nahi. [[role="alert"]], icon + text.`]],
  compare:{title:'Loading patterns', head:['Pattern','Kab'], rows:[
    ['Skeleton','Lambi load, layout pata (CLS kam)'],
    ['Spinner','Chhota (<1s)'],
    ['Progress bar','Maaloom waqt'],
    ['Optimistic UI','Turant dikhao, fail par wapas']]},
  before:[['figma-prototyping-user-flows','Flows.'],['accessible-forms','Form patterns.']],
  after:[['mobile-first-responsive-design','Mobile par patterns.'],['usability-heuristics-testing','Heuristics.']] },

'mobile-first-responsive-design': {
  deep:[
    ['Bharat me mobile default hai', `Zyadatar users **sasti Android + dheema net** par. Isliye **360-390px par pehle design/test**, **bhaari images/fonts nahi**, **JS kam**, **OTP/UPI flows** ka dhyan, **vernacular** text se layout na toote. **Mobile-first extra nahi, default.**`],
    ['Breakpoint content se', `Breakpoint "iPhone width" par nahi — **jahan content toote** wahan. **Fluid** ([[%]], [[fr]], [[clamp]], grid auto-fit) se kam breakpoints chahiye. **Hover** par nirbhar UI mobile par toot-ta; [[@media (hover: hover)]]. **Touch target 44px+**, thumb zone.`]],
  compare:{title:'Mobile-first CSS', head:['Pehlu','Mobile-first','Desktop-first'], rows:[
    ['Base','Chhoti screen','Badi screen'],
    ['Media query','min-width (jodo)','max-width (ghatao)'],
    ['Code','Halka','Zyada override'],
    ['Performance','Mobile par achha','Mobile bhaari']]},
  before:[['common-ui-patterns-states','Patterns.'],['mobile-first-approach','CSS ka mobile-first.'],['core-web-vitals','Mobile performance.']],
  after:[['usability-heuristics-testing','Usability.'],['practice-redesign-indian-app-screen','Practice redesign.']] },

'usability-heuristics-testing': {
  deep:[
    ['Heuristics checklist hain, kanoon nahi', `Nielsen ke 10 **thumb ke niyam** — **jaanch-suchi.** Kisi screen ko 10 sawalon se jaancho: status dikhta? bhasha apni? undo? consistency? galti rokna? yaad nahi pehchano? shortcut? minimal? error recovery? help? **Zyadatar badi problems** yahin pakad me aati.`],
    ['5 users: pattern dhundo, statistics nahi', `5 users **pattern** dikha dete (andaza ~85% badi problems, **verify karo**) — "statistical proof" nahi. **Leading sawal nahi**, **madad nahi**, **chup raho.** **Chhote kai round** (test → sudhaar → test) ek bade test se behtar. Severity (0-4) se prioritise.`]],
  compare:{title:'Heuristic evaluation vs usability test', head:['Pehlu','Heuristic evaluation','Usability test'], rows:[
    ['Kaun','Expert/developer','Asli users'],
    ['Kab','Pehle, sasta','Prototype/live'],
    ['Pakadta','Aam niyam todna','Asli atakna'],
    ['Kami','Users nahi','Samay lagta']]},
  before:[['common-ui-patterns-states','Patterns aur states.'],['mobile-first-responsive-design','Mobile.'],['figma-prototyping-user-flows','Prototype.']],
  after:[['practice-redesign-indian-app-screen','Redesign practice.'],['storybook-a11y-addon','A11y checks.']] },

'practice-redesign-indian-app-screen': {
  deep:[
    ['"Kyun" hi asli kaam hai', `"Mujhe sundar laga" interview me kuch nahi. **Har badlav principle/heuristic se jodo:** "Pay button thumb zone me (Fitts + ergonomics)", "Error me kitna chahiye + Add money (recovery)". Isse tum **designer jaise soch** dikhate ho. **Trade-offs** bhi likho.`],
    ['Brand aur nakal ka dhyan', `Kisi company ka **logo/brand asset copy karke "official" dikhana** galat (copyright/trademark). Apne kaam ko **"unofficial concept — learning project"** likho, **generic/placeholder branding** rakho. **Flow aur layout apna.** Aisi page publish mat karo jo asli app jaisi lage.`]],
  compare:{title:'Achha vs kamzor redesign', head:['Pehlu','Kamzor','Achha'], rows:[
    ['Kaaran','Sundar laga','Principle/heuristic'],
    ['Scope','Poori app','Ek screen, 1-3 problems'],
    ['Test','Nahi','2-3 users'],
    ['Branding','Asli logo copy','Generic, unofficial concept']]},
  before:[['usability-heuristics-testing','Heuristics.'],['mobile-first-responsive-design','Mobile.'],['colour-theory-design','Rang.']],
  after:[['build-portfolio-figma-to-code','Ab portfolio design-to-code.']] },

'build-portfolio-figma-to-code': {
  deep:[
    ['Pixel-perfect ka sach', `Matlab **design ke iraade se mel** (spacing, size, font, rang) — par **1440 ke bahar bhi responsive.** **Tokens se likho** (hardcoded nahi) to mel apne aap. **Overlay** (Figma screenshot page par), DevTools se naapo, Dev Mode se compare. Sirf ek size par match = adhoora.`],
    ['Case study hi project ko chamkata hai', `Portfolio ke andar ek page: **"Maine ye kaise banaya"** — research, tokens, Figma screens, **design vs code side-by-side**, decisions, **Lighthouse numbers.** Ye **design-to-code ka saboot** hai. Zyadatar developers ye nahi dikhate — isliye **alag** dikhta.`]],
  compare:{title:'Phase aur output', head:['Phase','Output'], rows:[
    ['Foundation','Figma Variables → tokens.css'],
    ['Design','Components + variants + states'],
    ['Implement','Semantic, mobile-first, tokens se'],
    ['Polish + ship','Lighthouse 90+, a11y, deploy, case study']]},
  before:[['practice-redesign-indian-app-screen','Pichhla practice.'],['figma-dev-mode-handoff','Handoff.'],['build-lighthouse-50-to-90','Performance project.'],['build-design-system-project','Design system project.']],
  after:[['interview-designer-collaboration-handoff','Interview me bolo.'],['what-is-nodejs-v8-libuv','Agla unit Backend: Node.js kya hai.']] },

'interview-designer-collaboration-handoff': {
  deep:[
    ['Handoff nahi, saath-saath', `Design **khatam hone ke baad** developer ko "phenkna" galat. **Shuru se** judo: wireframe par feasibility/performance feedback. **Common bhasha:** Figma Variables/components = CSS tokens/code components, **Storybook** living docs. Chhoti, baar-baar baat > ek badi handoff meeting.`],
    ['"Nahi ho sakta" nahi, "ho sakta, ye keemat"', `Disagreement me **ego nahi.** **Data/test**, **chhota prototype (2-4 ghante)**, aur **trade-off** ("ye animation LCP badhata; ye alternative"). Designer ka domain UX/visual, tumhara feasibility/performance/a11y. **Guardrails** design system me daalo (AA tokens, performance budget).`]],
  compare:{title:'Junior vs senior jawab', head:['Pehlu','Junior','Senior'], rows:[
    ['Shuruaat','Design aane ka intezaar','Shuru se judta'],
    ['Handoff','Copy-paste CSS','Tokens + checklist + states'],
    ['Disagreement','"Nahi ho sakta"','"Ho sakta hai, ye keemat"'],
    ['QA','Nahi','Preview link + visual regression']]},
  before:[['figma-dev-mode-handoff','Dev Mode.'],['build-portfolio-figma-to-code','Design-to-code project.'],['interview-reusable-component-library','Pichhla interview.']],
  after:[['what-is-nodejs-v8-libuv','Agla unit Backend: Node.js kya hai.']] },
};

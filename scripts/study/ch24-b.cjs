// Stage 1.6 · Chapter c1-6-4 (UI/UX & Figma Basics) · topics 4-7
module.exports = [
{ i:4, slug:'layout-grid-8-point', icon:'grid', title:'Layout systems — 8-point spacing grid, 12-column grid',
  hook:`**Graph paper** par likhne se lakeer seedhi aur gap barabar rehte hain; saade kagaz par tedhi ho jaati hain. **Layout system** wahi graph paper hai: **8-point grid** (har gap 8 ka multiple) aur **12-column grid** (page ke 12 barabar hisse). Isse **spacing me "mujhe lagta hai 13px"** wali behes khatam, aur design **lay me, saaf, aur developer ke liye aasaan** ho jaata. **Niyam: spacing me 8 ke multiples.**`,
  points:[
    `**8-point spacing grid:** saari **spacing aur size 8 ke multiples** — 8, 16, 24, 32, 40, 48, 64. **Half-step 4** chhote gap ke liye (4, 12 bhi chalta). **Kyun 8:** zyadatar screens ke size 8 se divide hote (aur 2x/3x displays par saaf pixels), faisla kam ("12 ya 14?" nahi), **consistent rhythm.**`,
    `**Spacing scale tokens:** [[--space-1: 4px]], [[--space-2: 8px]], [[--space-3: 12px]], [[--space-4: 16px]], [[--space-6: 24px]], [[--space-8: 32px]], [[--space-12: 48px]]. **Components me sirf in tokens.** Design (Figma) aur code (CSS) **same scale.**`,
    `**Padding vs margin vs gap:** **padding** (component ke andar), **margin** (bahar), **gap** (flex/grid ke bacchon ke beech — **tarjeeh**). **Proximity niyam:** judi cheezein **chhota gap** (8), alag section **bada gap** (32-48).`,
    `**Component size bhi 8 par:** button height 40/48, input 40/48, icon 16/24, avatar 32/40/48. **Touch target kam se kam 44-48px** (mobile; WCAG 2.2 ka AA minimum 24px, par 44+ behtar — **verify karo**). Chhote button mobile par frustration.`,
    `**Column grid (12-column):** page ko **12 barabar columns** me baanto (gutter = beech ka gap, margin = bahar ka). **12 isliye** ki 2, 3, 4, 6 se divide hota (2 col = 6+6, 3 col = 4+4+4, 4 col = 3+3+3+3). Desktop 12, tablet 8, mobile 4 columns — aam padhti.`,
    `**Grid ke hisse:** **Columns** (content ke khaane), **Gutters** (columns ke beech, aam 16/24/32), **Margins** (screen ke kinaare, 16 mobile / 24-64 desktop), **Container** (max-width, jaise 1200px, centered). **Content grid ke andar**, grid ke bahar bahut kam.`,
    `**CSS me grid banana:** [[display: grid; grid-template-columns: repeat(12, 1fr); gap: 24px;]] aur item par [[grid-column: span 4]]. **Ya** [[repeat(auto-fit, minmax(280px, 1fr))]] (responsive cards, media query ke bina). **Flexbox** ek-dimension ke liye, **Grid** do-dimension ke liye — dono milao.`,
    `**Responsive me grid:** **mobile** 4 col (ek card poori chaudai), **tablet** 8 (do card), **desktop** 12 (teen-chaar). Container max-width, margins badalte. **Breakpoints content se**, device se nahi (agle topic me).`,
    `**Line up (alignment) grid se:** sab elements **column edges** par — nav, hero, cards, footer. **Grid todo** to **jaanboojh kar** (hero image full-bleed). **Visual alignment** kabhi optical (icon thoda adjust) — par default grid.`,
    `**Figma me:** **Layout Grid** (frame par: columns, rows, 8px grid overlay), **Auto layout me spacing 8 ke multiples**, **frame sizes** (iPhone 390, desktop 1440). Code me wahi **tokens** — handoff me **"24px" ka matlab space-6.**`,
    `**Galtiyan:** (1) **Random spacing** (13px, 17px, 22px). (2) **Chhote touch targets.** (3) **Grid ke bahar** cheezein, bina maksad. (4) **Sab section same gap** (proximity nahi). (5) **Margin collapse bhoolna** (CSS). (6) **Tokens nahi, hardcoded px.** (7) **Design aur code alag scale.** (8) **Gutter/margin inconsistent.**`
  ],
  code:{demo:false, src:`/* 8-point spacing tokens */
:root {
  --space-1: 4px;   /* half-step */
  --space-2: 8px;
  --space-3: 12px;  /* half-step */
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
}

/* Container + 12-column grid */
.container {
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: var(--space-4);          /* screen margin: mobile 16 */
}
@media (min-width: 768px)  { .container { padding-inline: var(--space-6); } }
@media (min-width: 1200px) { .container { padding-inline: var(--space-8); } }

.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);   /* mobile: 4 columns */
  gap: var(--space-4);                     /* gutter */
}
@media (min-width: 768px)  { .grid { grid-template-columns: repeat(8, 1fr);  gap: var(--space-6); } }
@media (min-width: 1200px) { .grid { grid-template-columns: repeat(12, 1fr); gap: var(--space-6); } }

.card { grid-column: span 4; }                      /* mobile: poori chaudai */
@media (min-width: 768px)  { .card { grid-column: span 4; } }   /* 8 col me 2 card */
@media (min-width: 1200px) { .card { grid-column: span 4; } }   /* 12 col me 3 card */

/* Media query ke bina responsive cards */
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-6);
}

/* Touch target: kam se kam 44px */
.btn { min-height: 44px; padding-inline: var(--space-4); }`, note:`Saari spacing 8 ke multiples (aur 4 half-step) tokens se. 12-column grid desktop par, 8 tablet par, 4 mobile par aam hai. Touch target 44px ya zyada rakho. Design (Figma) aur code ka scale ek hi rakho. WCAG 2.2 target-size ke exact numbers verify karo.`},
  mistakes:[
    `**Random spacing** (13px, 17px) aur **hardcoded px**. 8-point scale tokens se; design aur code ek hi scale.`,
    `**Chhote touch targets** aur **sab section ka same gap.** Button 44px+, aur judi cheezein chhota gap, alag section bada gap (proximity).`],
  quiz:[
    {q:`8-point grid kyun use karte hain?`, a:`Saari spacing/size 8 ke multiples (4 half-step) — faisle kam, consistent rhythm, zyadatar screens aur 2x/3x displays par saaf pixels, aur design-code ka ek scale.`},
    {q:`12-column grid kyun 12?`, a:`12 ko 2, 3, 4, 6 se barabar baanta ja sakta (6+6, 4+4+4, 3x4) — kai layouts ek hi grid me; aam padhti desktop 12, tablet 8, mobile 4 columns.`}],
  recap:`8-point scale (8, 16, 24 ..., 4 half-step), tokens. Padding/margin/gap, proximity. Touch target 44+. 12-col grid: columns, gutters, margins, container; desktop 12/tablet 8/mobile 4. CSS grid, auto-fit minmax. Figma layout grid + auto layout 8 multiples. Design-code ek scale.`,
  can:[`8-point spacing tokens aur 12-column responsive grid CSS me bana sakte ho.`, `Touch target aur proximity ke hisaab se spacing chun sakte ho.`]},

{ i:5, slug:'figma-basics-auto-layout', icon:'frame', title:'Figma basics — frames, auto layout, constraints, components, variants',
  hook:`Figma design ka **Google Docs** hai — **browser me, sab saath, live.** Developer ke liye ise samajhna aasaan: **Frame = div**, **Auto layout = Flexbox**, **Constraints = position/resize rule**, **Component = React component**, **Variants = props.** Ye mapping dimaag me baith gayi to **designer ki baat aur design file dono padhna** aa jaata hai. **Auto layout flexbox jaisa hi behave karta.**`,
  points:[
    `**Figma kya hai:** **browser-based** design tool (collab, comments, version history), desktop app bhi. **Vector + UI design**, prototyping, aur **Dev Mode** (agla topic). **Free plan** me shuru karne layak (limits — **verify karo**).`,
    `**Interface ki jhalak:** **Canvas** (beech ka kaam-jagah), **Layers panel** (left: sab objects ki tree — HTML DOM jaisa), **Properties panel** (right: size, fill, stroke, effects, layout), **Toolbar** (upar: move, frame, shapes, text, pen). **Pages** (file ke andar alag canvas). **Assets** (components ki library).`,
    `**Frame (≈ div):** container jisme cheezein rakhte. **Artboard** jaisa — par **nested** ho sakta. **Frame tool (F)**, preset sizes (iPhone, Desktop 1440). **Clip content** (overflow hidden). **Group vs Frame:** Group bas bundle; **Frame me layout/constraints/auto layout** lagte — **zyadatar Frame** use karo.`,
    `**Shapes, text, fills:** Rectangle (R), Ellipse (O), Text (T), Line. **Fill** (rang/gradient/image), **Stroke** (border), **Effects** (shadow, blur), **Corner radius.** Text: font, size, weight, **line-height**, letter-spacing, alignment. **Styles** (agle topic) se reuse.`,
    `**Auto layout (≈ Flexbox) — sabse zaroori:** frame par **Shift+A**. **Direction** (horizontal = row, vertical = column), **Gap** (spacing between), **Padding**, **Alignment** (9-point grid = justify/align), **Wrap** (flex-wrap). **Resizing:** **Hug contents** (≈ [[fit-content]]/auto), **Fill container** (≈ [[flex: 1]]), **Fixed width** (≈ [[width: Npx]]). **Content badle to frame apne aap badle** — text lamba hua, button chauda hua.`,
    `**Auto layout ka dimaag me mapping:** Direction ↔ [[flex-direction]]; Gap ↔ [[gap]]; Padding ↔ [[padding]]; Alignment ↔ [[justify-content/align-items]]; Hug ↔ auto; Fill ↔ [[flex-grow]]; Wrap ↔ [[flex-wrap]]; **Absolute position** ↔ [[position: absolute]]. Isse design file **seedha CSS me** soch sakte ho.`,
    `**Constraints (≈ position/resize rules):** frame ke andar object **parent resize hone par kaise behave** kare — **Left/Right/Left & Right/Center/Scale** (horizontal), **Top/Bottom/Top & Bottom/Center/Scale** (vertical). Responsive ke liye; **auto layout ke andar constraints** ki jagah resizing options.`,
    `**Components (≈ React component):** **Ek baar banao, kai jagah use.** Select → **Create component** (Ctrl/Cmd+Alt+K). **Main component** (original) + **instances** (copies). **Main badlo → sab instances badlen.** Instance me **overrides** (text, rang, icon) allowed. **Naming:** [[Button/Primary]] jaise slash se folders.`,
    `**Variants & properties (≈ props):** **Component set** — ek component ke **kai roop** (Type = Primary/Secondary, Size = S/M/L, State = Default/Hover/Disabled). **Properties:** **Variant** (dropdown), **Boolean** (icon dikhao/chhupao), **Text** (label), **Instance swap** (icon badlo). **Code ke props jaisa** — [[<Button variant size disabled>]]. **Naming matching** design aur code me.`,
    `**Naming/organisation:** layers ko **sahi naam** ("Frame 482" nahi — "Header", "CardList"), **Pages** (Cover, Components, Screens, Playground), **Frames sections** me. **Developer ke liye** ye bahut zaroori — handoff me confusion kam.`,
    `**Shortcuts jo kaam ke:** V (move), F (frame), T (text), R (rect), Shift+A (auto layout), Ctrl+D (duplicate), Ctrl+G (group), Alt+drag (copy), Alt-hover (spacing dikhao). **Shortcuts changes — verify karo.**`,
    `**Galtiyan:** (1) **Auto layout ke bina** manual positions (content badla to toot). (2) **Group** frame ki jagah. (3) **Layers ke naam "Frame 12"**. (4) **Components nahi** (copy-paste). (5) **Variants ke naam code se alag.** (6) **Fixed size sab jagah** (hug/fill nahi). (7) **Components ko detach** karna (consistency gayi). (8) **Magic numbers** (spacing 8 ke multiple nahi).`
  ],
  code:{demo:false, src:`# Figma <-> Code ka mapping (dimaag me baithao)

Frame                      <div>
Auto layout (horizontal)   display:flex; flex-direction:row
Auto layout (vertical)     display:flex; flex-direction:column
Gap                        gap
Padding                    padding
Alignment (9-point)        justify-content / align-items
Hug contents               width:auto / fit-content
Fill container             flex:1  (flex-grow:1)
Fixed width                width: 320px
Wrap                       flex-wrap: wrap
Constraints (L&R, T&B)     position/inset + resize rules
Component                  React component
Instance override          prop / children
Variant (Type, Size, State)  props: variant, size, disabled
Boolean property           boolean prop (showIcon)
Text property              children / label prop
Layers panel               DOM tree

# Button component (Figma) -> Button (React)
Figma component set "Button":
  Type  = Primary | Secondary | Ghost
  Size  = S | M | L
  State = Default | Hover | Disabled
  Boolean: showIcon
  Text: label

React:
  <Button variant="primary" size="m" disabled={false} leftIcon={<Icon/>}>Save</Button>

# Auto layout se ek card (soch):
Card (vertical, gap 8, padding 16, fill container)
  Title (text, hug)
  Body  (text, fill)
  Actions (horizontal, gap 12, align right)
    Secondary button | Primary button`, note:`Figma ka Frame div jaisa, Auto layout flexbox jaisa, Component React component jaisa aur Variants props jaisa hai. Auto layout me hug/fill/fixed resizing samjho. Layers ko sahi naam do aur spacing 8 ke multiples rakho. Shortcuts aur plan limits verify karo.`},
  mistakes:[
    `**Auto layout ke bina manual positions** aur **layers ko "Frame 482" jaise naam.** Auto layout lagao; layers aur pages ko arth wale naam do.`,
    `**Components banaye bina copy-paste** aur **variants ke naam code se alag.** Component + variants banao; design aur code me same naming rakho.`],
  quiz:[
    {q:`Figma ke Auto layout ka CSS me kya matlab?`, a:`**Flexbox:** direction = flex-direction, gap = gap, padding = padding, alignment = justify/align, hug = auto, fill = flex-grow, wrap = flex-wrap. Content badle to frame apne aap adjust.`},
    {q:`Component aur Variants ka code me matlab?`, a:`**Component** = React component (ek baar banao, kai jagah, main badle to sab badle); **Variants/properties** = props (variant, size, disabled, boolean icon, text label).`}],
  recap:`Figma: browser, collab. Frame=div, Auto layout=Flexbox (hug/fill/fixed), constraints, component=React component, variants/properties=props. Layers naming, pages. Group vs Frame. 8 ke multiples spacing. Shortcuts (Shift+A). Components detach na karo. Figma-code naming match. Shortcuts/plan verify.`,
  can:[`Figma me auto layout se ek responsive card aur button component bana sakte ho.`, `Figma ke concepts ko CSS/React se jod kar samjha sakte ho.`]},

{ i:6, slug:'figma-dev-mode-handoff', icon:'code', title:'Figma for developers — Dev Mode, inspect, export assets, styles and variables',
  hook:`Designer ne **naksha** banaya, ab **mistri (developer)** ko **sahi maap, sahi saamaan, sahi rang** chahiye — andaza nahi. **Figma Dev Mode** wo "mistri ka view" hai: **spacing, size, rang, font, CSS snippet, assets** — sab seedha. **Par:** "**24px, #2563eb**" copy karna **kaafi nahi** — **tokens se match karo**, nahi to design aur code alag ho jaate. **Niyam: guess nahi, tokens.**`,
  points:[
    `**Dev Mode kya hai:** Figma ka **developer-focused view** (toggle). Yahan **editing kam, inspect zyada:** layers ke **properties (size, spacing, colors, typography)**, **generated code (CSS, iOS, Android)**, **assets export**, **component documentation**, **status** (Ready for dev). **Availability/plan (paid seat?) badalta rehta — verify karo.**`,
    `**Inspect kaise:** element chuno → **right panel** me **spacing** (padding/gap), **dimensions**, **typography** (font, size, weight, line-height), **fill/stroke**, **corner radius**, **effects.** **Alt/Option + hover** doosre element par → **doori (redline)** dikhti. **Layout** (auto layout) ke gap/padding **seedha** milte — **flexbox me ulta kar do.**`,
    `**Generated code ko andhe-vishwas se nahi:** Dev Mode **CSS** deta ([[width: 320px; padding: 16px;]]), par **absolute px, hardcoded colors** — **tumhare tokens/components nahi.** **Use karo seedha-nahi, reference ke liye.** **Apne design system ke component** use karo, CSS copy-paste nahi (kabhi).`,
    `**Styles (Figma Styles):** **Color styles, Text styles, Effect styles, Grid styles** — naam wale reusable. [[Text/Heading/H1]], [[Color/Primary/600]]. Designer lagata, developer **naam se** pehchanta. **Style ka naam ↔ token naam** same rakho.`,
    `**Variables (Figma Variables):** **colors, numbers (spacing, radius), strings, booleans** — **modes** ke saath (**Light/Dark**, brands, languages). **Ye design tokens hain** — **CSS custom properties jaise.** [[color/primary]] variable → [[--color-primary]]. **Dark mode = mode badlo.** **Naye project me Variables tarjeeh** (Styles se zyada power). **Features/plan verify karo.**`,
    `**Tokens se match (sabse zaroori):** design me [[spacing/4 = 16]] variable, code me [[--space-4: 16px]]. **Hardcoded value** dikhe (jaise #2563eb) to **designer se poochho kaun sa token** — **"nearest token" mat guess karo.** Tools: **Style Dictionary / Tokens Studio / Figma variables export** se auto-sync (**verify karo**).`,
    `**Assets export:** **icons → SVG** (scalable, rang CSS se, [[currentColor]]), **photos → WebP/AVIF/PNG/JPG** (2x/3x, performance chapter), **logo → SVG.** Export settings (scale 1x/2x, format) panel me. **Icons ko ek icon set/component** me (Icon library) rakho, har baar naya SVG nahi. **SVG optimize** (SVGO).`,
    `**Responsive ka dhyan:** Figma me **ek hi screen size** (390, 1440) dikhta — **beech ka behavior** (320, 768) tumhe **poochhna/tay karna** hai. **Auto layout/constraints** se hint. **Max-width, wrap, truncate** kaise — designer se **baat.** **Poochho:** "yahan lamba text aaye to?"`,
    `**States aur edge cases dhundo:** **hover, focus, disabled, loading, error, empty** — designer ne **banaye?** Na ho to **poochho** (agle topic: har state design karo). **Dev status "Ready for dev"** dekho; **comments** padho.`,
    `**Figma → Code ke naye tools:** **Code Connect** (Figma component ko tumhare code component se jodna), **Figma ke plugins/MCP** (AI se design-to-code) — **tezi se badal raha, verify karo.** **Mool niyam wahi:** **apne components + tokens**, generated code **draft** hai.`,
    `**Galtiyan:** (1) **Dev Mode CSS copy-paste.** (2) **Hardcoded hex/px** (tokens nahi). (3) **Nearest token guess.** (4) **Har icon ka naya SVG.** (5) **Sirf ek screen size** ko design maanna. (6) **States na poochhna.** (7) **Style/variable naam ↔ token naam alag.** (8) **Raster me icons.** (9) **Figma file ko "sach ka source"** maan lena jab code badal chuka (sync nahi).`
  ],
  code:{demo:false, src:`/* Dev Mode se mila (generated) — ye reference hai, seedha copy NAHI */
.card {
  width: 320px;
  padding: 16px;
  background: #2563eb;
  border-radius: 8px;
  font: 600 20px/28px Inter;
}

/* Tumhara kaam: tokens/components se likho */
.card {
  max-width: 320px;                       /* fixed width nahi: responsive */
  padding: var(--space-4);                /* 16px = space-4 token */
  background: var(--color-primary);       /* #2563eb = color/primary variable */
  border-radius: var(--radius-md);        /* 8px */
  font: var(--font-heading-sm);           /* text style "Heading/SM" */
}

/* Figma Variables  <->  CSS custom properties (naam match) */
/*  color/primary   (Light: blue-600 | Dark: blue-400)  ->  --color-primary
    space/4         (16)                                 ->  --space-4
    radius/md       (8)                                  ->  --radius-md      */
:root              { --color-primary: var(--blue-600); }
[data-theme="dark"]{ --color-primary: var(--blue-400); }     /* Figma "mode" = data-theme */

/* Icons: SVG, rang CSS se */
.icon { width: 24px; height: 24px; color: var(--color-primary); }   /* svg me fill="currentColor" */

# Handoff checklist (designer se poochho)
#  [ ] Tokens/variables ke naam?   [ ] Components jo pehle se hain?
#  [ ] Hover/focus/disabled/loading/error/empty states?
#  [ ] Lamba text, kam/zyada data?  [ ] 320/768/1440 par kaise?
#  [ ] Icons: SVG set?  [ ] Animations: duration/easing?  [ ] a11y notes (focus, labels)?`, note:`Dev Mode generated CSS reference hai, final code nahi; apne tokens aur components se likho. Figma Variables CSS custom properties jaise hain aur modes dark mode se jude. Design me sirf ek screen size dikhta hai, beech ka behavior poochho. Dev Mode, Variables, Code Connect ke plans aur features verify karo.`},
  mistakes:[
    `**Dev Mode ka CSS seedha copy-paste** karna aur **hardcoded hex/px** rakhna. Tokens aur apne components use karo; generated code reference maano.`,
    `**Nearest token guess** karna aur **states (hover/error/empty) na poochhna.** Designer se token aur states ki list lo; handoff checklist chalao.`],
  quiz:[
    {q:`Figma Variables aur CSS custom properties ka rishta?`, a:`Variables (color, spacing, radius, string, boolean; modes Light/Dark) design tokens hain — CSS custom properties jaise. [[color/primary]] ↔ [[--color-primary]]; Figma mode ↔ [[data-theme]]. Naam match rakho.`},
    {q:`Dev Mode ka generated CSS seedha kyun nahi use karte?`, a:`Wo absolute px aur hardcoded colors deta, tumhare tokens/components nahi. Reference ke liye theek; final code apne design system ke tokens/components se likho taaki design aur code sync rahein.`}],
  recap:`Dev Mode: inspect (spacing, typography, colors), redlines, code snippets (reference), assets export, status. Styles (color/text/effect/grid) aur Variables (tokens, modes). Tokens se match, guess nahi. Assets: SVG icons (currentColor), images WebP/AVIF. Responsive aur states designer se poochho. Code Connect (verify). Handoff checklist.`,
  can:[`Dev Mode se spacing/typography/colors inspect karke tokens se match kar sakte ho.`, `Figma Variables ko CSS custom properties se map kar sakte ho.`]},

{ i:7, slug:'figma-prototyping-user-flows', icon:'ffwd', title:'Prototyping and user flows in Figma',
  hook:`Ghar banane se pehle **cardboard ka model** dikha dete ho — **"yahan se andar aoge, yahan kitchen."** Kisi ko pasand nahi aaya to **model badalna sasta**, deewar todna mehnga. **Prototype** bhi wahi: **click-through mockup** jo asli app jaisa **chalta dikhta** (code ke bina). Fayda: **idea ko 1 din me test**, galti **code likhne se pehle** pakdi. **"Click-through prototypes validate ideas cheaply."**`,
  points:[
    `**Prototype kya hai:** screens ko **jodkar** aisa dikhana jaise app chal rahi — **button dabao → agli screen.** **Asli code nahi**, par **anubhav** asli jaisa. **Low-fi** (boxes, sirf flow) se **high-fi** (asli jaisa, animations) tak.`,
    `**Kyun banate:** (1) **Idea validate** (log samajh paate?). (2) **Stakeholders ko dikhana** (bina code ke). (3) **Usability test** (asli users ko dena). (4) **Developer ko batana** ("aise chalega"). (5) **Galtiyan sasti** pakadna. **Code ke baad badlav 10x mehnga.**`,
    `**Figma Prototype tab me:** **Prototype** mode (Design ke bagal). Frame se **connection (arrow)** kheencho doosre frame tak. **Trigger** (kya karne par): **On click/tap, On hover, On drag, After delay, Key/gamepad.** **Action** (kya ho): **Navigate to, Open overlay, Swap overlay, Scroll to, Back, Open link.** **Animation:** **Instant, Dissolve, Smart animate, Move in/out, Push, Slide.**`,
    `**Smart animate:** do frames me **same naam ke layers** hon to Figma **beech ka animation** khud banata (position, size, rang badlav). **Layer naam match** zaroori. Micro-interactions (toggle, expand/collapse, tab badalna) ke liye bahut kaam ka. **Easing aur duration** set (200-300ms aam).`,
    `**Interactive components:** **Variants ke beech** interaction: button ke **Hover/Pressed**, toggle **On/Off**, accordion **Open/Closed** — component ke andar hi ([[While hovering → Hover variant]]). **Ek baar banao, har jagah** kaam. **Variables ke saath** (counter, cart) — advanced, **verify karo.**`,
    `**Overlays:** modal, dropdown, toast jaise cheezein **overlay** (upar aati, background dhundhla/click-outside se band). **Position** (center, below trigger), **close on click outside**, **background dim.** Navigation: **Back** action; **flow starting point** (har flow ke liye ek).`,
    `**User flow design:** pehle **flowchart** (topic 0) — kaun se screens, kya decision. Phir **flow ke har screen** banao. **Happy path pehle**, phir **error/edge** ( galat PIN, offline, empty ). **Flow ka naam** (Onboarding, Checkout). **Dead-ends** (user phans jaaye) dhundo.`,
    `**Prototype share/test:** **Present** button, **share link** (view-only), **device par** (Figma Mirror/mobile app). **Test karte waqt:** user ko **kaam do** ("500 rupaye bhejo Raj ko"), **bolne do (think aloud)**, **tum chup chaap dekho.** **Prototype ke bugs vs design ke bugs** alag.`,
    `**Kitna detail:** **Zaroorat jitna.** Test ke liye **sirf critical flow** clickable; baaki dummy. **Poora app prototype** banana **samay ki barbaadi.** **Prototype fidelity = sawal ke hisaab se:** structure ka sawal → low-fi; feel ka sawal → high-fi.`,
    `**Prototype vs asli code:** prototype **dikhaata**, **kaam nahi karta** (data, validation, network). **Developer ko prototype dikhao** — par **spec** (states, edge, data) alag likho. **"Prototype jaisa" ka matlab** poora behavior nahi.`,
    `**Galtiyan:** (1) **Poora app prototype** (zyada mehnat). (2) **Sirf happy path.** (3) **Test na karna** (sirf dikhana). (4) **Layer naam alag** (smart animate nahi chalta). (5) **Test me user ko "kaise karo" batana.** (6) **Prototype ko spec maan lena.** (7) **Dead-ends/back action** bhoolna. (8) **Bahut fancy animation** (maksad nahi).`
  ],
  code:{demo:false, src:`# Figma Prototype ke concepts (cheat-sheet)

TRIGGER (kya karne par)      ACTION (kya ho)             ANIMATION
On click / tap               Navigate to (frame)         Instant
On hover                     Open overlay (modal/menu)   Dissolve
On drag                      Swap overlay                Smart animate (layer naam match)
After delay (auto)           Scroll to                   Move in / Push / Slide
While hovering (component)   Back                        Easing: ease-out, 200-300ms
                             Open link

# Interactive component (variants ke beech):
Button/Default --(while hovering)--> Button/Hover --(on click)--> Button/Pressed

# Usability test script (chhota)
1) Context: "Ye ek nayi UPI app ka prototype hai. Aap aam taur par jaise karte hain waise karein."
2) Task:    "Raj ko 500 rupaye bhejiye."
3) Bolte jaiye (think aloud). Main madad nahi karunga.
4) Dekho:  kahan ruke? kya galat dabaya? kya samajh nahi aaya?
5) Note:   har atakna = ek design bug. (5 users, phir sudhaar)

# Fidelity chuno (sawal ke hisaab se)
#   "Structure/flow sahi?"  -> low-fi (boxes + arrows)
#   "Feel/visual sahi?"     -> high-fi (asli rang, animation)`, note:`Prototype click-through mockup hai jo asli app jaisa lagta hai par code nahi. Smart animate ke liye layer naam match karna zaroori hai. Test me user ko kaam do aur chup chaap dekho. Prototype spec nahi hai; states aur data alag likho.`},
  mistakes:[
    `**Poora app prototype** banana aur **sirf happy path** dikhana. Sirf critical flow clickable, aur error/empty/edge states bhi.`,
    `**Prototype ko test kiye bina** dikhana aur **test me user ko batana** ki kaise karna hai. 5 users ko kaam do, think aloud, aur chup rahkar dekho.`],
  quiz:[
    {q:`Prototype kyun banate hain?`, a:`Idea ko **code likhne se pehle sasta validate** karne, stakeholders/users ko dikhane aur usability test karne ke liye; code ke baad badlav 10x mehnga hota.`},
    {q:`Smart animate kaise kaam karta hai?`, a:`Do frames me **same naam ke layers** ho to Figma beech ka animation (position, size, rang) khud banata. Layer naam match zaroori; micro-interactions ke liye achha.`}],
  recap:`Prototype = click-through mockup. Trigger (click/hover/delay) + Action (navigate/overlay/back) + Animation (smart animate). Interactive components (variants). Overlays. User flow: flowchart → screens, happy path + errors. Test: kaam do, think aloud, chup raho. Fidelity sawal ke hisaab se. Prototype != spec.`,
  can:[`Figma me click-through prototype aur ek overlay/interactive component bana sakte ho.`, `Prototype par 5-user usability test script chala sakte ho.`]},
];

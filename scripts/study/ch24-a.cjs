// Stage 1.6 · Chapter c1-6-4 (UI/UX & Figma Basics) · topics 0-3
module.exports = [
{ i:0, slug:'ux-vs-ui-process', icon:'compass', title:'UX vs UI — research, flows, wireframes, visual design',
  hook:`Restaurant socho: **UX** = poora anubhav — **table milna kitna aasaan, menu samajh aana, order kitni jaldi aaya, bill me jhanjhat to nahi.** **UI** = **menu card ka design, plate ka rang, waiter ki wardi** — jo **dikhta** hai. Khaana swaadisht ho par table na mile to UX kharab; sab theek par menu padha na jaaye to UI kharab. **Developer jo dono samajhta hai, wo "bas code" nahi, "product" banata hai.**`,
  points:[
    `**UX (User Experience):** user **kaam kaise kar pata hai** — **aasaan, tez, bina galti, bharosa ke saath.** Research, flows, structure, content, feedback sab UX. **Sawal:** "user ka maksad kya, wo us tak pahunch pa raha hai?"`,
    `**UI (User Interface):** wo **dikhne wala hissa** — rang, typography, buttons, icons, spacing, animation. **Sawal:** "kya ye saaf, sundar aur consistent dikhta hai?" **UI, UX ka ek hissa** hai, alag cheez nahi.`,
    `**Ek line ka farak:** **UX = "kaise kaam karta hai", UI = "kaise dikhta hai."** Achha UI **bina achhe UX** ke sundar par bekaar app; achha UX **kharab UI** ke saath bhi kaam kar jaata — par **dono saath** chahiye.`,
    `**Design process (aam dhaancha):** **(1) Samjho** (research) → **(2) Paribhashit karo** (problem, users) → **(3) Soch** (ideas, flows) → **(4) Banao** (wireframe → visual design → prototype) → **(5) Jaancho** (usability test) → **(6) Sudhaaro/launch.** Ek line me nahi — **chakkar** hai; test se phir peeche jaate.`,
    `**Research (chhota par zaroori):** **users kaun** (umar, device, bhasha, network), **kaam kya** (jobs to be done), **mushkil kahan**. Tareeke: **interview** (5-8 log), **survey**, **analytics** (kahan chhodte), **competitor dekhna**, **asli users ko dekhna**. **Andaza nahi, saboot.** Chhote project me bhi **5 logon se baat** karna bahut kuch batata.`,
    `**User flow:** user **ek kaam ke liye kaun se screens se guzarta** — jaise "paisa bhejna": app kholo → contact chuno → amount → PIN → success. **Flowchart** (boxes + arrows). Isse **fazool steps** dikhte (kaun sa step hata sakte).`,
    `**Wireframe:** screen ka **dhaancha bina rang-sajawat ke** (box, line, placeholder text) — **kya kahan** rahega. **Low-fidelity** (haath ka sketch/Figma boxes) tez aur sasta; **galti pehle pakadte.** **Rang/font ki behes wireframe me nahi** — pehle structure.`,
    `**Visual design (UI):** wireframe par **rang, typography, spacing, icons, images** — **design system/tokens** ke hisaab se. **High-fidelity mockup** jo developer ko diya jaata. **Prototype:** mockups ko **click-through** jodna (agle topics).`,
    `**Developer ko UX kyun:** (1) **Behtar sawal** poochhte ("empty state me kya?"). (2) **Edge cases** (error, loading, bahut lamba text). (3) **Designer se achhi baat** (handoff). (4) **Chhote UX faisle** khud — button ka naam, error message ka tone. (5) **Product soch** — senior developers ki pehchaan.`,
    `**Roles:** **UX researcher, UX designer, UI/visual designer, product designer** (dono), **content designer (UX writing).** Chhoti teams me **ek hi insaan** kai role. Frontend developer **in sabke beech ka pul.**`,
    `**Galtiyan:** (1) **UX = sirf sundar dikhna** maanna. (2) **Research chhodkar** seedha design ("mujhe lagta hai"). (3) **Khud ko user maanna** ("mujhe samajh aaya to sabko"). (4) **Sirf happy path** socha. (5) **Seedha high-fidelity** (wireframe skip) — badlav mehnga. (6) **Test na karna.** (7) **Developer ka UX se alag rehna.**`
  ],
  code:{demo:false, src:`# Design process ek page par (chakkar, seedhi line nahi)

1) SAMJHO        research: users kaun? kaam kya? mushkil kahan?   (interview, analytics, competitors)
2) PARIBHASHIT   problem statement: "[user] ko [kaam] karna hai par [rukawat] hai"
3) SOCHO         ideas, user flow (flowchart)
4) BANAO         wireframe (low-fi) -> visual design (high-fi) -> prototype
5) JAANCHO       usability test (5 log), galtiyan note karo
6) SUDHAARO      -> wapas 3/4 par, phir launch

# User flow ka udaharan: "UPI se paisa bhejna"
[App kholo] -> [Contact chuno] -> [Amount daalo] -> [PIN daalo] -> [Success + receipt]
                                      |
                                 [Amount galat?] -> [Error: "Balance kam hai" + upay]

# Wireframe (low-fi) — sirf box aur label
+------------------------------+
| <-  Paisa bhejo              |
| [ Contact search          ]  |
| Recent:  (A) (B) (C) (D)     |
| [ Amount        Rs 0      ]  |
| [        Aage badho        ]  |
+------------------------------+

# Problem statement ka dhaancha
"Naye users ko pehli baar paisa bhejna hai par PIN screen par ghabra kar rukte hain,
 kyunki unhe pata nahi PIN kisliye aur kitna safe hai."`, note:`UX poora anubhav hai, UI uska dikhne wala hissa. Process chakkar ki tarah chalta hai: research se test tak. Flow aur wireframe pehle, rang-sajawat baad me. Udaharan sirf samajhne ke liye hai.`},
  mistakes:[
    `**UX ko sirf "sundar dikhna"** maanna aur **research chhodkar** seedha design karna. UX poora anubhav hai; 5 users se baat karke shuru karo.`,
    `**Khud ko user maanna** aur **sirf happy path** socha. Asli users dekho; error, empty, loading jaise halat bhi design karo.`],
  quiz:[
    {q:`UX aur UI me farak ek line me.`, a:`**UX** = anubhav, kaam kaise aasaani se hota; **UI** = dikhne wala hissa (rang, typography, buttons). UI, UX ka ek hissa; dono chahiye.`},
    {q:`Wireframe pehle kyun, seedha visual design kyun nahi?`, a:`Wireframe me sirf structure (kya kahan) — **sasta aur tez**, galti pehle pakadte; rang/font ki behes se dhyan nahi bhatakta. High-fidelity me badlav mehnga padta.`}],
  recap:`UX = poora anubhav; UI = dikhne wala hissa. Process chakkar: samjho, paribhashit, socho, banao (flow → wireframe → visual → prototype), jaancho, sudhaaro. Research chhota par zaroori. Developer ko UX kyun: behtar sawal, edge cases, handoff. Khud ko user maanna galti.`,
  can:[`UX aur UI ka farak aur design process ke kadam bata sakte ho.`, `Ek simple user flow aur low-fi wireframe sketch kar sakte ho.`]},

{ i:1, slug:'visual-design-principles', icon:'eye', title:'Design principles — hierarchy, contrast, alignment, proximity, whitespace',
  hook:`Akhbaar ka **front page** socho: **sabse bada headline pehle** dikhta, phir chhoti khabrein, **tasveer ke neeche caption**, aur beech me **khaali jagah** jisse aankh ko aaram. Bina soche bhi tum **kahan se padhna hai** samajh jaate ho. Ye **design principles** ka kamaal hai: **hierarchy, contrast, alignment, proximity, whitespace** — ye pancha ho to bina "designer" bane bhi **saaf aur sundar** screens ban jaati hain.`,
  points:[
    `**1) Hierarchy (kya pehle, kya baad me):** screen par **sabse zaroori cheez sabse pehle** aankh khinche. **Tareeke:** **size** (bada = zaroori), **weight** (bold), **rang/contrast**, **jagah** (upar/beech), **spacing.** Test: **aankh halki band** karo — kya sabse pehle dikhta? Wahi **sabse zaroori** hona chahiye.`,
    `**2) Contrast (farak):** zaroori cheez ko baaki se **alag** dikhao — **rang** (dark/light), **size**, **weight.** Ek page par **ek hi primary button** (sabse zyada contrast); baaki **secondary/ghost.** **Sab kuch bold = kuch bhi bold nahi.** Text aur background ka contrast **padhne ke liye** bhi (agle topics me ratio).`,
    `**3) Alignment (sidha-pan):** cheezein **ek seedhi rekha** (left edge/center) par ho. **Left alignment** padhne me sabse aasaan (LTR bhashayein). **Random alignment** = bikhra hua, ghatiya laga. **Ek grid** (agle topics) ye sahi rakhta. **Center alignment** chhote text/heading ke liye; **lambe paragraph** center nahi.`,
    `**4) Proximity (nazdeeki):** **jo cheezein judi hain unhe paas**, jo alag hain unhe door. **Label apne input ke paas**, section ke beech zyada jagah. Isse **bina line/box ke** group dikhte. **Galti:** label aur field ke beech jitni jagah, field aur agle label ke beech utni — kaun kiska?`,
    `**5) Whitespace (khaali jagah):** **"khaali" bekaar nahi — design ka hissa.** Padding/margin se **saans lene ki jagah**, group alag, **dhyan** zaroori cheez par. **Bhida hua UI** thaka deta. **"Whitespace is a feature."** Premium brands me bahut whitespace. **Par** itna bhi nahi ki cheezein alag-thalag dikhein.`,
    `**6) Repetition/Consistency:** **ek jaisi cheez ek jaisi dikhe** — buttons ka size/rang, spacing, icons. **User ek baar seekhe, har jagah samjhe.** Design system/tokens yahi karte. **Inconsistency = "ye bhi button hai?"**`,
    `**7) Balance:** **visual wazan** — ek taraf bhaari (badi image) to doosri taraf thoda santulan. **Symmetric** (formal, stable) ya **asymmetric** (dynamic, par soch kar).`,
    `**8) Gestalt ke kuch niyam (dimaag kaise jodta):** **Proximity** (paas = group), **Similarity** (ek jaisa = ek group), **Closure** (adhoora aakar poora dikhta), **Common region** (box ke andar = group), **Continuity** (rekha me chalna). Ye **kyun** principles kaam karte uska kaaran.`,
    `**Laws of UX (chhoti jhalak, verify karo):** **Fitts** (bade, paas wale target jaldi dabte — chhote button mobile par kharab), **Hick** (zyada options = der se faisla), **Jakob** (log wahi chahte jo dusre apps jaisa). **Seekh:** options kam, target bade, **parichit patterns.**`,
    `**Test ka tareeka:** (1) **Squint test** (aankh bhinch kar — hierarchy dikhe?). (2) **Black-and-white** karke dekho (rang ke bina bhi chale?). (3) **5 second test** — kisi ko 5 sec dikhao, poochho "kya yaad?" (4) **Doosre ko dikhao.**`,
    `**Galtiyan:** (1) **Sab kuch bada/bold** (hierarchy nahi). (2) **Do-teen primary buttons.** (3) **Bhida hua** (whitespace nahi). (4) **Random alignment.** (5) **Label door, field paas wale se** (proximity ulta). (6) **Inconsistent buttons/spacing.** (7) **Decoration zyada** (maksad nahi). (8) **Sirf apni aankh se judge.**`
  ],
  code:{demo:false, src:`/* Principles ko CSS me dekhna — ek chhota card (tokens jaise values) */
.card {
  padding: 24px;                      /* whitespace: saans lene ki jagah */
  display: grid;
  gap: 8px;                           /* proximity: judi cheezein paas */
  max-width: 360px;
}
.card h2 {
  font-size: 1.5rem;                  /* hierarchy: sabse bada */
  font-weight: 700;
  margin-bottom: 4px;
}
.card p {
  font-size: 1rem;                    /* chhota, kam zaroori */
  color: #475569;                     /* contrast: heading se halka (par padhne layak) */
  line-height: 1.6;
}
.card .actions {
  margin-top: 16px;                   /* group se door: alag section */
  display: flex;
  gap: 12px;
}
.btn-primary   { background: #2563eb; color: #fff; }       /* ek hi primary: sabse zyada contrast */
.btn-secondary { background: transparent; border: 1px solid #94a3b8; color: #0f172a; }

/* Alignment: sab left edge par; ek hi primary action; baaki secondary.
   Consistency: har card me yahi spacing/size (tokens se). */

/* Squint test: page ko blur karke dekho — pehle kya dikhta? */
/* body { filter: blur(4px); }   <- sirf jaanch ke liye, commit na karo */`, note:`Hierarchy, contrast, alignment, proximity aur whitespace milkar screen ko saaf banate hain. Squint test aur 5-second test se jaanch lo. Ek hi primary button rakho. Laws of UX ke naam aur details verify karo.`},
  mistakes:[
    `**Sab kuch bada/bold** karna aur **do-teen primary buttons** rakhna. Ek primary action sabse zyada contrast ke saath; baaki secondary.`,
    `**Whitespace na dena** (bhida UI) aur **proximity ulta** karna (label field se door). Group paas, alag section door; spacing ek scale se.`],
  quiz:[
    {q:`Hierarchy aur contrast kaise milkar kaam karte hain?`, a:`Hierarchy tay karti kya pehle dikhe; contrast (size/weight/rang) usi ko baaki se alag karta. Ek primary action sabse zyada contrast ke saath, baaki halke — squint test se jaancho.`},
    {q:`Whitespace ko "feature" kyun kehte hain?`, a:`Khaali jagah groups ko alag karti, dhyan zaroori cheez par laati, aankhon ko aaram deti; bhida UI thaka deta aur hierarchy bigaadta.`}],
  recap:`Hierarchy (kya pehle), contrast (farak, ek primary), alignment (seedha, left), proximity (judi cheezein paas), whitespace (saans), consistency, balance. Gestalt: proximity, similarity, closure, common region. Laws of UX (verify). Squint/5-second test. Sab bold = kuch bhi nahi.`,
  can:[`Ek screen ki hierarchy, spacing aur alignment sudhaar sakte ho.`, `Squint test se pata laga sakte ho ki kya pehle dikhta hai.`]},

{ i:2, slug:'typography-design', icon:'type', title:'Typography — type scale, line height, font pairing',
  hook:`Web ka **90% hissa text** hai. **Typography** text ko **padhne me aasaan aur sundar** banana hai — jaise **achhi handwriting**: seedhi, saaf, sahi gap. Kharab typography me log **padhte hi nahi**, chhod dete. Teen cheezein sabse zaroori: **type scale** (size ka system), **line height** (panktiyon ke beech gap), aur **font pairing** (kaun se font saath). **Niyam: zyada se zyada do font.**`,
  points:[
    `**Typeface vs font:** **typeface** = design ka parivaar (Inter, Poppins), **font** = uska ek roop (Inter Bold 16px). Aam bol-chaal me dono mix. **Serif** (Times — pairs wale), **Sans-serif** (Inter, Roboto — saaf screens par aam), **Monospace** (code), **Display** (sirf bade heading).`,
    `**Type scale (size ka system):** random sizes (13, 17, 22) nahi — **ek ratio** se: **12, 14, 16, 20, 24, 32, 40, 48** ya **modular scale** ( 1.25 "major third" jaisa ratio ). Isse **hierarchy saaf** aur design **lay me.** Body **16px** (kam se kam; mobile par 14 se kam nahi). **Tokens** me daalo ([[--font-size-sm/md/lg]]).`,
    `**Line height (leading):** panktiyon ke beech gap. **Body text: 1.4–1.6** (aaram se padhne ko). **Heading: 1.1–1.3** (bade size me kam). **Bahut tang** = aankh atakti; **bahut khula** = pankti toot-ti. CSS me [[line-height: 1.6]] **unitless** likho.`,
    `**Line length (measure):** ek pankti me **45–75 akshar** (aadarsh ~66). **Bahut lambi** pankti = agli pankti dhundhna mushkil. CSS: [[max-width: 65ch]]. **Chhote mobile par** 30-40 theek.`,
    `**Weight aur style:** **Regular (400)** body, **Medium/Semibold (500-600)** labels/buttons, **Bold (700)** heading. **Teen-chaar weights se zyada nahi** (performance + ekta). **Italic** thoda. **ALL CAPS** chhote labels me (letter-spacing badhao), lambe text me nahi.`,
    `**Font pairing:** **zyada se zyada 2 font** (heading + body), **ya ek hi font family** alag weights ke saath (sabse surakshit). **Contrast banao** (serif heading + sans body) par **tulya feel** ( dono "geometric" ya dono "humanist" ). **Do-teen se zyada nahi.** Mashhoor jodiyan: Inter alone, Poppins + Inter, Playfair Display + Source Sans — pasand/brand par depend.`,
    `**Hindi/Devanagari (Bharat ke liye):** Latin font Devanagari ko **support nahi karte** — **Noto Sans Devanagari, Mukta, Poppins (Devanagari bhi), Hind, Baloo** jaise. **Line-height zyada** (matra/maatra ke liye ~1.6-1.8) aur **thoda bada size.** **Mixed Hinglish** me Latin aur Devanagari ka **baseline/size match** karo. Fonts ki list/support **verify karo** (Google Fonts).`,
    `**Web me implement (links to previous):** **font-display, subset, self-host** (performance chapter), **[[rem]]** me size (user ka browser setting maane), **[[clamp()]]** se fluid, **system font stack** fallback. **Accessibility:** user **zoom/size badha** sake; text **200% zoom** par toote nahi.`,
    `**Alignment/spacing in text:** paragraphs ke beech **spacing** (margin) — indent nahi; **heading ke upar zyada, neeche kam** jagah (proximity). **Left-align** body. **Justify** web par sambhal kar (gande gaps).`,
    `**Galtiyan:** (1) **3+ fonts.** (2) **Random sizes** (scale nahi). (3) **Body 12px** ya chhota. (4) **Line-height 1.0** body me. (5) **Lambi pankti** (120 akshar). (6) **Bahut saare weights** (performance). (7) **Pura paragraph CAPS/italic.** (8) **Devanagari ke liye Latin font.** (9) **Sirf [[px]]** (zoom ka sammaan nahi). (10) **Decorative font body me.**`
  ],
  code:{demo:false, src:`/* Type scale (modular, ~1.25 ratio) + line-height — tokens */
:root {
  --font-sans: "Inter", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-hindi: "Noto Sans Devanagari", "Mukta", sans-serif;

  --text-sm:  0.875rem;   /* 14px */
  --text-md:  1rem;       /* 16px  <- body */
  --text-lg:  1.25rem;    /* 20px */
  --text-xl:  1.5rem;     /* 24px */
  --text-2xl: 2rem;       /* 32px */
  --text-3xl: 2.5rem;     /* 40px */

  --lh-body: 1.6;
  --lh-heading: 1.2;
}

body {
  font-family: var(--font-sans);
  font-size: var(--text-md);
  line-height: var(--lh-body);       /* unitless */
}
h1 { font-size: var(--text-3xl); line-height: var(--lh-heading); font-weight: 700; }
h2 { font-size: var(--text-2xl); line-height: var(--lh-heading); font-weight: 600; }
h3 { font-size: var(--text-xl);  line-height: 1.3;               font-weight: 600; }

p  { max-width: 65ch; }                /* line length: ~45-75 akshar */
p + p { margin-top: 1em; }

/* Fluid heading (mobile se desktop) */
h1 { font-size: clamp(2rem, 1.2rem + 3vw, 3rem); }

/* Hindi text: line-height zyada */
:lang(hi) { font-family: var(--font-hindi); line-height: 1.8; }

/* Chhote ALL CAPS label: letter-spacing */
.eyebrow { text-transform: uppercase; letter-spacing: 0.08em; font-size: var(--text-sm); font-weight: 600; }`, note:`Type scale se hierarchy saaf hoti hai; body ke liye line-height 1.4-1.6 aur line length 45-75 akshar rakho. Zyada se zyada do font. Devanagari ke liye alag support wala font aur zyada line-height. Fonts ki availability Google Fonts par verify karo.`},
  mistakes:[
    `**3+ fonts** aur **random sizes** use karna. Ek ya do font, ek type scale, tokens me.`,
    `**Body text chhota aur line-height tang** rakhna ya **Devanagari ke liye Latin font.** Body 16px, line-height 1.4-1.6 (Hindi me zyada), Devanagari-supported font.`],
  quiz:[
    {q:`Type scale kya hai aur kyun?`, a:`Ek ratio/system se banaye hue font sizes (jaise 14, 16, 20, 24, 32, 40). Isse hierarchy saaf, design lay me, aur faisle kam; random sizes se bachaata.`},
    {q:`Body text ke liye line-height aur line length kitni?`, a:`**Line-height 1.4–1.6** (unitless), heading me 1.1–1.3. **Line length 45–75 akshar** ([[max-width: 65ch]]). Hindi me line-height thoda zyada.`}],
  recap:`Typeface/font, serif/sans/mono. Type scale (ratio, body 16px, tokens). Line-height 1.4–1.6 body, 1.1–1.3 heading. Line length 45–75 (65ch). Weights 3-4 tak. Max 2 fonts. Devanagari: Noto/Mukta, zyada line-height. rem/clamp, zoom ka sammaan. Font availability verify.`,
  can:[`Ek type scale aur line-height ke saath CSS typography tokens bana sakte ho.`, `Font pairing aur Hindi/Devanagari ke liye sahi choices kar sakte ho.`]},

{ i:3, slug:'colour-theory-design', icon:'palette', title:'Colour theory — palettes, 60-30-10 rule, contrast ratios, accessible colour',
  hook:`Tiranga **sirf teen rang** — kesari, safed, hara — par **har rang ka matlab** aur **santulan** hai. Achhi design me bhi **kam rang, soch kar**: ek **brand rang**, kuch **neutral**, aur **maksad wale rang** (success hara, error laal). Aur sabse zaroori: **rang aisa ho ki sabko dikhe** — jinhe **kam dikhta hai**, ya **rang-andhta** (color blindness) hai. Rule: **sirf rang par bharosa nahi.**`,
  points:[
    `**Rang ke teen gun (HSL):** **Hue (hue)** = kaun sa rang (laal, neela), **Saturation** = kitna gehra/phika, **Lightness** = kitna halka/gehra. CSS me [[hsl(220 90% 56%)]]. **HSL me shades banana aasaan** (lightness badlo).`,
    `**Color wheel ke palette:** **Monochromatic** (ek hue ke shades — safe), **Analogous** (paas ke hues — sukoon), **Complementary** (saamne ke hues — tez contrast, thoda), **Triadic** (teen barabar doori — rangeen). **Shuru me monochromatic + ek accent** safe aur sundar.`,
    `**60-30-10 niyam:** **60% dominant** (neutral/background — safed/halka grey), **30% secondary** (cards, sections — halka brand tint), **10% accent** (buttons, links, highlights — brand rang). Ye **santulan** deta aur **accent ka asar** badhata. **Accent kam = asardaar.**`,
    `**UI palette ke hisse:** **Primary** (brand, main action), **Neutrals** (grey scale: text, border, background — **9-10 shades**), **Semantic** (**success** hara, **warning** peela/amber, **danger** laal, **info** neela), kabhi **secondary accent.** **Pura wheel nahi chahiye** — **kam rang, zyada shades.**`,
    `**Shade scale (50–900):** har rang ke **10 shades** (50 sabse halka … 900 sabse gehra), jaise Tailwind. **Tokens** me: [[--blue-50 ... --blue-900]]; semantic mapping ([[--color-primary: var(--blue-600)]]). **Hover** = ek shade gehra, **disabled** = halka.`,
    `**Contrast ratio (WCAG):** text aur background ki roshni ka anupaat (1:1 se 21:1). **AA:** **normal text 4.5:1**, **bada text (18pt+ ya 14pt bold) 3:1**, **UI components/icons/borders 3:1.** **AAA:** normal 7:1. **Sasta text (grey on white) aksar fail** — check karo. Tools: **browser DevTools contrast checker, Figma plugins, WebAIM Contrast Checker.**`,
    `**Rang akele par bharosa nahi:** **~8% purush rang-andhta** (aam andaza — **verify karo**). **Error sirf laal** nahi — **icon + text** bhi. **Chart me alag patterns/labels.** **Link sirf rang se** nahi — underline. **Success/error** me icon aur shabd.`,
    `**Rang ka matlab (sanskriti ke hisaab se):** **laal** — khatra/galti (par Bharat me shubh/shaadi bhi), **hara** — safal (par kuch jagah alag), **kesari/peela** — chetavni/urja. **Apne users ka sandarbh** dhyan me; **sabse safe:** semantic rang + icon + text.`,
    `**Dark mode ka rang:** **pure black nahi**, **saturation thodi kam**, **contrast dobara** (AA), **surface layers** (halka lighter = upar). Semantic tokens ne ye aasaan banaya (design systems wala chapter).`,
    `**Brand rang chunne ka tareeka:** brand ka **bhaav** (bharosa → neela, urja → naarangi, sehat → hara), **competitors se alag**, **white/dark dono par kaam kare**, **AA pass** ke saath. **Tool:** Coolors, Adobe Color, Tailwind palette, **Figma me variables.** **Shuru kisi achhe palette se, phir apna bana.**`,
    `**Galtiyan:** (1) **Bahut saare rang** (indradhanush). (2) **Kam contrast** (grey on white, 2:1). (3) **Sirf rang se arth** (error laal, bina text). (4) **Pure black/white** dark mode me. (5) **Accent har jagah** (60-30-10 ulta). (6) **Brand rang ko sab kuch** par. (7) **Contrast check na karna.** (8) **Rang ko "mera pasand"** ke bharose choose karna — maksad nahi.`
  ],
  code:{demo:false, src:`/* Palette tokens: primitive shades + semantic */
:root {
  /* Primary: ek hue, 10 shades (HSL me lightness badlo) */
  --blue-50:  hsl(215 100% 97%);
  --blue-100: hsl(214 95% 93%);
  --blue-500: hsl(217 91% 60%);
  --blue-600: hsl(221 83% 53%);
  --blue-700: hsl(224 76% 48%);
  --blue-900: hsl(226 55% 21%);

  /* Neutrals (grey scale) */
  --gray-50:  #f8fafc;  --gray-200: #e2e8f0;
  --gray-500: #64748b;  --gray-700: #334155;  --gray-900: #0f172a;

  /* Semantic */
  --success: #15803d;   --warning: #b45309;   --danger: #b91c1c;   --info: #1d4ed8;

  /* 60-30-10 */
  --color-bg:      var(--gray-50);     /* 60%  dominant neutral */
  --color-surface: var(--blue-50);     /* 30%  secondary tint */
  --color-primary: var(--blue-600);    /* 10%  accent */
  --color-text:    var(--gray-900);
}

/* Contrast check (WCAG AA): normal text 4.5:1, bada text/UI 3:1 */
/*  --gray-900 on --gray-50  -> ~17:1  (achha)
    --gray-500 on white      -> ~4.8:1 (AA ke kareeb, small text par dhyan)
    #94a3b8 on white         -> ~2.6:1 (FAIL)  */

/* Rang ke saath icon + text: sirf rang par bharosa nahi */
.error { color: var(--danger); }
.error::before { content: "! "; font-weight: 700; }   /* icon/text bhi */
a { text-decoration: underline; }                      /* link sirf rang se nahi */`, note:`Kam rang, zyada shades; 60-30-10 se santulan. WCAG AA: normal text 4.5:1, bade text aur UI 3:1. Rang akele par arth mat chhodo — icon, text, underline jodo. Contrast ratio ke numbers udaharan hain, apne rangon ko checker se jaancho.`},
  mistakes:[
    `**Kam contrast wala text** (grey on white) aur **sirf rang se arth** dena (error sirf laal). AA 4.5:1 check karo; icon + text bhi jodo.`,
    `**Bahut saare rang** aur **accent har jagah** laga dena. Ek primary + neutrals + semantic; 60-30-10 se accent kam rakho.`],
  quiz:[
    {q:`60-30-10 niyam kya hai?`, a:`**60%** dominant neutral (background), **30%** secondary (cards/sections), **10%** accent (buttons, links, highlights). Santulan deta aur accent ka asar badhata.`},
    {q:`WCAG AA contrast ratios kya hain?`, a:`**Normal text 4.5:1**, **bada text (18pt+ ya 14pt bold) 3:1**, **UI components/icons/borders 3:1.** AAA normal text par 7:1.`}],
  recap:`HSL (hue, saturation, lightness). Palettes: mono, analogous, complementary. 60-30-10. UI palette: primary + neutrals (9-10 shades) + semantic. Shade scale 50-900, tokens. WCAG AA 4.5:1 (text), 3:1 (large/UI). Rang akele par nahi (icon/text/underline). Sanskriti ka sandarbh. Dark mode: no pure black.`,
  can:[`Ek palette (primary + neutrals + semantic) shades ke saath bana sakte ho.`, `Contrast ratio jaanch kar AA-yogya rang chun sakte ho.`]},
];

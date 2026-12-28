// Stage 1.2 · Chapter c1-2-4 (Responsive Design & Modern CSS) · topics 0-12
module.exports = [
{ i:0, slug:'mobile-first-approach', icon:'phone', title:'Mobile-first approach — min-width media queries, why mobile first',
  hook:`Ghar banate waqt pehle **ek chhota kamra** (zaroori cheezein) banate ho, phir jagah ho to **balcony, extra kamre** jodte ho. Ulta kare — bada bangla bana ke phir use chhota karna — to tod-phod bahut hoti hai. **Mobile-first** yahi hai: pehle sabse chhoti screen ke liye CSS likho, phir badi screen par **jodte** jao.`,
  points:[
    `**Base CSS = mobile.** Bina kisi media query ke jo likha wo sabse chhoti screen par chalta hai: ek column, bada touch-friendly button, seedha-saada layout.`,
    `Badi screen ke liye **[[min-width]]** media query se cheezein **jodo**: [[@media (min-width: 40em) { ... }]] ka matlab \"40em ya usse bada\". Sirf wahi likho jo badalna hai.`,
    `**Kyun mobile-first?** (1) Zyadatar Indian users phone par aate hain. (2) Phone ko kam CSS aur kam override milte hain, to tez chalta hai. (3) Chhoti screen par sabse zaroori content pehle sochna padta hai — design behtar hota hai. (4) Desktop-first me [[max-width]] se cheezein **hatani** padti hain, jo ulajhta hai.`,
    `**Breakpoints content se tay karo**, device se nahi. Browser ko dheere-dheere chaudaa karo; jahan layout ajeeb lage, wahi breakpoint. Shuruaat ke liye aam tareeke: lagbhag 600px, 900px, 1200px.`,
    `Breakpoint [[em]]/[[rem]] me likhna better hai ([[40em]] = 640px) — user font bada kare to layout bhi us hisaab se badalta hai.`,
    `HTML me viewport meta tag zaroori: [[<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">]]. Iske bina phone page ko chhota karke dikhata hai aur media query kaam hi nahi karti.`,
    `Touch ke liye button/link ka area kam se kam lagbhag 44px rakho, aur [[:hover]] par kuch zaroori mat chhupao — phone me hover hota hi nahi.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .grid{display:grid;gap:8px}
  .grid div{background:#0a7a5a;color:#fff;padding:14px;border-radius:8px;text-align:center}
  @media (min-width:34em){.grid{grid-template-columns:repeat(2,1fr)}}
  @media (min-width:48em){.grid{grid-template-columns:repeat(4,1fr)}}
</style>
<p>Chhoti screen: 1 column. 34em+: 2 column. 48em+: 4 column.</p>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>`, note:`Demo ke upar wali iframe ki chaudai browser ki chaudai ke saath badalti hai — window chhoti-badi karke dekho (ya DevTools me phone mode).`},
  mistakes:[`Pehle desktop banana aur phir [[max-width]] se sab kuch todna. Base ko mobile rakho aur [[min-width]] se jodo.`, `Viewport meta tag bhool jana — phir phone par media query laagu hi nahi hoti.`],
  quiz:[{q:`Mobile-first me base CSS kiske liye aur media query kaisi hoti hai?`, a:`Base CSS sabse chhoti screen ke liye (bina media query); badi screen ke liye [[@media (min-width: ...)]] se cheezein jodte hain.`}],
  recap:`Pehle mobile (base), phir [[min-width]] se badi screen par jodo; breakpoints content se, viewport meta zaroor.`,
  can:[`Kisi bhi layout ko mobile se desktop tak [[min-width]] queries se badha sakte ho`, `Mobile-first ke 3 faayde apne dost ko bata sakte ho`] },

{ i:1, slug:'media-queries', icon:'monitor', title:'Media queries — @media (min-width), (max-width), (orientation), (prefers-color-scheme), (prefers-reduced-motion)',
  hook:`Dukaan ka board dekho: \"Subah 9 se 1 tak — haan; baarish ho — chhatri mile.\" Dukaandar **shart** dekh ke tay karta hai kya karna hai. **Media query** bhi ek shart hai: \"agar screen itni chaudi ho / phone khada ho / user dark mode chahta ho — to ye CSS lagao.\"`,
  points:[
    `Syntax: [[@media (shart) { rules }]]. Shart sahi ho to hi andar ki CSS chalti hai. Kai shart: [[and]] se (dono sahi), comma se (koi ek — \"ya\"), [[not]] se ulta.`,
    `**[[min-width]] / [[max-width]]** — viewport ki chaudai. [[(min-width: 768px)]] = 768 ya zyada; [[(max-width: 600px)]] = 600 tak. Naya aasan syntax: [[(width >= 768px)]] aur [[(600px <= width <= 900px)]] (range syntax; naye browsers me).`,
    `**[[(orientation: portrait)]]** — phone khada (unchai > chaudai); **[[landscape]]** — leta hua. Games/video/camera jaise UI me kaam aata hai.`,
    `**[[(prefers-color-scheme: dark)]]** — user ke phone/computer ki setting dark hai to dark colors do. Rang variables badalna sabse saaf tareeka.`,
    `**[[(prefers-reduced-motion: reduce)]]** — user ne motion kam karne ko kaha hai (chakkar/motion sickness wale log). Animation band ya halka kar do. Ye **accessibility ka niyam** hai.`,
    `Bonus: [[(hover: hover)]] (mouse jaisa input), [[(pointer: coarse)]] (ungli/touch), [[@media print]] (print ke liye — alag topic). Media query sirf **viewport/device** ke baare me batati hai; component ki apni jagah ke liye container queries aati hain.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  :root{--bg:#e8fff7;--fg:#0c1220}
  .page{background:var(--bg);color:var(--fg);margin:-20px;padding:20px;min-height:150px}
  .box{padding:12px;border-radius:8px;background:#0a7a5a;color:#fff}
  .box::after{content:" — chhoti screen"}
  @media (min-width:30em){.box{background:#5b21b6}.box::after{content:" — 30em ya bada"}}
  @media (prefers-color-scheme:dark){:root{--bg:#0c1220;--fg:#e8edf5}}
  @media (prefers-reduced-motion:no-preference){.box{transition:background .4s}}
</style>
<div class="page"><div class="box">Ye dabba</div></div>`, note:`Window chaudi-patli karo to rang badlega. Computer ko dark mode me daalo to background bhi badlega.`},
  mistakes:[`[[max-width]] aur [[min-width]] ko mila dena (ek hi page me dono tarah ki queries ulajh jaati hain). Ek style chuno — mobile-first me [[min-width]].`, `[[prefers-reduced-motion]] ko ignore karna. Badi animation par ye query zaroor lagao ya motion hatao.`],
  quiz:[{q:`Dark mode ke liye media query kaun si?`, a:`[[@media (prefers-color-scheme: dark) { ... }]] — andar rang variables badal do.`}],
  recap:`@media = shart wali CSS: width, orientation, color-scheme, reduced-motion. Mobile-first me [[min-width]].`,
  can:[`Dark mode aur reduced-motion ko CSS me sambhal sakte ho`, `Width ki range queries likh sakte ho`] },

{ i:2, slug:'container-queries', icon:'box', title:'Container queries — @container — size relative to parent, not viewport',
  hook:`Ek hi **card** kabhi chaudi sidebar me rakhna hai, kabhi chhote box me. Screen ek hi hai, par card ko apni **jagah** ke hisaab se badalna hai. Media query sirf poori screen dekhti hai. **Container query** card ko apne **parent ki chaudai** dekhne deti hai — jaise tiffin ka khaana dabbe ke size ke hisaab se sajta hai, rasoi ke size se nahi.`,
  points:[
    `Pehle parent ko **container** banao: [[container-type: inline-size]] (chaudai dekhne ke liye). Naam bhi de sakte ho: [[container: card / inline-size]] (shorthand: [[container-name / container-type]]).`,
    `Phir bachchon ke liye likho [[@container (min-width: 400px) { ... }]] — ab condition **container ki chaudai** par hai, viewport par nahi. Naam ho to [[@container card (min-width: 400px)]].`,
    `Container khud apni query se style **nahi** hota — sirf uske **andar ke** elements hote hain. Isliye card ke upar ek wrapper rakho jo container bane.`,
    `Units: [[cqw]], [[cqi]] — container ki chaudai ka 1%. Heading ko container ke hisaab se fluid banane me kaam aate hain.`,
    `**Component ek baar likho, kahin bhi lagao** — sidebar, main, modal — har jagah apne aap sahi dikhega. Design systems isiliye ise pasand karte hain.`,
    `Support: aaj ke saare major browsers me size container queries chalti hain (Chrome 105+, Safari 16+, Firefox 110+). Style queries jaisi naye cheezein alag hain — wahan caniuse dekho.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .wrap{container-type:inline-size;resize:horizontal;overflow:auto;width:300px;max-width:100%;border:2px dashed #888;padding:8px}
  .card{display:grid;gap:8px;background:#f3f5f9;padding:10px;border-radius:10px}
  .card .img{height:60px;background:#5b21b6;border-radius:8px}
  @container (min-width:420px){.card{grid-template-columns:140px 1fr;align-items:center}}
</style>
<div class="wrap"><div class="card"><div class="img"></div><div><b>Card</b><br>Chaudai badhao to side-by-side ho jayega.</div></div></div>`, note:`Dashed box ke neeche-daayein kone ko kheencho (resize). 420px ke upar card ka layout badal jata hai — viewport wahi rehti hai.`},
  mistakes:[`Parent par [[container-type]] lagana bhool jana — bina iske [[@container]] kuch nahi karta.`, `Container ko khud usi query se style karna. Query sirf **andar ke bachchon** par chalti hai; wrapper alag rakho.`],
  quiz:[{q:`Media query aur container query me sabse bada farak?`, a:`Media query viewport (screen) ki size dekhti hai; container query us element ke parent container ki size dekhti hai.`}],
  recap:`Parent par [[container-type: inline-size]], bachchon ke liye [[@container (min-width: ...)]] — component apni jagah ke hisaab se badalta hai.`,
  can:[`Ek card component bana sakte ho jo sidebar aur main dono me sahi dikhe`] },

{ i:3, slug:'fluid-typography', icon:'type', title:'Fluid typography — clamp(min, preferred, max)',
  hook:`Dhaaga-patang me **dhaaga** na bahut dheela chhodte ho na bahut kasa — ek had ke beech khud-ba-khud khinchta aur dheela hota hai. **clamp()** text ke size ke saath yahi karta hai: screen chhoti to chhota text, badi to bada — par **kabhi had se bahar nahi**. Ek line, koi media query nahi.`,
  points:[
    `**[[clamp(min, preferred, max)]]** — beech wali value (preferred) screen ke saath badalti hai, par [[min]] se neeche aur [[max]] se upar nahi jaati. [[font-size: clamp(1rem, 0.8rem + 1vw, 1.75rem)]].`,
    `Preferred me [[vw]] (viewport chaudai ka 1%) hota hai jo screen ke saath badalta hai. Sirf [[vw]] mat likho — **[[rem]] + [[vw]]** milao, taaki user zoom/font-size setting kaam kare.`,
    `Formula (do screen ke beech seedhi line): 16px (320px screen) se 24px (1280px screen). Slope = (24-16)/(1280-320) = 0.00833, to preferred = [[0.833rem + 0.833vw]]. Poora: [[clamp(1rem, 0.833rem + 0.833vw, 1.5rem)]].`,
    `Sirf font nahi — [[padding]], [[gap]], [[margin]] ko bhi [[clamp()]] se fluid bana sakte ho: [[gap: clamp(.5rem, 2vw, 1.5rem)]].`,
    `[[line-height]] unitless rakho ([[1.2]] heading, [[1.6]] body) taaki font ke saath wo bhi badle.`,
    `Accessibility: text 200% zoom hone par bhi bada hona chahiye (WCAG). Isliye [[min]] aur [[max]] [[rem]] me do aur [[max]] [[min]] ka 2.5 guna se zyada mat rakho — warna zoom ka asar nahi dikhega.`],
  code:{demo:true, src:`<style>
  body{margin:0;padding:12px;font-family:system-ui}
  h1{font-size:clamp(1.5rem, 1rem + 4vw, 3rem);line-height:1.15;margin:0 0 8px}
  p{font-size:clamp(1rem, .833rem + .833vw, 1.5rem);line-height:1.6;margin:0}
</style>
<h1>Fluid heading</h1>
<p>Window chhoti-badi karo — text khud sambhalta hai, par har had ke andar.</p>`, note:`Window chaudi karte jao: text badhega, par heading 3rem aur paragraph 1.5rem se upar nahi jayega.`},
  mistakes:[`Font-size sirf [[vw]] me likhna ([[font-size:4vw]]). User ka zoom aur font setting kaam nahi karta — hamesha [[rem]] ke saath milao.`, `[[clamp(max, ..., min)]] ulta likhna. Order hamesha **min, preferred, max**.`],
  quiz:[{q:`[[clamp(1rem, 2vw, 2rem)]] ka matlab?`, a:`Size 2vw hoga, par 1rem se kam aur 2rem se zyada nahi.`}],
  recap:`[[clamp(min, rem + vw, max)]] — ek line me fluid text; min aur max rem me, line-height unitless.`,
  can:[`Heading ko fluid bana sakte ho, bina media query ke`, `Do screen sizes ke beech ka clamp formula nikaal sakte ho`] },

{ i:4, slug:'css-nesting', icon:'braces', title:'CSS nesting — native nesting without preprocessors',
  hook:`Ek khandan ka **shajra** (family tree) socho: dada ke neeche pita, unke neeche bachche. Har bachche ka poora pata (\"dada ka bete ka beta\") baar-baar nahi likhte — bas shajre me neeche jod dete ho. **CSS nesting** me bhi bachche ke rule ko parent ke andar hi likh dete ho. Pehle iske liye Sass chahiye tha, ab browser khud samajhta hai.`,
  points:[
    `Parent rule ke andar bachche ka rule likho: [[.card { h2 { color: teal } }]]. Ye [[.card h2]] ke barabar hai.`,
    `**[[&]]** = \"parent selector\". [[&:hover]] = parent par hover; [[& + &]] = do parent ek ke baad ek; [[.dark &]] = parent jab [[.dark]] ke andar ho. Pseudo-classes aur pseudo-elements ke liye [[&]] zaroor lagao: [[&::before]].`,
    `Media aur container queries bhi andar likh sakte ho: [[.card { padding:1rem; @media (min-width:40em){ padding:2rem } }]] — property aur uski responsive hone ki shart ek hi jagah.`,
    `Naye browsers me [[h2 { }]] jaise element selectors bina [[&]] ke bhi chalte hain. Purane browsers ke liye [[& h2]] likhna safe hai.`,
    `**Sass se farak:** native nesting se naam jodna ([[&-title]] se [[.card-title]] banana) **nahi** hota. Wo kaam BEM me class naam haath se likhke karna padta hai.`,
    `Support: Chrome 120+, Safari 17.2+, Firefox 117+ (relaxed nesting). Dhyan: bahut gehra nesting mat karo (2-3 level kaafi) — specificity badhti jati hai aur code padhna mushkil.`],
  code:{demo:true, src:`<style>
  .card{
    padding:12px;border:2px solid #0a7a5a;border-radius:10px;background:#e8fff7;
    h3{margin:0 0 4px;color:#0a7a5a}
    p{margin:0}
    &:hover{background:#fff7e6;border-color:#c2410c}
    .tag{display:inline-block;margin-top:6px;padding:2px 10px;border-radius:99px;background:#0a7a5a;color:#fff;
      &::before{content:"# "}}
    @media (min-width:34em){padding:20px}
  }
</style>
<div class="card"><h3>Nesting</h3><p>Hover karke dekho.</p><span class="tag">css</span></div>`, note:`Card par mouse laao — [[&:hover]] chala. Sab kuch ek hi [[.card { }]] ke andar likha hai.`},
  mistakes:[`Bahut gehra nesting (5-6 level). Specificity badhti hai aur override karna mushkil hota hai — 2-3 level rakho.`, `Sass ki tarah [[&-title]] se class naam banane ki koshish. Native CSS me ye kaam nahi karta.`],
  quiz:[{q:`Nesting me [[&]] ka kya matlab hai?`, a:`Parent selector khud — jaise [[&:hover]] = parent par hover, [[&::before]] = parent ka before.`}],
  recap:`Parent ke andar bachche ka rule; [[&]] = parent; media query bhi andar; 2-3 level se zyada nahi.`,
  can:[`Preprocessor ke bina nested rules likh sakte ho`] },

{ i:5, slug:'css-layers', icon:'layers', title:'CSS layers — @layer — control cascade order',
  hook:`Shaadi me **seating plan** hota hai: pehle bade-buzurg, phir rishtedaar, phir dost. Kaun kitna bhi chilla ke bole, **seating ka kram** pehle se tay hai. **@layer** CSS me yahi karta hai: tum tay karte ho kaun si **parat (layer)** kis se upar baithegi — specificity ki ladai se pehle.`,
  points:[
    `Layers ka order ek baar likho: [[@layer reset, base, components, utilities;]]. **Baad wali layer jeetti hai**, chahe usme chhota selector ho.`,
    `Layer me rules daalo: [[@layer base { h1 { color: teal } }]]. Ek hi layer ko kai baar khol sakte ho, order pehli baar se tay hota hai.`,
    `**Cascade me jagah:** (origin/importance) → **layer order** → specificity → source order. Yaani **layer specificity se pehle** dekhi jati hai. Isse [[#id]] ya lambe selectors ki jung khatam.`,
    `**Layer ke bahar** (unlayered) likhi CSS normal me **sab layers se jeet** jati hai. To apna special override unlayered rakh sakte ho.`,
    `[[!important]] me order **ulta** ho jata hai: pehli layer ka important baad wali par jeetta hai. Isliye [[!important]] se door rahna aur bhi zaroori.`,
    `Third-party CSS (reset, library) ko sabse neeche ki layer me daal do: [[@import url(lib.css) layer(vendor);]] — fir tumhari CSS bina specificity badhaye jeetegi.`,
    `Support: Chrome 99+, Firefox 97+, Safari 15.4+. Tailwind v4 bhi andar se real [[@layer]] hi use karta hai.`],
  code:{demo:true, src:`<style>
  @layer base, utilities;
  @layer base{
    #title{color:#c2410c;font-size:1.4rem}          /* ID — bhaari specificity */
  }
  @layer utilities{
    .text-teal{color:#0a7a5a}                        /* class — halki specificity */
  }
</style>
<h2 id="title" class="text-teal">Ye teal dikhega</h2>
<p>ID ki specificity bhaari hai, par <b>utilities</b> layer baad me aati hai — isliye class jeet gayi.</p>`, note:`@layer hata ke dekho — tab ID jeet jayegi aur heading orange ho jayegi.`},
  mistakes:[`Layer order ki line bhool jana aur sochna ki upar likhi layer upar rahegi. Order **pehli declaration** se tay hota hai; baad wali jeetti hai.`, `Unlayered CSS ko bhool jana — wo sab layers par bhaari hoti hai, to ajeeb override dikh sakte hain.`],
  quiz:[{q:`Layer ka order specificity se pehle dekha jata hai ya baad me?`, a:`Pehle. Cascade me layer order specificity se upar aata hai; baad wali layer jeetti hai.`}],
  recap:`[[@layer a, b, c;]] — baad wali jeetti; layer specificity se pehle; unlayered sabse upar.`,
  can:[`Reset, base, components, utilities ke layers bana ke specificity ki ladai rok sakte ho`] },

{ i:6, slug:'css-houdini', icon:'cpu', title:'CSS Houdini — paint worklets, typed OM (conceptual awareness)',
  hook:`Aaj tak CSS ek **band dabba** tha — browser jo features deta, wahi use karte the. **Houdini** us dabbe ka **dhakkan kholta** hai: developers browser ke styling engine me apni cheezein (naye effects, naye property types) jod sakte hain. Ye abhi seekhne ki nahi, **jaan-ne** ki cheez hai — taaki jab kisi se suno to samajh sako.`,
  points:[
    `**Properties & Values API ([[@property]])** — custom property ko type do: [[@property --angle { syntax: '<angle>'; inherits: false; initial-value: 0deg }]]. Ab browser jaanta hai ye angle hai, to **animate** kar sakta hai (gradient ka angle chalna!). Ye aaj ke major browsers me chalta hai — Houdini ka sabse kaam ka hissa.`,
    `**Paint API (paint worklet)** — JS me chhota program likho jo background/border **canvas jaisa draw** kare, aur CSS me [[background: paint(my-effect)]] likho. Abhi mainly Chromium browsers me.`,
    `**Typed OM** — JS me style ko string ki jagah **number+unit object** ki tarah padho/likho ([[el.attributeStyleMap.set('width', CSS.px(50))]]). Parse ka kharcha kam. Support browsers me barabar nahi — caniuse dekho.`,
    `**Layout / Animation worklets** — apna layout algorithm ya scroll-linked animation (experimental). Abhi production ke liye nahi.`,
    `Rule: jo Houdini feature sabhi browsers me nahi hai usse **progressive enhancement** ki tarah use karo — na chale to bhi site toote nahi (fallback rang/background do).`],
  code:{demo:false, src:`/* @property ke saath animate hone wala gradient — Houdini ka sabse kaam ka hissa */
@property --angle {
  syntax: '<angle>';
  inherits: false;
  initial-value: 0deg;
}
.spin {
  background: conic-gradient(from var(--angle), #3de8b0, #5ba4f5, #3de8b0);
  animation: turn 4s linear infinite;
}
@keyframes turn { to { --angle: 360deg; } }

/* Paint worklet (sirf idea) */
/* JS:  CSS.paintWorklet.addModule('dots.js') */
/* CSS: .box { background: paint(dots); } */`, note:`Bina @property ke browser --angle ko text samajhta hai, to animate nahi kar pata. Typed hone par smooth chalta hai.`},
  mistakes:[`Houdini ko sab browsers me chalne wala samajhna. Paint worklet jaise hisse sab jagah nahi hain — fallback zaroor rakho.`, `Aaj hi pura Houdini seekhne me phans jana. Pehle [[@property]] samjho; baaki ko bas jaan lo.`],
  quiz:[{q:`Houdini ka ek hissa jo aaj bhi practical hai?`, a:`[[@property]] (Properties & Values API) — custom property ko type dekar usse animate karna.`}],
  recap:`Houdini = browser ke styling engine tak developers ki pahunch; practical hissa [[@property]]; baaki jaankari ke liye.`,
  can:[`Houdini kya hai ye ek line me bata sakte ho`, `[[@property]] se gradient angle animate kar sakte ho`] },

{ i:7, slug:'css-architecture', icon:'blocks', title:'CSS architecture — BEM, ITCSS, utility-first, scoped (CSS Modules)',
  hook:`Chhote ghar me kapde kahin bhi rakh do chalta hai. Joint family ke bade ghar me **almari ke naam aur niyam** na ho to kuch nahi milta. Chhote project me CSS kahin bhi likh do chalta hai, par project bada hote hi **naam aur kram ke niyam** zaroori ho jaate hain. CSS architecture wahi niyam-kitaab hai.`,
  points:[
    `**BEM (Block-Element-Modifier)** — naam ka niyam: [[.card]] (block), [[.card__title]] (uska hissa — element), [[.card--featured]] (uska roop — modifier). Flat, ek class selector, specificity barabar. Naming conflict nahi.`,
    `**ITCSS (Inverted Triangle)** — files ko **ooncha-neecha** kram me rakho: Settings (variables) → Tools → Generic (reset) → Elements ([[h1]], [[a]]) → Objects (layout) → Components → Utilities. Upar se neeche **specificity badhti hai**. Aaj [[@layer]] se yahi asaani se hota hai.`,
    `**Utility-first** — chhoti single-kaam wali classes seedha HTML me: [[class=\"flex gap-4 p-4\"]] (Tailwind). CSS file badhti nahi, par HTML lamba hota hai.`,
    `**Scoped / CSS Modules** — class ka naam build ke waqt **unique** ban jata hai ([[card_a1b2]]), to ek component ka CSS dusre se takraata nahi. React/Vite me [[styles.card]] jaisa use. Vue/Svelte me bhi scoped styles aati hain.`,
    `Koi ek \"best\" nahi — **ek project me ek style chuno** aur team me sabko batao. Chhoti site: BEM + [[@layer]]. React app: CSS Modules ya Tailwind.`,
    `Pehle se vaise hi rule: class selector (ID nahi), [[!important]] nahi, naam kaam batayein (rang nahi — [[.btn-primary]] hai, [[.red-btn]] nahi).`],
  code:{demo:false, src:`<!-- BEM -->
<article class="card card--featured">
  <h2 class="card__title">Flexbox</h2>
  <a class="card__link" href="#">Padho</a>
</article>

/* CSS */
.card{padding:1rem;border:1px solid #ddd}
.card--featured{border-color:#0a7a5a}
.card__title{font-size:1.25rem}
.card__link{color:#0a7a5a}

/* CSS Modules (React):  import styles from './Card.module.css'
   <article className={styles.card}> ... */`, note:`BEM me har class ek hi level ki hoti hai — isliye ek se doosre ko override karna aasan aur predictable.`},
  mistakes:[`Teen-chaar tareeke ek hi project me mila dena (BEM + random classes + utilities) bina niyam ke.`, `BEM me gehra naam: [[.card__body__title__icon]]. Element ke andar element **nahi** — flat rakho: [[.card__icon]].`],
  quiz:[{q:`BEM me [[.menu__item--active]] ke teen hisse kaun se hain?`, a:`Block = [[menu]], Element = [[item]] (menu ka hissa), Modifier = [[active]] (uska roop).`}],
  recap:`BEM = naming, ITCSS = kram (specificity badhta), utility-first = chhoti classes, scoped = unique naam; ek project me ek niyam.`,
  can:[`BEM me component ka CSS likh sakte ho`, `Chaaron approach ka ek-ek line me farak bata sakte ho`] },

{ i:8, slug:'sass-scss', icon:'palette', title:'Sass/SCSS — variables, nesting, mixins, extend, functions',
  hook:`Rasoi me **masala dabba** hai: har baar jeera-haldi alag se nahi tolte, ek dabbe se utha lete ho. **Sass** CSS ka masala dabba hai: bar-bar likhne wali cheezein (rang, size, patterns) ek baar likho aur kahin bhi use karo. Sass ek **compiler** hai — [[.scss]] file likhte ho, wo normal CSS banata hai, browser wohi CSS padhta hai.`,
  points:[
    `**Variables:** [[$brand: #0a7a5a;]] phir [[color: $brand]]. Compile hone par asli rang ban jata hai (CSS variables [[--x]] jaise runtime par badalte nahi).`,
    `**Nesting:** [[.card { &__title { ... } &:hover { ... } }]] — [[&__title]] se [[.card__title]] ban jata hai (native CSS me ye nahi hota).`,
    `**Mixins:** [[@mixin bp($w){ @media (min-width:$w){ @content } }]] aur use: [[@include bp(48em){ ... }]]. Bar-bar wale code ke tukde parameter ke saath.`,
    `**@extend:** [[%btn { padding:.5rem 1rem }]] phir [[.primary { @extend %btn; }]] — ek rule ko kai selectors me share karta hai (zyada use na karo — output ulajh sakta hai).`,
    `**Functions:** [[@function rem($px){ @return math.div($px, 16) * 1rem; }]] ([[@use \"sass:math\"]] ke saath). Hisaab/loop/maps ([[@each]], [[@if]]) bhi milte hain.`,
    `**@use / @forward** se files jodte hain (purana [[@import]] ab hataya ja raha hai). Dart Sass install: [[npm i -D sass]]; Vite me [[.scss]] file seedha chal jati hai.`,
    `**Honest baat:** aaj native CSS me variables ([[--x]]) aur nesting aa gaye, to chhote project me Sass ki zaroorat kam hai. Mixins, functions, loops ya purani codebase ho to Sass ab bhi kaam ka hai.`],
  code:{demo:false, src:`@use "sass:math";
$brand: #0a7a5a;
$bp-md: 48em;

@function rem($px) { @return math.div($px, 16) * 1rem; }
@mixin md { @media (min-width: $bp-md) { @content; } }

.card {
  padding: rem(16);
  border: 2px solid $brand;
  &__title { font-size: rem(20); }
  &:hover  { background: lighten($brand, 60%); }
  @include md { padding: rem(32); }
}`, note:`Ye .scss compile hoke normal CSS banega: [[.card__title]], [[.card:hover]] aur media query sab ke saath.`},
  mistakes:[`Sass variable aur CSS variable ko ek samajhna. [[$x]] compile ke waqt gayab ho jata hai; [[--x]] browser me live rehta hai aur JS/theme se badal sakta hai.`, `Bahut gehra nesting aur [[@extend]] ka zyada use — output CSS bhaari aur ajeeb ban jata hai.`],
  quiz:[{q:`[[&__title]] Sass me kya banata hai jab parent [[.card]] ho?`, a:`[[.card__title]] — parent ke naam me jod deta hai (native CSS nesting ye nahi karti).`}],
  recap:`Sass = variables, nesting, mixins, extend, functions; compile hoke CSS banti hai; aaj chhoti jagah native CSS kaafi.`,
  can:[`.scss file me variable, mixin aur function likh sakte ho`, `Sass kab chahiye aur kab nahi — ye bata sakte ho`] },

{ i:9, slug:'tailwind-css', icon:'zap', title:'Tailwind CSS — utility classes, config, responsive/state variants, JIT mode',
  hook:`Maan lo tumhare paas **LEGO ke chhote-chhote tukde** hain — har tukda ek hi kaam: \"padding 16px\", \"lal rang\", \"flex\". Tum naya khilona banate ho in tukdon ko **jodkar**, naya tukda banaye bina. **Tailwind** yahi hai: har kaam ke liye ek chhoti **utility class**, aur tum unhe HTML me jodte ho.`,
  points:[
    `**Utility classes:** [[p-4]] (padding 1rem), [[text-lg]], [[bg-teal-600]], [[flex]], [[gap-4]], [[rounded-lg]]. Ek class = ek chhota kaam. [[<button class=\"rounded-lg bg-teal-600 px-4 py-2 text-white\">]].`,
    `**Responsive (mobile-first):** prefix lagao — [[md:grid-cols-3]] = \"md breakpoint (768px) se upar 3 column\". Bina prefix = mobile. Prefixes: [[sm]] 640px, [[md]] 768px, [[lg]] 1024px, [[xl]] 1280px, [[2xl]] 1536px (min-width par).`,
    `**State variants:** [[hover:bg-teal-700]], [[focus-visible:ring-2]], [[disabled:opacity-50]], [[group-hover:]], [[peer-checked:]], [[dark:bg-slate-900]], [[motion-reduce:transition-none]]. Pseudo-class likhne ki jagah prefix.`,
    `**Config (v4):** CSS me hi — [[@import \"tailwindcss\";]] aur [[@theme { --color-brand: #0a7a5a; --breakpoint-3xl: 120rem; }]]. Isse [[bg-brand]] jaisi nayi utility ban jati hai. Purane (v3) projects me yahi kaam [[tailwind.config.js]] ke [[theme.extend]] se hota tha.`,
    `**JIT (just-in-time):** Tailwind tumhare source files me **jo classes likhi hain wahi** padhkar CSS banata hai — final CSS chhoti. v3 se ye default hai; v4 me engine aur tez hai.`,
    `**Dhyan:** class ka poora naam likho. [[\"bg-\" + color + \"-500\"]] jaisa jodna kaam nahi karta, kyunki scanner dynamic text nahi padh sakta — poori class likho ya map banao.`,
    `**Honest tulna:** fayde — tez likhna, design consistent, CSS file nahi badhti. Nuksan — HTML lamba, learning curve, class naam yaad karne padte hain. Component-based app (React) me best baithta hai.`],
  code:{demo:false, src:`<!-- Mobile: ek column | md se upar: 3 column -->
<section class="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
  <article class="rounded-xl bg-white p-4 shadow hover:shadow-lg">
    <h3 class="text-lg font-bold">Flexbox</h3>
    <a class="mt-3 inline-block rounded-lg bg-teal-600 px-4 py-2 text-white
              hover:bg-teal-700 focus-visible:outline-2" href="#">Padho</a>
  </article>
</section>

/* app.css (Tailwind v4) */
@import "tailwindcss";
@theme { --color-brand: #0a7a5a; }`, note:`Ye class-based styling hai — [[md:grid-cols-3]] ka matlab hai [[@media (min-width:768px)]] me 3 column.`},
  mistakes:[`Class ka naam jod-ke banana ([[\"text-\" + size]]). Scanner ko poori class dikhni chahiye, warna CSS banti hi nahi.`, `Responsive prefix ko \"sirf us size par\" samajhna. [[md:]] ka matlab md **aur usse bade** — mobile-first.`],
  quiz:[{q:`[[md:flex-row]] ka kya matlab hai?`, a:`768px ya usse badi screen par [[flex-direction:row]]; usse chhoti par default (mobile) layout.`}],
  recap:`Tailwind = utility classes + responsive/state prefixes + CSS-first config ([[@theme]]) + sirf use hui classes ki CSS.`,
  can:[`Tailwind classes se responsive card grid bana sakte ho`, `Tailwind ke fayde aur nuksan dono bata sakte ho`] },

{ i:10, slug:'tailwind', icon:'sliders', title:'Tailwind — @apply, custom classes, plugins, dark mode variants',
  hook:`LEGO tukde jodte-jodte tum ek **khaas shape** (jaise button) baar-baar bana rahe ho. Ab tum us pure shape ko ek **dabbe** me rakhke naam de dete ho: \"btn\". Tailwind me ye dabba [[@apply]] ya custom utility hai. Aur \"raat ki roshni\" (dark mode) ke liye alag **dark:** wale tukde.`,
  points:[
    `**[[@apply]]** — kai utilities ko ek custom class me samet do: [[.btn { @apply rounded-lg bg-teal-600 px-4 py-2 text-white; }]]. Kab: jahan HTML ya component banana mushkil ho (CMS/Markdown content).`,
    `Dhyan: zyada [[@apply]] karoge to Tailwind ka fayda khatam. Pehla tareeka — **component** (React/Vue) me classes ek baar likho aur component dobara use karo. [[@apply]] aakhri hathiyar.`,
    `**Custom class / utility:** v4 me [[@utility tab-4 { tab-size: 4; }]] se nayi utility banti hai jise [[hover:]] [[md:]] ke saath bhi use kar sakte ho. Components ke liye [[@layer components { .card { ... } }]] bhi chalta hai.`,
    `**Plugins:** v4 me CSS se: [[@plugin \"@tailwindcss/typography\";]] (Markdown/blog ke liye [[prose]] class), [[@plugin \"@tailwindcss/forms\";]] (form reset). v3 me plugin [[tailwind.config.js]] ke [[plugins: []]] me aate the.`,
    `**Dark mode (default):** [[dark:bg-slate-900 dark:text-white]] — user ki system setting ([[prefers-color-scheme]]) ke hisaab se apne aap.`,
    `**Dark mode (button se toggle):** v4 me variant badlo: [[@custom-variant dark (&:where(.dark, .dark *));]] aur [[<html class=\"dark\">]] par class laga/hatao (JS se). v3 me [[darkMode: 'class']] config me.`,
    `Rang tokens ke liye CSS variables rakho ([[--color-bg]]) aur dark me unhe override karo — kam [[dark:]] likhna padta hai.`],
  code:{demo:false, src:`/* app.css (Tailwind v4) */
@import "tailwindcss";
@plugin "@tailwindcss/typography";
@custom-variant dark (&:where(.dark, .dark *));

@theme { --color-brand: #0a7a5a; }

.btn { @apply rounded-lg bg-brand px-4 py-2 font-medium text-white
              hover:opacity-90 focus-visible:outline-2; }

@utility tab-4 { tab-size: 4; }

<!-- HTML -->
<html class="dark">
  <body class="bg-white text-slate-900 dark:bg-slate-900 dark:text-white">
    <article class="prose dark:prose-invert">...</article>
    <button class="btn">Padho</button>`, note:`Syntax Tailwind ke version par thoda badalta hai — apne project ke version ka official doc zaroor dekho.`},
  mistakes:[`Har cheez par [[@apply]] — phir normal CSS aur Tailwind me koi farak nahi bachta. Component banao, [[@apply]] sirf zarurat par.`, `Class-based dark mode me [[dark]] variant ko config/CSS me define karna bhool jana — toggle button kuch nahi karta.`],
  quiz:[{q:`Dark mode ko button se toggle karna ho to kya chahiye?`, a:`Dark variant ko class/attribute par based karna ([[@custom-variant dark ...]] ya v3 me [[darkMode:'class']]) aur [[html]] par [[dark]] class JS se lagana/hatana.`}],
  recap:`@apply aakhri hathiyar; utility/components custom; plugins se typography/forms; dark: variant system ya class se.`,
  can:[`Tailwind me reusable button class aur dark mode laga sakte ho`] },

{ i:11, slug:'print-styles', icon:'printer', title:'Print styles — @media print, page-break, visibility',
  hook:`Kisi ko **chitthi** bhejni ho to screen ki chamak-damak nahi bhejte — saaf kagaz par kaala text. Web page ko print karo to menu, ads, buttons sab chhap jaate hain aur **kagaz kharab** hota hai. **Print styles** me tum bolte ho: \"print me ye sab hata do, text kaala rakho, page ke beech me card mat todo.\"`,
  points:[
    `**[[@media print { ... }]]** — andar ki CSS sirf print/PDF-save ke waqt lagti hai. Test: Ctrl+P ya DevTools me Rendering → \"Emulate CSS media type: print\".`,
    `**Hatao jo kaam ka nahi:** [[nav, footer, .no-print, button { display: none; }]]. [[display:none]] jagah bhi hata deta hai; [[visibility:hidden]] cheez chhupata hai par **jagah khaali chhodta hai** (page me gap).`,
    `**Page todne ke niyam:** [[break-inside: avoid]] (card/figure beech me na tute), [[break-before: page]] (naye page se shuru), [[break-after: avoid]] (heading ke baad turant page na tute). Purane naam [[page-break-before/after/inside]] bhi chalte hain.`,
    `**Text saaf:** [[body { font: 12pt/1.4 serif; color: #000; background: #fff; }]] — print me [[pt]] aur [[cm]] jaise units theek hain.`,
    `**Link ka address chhapo:** [[a[href]::after { content: \" (\" attr(href) \")\"; }]] — kagaz par link click nahi hota, isliye dikhao.`,
    `**[[@page]]** — page ka size/margin: [[@page { size: A4; margin: 2cm; }]]. Background rang browser print me by default nahi chhapta — zaroorat ho to [[print-color-adjust: exact]] (kuch browsers me [[-webkit-print-color-adjust]]).`,
    `Resume, invoice, certificate, ebook jaise pages ke liye print styles zaroor likho — log \"Save as PDF\" bahut karte hain.`],
  code:{demo:false, src:`@media print {
  nav, footer, .no-print, button { display: none; }
  body { font: 12pt/1.4 Georgia, serif; color: #000; background: #fff; }
  a[href]::after { content: " (" attr(href) ")"; font-size: 10pt; }
  h2, h3 { break-after: avoid; }
  figure, .card { break-inside: avoid; }
  .chapter { break-before: page; }
}
@page { size: A4; margin: 2cm; }`, note:`Browser me Ctrl+P dabao ya DevTools me print emulate karo — screen wali design gayab aur saaf kagaz jaisa dikhega.`},
  mistakes:[`Print ke liye [[visibility:hidden]] lagana aur page me khaali jagah bachna. Hatana ho to [[display:none]].`, `Print me background aur text dono halka rakhna — kagaz par padhna mushkil. Text kaala, background safed.`],
  quiz:[{q:`Card print me do page me beech se na tute — kaun si property?`, a:`[[break-inside: avoid]] (purana naam [[page-break-inside: avoid]]).`}],
  recap:`[[@media print]] me nav/buttons hatao, text saaf karo, [[break-*]] se page todna control karo, [[@page]] se margin.`,
  can:[`Resume/invoice page ko print ke liye saaf bana sakte ho`] },

{ i:12, slug:'project-responsive-landing-page-hero-features-testimonia', icon:'wrench', title:'Project: Responsive landing page — hero, features, testimonials, footer with dark mode',
  hook:`Ye **Stage 1.2 ka final project** hai. Ek asli **landing page**: upar bada **hero** (naam + button), uske neeche **features** ke cards, phir **testimonials**, aur aakhir me **footer** — aur sab **dark mode** ke saath. Isme tum flexbox, grid, clamp, media/container queries, variables aur nesting — sab ek saath use karoge. Ye tumhara portfolio piece ban sakta hai.`,
  points:[
    `**Step 1 — HTML (bina CSS):** [[header]] (logo + nav), [[main]] me [[section.hero]], [[section.features]] (3-6 [[article]]), [[section.testimonials]] ([[blockquote]]), [[footer]]. Semantic tags aur sahi heading kram (Stage 1.1).`,
    `**Step 2 — Tokens + base:** [[:root]] me rang variables ([[--bg, --fg, --card, --accent]]), spacing scale, [[box-sizing:border-box]], [[body{font:...; line-height:1.6}]]. Mobile-first: abhi sirf ek column.`,
    `**Step 3 — Dark mode:** pehle [[@media (prefers-color-scheme: dark)]] me variables badlo. Phir toggle chahiye to [[data-theme=\"dark\"]] attribute par wahi variables override karo (JS se attribute set; user ki choice [[localStorage]] me — JS Stage 1.3 me).`,
    `**Step 4 — Hero:** [[h1]] me [[clamp(1.8rem, 1rem + 4vw, 3.5rem)]], [[max-width:60ch]] wala paragraph, call-to-action button (focus-visible ring ke saath), [[min-height:70dvh]] aur flex/grid se beech me.`,
    `**Step 5 — Features grid:** [[display:grid; grid-template-columns:repeat(auto-fit, minmax(min(240px,100%),1fr)); gap]] — bina media query ke responsive. Card ko [[container-type:inline-size]] banao taaki andar ka layout apni jagah se badle.`,
    `**Step 6 — Testimonials:** mobile par ek ke neeche ek, [[@media (min-width:48em)]] me flex ya grid se side-by-side; [[blockquote]] ke liye [[::before]] se bada quote mark.`,
    `**Step 7 — Footer:** links ke columns grid se; mobile par ek column. Nesting se organised CSS likho ([[.card { h3{} &:hover{} }]]).`,
    `**Step 8 — Polish + test:** [[prefers-reduced-motion]] me transitions band; contrast 4.5:1 (light aur dark dono me); Tab se poora page chalao; 360px par side-scroll nahi; [[@media print]] me nav/footer hatao (optional).`,
    `**Final check:** (1) Mobile first likha hai? (2) Koi horizontal scroll to nahi? (3) Dark mode me text padhne layak? (4) Images ke [[alt]], [[object-fit]]? (5) Buttons keyboard se? (6) Lighthouse accessibility 90+?`],
  code:{demo:true, src:`<style>
  *,*::before,*::after{box-sizing:border-box}
  :root{--bg:#fff;--fg:#0c1220;--card:#f3f5f9;--accent:#0a7a5a}
  :root:has(#dm:checked){--bg:#0c1220;--fg:#e8edf5;--card:#161e30;--accent:#3de8b0}
  .page{margin:-20px;font:16px/1.6 system-ui,sans-serif;background:var(--bg);color:var(--fg)}
  header,footer{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 14px}
  .hero{padding:28px 14px;text-align:center}
  .hero h1{font-size:clamp(1.6rem,1rem + 4vw,3rem);line-height:1.15;margin:0 0 8px}
  .btn{display:inline-block;padding:8px 18px;border-radius:99px;background:var(--accent);color:var(--bg);text-decoration:none}
  .features{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:10px;padding:0 14px 14px}
  .features article{background:var(--card);padding:12px;border-radius:12px}
  blockquote{margin:0 14px 14px;padding:12px;border-left:4px solid var(--accent);background:var(--card)}
  #dm{position:absolute;opacity:0}label{cursor:pointer;border:1px solid;padding:2px 10px;border-radius:99px}
  #dm:focus-visible+label{outline:3px solid #f4a942}
</style>
<input type="checkbox" id="dm"><div class="page"><header><b>Coodley</b><label for="dm">Dark mode</label></header>
<main><section class="hero"><h1>Seekho. Banao. Badho.</h1><p>Hinglish me full-stack.</p><a class="btn" href="#">Shuru karo</a></section>
<section class="features"><article><b>HTML</b><p>Dhancha</p></article><article><b>CSS</b><p>Design</p></article><article><b>JS</b><p>Jaan</p></article></section>
<blockquote>"Pehli baar CSS samajh aayi." — Aman</blockquote></main><footer><span>2026 Coodley</span><a href="#">Contact</a></footer></div>`, note:`\"Dark mode\" label dabao — sirf CSS (:has + checkbox) se theme badal jata hai. Window chhoti-badi karke grid ka behaviour dekho. Asli project me JS se toggle aur localStorage aayega.`},
  mistakes:[`Pehle desktop design bana ke phir mobile par tode-phode. Pehle mobile, phir [[min-width]] se badi screen.`, `Dark mode me sirf background badalna aur text/border/shadow ke rang bhool jana — sab rang variables me rakho aur ek hi jagah se badlo.`],
  quiz:[{q:`Landing page me responsive features grid ek line me kaise banate hain, media query ke bina?`, a:`[[grid-template-columns: repeat(auto-fit, minmax(min(240px,100%), 1fr))]] aur [[gap]].`}],
  recap:`Project = semantic HTML + variables + mobile-first grid/flex + clamp + dark mode + accessibility check. Ye Stage 1.2 ka poora nichod hai.`,
  can:[`Shuru se akhir tak ek responsive, dark-mode wala landing page bana sakte ho`, `Apna pehla portfolio ke layak page bana sakte ho`] },
];

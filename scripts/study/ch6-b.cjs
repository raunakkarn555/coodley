// Stage 1.2 · Chapter c1-2-5 · topics 0-5
module.exports = [
{ i:0, slug:'margin-collapsing-and-bfc', icon:'box', title:'Margin collapsing aur BFC',
  hook:`Do padosi socho — ek ko apne ghar ke bahar 2 feet khali jagah chahiye, doosre ko 3 feet. Beech me 5 feet nahi chhodte, **3 feet** me dono ka kaam ho jaata hai. CSS me upar-neeche ke margin bhi aise hi mil jaate hain — ise **margin collapsing** kehte hain.`,
  points:[
    `Do block elements ke **upar-neeche** ke margin judte nahi — **bada wala** jeet jaata hai. Left-right margin kabhi collapse nahi hote.`,
    `Pehle bachche ka [[margin-top]] parent ke bahar "nikal" sakta hai, agar beech me padding, border ya content na ho.`,
    `**BFC (Block Formatting Context)** = page ke andar ek band kamra. Andar ke margin aur floats bahar nahi jaate.`,
    `BFC banane ka sabse saaf tareeka: [[display:flow-root]]. [[overflow:hidden]] / [[auto]], flex item, grid item aur absolute element bhi BFC banate hain.`,
    `Flex aur Grid container ke bachchon ke margin collapse **nahi** hote. Wahan [[gap]] use karo.`],
  code:{demo:true, src:`<style>p{margin:18px 0;background:#dbeafe;line-height:20px}.ghar{background:#fde68a;margin-top:4px}.ghar p{margin:12px 0}.band{display:flow-root}</style>
<p>Beech ki doori 18px hai,</p>
<p>36px nahi.</p>
<div class="ghar"><p>Margin bahar nikal gaya</p></div>
<div class="ghar band"><p>flow-root: andar raha</p></div>`},
  mistakes:[`Do margin jodkar doori ka hisaab lagana.`, `Parent me gap dikhe to andaze se values badalte rehna — pehle check karo ki child ka margin bahar aa raha hai.`, `Sirf BFC ke liye [[overflow:hidden]] lagana aur phir dropdown/shadow kat jaana. [[flow-root]] behtar hai.`],
  quiz:[{q:`Upar wale ka [[margin-bottom:20px]] aur neeche wale ka [[margin-top:30px]] — beech me kitni doori?`, a:`30px (bada wala).`}, {q:`Bina side effect BFC kaise banaoge?`, a:`[[display:flow-root]].`}],
  recap:`Upar-neeche ke margin mil jaate hain; BFC ek band kamra hai.`,
  can:[`Ajeeb gap ki wajah pakad kar theek kar sakte ho`] },

{ i:1, slug:'css-centering-techniques', icon:'align', title:'Centering — element ko beech me laane ke saare tareeke',
  hook:`Deewar par photo beech me taangni ho to pehle poochte ho: **kya** taang rahe ho aur **kis taraf** beech chahiye? CSS me centering bhi aisi hi hai — sahi tareeka chunne ke liye pehle ye do sawal poocho.`,
  points:[
    `**Text / inline** ko aadi (horizontal) disha me: parent par [[text-align:center]].`,
    `**Block** jiski width tay hai: [[margin-inline:auto]] (ya [[margin:0 auto]]).`,
    `**Flexbox:** [[display:flex; justify-content:center; align-items:center]] — dono disha.`,
    `**Grid:** [[display:grid; place-items:center]] — sabse chhota code.`,
    `**Overlay / popup:** [[position:absolute; inset:0; margin:auto]] aur element ki width/height tay karo. Purana tareeka: [[top:50%; left:50%; translate:-50% -50%]].`,
    `Upar-neeche center tabhi dikhega jab parent ki **height** content se zyada ho.`],
  code:{demo:true, src:`<style>.b{height:46px;background:#dbeafe;margin-bottom:8px}.f{display:flex;justify-content:center;align-items:center}.g{display:grid;place-items:center}.r{position:relative}.r span{position:absolute;inset:0;margin:auto;width:90px;height:24px;background:#fde68a;text-align:center}</style>
<div class="b f">Flex center</div>
<div class="b g">Grid center</div>
<div class="b r"><span>Absolute</span></div>`},
  mistakes:[`Parent ki height diye bina vertical center ki ummeed.`, `Inline element par [[margin:auto]] lagana.`, `Lambe content ko absolute se center karna — chhoti screen par kat jaata hai.`],
  quiz:[{q:`Div ko dono disha me center karne ka sabse chhota tareeka?`, a:`Parent par [[display:grid; place-items:center]].`}, {q:`[[margin:0 auto]] kab kaam karta hai?`, a:`Block element par jiski width parent se kam ho.`}],
  recap:`Text = text-align, block = auto margin, dono disha = flex ya grid.`,
  can:[`Interview me centering ke 4 tareeke bata sakte ho`] },

{ i:2, slug:'sizing-aspect-ratio-min-max', icon:'ruler', title:'Sizing — aspect-ratio, min/max-width, fit-content',
  hook:`Elastic waist wali pant socho: ek had tak sikudti hai, ek had tak khulti hai. Achha layout bhi aisa hi hota hai — pakki [[width:600px]] nahi, **hadein** (min aur max) do.`,
  points:[
    `[[width:100%; max-width:600px]] — chhoti screen par poora, badi par 600px se zyada nahi.`,
    `[[min-width]] / [[min-height]] neeche ki had hai. Content badh sakta ho to [[height]] ki jagah [[min-height]] do.`,
    `Takraav ho to: [[min-width]] jeetta hai [[max-width]] se, aur [[max-width]] jeetta hai [[width]] se.`,
    `[[aspect-ratio:16/9]] — ek side do, doosri apne aap. Image/video load hone par page nahi koodta.`,
    `[[min-content]] = sabse lambe shabd jitna, [[max-content]] = bina toote jitna, [[fit-content]] = content jitna par parent se bahar nahi.`,
    `Flex item ka default [[min-width:auto]] hota hai. Lamba text layout tod raha ho to [[min-width:0]] do.`],
  code:{demo:true, src:`<style>div{background:#dbeafe;margin-bottom:8px;padding:4px 8px}.a{width:100%;max-width:220px}.b{width:fit-content}.c{aspect-ratio:16/9;width:150px;background:#bbf7d0}</style>
<div class="a">max-width: 220px</div>
<div class="b">fit-content</div>
<div class="c">16 / 9</div>`},
  mistakes:[`Fixed [[height]] dena, phir text bahar girna.`, `[[width:100vw]] lagana — scrollbar ke saath horizontal scroll aa jaata hai.`, `[[aspect-ratio]] ke saath width aur height dono fix kar dena (tab ratio ignore hota hai).`],
  quiz:[{q:`Card mobile par poora aur desktop par 400px se zyada na ho — kaise?`, a:`[[width:100%; max-width:400px]].`}, {q:`Video box hamesha 16:9 rahe?`, a:`[[aspect-ratio:16/9]].`}],
  recap:`Pakki size nahi, hadein do. Shape ke liye aspect-ratio.`,
  can:[`Bina media query ke lachile box bana sakte ho`] },

{ i:3, slug:'web-fonts-font-face-font-display', icon:'type', title:'Web fonts — @font-face aur font-display',
  hook:`Shaadi me khaas mehmaan (tumhara font) late ho to do raaste: sab ruk kar intezaar karein (**khaali text**), ya kisi aur se kaam shuru karein aur mehmaan aate hi badal dein (**swap**). [[font-display]] yahi faisla hai.`,
  points:[
    `[[@font-face]] se apni font file ko naam dete ho: [[font-family]], [[src]], [[font-weight]].`,
    `Format **WOFF2** rakho — sabse chhota aur har modern browser me chalta hai.`,
    `[[font-display:swap]] — turant fallback font, asli aate hi badlo. [[optional]] — der hui to fallback hi rahne do (layout nahi hilta). [[block]] — thodi der text adrishya.`,
    `**Variable font** = ek file me saare weights: [[font-weight:100 900]].`,
    `Font stack me fallback zaroor do: [[font-family:Inter, system-ui, sans-serif]].`,
    `Sirf zaroori font [[preload]] karo, aur [[unicode-range]] se zaroori akshar hi mangwao.`],
  code:{demo:false, src:`@font-face {
  font-family: "Inter";
  src: url("/fonts/inter.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

body {
  font-family: "Inter", system-ui, sans-serif;
}`, note:`(Yahan font file nahi hai isliye preview nahi. Apni .woff2 file rakhkar chalao.)`},
  mistakes:[`5-6 weights ki alag files load karna jabki 2 hi use ho rahe hain.`, `Fallback font na dena.`, `Bina license check kiye font file host karna.`],
  quiz:[{q:`Font load hone tak text dikhta rahe — kaunsi value?`, a:`[[font-display:swap]].`}, {q:`Web ke liye kaunsa font format?`, a:`WOFF2.`}],
  recap:`@font-face = font ko naam do. swap = text kabhi gayab na ho.`,
  can:[`Apna font sahi aur tez tareeke se laga sakte ho`] },

{ i:4, slug:'rendering-performance-reflow-repaint', icon:'zap', title:'Rendering performance — reflow, repaint aur composite',
  hook:`Kamre ka furniture hilana (**reflow** — sab kuch dobara naapna), deewar rangna (**repaint**), aur photo ke upar parda khiskana (**composite**). Teeno me mehnat alag hai — animation me sabse sasta raasta chuno.`,
  points:[
    `Browser ka raasta: **Style → Layout → Paint → Composite**.`,
    `**Reflow (layout):** [[width]], [[height]], [[top]], [[margin]], [[font-size]] badalne par aas-paas ka layout dobara ginta hai.`,
    `**Repaint:** [[color]], [[background]], [[box-shadow]] — layout wahi, rang dobara.`,
    `[[transform]] aur [[opacity]] ki animation aam taur par sirf composite hoti hai — sabse smooth.`,
    `[[content-visibility:auto]] screen se bahar wale section ka kaam taal deta hai. Saath me [[contain-intrinsic-size]] do taaki scrollbar na koode.`,
    `[[will-change]] sirf tab, jab naap kar dikkat dikhe.`],
  code:{demo:true, src:`<style>div{width:60px;height:36px;border-radius:8px;background:#2563eb;margin-bottom:12px}
@keyframes a{to{transform:translateX(180px)}}@keyframes b{to{margin-left:180px}}
.good{animation:a 2s infinite alternate}.bad{background:#dc2626;animation:b 2s infinite alternate}
@media (prefers-reduced-motion:reduce){div{animation:none!important}}</style>
<div class="good"></div>
<div class="bad"></div>`, note:`Dono same dikhte hain, par laal wala har frame me layout karwata hai. DevTools → Performance me naap kar dekho.`},
  mistakes:[`[[left]] / [[top]] / [[width]] ko animate karna.`, `Har element par [[will-change]] lagana — memory khaata hai.`, `Loop me [[offsetHeight]] padhna aur style likhna baari-baari (layout thrashing).`],
  quiz:[{q:`Smooth slide animation ke liye kaunsi property?`, a:`[[transform:translateX()]].`}, {q:`[[color]] badalne par reflow hota hai?`, a:`Nahi, sirf repaint.`}],
  recap:`transform aur opacity animate karo; layout wali properties se bacho.`,
  can:[`Janky animation ki wajah dhoondh sakte ho`] },

{ i:5, slug:'styling-forms-accent-color-user-invalid', icon:'toggle', title:'Forms styling — appearance, accent-color, :user-invalid',
  hook:`School uniform socho: browser ke form controls apni "uniform" pehen kar aate hain. Tum chaho to sirf **rang** badlo ([[accent-color]]), ya uniform utaar kar apne kapde pehnao ([[appearance:none]]).`,
  points:[
    `[[accent-color]] — checkbox, radio, range, progress ka rang ek line me.`,
    `[[appearance:none]] — default look hatao, phir khud design karo (checked aur focus state bhi).`,
    `[[font:inherit]] — inputs aur buttons apne aap body ka font nahi lete.`,
    `[[:user-invalid]] tab lagta hai jab user field se chhed-chhad kar chuka ho. [[:invalid]] page khulte hi laal kar deta hai.`,
    `[[:focus-visible]] se keyboard wale focus ko saaf dikhao.`,
    `Phone par input ka [[font-size]] 16px ya zyada rakho, warna iOS Safari zoom kar deta hai.`],
  code:{demo:true, src:`<style>body{accent-color:#16a34a}input{font:inherit}input[type=email]{padding:6px 8px;border:2px solid #94a3b8;border-radius:8px;width:100%;box-sizing:border-box}input:user-invalid{border-color:#dc2626}input:focus-visible{outline:3px solid #2563eb;outline-offset:2px}</style>
<label><input type="checkbox" checked> Updates bhejo</label><br>
<input type="range" aria-label="Level"><br>
<label>Email<input type="email" placeholder="galat likh kar Tab dabao"></label>`},
  mistakes:[`[[outline:none]] lagakar koi doosra focus style na dena.`, `[[appearance:none]] ke baad checked state banana bhool jaana.`, `Error sirf laal rang se batana — text message bhi do.`],
  quiz:[{q:`[[:invalid]] aur [[:user-invalid]] me fark?`, a:`[[:user-invalid]] user ke interaction ke baad lagta hai, [[:invalid]] turant.`}, {q:`Checkbox ka rang ek line me?`, a:`[[accent-color]].`}],
  recap:`Rang = accent-color, poora design = appearance:none, error = :user-invalid.`,
  can:[`Sundar aur accessible form style kar sakte ho`] },
];
// Code box me CSS ko padhne layak banao: har rule nayi line par (preview wahi rehta hai).
module.exports.forEach(({ code }) => {
  if (code.demo && !code.shown) code.shown = code.src.replace(/<style>([\s\S]*?)<\/style>/, (_, css) => `<style>\n${css.replace(/\}(?!\})/g, '}\n').replace(/\n+/g, '\n').trim()}\n</style>`);
});

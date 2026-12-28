// Stage 1.2 · Chapter c1-2-5 · topics 6-10 (modern CSS)
module.exports = [
{ i:6, slug:'scroll-snap', icon:'scroll', title:'Scroll snap — swipe wala carousel bina JavaScript',
  hook:`Instagram par photo swipe karte ho to wo beech me nahi atakti — **khat se** agli photo par ruk jaati hai. CSS me ye [[scroll-snap]] se hota hai.`,
  points:[
    `Container par [[scroll-snap-type:x mandatory]] (ya [[y]]).`,
    `Har item par [[scroll-snap-align:start]] ya [[center]] — kahan rukna hai.`,
    `[[mandatory]] hamesha snap karta hai; [[proximity]] sirf paas hone par.`,
    `[[scroll-padding]] — sticky header ho to snap uske neeche ruke.`,
    `[[overscroll-behavior:contain]] — carousel khatam hone par peeche ka page na khiske.`],
  code:{demo:true, src:`<style>.s{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory}.s div{flex:0 0 75%;height:130px;scroll-snap-align:start;background:#dbeafe;border-radius:12px;display:grid;place-items:center;font-size:24px}</style>
<div class="s" tabindex="0" aria-label="Cards"><div>1</div><div>2</div><div>3</div><div>4</div></div>
<p>Side me swipe / scroll karo.</p>`},
  mistakes:[`Lambe content wale sections par [[mandatory]] lagana — user beech ka hissa padh nahi paata.`, `Container par [[overflow]] dena bhool jaana.`, `Keyboard user ke liye scroll box ko focusable na banana.`],
  quiz:[{q:`[[scroll-snap-type]] kis par lagta hai?`, a:`Scroll hone wale container par.`}, {q:`[[mandatory]] vs [[proximity]]?`, a:`mandatory hamesha kisi point par rokta hai, proximity sirf paas hone par.`}],
  recap:`Container par type, item par align.`,
  can:[`Sirf CSS se swipe carousel bana sakte ho`] },

{ i:7, slug:'css-logical-properties', icon:'move', title:'Logical properties — margin-inline, padding-block',
  hook:`"Darwaze ke **left** me" kehna tab galat ho jaata hai jab tum ulti taraf se aao. "Darwaze ke **shuru** me" hamesha sahi rehta hai. Urdu ya Arabic right-se-left likhi jaati hain — wahan left/right ki jagah **start/end** kaam aata hai.`,
  points:[
    `**inline** = likhne ki disha (Hindi/English me aadi), **block** = lines ki disha (khadi).`,
    `[[margin-inline]] = left + right. [[padding-block]] = upar + neeche.`,
    `[[margin-inline-start]] LTR me left banta hai, RTL me right.`,
    `[[width]] → [[inline-size]], [[height]] → [[block-size]], [[top/right/bottom/left]] → [[inset]].`,
    `[[text-align:start]] / [[end]] bhi isi soch se hain.`],
  code:{demo:true, src:`<style>.c{margin-block-end:10px;padding-block:6px;padding-inline:12px;border-inline-start:6px solid #2563eb;background:#dbeafe;text-align:start}</style>
<div class="c" dir="ltr">LTR: patti shuru (left) me</div>
<div class="c" dir="rtl" lang="ur">یہ دائیں سے شروع ہوتا ہے</div>`},
  mistakes:[`[[margin-left]] aur [[margin-inline-start]] dono ek saath likhna.`, `Sirf CSS badal kar RTL maan lena — HTML me [[dir="rtl"]] bhi chahiye.`, `[[margin:0 auto]] likhna jahan sirf [[margin-inline:auto]] chahiye tha (upar-neeche ka margin ud jaata hai).`],
  quiz:[{q:`[[padding-inline]] kaunsi sides hain (English page par)?`, a:`Left aur right.`}, {q:`RTL me [[margin-inline-start]] kis taraf?`, a:`Right.`}],
  recap:`left/right nahi, start/end socho.`,
  can:[`Ek hi CSS se LTR aur RTL layout sambhal sakte ho`] },

{ i:8, slug:'supports-progressive-enhancement', icon:'shield', title:'@supports aur progressive enhancement',
  hook:`Ghar pehle aisa banao ki bina AC ke bhi rehne layak ho, phir AC lagao. Website pehle **har browser me chale**, phir naye browser me extra sundarta mile — yahi **progressive enhancement** hai.`,
  points:[
    `Browser jo property/value nahi samajhta, use chupchaap **chhod** deta hai. Isliye pehle purani value, phir nayi likho.`,
    `[[@supports (display:grid) { ... }]] — support ho tabhi andar ka CSS lage.`,
    `[[not]], [[and]], [[or]] se shartein jodo.`,
    `[[@supports selector(:has(a))]] — selector ka support check.`,
    `**Graceful degradation** ulta hai: pehle sab kuch, phir purane browser ke liye jugaad.`,
    `Kya kahan chalta hai: [[caniuse.com]] aur MDN ka **Baseline** label dekho.`],
  code:{demo:true, src:`<style>.c{background:#fde68a;padding:10px;border-radius:10px}.c::after{content:" — :has() support nahi"}
@supports selector(:has(a)){.c{background:#bbf7d0}.c::after{content:" — :has() chal raha hai"}}</style>
<div class="c">Result</div>`},
  mistakes:[`Fallback [[@supports]] block ke **baad** likhna — wo naye style ko dhak deta hai.`, `Har chhoti cheez ko [[@supports]] me lapetna.`, `Purane phone par test kiye bina maan lena ki chal jayega.`],
  quiz:[{q:`Browser unknown property ka kya karta hai?`, a:`Ignore karta hai, baaki CSS chalta rehta hai.`}, {q:`[[:has()]] ka support kaise check?`, a:`[[@supports selector(:has(a))]].`}],
  recap:`Pehle sabke liye chalne wala, phir upar se sajawat.`,
  can:[`Naye CSS features safely use kar sakte ho`] },

{ i:9, slug:'anchor-positioning-popover', icon:'pointer', title:'Anchor positioning aur popover styling',
  hook:`Naam ka **tag** jis kurta par laga ho, kurta jahan jaye tag saath jaata hai. Anchor positioning me tooltip ya menu apne button se "pin" ho jaata hai — pehle iske liye JavaScript library lagti thi.`,
  points:[
    `HTML ka [[popover]] attribute + [[popovertarget]] wala button = bina JavaScript khulne-band hone wala box, top layer me.`,
    `Button par [[anchor-name:--menu]], box par [[position-anchor:--menu]].`,
    `[[position-area:bottom span-right]] — anchor ke kis taraf rahe.`,
    `[[position-try-fallbacks:flip-block]] — neeche jagah na ho to upar palat jao.`,
    `[[:popover-open]] se khuli state style karo; [[::backdrop]] se peeche ka parda.`,
    `2026 me sab major browsers me aa chuka hai, par purane devices ke liye fallback position rakho ([[@supports]]).`],
  code:{demo:true, src:`<style>button{anchor-name:--b;font:inherit;padding:6px 14px}#m{margin:0;padding:8px 14px;border:2px solid #2563eb;border-radius:10px}
@supports (position-area:bottom){#m{position-anchor:--b;inset:auto;position-area:bottom span-right;position-try-fallbacks:flip-block}}</style>
<button popovertarget="m">Menu kholo</button>
<div id="m" popover>Profile<br>Settings<br>Logout</div>`},
  mistakes:[`Kai buttons ko same [[anchor-name]] dena.`, `Popover ki default [[margin:auto]] aur [[inset:0]] ko reset na karna.`, `Popover ko modal samajhna — peeche ka page band karna ho to [[dialog]] + [[showModal()]].`],
  quiz:[{q:`Popover kholne ke liye JavaScript zaroori hai?`, a:`Nahi, [[popovertarget]] kaafi hai.`}, {q:`Screen ke kinare par box bahar na jaye, iske liye?`, a:`[[position-try-fallbacks]].`}],
  recap:`popover = khulna-band hona, anchor = sahi jagah chipakna.`,
  can:[`Bina library ke dropdown menu bana sakte ho`] },

{ i:10, slug:'view-transitions-scroll-driven-animations', icon:'film', title:'View transitions aur scroll-driven animations',
  hook:`Film me ek scene se doosre me **dheere se** jaana (view transition), aur flipbook jiske panne tumhare **ungli ki raftaar** se palatte hain (scroll-driven animation). Dono ab CSS se ho sakte hain.`,
  points:[
    `**Same page:** [[document.startViewTransition(() => updateDOM())]] — purane aur naye view ke beech fade.`,
    `**Alag pages (same site):** dono pages ke CSS me [[@view-transition { navigation: auto; }]].`,
    `[[view-transition-name]] do to wahi element ek jagah se doosri jagah udta dikhta hai. Ek page par naam unique ho.`,
    `**Scroll-driven:** [[animation-timeline:scroll()]] — animation time se nahi, scroll se chalti hai. [[view()]] — element screen me aate waqt.`,
    `[[animation]] shorthand ke **baad** [[animation-timeline]] likho, warna reset ho jaata hai.`,
    `Ye 2026 me sab major browsers me aaye hain. Inhe sajawat maano, aur [[prefers-reduced-motion]] ka dhyan rakho.`],
  code:{demo:true, src:`<style>.bar{position:sticky;top:0;height:8px;background:#2563eb;transform-origin:left}
@supports (animation-timeline:scroll()){.bar{animation:g linear;animation-timeline:scroll()}}
@keyframes g{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){.bar{animation:none}}</style>
<div class="bar"></div>
<p>Neeche scroll karo, upar ki patti bharegi.</p>
<p style="height:500px">...</p>
<p>Khatam!</p>`, shown:`/* Reading progress bar */
.bar {
  transform-origin: left;
  animation: grow linear;
  animation-timeline: scroll();
}
@keyframes grow {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}

/* Page badalte waqt fade (dono pages me) */
@view-transition {
  navigation: auto;
}`},
  mistakes:[`Do elements ko same [[view-transition-name]] dena — transition ruk jaata hai.`, `Zaroori content ko animation ke bharose chhupa dena.`, `Zyada motion dena aur reduced-motion ignore karna.`],
  quiz:[{q:`Scroll ke saath animation chalane wali property?`, a:`[[animation-timeline]].`}, {q:`Multi-page site par page transition kaise on karein?`, a:`[[@view-transition { navigation: auto; }]] dono pages me.`}],
  recap:`View transition = page/state badalna smooth. Scroll timeline = scroll hi ghadi.`,
  can:[`Bina animation library ke page effects bana sakte ho`] },
];
// Code box me CSS ko padhne layak banao: har rule nayi line par (preview wahi rehta hai).
module.exports.forEach(({ code }) => {
  if (code.demo && !code.shown) code.shown = code.src.replace(/<style>([\s\S]*?)<\/style>/, (_, css) => `<style>\n${css.replace(/\}(?!\})/g, '}\n').replace(/\n+/g, '\n').trim()}\n</style>`);
});

// Stage 1.4 · Chapter c1-4-1 (DOM Manipulation) · topics 10-14
module.exports = [
{ i:10, slug:'events-addeventlistener', icon:'pointer', title:'Events — addEventListener(type, handler, options), removeEventListener',
  hook:`Ghar ki **doorbell** socho. Jab tak koi ghanti nahi bajata, tum apna kaam karte rehte ho. Ghanti bajte hi tum uthkar darwaza kholte ho. Tumne ghanti ko "**sunne ka kaam**" diya hua hai: "**jab ghanti bajegi, tab darwaza kholna**." Browser me bhi aisa hi hota hai. User ka har kaam — **click, type, scroll, form bhejna** — ek **event (ghatna)** hai. Tum JS ko batate ho: "**is button par click hone par ye function chalana**." Is function ko **handler / listener** kehte hain, aur ye batane ka tareeka hai **addEventListener**. Aur jaise tum kisi din ghanti ka tar kaat kar uska kaam band kar sakte ho, waise hi **removeEventListener** se listener hata sakte ho — par uske liye ek zaroori shart hai jise bahut log bhool jaate hain.`,
  points:[
    `**Event kya hai:** browser ko jab kuch bhi hota hai (user ne click kiya, key dabayi, page load hua, form submit hua, mouse hilaya), wo us element par ek **event "phenk" deta hai**. Agar kisi ne sun rakha hai to uska function chalta hai, warna kuch nahi hota. Isiliye JS **event-driven** hai: pehle sunne wala lagao, phir user ka intezaar.`,
    `**Syntax:** [[element.addEventListener(type, handler, options)]]. **type** = event ka naam string me, **bina "on" ke** ([[ "click" ]], [[ "input" ]]). **handler** = wo function jo chalna chahiye (**bina bracket ke pass karo** — [[btn.addEventListener("click", sayHi)]], [[sayHi()]] nahi!). **options** = optional extra settings (neeche). Handler ko **event object** milta hai (agla topic).`,
    `**Zyada use hone wale events:** **mouse/pointer:** [[click]], [[dblclick]], [[mousedown]], [[mouseup]], [[mouseenter]], [[mouseleave]], [[pointerdown]]. **keyboard:** [[keydown]], [[keyup]]. **form:** [[input]] (har akshar par), [[change]] (value final hone par), [[submit]], [[focus]], [[blur]]. **page:** [[DOMContentLoaded]], [[load]], [[scroll]], [[resize]]. Naye code me mouse+touch dono ke liye [[pointer]] events accha raasta hain.`,
    `**Ek element par kai listeners:** [[addEventListener]] se ek hi event par **jitne chaho** listeners lag sakte hain, aur **jis order me lagaye usi order me** chalte hain. Alag-alag log (alag code ke hisse) ek dusre ko tode bina sun sakte hain.`,
    `**Purane tareeke aur unki kamiyan:** (1) [[btn.onclick = fn]] — **sirf ek handler** (doosra pehle ko mita deta hai). (2) HTML me [[<button onclick="doIt()">]] — **mat karo**: HTML aur JS mix hota hai, aur Coodley jaisi site ki **CSP (security policy)** inline handlers ko roakti hai. Hamesha [[addEventListener]] use karo.`,
    `**Handler me [[this]] aur arrow:** normal function me [[this]] wahi element hota hai jis par listener laga hai ([[currentTarget]]). **Arrow function me [[this]] nahi milta** (bahar wale ka [[this]] aata hai). Isliye element chahiye ho to [[e.currentTarget]] use karo — dono me kaam karta hai.`,
    `**Options (teesra argument):** ek object de sakte ho: **[[once: true]]** — sirf ek baar chalega phir apne aap hat jayega. **[[capture: true]]** — "neeche utarte waqt" suno (agla-agla topic me). **[[passive: true]]** — wada karte ho ki handler [[preventDefault()]] nahi karega; isse browser scroll ko turant chalne deta hai (touch/wheel events par smooth scrolling ke liye). **[[signal]]** — ek **AbortController ka signal**; baad me [[controller.abort()]] karte hi **us signal wale saare listeners ek saath hat jate hain**. (Purane code me teesra argument sirf [[true/false]] hota tha — wo [[capture]] ka matlab hai.)`,
    `**[[removeEventListener]] — sabse bada gotcha:** [[el.removeEventListener("click", handler)]] tabhi kaam karta hai jab **bilkul wahi function (same reference)** aur **wahi capture flag** do. **Anonymous function se ye nahi chalta:** [[addEventListener("click", () => {...})]] ke baad [[removeEventListener("click", () => {...})]] kuch nahi hatata, kyunki dono **alag function** hain. Isliye jis handler ko baad me hatana ho use **naam wale function / variable me** rakho, ya [[once]] / [[signal]] use karo.`,
    `**Duplicate se bacho:** same element, same type, same function, same capture se do baar [[addEventListener]] karo to doosri baar **ignore** ho jati hai. Par **alag arrow function** har baar naya function hota hai, to wo **alag listener ban jata hai** — function ke andar (jaise render ke har baar) listener lagane se **ek click par kai baar** code chalne ka bug aata hai. Listener **ek hi baar** lagao, bahar.`,
    `**Accessibility aur sahi element:** click ke liye **[[<button>]]** lo, [[<div>]] nahi. Button par Enter/Space se bhi [[click]] event aa jata hai (keyboard user ke liye apne aap). [[<div>]] par [[click]] lagaoge to keyboard wale user ke liye tab/Enter nahi chalega jab tak tum [[tabindex]], [[role]] aur [[keydown]] khud na jodo. Listener **page ke baaki hone par (DOM ready)** lagao, aur hatne wale elements ke listeners **memory leak** na karein, iska dhyan rakho.`],
  code:{demo:false, src:`// HTML: <button id="btn">Click</button>  <input id="name">

const btn = document.getElementById("btn");

function sayHi(e) {
  console.log("Hi!", e.type, "-", e.currentTarget.id);   // "Hi! click - btn"
}

btn.addEventListener("click", sayHi);                    // bracket nahi: function pass karo
btn.addEventListener("click", () => console.log("2nd listener")); // dono chalenge, order me

btn.removeEventListener("click", sayHi);                 // same reference -> hat gaya

// anonymous function se hatana NAHI chalta
btn.addEventListener("click", () => console.log("hatega nahi"));
btn.removeEventListener("click", () => console.log("hatega nahi")); // alag function, kuch nahi hatta

// once: sirf ek baar
btn.addEventListener("click", () => console.log("welcome"), { once: true });

// AbortController ka signal: ek saath sab hatao
const ac = new AbortController();
const input = document.getElementById("name");
input.addEventListener("input", (e) => console.log(e.target.value), { signal: ac.signal });
input.addEventListener("blur", () => console.log("bahar gaye"), { signal: ac.signal });
// baad me (jaise component hatne par):
ac.abort();                                              // dono listeners gayab

// passive: scroll smooth rakhne ka wada
window.addEventListener("scroll", () => {}, { passive: true });`, note:`**Naam wala function** ya **AbortController** use karoge to listener hatana aasaan rehta hai. Anonymous arrow ko [[removeEventListener]] se hata nahi sakte.`},
  mistakes:[
    `Handler ko **call karke pass** karna: [[btn.addEventListener("click", sayHi())]]. [[sayHi()]] **abhi chal jata hai** aur uska result (aksar [[undefined]]) listener ban jata hai. Sahi: [[sayHi]] (bina bracket). Argument bhejna ho to [[() => sayHi(5)]].`,
    `[[removeEventListener]] ko **naya anonymous function** dena aur sochna ki listener hat gaya. Reference same hona chahiye. Handler ko variable/function me rakho ya [[{ once: true }]] / [[{ signal }]] use karo.`],
  quiz:[
    {q:`[[btn.onclick = f]] aur [[btn.addEventListener("click", f)]] me kya farak hai?`, a:`[[onclick]] me **sirf ek** handler hota hai (nayi value purani ko mita deti hai). [[addEventListener]] se **kai listeners** lag sakte hain, options ([[once]], [[passive]], [[signal]]) milte hain, aur ye saaf/surakshit tareeka hai.`},
    {q:`[[addEventListener]] ke options [[once]], [[passive]] aur [[signal]] kya karte hain?`, a:`**once:** ek baar chalke khud hat jata hai. **passive:** wada ki [[preventDefault()]] nahi karoge, isse scroll smooth rehta hai. **signal:** AbortController ke [[abort()]] par saare us signal wale listeners ek saath hat jate hain.`}],
  recap:`addEventListener("click", handler, options): handler ko bina bracket pass karo. Kai listeners lag sakte hain (order me chalte hain). removeEventListener ko same function reference chahiye — anonymous nahi chalta. Options: once, capture, passive, signal. onclick me sirf ek; inline onclick avoid.`,
  can:[`Kisi bhi element par click/input/keydown jaise events sun sakte ho`, `[[once]], [[passive]], [[signal]] options sahi jagah lagate ho`, `[[removeEventListener]] kab nahi chalta aur uska hal bata sakte ho`] },

{ i:11, slug:'event-object', icon:'clipboard', title:'Event object — target, currentTarget, type, key, clientX/Y, preventDefault, stopPropagation, stopImmediatePropagation',
  hook:`Courier wala jab tumhare ghar **parcel** deta hai to saath me ek **slip** bhi deta hai: kisne bheja, kab bheja, kis address par pahuncha, kya andar hai. Wo slip hi parcel ki poori kahani hai. **Event object bhi aisi slip hai.** Jab bhi koi event hota hai, browser tumhare handler ko ek **object** de deta hai jisme us ghatna ki saari jaankari hoti hai: **kis element par click hua, kaun si key dabi, mouse kahan tha, kaun sa action roka ja sakta hai.** Handler ke pehle parameter ko log [[e]] ya [[event]] kehte hain. Is topic me ek-ek property ka kaam samjhenge, aur sabse zaroori jodi: **target aur currentTarget**, jo har beginner ko bhatkati hai.`,
  points:[
    `**Event object kahan milta hai:** handler ka **pehla argument**: [[btn.addEventListener("click", (e) => {...})]]. Naam kuch bhi rakh sakte ho ([[e]], [[event]], [[ev]]). Click ke liye [[PointerEvent]]/[[MouseEvent]], keyboard ke liye [[KeyboardEvent]], form ke liye [[SubmitEvent]] — sabme **common properties** wahi rehti hain.`,
    `**[[e.type]]:** event ka naam ([[ "click" ]], [[ "keydown" ]]). Ek hi function ko kai events par lagao to is se pata chalta hai ki kaun sa aaya ([[switch (e.type)]]).`,
    `**[[e.target]] — jis par asli me event hua:** sabse **andar wala** element jise user ne chhua (**shuruaat ka source**). Agar [[<button>]] ke andar [[<span>]] hai aur tumne span par click kiya to [[e.target]] **span** hai, button nahi.`,
    `**[[e.currentTarget]] — jis par listener laga hai:** wo element jis par tumne [[addEventListener]] kiya (**"abhi kaun sun raha hai"**). Handler ke andar ye **hamesha wahi** rehta hai jis par listener bandha tha. Aur normal function me [[this]] bhi yahi hota hai.`,
    `**Target vs currentTarget (ek line me):** **target = kisne chhua; currentTarget = kisne suna.** Udaharan: [[<ul>]] par listener, [[<li>]] ke andar [[<b>]] par click → [[e.target]] = [[b]], [[e.currentTarget]] = [[ul]]. Event delegation (agla topic) isi par chalta hai. Dhyan: [[currentTarget]] **handler ke bahar ya [[await]] ke baad [[null]]** ho jata hai — pehle variable me rakh lo.`,
    `**Keyboard ke liye:** **[[e.key]]** — kaun sa **character/naam** bana ([[ "a" ]], [[ "Enter" ]], [[ "Escape" ]], [[ "ArrowUp" ]], [[ " " ]] space ke liye). **[[e.code]]** — **physical key** ([[ "KeyA" ]], [[ "Space" ]]) — keyboard layout se alag, games ke liye. [[e.keyCode]] / [[which]] purane aur **deprecated** hain. Saath me **modifiers:** [[e.shiftKey]], [[e.ctrlKey]], [[e.altKey]], [[e.metaKey]] (Cmd/Windows key) aur [[e.repeat]] (key dabi rahne par repeat).`,
    `**Mouse/pointer position:** **[[e.clientX]], [[e.clientY]]** — **viewport (dikhne wali screen)** ke hisaab se (scroll se farak nahi padta). **[[e.pageX]], [[e.pageY]]** — **poore document** ke hisaab se (scroll shamil). **[[e.offsetX]], [[e.offsetY]]** — target element ke **andar** ke hisaab se. **[[e.screenX]], [[e.screenY]]** — monitor ke hisaab se. [[e.button]] — 0 baayan, 1 beech wala, 2 daayan. Zyadatar kaam [[clientX/Y]] se chalta hai.`,
    `**[[e.preventDefault()]] — default kaam roko:** har cheez ka browser ka apna default kaam hota hai: link par click → page badalna; form submit → page reload; checkbox → tick; right-click → menu. [[preventDefault()]] **sirf wo default kaam rok deta hai**, event ko nahi. Aam use: [[form.addEventListener("submit", (e) => { e.preventDefault(); /* ... */ })]]. Ye tabhi chalta hai jab event **cancelable** ho ([[e.cancelable]]), aur **[[passive]] listener me kuch nahi karta**. Check ke liye [[e.defaultPrevented]].`,
    `**[[e.stopPropagation()]] aur [[e.stopImmediatePropagation()]] — event ko aage jaane se roko:** event upar-neeche kai elements se guzarta hai (agle topic me). [[stopPropagation()]] kehta hai "**ab doosre elements tak mat jao**", par **isi element par lage baaki listeners chalte rahenge**. [[stopImmediatePropagation()]] kehta hai "**yahin ruk jao — isi element ke baaki listeners bhi nahi chalenge**." Ye teen alag cheezein hain: [[preventDefault]] (browser ka kaam roke), [[stopPropagation]] (aage jaana roke), [[stopImmediatePropagation]] (aage + yahan ke baaki bhi roke).`,
    `**Aur kaam ki properties:** [[e.bubbles]] (kya upar jaata hai), [[e.isTrusted]] (asli user ka kaam ya code se banaya), [[e.timeStamp]], [[e.eventPhase]], [[e.composedPath()]] (event ka poora raasta), [[e.submitter]] (form me kis button se submit hua), [[e.pointerType]] ([[mouse]]/[[touch]]/[[pen]]), aur form me [[e.target.value]] (input ka naya text). **Dhyan:** [[stopPropagation]] ka bahut zyada use mat karo — doosre code (jaise analytics, dropdown band karna) tut sakte hain.`],
  code:{demo:false, src:`// HTML:
// <ul id="list"><li><b>Dosa</b></li></ul>
// <form id="f"><input id="name" value="Raj"><button>Bhejo</button></form>
// <a id="lnk" href="/home">Home</a>

const list = document.getElementById("list");

list.addEventListener("click", (e) => {
  console.log(e.type);                    // "click"
  console.log(e.target.tagName);          // "B"  (jis par asli click hua)
  console.log(e.currentTarget.tagName);   // "UL" (jis par listener laga hai)
  console.log(e.clientX, e.clientY);      // viewport me position, jaise 120 45
  console.log(e.button);                  // 0 (baayan button)
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") console.log("band karo");
  if (e.ctrlKey && e.key.toLowerCase() === "s") {
    e.preventDefault();                   // browser ka "Save page" roko
    console.log("apna save chalao");
  }
});

document.getElementById("f").addEventListener("submit", (e) => {
  e.preventDefault();                     // page reload roko
  console.log("naam:", e.target.elements.name.value);   // "Raj"
});

document.getElementById("lnk").addEventListener("click", (e) => {
  e.preventDefault();                     // link par jaana roka
  console.log(e.defaultPrevented);        // true
});

// stopImmediatePropagation: isi element ke aage ke listeners bhi ruk jate hain
const b = document.createElement("button");
b.addEventListener("click", (e) => { console.log("A"); e.stopImmediatePropagation(); });
b.addEventListener("click", () => console.log("B"));   // ye nahi chalega
b.click();                                             // sirf "A"`, note:`**target** = kisne chhua, **currentTarget** = kisne suna. Aur [[preventDefault]] sirf browser ka default kaam rokta hai, event ko aage jaane se nahi.`},
  mistakes:[
    `[[e.target]] aur [[e.currentTarget]] ko ek samajhna. Button ke andar icon/span ho to [[e.target]] icon nikalta hai, button nahi, aur [[e.target.dataset.id]] [[undefined]] aata hai. Listener wale element ke liye [[e.currentTarget]], ya delegation me [[e.target.closest(".btn")]].`,
    `[[preventDefault()]] ko event rokne wala samajhna aur [[stopPropagation()]] ko default kaam rokne wala — dono ulte hain. Form reload roke to [[preventDefault]]. Event ko upar ke elements tak jaane se roko to [[stopPropagation]]. Aur [[e.keyCode]] ki jagah [[e.key]] use karo.`],
  quiz:[
    {q:`[[e.target]] aur [[e.currentTarget]] me kya farak hai?`, a:`**target** wo sabse andar wala element hai jis par asli me event hua. **currentTarget** wo element hai jis par listener lagaya gaya hai. Bachche par click ho aur parent par listener ho to dono alag hote hain.`},
    {q:`[[preventDefault]], [[stopPropagation]] aur [[stopImmediatePropagation]] me farak batao.`, a:`**preventDefault:** browser ka default kaam roke (link jaana, form submit). **stopPropagation:** event ko upar/neeche ke doosre elements tak jaane se roke. **stopImmediatePropagation:** wahi, aur isi element ke baaki listeners ko bhi chalne se roke.`}],
  recap:`Handler ko event object milta hai: type, target (kisne chhua), currentTarget (kisne suna), key/code + modifiers, clientX/Y (viewport), pageX/Y (document), button. preventDefault default kaam roke; stopPropagation aage jaana roke; stopImmediatePropagation yahin ke baaki bhi roke. currentTarget async me null ho jata hai.`,
  can:[`Target aur currentTarget ka farak samjha sakte ho`, `Keyboard (key, modifiers) aur mouse (clientX/Y) ki jaankari padh sakte ho`, `Teen cheezein ([[preventDefault]], [[stopPropagation]], [[stopImmediatePropagation]]) sahi jagah laga sakte ho`] },

{ i:12, slug:'event-bubbling-capturing-delegation', icon:'layers', title:'Event bubbling, capturing, delegation pattern — 1 listener for many children',
  hook:`Maan lo ek **badi society (apartment complex)** hai. Tumhari flat par koi **courier** aaya aur doorbell bajai. Pehle **gate ka security guard** use rokta hai ("kisse milna hai?"), phir **tower ka guard**, phir **floor ka**, aur aakhir me tumhare **darwaze** tak. Ye hai **capturing** — upar se neeche utarna. Baat khatam hone ke baad, jaise khabar upar jaati hai: "flat 302 ko courier mila" — flat se **floor ke guard** ko, phir **tower ke guard** ko, phir **society office** ko. Ye hai **bubbling** — neeche se upar uthna (paani ke bulbule ki tarah). Browser me bhi event ek element par nahi rukta, wo **upar-neeche saare parent elements se guzarta hai**. Aur is se ek kamaal ki taakat milti hai: **delegation** — 100 flats ke liye 100 guard ki jagah **gate par ek guard** jo sab sambhal le.`,
  points:[
    `**Event teen charan (phases) me chalta hai:** (1) **Capturing:** [[window]] se shuru hokar target ke parent tak **neeche utarta** hai. (2) **Target:** asli element par pahunchta hai. (3) **Bubbling:** target se wapas **upar** [[window]] tak jaata hai. Ye teeno har event me hote hain (agar event bubble karta ho).`,
    `**Default me listener bubbling me sunta hai:** [[addEventListener("click", fn)]] ka matlab "**bubbling ke waqt sunna**". Isliye jab tum bachche (jaise [[<b>]]) par click karte ho, to pehle bachche ka, phir parent ka, phir dada ka listener chalta hai — **andar se bahar ki taraf**. Parent ko pata chal jata hai ki uske andar kuch hua.`,
    `**Capturing me sunna:** [[addEventListener("click", fn, { capture: true })]] (ya purana [[true]]) — to listener **neeche utarte waqt** chalta hai, parent ka pehle, bachche ka baad me. Ye kam use hota hai: jab tumhe event **bachche tak pahunchne se pehle** pakadna ho (jaise poore page par kisi bhi click ko pehle rok dena, ya [[focus]] jaise events jo bubble nahi karte).`,
    `**Sab events bubble nahi karte:** [[focus]], [[blur]], [[load]], [[mouseenter]], [[mouseleave]], [[scroll]] (elements par) **bubble nahi karte**. Unke bubble karne wale bhai hain: [[focusin]], [[focusout]], [[mouseover]], [[mouseout]]. Event bubble karta hai ya nahi: [[e.bubbles]]. Capture phase sabke liye hota hai (bubbling na ho tab bhi).`,
    `**Delegation (pratinidhi-mandal) ka vichaar:** agar 100 list items hain aur har ek ka click sunna hai, to 100 listeners lagane ki jagah **parent par ek hi listener** lagao. Click bachche par hoga, event **bubble hoke parent tak aayega**, aur parent ka listener [[e.target]] dekh kar tay karega ki kis bachche par hua. **Phir saare bachche ek hi listener se sambhal jate hain.**`,
    `**Delegation ke 3 bade fayde:** (1) **Kam memory:** 1000 items = 1 listener. (2) **Baad me jode gaye elements bhi kaam karte hain:** jo [[li]] baad me JS se jode, unpar alag se listener lagane ki zaroorat nahi — parent pehle se sun raha hai. (3) **Saaf code:** ek jagah saara logic. Isiliye to-do list, table, menu me delegation standard hai.`,
    `**Sahi delegation likhne ka tareeka:** [[container.addEventListener("click", (e) => { const btn = e.target.closest(".del"); if (!btn || !container.contains(btn)) return; /* kaam */ })]]. **[[matches]] ki jagah [[closest]] lo:** [[e.target.matches(".del")]] tab fail hota hai jab button ke andar icon/span par click ho (target span hai). [[closest(".del")]] upar chadhke button pakad leta hai. [[contains]] check isliye ki dusre container ke bahar ka match na chale. Kaun sa kaam kare, ye [[data-action="delete"]] attribute se tay karo.`,
    `**Delegation ki seemayein:** (1) **Jo events bubble nahi karte** ([[focus]], [[blur]], [[mouseenter]]) unpar seedha delegation nahi (inke bubble wale versions ya capture use karo). (2) Beech me kisi ne [[stopPropagation()]] kiya to parent tak event **pahunchta hi nahi**. (3) Har [[mousemove]]/[[scroll]] jaise tez events par delegation ka logic bhaari ho sakta hai. (4) [[e.target]] kabhi-kabhi bahut andar ka (text/SVG) hota hai — isiliye [[closest]].`,
    `**stopPropagation ke baare me savdhani:** use bahut kam karo. Agar tum ek element par bubbling rok doge to **upar ke elements ke analytics, dropdown band karne wale, delegation wale listeners sab chup ho jaate hain**, aur bug dhoondhna mushkil. Sirf tabhi jab sach me zaroori ho. Aur "bubbling kaise ruk gayi" pata karne ke liye [[e.composedPath()]] se raasta dekho.`],
  code:{demo:false, src:`// HTML:
// <ul id="todo">
//   <li data-id="1"><span>Doodh</span> <button data-action="delete">X</button></li>
//   <li data-id="2"><span>Roti</span>  <button data-action="delete"><i>x</i></button></li>
// </ul>

const todo = document.getElementById("todo");

// --- bubbling: bachche se parent ki taraf ---
todo.addEventListener("click", () => console.log("ul (bubbling)"));
todo.querySelector("li").addEventListener("click", () => console.log("li (bubbling)"));
// <span> par click -> "li (bubbling)" phir "ul (bubbling)"

// --- capturing: parent se bachche ki taraf ---
todo.addEventListener("click", () => console.log("ul (capture)"), { capture: true });
// click par pehle "ul (capture)" chalega, phir li/ul bubbling wale

// --- delegation: 1 listener, saare bachche ---
todo.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action='delete']");  // <i> par click bhi chalega
  if (!btn || !todo.contains(btn)) return;
  btn.closest("li").remove();
  console.log("hataya id:", btn.closest("li")?.dataset.id);
});

// baad me jodo hua item bhi chalta hai (naya listener nahi chahiye)
todo.insertAdjacentHTML("beforeend",
  '<li data-id="3"><span>Chai</span> <button data-action="delete">X</button></li>');

// bubbling rokna (kam use karo)
// child.addEventListener("click", (e) => e.stopPropagation());`, note:`Delegation me [[matches]] ki jagah [[closest]] lo, taaki button ke andar ke icon par click bhi pakda jaye.`},
  mistakes:[
    `Har naye item ke baad us par naya listener lagana ya 100 items par 100 listeners lagana. Parent par **ek delegation listener** lagao. Aur [[e.target.matches(".btn")]] likhna — button ke andar icon/span par click par fail hoga. [[e.target.closest(".btn")]] likho.`,
    `Bina soche [[stopPropagation()]] laga dena aur phir "dropdown bahar click par band kyun nahi ho raha" ya "analytics nahi chal raha" par ulajhna. Bubbling rokne se upar ke listeners tak event pahunchta hi nahi. Pehle kisi aur tareeke se kaam karo (jaise [[e.target]] ki jaanch).`],
  quiz:[
    {q:`Bubbling aur capturing me kya farak hai? Default kaun sa hota hai?`, a:`**Capturing:** event [[window]] se target tak neeche utarta hai. **Bubbling:** target se wapas [[window]] tak upar jaata hai. [[addEventListener]] ka default **bubbling** hai; capturing ke liye [[{ capture: true }]] dena padta hai.`},
    {q:`Event delegation kya hai aur 2 fayde batao.`, a:`Bachchon ke bajaye **parent par ek listener** lagana aur [[e.target.closest(...)]] se dekhna ki kis bachche par hua. Fayde: (1) kam memory/listeners; (2) baad me jode gaye elements bhi apne aap kaam karte hain; (3) ek jagah saaf logic.`}],
  recap:`Event ke 3 charan: capturing (window se neeche), target, bubbling (upar wapas). Listener default bubbling me sunta hai; capture: true se pehle. Focus/blur/mouseenter bubble nahi karte. Delegation = parent par ek listener + e.target.closest(...); dynamic items bhi chalte hain. stopPropagation kam use karo.`,
  can:[`Bubbling, capturing aur target phase ka order bata sakte ho`, `Ek parent par delegation listener likhkar kai bachchon (aur naye bachchon) ko sambhal sakte ho`, `[[closest]] vs [[matches]] ka sahi use aur delegation ki seemayein bata sakte ho`] },

{ i:13, slug:'custom-events', icon:'zap', title:'Custom events — CustomEvent, detail property, dispatchEvent',
  hook:`Tumhari society ke **WhatsApp group** ko dekho. Jab koi bolta hai "kal paani nahi aayega", to wo **ek hi message** group me daalta hai, aur jisko jisko dilchaspi hai wo padh leta hai. Message bhejne wale ko ye pata nahi hota ki **kitne log** padhenge, kaun padhega, ya kya karenge. Dono taraf ka **dhaancha alag-alag** hai, bas **message ka naam aur sandesh** tay hai. **Custom event bhi yahi hai.** Browser ke diye events ([[click]], [[input]]) ke saath tum **apne khud ke events** bana sakte ho — jaise [[cart:updated]] ya [[user:login]] — aur **koi bhi doosra code** unhe sun sakta hai. Isse tumhare ghar ke alag-alag component ek-dusre ko **seedha jaane bina** baat kar lete hain.`,
  points:[
    `**Kyun chahiye:** jab ek code ke hisse ko doosre hisse ko batana ho ki "kuch ho gaya" (jaise cart me item judne par navbar ka counter badalna), aur tum chahte ho ki dono ek-dusre ko **seedha import/call na karein** (**loose coupling**). Kisi framework ke bina component ki aapas ki baat ka ye saaf tareeka hai.`,
    `**Event banana:** [[const ev = new CustomEvent("cart:updated", { detail: { count: 3 }, bubbles: true, cancelable: true })]]. **Pehla argument:** event ka naam (string, apna chuna hua). **Dusra argument (options):** [[detail]] (saath ka data), [[bubbles]], [[cancelable]], [[composed]]. Sirf data ke bina simple event ke liye [[new Event("naam")]] bhi chalta hai ([[CustomEvent]] me [[detail]] extra milta hai).`,
    `**[[detail]] property — sandesh ka saaman:** [[CustomEvent]] ka [[detail]] kuch bhi ho sakta hai: number, string, object, array. Sunne wale ko [[e.detail]] se milta hai. Jaise [[e.detail.count]]. Agar kuch na do to [[detail]] [[null]] hota hai. Dhyan: object **copy nahi hota, wahi reference jata hai** — sunne wala badal de to bhejne wale ka object bhi badalta hai.`,
    `**Event bhejna — [[el.dispatchEvent(ev)]]:** event ko kisi element par "phenk" deta hai. Phir wahi **bubbling aur capturing** ke niyam lagte hain jaise normal events par. **Aur zaroori:** [[dispatchEvent]] **synchronous** hai — jab tak saare listeners chal nahi jaate, tab tak ye wapas nahi aata (aage ki line ruk-ke chalti hai). Ye promise/async nahi hai.`,
    `**Sunna bilkul normal tareeke se:** [[document.addEventListener("cart:updated", (e) => console.log(e.detail.count))]]. Koi bhi element, jo bhi event ke raaste me ho. **Bubbles ka default [[false]] hai!** Agar tum bachche par [[dispatchEvent]] karte ho aur parent/document par sunna chahte ho, to [[bubbles: true]] **dena zaroori** hai. Ya phir seedha usi element par suno.`,
    `**Event ko roka ja sakna (cancelable):** [[cancelable: true]] ho to sunne wala [[e.preventDefault()]] bol sakta hai. Bhejne wala dekhta hai: [[const ok = el.dispatchEvent(ev); if (!ok) { /* kisi ne roka */ }]]. [[dispatchEvent]] **[[false]]** lautata hai jab kisi ne event cancel kiya. Ye "kya main ye karun?" jaise **sawaal** puchhne ke liye achcha hai (jaise [[form:beforeclose]]).`,
    `**Naam kaise rakho:** apne events me **prefix/namespace** lagao ([[cart:updated]], [[app:ready]], [[modal-open]]) taaki browser ke asli events ([[click]], [[change]]) se na takraye. Convention ek hi rakho. Browser ke event naam (jaise [[load]], [[change]]) ko apne custom me **dobara mat use karo**.`,
    `**Global pub-sub:** ek chhota "event bus" bana sakte ho — [[class Store extends EventTarget {}]] ya seedha [[document]] par dispatch/listen. [[EventTarget]] ko **extend** karke tum **bina DOM** ka bhi event sistem bana sakte ho ([[const bus = new EventTarget(); bus.dispatchEvent(new CustomEvent("x"))]]) — Node me bhi chalta hai. Web Components me [[composed: true]] se event **shadow DOM ki seema** paar karke bahar nikalta hai.`,
    `**Real use aur savdhani:** modal khulna/band hona, theme badalna, cart/notification update, component ki "ready" ghoshna. **Galtiyan:** event ka naam galat likhna (typo — koi error nahi, bas kuch nahi chalta); listener lagane se **pehle** dispatch kar dena (kisi ne suna hi nahi); [[detail]] me bhari/sensitive cheezein bhej dena. Aur jab sach me dono hisse tight hain to seedha function call zyada saaf hota hai — har cheez ko event mat banao.`],
  code:{demo:false, src:`// HTML: <nav id="nav"><span id="count">0</span></nav>  <button id="add">Cart me daalo</button>

// SUNNE WALA (navbar ka code): cart ke baare me kuch nahi jaanta, bas event sunta hai
document.addEventListener("cart:updated", (e) => {
  document.getElementById("count").textContent = e.detail.count;
  console.log("naya count:", e.detail.count);
});

// BHEJNE WALA (cart ka code)
let count = 0;
document.getElementById("add").addEventListener("click", (e) => {
  count++;
  const ev = new CustomEvent("cart:updated", {
    detail: { count: count, item: "Chai" },
    bubbles: true,          // button se document tak upar jaye
  });
  e.currentTarget.dispatchEvent(ev);                 // sync: listeners chal ke hi ye line aage badhti hai
});
// click par: "naya count: 1"

// cancelable: sunne wala rok sakta hai
document.addEventListener("form:beforeclose", (e) => {
  if (hasUnsavedChanges()) e.preventDefault();       // roka!
});
function hasUnsavedChanges() { return true; }

const closeEv = new CustomEvent("form:beforeclose", { cancelable: true });
const allowed = document.dispatchEvent(closeEv);     // false -> kisi ne roka
console.log("band kar sakte hain?", allowed);        // false

// bina DOM ka event bus
const bus = new EventTarget();
bus.addEventListener("hello", (e) => console.log("suna:", e.detail));
bus.dispatchEvent(new CustomEvent("hello", { detail: "Namaste" }));   // "suna: Namaste"`, note:`[[bubbles]] ka default **false** hai — upar ke elements/document par sunna ho to [[bubbles: true]] do.`},
  mistakes:[
    `Bachche par [[dispatchEvent]] karke [[document]] par sunna aur kuch na milna. [[CustomEvent]] ka [[bubbles]] default **false** hai. [[{ bubbles: true }]] do (ya usi element par suno).`,
    `Listener lagane se **pehle** event bhej dena (page load ke time par), ya event ka naam typo karna ([[cart:update]] vs [[cart:updated]]). Dono me error nahi aata, bas koi sunta nahi. Pehle suno, phir bhejo; naam ko constant me rakho.`],
  quiz:[
    {q:`Custom event kaise banate aur bhejte hain, aur data kaise jata hai?`, a:`[[new CustomEvent("naam", { detail: data, bubbles: true })]] banao aur [[element.dispatchEvent(ev)]] se bhejo. Sunne wala [[addEventListener("naam", (e) => e.detail)]] se data paata hai.`},
    {q:`[[dispatchEvent]] sync hai ya async, aur kya lautata hai?`, a:`**Sync** — saare listeners chalke hi wapas aata hai. Wo [[false]] lautata hai agar event cancelable tha aur kisi listener ne [[preventDefault()]] kiya, warna [[true]].`}],
  recap:`CustomEvent("naam", { detail, bubbles, cancelable, composed }) apna event banata hai; el.dispatchEvent(ev) sync bhejta hai (cancelable ho to false lautata hai); sunna addEventListener se. bubbles default false. Naam me prefix rakho; EventTarget se bina DOM ka bus bhi bana sakte ho.`,
  can:[`Apna [[CustomEvent]] bana kar [[detail]] ke saath [[dispatchEvent]] kar sakte ho`, `Do alag components ko loosely coupled rakh kar event se baat karwa sakte ho`, `[[bubbles]] aur [[cancelable]] ka matlab aur [[dispatchEvent]] ka sync hona samjha sakte ho`] },

{ i:14, slug:'mutation-observer', icon:'scan', title:'Mutation Observer — watch DOM changes without polling',
  hook:`Tum ek **CCTV guard** ho. Do tareeke hain: ek — har **5 minute par uth kar** puri building ghoomkar dekhna ki kuch badla ya nahi (ye **polling** hai — mehnat zyada, aur beech ke 5 minute me kuch hua to der se pata chalega). Dusra — **alarm lagana** jo **tab hi bajta hai jab kuch badle** (ye **observer** hai). MutationObserver DOM ke liye aisa hi alarm hai: tum batate ho "**is dabbe me kuch jude, hate, ya attribute badle to mujhe batao**", aur browser **sirf badlav hone par** tumhare function ko bula leta hai. Ye tab bahut kaam aata hai jab DOM ko **koi aur** badal raha hai (third-party widget, ad, extension) aur tum us par nazar rakhna chahte ho.`,
  points:[
    `**Polling kyun buri hai:** [[setInterval]] me baar-baar DOM check karna CPU waste karta hai, aur badlav ke **turant baad** pata nahi chalta. Pehle isi ke liye "Mutation Events" the, par wo **bahut dheere** aur ab **band (deprecated)** hain. Naya, tez, surakshit tareeka: **MutationObserver**.`,
    `**Banana:** [[const obs = new MutationObserver(callback)]]. Callback badlav hone par chalta hai aur do cheezein paata hai: [[mutations]] (badlavon ki **list**) aur [[observer]] (khud). Abhi tak koi nazar nahi — sirf banaya hai.`,
    `**Nazar rakhna shuru karna:** [[obs.observe(target, options)]]. **[[target]]** wo element jise dekhna hai. **[[options]]** me **kam se kam ek** hona **zaroori** hai: **[[childList: true]]** — bachche jude ya hate; **[[attributes: true]]** — attribute badla (class, hidden, data-*); **[[characterData: true]]** — text node ke andar ka text badla; **[[subtree: true]]** — sirf [[target]] nahi, uske **saare vanshajon** par bhi. Warna **TypeError** aata hai.`,
    `**Zaroori sahayak options:** @@attributeFilter: ["class", "hidden"]@@ — sirf ye attributes dekho (kam kaam, kam shor; ise dene par [[attributes: true]] apne aap maana jata hai). [[attributeOldValue: true]] — attribute ki **purani value** bhi do. [[characterDataOldValue: true]] — text ki purani value.`,
    `**Callback ko kya milta hai (MutationRecord):** har record me: **[[type]]** ([[ "childList" ]], [[ "attributes" ]], [[ "characterData" ]]); **[[target]]** — jis node me badlav hua; **[[addedNodes]]** aur **[[removedNodes]]** — jude/hate hue nodes (NodeList); **[[attributeName]]** aur **[[oldValue]]** — kaun sa attribute aur uski purani value; **[[previousSibling]]**, **[[nextSibling]]**. Aam kaam: [[mutations.forEach((m) => m.addedNodes.forEach(...))]].`,
    `**Ye async aur batch me chalta hai:** callback **turant nahi**, balki current kaam ke baad ek **microtask** me chalta hai (event loop ka VIP queue — pichhle chapter me padha). Isliye ek saath kai badlav **ek hi callback me records ki list** me aate hain. **[[obs.takeRecords()]]** pending records turant deta hai (observer ko rok kar). **[[obs.disconnect()]]** — nazar rakhna **band** (kaam khatam hone par zaroor karo).`,
    `**Sabse bada khatra — infinite loop:** agar tumhara callback **usi DOM ko badal de jise tum dekh rahe ho**, to naya badlav naya callback bulayega, aur ye chalta hi jayega (page jam). Hal: callback me badalne se pehle [[obs.disconnect()]] karo aur baad me dobara [[observe]], ya sirf us cheez par react karo jo **tumne nahi badli**, ya conditions (jaise "sirf tab jab class pehle se na ho").`,
    `**Kab kaam aata hai:** (1) third-party script jo element baad me jodti hai, uska intezaar ("jab [[#chat-widget]] aaye tab kaam karo"). (2) kisi aur ne element ka [[class]]/[[hidden]]/[[aria-*]] badla to react karna. (3) [[contenteditable]] editor ke badlav dekhna. (4) Extensions/scripts jo **doosre ki site** par chalte hain. (5) Test me DOM ke badlav ka intezaar. **Kab nahi:** jab badlav tumhara **apna code** karta hai — seedha function call ya custom event zyada saaf hai.`,
    `**Savdhaniyan:** [[document.body]] par [[subtree: true]] + bahut saare options **bhaari** ho sakta hai (har chhote badlav par callback). Jitna **chhota target** aur utne kam options, utna accha. **Property vs attribute:** [[input.value = "x"]] (property) attribute nahi badalti, isliye observer ko nahi dikhta. Aur kaam hone par [[disconnect()]] karna na bhoolo, warna memory aur CPU bekar jaata hai.`],
  code:{demo:false, src:`// HTML: <ul id="chat"></ul>  <div id="panel" class="closed"></div>

const chat = document.getElementById("chat");

// 1) naye bachche (messages) jude to batao
const watch = new MutationObserver((mutations) => {
  for (const m of mutations) {
    m.addedNodes.forEach((node) => {
      if (node.nodeType === 1) console.log("naya item aaya:", node.textContent);
    });
    m.removedNodes.forEach(() => console.log("ek item gaya"));
  }
});
watch.observe(chat, { childList: true });             // sirf bachche jude/hate

const li = document.createElement("li");
li.textContent = "Namaste";
chat.append(li);                                      // thodi der baad: "naya item aaya: Namaste"

// 2) kisi ke attribute (class) badalne par react
const panel = document.getElementById("panel");
const classWatch = new MutationObserver((mutations) => {
  mutations.forEach((m) => {
    console.log(m.attributeName, ":", m.oldValue, "->", panel.className);
  });
});
classWatch.observe(panel, {
  attributes: true,
  attributeFilter: ["class"],                         // sirf class dekho
  attributeOldValue: true,                            // purani value bhi do
});
panel.classList.replace("closed", "open");            // "class : closed -> open"

// 3) kaam khatam: nazar rakhna band
watch.disconnect();
classWatch.disconnect();

// galti: bina option ke observe -> TypeError
// new MutationObserver(() => {}).observe(chat, {});`, note:`Callback **batch me, thodi der baad (microtask)** chalta hai — records ki list milti hai. Kaam khatam hote hi [[disconnect()]] karo.`},
  mistakes:[
    `Callback ke andar usi observed element ko badal dena (jaise [[childList]] dekhte hue naya child jodna). Naya badlav naya callback bulata hai — **infinite loop**, page jam. Badalne se pehle [[disconnect()]], ya sirf bahari badlav par react karo.`,
    `[[obs.observe(el)]] bina options ke likhna (**TypeError**), ya [[document.body]] par [[subtree: true]] ke saath sab kuch (childList, attributes, characterData) dekhna. Sirf jo chahiye wahi do, aur jitna ho sake chhota target chuno.`],
  quiz:[
    {q:`MutationObserver polling se behtar kyun hai?`, a:`Polling baar-baar CPU kharch karke check karta hai aur der se pata chalta hai. MutationObserver me browser **sirf badlav hone par** callback bulata hai (batch me, microtask me), isliye tez aur efficient hai.`},
    {q:`[[observe()]] ke options me kam se kam kya dena zaroori hai, aur [[subtree]] kya karta hai?`, a:`[[childList]], [[attributes]] ya [[characterData]] me se **kam se kam ek**, warna TypeError. [[subtree: true]] sirf target nahi, uske **saare neeche ke vanshajon** me badlav bhi dekhta hai.`}],
  recap:`new MutationObserver(cb); obs.observe(target, { childList, attributes, characterData, subtree, attributeFilter, attributeOldValue }) — kam se kam ek option zaroori. Callback me MutationRecord list (type, target, addedNodes, removedNodes, attributeName, oldValue); async, batch me. disconnect() se band; callback me usi DOM ko badalna infinite loop.`,
  can:[`Bina polling ke DOM me bachche/attribute/text ke badlav par react kar sakte ho`, `MutationRecord ki properties padh kar naya/hata hua node aur purani value pa sakte ho`, `Infinite loop se bachna aur [[disconnect()]] sahi jagah karna jaante ho`] },
];

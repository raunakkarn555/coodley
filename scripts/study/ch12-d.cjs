// Stage 1.4 · Chapter c1-4-1 (DOM Manipulation) · topics 15-18
module.exports = [
{ i:15, slug:'intersection-observer', icon:'eye', title:'Intersection Observer — viewport visibility, lazy loading, infinite scroll',
  hook:`Tum **metro ki train** me khade ho aur bahar se **station ke board** guzar rahe hain. Tumhe sirf **us waqt** pata chalna chahiye jab tumhara station ka board **khidki me dikhne lage**, bina har second khidki se jhaank kar dekhe. IntersectionObserver ye hi kaam karta hai: tum batate ho "**is element ko dekho**, aur jab wo **screen (viewport) me dikhne lage ya nikal jaye**, tab mujhe batao." Pehle log [[scroll]] event sun kar baar-baar [[getBoundingClientRect()]] se naap-tol karte the (page dheere ho jata tha). Ab browser ye hisaab **khud, tez aur sasta** karta hai. Isse **lazy loading** (jab dikhe tabhi image laao), **infinite scroll** (neeche pahunche to aur items laao), aur **scroll animation** (dikhte hi fade-in) aasaan ho jaate hain.`,
  points:[
    `**Kaam kya hai:** IntersectionObserver batata hai ki **ek element (target) kisi doosre area (root, aam taur par viewport) se kitna cross (intersect) kar raha hai** — yaani kitna dikh raha hai. Jab ye cheez **badalti hai** (dikhna shuru, ya chhodna), callback chalta hai. [[scroll]] listener se **bahut behtar** hai, kyunki main thread par baar-baar chalne wala bhaari code nahi hota.`,
    `**Banana:** [[const io = new IntersectionObserver(callback, options)]]. **Callback** [[entries]] (badlav wale elements ki list) aur [[observer]] paata hai. Phir har target par [[io.observe(el)]]. Ek observer se **kai elements** dekh sakte ho.`,
    `**Entry ki zaroori properties:** **[[entry.isIntersecting]]** — kya abhi dikh raha hai ([[true/false]]) — sabse zyada use hone wali. **[[entry.intersectionRatio]]** — kitna hissa dikh raha hai (0 se 1). **[[entry.target]]** — kaun sa element. Aur [[boundingClientRect]], [[intersectionRect]], [[rootBounds]], [[time]]. (Tracker me jo "element.isIntersecting" likha hai, wo asal me **entry.isIntersecting** hai — [[entry]] callback ke andar milta hai.)`,
    `**Options:** **[[root]]** — kis dabbe ke hisaab se dikhna maane ([[null]] / na do to **viewport**). **[[rootMargin]]** — root ke kinaaron ko bada/chhota karta hai, CSS margin ki tarah ([[ "200px 0px" ]] = upar-neeche 200px pehle hi "dikh gaya" maano) — **pehle se load karne** ke liye kaam ka. (Units sirf px ya %.) **[[threshold]]** — kitna dikhne par callback chale: [[0]] (ek pixel dikhte hi, default), [[1]] (poora dikhe), [[0.5]] (aadha), ya list @@[0, 0.25, 0.5, 0.75, 1]@@ (har step par).`,
    `**Callback shuru me bhi chalta hai:** [[observe()]] karte hi browser **ek baar** current halat ke saath callback bula deta hai (chahe element dikh raha ho ya nahi). Isliye [[if (!entry.isIntersecting) return;]] jaisi jaanch zaroori hai.`,
    `**Lazy loading (image tabhi laao jab dikhe):** [[<img data-src="big.jpg" alt="...">]] likho (src nahi). Observer me jab [[isIntersecting]] ho to [[img.src = img.dataset.src]] karo aur **[[io.unobserve(img)]]** (kaam ho gaya, ab dekhne ki zaroorat nahi). [[rootMargin: "200px"]] se thoda pehle hi load shuru ho jata hai taaki user ko khaali dikhe nahi. **Dhyan:** sadharan images ke liye **[[loading="lazy"]]** attribute (HTML) bina JS ke yahi karta hai — wo pehle try karo. JS wala tab, jab custom kaam ho (background image, video, component).`,
    `**Infinite scroll:** list ke **aakhir me ek chhota khaali "sentinel" element** rakho ([[<div id="end"></div>]]). Observer usse dekhe; jab [[isIntersecting]] ho to **agle items laao** (fetch) aur sentinel ko list ke naye aakhir me le jao. Isse [[scroll]] event aur position naapne ki zaroorat nahi. Loading ke dauran dobara na chale, iska flag ([[loading = true]]) rakho; aur aakhri page par [[observer.disconnect()]].`,
    `**Scroll-reveal / analytics:** card dikhte hi class lagao: [[if (entry.isIntersecting) entry.target.classList.add("show")]] aur CSS me transition. Ek hi baar chahiye to baad me [[unobserve]]. Visibility **track** karna ho (ad dekha ya nahi, article kitna padha) — [[threshold: 0.5]] jaisi settings. Animation karna ho to [[prefers-reduced-motion]] ka dhyan rakho.`,
    `**Band karna aur savdhani:** [[io.unobserve(el)]] ek element ko dekhna band, [[io.disconnect()]] sabko band, [[io.takeRecords()]] pending entries. Kaam hone par band karo (memory/CPU). Ye **viewport ke hisaab se** hai — element [[display: none]] ho ya [[0 size]] ka ho to dikhna nahi maana jata. **Bahut tez scroll** me callback me bhaari kaam mat karo.`],
  code:{demo:false, src:`// HTML:
// <img data-src="/photos/taj.jpg" alt="Taj Mahal" width="600" height="400">
// <div class="card">...</div>   ...bahut saare...
// <div id="end"></div>          <- list ke aakhir me sentinel

// 1) LAZY LOADING: jab dikhe tab hi image laao
const lazy = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;          // abhi nahi dikh raha
    const img = entry.target;
    img.src = img.dataset.src;                  // ab load
    observer.unobserve(img);                    // kaam ho gaya, dekhna band
  });
}, { rootMargin: "200px 0px" });                // 200px pehle hi load shuru

document.querySelectorAll("img[data-src]").forEach((img) => lazy.observe(img));

// 2) SCROLL REVEAL: aadha dikhte hi class
const reveal = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle("show", entry.isIntersecting);
    console.log(Math.round(entry.intersectionRatio * 100) + "% dikh raha");
  });
}, { threshold: 0.5 });
document.querySelectorAll(".card").forEach((c) => reveal.observe(c));

// 3) INFINITE SCROLL: sentinel dikhe to aur items laao
let loading = false;
const sentinel = document.getElementById("end");
const more = new IntersectionObserver(async (entries) => {
  if (!entries[0].isIntersecting || loading) return;
  loading = true;
  await loadNextPage();                         // apna fetch + render
  loading = false;
}, { rootMargin: "300px" });
more.observe(sentinel);
async function loadNextPage() { /* fetch(...) + list me items jodo */ }`, note:`[[observe()]] karte hi callback ek baar chalta hai, isliye [[isIntersecting]] check zaroori hai. Kaam ke baad [[unobserve]] / [[disconnect]] karo.`},
  mistakes:[
    `Callback me [[isIntersecting]] check na karna. [[observe()]] karte hi pehli baar callback chalta hai (element dikh na raha ho tab bhi), to saari images turant load ho jaati hain ya [[show]] class galat lag jaati hai. Pehle [[if (!entry.isIntersecting) return]].`,
    `Scroll par [[getBoundingClientRect()]] ka loop likhna ya observer ko kabhi band na karna. Pehla page ko dheere karta hai (forced reflow), doosra memory leak. IntersectionObserver lo aur kaam hone par [[unobserve]] / [[disconnect]] karo.`],
  quiz:[
    {q:`IntersectionObserver [[scroll]] event se behtar kyun hai?`, a:`[[scroll]] par baar-baar chalne wala code aur [[getBoundingClientRect()]] main thread ko bhaari karta hai. IntersectionObserver me **browser khud hisaab karke** sirf dikhne/chhodne ke badlav par callback bulata hai — tez aur sasta.`},
    {q:`Infinite scroll ke liye IntersectionObserver kaise use karoge?`, a:`List ke aakhir me ek **sentinel** element rakho aur use observe karo. Jab [[entry.isIntersecting]] ho to agle items fetch karke jodo (loading flag ke saath), aur aakhri page par [[disconnect()]].`}],
  recap:`new IntersectionObserver(cb, { root, rootMargin, threshold }); io.observe(el). Callback me entry.isIntersecting / intersectionRatio / target. Pehli baar observe par callback chalta hai. Lazy load (data-src → src, phir unobserve), infinite scroll (sentinel), scroll reveal. unobserve / disconnect se band. Simple images ke liye loading="lazy" pehle.`,
  can:[`Kisi element ke viewport me aane/jaane par kaam chala sakte ho`, `Lazy loading aur infinite scroll ka sentinel wala pattern bana sakte ho`, `[[root]], [[rootMargin]], [[threshold]] ka matlab aur [[unobserve]] ki zaroorat samjha sakte ho`] },

{ i:16, slug:'resize-observer', icon:'maximize', title:'Resize Observer — element size changes without window resize',
  hook:`Maan lo tumne ghar me ek **chhota steel ka dabba** rakha hai aur use dekhte rehna hai ki **kab bada ya chhota hota hai**. [[window.addEventListener("resize")]] sirf tab bolta hai jab **poori khidki (browser window)** ka size badle. Par dabba to bina khidki badle bhi bada-chhota ho sakta hai — sidebar khula, text badh gaya, [[textarea]] ko kisi ne kheencha, ya parent ka layout badal gaya. Window ka resize ye sab **pakad hi nahi pata**. **ResizeObserver** isi ka hal hai: **kisi bhi ek element** ke size par nazar rakhta hai aur size badalte hi batata hai.`,
  points:[
    `**Window resize ki kamzori:** [[window "resize"]] event sirf **viewport** ka size badalne par chalta hai. Ek component ka size **bina window badle** kai wajah se badal sakta hai (sidebar ka khulna, content ka badhna, grid ka badalna, font load hona, [[textarea]] ko drag karna). Isliye component ko **apne size** ke hisaab se chalane ke liye window resize galat hathiyar hai.`,
    `**Banana aur chalana:** [[const ro = new ResizeObserver(callback)]]; phir [[ro.observe(el)]]. Callback [[entries]] (jinka size badla) aur [[observer]] paata hai. Ek observer kai elements dekh sakta hai. **Pehli baar** [[observe()]] karte hi callback ek baar chal jata hai (agar element ka size 0 nahi) — yaani shuruaati size bhi mil jata hai.`,
    `**Entry me size kaise padhein:** **[[entry.contentRect]]** — purana, sabse aasaan: [[.width]], [[.height]] (sirf **content ka** hissa, padding chhodkar). **[[entry.contentBoxSize]]**, **[[entry.borderBoxSize]]**, **[[entry.devicePixelContentBoxSize]]** — naye, array-jaise: [[entry.contentBoxSize[0].inlineSize]] (chaudai, horizontal text me) aur [[.blockSize]] (unchai). Naye browsers me ye array hai; kuch purane me single object tha — safe tareeka: [[entry.contentRect.width]]. (Padding/border ko shamil karna ho to [[borderBoxSize]].)`,
    `**Kaun sa "dabba" naapna hai (box option):** [[ro.observe(el, { box: "border-box" })]] — default [[content-box]] hai. [[border-box]] me padding + border bhi gine jate hain, [[device-pixel-content-box]] canvas jaisi cheezon ke liye (sharp pixels). Ye option tab zaroori jab padding badalne par bhi tumhe pata chalna chahiye.`,
    `**Real use cases:** (1) **Responsive chart / canvas** — container ka size badle to chart dobara banao. (2) **Element-based breakpoints** — "agar card 400px se chhota ho to compact class lagao" (jaise container queries ka JS wala hissa). (3) **Textarea auto-grow** aur text truncation. (4) Virtual list ki height. (5) Video/Map component ka resize. Sabme [[window.resize]] se behtar, kyunki **sahi element** ka size milta hai.`,
    `**Pehle CSS socho (container queries):** agar sirf styling badalni hai ("chhota ho to column bana do"), to aaj **CSS Container Queries** ([[@container (max-width: 400px) {...}]]) JS ke bina kaam kar deti hain. ResizeObserver tab, jab **JS ko size jaan'na** ho (canvas redraw, calculations, layout logic).`,
    `**"Loop completed with undelivered notifications" error:** agar callback ke andar tum **observed element ka size hi badal do**, to browser ko size dobara naapna padta hai — kabhi-kabhi console me ye **chetavani** aati hai (aksar beghar, par ye ek chakkar ka sanket hai). Hal: size badalne ka kaam [[requestAnimationFrame]] me daalo, ya observed element ka size apne callback se mat badlo. Aur har baar bhaari kaam ke liye **throttle/rAF** use karo.`,
    `**Dhyan dene wali baatein:** (1) Ye **layout ke baad, paint se pehle** chalta hai, isliye khud ka kaam halka rakho. (2) [[transform: scale()]] se size **nahi** badalta (layout size wahi rehta hai) — isliye observer nahi bolta. (3) [[display: none]] se element ka size 0 ho jaata hai aur dobara dikhne par naya size milta hai — ye bhi ek resize hai. (4) Non-replaced **inline** elements ([[<span>]] jaise) par size alag tareeke se hai. (5) Kaam hone par [[unobserve]] / [[disconnect]] zaroor.`,
    `**Debounce ki zaroorat?** [[window.resize]] drag karte waqt bahut baar chalta hai, to log debounce lagate hain. ResizeObserver frame me ek baar (rendering ke saath) deliver hota hai, isliye aam kaam me debounce ki zaroorat kam padti hai — par callback me **bhaari** kaam ho to rAF/throttle ka dhyan rakho.`],
  code:{demo:false, src:`// HTML: <div id="card" class="card"> ... </div>   <canvas id="chart"></canvas>

const card = document.getElementById("card");

// 1) element ke size ke hisaab se class badlo (JS wala container query)
const ro = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const width = Math.round(entry.contentRect.width);        // simple aur sab jagah
    entry.target.classList.toggle("compact", width < 400);
    console.log(entry.target.id, "ki chaudai:", width);
  }
});
ro.observe(card);                                              // pehli baar bhi ek baar chalega

// 2) naya API: contentBoxSize (array)
const ro2 = new ResizeObserver((entries) => {
  const box = entries[0].contentBoxSize[0];
  console.log(box.inlineSize, "x", box.blockSize);             // chaudai x unchai
});
ro2.observe(card);

// 3) canvas: container ke size par dobara banao (rAF me, chakkar se bachne ke liye)
const wrap = document.querySelector(".chart-wrap");
const canvas = document.getElementById("chart");
const ro3 = new ResizeObserver((entries) => {
  const { width, height } = entries[0].contentRect;
  requestAnimationFrame(() => {
    canvas.width = Math.floor(width);
    canvas.height = Math.floor(height);
    // drawChart(canvas) ...
  });
});
ro3.observe(wrap);

// kaam khatam
// ro.unobserve(card);  ro.disconnect();`, note:`Window resize sirf **viewport** par chalta hai; ResizeObserver **kisi bhi element** ka size badalne par.`},
  mistakes:[
    `Component ke size ke liye [[window.addEventListener("resize")]] lagana. Sidebar khulne ya content badalne par window ka size nahi badalta, to tumhara code chalta hi nahi. [[ResizeObserver]] us element par lagao.`,
    `Callback ke andar usi observed element ka size badal dena (jaise [[el.style.height = ...]]) aur "ResizeObserver loop completed with undelivered notifications" aana. Size badalne wala kaam [[requestAnimationFrame]] me daalo, aur sirf tabhi badlo jab sach me zaroori ho.`],
  quiz:[
    {q:`ResizeObserver [[window resize]] event se kaise alag hai?`, a:`[[window resize]] sirf **viewport** ka size badalne par chalta hai. ResizeObserver **kisi bhi ek element** ke size badalne par chalta hai (chahe window wahi rahe).`},
    {q:`Entry se size kaise milta hai aur "loop completed" chetavani ka kya matlab hai?`, a:`[[entry.contentRect.width/height]] ya [[entry.contentBoxSize[0].inlineSize/blockSize]]. Chetavani tab aati hai jab callback me observed element ka size hi badal diya jaye; hal: wo badlav [[requestAnimationFrame]] me karo.`}],
  recap:`new ResizeObserver(cb); ro.observe(el, { box }). Entry: contentRect / contentBoxSize / borderBoxSize. Kisi bhi element ke size badalne par chalta hai (window resize nahi), pehli baar observe par bhi ek baar. Styling ke liye pehle container queries; JS ko size chahiye (canvas, chart) to ResizeObserver. Callback me wahi element mat badlo, ya rAF use karo.`,
  can:[`Kisi element ka size badalne par code chala sakte ho (window resize ke bina)`, `[[contentRect]] / [[contentBoxSize]] se chaudai-unchai padh sakte ho`, `Container queries vs ResizeObserver ka sahi faisla aur loop-chetavani ka hal bata sakte ho`] },

{ i:17, slug:'request-animation-frame', icon:'clock', title:'requestAnimationFrame — 60fps animations, smooth transitions',
  hook:`Tumne **chhote bachchon ki flip-book** dekhi hai? Kitab ke har page par thodi alag tasveer hoti hai, aur anguthe se jaldi-jaldi palatne par **chalti hui film** dikhti hai. Smooth chalne ke liye har page **theek waqt par** palatna zaroori hai — ek bhi page der se palta to jhatka (jank) lagta hai. Browser screen ko **har second me ~60 baar (kuch screens par 120 ya 144)** redraw karta hai — yaani har **~16.7 ms** me ek "page". **requestAnimationFrame (rAF)** browser se kehta hai: "**agla page banane se thik pehle mera function chala dena**." Isse tumhara animation browser ki **apni ghadi ke saath** chalta hai — smooth, aur jab tab chhupa ho to ruk bhi jata hai (battery bachti hai). [[setInterval]] ye behtar nahi kar sakta.`,
  points:[
    `**Animation = bahut saare chhote badlav:** screen par kuch hilane/badalne ke liye har frame me thoda sa position/size/opacity badlana padta hai. Sawaal ye hai: **kab** badlein? Agar galat waqt par (screen ke redraw ke beech me), to kuch frames chhoot jayenge ya do baar badlenge — **jhatka**.`,
    `**[[requestAnimationFrame(callback)]]:** browser se kehta hai "**agla repaint hone se pehle ye function chalana**." Ye **ek hi baar** chalta hai. **Loop** chahiye to callback ke andar ke aakhir me **dobara [[requestAnimationFrame]] call** karte ho. Return me ek **id** milti hai.`,
    `**Callback ko timestamp milta hai:** [[callback(now)]] — [[now]] ek **high-precision time** (milliseconds, [[performance.now()]] jaisa) hai. Ye ek hi frame ke saare callbacks ke liye **same** hota hai. Isse tum **kitna time beeta** nikalte ho: [[elapsed = now - start]]. Position hamesha **time se** nikalo, na ki "har frame me 5px badhao".`,
    `**[[cancelAnimationFrame(id)]]:** animation **beech me rokna** ho to rAF se mili id do. Component hat-te waqt ya "stop" button par zaroor roko. Aur loop me ek **ruknay ki shart** ([[if (t < 1)]]) rakho, warna wo hamesha chalta rahega.`,
    `**Time-based animation (frame-rate independent):** maan lo box ko 1000 ms me 300px chalna hai. Har frame par [[t = (now - start) / 1000]] (0 se 1), [[position = t * 300]]. Isse 60Hz aur 144Hz dono screens par **box ek hi samay me pahunchta hai**. Agar "har frame me 5px" likhoge to tez screen par box jaldi pahunch jayega. Aur **easing** (shuru tez-aakhir dheere) lagana ho to [[t]] ko ek function se guzaro (jaise [[1 - Math.pow(1 - t, 3)]]).`,
    `**Delta time (game-style):** [[dt = now - last]] — pichle frame se kitna time gaya. Phir [[x += speed * dt / 1000]]. Isse movement frame-rate par nirbhar nahi rehta. Tab background me jaakar wapas aane par [[dt]] bahut bada ho sakta hai — usse [[Math.min(dt, 50)]] jaise limit me rakho.`,
    `**rAF [[setInterval]] / [[setTimeout]] se behtar kyun:** (1) **Screen ke saath synchronize** — frame ke theek pehle chalta hai, to jhatke nahi. (2) **Tab chhupa ho to ruk jata hai** — battery/CPU bachti hai ([[setInterval]] chalta rehta hai). (3) Browser ek frame ke saare badlav **ek baar me** paint karta hai. (4) Timers ki exact timing par bharosa nahi hota (event loop ke "render steps" me rAF ka jagah hai, jo pichhle chapter me padha).`,
    `**Smooth rakhne ke niyam:** (1) **Sirf [[transform]] aur [[opacity]]** badlo — ye GPU par chalte hain aur layout nahi chhedte; [[left]], [[top]], [[width]], [[height]] badalna layout chalata hai (dheere). (2) Frame ka kaam **~16 ms** me hona chahiye. (3) **Padhna aur likhna alag rakho** (pehle sab naap lo, phir sab badlo) — warna layout thrashing. (4) Bhaari calculation Web Worker me. (5) Bahut bade animation me [[will-change]] sochke use karo.`,
    `**Scroll/mousemove throttle (aam use):** [[scroll]], [[mousemove]], [[resize]] ek second me bahut baar chalte hain. Har baar kaam karne ki jagah rAF se **frame me ek hi baar** karo: ek flag ([[ticking]]) rakho; event aaye to agar flag false ho tab [[requestAnimationFrame]] schedule karo aur kaam ke baad flag false. Isse "ek frame me ek update" ho jata hai.`,
    `**Kab rAF, kab CSS:** simple badlav (hover, open-close, fade) → **CSS transitions/animations** (sabse aasaan, aur browser optimize karta hai). Complex/dynamic (user ke drag ke hisaab se, physics, canvas/games, scroll-linked) → **rAF**. Beech ka raasta: **Web Animations API** ([[el.animate(keyframes, options)]]) — JS se likho par browser chalaye. Aur accessibility: [[prefers-reduced-motion: reduce]] hone par animation kam ya band karo ([[matchMedia("(prefers-reduced-motion: reduce)").matches]]).`],
  code:{demo:false, src:`// HTML: <div id="box" style="width:40px;height:40px;background:teal"></div>

const box = document.getElementById("box");
const DURATION = 1000;      // ms
const DISTANCE = 300;       // px
let start = null;
let rafId = null;

function easeOut(t) { return 1 - Math.pow(1 - t, 3); }   // shuru tez, aakhir dheere

function frame(now) {                                    // now = high-precision ms
  if (start === null) start = now;                       // pehle frame ka time yaad rakho
  const t = Math.min((now - start) / DURATION, 1);       // 0 se 1
  box.style.transform = "translateX(" + (easeOut(t) * DISTANCE) + "px)";
  if (t < 1) rafId = requestAnimationFrame(frame);       // agla frame
}
rafId = requestAnimationFrame(frame);                    // shuru

// beech me roka:
// cancelAnimationFrame(rafId);

// reduce-motion ka dhyan
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduce) box.style.transform = "translateX(" + DISTANCE + "px)";   // seedha end par

// scroll ko frame me ek hi baar chalao (throttle)
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    document.title = "scroll: " + Math.round(window.scrollY);
    ticking = false;
  });
}, { passive: true });

// CSS-jaisa kaam Web Animations API se
// box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, fill: "forwards" });`, note:`Position **time** se nikalo (frame ginkar nahi). Aur kewal [[transform]] / [[opacity]] badlo — wahi sabse smooth hain.`},
  mistakes:[
    `Animation [[setInterval(fn, 16)]] se chalana. Ye screen ki ghadi ke saath mel nahi khata (jhatke), tab chhupa ho tab bhi chalta hai (battery), aur timing guaranteed nahi. [[requestAnimationFrame]] use karo.`,
    `Har frame me "[[x += 5]]" likhna (frame-count par nirbhar). 144Hz screen par animation 2.4 guna tez chalega. Hamesha **time (timestamp)** se position nikalo. Aur rAF loop me rukne ki shart ya [[cancelAnimationFrame]] bhoolna — wo hamesha chalta rahega.`],
  quiz:[
    {q:`requestAnimationFrame [[setInterval]] se behtar kyun hai?`, a:`Ye **screen ke refresh ke saath sync** hokar frame banne se thik pehle chalta hai (jhatka nahi), **chhupe tab me ruk jata hai** (battery bachti), aur browser sab badlav ek baar me paint karta hai.`},
    {q:`Smooth animation ke liye kaun si CSS properties badalni chahiye aur kyun?`, a:`Sirf [[transform]] aur [[opacity]] — ye GPU par chalte hain aur **layout dobara nahi nikalwate**. [[left]], [[top]], [[width]], [[height]] badalne se layout chalta hai, jo dheere hota hai.`}],
  recap:`requestAnimationFrame(cb) agla repaint se pehle cb chalata hai (cb(now) me timestamp); loop ke liye cb ke andar dobara rAF; cancelAnimationFrame(id) se roko. Position time se nikalo (frame-rate independent). Sirf transform/opacity. Scroll/mousemove ko rAF se throttle. Simple badlav CSS se; reduced-motion ka dhyan.`,
  can:[`rAF se ek time-based smooth animation likh sakte ho aur [[cancelAnimationFrame]] se rok sakte ho`, `[[setInterval]] ki jagah rAF kyun, aur frame-rate independence samjha sakte ho`, `Scroll jaise tez events ko rAF se throttle kar sakte ho`] },

{ i:18, slug:'build-dynamic-todo-list', icon:'list', title:'Build: Dynamic to-do list — add, delete, toggle, filter — pure DOM',
  hook:`Tumhari **mummy ki kirana list** socho: "doodh, aata, sabzi". Tum use kaagaz par likhte ho, ek-ek cheez kaat-te ho jab le aate ho, aur kabhi naya jod lete ho. Aaj hum ye hi list **browser me banate hain** — **bina kisi framework ke**, sirf DOM. Isme tumhare **pichhle saare topics ek saath kaam aayenge**: elements banana (createElement), jodna (append), hatana (remove), class badalna (classList), events aur **delegation**, aur safe text (textContent). Ye chhota app har beginner ke portfolio me hota hai, aur interview me poochha jata hai "**to-do app kaise banaoge?**" Pehle plan banate hain, phir code.`,
  points:[
    `**Kya banana hai:** (1) ek input aur "Jodo" button se **naya kaam add**. (2) har kaam ke saamne **checkbox** (ho gaya/nahi) aur **"Hatao" button**. (3) **Filter:** Sab / Baaki / Ho gaye. (4) **Counter:** "3 kaam baaki". (5) "Ho chuke hatao" button. (6) Page band karke kholne par bhi list **yaad rahe** (localStorage — agle chapter me detail, yahan chhota use).`,
    `**Sabse zaroori soch — pehle DATA, phir SCREEN:** list ko seedha DOM me mat sambhalo. Ek **JS array** rakho: @@todos = [{ id: 1, text: "Doodh", done: false }, ...]@@ (yahi **state / sachchai ka ek ghar** hai). Ek **[[render()]]** function likho jo array dekh kar screen **banata hai**. Har badlav me: **pehle array badlo → phir [[render()]] chalao.** Isse DOM aur data kabhi alag nahi hote (pichhle topics ki "DOM se hataya par array se nahi" wali galti se bachat).`,
    `**Step 1 — HTML ka dhaancha:** [[<form id="form">]] me [[<label for>]] ke saath [[<input id="new-task">]] aur [[<button type="submit">]]. Filter ke liye [[<div id="filters">]] me 3 [[<button type="button" data-filter="all">]]. Phir khaali [[<ul id="list">]], counter ke liye [[<p id="count" aria-live="polite">]] aur [[<button id="clear">]]. **Accessibility:** input ka label zaroor, buttons par [[type]], counter par [[aria-live]] taaki screen reader naya count bole.`,
    `**Step 2 — render():** array me har kaam ke liye [[createElement("li")]] banao: ek **checkbox** ([[type="checkbox"]], [[checked = t.done]]), ek **label** (text [[textContent]] se — XSS safe), ek **Hatao** button. Saare [[li]] ek [[DocumentFragment]] me jodo aur **ek hi baar** [[list.replaceChildren(frag)]]. [[li.dataset.id = t.id]] se har item ko uski id do. Filter ke hisaab se sirf **dikhne wale** kaam banao ([[visible()]] function array ko [[filter]] karta hai).`,
    `**Step 3 — Add:** form ke [[submit]] par [[e.preventDefault()]] (page reload roko). [[input.value.trim()]] lo; **khaali ho to kuch mat karo**. Naya object [[{ id, text, done: false }]] array me [[push]] karo, input saaf karo, [[save()]], [[render()]], aur [[input.focus()]] (aage typing ke liye). **id** kaise banaye: [[nextId = max + 1]] (ya [[crypto.randomUUID()]]); [[Date.now()]] tez click par repeat ho sakta hai.`,
    `**Step 4 — Delete aur Toggle (event delegation):** har item par alag listener nahi — **[[ul]] par ek hi click listener**. [[e.target.closest("[data-action]")]] se pata karo ki kya dabaya ([[delete]] ya [[toggle]]), aur [[btn.closest("li").dataset.id]] se kaunsa item. **Delete:** array se [[filter]] karke hatao. **Toggle:** array me wo item dhoondho aur [[done]] ko checkbox ki [[checked]] se set karo. Phir [[save()]], [[render()]]. Naye jode hue items par bhi ye apne aap chalta hai (delegation ka fayda).`,
    `**Step 5 — Filter aur counter:** filter buttons par ek delegation listener: [[const f = e.target.closest("[data-filter]")]]; [[filter = f.dataset.filter]]; [[render()]]. Active button ko [[aria-pressed="true"]] do (screen reader ko batata hai). Counter: [[todos.filter((t) => !t.done).length]]. "Ho chuke hatao": [[todos = todos.filter((t) => !t.done)]]; **jab koi kaam done nahi to ye button [[hidden]]** kar do.`,
    `**Step 6 — Yaaddasht (localStorage):** [[save()]] me [[localStorage.setItem(KEY, JSON.stringify(todos))]]; shuru me [[JSON.parse(localStorage.getItem(KEY))]]. **Hamesha [[try/catch]]** me (private mode me error aa sakta hai, aur kharab JSON par parse fail). Data array hi hai, isliye **pura app wahi array se chalta hai** — DOM bhoolne wala hai, array yaad rakhta hai.`,
    `**Kya-kya sahi karna hai (checklist):** (a) **data array = sachchai**, [[render()]] se screen bane. (b) text [[textContent]] se, **innerHTML se nahi**. (c) [[submit]] par [[preventDefault]]; khaali input ko roko, [[trim()]] karo. (d) **ek delegation listener**, har item par nahi. (e) [[<label for>]], [[type="button"]], [[aria-pressed]], [[aria-live]]. (f) Delete ke baad **focus** kahin sahi rakho (jaise input par). (g) localStorage [[try/catch]] me. (h) Event listeners **ek hi baar**, render ke bahar lagao.`,
    `**Bonus aur interview ka zubani jawab:** Bonus: kaam ko **edit** karna (double-click par input), **drag se order** badalna, "sab done" ka checkbox, due date, undo. **Interview me bolna:** "Main pehle state ko ek array me rakhta hoon, [[render()]] function array se DOM banata hai, aur events ke liye parent par delegation lagata hoon. Har badlav me pehle state badalta hoon phir render. User ka text [[textContent]] se dalta hoon taaki XSS na ho. Persistence ke liye localStorage use karta hoon." Ye jawab batata hai ki tum **DOM aur data ko alag** rakhna jaante ho — yahi framework (React) ki bhi neev hai.`],
  code:{demo:false, src:`// ---------- index.html (dhaancha) ----------
// <form id="form">
//   <label for="new-task">Naya kaam</label>
//   <input id="new-task" autocomplete="off" required>
//   <button type="submit">Jodo</button>
// </form>
// <div id="filters" role="group" aria-label="Filter">
//   <button type="button" data-filter="all">Sab</button>
//   <button type="button" data-filter="active">Baaki</button>
//   <button type="button" data-filter="done">Ho gaye</button>
// </div>
// <ul id="list"></ul>
// <p id="count" aria-live="polite"></p>
// <button type="button" id="clear" hidden>Ho chuke hatao</button>

// ---------- app.js ----------
const KEY = "coodley-todos";
const form = document.getElementById("form");
const input = document.getElementById("new-task");
const list = document.getElementById("list");
const count = document.getElementById("count");
const filters = document.getElementById("filters");
const clearBtn = document.getElementById("clear");

let todos = load();          // STATE: [{ id, text, done }]
let filter = "all";

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(todos)); } catch { /* private mode */ }
}
function visible() {
  if (filter === "active") return todos.filter((t) => !t.done);
  if (filter === "done") return todos.filter((t) => t.done);
  return todos;
}

function render() {
  const frag = document.createDocumentFragment();
  for (const t of visible()) {
    const li = document.createElement("li");
    li.dataset.id = t.id;
    li.classList.toggle("done", t.done);

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.id = "cb-" + t.id;
    cb.checked = t.done;
    cb.dataset.action = "toggle";

    const label = document.createElement("label");
    label.htmlFor = cb.id;
    label.textContent = t.text;               // textContent: XSS safe

    const del = document.createElement("button");
    del.type = "button";
    del.dataset.action = "delete";
    del.textContent = "Hatao";
    del.setAttribute("aria-label", "Hatao: " + t.text);

    li.append(cb, label, del);
    frag.append(li);
  }
  list.replaceChildren(frag);                 // ek hi baar DOM me

  const left = todos.filter((t) => !t.done).length;
  count.textContent = left + " kaam baaki";
  clearBtn.hidden = !todos.some((t) => t.done);
  filters.querySelectorAll("button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.filter === filter));
  });
}

// ADD
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  const id = todos.reduce((m, t) => Math.max(m, t.id), 0) + 1;
  todos.push({ id, text, done: false });
  input.value = "";
  save(); render(); input.focus();
});

// DELETE + TOGGLE: ek hi delegation listener
list.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-action]");
  if (!btn || !list.contains(btn)) return;
  const id = Number(btn.closest("li").dataset.id);
  if (btn.dataset.action === "delete") {
    todos = todos.filter((t) => t.id !== id);
    input.focus();
  } else {
    const t = todos.find((x) => x.id === id);
    t.done = btn.checked;
  }
  save(); render();
});

// FILTER
filters.addEventListener("click", (e) => {
  const f = e.target.closest("[data-filter]");
  if (!f) return;
  filter = f.dataset.filter;
  render();
});

// CLEAR COMPLETED
clearBtn.addEventListener("click", () => {
  todos = todos.filter((t) => !t.done);
  save(); render();
});

render();                                     // pehli baar screen banao`, note:`Pehle **array badlo**, phir [[render()]]. DOM ko seedha chhedne ki jagah data se screen banao — yahi pattern React tak jaata hai.`},
  mistakes:[
    `Sirf DOM me kaam jodna/hatana aur data kahin store na karna (ya DOM se hatana par array se na hatana). Refresh par sab gayab ya DOM aur data alag. **Array ko sachchai** maano aur har badlav ke baad [[render()]] chalao.`,
    `Kaam ka text [[innerHTML]] se daalna (XSS), har item par alag listener lagana, aur [[submit]] par [[preventDefault()]] bhoolna (page reload, list gayab). Text [[textContent]] se, ek delegation listener, aur form par [[preventDefault]].`],
  quiz:[
    {q:`To-do app me "state" kya hai aur [[render()]] kya karta hai?`, a:`**State** wo array hai ([[todos]]) jo app ki sachchai rakhta hai. **render()** us array ko dekhkar DOM (list) naye sire se banata hai. Har badlav me pehle state badlo, phir render.`},
    {q:`Delete aur toggle ke liye har item par listener kyun nahi lagate? Kaise karte hain?`, a:`Itne listeners memory badhate hain aur naye items par alag lagane padte. Isliye [[ul]] par **ek delegation listener** lagate hain, [[e.target.closest("[data-action]")]] se action aur [[closest("li").dataset.id]] se item pehchante hain.`}],
  recap:`Pehle state (array of {id, text, done}), phir render() jo array se DOM banata hai. Add: form submit + preventDefault + trim. Delete/toggle/filter: delegation + data-attributes. Text textContent se. Aria-pressed, aria-live, label. localStorage try/catch me. Har badlav: state → save → render.`,
  can:[`Pure DOM me add/delete/toggle/filter wala poora to-do app bana sakte ho`, `State aur render() ko alag rakhne ka tareeka (aur kyun) samjha sakte ho`, `Interview me "to-do kaise banaoge" ka zubani jawab, XSS, delegation aur accessibility ke saath de sakte ho`] },
];

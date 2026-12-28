// Stage 1.2 · Chapter c1-2-1 (CSS Core) · topics 18-26
module.exports = [
{ i:18, slug:'transitions', icon:'zap', title:'Transitions — property, duration, timing-function (cubic-bezier), delay',
  hook:`Light ka **switch** dabate hi bulb "jhat se" jalta hai. Par **dimmer** me roshni dheere-dheere badhti hai. Transition CSS ka dimmer hai: style A se style B tak **dheere-dheere** pahunchna, jhat se nahi.`,
  points:[
    `[[transition: property duration timing-function delay]] — jaise [[transition: background .3s ease 0s]].`,
    `**property** — kya animate hoga ([[background]], [[transform]], [[opacity]], ya [[all]] — [[all]] se bacho).`,
    `**duration** — kitna samay ([[.2s]] = 200ms; UI ke liye 150–300ms achha). **delay** — shuru hone se pehle ruko.`,
    `**timing-function** — gati ka tareeka: [[ease]] (default), [[linear]], [[ease-in]] (dheere shuru), [[ease-out]] (dheere khatam), [[ease-in-out]], ya apna [[cubic-bezier(.2,.8,.2,1)]] — 4 numbers curve ki shape batate hain. [[steps(4)]] = jhatke se.`,
    `Transition tabhi chalta hai jab **do halat** ho — jaise normal aur [[:hover]]. Transition ko **normal state** wale rule me likho taaki wapas aate waqt bhi smooth ho.`,
    `Smooth rakhne ke liye mostly [[transform]] aur [[opacity]] animate karo ([[width/height/top]] bhaari padte hain). Aur [[prefers-reduced-motion]] ka samman (Stage 1.1).`],
  code:{demo:true, src:`<style>
  .b{display:inline-block;padding:10px 18px;margin:6px;border-radius:10px;background:#0a7a5a;color:#fff;
     transition:transform .25s cubic-bezier(.2,.8,.2,1),background .25s}
  .b:hover,.b:focus-visible{transform:translateY(-4px) scale(1.05);background:#5b21b6}
  .lin{transition-timing-function:linear}
  @media (prefers-reduced-motion:reduce){.b{transition:none}}
</style>
<a href="#" class="b">Bouncy</a><a href="#" class="b lin">Linear</a>`, note:`Preview ke andar hover karo ya Tab dabao.`},
  mistakes:[`[[transition]] ko [[:hover]] rule me likhna — hover hatate hi jhatke se wapas aata hai.`, `[[transition: all]] se bhaari, anchaahi properties bhi animate ho jana.`],
  quiz:[{q:`Transition kab nahi chalta?`, a:`Jab do alag halat ya value hi na ho, ya property animate-yogya na ho (jaise [[display:none]] ↔ [[block]] seedha).`}],
  recap:`transition = property + samay + gati + delay; sirf transform/opacity ko prefer karo.`,
  can:[`Smooth hover aur focus effects bana sakte ho`] },

{ i:19, slug:'animations', icon:'activity', title:'Animations — @keyframes, animation shorthand, will-change, fill-mode',
  hook:`Transition me bas **do padav** hote hain (shuru aur ant). Animation **filmstrip** ki tarah hai: beech me kai frames, baar-baar chalne wali, apne aap shuru hone wali. Diwali ki jhalar jaisi — bina hover ke chalti rehti hai.`,
  points:[
    `**@keyframes:** pehle naam wala ek "script" likho: [[@keyframes hop { 0%{ transform:translateY(0) } 50%{ transform:translateY(-20px) } 100%{ transform:translateY(0) } }]] ([[from]]/[[to]] bhi chalta hai).`,
    `**Lagao:** [[animation: hop 1s ease-in-out infinite]]. Shorthand ki **8 values**: [[name]], [[duration]], [[timing-function]], [[delay]], [[iteration-count]] ([[infinite]]), [[direction]] ([[normal, reverse, alternate]]), [[fill-mode]], [[play-state]].`,
    `**fill-mode:** [[none]] (khatam hote hi purani halat), [[forwards]] (aakhri frame par ruko), [[backwards]] (delay me pehla frame lagao), [[both]].`,
    `**play-state:** [[paused]] / [[running]] — hover par rok sakte ho.`,
    `**will-change:** [[will-change: transform]] — browser ko pehle se bata do ki ye badlega (GPU layer). **Kam use karo**, sirf jahan jhatka dikh raha ho; sabko laga doge to memory badhegi.`,
    `Accessibility: [[prefers-reduced-motion: reduce]] me animation band ya halka karo. Auto-chalte infinite animations ko roka jaa sakne wala banao.`],
  code:{demo:true, src:`<style>
  @keyframes hop{0%,100%{transform:translateY(0)}50%{transform:translateY(-22px)}}
  @keyframes fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
  .ball{width:34px;height:34px;border-radius:50%;background:#3de8b0;animation:hop 1s ease-in-out infinite;display:inline-block;margin:26px 8px 0}
  .card{padding:10px;border:1px solid #0a7a5a;animation:fade .6s ease-out both;margin-top:10px}
  .ball:hover{animation-play-state:paused}
  @media (prefers-reduced-motion:reduce){.ball,.card{animation:none}}
</style>
<span class="ball"></span><span class="ball" style="animation-delay:.2s"></span>
<div class="card">Main fade-in hota hoon</div>`, note:`Gend par hover karo — animation ruk jati hai.`},
  mistakes:[`[[@keyframes]] ka naam aur [[animation-name]] match na karna.`, `Har cheez par [[will-change]] laga dena — ulta dheema karta hai.`],
  quiz:[{q:`Animation khatam hone par aakhri frame par rukna ho to?`, a:`[[animation-fill-mode: forwards]] (ya [[both]]).`}],
  recap:`@keyframes script, animation shorthand (8 values), fill-mode, reduced-motion.`,
  can:[`Loader, fade-in aur bounce animation bana sakte ho`] },

{ i:20, slug:'transform', icon:'rotate', title:'Transform — translate, scale, rotate, skew, matrix, perspective, rotateX/Y/Z',
  hook:`Cheez ko **uthake khisakna, bada-chhota karna, ghumana, tedha karna** — bina uski asli jagah (layout) ko chhede. Jaise photo ko mez par ghumao to baaki cheezein nahi hilti. Transform wahi karta hai.`,
  points:[
    `[[translate(x,y)]] — khisakao (% apne size ka). [[scale(1.2)]] — bada. [[rotate(15deg)]] — ghumao. [[skew(10deg)]] — tedha. Kai ek saath: [[transform: translateX(10px) rotate(5deg)]] — **order matter karta hai** (daayen se baayen lagta hai).`,
    `**matrix(a,b,c,d,tx,ty)** — upar ke sabka ek hi gananiya roop (sirf padh lena; hum aam taur par naam wale functions use karte hain).`,
    `**3D:** [[rotateX]], [[rotateY]], [[rotateZ]] (Z = 2D rotate jaisa). Gehrai dikhane ko parent par [[perspective: 600px]] (chhota number = zyada dramatic).`,
    `[[transform-origin: top left]] — ghumne/bade hone ka kendra (default center). [[transform-style: preserve-3d]] — bachche bhi 3D me. [[backface-visibility: hidden]] — peeche ka rukh chhupao (flip card).`,
    `**Layout nahi badalta:** baaki elements ko lagta hai element apni jagah par hi hai; isliye animation ke liye behtareen (GPU).`,
    `Dhyan: [[transform]] naya **stacking context** banata hai (z-index topic yaad karo). Alag properties: [[translate]], [[scale]], [[rotate]] ab alag likh sakte ho.`],
  code:{demo:true, src:`<style>
  .s{display:inline-block;width:62px;height:62px;margin:14px;background:#0a7a5a;color:#fff;text-align:center;line-height:62px;font-weight:700}
  .t{transform:translate(8px,6px)}
  .sc{transform:scale(1.25)}
  .r{transform:rotate(18deg)}
  .k{transform:skew(14deg)}
  .p{perspective:300px;display:inline-block}
  .p .s{transform:rotateY(40deg)}
  .o{transform-origin:top left;transform:rotate(18deg)}
</style>
<div class="s">orig</div><div class="s t">move</div><div class="s sc">scale</div>
<div class="s r">rotate</div><div class="s k">skew</div>
<div class="p"><div class="s">3D</div></div><div class="s o">origin</div>`},
  mistakes:[`Transform ka order ulta likhna ([[rotate]] phir [[translate]] aur [[translate]] phir [[rotate]] alag natija dete hain).`, `Transform se element ki jagah khaali ho jaane ki ummeed — layout wahin rehta hai.`],
  quiz:[{q:`3D flip dikhane ke liye parent par kya lagate hain?`, a:`[[perspective]] (gehrai ke liye) — aur child par [[rotateY]].`}],
  recap:`translate/scale/rotate/skew, order matter, origin se kendra, perspective se 3D.`,
  can:[`Card flip aur zoom-on-hover bana sakte ho`] },

{ i:21, slug:'object-fit-and-object-position', icon:'maximize', title:'Object-fit and object-position — cover, contain, fill, scale-down',
  hook:`Photo-frame me alag-alag size ki photo lagani ho. Ya to photo ko **kheench kar** frame me bhar do (kharab dikhegi), ya **kaat kar** bharo, ya **poori** rakho aur kinare khaali chhodo. [[object-fit]] frame ke andar photo kaise baithegi, ye tay karta hai.`,
  points:[
    `Ye [[<img>]]/[[<video>]] par lagta hai jinki [[width]] aur [[height]] tay hon.`,
    `**fill** (default) — frame ko bharne ke liye photo **kheenchti** hai (aspect ratio bigadta hai).`,
    `**cover** — poora frame bharo, ratio bacha ke, **kuch hissa kat jaata hai**. Avatar/card photo ke liye sabse common.`,
    `**contain** — **poori photo** dikhao, ratio bacha ke; khaali kinare reh sakte hain.`,
    `**scale-down** — [[none]] ya [[contain]] me se jo **chhota** ho. **none** — original size.`,
    `**object-position** — cover se kata hua kaun sa hissa dikhe: [[object-position: top]], [[50% 20%]] (chehra dikhane ke liye).`,
    `Pair: [[aspect-ratio: 16/9]] + [[width:100%]] + [[object-fit:cover]] = card-photo hamesha ek jaisi. [[background-size: cover]] ka image-tag wala bhai.`],
  code:{demo:true, src:`<style>
  img{width:96px;height:96px;margin:4px;border:2px solid #0a7a5a;background:#eee}
  .a{object-fit:fill}.b{object-fit:cover}.c{object-fit:contain}.d{object-fit:scale-down}
  .e{object-fit:cover;object-position:left}
</style>
<img class="a" alt="fill" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='100'%3E%3Crect width='200' height='100' fill='%233de8b0'/%3E%3Ccircle cx='60' cy='50' r='30' fill='%23c0392b'/%3E%3Ctext x='110' y='58' font-size='20'%3EAB%3C/text%3E%3C/svg%3E">
<img class="b" alt="cover" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='100'%3E%3Crect width='200' height='100' fill='%233de8b0'/%3E%3Ccircle cx='60' cy='50' r='30' fill='%23c0392b'/%3E%3Ctext x='110' y='58' font-size='20'%3EAB%3C/text%3E%3C/svg%3E">
<img class="c" alt="contain" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='100'%3E%3Crect width='200' height='100' fill='%233de8b0'/%3E%3Ccircle cx='60' cy='50' r='30' fill='%23c0392b'/%3E%3Ctext x='110' y='58' font-size='20'%3EAB%3C/text%3E%3C/svg%3E">
<img class="e" alt="cover left" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='100'%3E%3Crect width='200' height='100' fill='%233de8b0'/%3E%3Ccircle cx='60' cy='50' r='30' fill='%23c0392b'/%3E%3Ctext x='110' y='58' font-size='20'%3EAB%3C/text%3E%3C/svg%3E">`, shown:`<style>
  img{width:96px;height:96px;border:2px solid #0a7a5a}
  .a{object-fit:fill}
  .b{object-fit:cover}
  .c{object-fit:contain}
  .e{object-fit:cover;object-position:left}
</style>
<img class="a" src="photo-2x1.jpg" alt="fill">
<img class="b" src="photo-2x1.jpg" alt="cover">
<img class="c" src="photo-2x1.jpg" alt="contain">
<img class="e" src="photo-2x1.jpg" alt="cover left">`, note:`Ek hi 2:1 image, 4 alag tareeke: fill (kheenchi), cover (kati), contain (poori), cover+left (baayen se).`},
  mistakes:[`Photo ko [[width]] aur [[height]] dekar kheench dena (fill) aur chehra chaura ho jana.`, `[[object-fit]] ko background image par lagana (wo sirf [[img/video]] ke liye).`],
  quiz:[{q:`Profile photo gol aur bina bigade chahiye to?`, a:`[[width=height]], [[border-radius:50%]], [[object-fit:cover]].`}],
  recap:`fill kheenche, cover kaate, contain poori dikhaye; position se hissa chuno.`,
  can:[`Alag-alag size ki photos ek jaise cards me bina bigade laga sakte ho`] },

{ i:22, slug:'filter-and-backdrop-filter', icon:'filter', title:'Filter and backdrop-filter — blur, brightness, contrast, grayscale, drop-shadow',
  hook:`Instagram/phone camera ke **filters** jaisa: photo ko black-white, dhundhla, ya chamkila bana dena. [[filter]] element **khud** par ye asar lagata hai; [[backdrop-filter]] element ke **peeche ki cheezon** par (frosted-glass, jaise phone ka control panel).`,
  points:[
    `[[filter: blur(4px)]] — dhundhla. [[brightness(1.2)]] — chamak. [[contrast(1.3)]]. [[grayscale(100%)]] — kaala-safed. Aur: [[sepia]], [[saturate]], [[hue-rotate(90deg)]], [[invert]], [[opacity]]. Kai ek saath: spaces se.`,
    `**drop-shadow(x y blur color):** photo ke **asli aakar** (PNG/SVG ka transparent shape) ki chhaya. [[box-shadow]] to sirf dabbe ki chhaya deta hai.`,
    `**backdrop-filter:** [[backdrop-filter: blur(10px)]] + aadha-paardarshi background ([[rgba(255,255,255,.2)]]) = **glassmorphism** card/navbar.`,
    `Hover par grayscale se rangeen: [[img{filter:grayscale(1)} img:hover{filter:none}]].`,
    `Performance: bade blur radius aur bahut saare filter-wale elements phone par bhaari padte hain. Filter bhi naya stacking context banata hai.`,
    `Sirf sajawat ke liye — zaroori text par blur se padhna mushkil na ho.`],
  code:{demo:true, src:`<style>
  body{background:linear-gradient(135deg,#3de8b0,#5b21b6);padding:10px}
  .p{display:inline-block;width:70px;height:70px;border-radius:12px;margin:5px;background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red)}
  .g{filter:grayscale(1)} .bl{filter:blur(3px)} .br{filter:brightness(1.4) contrast(1.2)} .h{filter:hue-rotate(120deg)}
  .glass{margin-top:8px;padding:12px;border-radius:14px;color:#fff;background:rgba(255,255,255,.18);
         backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.4)}
</style>
<span class="p"></span><span class="p g"></span><span class="p bl"></span><span class="p br"></span><span class="p h"></span>
<div class="glass">Frosted glass card</div>`},
  mistakes:[`[[backdrop-filter]] laga ke peeche ka background solid rakhna — kuch dhundhla hone ko hi nahi bachta.`, `Saare card par heavy blur laga ke phone slow kar dena.`],
  quiz:[{q:`[[filter: blur]] aur [[backdrop-filter: blur]] me fark?`, a:`Pehla element ko khud dhundhla karta hai (text samet); doosra uske **peeche** ki cheezon ko.`}],
  recap:`filter = khud par; backdrop-filter = peeche par; drop-shadow shape follow karta hai.`,
  can:[`Glass navbar aur hover-grayscale gallery bana sakte ho`] },

{ i:23, slug:'css-calc-min-max-clamp', icon:'calc', title:'CSS calc(), min(), max(), clamp() — fluid sizing',
  hook:`Kapde silwane ka **darzi** napta hai: "kam se kam itna, zyada se zyada itna, aur beech me screen ke hisaab se". CSS ke math functions wahi napne wala kaam karte hain — size ko **screen ke saath bahna** sikhate hain.`,
  points:[
    `**calc():** alag-alag units ko mila sakte ho: [[width: calc(100% - 40px)]] ([[+ - * /]]; [[+]] aur [[-]] ke dono taraf space zaroori).`,
    `**min(a,b):** chhota maan: [[width: min(90%, 600px)]] — 90% par 600px se bada nahi (= [[max-width]] jaisa).`,
    `**max(a,b):** bada maan: [[font-size: max(16px, 2vw)]] — 16px se chhota nahi.`,
    `**clamp(min, ideal, max):** teeno ek me: [[font-size: clamp(1rem, 2.5vw + .5rem, 2rem)]] — ideal screen ke saath badhe par min/max se baahar na jaye. **Fluid typography** ka asli tareeka (media queries ke bina).`,
    `Variables ke saath: [[calc(var(--gap) * 2)]]. Andar-andar nest kar sakte ho.`,
    `Padding/margin/width/height — kahin bhi. Ek problem: [[calc(100vh - header)]] — mobile par [[dvh]] use karo.`],
  code:{demo:true, src:`<style>
  :root{--gap:10px}
  .a{width:calc(100% - 40px);margin:6px auto;background:#e8fff7;padding:6px}
  .b{width:min(90%,260px);background:#fff3cd;padding:6px;margin:6px 0}
  .c{font-size:clamp(1rem,4vw,1.8rem);font-weight:800}
  .d{padding:calc(var(--gap)*2);background:#eef6ff}
</style>
<div class="a">calc(100% - 40px)</div>
<div class="b">min(90%, 260px)</div>
<div class="c">clamp() fluid heading</div>
<div class="d">calc(var(--gap) * 2) padding</div>`, note:`Preview ke box ko chhota-bada karke dekhna ho to browser window resize karo.`},
  mistakes:[`[[calc(100%-40px)]] — minus ke aaju-baaju space nahi diya (invalid).`, `[[clamp]] ke arguments ulta likhna (min, ideal, max ka order).`],
  quiz:[{q:`Heading ka size 1rem se kam aur 2rem se zyada na ho par beech me screen ke saath badhe — kya likhein?`, a:`[[font-size: clamp(1rem, 3vw, 2rem)]].`}],
  recap:`calc = mila ke, min = upar seema, max = neeche seema, clamp = teeno.`,
  can:[`Media queries ke bina fluid text aur spacing bana sakte ho`] },

{ i:24, slug:'overflow', icon:'scroll', title:'Overflow — visible, hidden, scroll, auto, overflow-x/y, text-overflow, clip',
  hook:`Glass me **zyada paani** daaloge to kinara paar karke bahar girega. CSS me bhi content dabbe se bada ho jaye to **kya kare?** — bahar girne do, kaat do, ya scroll-bar do — ye [[overflow]] tay karta hai.`,
  points:[
    `**visible** (default) — dabbe se bahar nikal ke dikhta hai. **hidden** — jo bahar nikla wo kat jata hai (scroll bhi nahi).`,
    `**scroll** — hamesha scrollbar. **auto** — **zaroorat par** hi scrollbar (sabse zyada use). **clip** — hidden jaisa par scroll bhi (code se) nahi hota; [[overflow-clip-margin]] ke saath.`,
    `**overflow-x / overflow-y** — alag-alag axis: tables ko [[overflow-x:auto]] wrapper me rakho (mobile par side-scroll).`,
    `**text-overflow:** [[ellipsis]] ke saath [[white-space:nowrap]] + [[overflow:hidden]] (pichhle topic ka pattern).`,
    `Side-effects: [[overflow]] **hidden/auto** ek naya block-formatting context banata hai (float clear karta hai); [[position:sticky]] ko tod sakta hai agar parent par ho; [[overflow:hidden]] box-shadow ya bahar jaate badge ko kaat deta hai.`,
    `[[scroll-behavior: smooth]], [[overscroll-behavior: contain]], [[scrollbar-gutter: stable]] jaise chhote madadgaar bhi hain.`],
  code:{demo:true, src:`<style>
  .w{width:140px;height:54px;border:2px solid #0a7a5a;margin:6px;padding:4px;display:inline-block;vertical-align:top;font-size:.85rem}
  .v{overflow:visible}.h{overflow:hidden}.s{overflow:scroll}.a{overflow:auto}
  .tw{overflow-x:auto;width:200px;border:1px solid gray}
  .tw table{min-width:380px;border-collapse:collapse}
  .tw td{border:1px solid #bbb;padding:4px}
</style>
<div class="w v">visible: ye lamba text bahar nikal jayega dekho kaise</div>
<div class="w h">hidden: ye lamba text kat jayega dekho kaise</div>
<div class="w s">scroll: lamba text hamesha scrollbar</div>
<div class="w a">auto: lamba text zaroorat par hi scrollbar dikhta hai dekho</div>
<div class="tw"><table><tr><td>Naam</td><td>Shahar</td><td>Phone</td><td>Email</td></tr></table></div>`},
  mistakes:[`[[overflow:hidden]] laga ke andar ka dropdown/shadow kaat dena.`, `Poore page par [[overflow-x:hidden]] laga ke asli bug (jo element bahar nikal raha hai) chhupa dena.`],
  quiz:[{q:`[[scroll]] aur [[auto]] me kya fark?`, a:`[[scroll]] hamesha scrollbar dikhata hai; [[auto]] sirf tab jab content bada ho.`}],
  recap:`visible/hidden/scroll/auto/clip; x aur y alag; ellipsis ka pattern; side-effects yaad rakho.`,
  can:[`Table ko mobile par scrollable bana sakte ho`] },

{ i:25, slug:'cursor-pointer-events-user-select', icon:'toggle', title:'Cursor, pointer-events, user-select — interaction control',
  hook:`Dukaan me board par likha hota hai **"haath mat lagao"** ya **"yahan dabao"**. Mouse ka nishaan (cursor) badal ke ye batate hain; kuch cheezein **chhune par bhi jawab nahi deti**, aur kuch ko **select hi nahi kar sakte**. Ye teeno properties wahi board hain.`,
  points:[
    `**cursor:** [[pointer]] (haath — clickable), [[not-allowed]] (band), [[text]], [[grab]]/[[grabbing]] (kheenchne wala), [[wait]] (loading), [[zoom-in]], [[default]]. **Sirf asli clickable cheez par [[pointer]]** — jhootha vaada mat do.`,
    `**pointer-events:** [[none]] — element click/hover ko **andekha** karta hai (event neeche wale element ko chala jata hai). Disabled look, decorative overlay ke liye.`,
    `**user-select:** [[none]] (text select nahi hoga — button/icons par achha), [[all]] (ek click me poora select — coupon code), [[text]], [[auto]].`,
    `Accessibility: [[pointer-events:none]] **sirf mouse** ko roke hai — keyboard se phir bhi pahunch sakta hai. Asli band karna ho to [[disabled]]/[[aria-disabled]] + sahi logic.`,
    `Touch screens par [[cursor]] hota hi nahi — bharosa mat karo. [[touch-action]] touch gestures ke liye.`,
    `Text select karne se rokna user ko pareshan karta hai — zaroori text par [[user-select:none]] mat lagao.`],
  code:{demo:true, src:`<style>
  .b{display:inline-block;margin:5px;padding:9px 14px;border:2px solid #0a7a5a;border-radius:8px;background:#fff}
  .p{cursor:pointer}
  .n{cursor:not-allowed;opacity:.5;pointer-events:none}
  .g{cursor:grab}
  .s{user-select:none}
  .all{user-select:all;background:#fff3cd}
</style>
<span class="b p">pointer</span><span class="b n">disabled (click nahi)</span>
<span class="b g">grab</span><span class="b s">select nahi hoga</span><br>
<span class="b all">COUPON-DIWALI50</span>`, note:`COUPON wale par ek click — poora select. "select nahi hoga" ko select karne ki koshish karo.`},
  mistakes:[`Sab kuch par [[cursor:pointer]] laga dena.`, `[[pointer-events:none]] ko "disabled" samajhna — keyboard se abhi bhi chal sakta hai.`],
  quiz:[{q:`Coupon code ek click me select karwane ke liye?`, a:`[[user-select: all]].`}],
  recap:`cursor batata hai kya hoga; pointer-events mouse ko rokta hai; user-select text-selection ko control karta hai.`,
  can:[`Disabled-look button aur copy-friendly code box bana sakte ho`] },

{ i:26, slug:'build-style-the-html-resume-with-pure-css', icon:'wrench', title:'Build: Style the HTML resume with pure CSS',
  hook:`Stage 1.1 me tumne **kankaal** (semantic HTML resume) banaya tha — ab usme **kapde, rang aur chaal** daalne ka din. Wahi HTML, naya CSS — aur ek bhi framework nahi. Is project me upar ke saare 26 topics ek saath kaam aayenge.`,
  points:[
    `**Step 1 — Reset + base:** [[*,*::before,*::after{box-sizing:border-box}]], [[body]] par font, [[line-height:1.6]], rang variables ([[--bg, --fg, --accent]]) [[:root]] me.`,
    `**Step 2 — Typography:** headings ka scale ([[clamp()]]), [[max-width: 70ch]] wala readable column, [[margin: 0 auto]] se beech me.`,
    `**Step 3 — Header:** naam bada, background gradient ya solid; nav links [[display:inline-block]] + [[:hover/:focus-visible]] + [[transition]].`,
    `**Step 4 — Sections:** har [[section]] ko card jaisa (padding, [[border-radius]], [[box-shadow]]); skills ko pills ([[display:inline-block]], radius 999px); links ka underline hover par.`,
    `**Step 5 — Details:** [[::before]] se section heading ke aage chhoti accent bar; [[li::marker]] ka rang; photo ko [[object-fit:cover]] + gol.`,
    `**Step 6 — Polish:** dark/light variables, [[@media (prefers-reduced-motion)]] me transition band, contrast 4.5:1 jaanch, focus ring dikhta hai?`,
    `**Final check:** (1) bina CSS ke bhi padhne layak? (2) Sirf keyboard se chalta hai? (3) 360px mobile par bina side-scroll? (4) DevTools me koi override-war ya [[!important]] to nahi?`],
  code:{demo:true, src:`<style>
  :root{--bg:#f6f8fb;--fg:#0c1220;--accent:#0a7a5a}
  *,*::before,*::after{box-sizing:border-box}
  body{margin:0;font:16px/1.6 system-ui,sans-serif;background:var(--bg);color:var(--fg)}
  header{background:linear-gradient(135deg,var(--accent),#5b21b6);color:#fff;padding:20px}
  header h1{margin:0;font-size:clamp(1.4rem,5vw,2rem)}
  main{max-width:70ch;margin:0 auto;padding:12px}
  section{background:#fff;border-radius:12px;padding:12px 16px;margin:12px 0;box-shadow:0 1px 2px #0002,0 8px 20px #0001}
  h2::before{content:"";display:inline-block;width:6px;height:1em;background:var(--accent);margin-right:8px;border-radius:3px;vertical-align:-.15em}
  li{display:inline-block;margin:3px;padding:2px 12px;border-radius:999px;background:#e8fff7;border:1px solid var(--accent)}
  a{color:var(--accent);transition:color .2s}a:hover,a:focus-visible{color:#5b21b6}
</style>
<header><h1>Rahul Sharma</h1><p>Aspiring Web Developer</p></header>
<main><section><h2>Skills</h2><ul style="padding:0"><li>HTML</li><li>CSS</li><li>Git</li></ul></section>
<section><h2>Projects</h2><p>Todo App — <a href="#">dekho</a></p></section></main>`, note:`Ye sirf shuruaat hai — apne resume ke saare sections par isi tarah lagao aur khud ka design banao.`},
  mistakes:[`Pehle design aur baad me structure sochna — pehle HTML saaf, phir CSS.`, `Har rule par [[!important]] ya lamba selector — chhote class-based rule rakho.`],
  quiz:[{q:`Resume ko "reader-friendly" rakhne ke 2 CSS niyam?`, a:`[[max-width: 70ch]] wala column aur [[line-height ~1.6]] (aur kam se kam 4.5:1 contrast).`}],
  recap:`Ek project = box model + selectors + cascade + units + rang + text + effects. Yahi asli practice hai.`,
  can:[`Kisi bhi semantic HTML page ko shuru se akhir tak style kar sakte ho — ye aapka pehla styled portfolio hai`] },
];

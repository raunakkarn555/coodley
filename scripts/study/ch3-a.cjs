// Stage 1.2 · Chapter c1-2-1 (CSS Core) · topics 0-8
module.exports = [
{ i:0, slug:'box-model', icon:'box', title:'Box model — content, padding, border, margin; box-sizing',
  hook:`Tiffin ka dabba socho. Andar **khaana** (content), khaane ke aas-paas **foil/packing** (padding), upar **dabba khud** (border), aur dabbe ke bahar **doosre dabbon se doori** (margin). CSS me har element — text ho, photo ho ya button — ek aisa hi dabba hai.`,
  points:[
    `[[content]] — asli text/photo ki jagah. Iska size [[width]] aur [[height]] se banta hai.`,
    `[[padding]] — content aur border ke beech ki **andar ki jagah**. Background rang iske neeche bhi failta hai. Button ko "mota" dikhana ho to padding badhao.`,
    `[[border]] — dabbe ki deewar: [[border: 2px solid green]] (moti-patli, style, rang). Teeno likhna zaroori hai tabhi dikhta hai.`,
    `[[margin]] — dabbe ke **bahar** ki jagah. Isme background nahi hota; ye doosre elements ko door rakhta hai. [[margin: 0 auto]] block ko beech me laata hai.`,
    `[[box-sizing: border-box]] — [[width]] me padding + border bhi gin lo. Bina iske 200px width + 20px padding + 5px border = **250px** ban jata hai!`,
    `Shorthand: [[padding: 10px 20px]] (upar-neeche 10, left-right 20); 4 values = **upar, daayen, neeche, baayen** (ghadi ki disha).`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .a{width:200px;padding:20px;border:6px solid #3de8b0;margin:12px;background:#e8fff7}
  .b{width:200px;padding:0;border:6px solid #f4a942;margin:12px;background:#fff5e5}
</style>
<div class="a">Padding 20px</div>
<div class="b">Padding 0</div>`, note:`Dono ki width barabar 200px hai kyunki border-box laga hai. DevTools me element chuno — rangeen box-model diagram dikhega.`},
  mistakes:[`Width 100% ke saath padding laga ke dabba screen se bahar nikal dena (border-box bhool gaye).`, `Margin aur padding ko ulta samajhna: **andar = padding, bahar = margin**.`],
  quiz:[{q:`[[width:200px; padding:20px; border:5px solid]] — content-box me total width kitni dikhegi?`, a:`200 + 20+20 + 5+5 = **250px**. border-box me wahi 200px rehti.`}],
  recap:`Content → padding → border → margin. Poore project me [[border-box]] lagao.`,
  can:[`Kisi bhi element ka asli size hisaab se nikal sakte ho`, `DevTools me box model padh sakte ho`] },

{ i:1, slug:'selectors', icon:'hash', title:'Selectors — element, class, ID, attribute, universal',
  hook:`Class me teacher bolti hai "**Rahul**, khade ho jao" (ek khaas bachcha), ya "**saare ladke**, khade ho jao" (ek group), ya "**poori class**, shant!" Selector wahi hai — CSS ko batata hai ki styling **kis par** lagani hai.`,
  points:[
    `**Element:** [[p { }]] — page ke saare [[<p>]]. **Class:** [[.card { }]] — jis par [[class="card"]] ho (kai elements par). **ID:** [[#logo { }]] — sirf ek element ([[id="logo"]]).`,
    `**Universal:** [[* { }]] — har element. Reset ya [[box-sizing]] ke liye kaam aata hai.`,
    `**Attribute selectors** (attribute ke hisaab se pakadna): [[a[href]]] — jis link me href ho. [[input[type="email"]]] — bilkul barabar.`,
    `[[a[href^="https"]]] — **^** = "se shuru" (https wale). [[a[href$=".pdf"]]] — **$** = "par khatam" (pdf links). [[a[href*="coodley"]]] — [[*]] = "andar kahin bhi".`,
    `**Group:** [[h1, h2, h3 { }]] — comma se kai selectors ek saath. Class ko element ke saath jodo: [[button.primary]] (button jiski class primary ho).`,
    `Practical niyam: **styling ke liye class** use karo; ID kam (specificity bahut zyada hoti hai).`],
  code:{demo:true, src:`<style>
  p{color:#333}
  .note{background:#fff3cd;padding:6px}
  #special{border:2px dashed tomato;padding:6px}
  a[href$=".pdf"]{color:crimson;font-weight:700}
  a[href^="https"]::after{content:" (safe)";font-size:.8em}
</style>
<p>Normal paragraph</p>
<p class="note">Class wala</p>
<p id="special">ID wala</p>
<a href="https://coodley.in">Site</a> | <a href="notes.pdf">Notes PDF</a>`},
  mistakes:[`Class ke aage [[.]] aur ID ke aage [[#]] bhool jana — [[card { }]] sirf [[<card>]] tag dhoondhta hai.`, `Har cheez ko ID dena — baad me override karna mushkil ho jata hai.`],
  quiz:[{q:`Sirf PDF files ke links ko lal karne ke liye kaunsa selector?`, a:`[[a[href$=".pdf"]]] — [[$]] ka matlab "is par khatam hota ho".`}],
  recap:`Element, .class, #id, [[attr]], [[*]] — aur [[^= $= *=]] se attribute ke hisse pakdo.`,
  can:[`Sahi selector se ek hi element ya poora group pakad sakte ho`, `Attribute selectors se links/inputs ko alag style de sakte ho`] },

{ i:2, slug:'combinators', icon:'branch', title:'Combinators — descendant, child, adjacent, general sibling',
  hook:`Parivaar socho: **dada ji** ke andar **papa**, papa ke andar **bachche**. "Dada ji ke saare ghar waale" (bete, pote, sab) alag baat hai, aur "sirf seedhe bete" alag. Combinators batate hain ki **doosre element se rishta** kya hai.`,
  points:[
    `**Descendant (space):** [[nav a { }]] — nav ke **andar kahin bhi** (bachche, pote, parpote) ka har [[a]].`,
    `**Child ([[>]]):** [[ul > li { }]] — sirf **seedhe** bachche. Nested list ke andar wale [[li]] nahi.`,
    `**Adjacent sibling ([[+]]):** [[h2 + p { }]] — [[h2]] ke **turant baad** wala ek [[p]] (bhai jo bilkul agle number par ho).`,
    `**General sibling ([[~]]):** [[h2 ~ p { }]] — [[h2]] ke baad aane wale **saare** [[p]] jo usi parent ke andar hon.`,
    `Yaad rakhne ka tareeka: space = poora khandaan, **>** = seedhe bachche, **+** = agla bhai, **~** = baaki saare chhote bhai.`],
  code:{demo:true, src:`<style>
  .menu li{list-style:none}
  .menu > li{font-weight:700}
  h3 + p{background:#e8fff7;padding:4px}
  h3 ~ p{color:#006b4f}
</style>
<ul class="menu"><li>Ghar<ul><li>Rasoi</li></ul></li></ul>
<h3>Title</h3>
<p>Turant agla (+)</p>
<p>Doosra (~ se)</p>`, note:`"Ghar" bold hai par andar wala "Rasoi" nahi — kyunki [[>]] sirf seedhe bachche pakadta hai.`},
  mistakes:[`Descendant (space) aur child ([[>]]) me confuse hona — nested lists me bahut galti hoti hai.`, `Bahut lambi chain likhna ([[div div ul li a span]]) — class se seedha pakdo.`],
  quiz:[{q:`[[h2 + p]] kaunse paragraph ko pakadta hai?`, a:`Sirf wo ek [[p]] jo [[h2]] ke **bilkul turant baad** aaya ho.`}],
  recap:`Space = andar kahin bhi, [[>]] = seedhe bachche, [[+]] = agla bhai, [[~]] = saare aage ke bhai.`,
  can:[`Element ke rishte se selector likh sakte ho`] },

{ i:3, slug:'pseudo-classes', icon:'pointer', title:'Pseudo-classes — :hover, :focus, :nth-child, :not(), :is(), :has() ...',
  hook:`TV ke **remote** par button dabate hi screen ka haal badalta hai. Pseudo-class bhi "haal" par style lagati hai: mouse upar aaya (**hover**), keyboard se chuna gaya (**focus**), ya wo list ka **teesra** item hai. Element wahi, par uski **halat** alag.`,
  points:[
    `**User ke haal:** [[:hover]] (mouse upar), [[:focus]] (focus mila), [[:active]] (dabaa hua), [[:visited]] (link pehle khola ja chuka — privacy ki wajah se sirf rang badal sakte ho).`,
    `**Position:** [[:first-child]], [[:last-child]], [[:nth-child(2)]], [[:nth-child(odd)]], [[:nth-child(3n)]] (har teesra) — sab bachchon me ginti. [[:nth-of-type()]] sirf us **tag type** me ginta hai.`,
    `**Logic:** [[:not(.done)]] — jo done nahi. [[:is(h1,h2,h3)]] — kisi ek se match (chhota code). [[:where()]] — [[:is()]] jaisa par **specificity zero** (aasani se override).`,
    `**:has()** — "parent selector": [[.card:has(img)]] = jis card ke andar photo ho. [[form:has(:invalid)]] = jis form me galat field ho.`,
    `Keyboard users ke liye [[:hover]] ke saath [[:focus-visible]] bhi lagao (Stage 1.1 me dekha).`],
  code:{demo:true, src:`<style>
  li{padding:6px;list-style:none}
  li:nth-child(odd){background:#eef6ff}
  li:last-child{font-weight:700}
  li:not(.done):hover{background:#fff3cd}
  .done{text-decoration:line-through;color:gray}
  a:hover,a:focus-visible{outline:3px solid #f4a942}
  .box:has(b){border:2px solid #3de8b0;padding:6px}
</style>
<ul><li>Aata</li><li class="done">Dal</li><li>Chai</li></ul>
<a href="#">Hover/Tab karo</a>
<div class="box"><b>Ismein bold hai</b></div>
<div class="box">Isme nahi</div>`, note:`Preview ke andar mouse le jao aur Tab dabao.`},
  mistakes:[`Link ke liye order bhool jana: **LVHA** — [[:link]], [[:visited]], [[:hover]], [[:active]] isi order me likho.`, `Sirf [[:hover]] par important kaam rakhna — touch aur keyboard par hover hota hi nahi.`],
  quiz:[{q:`List ke har dusre item ko rang dena ho to?`, a:`[[li:nth-child(even)]] (ya [[2n]]).`}],
  recap:`Haal ([[:hover]]), jagah ([[:nth-child]]), logic ([[:not :is :where :has]]).`,
  can:[`Hover, zebra-stripe, aur "jis me ye ho" wale styles bana sakte ho`] },

{ i:4, slug:'pseudo-elements', icon:'sparkles', title:'Pseudo-elements — ::before, ::after, ::placeholder, ::selection ...',
  hook:`Shaadi ke card par **chhapa hua border ya bindi** HTML me nahi likhi hoti, par design ka hissa dikhti hai. Pseudo-element aisa hi hai: HTML me kuch likhe bina CSS se **element ka koi hissa** ya **nayi sajawati cheez** banana. Do colon [[::]] se likhte hain.`,
  points:[
    `[[::before]] / [[::after]] — element ke andar sabse pehle/baad ek nakli element. **[[content]] likhna zaroori** hai (khaali ho to bhi [[content:""]]). Icons, quotes, badge, decorations ke liye.`,
    `[[::placeholder]] — input ke hint text ka rang. [[::selection]] — user jab text select kare to uska highlight rang.`,
    `[[::marker]] — list ke bullet/number ka rang ya size.`,
    `[[::first-letter]] — pehla akshar (drop-cap, akhbaar jaisa). [[::first-line]] — paragraph ki pehli line.`,
    `Pseudo-class (**:**) = element ki halat. Pseudo-element (**::**) = element ka hissa ya nakli hissa.`,
    `Dhyan: [[content]] ka text screen reader kabhi bolta hai, kabhi nahi — zaroori jaankari hamesha asli HTML me rakho.`],
  code:{demo:true, src:`<style>
  .q::before{content:"“";font-size:2em;color:#3de8b0}
  .q::after{content:"”";font-size:2em;color:#3de8b0}
  p::first-letter{font-size:2.2em;font-weight:700;color:tomato}
  li::marker{color:#f4a942}
  input::placeholder{color:#999;font-style:italic}
  ::selection{background:#3de8b0;color:#000}
</style>
<p class="q">Seekhte raho</p>
<p>Namaste, pehla akshar bada hai. Isse select karke dekho.</p>
<ul><li>Chai</li></ul>
<input placeholder="Naam likho">`},
  mistakes:[`[[::before]] me [[content]] likhna bhool jana — kuch nahi dikhta.`, `Zaroori text ya icon ka matlab sirf [[content]] me daalna (screen reader/search ko nahi milta).`],
  quiz:[{q:`[[:hover]] aur [[::before]] me bunyaadi fark?`, a:`[[:hover]] element ki **halat** hai (single colon); [[::before]] ek **nakli hissa** banata hai (double colon).`}],
  recap:`[[::before/::after]] + [[content]], aur placeholder/selection/marker/first-letter se chhoti-chhoti sajawat.`,
  can:[`HTML badle bina quotes, badge aur drop-cap bana sakte ho`] },

{ i:5, slug:'cascade', icon:'layers', title:'Cascade — order, specificity, importance — the full algorithm',
  hook:`Ghar me **teen log** alag-alag hukm dein: papa bolen "TV band", mummy bolein "TV chalao", dada ji bolein "Abhi band!". Kiski chalegi? Browser ke paas ek poora **niyam-kitab** hai (cascade) jisse wo har CSS property ka vijeta chunta hai.`,
  points:[
    `Jab ek element par ek hi property ke kai rule lagein, browser **is order me** dekhta hai: (1) **Importance** — [[!important]] sabse upar; (2) **Layers** ([[@layer]], aage seekhoge); (3) **Specificity** — kitna "khaas" selector; (4) **Order** — baad me likha hua jeetta hai.`,
    `**Specificity ginti** (inline, ID, class, element): [[p]] = (0,0,0,1) ; [[.card]] = (0,0,1,0) ; [[#logo]] = (0,1,0,0) ; inline [[style=""]] = sabse zyada. [[.card p]] = (0,0,1,1). Pehle bade number ko dekho — 1 ID kisi bhi classes ke dher ko hara deta hai.`,
    `[[:where()]] ki specificity **0** hoti hai; [[:is()]] aur [[:not()]] apne sabse bhaari argument jitni.`,
    `**Order:** same specificity ho to **neeche wala** jeetta hai — isliye link states ka LVHA order matter karta hai.`,
    `Browser ka apna default CSS sabse kamzor hai; tumhara CSS usse upar. **[[!important]] ko aakhri hathiyaar** samjho — ek baar lagao to doosre ko bhi lagana padta hai (specificity-war).`],
  code:{demo:true, src:`<style>
  p{color:blue}            /* (0,0,0,1) */
  .t{color:green}          /* (0,0,1,0) */
  p.t{color:orange}        /* (0,0,1,1) jeet */
  #x{color:purple}         /* (0,1,0,0) */
  .t{color:red}            /* same as upar .t, par baad me */
</style>
<p>1. Sirf p</p>
<p class="t">2. p.t → orange</p>
<p class="t" id="x">3. #x → purple</p>
<p class="t" style="color:teal">4. inline → teal</p>`, note:`Har line ke naam me jawab likha hai. DevTools me Styles panel me kat-ti hui (strikethrough) lines dikhengi — wo haare hue rules hain.`},
  mistakes:[`Rule kaam nahi kar raha to turant [[!important]] laga dena — pehle DevTools me dekho kaun jeet raha hai.`, `Lambe selectors/ID se specificity itni badha dena ki baad me override nahi ho paata.`],
  quiz:[{q:`[[.a .b]] aur [[#c]] me kaun jeetega?`, a:`[[#c]] — kyunki ek ID (0,1,0,0) do classes (0,0,2,0) se bhaari hai.`}],
  recap:`Importance → layers → specificity → order. Class-based, chhote selectors rakho.`,
  can:[`Kisi bhi conflict me bata sakte ho kaun sa rule jeetega`, `DevTools se "kyun nahi chal raha" nikal sakte ho`] },

{ i:6, slug:'inheritance', icon:'users', title:'Inheritance — inherited vs non-inherited, inherit, initial, unset, revert',
  hook:`Bachche ko **maa-baap se aankhon ka rang** milta hai bina maange. Par **maa-baap ka phone** use nahi milta. CSS me bhi kuch properties **neeche bachchon tak apne aap utarti hain**, kuch nahi.`,
  points:[
    `**Inherit hone wali (aam taur par text wali):** [[color]], [[font-family]], [[font-size]], [[line-height]], [[text-align]], [[visibility]], [[cursor]]. [[body]] par font set karo → poore page par.`,
    `**Inherit nahi hoti (box wali):** [[margin]], [[padding]], [[border]], [[background]], [[width]], [[height]], [[display]], [[position]]. Parent ka border bachche me nahi aata.`,
    `[[inherit]] — "parent jaisa hi lo" (zabardasti). [[initial]] — CSS ka default maan (browser ka nahi). [[unset]] — inherit wali property ke liye inherit, baaki ke liye initial.`,
    `[[revert]] — browser ke default style par wapas jao (jaise [[<h1>]] ka default bada size). [[revert-layer]] — pichhli layer par.`,
    `Button/input par [[font-family: inherit]] lagana common hai — warna wo body ka font nahi lete.`],
  code:{demo:true, src:`<style>
  .parent{color:#0a7a5a;border:3px solid #0a7a5a;padding:8px;font-family:Georgia,serif}
  .child{background:#e8fff7;margin-top:6px}
  .force{border:inherit;margin-top:6px}
  button.f{font-family:inherit}
</style>
<div class="parent">Parent
  <div class="child">Child — color mila, border nahi</div>
  <div class="force">Child — border: inherit</div>
  <button class="f">Georgia me</button> <button>Default font</button>
</div>`},
  mistakes:[`Maan lena ki parent ka [[border]]/[[background]] bachche me aayega.`, `[[initial]] aur [[revert]] ko ek jaisa samajhna ([[initial]] CSS spec ka default; [[revert]] browser ka default).`],
  quiz:[{q:`[[body { color: navy }]] likhne par paragraph ka rang kyun badla?`, a:`Kyunki [[color]] ek **inherited property** hai — parent se bachchon tak utarti hai.`}],
  recap:`Text wali properties utarti hain, box wali nahi. [[inherit / initial / unset / revert]] se control.`,
  can:[`Pehle se bata sakte ho kaunsi property bachche me jayegi`] },

{ i:7, slug:'display', icon:'layout', title:'Display — block, inline, inline-block, none, contents, table',
  hook:`Bus me **seat** ka nazara socho: kuch log poori **bench** le lete hain (block), kuch sirf apni jagah jitni seat par baithte hain aur baaki log unke baghal me aa jaate hain (inline). [[display]] batata hai ki element **jagah kaise lega**.`,
  points:[
    `**block** — nayi line se shuru, poori chaudai leta hai; [[width]]/[[height]]/margin sab maanta hai. ([[div]], [[p]], [[h1]], [[ul]]).`,
    `**inline** — text ki line ke saath bahta hai; [[width]]/[[height]] **nahi** maanta; upar-neeche ka margin kaam nahi karta. ([[span]], [[a]], [[strong]]).`,
    `**inline-block** — line me bahta hai **par** [[width]]/[[height]]/padding poora maanta hai. Buttons jaisa.`,
    `**none** — element **gayab, jagah bhi nahi**. ([[visibility:hidden]] chhupata hai par jagah rakhta hai.) Screen reader bhi chhod deta hai.`,
    `**contents** — apna dabba hata do, sirf bachche rakho (wrapper ko layout se hata dena). **table / table-cell** — table jaisa behaviour bina table tag ke (aaj kam, par vertical-centering ke purane tareeke me dikhta hai).`,
    `**flex** aur **grid** — aage ke chapters me; ye bachchon ka layout badal dete hain.`],
  code:{demo:true, src:`<style>
  .b,.i,.ib{background:#e8fff7;border:1px dashed #0a7a5a;padding:4px;margin:4px;width:120px}
  .b{display:block}
  .i{display:inline}
  .ib{display:inline-block}
  .gone{display:none}
</style>
<span class="b">block</span><span class="b">block</span>
<span class="i">inline (width nahi)</span><span class="i">inline</span><br>
<span class="ib">inline-block</span><span class="ib">inline-block</span>
<span class="gone">Main dikhta hi nahi</span>`},
  mistakes:[`[[span]] par [[width]] lagana aur kaam na karne par ghabrana (inline hai).`, `Content chhupane ko [[display:none]] aur [[visibility:hidden]] ko ek samajhna.`],
  quiz:[{q:`Inline element par [[margin-top]] kyun nahi lagta?`, a:`Inline element line ka hissa hota hai; upar-neeche ka margin/width/height ignore hota hai. [[inline-block]] kar do.`}],
  recap:`block = poori bench, inline = line me, inline-block = line me par size maanta, none = gayab.`,
  can:[`Sahi [[display]] chunke element ko behave karwa sakte ho`] },

{ i:8, slug:'positioning', icon:'move', title:'Positioning — static, relative, absolute, fixed, sticky',
  hook:`Dukaan ka board socho: kuch **dukaan ke andar** hi apni jagah par hote hain (static), kuch **apni jagah se thoda khisak** jaate hain (relative), kuch **dukaan ke malik ke hisaab se** kone me chipak jaate hain (absolute), aur kuch **sadak par gaadi jaisa** screen ke saath hamesha dikhte hain (fixed).`,
  points:[
    `**static** — default. [[top/left]] kuch nahi karte.`,
    `**relative** — apni **asli jagah** se khisakta hai; baaki elements ko lagta hai ye wahin hai (jagah bachi rehti hai). Sabse zyada kaam: absolute bachche ka "anchor" banana.`,
    `**absolute** — normal flow se **nikal jaata hai**; sabse paas ke **positioned parent** (jis par relative/absolute/fixed/sticky ho) ke hisaab se [[top/right/bottom/left]]. Aisa parent na mile to page ke hisaab se.`,
    `**fixed** — **screen (viewport)** ke hisaab se, scroll par bhi wahin. Header/chat button.`,
    `**sticky** — normal tak flow me, phir [[top:0]] par pahunchte hi **chipak** jata hai. (Parent ke andar hi chipakta hai; parent par [[overflow]] ho to kaam na kare.)`,
    `Pattern: parent [[position:relative]] + bachcha [[position:absolute; top:8px; right:8px]] = card ke kone me badge.`],
  code:{demo:true, src:`<style>
  .card{position:relative;width:180px;height:90px;border:2px solid #0a7a5a;padding:8px;margin:20px 0}
  .badge{position:absolute;top:-10px;right:-10px;background:tomato;color:#fff;border-radius:99px;padding:2px 10px;font-size:.8rem}
  .rel{position:relative;left:30px;background:#fff3cd;display:inline-block}
</style>
<div class="card">Card<span class="badge">New</span></div>
<span class="rel">relative: 30px khisaka</span>`, note:`Badge ka parent [[.card]] [[relative]] hai, isliye absolute badge card ke kone se naapta hai.`},
  mistakes:[`Parent par [[position:relative]] lagana bhool jana — absolute bachcha poore page ke kone me chala jata hai.`, `[[position:absolute]] se poora layout banana (flex/grid behtar).`],
  quiz:[{q:`Absolute element kis cheez ke hisaab se position hota hai?`, a:`Sabse paas ke **positioned ancestor** ([[static]] ke alawa koi bhi) ke hisaab se.`}],
  recap:`relative = anchor, absolute = anchor ke andar, fixed = screen par, sticky = scroll par chipkna.`,
  can:[`Badge, sticky header aur floating button bana sakte ho`] },
];

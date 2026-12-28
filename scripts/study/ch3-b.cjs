// Stage 1.2 · Chapter c1-2-1 (CSS Core) · topics 9-17
module.exports = [
{ i:9, slug:'z-index-and-stacking-contexts', icon:'copy', title:'z-index and stacking contexts — what creates a new stacking context',
  hook:`Mez par **kagaz ki parat** rakhi hain. Upar wali parat neeche wali ko dhak leti hai. [[z-index]] batata hai kaun si parat upar rahegi. Par ek **file-folder** (stacking context) ke andar ki parton ka apna alag order hota hai — folder ke bahar ki parat se unka muqabla nahi hota.`,
  points:[
    `[[z-index]] sirf **positioned** elements par ([[relative/absolute/fixed/sticky]]) aur **flex/grid ke bachchon** par kaam karta hai. Bada number = upar. Negative bhi chalta hai.`,
    `**Stacking context** = ek nayi "parat-group". Uske andar ke saare [[z-index]] us group ke andar hi tay hote hain. Group ka apna darja uske parent group me tay hota hai.`,
    `Naya context banata hai: root ([[html]]); positioned element + [[z-index]] (auto ke alawa); [[opacity]] < 1; [[transform]], [[filter]], [[perspective]] (none ke alawa); [[isolation: isolate]]; [[position: fixed/sticky]]; flex/grid bachche + z-index.`,
    `Isliye "mera z-index 99999 hai par phir bhi neeche hai" wali dikkat hoti hai: tumhara element ek **neeche wale folder** ke andar fasa hai.`,
    `Fix: pehle dekho kaun sa parent context bana raha hai; ya [[isolation:isolate]] se jaan-boojh kar chhota folder banao; z-index ka chhota scale rakho (1, 10, 100) aur CSS variables me naam do.`],
  code:{demo:true, src:`<style>
  .wrap{position:relative;height:130px}
  .box{position:absolute;width:110px;height:70px;color:#fff;padding:6px;font-weight:700}
  .a{left:10px;top:10px;background:#0a7a5a;z-index:1}
  .b{left:60px;top:40px;background:tomato;z-index:2}
  .c{left:110px;top:70px;background:#5b21b6;z-index:0}
</style>
<div class="wrap">
  <div class="box a">A z:1</div>
  <div class="box b">B z:2</div>
  <div class="box c">C z:0</div>
</div>`, note:`Number badla ke dekho: B sabse upar kyunki sabse bada z-index.`},
  mistakes:[`Bina [[position]] ke [[z-index]] lagana (static par kaam nahi).`, `Har bar bada number badhate jana — asli wajah parent ka stacking context hota hai.`],
  quiz:[{q:`[[opacity:.9]] wale parent ke andar ka z-index bahar ke elements se muqabla kyun nahi kar pata?`, a:`Kyunki [[opacity]] < 1 ek **naya stacking context** banata hai, bachche us group ke andar hi band ho jaate hain.`}],
  recap:`z-index sirf positioned/flex-grid bachchon par; naya context banane wali cheezein yaad rakho.`,
  can:[`"z-index kaam nahi kar raha" ki asli wajah DevTools se dhoondh sakte ho`] },

{ i:10, slug:'css-units', icon:'ruler', title:'CSS units — px, %, em, rem, vw, vh, vmin, vmax, ch, ex, svh, dvh',
  hook:`Kapde ka size alag-alag tarah se batate hain: **inch** (fixed), "kamar ka **aadha**" (hisse me), "mere **haath ki lambai**" (apne hisaab se). CSS units bhi teen tarah ke hain: **fixed**, **parent ke hisaab se**, aur **screen ke hisaab se**.`,
  points:[
    `**px** — fixed pixel. Border, shadow jaisi cheezon ke liye theek. Text ke liye user ki font-setting nahi maanta.`,
    `**%** — parent ke hisaab se (width ke liye parent ki width; height ke liye parent ki height).`,
    `**em** — **us element ke** font-size ka multiple (padding me 1em = us element ka font-size). Nesting me gunaa hote jaate hain! **rem** — **root ([[html]])** ke font-size ka multiple (default 16px). Font aur spacing ke liye sabse safe — user zoom/font-setting ka samman.`,
    `**vw / vh** — viewport ka 1% (chaudai / unchai). **vmin / vmax** — dono me se chhota / bada. **ch** — "0" akshar ki chaudai (text-column width: [[max-width:65ch]]). **ex** — chhote "x" ki unchai.`,
    `Mobile par [[100vh]] address-bar ki wajah se kata hua dikhta hai. **svh** (small viewport — bar dikhte hue), **lvh** (large), **dvh** (dynamic — bar ke saath badalta hai). Full-screen section ke liye [[min-height:100dvh]].`,
    `Thumb-rule: font/spacing = **rem**, layout width = **% / fr / ch**, bade section = **vh/dvh**, chhoti decoration = **px**.`],
  code:{demo:true, src:`<style>
  html{font-size:16px}
  .r{font-size:1.5rem}
  .e1{font-size:1.5em}
  .e1 .e1{background:#fff3cd}   /* andar wala 1.5 x 1.5 = 2.25x */
  .p{max-width:30ch;border:1px dashed gray}
  .w{width:50%;background:#e8fff7}
</style>
<p class="r">1.5rem — hamesha 24px</p>
<p class="e1">1.5em
  <span class="e1">andar wala aur bada</span></p>
<p class="p">ch unit se line ki lambai ~30 akshar tak rakhi hai, padhne me aasaan.</p>
<div class="w">50% width</div>`},
  mistakes:[`Poori site ko [[px]] me likhna — jinhe bada font chahiye unki setting bekaar ho jati hai.`, `Nested [[em]] ka gunaa hona bhool jana.`],
  quiz:[{q:`Mobile par full-screen section ke liye [[100vh]] ki jagah kaunsa unit behtar?`, a:`[[100dvh]] (ya [[svh]]) — kyunki [[vh]] browser ki address-bar ko ginta hi nahi.`}],
  recap:`rem = font/spacing, % = parent ka hissa, vw/vh/dvh = screen, ch = text ki lambai.`,
  can:[`Har jagah sahi unit chun sakte ho`] },

{ i:11, slug:'colors', icon:'palette', title:'Colors — hex, rgb(), hsl(), hwb(), CSS variables, color-mix()',
  hook:`Rang milane wala dukaandaar paint ke dabbe me **thoda laal, thoda safed** milake naya rang banata hai. CSS me bhi rang likhne ke kai tareeke hain — sab ek hi rang ko alag bhasha me batate hain.`,
  points:[
    `**Naam:** [[red]], [[tomato]] (140+ naam). **Hex:** [[#3de8b0]] ya chhota [[#3eb]]; [[#3de8b080]] = 8 digit me aakhri do digit transparency.`,
    `**rgb():** [[rgb(61 232 176)]] aur [[rgb(61 232 176 / 50%)]] — laal, hara, neela (0–255). Purana [[rgba()]] bhi chalta hai.`,
    `**hsl():** [[hsl(160 80% 56%)]] — **Hue** (0–360 rang-chakra), **Saturation** (gehraai), **Lightness** (halka-gehra). Rang ko halka/gehra karna sabse aasaan yahi. [[hsla()]] = alpha ke saath.`,
    `**hwb():** [[hwb(160 20% 10%)]] — Hue + kitna **safed** + kitna **kaala** milana hai. Rang ki "tint/shade" sochne ke liye.`,
    `**CSS variables:** [[--accent:#3de8b0]] likho, [[color:var(--accent)]] se use karo — ek jagah badlo, poori site badle.`,
    `**color-mix():** [[color-mix(in srgb, #3de8b0 70%, black)]] — do rang milao (hover ka gehra rang bina naya hex dhoondhe). [[currentColor]] = text ka maujooda rang (icons ke liye).`],
  code:{demo:true, src:`<style>
  :root{--accent:#0a7a5a}
  .s div{display:inline-block;width:70px;height:46px;margin:3px;color:#fff;font-size:.7rem;padding:3px}
</style>
<div class="s">
  <div style="background:#0a7a5a">hex</div>
  <div style="background:rgb(10 122 90 / 50%)">rgb/50%</div>
  <div style="background:hsl(160 85% 26%)">hsl</div>
  <div style="background:hwb(160 4% 52%)">hwb</div>
  <div style="background:color-mix(in srgb, var(--accent) 60%, black)">mix</div>
</div>`},
  mistakes:[`Har jagah alag-alag hex copy karna — variables use karo.`, `Text aur background ka contrast na jaanchna (Stage 1.1 ka contrast topic yaad karo: AA = 4.5:1).`],
  quiz:[{q:`Ek rang ko halka karna ho to [[hsl]] me kya badlenge?`, a:`**Lightness** (teesri value) badhayenge.`}],
  recap:`Hex/rgb/hsl/hwb sab rang batate hain; variables + color-mix() se rang system banao.`,
  can:[`Rang-palette variables me bana sakte ho`] },

{ i:12, slug:'typography', icon:'type', title:'Typography — font-family, font-size, font-weight, line-height, letter-spacing ...',
  hook:`Kitaab ka **chhapai-style** padhne ko aasaan ya mushkil bana deta hai. Akhbaar ka chhota tight text vs bachchon ki kitaab ka bada khula text — dono padhne ka anubhav alag. Typography wahi **chhapai ki kala** hai.`,
  points:[
    `[[font-family: "Inter", system-ui, sans-serif]] — pehla font na mile to agla. Aakhir me generic ([[serif]], [[sans-serif]], [[monospace]]) zaroor do.`,
    `[[font-size]] — **rem** me. [[font-weight]] — 100 se 900 ([[400]] normal, [[700]] bold).`,
    `[[line-height]] — line ki unchai; **bina unit ke** likho: [[1.6]] (font-size ka 1.6 guna). Paragraph ke liye 1.5–1.7 achha.`,
    `[[letter-spacing]] — aksharon ke beech ki doori (uppercase heading me thoda badhao). [[word-spacing]] — shabdon ke beech.`,
    `[[text-transform]] — [[uppercase]], [[lowercase]], [[capitalize]] (HTML bina badle).`,
    `Google Fonts load karna ho to [[font-display: swap]] aur sirf zaroori weights lo — speed ke liye.`],
  code:{demo:true, src:`<style>
  .t{font-family:Georgia,serif;font-size:1.1rem;line-height:1.7;max-width:34ch}
  h4{font-family:system-ui,sans-serif;text-transform:uppercase;letter-spacing:.12em;font-weight:800;margin:0 0 6px}
  .tight{line-height:1}
</style>
<h4>Padhai ka tareeka</h4>
<p class="t">Is paragraph ki line-height 1.7 hai, isliye aankhon ko aaram milta hai.</p>
<p class="t tight">Is paragraph ki line-height 1 hai, lines chipki hui lag rahi hain, padhna thakaata hai.</p>`},
  mistakes:[`[[line-height:20px]] jaisa fixed likhna — font badhe to lines takrati hain. Unitless rakho.`, `Bahut saare fonts/weights load karna (page dheema).`],
  quiz:[{q:`[[line-height:1.6]] me unit kyun nahi likhte?`, a:`Taaki bachchon ke font-size ke hisaab se wo khud scale ho jaye.`}],
  recap:`family (fallback ke saath), rem size, unitless line-height, spacing, transform.`,
  can:[`Padhne me aasaan typography set kar sakte ho`] },

{ i:13, slug:'text-properties', icon:'alignLeft', title:'Text properties — ellipsis, white-space, text-decoration, text-shadow, writing-mode',
  hook:`Chitthi likhte waqt kabhi **kagaz kam pad jata** hai (kata hua "..."), kabhi shabd **underline** karte ho. CSS ke text properties wahi chhote-chhote kaam sambhalte hain — text ko kaatna, rokna, sajana.`,
  points:[
    `**Ellipsis (...)** teen cheezein saath chahiye: [[overflow:hidden; white-space:nowrap; text-overflow:ellipsis]] (ek line kat ke "..."). Kai lines ke liye [[-webkit-line-clamp: 3]].`,
    `**white-space:** [[normal]] (jitne spaces utne ek), [[nowrap]] (line mat todo), [[pre]] (jaisa likha waisa), [[pre-wrap]] (spaces rakho par line todo).`,
    `**text-decoration:** [[underline]], [[line-through]], [[none]]; [[text-decoration-color]], [[text-underline-offset: 3px]], [[text-decoration-style: wavy]].`,
    `**text-shadow:** [[text-shadow: 2px 2px 4px rgba(0,0,0,.4)]] (x, y, blur, rang) — chhoti si chhaya.`,
    `**direction / writing-mode:** [[direction: rtl]] (Urdu/Arabic jaisi right-to-left), [[writing-mode: vertical-rl]] (khadi likhawat — East-Asian). Sidebar ke vertical labels ke liye bhi use hota hai.`,
    `Bhi: [[text-align]] (left/center/right/justify), [[text-indent]], [[word-break]], [[overflow-wrap:anywhere]] (lambe URL ko todne ke liye).`],
  code:{demo:true, src:`<style>
  .e{width:160px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;border:1px dashed gray}
  .c{width:160px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
  .u{text-decoration:underline wavy tomato;text-underline-offset:4px}
  .s{font-size:1.6rem;font-weight:800;text-shadow:2px 2px 0 #3de8b0}
  .v{writing-mode:vertical-rl;border:1px solid gray;padding:4px;display:inline-block}
</style>
<div class="e">Bahut lamba ek line ka text jo kat jayega</div>
<div class="c">Ye text sirf do lines tak dikhega, uske baad teen dot lag jayenge aur baaki chhup jayega yaar.</div>
<span class="u">Wavy underline</span> <span class="s">Shadow</span> <span class="v">Khada</span>`},
  mistakes:[`Ellipsis me teeno properties na likhna — "..." nahi aata.`, `Link ka underline hataa dena — pata hi nahi chalta ki wo link hai (accessibility).`],
  quiz:[{q:`Ek line ka text kat ke "..." dikhane ke teen CSS?`, a:`[[overflow:hidden]], [[white-space:nowrap]], [[text-overflow:ellipsis]].`}],
  recap:`Ellipsis ke teen niyam, white-space ke maan, decoration, shadow, writing-mode.`,
  can:[`Card title ko "..." se kaat sakte ho`] },

{ i:14, slug:'backgrounds', icon:'image', title:'Backgrounds — color, image, gradient, size, position, blend-mode',
  hook:`Deewar par **rang** karte ho, phir **wallpaper** lagate ho, kabhi **rangeen roshni** ki jhalar. Background wahi deewar hai — rang, photo ya gradient, jo bhi element ke peeche rahe.`,
  points:[
    `[[background-color]], [[background-image: url(photo.jpg)]]. Kai images ek saath: comma se (pehli sabse upar).`,
    `**Gradient** (khud-ban image, koi file nahi): [[linear-gradient(135deg, #3de8b0, #5ba4f5)]]; [[radial-gradient(circle, ...)]] (kendra se); [[conic-gradient(red, yellow, green, red)]] (ghadi jaisa chakra — pie chart).`,
    `[[background-size]] — [[cover]] (poora dhako, thoda kat sakta hai), [[contain]] (poori dikhao, khaali jagah ho sakti), ya [[50px 50px]]. [[background-repeat: no-repeat]].`,
    `[[background-position: center top]] — photo ka kaun sa hissa dikhe. [[background-attachment: fixed]] — parallax jaisa.`,
    `[[background-blend-mode: multiply]] — background ki parton ko aapas me milana. Shorthand: [[background: url() center/cover no-repeat]] (position/size ke beech [[/]]).`,
    `Dhyan: text ke peeche photo ho to **contrast** check karo — upar halka kaala gradient overlay laga do.`],
  code:{demo:true, src:`<style>
  .g{height:70px;color:#fff;font-weight:800;padding:8px;margin-bottom:8px}
  .lin{background:linear-gradient(135deg,#3de8b0,#5ba4f5)}
  .rad{background:radial-gradient(circle at 30% 30%,#f4a942,#c0392b)}
  .con{width:90px;height:90px;border-radius:50%;background:conic-gradient(#3de8b0 0 40%,#f4a942 0 70%,#5ba4f5 0)}
  .stripe{background:repeating-linear-gradient(45deg,#eee 0 10px,#fff 10px 20px);color:#222}
</style>
<div class="g lin">linear</div><div class="g rad">radial</div>
<div class="con"></div><div class="g stripe">stripes</div>`},
  mistakes:[`[[background-size:cover]] aur [[contain]] ko ulta samajhna.`, `Text ke peeche photo bina overlay ke rakh dena (padhna mushkil).`],
  quiz:[{q:`Pie chart jaisa gola bina photo ke banana ho to?`, a:`[[conic-gradient]] + [[border-radius:50%]].`}],
  recap:`color, image, gradient (linear/radial/conic), size, position, blend.`,
  can:[`Hero banner aur pie-jaisa chakra gradient se bana sakte ho`] },

{ i:15, slug:'borders', icon:'frame', title:'Borders — shorthand, border-radius, border-image, outline',
  hook:`Photo-frame socho: **moti lakdi** ka, **gol kone** wala, ya **sunehri designer** frame. Border wahi frame hai. Aur **outline** ek aisi roshni hai jo frame ke bahar chamakti hai par **jagah nahi ghergi**.`,
  points:[
    `**Shorthand:** [[border: 2px solid #3de8b0]] = width + style + color. Style ke bina border dikhta hi nahi. Styles: [[solid, dashed, dotted, double, none]].`,
    `Ek taraf: [[border-bottom: 3px solid]]. Alag-alag: [[border-width: 1px 2px 3px 4px]].`,
    `**border-radius:** [[8px]] gol kone; [[50%]] gola/ellipse; [[999px]] "pill" button; [[10px 0 10px 0]] alag-alag kone.`,
    `**border-image:** border me image/gradient lagao: [[border-image: linear-gradient(45deg,#3de8b0,#5ba4f5) 1]] (dhyan: border-image ke saath border-radius ka asar nahi dikhta).`,
    `**outline:** [[outline: 3px solid orange; outline-offset: 3px]] — **layout nahi badalta**, element ki jagah nahi leta. Isliye focus ring ke liye sahi. ([[outline:none]] mat karo — Stage 1.1).`,
    `Border box ka hissa hai — [[border-box]] hone par width me ginti hota hai.`],
  code:{demo:true, src:`<style>
  .b{display:inline-block;padding:10px 14px;margin:6px;background:#fff}
  .solid{border:3px solid #0a7a5a}
  .dash{border:3px dashed tomato;border-radius:12px}
  .pill{border:2px solid #5b21b6;border-radius:999px}
  .circle{width:60px;height:60px;border-radius:50%;border:4px double #0a7a5a;padding:0;text-align:center;line-height:52px}
  .grad{border:4px solid transparent;border-image:linear-gradient(45deg,#3de8b0,#5ba4f5) 1}
  .out{outline:3px solid #f4a942;outline-offset:4px}
</style>
<span class="b solid">solid</span><span class="b dash">dashed</span><span class="b pill">pill</span>
<span class="b circle">O</span><span class="b grad">gradient</span><span class="b out">outline</span>`},
  mistakes:[`[[border:2px #333]] likhna (style bhool gaye) — kuch nahi dikhta.`, `Focus indicator ke liye border use karna (layout hil jata hai) — outline use karo.`],
  quiz:[{q:`Border aur outline me sabse bada fark?`, a:`Outline element ki jagah nahi leta, layout nahi badalta; border box ka hissa hai.`}],
  recap:`border shorthand, radius se gol, border-image se designer, outline = bina jagah ghere.`,
  can:[`Pill button, circle avatar aur focus outline bana sakte ho`] },

{ i:16, slug:'box-shadow-and-text-shadow', icon:'droplet', title:'Box-shadow and text-shadow — inset, multiple, colored shadows',
  hook:`Dhoop me rakhi cheez ki **chhaya** zameen par girti hai — jitni door, utni dhundhli. Shadow wahi chhaya hai. Ek hi element par **kai chhayein** (jaise Diwali me kai diyon ki) bhi laga sakte ho.`,
  points:[
    `**box-shadow:** [[x y blur spread color]] — [[0 4px 12px rgba(0,0,0,.25)]]. x = daayen, y = neeche, blur = dhundhlapan, spread = failaav.`,
    `**inset:** [[box-shadow: inset 0 2px 6px rgba(0,0,0,.3)]] — chhaya **andar** (dabaa hua button, input ka andaaz).`,
    `**Multiple:** comma se kai: [[0 1px 2px rgba(0,0,0,.2), 0 8px 24px rgba(0,0,0,.15)]] — real jaisi soft chhaya (pehle chhoti tez, phir badi halki).`,
    `**Coloured / glow:** [[0 0 20px #3de8b0]] — neon glow; [[0 10px 30px -10px #5ba4f5]] (negative spread se chhoti rangeen chhaya).`,
    `**text-shadow:** [[x y blur color]] (spread nahi hota). Outline jaisa effect ke liye 4 shadow chaaron taraf.`,
    `Shadow layout nahi badalti aur click area nahi badhati. Bahut zyada/bade shadow animate karna slow ho sakta hai.`],
  code:{demo:true, src:`<style>
  body{background:#f1f5f9}
  .c{display:inline-block;width:110px;height:64px;margin:12px;border-radius:12px;background:#fff;text-align:center;line-height:64px;font-weight:700}
  .soft{box-shadow:0 1px 2px rgba(0,0,0,.2),0 8px 24px rgba(0,0,0,.12)}
  .in{box-shadow:inset 0 3px 8px rgba(0,0,0,.3)}
  .glow{background:#07090f;color:#3de8b0;box-shadow:0 0 22px #3de8b0}
  .tx{font-size:1.6rem;font-weight:800;color:#fff;text-shadow:0 0 6px #5b21b6,0 0 14px #5b21b6;background:#1a1033;padding:6px 12px}
</style>
<div class="c soft">soft</div><div class="c in">inset</div><div class="c glow">glow</div><br>
<span class="tx">Neon text</span>`},
  mistakes:[`Ek hi kala, bahut kaala shadow ([[rgba(0,0,0,1)]]) laga dena — bhaari lagta hai.`, `Shadow se element ki jagah ghira hua samajhna — wo layout me nahi ginti.`],
  quiz:[{q:`Real jaisi soft shadow banane ka tareeka?`, a:`Kai layer: ek chhoti-tez aur ek badi-halki, comma se.`}],
  recap:`box-shadow: x y blur spread color; inset andar; kai layers; glow ke liye 0 0 blur.`,
  can:[`Card elevation aur glow button bana sakte ho`] },

{ i:17, slug:'css-custom-properties', icon:'variable', title:'CSS custom properties — declaring, using, updating with JS, fallback',
  hook:`Dukaan me **rate-list ka board** hota hai: dal ka rate ek jagah badlo, poori dukaan me badal jata hai. CSS variables wahi board hain — ek baar likho, kahin bhi use karo, ek jagah badlo to sab badle.`,
  points:[
    `**Declare:** naam [[--]] se shuru: [[:root { --accent: #3de8b0; --gap: 16px; }]] ([[:root]] = poora page).`,
    `**Use:** [[color: var(--accent)]]. **Fallback:** [[var(--accent, #333)]] — variable na mile to ye maan.`,
    `Ye **inherit** hote hain aur **scope** me chalte hain: kisi [[.card]] me [[--accent]] badlo to sirf us card ke bachchon par asar.`,
    `**Dark mode:** [[@media (prefers-color-scheme: dark){ :root{ --bg:#07090f; --fg:#e8edf5 } }]] — sirf variables badlo, baaki CSS wahi.`,
    `**JS se update:** [[el.style.setProperty("--accent","tomato")]], padhna: [[getComputedStyle(el).getPropertyValue("--accent")]] (JS Stage 1.3 me).`,
    `Sass variables compile hote hi chale jaate hain; CSS variables **browser me live** badalte hain — isliye theme/animation me kaam aate hain. Naam samajhne layak do: [[--color-primary]].`],
  code:{demo:true, src:`<style>
  :root{--accent:#0a7a5a;--gap:10px}
  .btn{background:var(--accent);color:#fff;border:0;border-radius:8px;padding:var(--gap) 18px;margin:4px}
  .alt{--accent:#5b21b6}
  .miss{background:var(--nope,#c0392b);color:#fff;padding:10px;margin:4px;display:inline-block;border-radius:8px}
</style>
<button class="btn">Default</button>
<button class="btn alt">--accent override</button>
<span class="miss">fallback #c0392b</span>`},
  mistakes:[`[[--accent]] ko bina [[var()]] ke seedha use karna.`, `Variable ko galat jagah (scope se baahar) declare karke "undefined" ka bug dekhna.`],
  quiz:[{q:`[[var(--x, blue)]] me [[blue]] kab use hota hai?`, a:`Jab [[--x]] define na ho — fallback maan ke roop me.`}],
  recap:`:root me declare, var() se use, scope me override, JS se live update.`,
  can:[`Ek theme (dark/light) sirf variables badal ke bana sakte ho`] },
];

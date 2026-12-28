// Stage 1.2 · Chapter c1-2-3 (CSS Grid — Complete Reference) · topics 0-12
module.exports = [
{ i:0, slug:'grid-concepts', icon:'grid', title:'Grid concepts — grid container, grid items, tracks, cells, areas, lines',
  hook:`School ki **graph copy** socho — seedhi aur aadi lakeeren, beech me chhote-chhote khaane. Tum kisi bhi cheez ko kisi bhi khaane me likh sakte ho, ya do-teen khaane milakar bada box bana sakte ho. CSS Grid wahi graph copy hai: **rows aur columns dono ek saath** — isliye ise **2-D layout** kehte hain. Flexbox ek line sambhalta hai; Grid poora naksha.`,
  points:[
    `**Grid container** = wo parent jis par [[display:grid]] lagaya (ya [[inline-grid]]). **Grid items** = uske **seedhe bachche** — flex jaisa hi niyam, grandchildren item nahi hote.`,
    `**Lines (rekhayein)** = jo seedhi-aadi lakeerein grid ko baantati hain. Ye **1 se number** hoti hain: 3 column ka grid = **4 vertical lines** (1, 2, 3, 4). Peeche se gino to [[-1]], [[-2]]...`,
    `**Track** = do lines ke beech ki **poori patti**. Column track = khadi patti, row track = aadi patti. Items ka size inhi tracks se tay hota hai.`,
    `**Cell** = ek row aur ek column ke milne ka **sabse chhota khaana** (graph copy ka ek box). **Area** = ek ya zyada cells ko mila ke bana **aayat** (rectangle) jaise header ya sidebar. Areas ko naam bhi de sakte ho.`,
    `**Gap (gutter)** = tracks ke beech ki khaali jagah. **Explicit grid** = jo tumne [[grid-template-columns/rows]] se likha; **implicit grid** = jo extra items aane par browser apne aap banata hai (alag topic me).`,
    `Items ko tum jagah na do to browser unhe **order me ek-ek cell me** rakhta jata hai (auto-placement). Kisi ko khaas jagah chahiye to [[grid-column]]/[[grid-row]] ya [[grid-area]] se bolo.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .g{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:60px 60px;gap:8px;padding:8px;border:2px dashed #888}
  .g div{display:grid;place-items:center;color:#fff;font-weight:700;border-radius:8px;background:#0a7a5a}
  .g div:nth-child(2){background:#5b21b6}
  .g div:nth-child(5){background:#c2410c}
</style>
<div class="g">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>`, note:`3 columns aur 2 rows = 6 cell. Lines: vertical 4, horizontal 3. Item khud-ba-khud ek-ek cell me baithte gaye.`},
  mistakes:[`Lines aur tracks ko ek samajhna. Line = lakeer (number wali); track = do lakeeron ke beech ki patti. Grid-column ke number lines ke hote hain, tracks ke nahi.`, `Sirf [[display:grid]] likh ke layout ki ummeed rakhna. Bina [[grid-template-columns]] ke ek hi column banta hai — items sab neeche-neeche aate hain.`],
  quiz:[{q:`4 column wale grid me kitni vertical lines hoti hain?`, a:`5 (column ki sankhya + 1). Lines 1 se 5 tak, aur peeche se [[-1]] aakhri line hai.`},{q:`Cell aur area me kya farak hai?`, a:`Cell = ek khaana (1 row x 1 column). Area = ek ya zyada cells ka rectangle, jaise header ya sidebar.`}],
  recap:`Container + items; lines (numbered) se tracks bante hain; cell sabse chhota khaana, area cells ka rectangle.`,
  can:[`Grid ki saari shabdavali (line, track, cell, area, gap) ek dost ko samjha sakte ho`, `Dekhkar bata sakte ho ki kisi grid me kitni lines aur cells hain`] },

{ i:1, slug:'grid-template-columns-rows', icon:'columns', title:'grid-template-columns/rows — fixed, fr, repeat(), auto',
  hook:`Naya makaan banate waqt naksha tay hota hai: kitne kamre, kaun sa kitna chaudaa. [[grid-template-columns]] aur [[grid-template-rows]] bhi wahi naksha hain — **tracks ki list** jisme har maan ek track ka size batata hai. Jitni cheezein likhi, utne tracks.`,
  points:[
    `[[grid-template-columns: 200px 1fr 100px]] — teen column: pehla pakka 200px, aakhri pakka 100px, beech wala **bachi saari jagah**. Space-separated list ke har maan = ek column.`,
    `**[[fr]]** (fraction) = free space ka hissa. [[1fr 2fr]] = bachi jagah 1:2. (Is unit par agla topic poora hai.) **[[auto]]** = content ke hisaab se, aur jagah bache to khinch bhi jata hai.`,
    `**[[repeat(count, size)]]** — dohrane ka shortcut: [[repeat(3, 1fr)]] = [[1fr 1fr 1fr]]. Patterns bhi: [[repeat(2, 100px 1fr)]] = [[100px 1fr 100px 1fr]].`,
    `[[grid-template-rows]] ka kaam wahi, row ke liye. Na likho to row ki unchai **content se** tay hoti hai (implicit rows, [[auto]]).`,
    `Pixel, percent, [[rem]], [[fr]], [[auto]], [[minmax()]] — sab mil sakte hain: [[250px 1fr]] sidebar-wala classic layout.`,
    `Shorthand: [[grid-template: rows / columns]] (slash ke pehle rows, baad me columns). Lines ko naam bhi de sakte ho, square brackets me: [[grid-template-columns: [side] 200px [main] 1fr]].`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .g{display:grid;gap:6px;margin-bottom:10px}
  .g div{background:#5b21b6;color:#fff;padding:8px;text-align:center;border-radius:6px}
  .a{grid-template-columns:repeat(3,1fr)}
  .b{grid-template-columns:120px 1fr}
  .c{grid-template-columns:1fr 2fr 1fr;grid-template-rows:40px 60px}
</style>
<div class="g a"><div>1fr</div><div>1fr</div><div>1fr</div></div>
<div class="g b"><div>120px</div><div>1fr</div></div>
<div class="g c"><div>1fr</div><div>2fr</div><div>1fr</div><div>row 2</div><div>row 2</div><div>row 2</div></div>`, note:`Pehla: teen barabar. Doosra: ek pakka + ek flexible. Teesra: 1:2:1 columns aur 40px/60px rows.`},
  mistakes:[`Columns ko comma se alag karna ([[200px, 1fr]]). Grid track list me **sirf space** hota hai, comma nahi.`, `Row-height ke liye [[grid-template-rows:1fr]] socha aur container ki height hi nahi di — [[fr]] ko baantne ke liye jagah chahiye.`],
  quiz:[{q:`[[grid-template-columns: repeat(4, 1fr)]] ka matlab?`, a:`4 barabar columns — [[1fr 1fr 1fr 1fr]].`}],
  recap:`Track list space se: [[200px 1fr]]; [[repeat()]] dohrata hai; rows na do to content se banti hain.`,
  can:[`Sidebar + content, ya N barabar column ka grid ek line me bana sakte ho`] },

{ i:2, slug:'fr-unit-auto-min-content-max-content-minmax', icon:'ruler', title:'fr unit, auto, min-content, max-content, minmax()',
  hook:`Tum chai ke saath snack baant rahe ho. Pehle kuch log ko **pakke** packets de diye (fixed size). Bacha hua jo saamaan hai wo baki sab me **ratio** se baantoge: yahi **fr** hai. Ab kisi ko \"itna to dena hi dena (**min**), par zyada ho to badhao (**max**)\" bolna hai — wo **minmax()**. Ye sab units Grid ke asli hathiyaar hain.`,
  points:[
    `**[[fr]]** — pehle fixed cheezein aur gap nikal do, jo bacha usme fr ke hisse baanto. [[1fr 2fr]] = ek-tihai aur do-tihai. Dhyan: [[1fr]] ka minimum size actually [[auto]] hota hai, isliye lamba content column ko khinch ke bahar nikal sakta hai. Fix: [[minmax(0, 1fr)]].`,
    `**[[auto]]** — content ke size se tay hota hai; baki jagah bachi ho to ye track **khinch bhi sakta hai**. Kam jagah me content ki **min-content** tak sikud jata hai.`,
    `**[[min-content]]** — sabse chhoti chaudai jisme content bina bahar nikle aa jaye (text me sabse lamba **shabd**). **[[max-content]]** — poora content bina line todey ek line me jitni jagah le (text poori ek line).`,
    `**[[minmax(min, max)]]** — track kam se kam [[min]], zyada se zyada [[max]]. [[minmax(200px, 1fr)]] = kam se kam 200px, jagah ho to barabar badho. [[minmax(0, 1fr)]] = sikud bhi sakta hai, bahar bhi nahi nikalta.`,
    `**[[fit-content(300px)]]** — content jitna, par 300px se zyada nahi. Card ke label jaisi cheezon ke liye kaam ka.`,
    `Thumb-rule: sidebar = [[240px]] ya [[minmax(200px, 280px)]]; content = [[1fr]] (ya [[minmax(0,1fr)]] agar andar lamba code/table ho); chhote labels = [[auto]] ya [[max-content]].`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .g{display:grid;gap:6px;margin:4px 0 10px}
  .g div{background:#0a7a5a;color:#fff;padding:6px;border-radius:6px;overflow:hidden}
  small{font:600 11px monospace;color:#555}
</style>
<small>auto 1fr</small>
<div class="g" style="grid-template-columns:auto 1fr"><div>Short</div><div>Baaki jagah</div></div>
<small>min-content 1fr</small>
<div class="g" style="grid-template-columns:min-content 1fr"><div>Lambe shabd ek ek line me</div><div>Baaki</div></div>
<small>max-content 1fr</small>
<div class="g" style="grid-template-columns:max-content 1fr"><div>Poora ek line me</div><div>Baaki</div></div>
<small>minmax(80px, 1fr) x 3</small>
<div class="g" style="grid-template-columns:repeat(3,minmax(80px,1fr))"><div>A</div><div>B</div><div>C</div></div>`, note:`Pehle column ko dekho: min-content me text kitni lines me toot gaya aur max-content me ek line me.`},
  mistakes:[`[[1fr 1fr]] socha ki hamesha barabar rahenge. Lambe content (code, long URL) se column bada ho jata hai; [[minmax(0,1fr)]] lagao.`, `[[min-content]] aur [[max-content]] ko ulta samajhna. Min = sabse tangi, max = sabse khuli (ek line).`],
  quiz:[{q:`[[minmax(200px, 1fr)]] ka matlab ek line me?`, a:`Track kam se kam 200px rahega, aur jagah ho to bachi jagah me barabar badhega.`}],
  recap:`fr = bachi jagah ka hissa; auto = content; min/max-content = sabse tang / sabse khuli; minmax() = hadd ke beech.`,
  can:[`Sidebar pakka aur content flexible grid bana sakte ho`, `Overflow karne wale [[1fr]] ko [[minmax(0,1fr)]] se thik kar sakte ho`] },

{ i:3, slug:'auto-fill-vs-auto-fit', icon:'maximize', title:'auto-fill vs auto-fit — responsive grids without media queries',
  hook:`Maan lo ek bazaar ki gali me tum thele (columns) lagwate ho. Do alag niyam hain. **auto-fill**: \"jitne thele **aa sakte hain** utni jagah **bana ke rakho**, bhale khaali rahein.\" **auto-fit**: \"jitne thele **aaye hain** unhi ko poori gali baant do, khaali jagah **gayab**.\" Dono se **bina media query** ke responsive grid banta hai.`,
  points:[
    `Dono [[repeat()]] ke andar likhte hain: [[repeat(auto-fill, minmax(200px, 1fr))]] ya [[repeat(auto-fit, minmax(200px, 1fr))]]. Browser container ki chaudai dekh ke **kitne column fit hote hain** khud tay karta hai.`,
    `[[minmax(200px, 1fr)]] ka matlab: har column kam se kam 200px; jagah bache to barabar badho. Container chhota ho to column kam ho jaate hain — media query ki zaroorat nahi.`,
    `**[[auto-fill]]** — jitne column fit hon utne **track banata hai**, items kam hon to **khaali tracks bache rehte hain** (items badhte nahi, left me chipke rehte hain).`,
    `**[[auto-fit]]** — wahi, par **khaali tracks 0px me collapse** ho jaate hain, to jo items hain wo **poori chaudai tak khinch** jaate hain.`,
    `Fark tabhi dikhta hai jab **items kam** ho (ek row bharne layak bhi nahi). Items ki sankhya kaafi ho to dono ek jaise dikhte hain.`,
    `Chhoti screen par bahar na nikle iske liye: [[minmax(min(200px, 100%), 1fr)]]. Rule of thumb: **cards ka grid = auto-fill** (jagah banti rahe, items fool na jayein) ya **auto-fit** (items phailein) — design par depend karta hai.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .g{display:grid;gap:8px;margin:4px 0 12px;border:2px dashed #888;padding:6px}
  .g div{background:#5b21b6;color:#fff;padding:12px 4px;text-align:center;border-radius:6px}
  .fill{grid-template-columns:repeat(auto-fill,minmax(90px,1fr))}
  .fit{grid-template-columns:repeat(auto-fit,minmax(90px,1fr))}
  small{font:600 11px monospace;color:#555}
</style>
<small>auto-fill — khaali tracks bache</small>
<div class="g fill"><div>1</div><div>2</div></div>
<small>auto-fit — items phail gaye</small>
<div class="g fit"><div>1</div><div>2</div></div>`, note:`Wahi 2 items, wahi minmax. Bas auto-fill me wo chhote reh gaye aur auto-fit me poori chaudai le li.`},
  mistakes:[`[[minmax(200px, 1fr)]] ki jagah sirf [[200px]] likhna. Tab column ki chaudai pakki hogi aur items bahar nikalenge; [[1fr]] wala max zaroori hai.`, `Dono ko same samajhna aur sochna ki kam items par bhi grid sundar dikhega. Kam items par fark bahut dikhta hai — pehle test karo.`],
  quiz:[{q:`3 items hain aur container me 6 column fit hote hain. [[auto-fit]] me kya hoga?`, a:`3 khaali tracks collapse ho jayenge aur 3 items poori chaudai me phail jayenge. [[auto-fill]] me 3 khaali track bache rehte aur items chhote.`}],
  recap:`auto-fill = khaali tracks bache; auto-fit = khaali tracks collapse; [[minmax(min, 1fr)]] ke saath media query ke bina responsive grid.`,
  can:[`Ek line ka CSS likh ke responsive card grid bana sakte ho`, `auto-fill aur auto-fit ka fark samjha sakte ho`] },

{ i:4, slug:'gap-c3', icon:'maximize', title:'gap — same as flexbox, row-gap and column-gap',
  hook:`Kheton ke beech **mend** hoti hai — har khet apni jagah, aur beech me barabar ek patli patti. Grid ka [[gap]] bhi wahi mend hai: **tracks ke beech** barabar doori, khet (cell) ke andar ki jagah nahi katti. Flexbox me jaise tumne [[gap]] seekha tha, yahan bhi bilkul waisa hi likhte hain — bas yahan ye **rows aur columns dono ke beech** lagta hai.`,
  points:[
    `[[gap: 16px]] — rows aur columns dono ke beech 16px. [[gap: 12px 24px]] — pehla **row-gap**, doosra **column-gap**. Alag-alag: [[row-gap]], [[column-gap]].`,
    `Gap sirf **tracks ke beech** aata hai, grid ke **bahar ke kinaaron par nahi**. Isliye alag se margin hack ki zaroorat nahi.`,
    `Gap pehle nikalta hai, phir [[fr]] baante jaate hain: [[repeat(3, 1fr)]] me 2 gap (2 x 16px) hata ke bachi jagah teen me baanti jati hai. Isliye gap lagane par items bahar nahi nikalte.`,
    `Items ko [[grid-column: span 2]] se do tracks par phailaya to wo beech wale gap ko bhi **andar** le leta hai.`,
    `Gap ke maan: [[px]], [[rem]], [[%]], [[calc()]], [[clamp()]], [[var()]]. Percent gap container ki chaudai/unchai ka hota hai.`,
    `Purana naam [[grid-gap]] ab bhi chal jata hai, par naye code me seedha [[gap]] likho. Flex aur Grid dono me **same syntax** hai.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px 28px;padding:8px;border:2px dashed #888}
  .g div{background:#c2410c;color:#fff;height:44px;display:grid;place-items:center;border-radius:6px}
  .g .w{grid-column:span 2;background:#0a7a5a}
</style>
<p><code>gap: 8px 28px</code></p>
<div class="g"><div>1</div><div>2</div><div>3</div><div>4</div><div class="w">span 2</div><div>7</div><div>8</div></div>`, note:`Hara dabba do column me phaila hai aur beech ka 28px gap bhi usme aa gaya. Bahar ke kinaaron par gap nahi.`},
  mistakes:[`Items par [[margin]] laga ke gap banana, phir fr ka hisaab bigadna. Gap container par lagao.`, `[[row-gap]] aur [[column-gap]] ke naam ulte samajhna. Row-gap = do row ke beech ki **upar-neeche** doori; column-gap = do column ke beech ki **left-right** doori.`],
  quiz:[{q:`[[gap: 10px 30px]] me kaun sa maan kis ke liye hai?`, a:`10px = [[row-gap]] (rows ke beech), 30px = [[column-gap]] (columns ke beech).`}],
  recap:`Grid me gap = tracks ke beech barabar doori; flex jaisa hi syntax; fr ka hisaab gap nikalne ke baad hota hai.`,
  can:[`Grid me spacing sirf [[gap]] se de sakte ho`, `Flex aur Grid ke gap ka syntax ek jaisa hai — ye bata sakte ho`] },

{ i:5, slug:'grid-column-and-grid-row', icon:'columns', title:'grid-column and grid-row — span, line numbers',
  hook:`Cinema hall me **seat number** hota hai: \"row 3, seat 4 se seat 7 tak\" — poori family ek saath. Grid me bhi item ko bolna hota hai kaun si **line se kaun si line tak** wo phailega. [[grid-column]] aur [[grid-row]] wahi seat-booking hain.`,
  points:[
    `[[grid-column: 1 / 3]] — column line **1 se line 3 tak** (yaani 2 column phailega; line 3 par ruk jata hai, uske andar nahi). [[grid-row: 2 / 4]] — row line 2 se 4 tak.`,
    `[[span]] se gin ke: [[grid-column: span 2]] — jahan abhi ho wahin se 2 column. [[grid-column: 2 / span 3]] — line 2 se shuru, 3 column phailo.`,
    `Negative line peeche se gino: [[grid-column: 1 / -1]] = pehli line se **aakhri line tak**, yani poori chaudai (header/footer ke liye classic). (Negative sirf **explicit** grid me kaam karta hai.)`,
    `Lambe naam: [[grid-column-start]], [[grid-column-end]], [[grid-row-start]], [[grid-row-end]]. Slash wala shorthand wahi do cheez ek saath likhta hai.`,
    `**[[grid-area: row-start / column-start / row-end / column-end]]** — chaaro line ek saath (order yaad rakho: **row pehle**, phir column). Ye wahi [[grid-area]] hai jo named areas me bhi aata hai.`,
    `Items **ek dusre ke upar** bhi rakh sakte ho (overlap) — banner par text jaisa. Kaun upar hoga ye [[z-index]] tay karta hai.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .g{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:44px;gap:6px}
  .g div{display:grid;place-items:center;color:#fff;font-weight:700;border-radius:6px;background:#5b21b6}
  .g .h{grid-column:1 / -1;background:#0a7a5a}
  .g .s{grid-row:2 / span 2;background:#c2410c;text-align:center;padding:4px}
  .g .m{grid-column:2 / span 3;background:#1d4ed8}
</style>
<div class="g">
  <div class="h">header: 1 / -1</div>
  <div class="s">sidebar: row 2 / span 2</div>
  <div class="m">main: col 2 / span 3</div>
  <div>a</div><div>b</div><div>c</div>
</div>`, note:`Header poori chaudai me, sidebar do row me, main teen column me — sab sirf line numbers se.`},
  mistakes:[`Line aur track ko gadbad karna: [[grid-column: 1 / 3]] **do** column phailata hai (teen nahi), kyunki 3 line par ruk jata hai.`, `[[grid-area]] ke chaar maan ka order bhool jana. Yaad rakho: row-start, column-start, row-end, column-end — upar se ghadi ki disha me.`],
  quiz:[{q:`Header ko poori chaudai me phailane ka ek line CSS?`, a:`[[grid-column: 1 / -1]] — pehli line se aakhri line tak.`}],
  recap:`grid-column / grid-row = line numbers (start / end) ya [[span]]; [[1 / -1]] = poori chaudai; [[grid-area]] chaaro ek saath.`,
  can:[`Kisi bhi item ko grid me exact jagah par rakh sakte ho`, `Header-footer ko poori chaudai me phaila sakte ho`] },

{ i:6, slug:'grid-template-areas', icon:'map', title:'grid-template-areas — named zones',
  hook:`Shaadi ke pandal ka naksha: **\"stage\"**, **\"khana\"**, **\"parking\"** — har hisse ko **naam** diya hai, number nahi. Phir decorator ko bas bolna hai \"phool stage par lagao\". Grid areas me bhi tum zones ko naam dete ho (header, sidebar, main, footer) aur items ko naam se jagah dete ho. Padhne me CSS ek **naksha** jaisi dikhti hai.`,
  points:[
    `Container par [[grid-template-areas]]: har row ek **string** (quotes me), words space se alag: [[\"header header\" \"sidebar main\" \"footer footer\"]]. Har string ek row, har word ek cell.`,
    `Item par [[grid-area: header]] (naam, **bina quotes**) likho to wo us zone me chala jata hai. Same naam wale **judte cells** ek area ban jaate hain.`,
    `Har naam ka aakar **rectangle** hona chahiye (L-shape ya alag-alag tukde nahi chalte). Khaali cell ke liye [[.]] (dot) likho.`,
    `Column/row ke size alag likhte hain: [[grid-template-columns: 220px 1fr]], [[grid-template-rows: auto 1fr auto]]. Areas **kahan** hain batate hain; size **kitna** wo alag.`,
    `Responsive trick: media query me sirf [[grid-template-areas]] badal do — mobile par ek column: [[\"header\" \"main\" \"sidebar\" \"footer\"]], desktop par do column. HTML nahi badalna padta.`,
    `Accessibility: areas se **dikhne** ka order badal sakta hai, par screen reader/Tab order HTML ka hi rehta hai. HTML me order sahi rakho, areas se sirf placement do.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .p{display:grid;gap:6px;min-height:230px;
    grid-template-columns:90px 1fr;grid-template-rows:auto 1fr auto;
    grid-template-areas:"hd hd" "sb mn" "ft ft"}
  .p>*{display:grid;place-items:center;color:#fff;font-weight:700;border-radius:6px;padding:8px}
  header{grid-area:hd;background:#0a7a5a}aside{grid-area:sb;background:#5b21b6}
  main{grid-area:mn;background:#c2410c}footer{grid-area:ft;background:#1d4ed8}
</style>
<div class="p"><header>header</header><aside>sidebar</aside><main>main</main><footer>footer</footer></div>`, note:`HTML me footer pehle likho ya baad me — grid-area naam se jagah tay hoti hai. Upar wale string ko naksha ki tarah padho.`},
  mistakes:[`Area ka naam item par quotes me likh dena ([[grid-area: \"header\"]]). Item par naam **bina quotes**, container ke string me quotes.`, `L-shaped ya tute hue area likhna. Same naam wale cells milke **rectangle** banne chahiye; warna poori declaration ignore ho jati hai.`],
  quiz:[{q:`Mobile par ek column aur desktop par sidebar-wala layout kaise karoge?`, a:`Base me [[grid-template-areas]] ek column wala; [[@media (min-width: 768px)]] me do column wala string likh do, aur [[grid-template-columns]] bhi badlo.`}],
  recap:`Container par [[grid-template-areas]] (strings), item par [[grid-area: naam]]; rectangle shape; [[.]] khaali cell.`,
  can:[`Header-sidebar-main-footer layout naam se bana sakte ho`, `Media query me sirf areas badal ke layout palat sakte ho`] },

{ i:7, slug:'align-items-justify-items-place-items', icon:'align', title:'align-items, justify-items, place-items — align all cells',
  hook:`Graph copy ke har khaane me ek chhota sticker lagana hai. Sticker khaane me **upar**, **beech**, **neeche**, **left**, **right** kahin bhi lag sakta hai ya poora khaana bhar sakta hai. Grid me ye har cell ke andar ka alignment [[align-items]] (vertical) aur [[justify-items]] (horizontal) tay karte hain — **saare items ke liye ek saath**.`,
  points:[
    `**[[justify-items]]** — item **cell ke andar horizontally** (inline/row axis). **[[align-items]]** — item **cell ke andar vertically** (block/column axis). Flex me justify-items nahi chalta; Grid me chalta hai.`,
    `Maan: [[stretch]] (default — cell ko poora bharo, agar item ki width/height di nahi), [[start]], [[end]], [[center]], aur [[baseline]] ([[align-items]] ke liye).`,
    `**[[place-items]]** = [[align-items]] + [[justify-items]] ek saath: [[place-items: center]] = dono center; [[place-items: start end]] = pehla align, doosra justify.`,
    `Ye **cell ke andar** ka alignment hai — poore grid ko container me hilane ka kaam [[justify-content]] / [[align-content]] ka hai (tab jab tracks ka total size container se chhota ho).`,
    `Famous trick: [[display:grid; place-items:center; min-height:100dvh]] — **teen line me perfect centering**.`,
    `Item par agar [[width]]/[[height]] de di hai to [[stretch]] kaam nahi karta, aur item apne size par rehta hai (start par chipka).`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .w{display:flex;flex-wrap:wrap;gap:8px}
  .g{display:grid;grid-template-columns:repeat(2,70px);grid-auto-rows:60px;gap:4px;border:2px dashed #888;padding:4px}
  .g i{background:#0a7a5a;color:#fff;padding:2px 6px;font-style:normal;border-radius:5px}
  small{display:block;font:600 11px monospace;color:#555}
</style>
<div class="w">
  <div><small>stretch</small><div class="g"><i>1</i><i>2</i></div></div>
  <div><small>center</small><div class="g" style="place-items:center"><i>1</i><i>2</i></div></div>
  <div><small>start end</small><div class="g" style="place-items:start end"><i>1</i><i>2</i></div></div>
  <div><small>end start</small><div class="g" style="place-items:end start"><i>1</i><i>2</i></div></div>
</div>`, note:`Har cell 70x60 hai. Item ka size chhota hai to cell ke andar uski jagah place-items se tay hui.`},
  mistakes:[`[[justify-items]] ko poore grid ko hilane wala samajhna. Wo har cell ke **andar** ki baat hai; grid ko hilane ke liye [[justify-content]] hai.`, `[[place-items]] me do maan ka order bhoolna: pehla [[align-items]] (vertical), doosra [[justify-items]] (horizontal).`],
  quiz:[{q:`Ek element ko poore page ke beech me laane ke teen CSS?`, a:`[[display:grid; place-items:center; min-height:100dvh]] (container par).`}],
  recap:`align-items (vertical) + justify-items (horizontal) = place-items; ye cell ke andar sab items ka alignment hai.`,
  can:[`Teen line me kisi cheez ko beech me laa sakte ho`, `Cell ke andar items ka alignment control kar sakte ho`] },

{ i:8, slug:'align-self-justify-self-place-self', icon:'pointer', title:'align-self, justify-self, place-self — align individual items',
  hook:`Class ki saari seating tay hai, par **ek bachcha** left kone me baithna chahta hai aur doosra khidki ke paas. Teacher poori class ka niyam nahi badalti, bas **us ek bachche** ko alag batati hai. [[align-self]] aur [[justify-self]] wahi hain — **ek item ka apna alignment**, container ke [[place-items]] ko override karke.`,
  points:[
    `**[[justify-self]]** — **ek item** cell ke andar horizontally. **[[align-self]]** — vertically. Maan: [[auto]] (container ka [[*-items]] maano), [[start]], [[end]], [[center]], [[stretch]], [[baseline]] ([[align-self]] ke liye).`,
    `**[[place-self]]** = [[align-self]] + [[justify-self]]: [[place-self: center end]] = vertical center, horizontal end.`,
    `Ye **item par** likhte hain, container par nahi. Container wala [[place-items]] sab par default lagata hai; self sirf us item ko badalta hai.`,
    `Kab kaam aata hai: card grid me ek **badge** ko kone me bhejna, ek icon ko cell me center karna, ek button ko right par rakhna jabki baaki text left par ho.`,
    `Flex me [[align-self]] chalta hai par [[justify-self]] **nahi**. Flex me main axis par dhakelne ke liye auto margin; Grid me [[justify-self]] ya auto margin dono.`,
    `[[margin:auto]] bhi grid item me kaam karta hai — cell ke andar beech me rakh deta hai.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .g{display:grid;grid-template-columns:repeat(3,100px);grid-auto-rows:70px;gap:6px;padding:6px;border:2px dashed #888;place-items:center}
  .g div{background:#5b21b6;color:#fff;padding:4px 8px;border-radius:6px}
  .a{place-self:start;background:#0a7a5a}
  .b{place-self:end;background:#c2410c}
  .c{align-self:stretch;justify-self:stretch;background:#1d4ed8}
</style>
<div class="g"><div>sab center</div><div class="a">start</div><div class="b">end</div>
<div class="c">stretch</div><div>center</div><div class="a">start</div></div>`, note:`Container ne sabko center kiya. Phir kuch items ne apne place-self se baat badal di.`},
  mistakes:[`Container par [[place-self]] likhna. Self sirf **item** par hota hai; container par [[place-items]].`, `Flex ke andar [[justify-self]] likh dena aur sochna ki chalega. Flex me wo ignore hota hai.`],
  quiz:[{q:`Container me [[place-items:center]] hai. Ek item ko cell ke top-left me kaise bhejoge?`, a:`Us item par [[place-self: start]] (ya [[align-self:start; justify-self:start]]).`}],
  recap:`*-items = sab items ke liye; *-self = ek item ke liye; place-self = dono ek saath.`,
  can:[`Ek hi item ka alignment baaki se alag kar sakte ho`] },

{ i:9, slug:'implicit-grid', icon:'layers', title:'Implicit grid — grid-auto-rows, grid-auto-columns, grid-auto-flow (dense)',
  hook:`Tumne register me **3 column** ka naksha banaya aur socha 6 cheezein aayengi. Par 20 cheezein aa gayi! Ab naye rows ke liye tumne naksha to nahi banaya tha — to tumhara **sahayak** khud-ba-khud nayi rows khinch deta hai, apni marzi ke size ki. Wo **implicit grid** hai. Tum chaho to batate ho ki **sahayak kitni badi row banaye**.`,
  points:[
    `**Explicit grid** = jo [[grid-template-columns/rows]] me likha. **Implicit grid** = jo items zyada aane par browser **naye tracks** banata hai.`,
    `**[[grid-auto-rows]]** — implicit **rows** ka size. Default [[auto]] (content jitna). [[grid-auto-rows: 120px]] ya [[minmax(100px, auto)]] (kam se kam 100px, content bada ho to badh jaye) — card grid me sabse kaam ka.`,
    `**[[grid-auto-columns]]** — implicit **columns** ka size (jab flow column ki taraf ho ya items explicit columns ke bahar rakhe jaye).`,
    `**[[grid-auto-flow]]** — auto placement kis disha me bhare: [[row]] (default, row by row), [[column]] (column by column). Column flow me [[grid-template-rows]] ke hisaab se column bante jate hain.`,
    `**[[dense]]** — [[grid-auto-flow: row dense]]. Bade items ki wajah se bache **khaali cells (holes)** ko chhote baad ke items se **bhar do**. Gallery jaise masonry look me kaam aata hai.`,
    `Dhyan: [[dense]] items ka **dikhne ka order badal deta hai**, jabki HTML/Tab order wahi rehta hai. Jahan order ka matlab ho (steps, article, list) wahan mat lagao. Image gallery theek hai, par keyboard user ke liye order check karo.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .g{display:grid;grid-template-columns:repeat(3,1fr);grid-auto-rows:34px;gap:5px;margin-bottom:10px}
  .g div{background:#0a7a5a;color:#fff;display:grid;place-items:center;border-radius:5px}
  .g .w{grid-column:span 2;background:#c2410c}
  small{font:600 11px monospace;color:#555}
</style>
<small>default (row) — pehli row ke aakhri cell me khaali jagah</small>
<div class="g"><div class="w">1 span2</div><div class="w">2 span2</div><div>3</div><div>4</div></div>
<small>grid-auto-flow: row dense — 3 ne khaali jagah bhar di</small>
<div class="g" style="grid-auto-flow:row dense"><div class="w">1 span2</div><div class="w">2 span2</div><div>3</div><div>4</div></div>`, note:`Pehle me item 2 (span 2) pehli row me fit nahi hua, to agli row me gaya aur pehli row ka aakhri cell khaali reh gaya. Dense me item 3 ne wo cell bhar di — par ab 3 dikhta hai 2 se pehle, jabki HTML me wo baad me hai.`},
  mistakes:[`Explicit rows ki height sochke likhna aur implicit rows ko bhool jana. Fix: [[grid-auto-rows: minmax(100px, auto)]].`, `Har grid me [[dense]] laga dena. Isse visual aur DOM order alag ho jata hai — accessibility ke liye khatarnak.`],
  quiz:[{q:`Container me sirf [[grid-template-columns: repeat(3,1fr)]] likha hai aur 9 items. Rows kahan se aayi aur unki unchai kitni?`, a:`Rows implicit hain — browser ne banayi, unchai [[grid-auto-rows]] ke hisaab se (default [[auto]], yaani content ke jitni).`}],
  recap:`Explicit = tumne likha; implicit = browser ne banaya; [[grid-auto-*]] se unka size, [[grid-auto-flow]] se disha, [[dense]] se holes bharna.`,
  can:[`Unknown items wale grid ki row-height control kar sakte ho`, `[[dense]] kab lagana hai kab nahi, ye bata sakte ho`] },

{ i:10, slug:'subgrid', icon:'blocks', title:'Subgrid — align children across parent grid tracks',
  hook:`Teen alag tiffin-box hain, har ek me **sabji, roti, mithai** ke teen khaane. Tum chahte ho teeno dabbon ki **sabji ek hi line me**, **roti ek hi line me**, **mithai ek hi line me** aayein — chahe kisi dabbe me sabji zyada ho. Normal nested grid me har dabba apna hisaab rakhta hai. **Subgrid** me dabbe apne **bade grid ki rekhayein udhaar le lete hain** aur sab ek seedh me aa jata hai.`,
  points:[
    `Pehle problem: card ke andar title, text, button — har card ka text alag lamba hota hai, to buttons alag-alag unchai par. Flex se card ke andar neeche button rakh sakte ho, par title aur text ki unchai **cards ke beech** match nahi hoti.`,
    `**Subgrid** kehta hai: \"mere andar ka grid **parent grid ke tracks** use kare\". Likhte hain: [[grid-template-rows: subgrid]] (ya [[grid-template-columns: subgrid]]) us item par jo **khud bhi [[display:grid]]** ho.`,
    `Parent me card ko kai rows phailao: [[.card{grid-row: span 3; display:grid; grid-template-rows: subgrid}]]. Ab card ke andar ke 3 bachche parent ki 3 rows me baith jaate hain.`,
    `Parent ki row ka size sab cards ke bachchon me se **sabse bade** ke hisaab se banta hai — to har card ka title/text/button ek seedh me.`,
    `**Gap** by default parent se hi aata hai; chaho to subgrid par apna [[gap]] likh ke badal sakte ho. Line names bhi parent se aate hain.`,
    `Browser support: Chrome/Edge 117+, Firefox 71+, Safari 16+ — yaani aaj ke major browsers me chalta hai. Bahut purane browsers ke liye [[@supports (grid-template-rows: subgrid)]] me likho aur fallback normal layout rakho.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .g{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:auto;gap:4px 8px}
  .c{grid-row:span 3;display:grid;grid-template-rows:subgrid;gap:0;border:2px solid #5b21b6;border-radius:10px;padding:8px}
  .c h4{margin:0 0 4px}.c p{margin:0 0 6px}
  .c a{padding:6px;text-align:center;background:#0a7a5a;color:#fff;border-radius:6px}
</style>
<div class="g">
  <div class="c"><h4>Chhota</h4><p>Ek line.</p><a>Buy</a></div>
  <div class="c"><h4>Bada title jo do line le leta hai</h4><p>Text bhi kafi lamba hai yahan par.</p><a>Buy</a></div>
  <div class="c"><h4>Medium</h4><p>Do line ka text.</p><a>Buy</a></div>
</div>`, note:`Teeno cards ke title, text aur button ek hi seedh me. Browser purana ho to subgrid ke bina bhi page tootega nahi, bas alignment normal hoga.`},
  mistakes:[`[[subgrid]] ko us element par likhna jo grid item nahi hai. Wo element **parent grid ka direct item** bhi ho aur khud [[display:grid]] bhi.`, `Parent me card ko [[grid-row: span 3]] dena bhool jana. Bina span ke subgrid ko share karne ke liye tracks hi nahi milte.`],
  quiz:[{q:`Subgrid kab chahiye?`, a:`Jab nested elements (card ke title/text/button) ko **bade parent grid ke tracks ke saath** align karna ho — taaki cards ke beech ek hi line me aayein.`}],
  recap:`Subgrid = child grid parent ke tracks udhaar leta hai; card ke andar ki cheezein cards ke beech align hoti hain.`,
  can:[`Card grid me title, text, button ko cards ke beech align kar sakte ho`] },

{ i:11, slug:'grid-vs-flexbox', icon:'toggle', title:'Grid vs Flexbox — when to use which',
  hook:`Cooker aur kadhai dono rasoi ke kaam ke hain. Dal ke liye cooker, bhujiya ke liye kadhai — ek ko doosre ki jagah chalaoge to kaam to ho jayega par mushkil se. **Flexbox** ek **line** (row ya column) ka tool hai. **Grid** poore **naksha** (rows aur columns dono) ka. Tumhe bas sahi tool chunna hai — aur kabhi dono ko saath chalana hai.`,
  points:[
    `**Flexbox = 1-D.** Ek axis par kaam: navbar, button group, card ke andar ki cheezein, tags ki line. **Content-first**: items ka size tay karta hai layout kaisa banega.`,
    `**Grid = 2-D.** Rows **aur** columns dono: page ka skeleton, dashboard, gallery, pricing table. **Layout-first**: pehle naksha, phir items usme baithe.`,
    `**Wrap ka farak:** flex me [[wrap]] ke baad har line alag hoti hai, aakhri line ke items upar ke columns ke saath seedh me nahi aate. Grid me columns har row me wahi rehte hain.`,
    `**Overlap aur placement:** Grid me item ko kisi bhi cell/area me, overlap karke bhi rakh sakte ho. Flex me ye mushkil hai.`,
    `Aasan sawal: **\"Kya mujhe rows aur columns dono ko ek saath control karna hai?\"** Haan = Grid. **\"Kya mainn items ko bas ek line me baantna chahta hoon aur unka size content tay kare?\"** Haan = Flex.`,
    `Zyadatar real project me **dono saath**: poora page Grid se (header, sidebar, main, footer), aur har hisse ke andar Flexbox se (navbar ki links, card ka andar ka column). Dono ko ek dusre ke andar nest kar sakte ho.`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}
  .f,.g{width:300px;max-width:100%;padding:6px;border:2px dashed #888;margin-bottom:10px}
  .f{display:flex;flex-wrap:wrap;gap:6px}.f i{flex:1 1 70px}
  .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:6px}
  i{display:grid;place-items:center;height:34px;background:#5b21b6;color:#fff;font-style:normal;border-radius:6px}
  small{font:600 11px monospace;color:#555}
</style>
<small>Flex wrap — neeche ke items phail gaye</small>
<div class="f"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div>
<small>Grid — sab columns seedh me</small>
<div class="g"><i>1</i><i>2</i><i>3</i><i>4</i><i>5</i></div>`, note:`Same 5 items. Flex me neeche wali line ke items 4 aur 5 khinch ke chaude ho gaye; Grid me wahi column ki chaudai rahi.`},
  mistakes:[`Page ka poora layout Flex se banane ki koshish me nested wrappers aur margin hack. 2-D skeleton ke liye Grid use karo.`, `Har chhoti cheez (button group, tags) Grid se banana. Ek line ka kaam Flex se saral aur zyada flexible hai.`],
  quiz:[{q:`Navbar ke liye Flex ya Grid? Aur dashboard ke liye?`, a:`Navbar = Flex (ek line). Dashboard = Grid (rows aur columns dono, areas). Dashboard ke andar ke card/nav ke liye phir Flex.`}],
  recap:`1-D line = Flex (content-first), 2-D naksha = Grid (layout-first); real project me dono saath.`,
  can:[`Kisi bhi UI ke liye batate hue sahi tool chun sakte ho`, `Grid ke andar Flex aur Flex ke andar Grid sahi se mila sakte ho`] },

{ i:12, slug:'build-responsive-pricing-cards-dashboard-layout-with-g', icon:'wrench', title:'Build: Responsive pricing cards, dashboard layout with grid areas',
  hook:`Ye grid ka **practical exam** hai. Do cheezein banani hain: (1) **pricing cards** — Basic, Pro, Premium, jo khud se mobile par neeche aur desktop par saath-saath aayein; (2) ek **dashboard layout** — header, sidebar, main, footer, jo mobile par ek column aur desktop par naksha wala ho. In dono me tum auto-fit, minmax, areas, gap aur place-items sab ek saath use karoge.`,
  points:[
    `**Step 1 — HTML:** pricing ke liye [[section.pricing]] me 3 [[article.plan]] (naam, price, [[ul]] features, [[a]] button). Dashboard ke liye [[div.app]] me [[header]], [[nav]], [[main]], [[footer]]. Semantic tags use karo.`,
    `**Step 2 — Base:** [[box-sizing:border-box]] reset, [[body{margin:0; font-family:system-ui}]], rang variables [[:root]] me.`,
    `**Step 3 — Pricing grid:** [[.pricing{display:grid; grid-template-columns:repeat(auto-fit, minmax(min(240px,100%), 1fr)); gap:16px}]]. Ye media query ke bina responsive ho gaya.`,
    `**Step 4 — Plan card:** [[display:grid; grid-template-rows: auto auto 1fr auto]] (naam, price, features jo khinche, button) — button hamesha neeche. Beech wale (Pro) card par border/accent, [[transform: scale(1.03)]] ya bada [[box-shadow]] jisse wo alag dikhe.`,
    `**Step 5 — Dashboard areas (mobile first):** [[.app{display:grid; grid-template-areas: \"hd\" \"nv\" \"mn\" \"ft\"; min-height:100dvh; grid-template-rows:auto auto 1fr auto}]] — ek column.`,
    `**Step 6 — Desktop:** [[@media (min-width:800px)]] me [[grid-template-columns:220px 1fr]], [[grid-template-areas: \"hd hd\" \"nv mn\" \"ft ft\"]]. Items par [[grid-area]]. Main ke andar cards ka [[repeat(auto-fit, minmax(200px,1fr))]] grid.`,
    `**Step 7 — Polish:** [[:focus-visible]] ring, hover, rang contrast 4.5:1, [[prefers-reduced-motion]] ke liye transitions band.`,
    `**Final check:** (1) 360px par side-scroll nahi? (2) Cards ke button barabar line me? (3) Tab dabane par order HTML ke hisaab se sahi? (4) Sirf [[grid-template-areas]] badal ke mobile/desktop layout badal gaya? (5) Pro card visually alag par screen reader ke liye text me bhi \"Popular\" likha hai?`],
  code:{demo:true, src:`<style>
  *{box-sizing:border-box}body{margin:0;font:15px/1.5 system-ui,sans-serif}
  .pricing{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:10px;margin-bottom:14px}
  .plan{display:grid;grid-template-rows:auto auto 1fr auto;gap:4px;border:1px solid #bbb;border-radius:12px;padding:10px}
  .plan.pro{border:2px solid #0a7a5a;box-shadow:0 6px 16px #0a7a5a33}
  .plan b{font-size:1.4rem}.plan ul{margin:0;padding-left:18px}
  .plan a{text-align:center;background:#0a7a5a;color:#fff;padding:6px;border-radius:8px}
  .app{display:grid;gap:6px;grid-template-columns:70px 1fr;grid-template-areas:"hd hd" "nv mn" "ft ft"}
  .app>*{padding:8px;border-radius:8px;color:#fff}
  .app header{grid-area:hd;background:#0a7a5a}.app nav{grid-area:nv;background:#5b21b6}
  .app main{grid-area:mn;background:#c2410c}.app footer{grid-area:ft;background:#1d4ed8}
</style>
<section class="pricing">
  <article class="plan"><h4>Basic</h4><b>Rs 0</b><ul><li>Notes</li></ul><a>Chuno</a></article>
  <article class="plan pro"><h4>Pro (Popular)</h4><b>Rs 99</b><ul><li>Notes</li><li>Tracker</li><li>Cloud</li></ul><a>Chuno</a></article>
  <article class="plan"><h4>Team</h4><b>Rs 299</b><ul><li>Sab kuch</li></ul><a>Chuno</a></article>
</section>
<div class="app"><header>header</header><nav>nav</nav><main>main</main><footer>footer</footer></div>`, note:`Window chhoti-badi karke dekho — pricing cards apne aap neeche girte hain. Ye sirf shuruaat hai; upar ke 7 step apne project par lagao.`},
  mistakes:[`Pricing me teen alag media query likhna jab [[repeat(auto-fit, minmax())]] ek line me kar deta hai.`, `Areas ke naam desktop aur mobile me alag-alag likhna aur items par [[grid-area]] badalna. Items par naam ek baar, sirf container ka [[grid-template-areas]] media query me badlo.`],
  quiz:[{q:`Pricing cards ka button hamesha neeche kaise rakhoge?`, a:`Card ko [[display:grid; grid-template-rows: auto auto 1fr auto]] banao — features wali row [[1fr]] hai to wo khinchti hai aur button neeche rehta hai.`}],
  recap:`Ek project = auto-fit + minmax (cards) + grid-template-areas (dashboard) + gap + subgrid (agar chaho). Mobile-first likho.`,
  can:[`Shuru se akhir tak pricing cards aur dashboard layout bana sakte ho`, `Apne dost ko samjha sakte ho ki kis line se layout kaise badla`] },
];

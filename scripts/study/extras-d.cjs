// Extra depth for Stage 1.2 · Chapter 2 (Flexbox) and Chapter 3 (CSS Grid)
module.exports = {

/* ================= FLEXBOX ================= */

'flexbox-mental-model': {
  deep:[
   ['Axis ki disha kaise badalti hai?', `Main axis [[flex-direction]] se tay hoti hai ([[row]] = horizontal, [[column]] = vertical). Likhai ki disha bhi asar karti hai: [[direction:rtl]] (Urdu/Arabic) me [[row]] **right se left** chalta hai. Isliye CSS spec **left/right** ki jagah **start/end** bolta hai — [[flex-start]] ka matlab \"main axis ki shuruaat\", hamesha left nahi.`],
   ['Flex 1-D kyun hai, aur uska matlab?', `Flex ek **line** ka layout hai. [[flex-wrap]] se kai lines ban sakti hain, par har line **apna alag hisaab** rakhti hai — ek line ke items ko doosri line ke items se align nahi kiya jata. Jab rows **aur** columns dono ko saath control karna ho, tab Grid aata hai (agla chapter).`]],
  compare:{title:'Main axis vs Cross axis', head:['Baat','Main axis','Cross axis'], rows:[
   ['Disha (default row)','Left se right','Upar se neeche'],
   ['Alignment property','[[justify-content]]','[[align-items]], [[align-content]], [[align-self]]'],
   ['Item ka size kaun tay karta','[[flex-basis]] / [[flex-grow]] / [[flex-shrink]]','[[height]] ya [[stretch]]'],
   ['[[flex-direction:column]] par','Vertical ho jati hai','Horizontal ho jati hai']]},
  before:[['display','[[display:flex]] bhi [[display]] ka ek maan hai — block aur inline ke saath.'],['box-model','Har flex item ek box hai; padding/border/margin ka hisaab wahi.'],['positioning','Absolute/fixed item flex item nahi rehte — flow se bahar ho jaate hain.']],
  after:[['flex-direction','Main axis kaun si hogi, ye tay karna.'],['justify-content','Main axis par khaali jagah baantna.'],['grid-concepts','Jab ek axis kaafi na ho, 2-D layout.']] },

'flex-direction': {
  deep:[
   ['Reverse ka chhupa nuksan', `[[row-reverse]] aur [[column-reverse]] **sirf pixels** badalte hain. Tab key, screen reader aur text select HTML ke order me hi chalte hain. To keyboard user ka focus ek se doosre ko **kood** jata hai. WCAG isko \"focus order\" aur \"meaningful sequence\" ke naam se pakadta hai. Dikhne ka kram ulta karna ho to pehle HTML ka order sudhaaro.`],
   ['Real project me', `Chat window ya log viewer me [[column-reverse]] naya message neeche rakhta hai. Mobile par navbar ko [[column]], bade screen par [[row]] banate hain ([[@media (min-width:700px){nav{flex-direction:row}}]]). Aur card ke andar ka title-text-button ka stack hamesha [[column]] hota hai.`]],
  compare:{title:'row vs column', head:['Baat','row','column'], rows:[
   ['Main axis','Horizontal','Vertical'],
   ['[[justify-content]] chalta','Left-right','Upar-neeche (height chahiye)'],
   ['[[align-items:stretch]] se','Barabar **unchai**','Barabar **chaudai**'],
   ['Kab','Navbar, button group, card row','Card ka andar, form, sidebar menu']]},
  before:[['flexbox-mental-model','Do axis ki samajh yahin se aati hai.'],['display','Block-level container aur [[display:flex]] ka rishta.']],
  after:[['justify-content','Axis tay hone ke baad uska baantwara.'],['flex-wrap','Direction ke saath line toote to?'],['align-self-and-order','Order kab chalaana, kab nahi.'],['keyboard-navigation','Focus order ka accessibility vichaar.']] },

'justify-content': {
  deep:[
   ['Free space hi nahi hai to?', `[[justify-content]] sirf **bachi hui jagah** ko baantta hai. Agar items ne pura container bhar diya ya [[flex:1]] se jagah le li, to kuch baantne ko nahi bachta aur ye property **kuch nahi dikhati**. Items jagah se zyada hon to [[center]] unko **dono taraf** nikaal deta hai aur left wala hissa scroll karke bhi nahi dikhta — isliye bahut lambi list ke liye [[flex-start]] ya wrap safer hai.`],
   ['Teen space-* ka gaNit', `Maan lo 3 item aur 60px khaali jagah. [[space-between]]: gap 30 + 30, kinaare 0. [[space-around]]: har item ke dono taraf 10px — kinaare 10, beech 20. [[space-evenly]]: charon gap 15px. Yaad rakhne ka tarika: around = \"aas-paas\" aadha-aadha, evenly = \"evenly\" sab barabar.`]],
  compare:{title:'space-between vs space-around vs space-evenly', head:['Baat','space-between','space-around','space-evenly'], rows:[
   ['Kinaaron par gap','Nahi','Aadha','Poora (beech jitna)'],
   ['Beech ka gap','Poora','Poora (kinaare ka double)','Poora'],
   ['Sab gap barabar?','Beech wale barabar','Nahi','Haan'],
   ['Kab','Navbar (logo | links)','Kam use','Icon row, tab bar']]},
  before:[['flexbox-mental-model','Main axis kya hai.'],['flex-direction','Axis ki disha.'],['css-units','Container ki chaudai ke units.']],
  after:[['align-items','Cross axis par wahi kaam.'],['gap-c2','Fixed gap vs baanta hua gap.'],['flex','Jab items khud khaali jagah le lete hain.']] },

'align-items': {
  deep:[
   ['Stretch ka raaz', `[[align-items]] ka default [[stretch]] hai, aur wo tabhi chalta hai jab item ki cross-axis size ([[height]] row me) [[auto]] ho. Isi wajah se bina kuch kiye cards barabar unchai ke dikhte hain. Agar item par fixed [[height]] de di to stretch band; [[min-height]] ya padding se kaam lo.`],
   ['Baseline kab kaam ka', `Baseline = akshar jis line par baithte hain. Alag font-size wale items (bada price + chhota \"/month\", ya icon ke saath label) ko [[align-items:baseline]] se ek seedh me laate hain — [[center]] se aksar akshar upar-neeche lagte hain. Form me label + input ko jodte waqt bhi kaam aata hai.`]],
  compare:{title:'align-items vs align-self vs align-content', head:['Baat','align-items','align-self','align-content'], rows:[
   ['Kahan likhte','Container par','Item par','Container par'],
   ['Kya karta','Sab items ki cross-axis jagah','Ek item ki jagah','Lines ka baantwara'],
   ['Kab asar','Hamesha','Hamesha (container ko override)','Sirf multi-line (wrap) me'],
   ['Default','[[stretch]]','[[auto]]','[[normal]] (stretch jaisa)']]},
  before:[['justify-content','Main axis ka baantwara.'],['flex-direction','Cross axis kaun si hogi.'],['typography','Baseline ka matlab font aur line-height se.']],
  after:[['align-content','Jab kai lines ho.'],['align-self-and-order','Ek item ko alag karna.'],['flexbox-patterns','Vertical centering aur equal-height cards.'],['align-items-justify-items-place-items','Grid me wahi idea, cell ke andar.']] },

'align-content': {
  deep:[
   ['Ek line ya kai lines?', `Flex container ek ya kai **lines** me items rakhta hai. [[nowrap]] me hamesha ek line hoti hai, to [[align-content]] **ignore** hota hai. [[wrap]] me tabhi kai lines banti hain jab items ek line me na aa paayein. Aur extra cross-axis jagah tabhi hoti hai jab container ki height (ya min-height) lines ke total se zyada ho. Teen shart ek saath — tabhi asar dikhega.`],
   ['Surprise wala default', `Default [[normal]] ka matlab [[stretch]]: bachi hui height **lines me baant di jati hai** aur har line lambi ho jati hai. Isliye wrap wale container ko height di to cards ke beech achanak bade gap dikhte hain. Fix: [[align-content:flex-start]] (lines upar chipak jayein) ya container ko height mat do.`]],
  compare:{title:'align-items vs align-content', head:['Baat','align-items','align-content'], rows:[
   ['Kiska alignment','Ek line ke andar ke items','Poori lines ka'],
   ['Wrap chahiye?','Nahi','Haan (multi-line)'],
   ['Example','Ek row me icon text ke saath center','Teen row ke cards container me upar-neeche baante'],
   ['Default','[[stretch]]','[[normal]] / stretch']]},
  before:[['align-items','Ek line ke andar ka alignment.'],['flex-wrap','Kai lines banti kaise hain.']],
  after:[['gap-c2','Lines ke beech gap [[row-gap]] se.'],['flexbox-patterns','Wrapped card rows.'],['grid-template-columns-rows','Jab lines ko columns me bhi seedh me chahiye.']] },

'flex-wrap': {
  deep:[
   ['Nowrap me items kyun sikudte hain?', `[[flex-shrink]] ka default [[1]] hai, to [[nowrap]] container me items sikud ke ek line me aa jaate hain. Par har item ka ek **minimum** size hota hai ([[min-width:auto]] — content ki sabse chhoti chaudai). Us se kam sikud nahi sakta, to bahar nikalta hai ya scroll banta hai. Isliye card row me [[wrap]] zaroori hai.`],
   ['Flex-basis ke saath wrap ka jaadu', `[[flex: 1 1 240px]] ka matlab: 240px chaudai se shuru, jagah bache to badho, kam pade to sikudo — par wrap hai to **240px se kam hone se pehle** agli line me chale jao. Isliye bina media query ke 4 -> 3 -> 2 -> 1 column apne aap. Dhyan: aakhri line ke items phail jaate hain (Grid [[auto-fill]] isko saaf rakhta hai).`]],
  compare:{title:'nowrap vs wrap vs wrap-reverse', head:['Baat','nowrap','wrap','wrap-reverse'], rows:[
   ['Lines','Ek hi','Zarurat par kai','Kai, ulti disha me'],
   ['Jagah kam padi','Sikudo ya overflow','Nayi line','Nayi line (upar)'],
   ['Cross start/end','Normal','Normal','Swap'],
   ['Kab','Navbar ek line','Card rows, tags','Bahut kam (chat/log)']]},
  before:[['flex-direction','Wrap line kis disha me banegi.'],['overflow','Jab wrap na ho to bahar nikalte content ka haal.'],['css-units','Basis ke liye px/rem/%.']],
  after:[['align-content','Banne wali lines ka baantwara.'],['gap-c2','Lines ke beech [[row-gap]].'],['flex','Wrap ke saath [[flex: 1 1 basis]].'],['auto-fill-vs-auto-fit','Grid ka behtar wrap — columns seedh me.']] },

'gap-c2': {
  deep:[
   ['Gap vs margin', `[[margin]] item par lagta hai, to pehle/aakhri item par extra jagah banti hai aur haath se thik karna padta hai. [[gap]] **sirf beech** me aata hai, container se control hota hai, aur [[wrap]] hone par row-gap bhi sambhal leta hai. Dono saath chal sakte hain, par spacing ke liye [[gap]] pehla chunav hai.`],
   ['Gap ko variable bana do', `Poori site me ek spacing scale rakho: [[--space-2:.5rem; --space-4:1rem; --space-6:1.5rem]] aur [[gap:var(--space-4)]]. Phir mobile par chhota aur desktop par bada karna ek hi jagah badalne se ho jata hai. [[gap: clamp(.5rem, 2vw, 1.5rem)]] se gap screen ke saath fluid ho jata hai.`]],
  compare:{title:'gap vs margin', head:['Baat','gap','margin'], rows:[
   ['Kahan likhte','Container par','Har item par'],
   ['Kinaaron par jagah','Nahi','Haan (haath se thik karo)'],
   ['Wrap me lines ke beech','[[row-gap]] se','Alag se margin-bottom'],
   ['Kab','Items ke beech barabar doori','Item ko bahar se alag karna']]},
  before:[['flex-wrap','Lines ke beech doori ka sawal wrap se hi uthta hai.'],['box-model','Margin kya karta hai (aur gap kyun behtar).'],['css-custom-properties','Spacing ko variables me rakhna.']],
  after:[['flex','Items jagah kaise lete hain.'],['gap-c3','Grid me bhi wahi gap.'],['flexbox-patterns','Navbar, card row me gap ka use.']] },

'flex': {
  deep:[
   ['Free space ka hisaab kaise hota hai?', `Pehle har item ka **flex-basis** nikalo, unka jod container se ghataao. Jo bacha wo **free space**. Positive ho to [[flex-grow]] ke hisse me baanta jata hai ([[1]], [[2]] ho to 1:2). Negative ho (jagah kam) to [[flex-shrink]] x basis ke wazan se sikuda jata hai — bade basis wala zyada sikudta hai. Isliye [[flex:1]] (basis 0) me sab barabar chaudai ke ho jaate hain, aur [[flex:auto]] (basis auto) me content ke saath-saath baante jaate hain.`],
   ['min-width:0 ka sach', `Flex item ka [[min-width]] default [[auto]] hai: kam se kam content jitna. Isliye lamba text ya wide image ki wajah se [[flex:1]] item bhi sikud nahi pata aur layout bahar nikal jata hai. Fix: [[min-width:0]] (aur text me [[overflow:hidden; text-overflow:ellipsis]]). Ye flex ka sabse mashhoor bug hai.`]],
  compare:{title:'flex:1 vs flex:auto vs flex:none', head:['Baat','flex:1','flex:auto','flex:none'], rows:[
   ['Poora form','[[1 1 0%]]','[[1 1 auto]]','[[0 0 auto]]'],
   ['Shuruaat ka size','0 se (sab barabar)','Content ya width se','Content ya width'],
   ['Badhta/sikudta?','Dono','Dono','Dono nahi'],
   ['Kab','Barabar columns, content area','Content ke hisaab se baante','Icon, logo, pakka sidebar']]},
  before:[['flexbox-mental-model','Main axis par hi grow/shrink/basis kaam karte hain.'],['css-units','Basis ke liye px, rem, %.'],['box-model','[[box-sizing:border-box]] ka asar basis par.']],
  after:[['align-self-and-order','Item ki aur properties.'],['flexbox-patterns','Content area, sidebar, cards me [[flex]].'],['text-properties','Text ko ellipsis ("...") se kaatna ([[min-width:0]] ke saath).']] },

'align-self-and-order': {
  deep:[
   ['Order aur accessibility', `Browser keyboard focus, screen reader aur text selection **DOM order** me chalate hain. [[order]] sirf rang-roop badalta hai. Agar tum login button ko [[order:-1]] se sabse upar dikhao par DOM me wo aakhir me hai, to Tab dabate hi focus screen ke neeche se shuru hota hai. Chhote visual badlav (jaise mobile par image upar) theek, par asli order HTML me hi rakho.`],
   ['Auto margin ka chhupa jaadu', `Flex me auto margin **bachi hui poori jagah le leta hai** — isliye [[margin-left:auto]] item ko right dhakel deta hai, [[margin-top:auto]] column me item ko neeche, aur [[margin:auto]] dono axis me beech. [[justify-content]] se alag baat ye hai ki ye **ek item** ko chunta hai, baaki jagah par rehte hain. Navbar me logo | links aur card me button neeche — isi se.`]],
  compare:{title:'align-self vs order vs auto margin', head:['Baat','align-self','order','auto margin'], rows:[
   ['Kya badalta','Cross-axis jagah','Dikhne ka kram','Main axis par dhakelna'],
   ['Kis par','Ek item','Ek ya kai item','Ek item'],
   ['Accessibility khatra','Nahi','Haan (focus order)','Nahi'],
   ['Example','Ek badge upar','Mobile par image pehle','Logo left, login right']]},
  before:[['align-items','Container ka alignment jise self override karta hai.'],['flex','Main axis par size kaise tay hota hai.'],['keyboard-navigation','Tab/focus order DOM ke hisaab se kyun.']],
  after:[['flexbox-patterns','Navbar aur equal-height cards me inka use.'],['align-self-justify-self-place-self','Grid me wahi idea.'],['grid-template-areas','Grid me dikhne ka kram areas se.']] },

'flexbox-patterns': {
  deep:[
   ['Sticky footer ka formula', `[[body{display:flex; flex-direction:column; min-height:100dvh}]], [[main{flex:1}]], [[footer]] apne aap neeche. Content chhota ho to footer screen ke neeche chipka, bada ho to content ke baad. Pehle isko hack se banate the. [[dvh]] mobile browser ki address bar ko bhi sambhalta hai.`],
   ['Pattern chunne se pehle', `Pehle poochho: line kitni? ek (flex) ya kai (flex wrap ya grid)? items ka size content tay kare ya layout? Navbar, button group, form row, tags = flex. Cards ka grid jisme sab columns seedh me chahiye = Grid. Holy grail me bhi aaj kal Grid se cleaner banta hai (agle chapter me dekhoge).`]],
  compare:{title:'Pattern aur uski ek-line chaabi', head:['Pattern','Container','Item/Chaabi'], rows:[
   ['Navbar','[[display:flex; align-items:center]]','[[margin-left:auto]] pehle link par'],
   ['Card row','[[flex-wrap:wrap; gap]]','[[flex: 1 1 240px]]'],
   ['Centering','[[justify-content:center; align-items:center]]','[[min-height:100dvh]]'],
   ['Equal height + button neeche','Card [[flex-direction:column]]','Button [[margin-top:auto]]']]},
  before:[['flex','Items ka size kaise banta hai.'],['flex-wrap','Card row ka wrap.'],['align-self-and-order','Auto margin ka trick.'],['semantic-elements','Header, nav, main, footer wahi tags pattern me aate hain.']],
  after:[['build-responsive-navbar-and-card-layout-with-flexbox','Ab sab milakar project.'],['grid-vs-flexbox','Kab pattern flex ka nahi, grid ka hota hai.'],['container-queries','Container queries aur fluid layouts.']] },

'build-responsive-navbar-and-card-layout-with-flexbox': {
  deep:[
   ['Project ko kaise sochein', `Pehle HTML bina CSS ke likho aur dekho wo padhne layak hai. Phir mobile design: sab ek column. Phir bade screen par kya badalna hai, sirf wahi media query me. Navbar ko do hisse me socho: **logo** aur **links ka group** — group par [[margin-left:auto]]. Cards ko ek **component** socho: ek [[.card]] class jo kahin bhi chale.`],
   ['Review checklist', `(1) Sab kuch [[gap]] se, margin hack nahi? (2) [[flex-wrap]] ke bina to koi cheez bahar nahi nikalti? (3) Card text lamba karne par bhi button neeche? (4) Keyboard se har link tak, aur [[:focus-visible]] ring dikhta? (5) 360px par overflow nahi? (6) Contrast 4.5:1? Aakhri row ke cards phailna flex ki seema hai — Grid me [[auto-fill]] se hal hoga.`]],
  compare:{title:'Kamzor vs mazboot flex layout', head:['Baat','Kamzor','Mazboot'], rows:[
   ['Spacing','Har item par margin hack','Container par [[gap]]'],
   ['Responsive','Kai media queries aur fixed width','[[flex-wrap]] + [[flex: 1 1 basis]]'],
   ['Card button','Fixed height se bottom','[[margin-top:auto]] + column flex'],
   ['Accessibility','Outline hata diya','[[:focus-visible]] ring, semantic tags']]},
  before:[['flexbox-patterns','Navbar aur card row ke pattern.'],['build-style-the-html-resume-with-pure-css','Wahi styling soch, ab layout ke saath.'],['semantic-elements','Header, nav, main, article tags.']],
  after:[['grid-concepts','Ab 2-D layouts ka rasta.'],['grid-vs-flexbox','Flex aur Grid ka sahi chunav.'],['project-responsive-landing-page-hero-features-testimonia','Mobile-first aur final landing page.']] },

/* ================= CSS GRID ================= */

'grid-concepts': {
  deep:[
   ['Lines 1 se kyun, 0 se kyun nahi?', `Grid lines **1 se** number hoti hain (programming ka 0 nahi). N column ka grid me **N+1 lines**. Peeche se [[-1]] aakhri line, [[-2]] us se pehle. [[grid-column: 1 / -1]] isi wajah se poori chaudai hai. Dhyan: negative numbering sirf explicit grid ki taraf hoti hai — implicit tracks par [[-1]] ka asar nahi padta.`],
   ['Grid DevTools ka upyog', `Browser DevTools me [[display:grid]] wale element ke baaju me \"grid\" badge hota hai. Click karne par lines, numbers aur area names screen par overlay me dikhte hain. Naye ho to hamesha is overlay ko ON rakho — grid ke saare concepts aankh ke saamne dikh jaate hain.`]],
  compare:{title:'Line vs Track vs Cell vs Area', head:['Naam','Kya hai','Example'], rows:[
   ['Line','Numbered lakeer','[[grid-column: 1 / 3]]'],
   ['Track','Do lines ke beech ki patti (row ya column)','[[repeat(3, 1fr)]] = 3 tracks'],
   ['Cell','Ek row x ek column ka khaana','Graph copy ka ek box'],
   ['Area','Kai cells ka rectangle (naam wala bhi)','[[\"header header\"]]']]},
  before:[['display','[[display:grid]] bhi ek [[display]] maan hai.'],['flexbox-mental-model','1-D ka mental model, ab 2-D.'],['tables','Table me rows/columns ka dhancha — grid layout ka asli saathi.']],
  after:[['grid-template-columns-rows','Tracks ki list likhna.'],['grid-column-and-grid-row','Lines se items rakhna.'],['grid-template-areas','Areas ko naam dena.']] },

'grid-template-columns-rows': {
  deep:[
   ['Explicit tracks aur implicit rows', `Tum jo [[grid-template-columns/rows]] me likhte ho wo **explicit** grid. Bahut items aaye ya item ko list se bahar rakha, to browser **implicit** rows/columns banata hai ([[auto]] size, [[grid-auto-rows]] se badalte hain). Isliye sirf columns likhna aam hai — rows content se bante hain.`],
   ['Kab px, kab fr, kab auto?', `Pakka size chahiye (sidebar 240px, icon column) = [[px]]/[[rem]]. Bachi jagah baantna = [[fr]]. Content ke jitna = [[auto]]/[[max-content]]. Chaudai ka band ([[min, max]]) = [[minmax()]]. [[repeat()]] sirf likhne ka shortcut hai, naya behaviour nahi.`]],
  compare:{title:'px vs % vs fr vs auto (columns me)', head:['Baat','px','%','fr','auto'], rows:[
   ['Kisi par depend','Nahi','Container ki chaudai','Bachi jagah','Content'],
   ['Gap ke saath','Bahar nikal sakta','Bahar nikal sakta','Gap ghata ke baantta','Theek'],
   ['Responsive','Nahi','Haan','Haan','Haan'],
   ['Kab','Pakka sidebar','Kam use','Content area, equal columns','Labels, chhote columns']]},
  before:[['grid-concepts','Lines aur tracks ka matlab.'],['css-units','Pixel, rem, percent ka hisaab.'],['box-model','Item cell ke andar box ki tarah hi baithta hai.']],
  after:[['fr-unit-auto-min-content-max-content-minmax','Track sizes ke baaki rang.'],['auto-fill-vs-auto-fit','Repeat ka sabse mashhoor use.'],['implicit-grid','Jo tracks tumne nahi likhe.']] },

'fr-unit-auto-min-content-max-content-minmax': {
  deep:[
   ['1fr ka chhupa minimum', `[[1fr]] asal me [[minmax(auto, 1fr)]] hai. Yaani minimum **content ki chaudai** hai — bahut lamba text/code/image ho to column sikud nahi pata aur grid se bahar nikalta hai. Isliye content area ke liye aksar [[minmax(0, 1fr)]] likhte hain: minimum 0 hai to item [[overflow]] ke saath sambhal sakta hai.`],
   ['Algorithm ka chhota roop', `Grid pehle pakke (px) aur content-based (auto, min/max-content) tracks ka size nikalta hai, phir bachi jagah [[fr]] tracks me baantta hai. [[auto]] tracks bachi jagah me **khinch** bhi jaate hain (jab [[justify-content]] default ho); [[fr]] hamesha bachi jagah le leta hai. Isliye [[auto 1fr]] me auto column content jitna rehta hai aur 1fr baaki le leta hai.`]],
  compare:{title:'min-content vs max-content vs auto vs fit-content()', head:['Baat','min-content','max-content','auto','fit-content(300px)'], rows:[
   ['Text kaisa dikhta','Har shabd ek line me','Poora ek line me','Content, phir khinche','Content, par 300px tak'],
   ['Bahar nikalta?','Nahi','Haan (lamba text)','Nahi','Nahi'],
   ['Badhta?','Nahi','Nahi','Haan','Nahi (300px par ruka)'],
   ['Kab','Sabse tang column','Badge, label','Default','Label with cap']]},
  before:[['grid-template-columns-rows','Track list likhna.'],['css-calc-min-max-clamp','[[min()]] aur [[max()]] ka saathi [[minmax()]].'],['overflow','Overflow ka saath lamba content.']],
  after:[['auto-fill-vs-auto-fit','minmax ka sabse mashhoor use.'],['implicit-grid','Auto tracks ka asar.'],['subgrid','Parent ke tracks child ko dena.']] },

'auto-fill-vs-auto-fit': {
  deep:[
   ['Algorithm kaise chalta hai?', `Browser container ki chaudai ko [[minmax]] ke minimum se bhaga ke dekhta hai ki kitne column aayenge (poora number, neeche ki taraf round). Wahi count dono me banta hai. Fark ye ki items aane ke baad **khaali bache tracks** ko [[auto-fit]] 0px me collapse kar deta hai aur [[auto-fill]] unhe rakhta hai. Items kaafi hon to khaali track hota hi nahi, aur dono ek jaise dikhte hain.`],
   ['Chhoti screen ka bug', `[[minmax(280px, 1fr)]] hai aur container 260px ka (360px phone par padding ke baad) — column 280px me aayega aur bahar nikalega. Fix: [[minmax(min(280px, 100%), 1fr)]]. Ye ek line pichle kai bugs bachati hai.`]],
  compare:{title:'auto-fill vs auto-fit', head:['Baat','auto-fill','auto-fit'], rows:[
   ['Khaali tracks','Bache rehte hain','0px me collapse'],
   ['Kam items par','Chhote rehte hain (left me)','Phail jaate hain'],
   ['Items kaafi hon','Dono ek jaise','Dono ek jaise'],
   ['Kab','Cards ek jaisi chaudai rakhni ho','Items ko poori chaudai chahiye']]},
  before:[['grid-template-columns-rows','[[repeat()]] ka basic.'],['fr-unit-auto-min-content-max-content-minmax','[[minmax()]] ki samajh.'],['flex-wrap','Flex wala responsive tareeka.']],
  after:[['gap-c3','Auto grid me gap.'],['grid-vs-flexbox','Flex wrap se behtar kab.'],['media-queries','Media queries aur container queries.']] },

'gap-c3': {
  deep:[
   ['Gap aur fr ka hisaab', `Grid pehle sab gap jod ke total chaudai se ghataata hai, phir bachi jagah [[fr]] me baantta hai. 3 equal column, 16px gap me: container 600px to 600 - 32 = 568, har column ~189.3px. Isliye gap lagake bhi items kabhi bahar nahi nikalte. [[%]] width wale items me ye hisaab apne aap nahi hota.`],
   ['Subgrid aur gap', `Subgrid ka gap default me parent se aata hai. Chaho to subgrid par apna [[gap]] likh ke us ke andar alag rakh sakte ho — jaise parent me bade gap aur card ke andar chhote gap.`]],
  compare:{title:'Gap in Flex vs Grid', head:['Baat','Flex gap','Grid gap'], rows:[
   ['Syntax','[[gap]], [[row-gap]], [[column-gap]]','Bilkul wahi'],
   ['Kiske beech','Items aur lines ke beech','Tracks ke beech (rows aur columns)'],
   ['Kinaaron par','Nahi','Nahi'],
   ['Span wale item','Lagu nahi','Gap item ke andar aa jata hai']]},
  before:[['gap-c2','Flex me gap ka basic.'],['css-custom-properties','Spacing variables.'],['grid-template-columns-rows','Tracks jinke beech gap aata hai.']],
  after:[['grid-column-and-grid-row','Span karne par gap ka behaviour.'],['subgrid','Gap ka share.'],['build-responsive-pricing-cards-dashboard-layout-with-g','Project me gap.']] },

'grid-column-and-grid-row': {
  deep:[
   ['End line exclusive hai', `[[grid-column: 1 / 3]] me aakhri number **line** hai, track nahi. Item line 1 se line 3 tak phailta hai — yaani do tracks. Teen tracks chahiye to [[1 / 4]] ya [[span 3]]. Confusion se bachna ho to [[span]] use karo — wo seedha \"kitne tracks\" bolta hai.`],
   ['Overlap aur z-index', `Grid items ko ek hi cell me bhi rakh sakte ho. Banner par text ya image par badge isse bante hain. Kaun upar dikhega: pehle DOM me aane wala neeche, baad wala upar; [[z-index]] se badal sakte ho (grid items par bina [[position]] ke bhi z-index chalta hai). Overlap me contrast aur screen reader ke liye text ka order sochna na bhoolo.`]],
  compare:{title:'Teen tareeke ek hi kaam ke', head:['Baat','Line numbers','span','grid-area'], rows:[
   ['Example','[[grid-column: 2 / 5]]','[[grid-column: 2 / span 3]]','[[grid-area: 1 / 2 / 3 / 5]]'],
   ['Padhne me','Start aur end line','Kitne track','Chaaro line ek saath'],
   ['Poori chaudai','[[1 / -1]]','Total columns pata ho tabhi','[[1 / 1 / 2 / -1]]'],
   ['Kab','Exact placement','Responsive cards','Short, ek-line placement']]},
  before:[['grid-concepts','Lines aur tracks.'],['gap-c3','Gap span ke andar kaise aata hai.'],['z-index-and-stacking-contexts','Overlap me upar-neeche.']],
  after:[['grid-template-areas','Number ki jagah naam.'],['implicit-grid','Jab span se holes bane.'],['subgrid','Card ko kai rows phailana.']] },

'grid-template-areas': {
  deep:[
   ['Area names me line names ka jaadu', `Jab tum [[grid-area: header]] likhte ho, browser khud [[header-start]] aur [[header-end]] naam ki lines bana deta hai. Isliye [[grid-column: header-start / main-end]] jaise mix bhi chalte hain. Ye advanced baat hai — abhi bas itna yaad rakho ki naam sirf label nahi, lines bhi dete hain.`],
   ['Responsive layout sirf areas se', `[[.app{grid-template-areas: \"hd\" \"mn\" \"sb\" \"ft\"}]] mobile par, aur [[@media (min-width:800px){.app{grid-template-columns:220px 1fr; grid-template-areas: \"hd hd\" \"sb mn\" \"ft ft\"}}]] desktop par. Items par [[grid-area]] ek baar likha, HTML wahi — layout badal gaya. Dhyan: areas visual order badal sakte hain, par DOM order me hi content ka matlab rakho.`]],
  compare:{title:'grid-template-areas vs line numbers', head:['Baat','Named areas','Line numbers'], rows:[
   ['Padhne me','Naksha jaisa saaf','Number gino'],
   ['Layout badalna','Sirf string badlo','Har item ke numbers badlo'],
   ['Flexibility','Rectangle hi','Koi bhi jagah, overlap bhi'],
   ['Kab','Page skeleton, dashboard','Fine-tuning, overlap']]},
  before:[['grid-column-and-grid-row','Line numbers se placement.'],['semantic-elements','Header, nav, main, footer areas ke naam me.'],['css-custom-properties','Layout tokens.']],
  after:[['align-items-justify-items-place-items','Cell ke andar alignment.'],['build-responsive-pricing-cards-dashboard-layout-with-g','Dashboard project.'],['media-queries','Media queries se layout badalna.']] },

'align-items-justify-items-place-items': {
  deep:[
   ['Cell ke andar vs poora grid', `[[justify-items]] aur [[align-items]] har **cell ke andar** item ko hilate hain. Poore grid ko container ke andar hilana ho (jab tracks ka total container se chhota ho) to [[justify-content]] aur [[align-content]]; shorthand [[place-content]]. Ek hi naam ka alag matlab confusion deta hai — items = cell ke andar, content = poora grid.`],
   ['Stretch ke tootne ka kaaran', `Default [[stretch]] hai, par agar item par [[width]] ya [[height]] di hai to wo stretch nahi hota, start par baith jata hai. Image bhi aksar apne natural size par rehti hai. Isliye card grid me photo ko [[width:100%]] aur [[object-fit]] ke saath rakhte hain.`]],
  compare:{title:'items vs content (Grid me)', head:['Baat','align/justify-items','align/justify-content'], rows:[
   ['Kisko hilata','Cell ke andar ka item','Poore tracks ko container me'],
   ['Kab asar','Hamesha (cell bada ho to)','Jab tracks ka total < container'],
   ['Shorthand','[[place-items]]','[[place-content]]'],
   ['Default','[[stretch]]','[[normal]] / start']]},
  before:[['align-items','Flex me align-items.'],['justify-content','Flex me justify, Grid me ye content wala hai.'],['grid-column-and-grid-row','Cell/area kahan hain.']],
  after:[['align-self-justify-self-place-self','Ek item ka alag alignment.'],['object-fit-and-object-position','Image ko cell me fit karna.'],['grid-vs-flexbox','Alignment ka tulna.']] },

'align-self-justify-self-place-self': {
  deep:[
   ['Override ka niyam', `Container ka [[align-items/justify-items]] sab items ke liye default hai ([[auto]]); item par [[align-self/justify-self]] us default ko **sirf us item ke liye** override karta hai. Isliye grid me \"sab center, ek item corner me\" ka pattern: container par [[place-items:center]], item par [[place-self:start]].`],
   ['Real project me', `Card ke corner me \"New\" badge ([[place-self: start end]]), cell me icon ko beech me, ya form ke grid me button ko right par ([[justify-self:end]]). Flex me [[justify-self]] nahi chalta — main axis par dhakelne ke liye auto margin hota hai (flex ka chapter dekho).`]],
  compare:{title:'*-items vs *-self', head:['Baat','align/justify-items','align/justify-self'], rows:[
   ['Kahan likhte','Container par','Item par'],
   ['Kitno par asar','Sab items par','Ek item par'],
   ['Shorthand','[[place-items]]','[[place-self]]'],
   ['Flex me','[[align-items]] chalta, [[justify-items]] nahi','[[align-self]] chalta, [[justify-self]] nahi']]},
  before:[['align-self-and-order','Flex me align-self.'],['align-items-justify-items-place-items','Container ka alignment jise self override karta hai.']],
  after:[['implicit-grid','Auto-placed items ki jagah.'],['subgrid','Subgrid ke andar alignment.'],['grid-vs-flexbox','Alignment me Flex aur Grid ka farak.']] },

'implicit-grid': {
  deep:[
   ['Dense ka asli matlab', `Normal auto-placement ek cursor ki tarah aage badhta hai — agar bada item jagah me nahi aaya to wo agli row me jata hai aur peeche khaali cell chhod deta hai; cursor **peeche nahi lautta**. [[dense]] me cursor har item ke liye shuru se dhoondhta hai ki kahan jagah mil jaye, to holes bhar jaate hain. Cost: item ka visual order HTML se alag ho jata hai.`],
   ['Auto-rows ka best practice', `Card grid me [[grid-auto-rows: minmax(120px, auto)]] likho: kam se kam 120px, content bada ho to row bhi badhegi (text kate nahi). Fixed [[grid-auto-rows:120px]] me text bahar nikal sakta hai. Gallery me [[grid-auto-rows: 1fr]] sab rows ki unchai barabar kar deta hai (parent ki height ya sabse bade content ke hisaab se).`]],
  compare:{title:'Explicit vs Implicit grid', head:['Baat','Explicit','Implicit'], rows:[
   ['Kisne banaya','Tumne template me likha','Browser ne extra items ke liye'],
   ['Size kaise','[[grid-template-*]] se','[[grid-auto-rows/columns]] se'],
   ['Negative line','Kaam karti hai','Pahunchti nahi'],
   ['Kab','Fixed layout','Anjaan items (blog, products)']]},
  before:[['grid-template-columns-rows','Explicit tracks.'],['grid-column-and-grid-row','Span se holes kaise bante hain.'],['fr-unit-auto-min-content-max-content-minmax','Auto aur minmax tracks.']],
  after:[['subgrid','Parent ke tracks child ko dena.'],['grid-vs-flexbox','Dense gallery vs flex.'],['build-responsive-pricing-cards-dashboard-layout-with-g','Auto rows project me.']] },

'subgrid': {
  deep:[
   ['Pehle ka dard', `Pehle card ke andar nested grid banao to wo **apne** tracks banata tha — parent ke tracks se koi wasta nahi. To cards ke beech title/text/button ek line me laane ke liye fixed height ya JS lagani padti thi. Subgrid ne ye kaam CSS me laa diya.`],
   ['Kab use karo, kab nahi', `Jab bachchon ko **parent ki lines se** milana ho: cards ke andar ke hisse, form ke label/input columns, table jaisa layout. Agar sirf ek card ke andar ka hi layout chahiye aur parent se match ki zaroorat nahi to normal nested grid ya flex kaafi hai. Fallback ke liye [[@supports (grid-template-rows: subgrid)]] use karo.`]],
  compare:{title:'Subgrid vs Nested grid vs Flex column', head:['Baat','Subgrid','Nested grid','Flex column (card)'], rows:[
   ['Tracks kiske','Parent ke','Apne alag','Koi nahi (ek axis)'],
   ['Cards ke beech title/text/button ek seedh','Haan','Nahi','Sirf button neeche'],
   ['Support','Chrome/Edge 117+, Firefox 71+, Safari 16+','Sab','Sab'],
   ['Kab','Cross-card alignment','Card ke andar ka alag layout','Simple stack']]},
  before:[['grid-template-columns-rows','Parent ke tracks.'],['grid-column-and-grid-row','Card ko kai rows span karana.'],['gap-c3','Gap inherit hota hai.']],
  after:[['grid-vs-flexbox','Kab subgrid, kab flex.'],['build-responsive-pricing-cards-dashboard-layout-with-g','Pricing cards me subgrid se alignment.'],['container-queries','Container queries ke saath component layout.']] },

'grid-vs-flexbox': {
  deep:[
   ['Content-out vs Layout-in', `Flex me **items** layout ko aakaar dete hain: unki natural chaudai se line banti hai, phir grow/shrink se jagah baanti hai. Grid me **layout** items ko aakaar deta hai: pehle tracks tay hote hain, phir item cell me fit hota hai. Isliye Flex tab behtar jab items ka size pata nahi; Grid tab jab layout ka naksha pata ho.`],
   ['Dono saath, har jagah', `Ek aam page: body [[display:grid]] (header, sidebar, main, footer), header ke andar [[display:flex]] (logo | links), main ke andar card grid, har card ke andar [[display:flex; flex-direction:column]]. Koi ek tool sab jagah nahi — jahan jo seedha kaam kare.`]],
  compare:{title:'Grid vs Flexbox', head:['Baat','Flexbox','Grid'], rows:[
   ['Dimension','1-D (ek axis)','2-D (rows + columns)'],
   ['Soch','Content-first','Layout-first'],
   ['Wrap ke baad columns','Seedh me nahi','Seedh me'],
   ['Kab','Navbar, button group, card ka andar','Page skeleton, dashboard, gallery, pricing']]},
  before:[['flexbox-patterns','Flex ke patterns.'],['grid-template-areas','Grid ka page skeleton.'],['auto-fill-vs-auto-fit','Responsive grid.']],
  after:[['build-responsive-pricing-cards-dashboard-layout-with-g','Grid ka project.'],['mobile-first-approach','Layout ko responsive banana.']] },

'build-responsive-pricing-cards-dashboard-layout-with-g': {
  deep:[
   ['Project ko kaise sochein', `Pehle kaagaz par naksha: mobile par kya aata hai (ek column), desktop par kya. Phir areas ke naam tay karo. Pricing cards me pehle content likho (naam, price, features, button), phir grid se baitho. Chhoti cheezein pehle: spacing scale ([[8, 16, 24]]), 2 rang, 1 font.`],
   ['Review checklist', `(1) [[auto-fit]] me [[min(240px,100%)]] lagaya, 360px par overflow nahi? (2) Pricing cards ke button barabar line me? (3) Dashboard me [[min-height:100dvh]] aur footer neeche? (4) Areas sirf container par badle? (5) Tab order HTML ke hisaab se sahi? (6) Pro card sirf rang se nahi, text se bhi alag? (7) Contrast 4.5:1 aur [[:focus-visible]] ring?`]],
  compare:{title:'Kamzor vs mazboot grid', head:['Baat','Kamzor','Mazboot'], rows:[
   ['Responsive','Kai media queries aur fixed widths','[[auto-fit]] + [[minmax(min(240px,100%),1fr)]]'],
   ['Layout badalna','Har item ka number badlo','[[grid-template-areas]] badlo'],
   ['Card button','Fixed height','Grid rows [[auto auto 1fr auto]]'],
   ['Spacing','Margin hacks','[[gap]] + variable']]},
  before:[['grid-template-areas','Dashboard areas.'],['auto-fill-vs-auto-fit','Responsive cards.'],['build-responsive-navbar-and-card-layout-with-flexbox','Flex ka pichla project.']],
  after:[['project-responsive-landing-page-hero-features-testimonia','Mobile-first, container queries aur final landing page.'],['events-addeventlistener','Pricing toggle (monthly/yearly) JS se.']] },
};

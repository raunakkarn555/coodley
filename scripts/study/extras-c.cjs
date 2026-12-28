// Extra depth for Stage 1.2 · Chapter 1 (CSS Core)
module.exports = {
'box-model': {
  deep:[
   ['Margin collapse kya hota hai?', `Upar-neeche wale do block elements ke margin **jud kar bade wale jitna** ho jaate hain, jodte nahi. 30px aur 20px mile to 50px nahi, **30px**. Parent aur pehle/aakhri bachche ke margin bhi collapse ho sakte hain. Flex/Grid ke andar ye nahi hota.`],
   ['Real project me', `Har project ki pehli line: [[*,*::before,*::after{box-sizing:border-box}]]. Tailwind aur Bootstrap bhi yahi karte hain. Isse har component ka size predictable ho jata hai aur "100% + padding = bahar nikal gaya" wala bug khatam.`]],
  compare:{title:'content-box vs border-box', head:['Baat','content-box (default)','border-box'], rows:[
   ['width me kya judta','Sirf content','Content + padding + border'],
   ['200px + 20px padding + 5px border','Total 250px','Total 200px'],
   ['Layout ka hisaab','Mushkil','Aasaan, predictable'],
   ['Aaj kya use karein','Nahi','Haan, hamesha']]},
  before:[['semantic-elements','Har semantic tag ([[header]], [[section]]) bhi ek box hi hai.'],['html-document-structure','Browser [[body]] ke andar har cheez ko box me badal deta hai.']],
  after:[['display','Box ka behaviour [[display]] se badalta hai.'],['positioning','Box ko khisakane ke tareeke.'],['flexbox-mental-model','Flex me har item ek box hota hai.'],['style-getcomputedstyle','JS se element ka size naapna ([[getBoundingClientRect]]).']] },

'selectors': {
  deep:[
   ['Browser selector ko ulta (right-to-left) padhta hai', `[[.card p span]] ke liye browser pehle har [[span]] dhoondhta hai, phir dekhta hai uska koi [[p]] parent hai, phir [[.card]]. Isliye **sabse daayen wala hissa** (key selector) saaf aur chhota rakho; bahut lambi chain na banao.`],
   ['Attribute selectors kab kaam aate hain?', `Jab HTML par class lagana mumkin na ho: CMS ka content, PDF/external links ke icons ([[a[href$=".pdf"]]]), form inputs ([[input[type="checkbox"]]]), ya JS ka [[data-*]] state ([[[data-open="true"]]]).`]],
  compare:{title:'Element vs Class vs ID vs Attribute', head:['Selector','Pakadta kise hai','Specificity','Kab'], rows:[
   ['[[p]]','Saare [[<p>]]','Sabse kam','Base styles'],
   ['[[.card]]','[[class="card"]] wale','Beech ki','Roz ki styling (best)'],
   ['[[#logo]]','Ek unique element','Bahut zyada','JS/anchor target; styling me kam'],
   ['[[[data-x]]]','Attribute wale','Class jitni','State aur CMS content']]},
  before:[['global-attributes','[[id]], [[class]], [[data-*]] — jinhe ab selector se pakadte ho.'],['text-hierarchy','Element selectors ([[h1]], [[p]]) ka pehla use.']],
  after:[['combinators','Selectors ko rishte se jodna.'],['pseudo-classes','Selector me "halat" jodna.'],['cascade','Kaun sa selector jeetega.'],['selecting-elements','[[querySelector]] me yahi selectors JS me bhi chalte hain.']] },

'combinators': {
  deep:[
   ['Nested list ka classic jaal', `[[ul li{color:red}]] andar ki nested list ke [[li]] ko bhi lal kar dega (descendant). [[ul > li]] sirf seedhe [[li]]. Dropdown menus me ye farak bahut bada hota hai.`],
   ['Sibling combinators ka kamaal', `[[label + input]] — label ke turant baad ka input. [[input:checked + label]] — checkbox tick hone par agle label ko style (JS ke bina toggle!). [[.item + .item{margin-top:8px}]] — "owl selector" jaisa: pehle ko chhodkar baaki me gap.`]],
  compare:{title:'Chaar combinators ek nazar me', head:['Combinator','Likhne ka tareeka','Matlab'], rows:[
   ['Descendant','[[div p]] (space)','div ke andar kahin bhi ka p'],
   ['Child','[[div > p]]','div ka seedha bachcha p'],
   ['Adjacent sibling','[[h2 + p]]','h2 ke turant baad ka ek p'],
   ['General sibling','[[h2 ~ p]]','h2 ke baad ke saare p (same parent)']]},
  before:[['selectors','Pehle element/class pakadna seekha, ab unka rishta.'],['lists-ul-ol-dl','Nested lists me [[>]] sabse zyada kaam aata hai.']],
  after:[['pseudo-classes','Combinators + [[:not()]], [[:has()]] = shaktishali selectors.'],['gap-c2','[[.item + .item]] jaisa spacing pattern flex ke [[gap]] se badal gaya.']] },

'pseudo-classes': {
  deep:[
   ['nth-child ka formula (an+b)', `[[:nth-child(2n+1)]] — n = 0,1,2,... se 1,3,5 (odd). [[3n]] = 3,6,9. [[n+3]] = teesre se aage sab. [[-n+3]] = sirf pehle teen. [[:nth-last-child()]] peeche se ginta hai.`],
   ['Aaj :has() kyun bada hai', `Pehle "parent ko child ke hisaab se style" karne ke liye JS likhna padta tha. Ab [[.card:has(img)]], [[label:has(input:checked)]], [[form:has(:invalid)]] sirf CSS se. (Support check karna — aaj ke major browsers me hai.)`]],
  compare:{title:':is() vs :where() vs :not()', head:['','Kya karta hai','Specificity'], rows:[
   ['[[:is(h1,h2)]]','Kisi ek se match','Sabse bhaari argument jitni'],
   ['[[:where(h1,h2)]]','Bilkul :is jaisa','Hamesha 0 (aasani se override)'],
   ['[[:not(.x)]]','Jo ye nahi','Argument jitni'],
   ['[[:has(img)]]','Jiske andar ye ho','Argument jitni']]},
  before:[['focus-styles','[[:focus-visible]] ka asli upyog.'],['combinators','Rishte wale selectors ke saath jodte hain.'],['links-anchor-tag','Link states ([[:visited]], [[:hover]]).']],
  after:[['pseudo-elements','Halat ke baad ab "hissa".'],['cascade','Specificity ki ginti me pseudo-classes bhi judte hain.'],['classlist','JS se class toggle karke bhi aise states banate hain.']] },

'pseudo-elements': {
  deep:[
   ['::before/::after ke asli upyog', `Icons (icon-font ya [[content:url()]]), quotes, "required" ka laal star, clearfix ([[content:""; display:table; clear:both]]), tooltip ka teer, ya ek decorative overlay. Ye element ke **andar** bante hain, isliye [[<img>]] jaise "khaali" tags par nahi chalte.`],
   ['Selection aur placeholder me limit', `[[::selection]] me sirf kuch hi properties chalti hain (rang, background, text-shadow). [[::placeholder]] ka default halka rang contrast fail kar sakta hai — usse sahi gehra rakho.`]],
  compare:{title:'Pseudo-class vs Pseudo-element', head:['','Pseudo-class','Pseudo-element'], rows:[
   ['Colon','Ek [[:]]','Do [[::]]'],
   ['Kya hai','Element ki halat/position','Element ka hissa ya nakli element'],
   ['Example','[[:hover]], [[:nth-child]]','[[::before]], [[::first-letter]]'],
   ['[[content]] chahiye?','Nahi','[[::before/::after]] ke liye haan']]},
  before:[['pseudo-classes','Halat ke baad ab hissa.'],['images-alt-srcset','[[::before]] se sajawati icons — asli content nahi.']],
  after:[['backgrounds','Decorative overlays aur gradients [[::after]] me.'],['text-properties','[[::first-line]] aur text ke baaki niyam.'],['tailwind-css','Tailwind me bhi [[before:]] aur [[after:]] variants hote hain.']] },

'cascade': {
  deep:[
   ['Poora algorithm ek line me', `Browser har property ke liye **sabhi matching rules** ikattha karta hai, phir: (1) origin aur [[!important]] se chhanta hai, (2) cascade layers dekhta hai, (3) specificity ginta hai, (4) bachi tie me **baad me likha** rule jitata hai. Inline [[style=""]] normal rules me sabse ooncha hai.`],
   ['Specificity-war se kaise bachein', `Ek niyam: **ek-class-ek-kaam**. ID se styling mat karo, [[!important]] sirf utility ya a11y overrides ke liye. Reset/base ko [[:where()]] ya [[@layer]] me daalo taaki baaki code ko override ke liye hathiyaar na uthana pade.`]],
  compare:{title:'Specificity ki ginti', head:['Selector','Inline, ID, Class, Element','Taakat'], rows:[
   ['[[p]]','0, 0, 0, 1','Sabse halka'],
   ['[[.card p]]','0, 0, 1, 1','Class + element'],
   ['[[#x p]]','0, 1, 0, 1','Ek ID = bahut'],
   ['[[style=""]]','1, 0, 0, 0','Inline (sabse upar)']]},
  before:[['selectors','Selectors ki taakat yahin tay hoti hai.'],['pseudo-classes','[[:where()]]/[[:is()]] ki specificity.']],
  after:[['inheritance','Jo rule jeet gaya wo bachchon tak kaise jata hai.'],['css-layers','[[@layer]] se cascade ka order khud tay karna.'],['tailwind-css','Utility-first me specificity ki problem lagbhag khatam.']] },

'inheritance': {
  deep:[
   ['Kaise jaanein kaunsi property inherit hoti hai?', `MDN/DevTools me har property ke saath "Inherited: yes/no" likha hota hai. Thumb-rule: **text se judi** = haan (color, font, line-height); **box/layout se judi** = nahi (margin, border, background, display).`],
   ['unset aur revert ka asli fark', `[[unset]] = "agar property inherited hai to [[inherit]], warna [[initial]]". [[revert]] = "browser ke default style par laut jao" (jaise [[<ul>]] ka default bullet/padding). Component ko poori tarah reset karne me [[all: revert]] ya [[all: unset]] bhi use hota hai.`]],
  compare:{title:'inherit vs initial vs unset vs revert', head:['Keyword','Maan kahan se','Kab'], rows:[
   ['[[inherit]]','Parent se (zabardasti)','Button ko parent ka font dena'],
   ['[[initial]]','CSS spec ka default','Property ko ekdum shuru wale maan par'],
   ['[[unset]]','Inherited? → inherit, nahi → initial','Smart reset'],
   ['[[revert]]','Browser ka default style','Author CSS hatana']]},
  before:[['cascade','Jeetne ke baad ki kahani — rule bachchon tak kaise jata hai.'],['text-hierarchy','Heading/paragraph par font ka inherit hona.']],
  after:[['typography','Typography zyadatar inherited hai — [[body]] par set karo.'],['css-custom-properties','CSS variables bhi inherit hote hain.'],['usecontext','Theme/context ka vichaar inheritance se milta-julta hai.']] },

'display': {
  deep:[
   ['Block, inline ka andar ka farak', `Block box apne parent ki **poori chaudai** leta hai aur upar-neeche **line ke tod** ke saath aata hai. Inline box line ke andar text ki tarah bahta hai; uski unchai [[line-height]] se aati hai, [[height]] se nahi. Isi liye [[<img>]] ke neeche ek chhoti si khaali jagah dikhti hai (baseline gap) — fix: [[display:block]].`],
   ['none vs visibility vs opacity vs hidden attribute', `[[display:none]]: jagah bhi gayi, screen reader bhi chhodta hai. [[visibility:hidden]]: jagah rahti hai, screen reader chhodta hai. [[opacity:0]]: jagah rahti hai aur **clickable + screen reader ko dikhta** rehta hai! HTML ka [[hidden]] attribute bhi [[display:none]] jaisa hi hai.`]],
  compare:{title:'block vs inline vs inline-block', head:['','block','inline','inline-block'], rows:[
   ['Nayi line?','Haan','Nahi','Nahi'],
   ['width/height','Maanta','Nahi maanta','Maanta'],
   ['Upar-neeche margin','Kaam karta','Nahi','Kaam karta'],
   ['Examples','[[div]], [[p]]','[[span]], [[a]]','[[button]], [[img]]']]},
  before:[['box-model','Har element ek box — ab ye box kaise bichhe.'],['semantic-elements','Semantic tags zyadatar [[block]] hote hain.']],
  after:[['positioning','Flow se bahar nikalna.'],['flexbox-mental-model','[[display:flex]] se bachchon ka layout.'],['grid-concepts','[[display:grid]] se 2D layout.']] },

'positioning': {
  deep:[
   ['Normal flow se bahar kya hota hai?', `[[absolute]] aur [[fixed]] element **flow se bahar** nikal jaate hain — baaki elements ko lagta hai wo wahan hai hi nahi, isliye parent ki height ghat sakti hai. [[relative]] aur [[sticky]] flow me rehte hain (apni jagah bachi rehti hai).`],
   ['sticky kab kaam nahi karta', `Teen common wajah: (1) [[top]] (ya left/bottom) di hi nahi, (2) kisi parent par [[overflow:hidden/auto]] hai, (3) parent itna chhota hai ki chipakne ki jagah hi nahi. DevTools me ancestors me [[overflow]] dhoondho.`]],
  compare:{title:'Chaar position ek nazar me', head:['Value','Kis ke hisaab se','Flow me?'], rows:[
   ['[[relative]]','Apni asli jagah','Haan (jagah bachi)'],
   ['[[absolute]]','Sabse paas ka positioned parent','Nahi'],
   ['[[fixed]]','Viewport (screen)','Nahi'],
   ['[[sticky]]','Scroll ke hisaab se chipakna','Haan']]},
  before:[['display','Flow kya hai, wo pehle dekha.'],['box-model','Box ko khisakane se pehle uski jagah samjho.'],['skip-links-landmarks-headings','Skip link ko [[absolute]] karke chhupane/dikhane ka tareeka.']],
  after:[['z-index-and-stacking-contexts','Parton ka order.'],['flexbox-patterns','Zyadatar layouts ab flex/grid se banate hain.'],['portals','Modal/tooltip positioning.']] },

'z-index-and-stacking-contexts': {
  deep:[
   ['Debug karne ka tareeka', `1) DevTools me element ke parents ek-ek karke dekho: kisi par [[transform]], [[opacity<1]], [[filter]], [[position+z-index]] to nahi? 2) Chrome DevTools ka "Layers" 3D view ya "Computed" se confirm karo. 3) Jahan folder bana hai wahan [[z-index]] set karo, ya element ko us folder se bahar nikalo.`],
   ['Z-index ka design system', `Variables me naam do: [[--z-dropdown:10; --z-sticky:20; --z-modal:100; --z-toast:200]]. Kabhi 9999 mat likho — baad me "isse bhi bada" ki daud shuru ho jati hai.`]],
  compare:{title:'z-index kab kaam karta hai', head:['Element','z-index kaam karega?','Wajah'], rows:[
   ['[[position:static]]','Nahi','Positioned nahi hai'],
   ['[[position:relative]]','Haan','Positioned hai'],
   ['Flex/Grid ka bachcha','Haan','Static par bhi chalta hai'],
   ['Naye context ke andar ka bachcha','Sirf us folder me','Bahar ke elements se muqabla nahi']]},
  before:[['positioning','z-index positioned elements ke saath chalta hai.'],['transform','[[transform]]/[[opacity]] naya context banate hain.']],
  after:[['transform','Transform ke side-effect me ye yaad rakhna.'],['portals','Modal ko [[body]] ke seedhe andar render karke context se bachna.']] },

'css-units': {
  deep:[
   ['rem se accessibility kaise judti hai?', `User browser me font-size 20px kar le, to [[rem]] me likhi cheezein 25% badi ho jaati hain. [[px]] me likhi cheezein nahi hilti. Isliye font aur spacing [[rem]] me — ye WCAG ke text-resize ke saath bhi sahi baithta hai.`],
   ['vh/dvh aur mobile ki sachchai', `Mobile browser ki address bar scroll par chhup jati hai, isliye [[100vh]] kabhi zyada ho jata hai. [[svh]] hamesha chhoti screen (bar dikhte hue), [[lvh]] bar ke bina, aur [[dvh]] saath-saath badalta hai. Hero/full-screen section ke liye [[min-height:100dvh]].`]],
  compare:{title:'px vs em vs rem vs %', head:['Unit','Kis ke hisaab se','Kab'], rows:[
   ['[[px]]','Fixed','Border, shadow, chhoti decoration'],
   ['[[em]]','Us element ka font-size','Button padding jo text ke saath badhe'],
   ['[[rem]]','Root ka font-size','Font aur spacing (best)'],
   ['[[%]]','Parent ka size','Fluid widths']]},
  before:[['box-model','Size kis unit me naapte hain.'],['meta-tags','Viewport tag ke bina [[vw]] ka matlab hi badal jata hai.']],
  after:[['css-calc-min-max-clamp','Units ko milake fluid sizing.'],['typography','Font-size ke liye [[rem]].'],['mobile-first-approach','Mobile-first aur media queries.']] },

'colors': {
  deep:[
   ['hsl se palette banana', `Ek brand rang chuno ([[hsl(160 80% 40%)]]). Hue wahi rakho, **Lightness** badal ke shades banao (20%, 30%, ... 90%) — poori palette 10 minute me. Dark theme ke liye lightness ulat do.`],
   ['Transparency aur color-mix()', `[[rgb(0 0 0 / 40%)]] se overlay. [[color-mix(in srgb, var(--accent) 80%, white)]] se hover shade — variable badla to shade apne aap badla. Contrast phir bhi khud jaanchna: text par 4.5:1.`]],
  compare:{title:'Rang likhne ke tareeke', head:['Format','Example','Kab achha'], rows:[
   ['Hex','[[#3de8b0]]','Design tool se copy-paste'],
   ['rgb()','[[rgb(61 232 176 / 50%)]]','Transparency'],
   ['hsl()','[[hsl(160 80% 56%)]]','Shades/palette banana (best)'],
   ['color-mix()','[[color-mix(in srgb, red 30%, blue)]]','Variable se hover/tint']]},
  before:[['color-contrast','Rang chunte waqt contrast ka niyam.'],['accessible-forms','Error ka rang + text dono.']],
  after:[['backgrounds','Rang se gradient.'],['css-custom-properties','Rang-palette ko variables me.'],['media-queries','Dark mode ([[prefers-color-scheme]]).']] },

'typography': {
  deep:[
   ['System font stack ki taakat', `[[font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif]] — koi download nahi, har device par uska apna sundar font. Brand font chahiye to 1-2 weights hi load karo aur [[font-display:swap]] lagao.`],
   ['Padhne layak text ke 4 niyam', `1) Line ki lambai 45–75 akshar ([[max-width:65ch]]). 2) [[line-height]] 1.5–1.7. 3) Text aur background ka contrast 4.5:1. 4) Body font kam se kam 16px (1rem).`]],
  compare:{title:'line-height ke tareeke', head:['Likha','Natija','Rai'], rows:[
   ['[[1.6]]','Font-size ka 1.6 guna','Sahi'],
   ['[[160%]]','Parent ke font-size ka 160% (inherit me galat)','Bacho'],
   ['[[24px]]','Fixed, font badhe to takraye','Bacho']]},
  before:[['text-hierarchy','Heading/paragraph ka sahi HTML — ab unka dikhna.'],['inheritance','Font [[body]] par set hote hi neeche tak utarta hai.']],
  after:[['text-properties','Text ko kaatna, rokna, sajana.'],['css-calc-min-max-clamp','[[clamp()]] se fluid font-size.'],['core-web-vitals','Web font loading aur preload.']] },

'text-properties': {
  deep:[
   ['Multi-line ellipsis ka tareeka', `[[display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden]] — "teen line ke baad ..." (aaj ke major browsers me chalta hai; naya [[line-clamp]] standard bhi aa raha hai).`],
   ['Lambe URL/word se layout tootna', `Lambe bina-space wale text ke liye [[overflow-wrap:anywhere]] ya [[word-break:break-word]]. Flex/grid items me bhi [[min-width:0]] zaroor lagana padta hai warna ellipsis kaam nahi karta.`]],
  compare:{title:'white-space ke maan', head:['Value','Spaces/newlines','Line todta?'], rows:[
   ['[[normal]]','Ek space bacha ke','Haan'],
   ['[[nowrap]]','Ek space','Nahi'],
   ['[[pre]]','Jaisa likha','Nahi'],
   ['[[pre-wrap]]','Jaisa likha','Haan']]},
  before:[['typography','Font ke baad text ka vyavhaar.'],['html-entities','[[&nbsp;]] aur [[white-space]] dono line todne ko roke ka alag tareeka.']],
  after:[['overflow','Ellipsis ka asli saathi [[overflow:hidden]].'],['flex','Flex item me [[min-width:0]] ka raaz.']] },

'backgrounds': {
  deep:[
   ['Kai backgrounds ek saath', `[[background: linear-gradient(rgba(0,0,0,.5),rgba(0,0,0,.5)), url(hero.jpg) center/cover]] — pehle wala upar. Photo ke upar kaala parda laga ke text readable ho jata hai. Photo ke liye background-image tab jab wo sirf sajawat ho; asli photo ke liye [[<img>]] + alt.`],
   ['cover vs contain', `[[cover]]: dabba bhar do, ratio bacha ke, hissa kat sakta hai. [[contain]]: poori photo, kinare khaali. Chehra dikhana ho to [[background-position: center 20%]].`]],
  compare:{title:'background-size', head:['Value','Photo ka haal','Khaali jagah?'], rows:[
   ['[[cover]]','Dabba poora, kuch kata','Nahi'],
   ['[[contain]]','Poori photo','Haan ho sakti'],
   ['[[100% 100%]]','Kheench jati','Nahi (par bigadti)'],
   ['[[auto]]','Original size','Ho sakti']]},
  before:[['colors','Rang se gradient.'],['images-alt-srcset','Asli photo [[<img>]] me, sajawat background me.']],
  after:[['borders','Frame ki taraf.'],['object-fit-and-object-position','[[<img>]] ke liye [[cover]] ka bhai.'],['core-web-vitals','Hero image optimisation (WebP/AVIF).']] },

'borders': {
  deep:[
   ['Ek-taraf border se trick', `Triangle/arrow: width=height=0 ke saath teen taraf [[transparent]] aur ek taraf rangeen border — tooltip ka teer. Aaj [[clip-path]] bhi aasan tareeka hai.`],
   ['Outline ko focus ring ke liye kyun chunte hain', `[[outline]] layout nahi badalta aur high-contrast mode me bhi dikhta hai. [[outline-offset]] se gap, aur modern browsers me ye [[border-radius]] ko follow karta hai. Isliye focus ring me hamesha outline.`]],
  compare:{title:'border vs outline vs box-shadow', head:['','border','outline','box-shadow'], rows:[
   ['Jagah leta?','Haan','Nahi','Nahi'],
   ['Radius follow?','Haan','Haan (aaj ke browsers)','Haan'],
   ['Focus ring','Layout hilega','Best','High-contrast me gayab ho sakta'],
   ['Alag-alag taraf','Haan','Nahi','Haan (offset se)']]},
  before:[['focus-styles','Outline ka asli kaam wahin dekha.'],['box-model','Border box ka hissa hai.']],
  after:[['box-shadow-and-text-shadow','Border jaisa asar bina jagah liye.'],['tailwind-css','[[ring]] utilities outline/shadow par hi bani hain.']] },

'box-shadow-and-text-shadow': {
  deep:[
   ['Elevation system', `Material-style: 4 level banao — [[--e1]] chhoti (card), [[--e2]] (hover), [[--e3]] (dropdown), [[--e4]] (modal). Har level me do-do shadow layer. Variables me rakho taaki poori site me ek jaisa depth ho.`],
   ['Performance ka dhyan', `Bade blur wali shadow ko animate mat karo — bahut repaint hota hai. Alternative: shadow ko [[::after]] me rakho aur uski [[opacity]] animate karo.`]],
  compare:{title:'box-shadow vs filter: drop-shadow()', head:['','box-shadow','drop-shadow()'], rows:[
   ['Kiski chhaya','Dabbe (border-box) ki','Asli shape (transparent PNG/SVG) ki'],
   ['Inset','Haan','Nahi'],
   ['Spread','Haan','Nahi'],
   ['Kab','Cards, buttons','Cutout icon/photo']]},
  before:[['borders','Border ke baad bina jagah liye depth.'],['colors','Rangeen shadows ke liye rgba/hsl.']],
  after:[['filter-and-backdrop-filter','Shape-follow [[drop-shadow]].'],['transitions','Hover par shadow ka smooth badlav (halke se).'],['design-tokens','Elevation tokens.']] },

'css-custom-properties': {
  deep:[
   ['Theme switch ka poora flow', `[[:root]] me light values, [[[data-theme="dark"]]] me dark values; button par JS bas [[document.documentElement.dataset.theme="dark"]] likhta hai. CSS me kuch nahi badalta — sirf variables. Isi tareeke se Coodley ki study pages bhi dark/light chalte hain.`],
   ['Variable aur calc() ka jodna', `[[--gap:8px]] rakho, [[padding: calc(var(--gap) * 2)]]. Spacing scale ek jagah tay: [[--s1:.25rem; --s2:.5rem; --s3:1rem]]. Variable ke andar bhi variable chal sakta hai: [[--btn-bg: var(--accent)]].`]],
  compare:{title:'CSS variable vs Sass variable', head:['','CSS [[--var]]','Sass [[$var]]'], rows:[
   ['Kab kaam','Browser me, live','Compile ke samay'],
   ['JS se badal sakte?','Haan','Nahi'],
   ['Scope/inherit','Haan (cascade)','Nahi'],
   ['Dark mode','Aasaan','Dobara compile']]},
  before:[['inheritance','Variables bhi inherit hote hain.'],['colors','Rang ko variable me.']],
  after:[['transitions','Variable badalne par transition.'],['style-getcomputedstyle','[[setProperty]] se live theme.'],['sass-scss','Dark mode, Sass vs native variables, design tokens.']] },

'transitions': {
  deep:[
   ['Kaunsi properties smooth chalti hain', `[[transform]] aur [[opacity]] GPU par chalti hain — ekdum smooth. [[background-color]], [[box-shadow]], [[color]] theek. [[width/height/top/left]] layout dobara karwate hain — bhaari. [[display]] animate nahi hota; usi ke liye [[opacity]] + [[visibility]] ya [[@starting-style]] jaise naye tareeke aate hain.`],
   ['cubic-bezier ko aasaani se samjho', `4 numbers = do control-point ka (x1,y1,x2,y2) curve. Khud likhne ki zaroorat nahi — DevTools ka curve-editor ya kisi easing generator se chuno. Ek achhi default: [[cubic-bezier(.2,.8,.2,1)]] (jhat se shuru, dheere khatam).`]],
  compare:{title:'transition vs animation', head:['','transition','animation'], rows:[
   ['Trigger','Halat badalna ([[:hover]], class)','Apne aap / kabhi bhi'],
   ['Padav','Do (shuru, ant)','Kai ([[@keyframes]])'],
   ['Loop','Nahi','Haan ([[infinite]])'],
   ['Kab','Hover/focus effect','Loader, intro']]},
  before:[['pseudo-classes','Hover/focus se transition chalta hai.'],['prefers-reduced-motion','Motion ka samman.'],['focus-styles','Focus par bhi transition lagao.']],
  after:[['animations','Kai-padav wali motion.'],['transform','Transition ke saath best jodi.'],['classlist','JS se class toggle karke transition chalana.']] },

'animations': {
  deep:[
   ['Kaise sochein: keyframes ek storyboard', `Pehle kagaz par 3-4 padav likho (shuru → beech → ant), phir percentages me convert karo. [[animation-direction: alternate]] se aage-peeche apne aap; [[animation-iteration-count]] se kitni baar; [[animation-delay]] se stagger (list ke har item par badhta delay).`],
   ['Accessibility ke 3 niyam', `1) [[prefers-reduced-motion]] me band/halka karo. 2) 5 second se zyada chalti motion par pause ka tareeka do. 3) Ek second me 3 baar se zyada chamakne wali cheez kabhi nahi (seizure ka khatra).`]],
  compare:{title:'animation-fill-mode', head:['Value','Shuru se pehle (delay)','Khatam hone ke baad'], rows:[
   ['[[none]]','Normal','Purani halat'],
   ['[[forwards]]','Normal','Aakhri frame par ruka'],
   ['[[backwards]]','Pehla frame lagta','Purani halat'],
   ['[[both]]','Pehla frame','Aakhri frame']]},
  before:[['transitions','Do-padav se kai-padav tak.'],['prefers-reduced-motion','Isi topic ka asli upyog.']],
  after:[['transform','Animation me sabse zyada [[transform]] hi chalta hai.'],['intersection-observer','JS se animation (Web Animations API, IntersectionObserver).'],['~Animation libraries (Framer Motion) — aage','Framer Motion jaisi libraries isi par bani hain.']] },

'transform': {
  deep:[
   ['Transform ka order kyun matter karta hai', `[[translateX(100px) rotate(45deg)]] — pehle khisaka phir ghooma (same dishaa me gaya). [[rotate(45deg) translateX(100px)]] — pehle ghooma, phir **tirchi disha** me khisaka. Kaaran: har function apna coordinate-system badal deta hai.`],
   ['Flip card ka formula', `Parent par [[perspective:800px]], card par [[transform-style:preserve-3d; transition: transform .6s]], hover par [[rotateY(180deg)]]. Aage aur peeche ke face par [[backface-visibility:hidden]] — peeche wale face par pehle se [[rotateY(180deg)]].`]],
  compare:{title:'transform vs top/left', head:['','transform: translate','top / left'], rows:[
   ['Layout hilta?','Nahi','Haan'],
   ['Smoothness','Bahut (GPU)','Kam (reflow)'],
   ['Flow me jagah','Wahi rehti','Badalti'],
   ['Animate karne ke liye','Pehli pasand','Bacho']]},
  before:[['z-index-and-stacking-contexts','Transform naya context banata hai.'],['transitions','Transition + transform = smooth effects.']],
  after:[['animations','Keyframes me transform.'],['filter-and-backdrop-filter','Filter bhi isi tarah GPU-friendly.'],['event-object','JS se mouse ke saath card tilt.']] },

'object-fit-and-object-position': {
  deep:[
   ['aspect-ratio ke saath poora pattern', `[[img{ width:100%; aspect-ratio:16/9; object-fit:cover }]] — kisi bhi size ki photo card me ek hi shape ki. Photo load hone se pehle hi jagah tay ho jati hai (CLS ka bachav, jo Stage 1.1 me dekha).`],
   ['Chehra kat gaya? — position', `Cover me default center dikhta hai. Portrait ka chehra upar hota hai to [[object-position: 50% 15%]]. Per-photo alag value chahiye to inline [[style]] ya [[data-*]] se.`]],
  compare:{title:'object-fit ke maan', head:['Value','Ratio bachta?','Kat sakta?','Kheenchta?'], rows:[
   ['[[fill]]','Nahi','Nahi','Haan'],
   ['[[cover]]','Haan','Haan','Nahi'],
   ['[[contain]]','Haan','Nahi','Nahi'],
   ['[[scale-down]]','Haan','Nahi','Nahi']]},
  before:[['images-alt-srcset','[[width/height]], [[srcset]] — ab uska dikhna.'],['backgrounds','[[background-size:cover]] ka img-tag wala bhai.']],
  after:[['filter-and-backdrop-filter','Photo par effects.'],['mobile-first-approach','Responsive image gallery.'],['core-web-vitals','Image optimisation.']] },

'filter-and-backdrop-filter': {
  deep:[
   ['Glass effect ke 3 ingredient', `1) Peeche kuch rangeen/photo ho. 2) Card par aadha-paardarshi background ([[rgba(255,255,255,.18)]]). 3) [[backdrop-filter: blur(8px)]]. Thodi border (1px, halka safed) effect ko "kaanch" jaisa banati hai. Fallback: jahan support na ho wahan bhaari opacity wala solid rang.`],
   ['Performance aur accessibility', `Blur bade area par GPU-bhaari. Text ke peeche blur ho to contrast phir se jaanchna — kabhi-kabhi peeche ka rang change hone par padhna mushkil ho jata hai. Sajawat ke liye hi use karo.`]],
  compare:{title:'filter vs backdrop-filter', head:['','filter','backdrop-filter'], rows:[
   ['Kis par','Element khud par (bachchon samet)','Element ke peeche ki cheezon par'],
   ['Text bhi dhundhla?','Haan','Nahi'],
   ['Chahiye','Kuch nahi','Aadha-paardarshi background'],
   ['Example','Hover grayscale','Frosted navbar']]},
  before:[['box-shadow-and-text-shadow','[[drop-shadow]] shape-follow shadow.'],['backgrounds','Glass ke peeche ka background.']],
  after:[['css-calc-min-max-clamp','Ab size ki baat.'],['design-tokens','Glass/elevated surfaces ke tokens.']] },

'css-calc-min-max-clamp': {
  deep:[
   ['clamp() ka formula khud banao', `Chahiye: 360px screen par 16px, 1280px par 24px. Slope = (24−16)/(1280−360) = 0.00870 → 0.87vw; intercept = 16 − 0.0087×360 = 12.87px = 0.80rem. Result: [[clamp(1rem, 0.80rem + 0.87vw, 1.5rem)]]. (Online "fluid type calculator" bhi use kar sakte ho.)`],
   ['min/max ka asli faayda', `[[width: min(100% - 2rem, 70ch)]] — mobile par margin ke saath poori chaudai, desktop par readable column. Ek line me poora container — media query ke bina.`]],
  compare:{title:'Teeno functions ek saath', head:['Function','Kya karta','Equivalent'], rows:[
   ['[[calc(a + b)]]','Hisaab se maan','—'],
   ['[[min(a, b)]]','Chhota maan','[[max-width]] jaisa'],
   ['[[max(a, b)]]','Bada maan','[[min-width]] jaisa'],
   ['[[clamp(a, x, b)]]','Beech me rakho','[[max(a, min(x, b))]]']]},
  before:[['css-units','Alag-alag units ko milane ke liye.'],['typography','Fluid font-size.']],
  after:[['overflow','Chhoti screens par content ka haal.'],['fluid-typography','Fluid typography aur container queries.'],['flex','[[flex-basis]] me [[clamp()]].']] },

'overflow': {
  deep:[
   ['"Mera page side me scroll ho raha hai" — kaise dhoondhein', `Console me chalao: [[[...document.querySelectorAll("*")].filter(e=>e.scrollWidth>document.documentElement.clientWidth)]]. Jo element nikle wahi gunahgaar hai (aksar fixed width, lamba URL, ya negative margin). [[overflow-x:hidden]] se chhupane ki jagah use theek karo.`],
   ['Scroll container ka accessibility', `Scroll hone wale box ko keyboard se bhi scroll kar sakte hain jab wo focusable ho: [[tabindex="0"]] + [[role="region"]] + [[aria-label]]. Code block ([[<pre>]]) me ye pehle se hota hai — Coodley ke code boxes bhi aise hi hain.`]],
  compare:{title:'overflow ke maan', head:['Value','Bada content','Scrollbar'], rows:[
   ['[[visible]]','Bahar nikalta','Nahi'],
   ['[[hidden]]','Kat jata','Nahi'],
   ['[[scroll]]','Scroll','Hamesha'],
   ['[[auto]]','Scroll','Zaroorat par']]},
  before:[['text-properties','Ellipsis ke teen niyam.'],['tables','Chaudi table ko [[overflow-x:auto]] wrapper me.'],['positioning','[[sticky]] ko [[overflow]] tod sakta hai.']],
  after:[['cursor-pointer-events-user-select','Ab interaction ke niyam.'],['flex','Flex item me [[min-width:0]] aur overflow.'],['media-queries','Responsive tables.']] },

'cursor-pointer-events-user-select': {
  deep:[
   ['pointer-events:none ka chhupa upyog', `Dropdown ke upar ke decorative overlay ko click se bachana, SVG icon ke andar ke bachchon ko click na lene dena (click button ko mile), ya loading ke dauran form ko dabane se rokna. Par yaad rakho — keyboard phir bhi chal sakta hai.`],
   ['Kab user-select:none galat hai', `Article ya code ko select-na-hone dena user ko pareshan karta hai (copy nahi kar sakta). Sirf UI controls (button, tab, icon) par lagao. Content par kabhi nahi.`]],
  compare:{title:'Teeno properties', head:['Property','Kya rokta/badalta','Keyboard par asar'], rows:[
   ['[[cursor]]','Sirf mouse ka nishaan','Nahi'],
   ['[[pointer-events:none]]','Mouse click/hover','Nahi (Tab chalta)'],
   ['[[user-select:none]]','Text select hona','Nahi'],
   ['[[disabled]] attribute','Click + focus + submit','Haan (focus bhi band)']]},
  before:[['links-anchor-tag','Link/button par [[cursor:pointer]].'],['form-attributes-validation','[[disabled]] vs [[readonly]].'],['keyboard-navigation','Keyboard par mouse-only trick kyun kaafi nahi.']],
  after:[['build-style-the-html-resume-with-pure-css','Ab sab milakar resume style karo.'],['events-addeventlistener','Click/drag events ko JS se handle karna.']] },

'build-style-the-html-resume-with-pure-css': {
  deep:[
   ['Isko project ki tarah kaise sochein', `Pehle 5 min kaagaz par design: 2 rang, 1 font, 3 spacing sizes (8, 16, 32px). Phir variables me daalo. Yahi chhota-sa "design system" hai — isse resume ek jaisa dikhta hai aur badalna aasan hota hai.`],
   ['Review checklist', `(1) Specificity: koi ID/[[!important]] to nahi? (2) Units: font [[rem]], layout [[%/ch]]? (3) Contrast 4.5:1? (4) Focus ring dikhta hai? (5) 360px par overflow nahi? (6) Print/PDF me sahi dikhta hai? (Aage Print styles bhi seekhoge.)`]],
  compare:{title:'Kamzor vs mazboot CSS', head:['','Kamzor','Mazboot'], rows:[
   ['Rang','Har jagah hex copy','[[var(--accent)]] se'],
   ['Selectors','Lambi chain, ID, [[!important]]','Chhoti class-based'],
   ['Size','[[px]] me fix','[[rem]]/[[ch]]/[[clamp()]]'],
   ['Accessibility','Outline hata diya','[[:focus-visible]] ring, 4.5:1']]},
  before:[['build-semantic-resume','Wahi HTML, ab CSS.'],['box-model','Pehla topic yahin kaam aaya.'],['colors','Palette variables.'],['borders','Radius/outline.']],
  after:[['build-responsive-navbar-and-card-layout-with-flexbox','Is resume ko flex se layout dena (Build: navbar + cards).'],['project-responsive-landing-page-hero-features-testimonia','Final Project: Responsive landing page.']] },
};

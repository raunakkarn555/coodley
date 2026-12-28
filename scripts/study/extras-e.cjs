// Extra depth for Stage 1.2 · Chapter 4 (Responsive Design & Modern CSS)
module.exports = {

'mobile-first-approach': {
  deep:[
   ['Mobile-first ka CSS kaisa dikhta hai?', `Base me sirf zaroori rules: ek column, bada text, bade buttons. Phir [[@media (min-width: 40em)]] me sirf wo likho jo badalta hai (jaise [[grid-template-columns]]). Desktop-first me ulta hota hai: pehle bada layout, phir [[max-width]] me sab kuch **undo** karna padta hai — zyada code, zyada bug.`],
   ['Breakpoint kaise chunein?', `Device ke naam par nahi (\"iPhone ka breakpoint\"), **content tootne** par. Browser ko dheere chaudaa karo; jab line bahut lambi ho jaye ya cards ajeeb lage, wahi breakpoint. Isse naye phone/tablet aane par bhi layout theek rehta hai.`]],
  compare:{title:'Mobile-first vs Desktop-first', head:['Baat','Mobile-first','Desktop-first'], rows:[
   ['Base CSS kiske liye','Sabse chhoti screen','Sabse badi screen'],
   ['Media query','[[min-width]] (jodte jao)','[[max-width]] (hatate jao)'],
   ['Phone par load','Kam CSS, tez','Zyada overrides'],
   ['Aaj kya chunein','Haan (default)','Sirf purana project']]},
  before:[['meta-tags','Viewport meta tag jiske bina phone media query nahi maanta.'],['css-units','em/rem me breakpoints aur px/% ka farak.'],['box-model','Chhoti screen par padding/margin ka hisaab.']],
  after:[['media-queries','Mobile-first ki asli shart likhna.'],['fluid-typography','Breakpoints kam karne ka tareeka.'],['project-responsive-landing-page-hero-features-testimonia','Poora mobile-first project.']] },

'media-queries': {
  deep:[
   ['Shart jodne ke teen tareeke', `[[and]] = dono sahi ([[@media (min-width:40em) and (orientation:landscape)]]). **Comma = ya**: [[@media (max-width:30em), print]]. [[not]] = ulta. Naye range syntax me [[(600px <= width <= 900px)]] ek hi bracket me likh sakte ho — padhna aasan.`],
   ['User ki pasand ko sunna', `[[prefers-color-scheme]], [[prefers-reduced-motion]], [[prefers-contrast]], [[hover]], [[pointer]] — ye sab **user ya device ki setting** batate hain. Inhe sunna accessibility ka hissa hai: motion kam, contrast zyada, touch ke liye bade buttons.`]],
  compare:{title:'min-width vs max-width vs range syntax', head:['Baat','min-width','max-width','range (width >= x)'], rows:[
   ['Matlab','x ya bada','x tak (chhota)','Wahi, par padhne me saaf'],
   ['Mobile-first me','Haan','Kam','Haan'],
   ['Likhne ka dhang','[[(min-width:40em)]]','[[(max-width:40em)]]','[[(width >= 40em)]]'],
   ['Support','Sab jagah','Sab jagah','Naye browsers (2023+)']]},
  before:[['mobile-first-approach','Kyun min-width se shuru karte hain.'],['meta-tags','Viewport meta.'],['prefers-reduced-motion','Motion sensitivity ka poora vichaar.'],['color-contrast','Dark mode me bhi contrast.']],
  after:[['container-queries','Jab screen nahi, component ki jagah dekhni ho.'],['print-styles','[[@media print]].'],['css-layers','Media query ke saath layer order.']] },

'container-queries': {
  deep:[
   ['Container ban-na kyun zaroori?', `Browser ko pata hona chahiye ki query kis ki size dekhe. [[container-type: inline-size]] parent ko \"naapne laayak\" banata hai (containment lagta hai — iski [[width]] ab bachchon ke content par depend nahi karti). Isliye wrapper pehle se ek tay size/flex/grid cell me ho to behtar.`],
   ['Media query kab, container query kab?', `Poore page ka layout (header, sidebar hai ya nahi) = **media query**. Chhote **reusable component** (card, widget) jo kai jagah lagta hai = **container query**. Aksar dono saath chalte hain: page grid media query se, card ka andar ka layout container query se.`]],
  compare:{title:'Media query vs Container query', head:['Baat','Media query','Container query'], rows:[
   ['Kiski size dekhti','Viewport','Parent container'],
   ['Setup','Kuch nahi','Parent par [[container-type]]'],
   ['Kab','Page layout','Reusable component'],
   ['Units','[[vw]], [[vh]]','[[cqw]], [[cqi]]']]},
  before:[['media-queries','Viewport-based queries.'],['css-calc-min-max-clamp','Container units ke saath clamp.'],['grid-template-areas','Page layout jo media query se badalta hai.']],
  after:[['fluid-typography','Container units se fluid text.'],['css-nesting','[[@container]] ko andar nest karna.'],['project-responsive-landing-page-hero-features-testimonia','Cards me container query.']] },

'fluid-typography': {
  deep:[
   ['Formula samajh lo', `Do points chuno: (320px par 16px) aur (1280px par 24px). Slope = (24-16)/(1280-320) = 0.00833 (yaani 0.833vw). Intercept = 16 - 0.00833x320 = 13.33px = 0.833rem. Preferred = [[0.833rem + 0.833vw]]. Calculators bhi hain, par ek baar haath se karke dekho.`],
   ['Accessibility ka dhyan', `Agar sirf [[vw]] me size ho to user browser zoom karne par bhi text bada nahi hota (kyunki viewport width wahi rehti hai). [[rem]] wala hissa preferred me hone se zoom kaam karta hai. Max size min ka 2.5 guna se zyada mat rakho — WCAG ke 200% zoom niyam ke liye.`]],
  compare:{title:'Fixed vs media-query vs clamp()', head:['Baat','Fixed [[px]]','Media query steps','[[clamp()]]'], rows:[
   ['Chhoti se badi screen','Ek hi size','Jhatke se badalta','Smooth badalta'],
   ['Code','Ek line','Kai queries','Ek line'],
   ['User zoom','Nahi','Theek','Theek (rem ke saath)'],
   ['Kab','Chhoti detail','Purane tareeke','Heading, hero, spacing']]},
  before:[['css-calc-min-max-clamp','[[clamp()]] ka basic.'],['css-units','[[rem]], [[vw]], [[ch]].'],['typography','[[line-height]] aur font-size.']],
  after:[['css-nesting','Responsive typography ko nested likhna.'],['project-responsive-landing-page-hero-features-testimonia','Hero heading me clamp.']] },

'css-nesting': {
  deep:[
   ['Specificity ka dhyan', `Nested rule andar se [[:is()]] jaisa behave karta hai: [[.a, #b { & .c { } }]] ki specificity [[#b .c]] jitni (sabse bhaari). Isliye ek selector list me ID mat milao. Nesting sirf likhne ka sahulat hai, specificity ko nahi rokta.`],
   ['Sass se kya milta hai, kya nahi', `Milta: nesting, [[&]], andar media/container query. **Nahi** milta: [[&-suffix]] se naam jodna, variables/mixins/loops. Naam jodna ho to BEM class haath se likho, ya Sass use karo.`]],
  compare:{title:'Native nesting vs Sass nesting', head:['Baat','Native CSS','Sass'], rows:[
   ['Build step','Nahi','Haan (compile)'],
   ['[[&-title]] se naam','Nahi','Haan'],
   ['Andar [[@media]]','Haan','Haan'],
   ['Mixins/loops','Nahi','Haan']]},
  before:[['selectors','Selector kya pakadta hai.'],['combinators','Bachche ka rishta ([[ ]], [[>]]).'],['cascade','Specificity ka hisaab.']],
  after:[['css-layers','Nesting aur layers saath me.'],['css-architecture','Nesting ke saath BEM.'],['sass-scss','Sass ki nesting aur baaki taqat.']] },

'css-layers': {
  deep:[
   ['Cascade ka poora order', `Browser ye kram me dekhta hai: (1) origin aur importance ([[!important]] wale alag), (2) **layer order**, (3) specificity, (4) source order. Layer step 2 par hai — isliye ek baad wali layer ka [[p]] selector pehli layer ke [[#id]] ko harata hai.`],
   ['Real project me', `Ek aam plan: [[@layer reset, tokens, base, components, utilities;]]. Third-party CSS ko pehle layer me. Utilities sabse upar taaki ek class se override ho sake. Tailwind v4 bhi apni CSS ko isi tarah real layers me rakhta hai.`]],
  compare:{title:'Specificity vs Layers vs !important', head:['Baat','Specificity','@layer','!important'], rows:[
   ['Kaun jeetta','Bhaari selector','Baad wali layer','Important wala (layers me ulta order)'],
   ['Kab dekha jata','Layer ke baad','Specificity se pehle','Sabse pehle'],
   ['Control','Mushkil','Saaf','Dangerous'],
   ['Kab','Roz','Bade project, libraries','Aakhri hathiyar']]},
  before:[['cascade','Cascade ka poora algorithm.'],['selectors','Specificity ka hisaab.'],['inheritance','Jeetne wala rule bachchon tak kaise jata hai.']],
  after:[['css-architecture','ITCSS ko layers se likhna.'],['tailwind-css','Tailwind v4 aur layers.'],['css-houdini','Browser ke aur gehre features.']] },

'css-houdini': {
  deep:[
   ['Houdini ka idea', `Browser CSS ko kai steps me chalata hai (parse → style → layout → paint → composite). Houdini in steps me **hook** deta hai taaki developers apna code jod sakein. Isse polyfills ki jagah browser ke andar hi naye features ban sakte hain.`],
   ['Aaj kya kaam ka hai', `[[@property]] — typed custom properties, gradient/angle animate. Baaki (paint worklet, layout/animation worklet) abhi sab browsers me nahi. Seekhne ka sahi tareeka: [[@property]] use karo, baaki ke naam aur use-case jaan lo, aur support caniuse par dekho.`]],
  compare:{title:'Houdini ke hisse', head:['Hissa','Kya karta hai','Aaj ka support'], rows:[
   ['@property (Properties & Values)','Custom property ko type deta hai','Aaj ke major browsers me chalta'],
   ['Paint API','Background/border JS se draw','Mainly Chromium'],
   ['Typed OM','Style ko object ki tarah padhna/likhna','Browser ke hisaab se alag'],
   ['Layout/Animation worklets','Apna layout ya animation','Experimental']]},
  before:[['css-custom-properties','Custom properties ka basic.'],['animations','[[@keyframes]] aur animation.'],['backgrounds','Gradient ka basic.']],
  after:[['css-architecture','Project ko kaise sajayein.'],['sass-scss','Preprocessor ek aur tareeka.']] },

'css-architecture': {
  deep:[
   ['ITCSS aur @layer ka rishta', `ITCSS kehta hai: pehle low-specificity (reset, elements), baad me high (components, utilities). Pehle ye file ke order se hota tha; ab [[@layer]] se **browser** ko seedha bata sakte ho — order galat hone ka dar nahi.`],
   ['Kaun sa kab', `Chhota static site: BEM + [[@layer]]. React/Vue app: CSS Modules ya Tailwind. Design system: tokens (CSS variables) + utilities + components. Team bada ho to ek niyam likh ke repo me rakho — kaam usi se chalta hai, tool se nahi.`]],
  compare:{title:'BEM vs ITCSS vs Utility-first vs CSS Modules', head:['Baat','BEM','ITCSS','Utility-first','CSS Modules'], rows:[
   ['Kya hai','Naming niyam','File ka kram','Chhoti classes','Unique class names'],
   ['Conflict se bachata','Naam se','Kram se','Nahi hota (chhoti classes)','Build se'],
   ['Learning','Aasaan','Thoda','Classes yaad karna','Aasaan'],
   ['Kab','Static/CMS site','Bada CSS','Component app','React/Vite app']]},
  before:[['selectors','Class vs ID vs element.'],['cascade','Specificity ki samajh.'],['css-layers','Order control karna.']],
  after:[['sass-scss','Architecture ko Sass files me baantna.'],['tailwind-css','Utility-first ka asli roop.'],['css-in-react','CSS Modules aur component styles.']] },

'sass-scss': {
  deep:[
   ['Compile hota kaise hai?', `[[sass input.scss output.css]] (ya Vite/webpack) .scss ko normal CSS me badalta hai. Browser sirf CSS dekhta hai. Isiliye Sass variable (compile-time) aur CSS variable (runtime) alag hain — theme live badalna ho to CSS variable chahiye.`],
   ['Modern Sass', `Dart Sass hi official hai. [[@use]]/[[@forward]] module system hai: har file ka apna namespace. Purana [[@import]] global leak karta tha aur hataya ja raha hai. Division ke liye [[math.div()]], [[/]] nahi.`]],
  compare:{title:'Sass variable vs CSS variable', head:['Baat','Sass [[$x]]','CSS [[--x]]'], rows:[
   ['Kab chalta','Compile ke waqt','Browser me live'],
   ['JS/theme se badalna','Nahi','Haan'],
   ['Media query ke andar','Haan (compile)','Haan (value badal ke)'],
   ['Kab','Math, loops, maps','Theme, dark mode, runtime']]},
  before:[['css-nesting','Native nesting jo Sass ne shuru ki.'],['css-custom-properties','Runtime variables.'],['css-architecture','Files ko kaise sajayein.']],
  after:[['tailwind-css','Ek aur tareeka — utilities.'],['project-responsive-landing-page-hero-features-testimonia','Variables aur nesting project me.']] },

'tailwind-css': {
  deep:[
   ['Class kaise banti hai (JIT)?', `Build ke waqt Tailwind tumhari files (HTML/JSX) me text scan karta hai, jitni utility classes milti hain unki CSS banata hai. Isliye final CSS chhoti hoti hai. Par scanner sirf **poora text** dekhta hai — class ka naam jodoge to wo nahi milta.`],
   ['Kab chunein, kab nahi', `Chunein: component-based app, design consistency, tez prototype. Na chunein: bahut chhota static page, ya team me koi CSS seekhna nahi chahta. Tailwind **CSS ko replace nahi** karta — andar wahi CSS (flex, grid, media) hai; isliye pehle CSS seekhna hi zaroori tha.`]],
  compare:{title:'Tailwind vs normal CSS', head:['Baat','Normal CSS','Tailwind'], rows:[
   ['Styling kahan','CSS file','HTML me classes'],
   ['Naam sochna','Class naam banana','Nahi'],
   ['CSS size','Badhti jati hai','Sirf use hui classes'],
   ['HTML','Saaf','Lamba']]},
  before:[['media-queries','Prefix [[md:]] media query ka hi roop hai.'],['flex','Flex utilities andar wahi CSS.'],['css-architecture','Utility-first approach.']],
  after:[['tailwind','[[@apply]], plugins, dark mode.'],['project-responsive-landing-page-hero-features-testimonia','Isi page ko Tailwind me bana ke dekho.']] },

'tailwind': {
  deep:[
   ['@apply se kab bachein', `Agar HTML me wahi 8-10 classes baar-baar likh rahe ho, to **component** (React/Vue/partial) banao. [[@apply]] tab accha hai jab HTML tumhare haath me nahi (Markdown output, third-party widget). Warna ye normal CSS jaisa ho jata hai aur utilities ka fayda ghat jata hai.`],
   ['Dark mode ke teen tareeke', `(1) Default: system setting ([[prefers-color-scheme]]) par [[dark:]]. (2) Class based: [[html]] par [[.dark]] — toggle button. (3) Attribute based: [[data-theme=\"dark\"]]. Teeno me variant ek jagah define hota hai, aur classes wahi [[dark:...]] rehti hain.`]],
  compare:{title:'@apply vs component vs @utility', head:['Baat','@apply class','Component (React/Vue)','@utility'], rows:[
   ['Kya banata','Nayi CSS class','Reusable HTML+classes','Nayi utility'],
   ['Variants ([[hover:]])','Class ke andar likhna','Normal','Haan, milte hain'],
   ['Kab','Markdown/CMS','App me default','Chhota custom property'],
   ['Risk','Overuse','Kam','Kam']]},
  before:[['tailwind-css','Utilities, variants, config.'],['css-custom-properties','Theme tokens.'],['media-queries','[[prefers-color-scheme]].']],
  after:[['project-responsive-landing-page-hero-features-testimonia','Dark mode wala project.'],['what-is-a-design-system','Tokens aur themes.']] },

'print-styles': {
  deep:[
   ['Print ka sach', `Print ya PDF-save me browser page ko **chhote kagaz** ke hisaab se naye viewport me dubara layout karta hai. Isliye screen ka layout kaam nahi karta. Background rang aur images by default save paise bachane ke liye band hote hain — zaroori ho to [[print-color-adjust: exact]].`],
   ['Kaun si cheezein zaroor karo', `Resume, invoice, certificate, ebook, article. Nav/footer/ads hatao; link ke address chhapo; cards/table ke rows beech me na tute ([[break-inside: avoid]]); heading ke baad turant page na tute ([[break-after: avoid]]); [[@page]] se margin.`]],
  compare:{title:'display:none vs visibility:hidden (print me)', head:['Baat','display:none','visibility:hidden'], rows:[
   ['Jagah','Hat jati','Khaali bachti'],
   ['Screen reader','Nahi padhta','Nahi padhta'],
   ['Print me','Page saaf','Gap ban jata hai'],
   ['Kab','Nav, buttons hatane','Layout jagah rakhni ho']]},
  before:[['media-queries','[[@media]] ka syntax.'],['display','[[display:none]].'],['overflow','Print me bhi content kate to nahi?']],
  after:[['project-responsive-landing-page-hero-features-testimonia','Final project me print styles (optional).'],['dom-tree','[[window.print()]].']] },

'project-responsive-landing-page-hero-features-testimonia': {
  deep:[
   ['Project ko kaise sochein', `Kaagaz par 3 jhalak: mobile, tablet, desktop (boxes). Phir tokens: 2 rang + 1 accent, 3 spacing (8, 16, 32), 1 font. Phir HTML. Jab CSS likho to ek section ek baar: pehle hero, phir features... har step ke baad browser me dekho.`],
   ['Review checklist', `(1) 360px par overflow nahi? (2) Light aur dark dono me contrast 4.5:1? (3) Tab se hero button, nav, footer links tak? [[:focus-visible]] dikhta? (4) Heading kram h1 → h2? (5) Images me alt aur [[object-fit]]? (6) [[prefers-reduced-motion]]? (7) Print me nav/footer gayab (optional)? (8) Lighthouse me accessibility aur performance?`]],
  compare:{title:'Kamzor vs mazboot landing page', head:['Baat','Kamzor','Mazboot'], rows:[
   ['Responsive','Kai fixed widths aur queries','Grid [[auto-fit]] + [[clamp()]]'],
   ['Dark mode','Sirf background','Sab rang variables me'],
   ['Typography','Fixed [[px]]','[[rem]] + [[clamp()]]'],
   ['Accessibility','Outline hata diya','Focus ring, contrast, semantic']]},
  before:[['build-responsive-pricing-cards-dashboard-layout-with-g','Grid project.'],['build-responsive-navbar-and-card-layout-with-flexbox','Flex project.'],['mobile-first-approach','Mobile-first soch.'],['build-style-the-html-resume-with-pure-css','Pehla styling project.']],
  after:[['localstorage','Dark mode toggle aur localStorage JS se.'],['functional-components','Isi page ko components me todna.']] },
};

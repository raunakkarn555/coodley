// Extra depth for Stage 1.2 · Chapter c1-2-5 (topics keyed by slug)
const x = (h1,p1,h2,p2,title,head,rows,before,after) => ({ deep:[[h1,p1],[h2,p2]], compare:{title,head,rows}, before, after });
module.exports = {
'margin-collapsing-and-bfc': x(
 'Kab collapse nahi hota?', `Flex/Grid items, floats, absolute elements aur inline-block ke margin collapse nahi karte. Parent me 1px bhi [[padding]] ya [[border]] ho to bachche ka margin bahar nahi nikalta.`,
 'BFC aur float', `Float wale bachche ko parent "ginta" nahi, isliye parent pichak jaata hai. Purana ilaaj **clearfix** tha; ab parent par [[display:flow-root]] kaafi hai.`,
 'Doori dene ke tareeke', ['Tareeka','Collapse?','Kab'], [['margin','Haan (upar-neeche)','Ek element ko alag karna'],['padding','Nahi','Box ke andar jagah'],['gap','Nahi','Flex/Grid items ke beech']],
 [['box-model','Margin, border, padding ka buniyadi hisaab.'],['block-vs-inline-elements','Collapse sirf block elements me hota hai.']],
 [['css-centering-techniques','Ab elements ko beech me lana.'],['gap-c2','[[gap]] se margin ki jhanjhat hi khatam.']]),
'css-centering-techniques': x(
 'auto margin ka jaadu', `Flex container ke bachche par [[margin:auto]] bachi hui saari jagah chaaron taraf baant deta hai — wo beech me aa jaata hai. Sirf [[margin-inline-start:auto]] se item ko end par dhakel sakte ho (navbar me Login button).`,
 'Overflow ka khatra', `Flex center me content parent se bada ho to upar ka hissa scroll se bahar ja sakta hai. [[align-items:safe center]] ya bachche par [[margin:auto]] isse bachata hai.`,
 'Kaunsa tareeka kab', ['Zaroorat','Tareeka','Dhyan'], [['Text','text-align:center','Parent par'],['Page container','margin-inline:auto','max-width do'],['Hero section','grid + place-items','Height do'],['Badge / overlay','absolute + inset:0','Size do']],
 [['margin-collapsing-and-bfc','Margin kaise behave karta hai.'],['justify-content','Flex ka main axis.']],
 [['sizing-aspect-ratio-min-max','Center kiye box ki size sambhalna.'],['flexbox-patterns','Centering ke asli UI patterns.']]),
'sizing-aspect-ratio-min-max': x(
 'Image ka CLS', `[[<img>]] par HTML me [[width]] aur [[height]] attributes do, aur CSS me [[max-width:100%; height:auto]]. Browser pehle se jagah rok leta hai, page nahi koodta.`,
 'box-sizing yaad rakho', `[[box-sizing:border-box]] ho to width/max-width me padding aur border shaamil hote hain — hisaab aasaan ho jaata hai.`,
 'Size ke keywords', ['Value','Matlab'], [['min-content','Sabse lambe shabd jitna'],['max-content','Poora text ek line me'],['fit-content','Content jitna, parent tak']],
 [['box-model','Width me kya-kya ginta hai.'],['css-units','px, %, ch jaise units.']],
 [['css-calc-min-max-clamp','[[clamp()]] se ek line me hadein.'],['object-fit-and-object-position','Ratio wale box me photo fit karna.']]),
'web-fonts-font-face-font-display': x(
 'Font se layout kyun hilta hai?', `Fallback aur asli font ki chaudai alag hoti hai, to swap par lines khisakti hain. [[size-adjust]], [[ascent-override]] se fallback ko asli jaisa bana sakte ho.`,
 'Khud host ya Google Fonts?', `Khud host karne se ek extra server connection bachta hai aur user ka data third party ko nahi jaata. Google Fonts lagana aasaan hai. Dono me sirf zaroori weights lo.`,
 'font-display values', ['Value','Text pehle','Kab'], [['swap','Fallback turant','Body text'],['block','Thodi der adrishya','Icon font'],['optional','Fallback, shayad wahi','Speed sabse zaroori']],
 [['typography','font-family aur weight.'],['script-loading-preload','Font preload kaise karte hain.']],
 [['font-optimisation','Performance ke nazariye se aur gehrai.'],['fluid-typography','Screen ke saath text size.']]),
'rendering-performance-reflow-repaint': x(
 'Layout thrashing', `JavaScript me pehle saari sizes **padho**, phir saare styles **likho**. Baari-baari padhne-likhne se browser har baar layout dobara ginta hai.`,
 'Naap kar sudharo', `DevTools → Performance me record karo; Rendering tab ka **Paint flashing** dikhata hai kya dobara rang raha hai.`,
 'Kya badla to kya hua', ['Property','Layout','Paint','Composite'], [['width, top, margin','Haan','Haan','Haan'],['color, background','Nahi','Haan','Haan'],['transform, opacity','Nahi','Aam taur par nahi','Haan']],
 [['transform','Translate, scale, rotate.'],['animations','@keyframes ka istemal.']],
 [['critical-rendering-path','Page pehli baar kaise banta hai.'],['core-web-vitals','INP aur CLS par asar.']]),
'styling-forms-accent-color-user-invalid': x(
 'Custom checkbox sahi tareeke se', `Asli [[<input type="checkbox">]] ko hi [[appearance:none]] karke style karo. [[div]] se nakli checkbox banaoge to keyboard aur screen reader support kho doge.`,
 'Select aur textarea', `[[<select>]] ki khuli list ko style karna abhi har browser me ek jaisa nahi. [[textarea]] me [[resize:vertical]] do taaki layout na toote.`,
 'Validation states', ['Selector','Kab lagta hai'], [[':invalid','Value galat ho (turant)'],[':user-invalid','User ke interaction ke baad'],[':focus-visible','Keyboard focus'],[':disabled','Field band ho']],
 [['form-attributes-validation','required, pattern jaisi validation.'],['focus-styles','Focus ring kyun zaroori hai.']],
 [['react-hook-form','React me form sambhalna.'],['supports-progressive-enhancement','Naye selectors ka fallback.']]),
'scroll-snap': x(
 'Sticky header ke saath', `[[scroll-padding-top]] container par do, ya item par [[scroll-margin-top]] — anchor link par jaane par heading header ke peeche nahi chhupti.`,
 'Buttons chahiye?', `Arrow buttons ke liye thoda JavaScript ([[scrollBy]]) lagta hai. Swipe aur snap to CSS hi sambhal leta hai.`,
 'CSS snap vs JS carousel', ['Pehlu','CSS snap','JS library'], [['Code','Kuch lines','Extra bundle'],['Touch feel','Native','Library par nirbhar'],['Autoplay/dots','Khud banana','Aksar built-in']],
 [['overflow','Scroll container kaise banta hai.'],['flex','Items ki width tay karna.']],
 [['view-transitions-scroll-driven-animations','Scroll se animation chalana.'],['media-queries','Desktop par grid, mobile par swipe.']]),
'css-logical-properties': x(
 'writing-mode ke saath', `[[writing-mode:vertical-rl]] me inline disha khadi ho jaati hai. Logical properties apne aap ghoom jaati hain.`,
 'Kya sab badal dein?', `Naye project me spacing ke liye logical properties achhi aadat hai. Jo cheez sach me screen ke left me hi rehni ho, wahan [[left]] theek hai.`,
 'Physical vs Logical', ['Physical','Logical'], [['margin-left','margin-inline-start'],['padding top + bottom','padding-block'],['width','inline-size'],['text-align:left','text-align:start']],
 [['box-model','Chaaron sides ka hisaab.'],['text-properties','direction aur writing-mode.']],
 [['css-centering-techniques','[[margin-inline:auto]] yahin kaam aata hai.'],['css-architecture','Team me ek jaisa niyam.']]),
'supports-progressive-enhancement': x(
 'Cascade hi pehla fallback hai', `[[height:100vh; height:100dvh;]] — purana browser pehli line maanega, naya doosri. Bina [[@supports]] ke kaam ho gaya.`,
 'JavaScript se check', `[[CSS.supports('display','grid')]] se JS me bhi pooch sakte ho.`,
 'Do soch', ['Pehlu','Progressive enhancement','Graceful degradation'], [['Shuruaat','Basic jo sab par chale','Poora modern design'],['Phir','Extra jodo','Purane ke liye patch'],['Risk','Kam','Kuch users ke liye toot sakta hai']],
 [['cascade','Baad wala rule kyun jeetta hai.'],['pseudo-classes',':has() jaise naye selectors.']],
 [['anchor-positioning-popover','@supports ka asli istemal.'],['view-transitions-scroll-driven-animations','Sajawat wale features.']]),
'anchor-positioning-popover': x(
 'Top layer ka fayda', `Popover top layer me khulta hai — [[z-index]] ki ladai aur parent ke [[overflow:hidden]] se katne ki dikkat nahi.`,
 'Light dismiss', `[[popover="auto"]] (default) bahar click ya Esc se band hota hai. [[popover="manual"]] sirf tumhare kehne par — toast ke liye achha.`,
 'popover vs dialog', ['Pehlu','popover','dialog (modal)'], [['Peeche ka page','Chalta rehta hai','Band'],['Bahar click','Band (auto)','Apne aap nahi'],['Example','Menu, tooltip','Confirm, login']],
 [['positioning','absolute aur fixed ki neev.'],['dialog-details-summary','Modal ke liye native tag.']],
 [['z-index-and-stacking-contexts','Top layer se pehle ki duniya.'],['view-transitions-scroll-driven-animations','Khulne-band hone me motion.']]),
'view-transitions-scroll-driven-animations': x(
 'Transition ko apna banao', `[[::view-transition-old(root)]] aur [[::view-transition-new(root)]] par apni animation laga sakte ho. Support check: [[if (document.startViewTransition)]].`,
 'JS scroll listener se behtar', `Pehle har scroll par JavaScript chalti thi. CSS timeline me browser khud sambhalta hai; [[transform]] / [[opacity]] ke saath bahut smooth.`,
 'Timeline ke prakar', ['Timeline','Kis se chalti hai'], [['default','Samay (seconds)'],['scroll()','Scroll ki position'],['view()','Element screen me kitna aaya']],
 [['animations','@keyframes aur shorthand.'],['prefers-reduced-motion','Motion se pareshani wale users.']],
 [['rendering-performance-reflow-repaint','Animation ko smooth rakhne ke niyam.'],['request-animation-frame','Jab JS se animate karna hi pade.']]),
};

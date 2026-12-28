// Extra depth for Stage 1.1 · Chapter 1 (topics keyed by slug)
// deep: [[heading, text]] · compare: {title, head[], rows[][]} · before: [[slug, why]] · after: [[slug | '~Aane wala topic', why]]
module.exports = {
'html-document-structure': {
  deep:[
   ['Browser is file ko kaise padhta hai?', `Browser upar se neeche **line by line** padhta hai aur ek **tree (ped)** banata hai — [[html]] jad (root) hai, uski do shaakhayein [[head]] aur [[body]]. Is ped ko **DOM** kehte hain. Aage JavaScript isi ped ko badal kar page ko zinda banati hai. Isiliye tag ka **band hona (closing)** aur **sahi jagah** hona zaroori hai.`],
   ['Real project me kya dikhta hai?', `React/Vite project me bhi ek [[index.html]] hoti hai: [[head]] me title aur meta, [[body]] me ek khali [[<div id="root">]] — baaki sab JavaScript bharti hai. Yani ye 4 tag har website ki neev hain, chahe aap kuch bhi framework use karo.`]],
  compare:{title:'DOCTYPE ke saath vs bina', head:['Baat','DOCTYPE ke saath','DOCTYPE ke bina'], rows:[
   ['Browser ka mode','Standards mode (aaj ke niyam)','Quirks mode (1990s ke purane niyam)'],
   ['Box ka size / spacing','Har browser me lagbhag same','Alag-alag browser me alag'],
   ['Naye CSS/HTML features','Bharose se chalte hain','Kabhi chalte, kabhi toot jaate']]},
  before:[],
  after:[['semantic-elements','[[body]] ke andar ka content ab sahi naam wale tags me baantna seekhoge.'],['meta-tags','[[head]] ke andar kya-kya jata hai uski poori list yahan hai.'],['selectors','CSS file isi [[head]] me [[<link>]] se judti hai.'],['dom-tree','JavaScript isi DOM ped ko badalti hai.']] },

'semantic-elements': {
  deep:[
   ['Google aur screen reader isse kya samajhte hain?', `Search engine [[main]] ko "asli content" maanta hai aur [[nav]]/[[footer]] ko "baar-baar aane wala hissa" — isse ranking aur snippet behtar hote hain. Screen reader ek key dabake seedha [[main]] ya [[nav]] par kood jata hai. [[div]] me ye shortcut nahi milta.`],
   ['Section vs Article vs Div — kaise chunein?', `Sawal poocho: **"Ye hissa akela copy karke kahin aur rakh dein to bhi poora matlab dega?"** Haan → [[article]]. Ek bade topic ka hissa jisse heading chahiye → [[section]]. Sirf styling ke liye dabba chahiye, koi matlab nahi → [[div]].`]],
  compare:{title:'div soup vs semantic', head:['Pehlu','Sirf div','Semantic tags'], rows:[
   ['Code padhna','Har dabba ek jaisa','Naam se kaam pata'],
   ['SEO','Google ko guess karna padta hai','Saaf structure'],
   ['Screen reader','Koi shortcut nahi','Landmark se seedha kood sakta hai'],
   ['Maintain karna','Class ke naam yaad rakho','Tag khud bata deta hai']]},
  before:[['html-document-structure','Ye sab tags [[body]] ke andar hi baithte hain.']],
  after:[['skip-links-landmarks-headings','Yahi tags screen reader ke liye landmarks banate hain.'],['build-semantic-resume','Isi se aap apna resume page banaoge.'],['flexbox-mental-model','Semantic tags ko CSS layout (Flexbox) se sajaoge.'],['jsx','React ke components bhi isi semantic tags se bante hain (JSX me).']] },

'text-hierarchy': {
  deep:[
   ['strong vs b, em vs i — fark kyun?', `[[<b>]] aur [[<i>]] sirf **dikhte** bold/italic hain. [[<strong>]] aur [[<em>]] ka **matlab** hota hai (zaroori / zor dekar) — screen reader awaaz badal kar bolta hai. "Dhyan do!" me [[strong]], "Maine **kal** nahi, **aaj** kaha" me [[em]].`],
   ['Heading outline kaise banayein?', `Page ka outline aise socho: [[h1]] kitaab ka naam, [[h2]] chapter, [[h3]] chapter ke andar ka hissa. Level **skip** mat karo ([[h2]] se seedha [[h4]]). Test: sirf headings padho — kya poora page samajh aa gaya? Haan to outline sahi hai.`]],
  compare:{title:'strong vs b  |  em vs i', head:['Tag','Dikhta kaisa','Matlab / kab'], rows:[
   ['[[strong]]','Bold','Zaroori baat — screen reader bhi zor deta hai'],
   ['[[b]]','Bold','Sirf bold dikhana hai, koi matlab nahi (product name)'],
   ['[[em]]','Italic','Zor dekar bolna'],
   ['[[i]]','Italic','Technical term, vichaar, doosri bhasha']]},
  before:[['semantic-elements','[[header]]/[[main]] ke andar hi headings aur paragraphs aate hain.']],
  after:[['skip-links-landmarks-headings','Screen reader headings se page navigate karta hai.'],['typography','Heading ka size/font CSS se badlega (font-size, line-height).'],['meta-tags','[[h1]] SEO ke liye sabse zaroori heading hai.']] },

'lists-ul-ol-dl': {
  deep:[
   ['Nested (andar wali) list kaise banate hain?', `Nayi list ko **[[li]] ke andar** rakho, [[ul]] ke andar seedha nahi. Example: [[<li>Fruits<ul><li>Aam</li></ul></li>]]. Dropdown menus aur sidebar me yahi hota hai.`],
   ['Menu sach me list kyun hai?', `Navbar ke links ek **group** hain, isliye [[<nav><ul><li><a>…]] sahi tareeka hai. Screen reader bolta hai "list, 5 items" — user ko pehle se pata chal jata hai kitne links hain. CSS se is list ko bullet-free aur horizontal bana dete hain.`]],
  compare:{title:'ul vs ol vs dl', head:['Tag','Order matter?','Kab use karo'], rows:[
   ['[[ul]]','Nahi','Saaman, features, menu'],
   ['[[ol]]','Haan','Steps, ranking, top-10'],
   ['[[dl]]','Jodi (term + arth)','Glossary, FAQ, key-value']]},
  before:[['text-hierarchy','List ke upar aksar ek heading hoti hai.']],
  after:[['links-anchor-tag','Menu = links ki list.'],['pseudo-elements','[[list-style]], [[::marker]] se bullets badalna.']] },

'links-anchor-tag': {
  deep:[
   ['Absolute vs Relative path', `**Absolute:** [[https://coodley.in/learn/]] — poora pata. **Relative:** [[/learn/]] (apni hi site ke andar) ya [[../about.html]] (folder ke hisaab se). Apni site ke andar relative use karo (domain badla to link nahi tootega).`],
   ['Link ya Button?', `**Link** = kahin le jata hai (URL badalta hai). **Button** = kuch karta hai (form bhejna, popup kholna). "Add to cart" button hai, "Cart dekho" link hai. Galat tag lagane se keyboard aur screen reader dono confuse hote hain.`]],
  compare:{title:'a vs button', head:['','[[<a>]] link','[[<button>]]'], rows:[
   ['Kaam','Doosre page/section par le jana','Action karna'],
   ['Enter dabane par','Chalta hai','Enter + Space dono'],
   ['Middle-click / naya tab','Ho sakta hai','Nahi']]},
  before:[['lists-ul-ol-dl','Menu ke links list me rakhte hain.']],
  after:[['skip-links-landmarks-headings','Skip link ek khaas [[#main]] anchor link hi hai.'],['event-object','JS se link ka behaviour badalna.'],['react-router-basics','React me [[<Link to>]] isi anchor ka smart version hai.']] },

'images-alt-srcset': {
  deep:[
   ['srcset aur sizes asaan bhasha me', `Maan lo tumne ek photo ke 3 size banaye: 400px, 800px, 1600px. [[srcset]] browser ko ye list deta hai; [[sizes]] batata hai ki photo screen par kitni chauri jagah legi. Browser phone par 400px wali utha ke **data bachata** hai, laptop par 1600px wali. Hum "chunne ka kaam" browser par chhod dete hain.`],
   ['Lazy loading aur CLS', `[[loading="lazy"]] sirf **screen ke neeche wali** photos par lagao; sabse upar wali (hero) par nahi. [[width]]/[[height]] do taaki load hone par page neeche na kood jaye (isse **CLS** kehte hain — Google ranking me ginta hai).`]],
  compare:{title:'img alt ke teen haal', head:['Haal','alt kaisa','Kyun'], rows:[
   ['Matlab wali photo','[[alt="Kulhad me garam chai"]]','Photo ka matlab batata hai'],
   ['Sirf sajawat','[[alt=""]]','Screen reader chhod deta hai'],
   ['Photo ke andar text','Wahi text likho','Text padhne wale ko miss na ho']]},
  before:[['links-anchor-tag','Photo bhi link ke andar ho sakti hai.']],
  after:[['alt-text-best-practices','Achha alt kaise likhein — gehrai se.'],['object-fit-and-object-position','[[object-fit]] se photo ko box me fit karna.'],['core-web-vitals','Image optimisation (WebP/AVIF) aur Core Web Vitals.']] },

'form-input-types': {
  deep:[
   ['Sahi type = free keyboard + free validation', `Phone par [[type="email"]] ke liye @ wala keyboard, [[type="tel"]] ke liye number pad, [[type="number"]] ke liye digits khulte hain. Ye bina ek line JS ke milta hai. Aur galat email dalne par browser khud rokta hai.`],
   ['name attribute kyun zaroori hai?', `Form submit hone par browser sirf wahi fields bhejta hai jinka **[[name]]** hota hai. [[id]] sirf label jodne ke liye; [[name]] data ka "label" hai jo server ko milta hai. Radio buttons ko ek group me baandhne ka kaam bhi [[name]] karta hai.`]],
  compare:{title:'checkbox vs radio', head:['','checkbox','radio'], rows:[
   ['Kitne chun sakte','Zero se saare tak','Sirf ek'],
   ['Group kaise','Alag [[name]] ya same','Same [[name]] zaroori'],
   ['Kab','"Mujhe offers chahiye"','"Ladka / Ladki / Anya"']]},
  before:[['global-attributes','[[id]], [[name]], [[class]] — inhi attributes se input pehchana jata hai.']],
  after:[['form-elements-label-select','Input ke saath label, select, textarea.'],['form-attributes-validation','Validation ke rules.'],['accessible-forms','Form ko sabke liye kaise banayein.'],['events-addeventlistener','JS se form ki value padhna aur submit rokna.'],['express-request-object','Form ka data server (Node.js) tak kaise pahunchta hai.']] },

'form-elements-label-select': {
  deep:[
   ['Label dono tareeke se', `**Explicit:** [[<label for="n">Naam</label><input id="n">]]. **Implicit:** [[<label>Naam <input></label>]]. Pehla tareeka zyada saaf aur sabse safe hai. Dono me label par click karne se input focus hota hai — chhoti ungliyon (mobile) ke liye bada faayda.`],
   ['select vs datalist', `[[select]]: user sirf diye gaye options me se chunega. [[datalist]]: user kuch bhi **type** kar sakta hai, saath me suggestions dikhte hain (jaise sheher ka naam). Dono ka alag kaam hai.`]],
  compare:{title:'select vs datalist vs radio', head:['','Kab','User kya kar sakta'], rows:[
   ['[[select]]','5+ options, jagah kam','Sirf diye gaye me se chunna'],
   ['[[datalist]]','Bahut saare, ya naya bhi chalega','Type ya suggestion chunna'],
   ['[[radio]]','2-4 options, sab dikhane hain','Ek chunna']]},
  before:[['form-input-types','Pehle input ke types, ab uske aas-paas ke elements.']],
  after:[['accessible-forms','Label + fieldset ka poora accessibility upyog.'],['pseudo-classes','Form ko styling dena (focus, error states).'],['controlled-vs-uncontrolled-inputs','React me controlled inputs.']] },

'form-attributes-validation': {
  deep:[
   ['pattern ko aise samjho', `[[pattern="[0-9]{10}"]]: **[0-9]** = koi bhi ek digit, **{10}** = theek 10 baar. Matlab sirf 10 digit ka number. Browser pattern ko pure input par lagata hai. Saath me [[title]] do taaki error me batayein "10 digit number chahiye".`],
   ['Client vs Server validation', `Browser ki validation user ki **madad** ke liye hai, suraksha ke liye nahi — koi bhi DevTools se [[required]] hata sakta hai. Asli data hamesha **server par dubara check** karo (Unit 2 me seekhoge).`]],
  compare:{title:'disabled vs readonly', head:['','disabled','readonly'], rows:[
   ['Edit kar sakte?','Nahi','Nahi'],
   ['Tab se focus?','Nahi','Haan'],
   ['Submit me jata hai?','Nahi','Haan'],
   ['Kab','Abhi band hai','Sirf dikhana hai (jaise order ID)']]},
  before:[['form-input-types','Input type se aadhi validation free milti hai.'],['form-elements-label-select','Elements aur labels.']],
  after:[['accessible-forms','Error message ko screen reader ke liye kaise jodein.'],['zod-validation','Custom validation aur Constraint Validation API.'],['input-validation-zod-joi-express-validator','Server-side validation (zaroori).']] },

'tables': {
  deep:[
   ['Table ko responsive kaise banayein?', `Chhoti screen par chaudi table nikal jaati hai. Table ko ek [[<div style="overflow-x:auto">]] me rakho — table apni jagah rahegi, div scroll hoga. (Aage CSS stage me aur tareeke seekhoge.)`],
   ['th scope ka asli faayda', `Screen reader ek khana padhte waqt bolta hai "Maths, Ank, 92" — heading sahi khano se jodne ka kaam [[scope]] karta hai. Bina iske user ko pata nahi chalta "92" kis column ka hai.`]],
  compare:{title:'Table vs Grid/Flex layout', head:['','Table','CSS Grid/Flex'], rows:[
   ['Kis liye','Rows × columns ka data','Page ka layout'],
   ['Responsive','Mushkil','Aasaan'],
   ['Accessibility','Data table me behtar','Layout ke liye table = galat']]},
  before:[['lists-ul-ol-dl','Simple list ke baad 2-D data ke liye table.']],
  after:[['accessible-forms','Table me bhi header-data ka rishta wahi accessibility soch.'],['grid-concepts','Layout banane ke liye asli tool.']] },

'media-video-audio-iframe': {
  deep:[
   ['Kai formats kyun?', `Har browser har video format nahi chalata. [[<source>]] me mp4 aur webm dono do, browser jo chal sake utha lega. Aaj mp4 (H.264) lagbhag sab jagah chalta hai.`],
   ['iframe ki suraksha', `iframe doosri site ko aapke page me jagah deta hai. Sirf **bharosemand** sites embed karo. [[sandbox]] attribute se iframe ki powers kam kar sakte ho, aur [[loading="lazy"]] se page tez rahta hai. Hamesha [[title]] do.`]],
  compare:{title:'video vs YouTube iframe', head:['','[[<video>]] (apni file)','YouTube [[<iframe>]]'], rows:[
   ['Hosting','Aapka server (bandwidth aapka)','YouTube sambhalta hai'],
   ['Control','Poora (UI, captions)','Limited'],
   ['Privacy/Speed','Behtar','Third-party scripts load hote hain']]},
  before:[['images-alt-srcset','Photo ke baad chalti-firti media.']],
  after:[['alt-text-best-practices','Video/audio ke liye bhi text alternative chahiye (captions).'],['prefers-reduced-motion','Autoplay aur motion par user ka control.'],['core-web-vitals','Video lazy-load aur compress karna.']] },

'meta-tags': {
  deep:[
   ['viewport ka asli kaam', `Bina viewport tag ke phone page ko ~980px chauda maan ke chhota karke dikhata hai. [[width=device-width]] kehta hai "mere screen jitni hi chaudai lo" — tabhi CSS media queries sahi chalti hain.`],
   ['Open Graph card kaise banta hai', `WhatsApp link bhejte hi us URL ko padhta hai aur [[og:title]], [[og:description]], [[og:image]] se card banata hai. Image ~1200×630px rakho. Kuch badla ho aur purana card dikhe to platform ka "cache clear / debugger" tool use karo.`]],
  compare:{title:'description vs og:description', head:['','[[description]]','[[og:description]]'], rows:[
   ['Kaun padhta','Google','WhatsApp/Facebook/LinkedIn'],
   ['Kahan dikhta','Search result ke neeche','Share card ke andar'],
   ['Lambai','~150–160 akshar','~100–200 akshar']]},
  before:[['html-document-structure','Meta tags [[head]] ke andar hi jaate hain.']],
  after:[['lighthouse','Poora SEO (sitemap, schema, canonical).'],['nextjs-metadata-api','Alag page ka alag meta (react-helmet / SEO component).']] },

'html-entities': {
  deep:[
   ['Named vs Numeric entity', `[[&copy;]] (naam se) aur [[&#169;]] (number se) dono © dete hain. Naam yaad rakhna aasaan hai, number har character ke liye hota hai ([[&#8377;]] = ₹). Aaj UTF-8 me aap ₹ © seedha bhi likh sakte ho — entity ki zaroorat mukhya taur par [[&lt; &gt; &amp;]] ke liye hai.`],
   ['Security: XSS se bachav', `Agar user ne comment me [[<script>…]] likha aur aapne use seedha page me daal diya, to wo chal sakta hai (**XSS attack**). Isliye user ka text hamesha escape karo. React ye khud karta hai — par [[dangerouslySetInnerHTML]] se bachkar rehna.`]],
  compare:{title:'nbsp vs normal space', head:['','Normal space','[[&nbsp;]]'], rows:[
   ['Line toot sakti?','Haan','Nahi'],
   ['Kai spaces','Browser ek bana deta hai','Sab dikhte hain'],
   ['Kab','Roz ka text','"10 kg" jaise jodi ko ek line me rakhna']]},
  before:[['text-hierarchy','Text likhne ke baad uske special characters.']],
  after:[['content-textcontent-innerhtml-innertext','[[textContent]] vs [[innerHTML]] — XSS yahin se judta hai.'],['jsx','React (JSX) ka automatic escaping.']] },

'global-attributes': {
  deep:[
   ['data-* ko JS se kaise padhein?', `[[<button data-price="499">]] ko JS me [[btn.dataset.price]] se padhte hain (value text hoti hai: [["499"]]). CSS me bhi [[[data-price="499"]]] se pakad sakte ho. Cart, tabs, modals — sab me ye kaam aata hai.`],
   ['id vs class — kab kya?', `**id** ek element ki pehchaan (link ka target, label ka [[for]], JS me ek hi cheez pakadna). **class** wo naam jo kai elements ko styling ke liye ek group dete hain. Rule: styling ke liye class, pehchaan ke liye id.`]],
  compare:{title:'id vs class vs data-*', head:['','Kitne element','Kis kaam'], rows:[
   ['[[id]]','Sirf ek page me ek','Pehchaan, link target, label'],
   ['[[class]]','Kai','Styling / grouping'],
   ['[[data-*]]','Kai','JS ke liye apna data']]},
  before:[['form-input-types','[[id]] aur [[name]] ka use pehle dekha.'],['links-anchor-tag','[[href="#id"]] se id tak jump.']],
  after:[['keyboard-navigation','[[tabindex]] ka poora upyog.'],['selectors','[[.class]], [[#id]], [[[data-x]]] se styling.'],['selecting-elements','[[querySelector]] se id/class pakadna.']] },

'html5-apis-overview': {
  deep:[
   ['API matlab kya?', `API = browser ne **ek button/menu** diya hai jisse JavaScript uski taakat use kar sake. Jaise restaurant ka menu: kitchen andar kya karti hai pata nahi, bas "order" do. [[navigator.geolocation]] ek aisa menu-item hai.`],
   ['Permission wale APIs', `Location, camera, mic, notifications — in sab ke liye browser user se **permission** maangta hai. Achhi practice: user ke click par hi maango aur pehle batao kyun chahiye. Bina wajah maangoge to log "Block" dabayenge.`]],
  compare:{title:'Chaar APIs ek nazar me', head:['API','Kaam','Example'], rows:[
   ['Geolocation','Jagah','Nearby restaurants'],
   ['History','URL badalna reload ke bina','React Router'],
   ['Drag & Drop','Kheench kar chhodna','Kanban board'],
   ['Canvas','Code se chitra','Games, charts']]},
  before:[['global-attributes','[[draggable]] attribute Drag & Drop se judta hai.']],
  after:[['web-components-overview','Browser ka ek aur bada feature.'],['localstorage','In APIs ko code me seekhoge (Storage, Fetch, Observers).'],['react-router-basics','History API ka asli upyog.']] },

'web-components-overview': {
  deep:[
   ['React component vs Web Component', `React component sirf React ke andar chalta hai. Web Component browser ka **apna** feature hai — kisi bhi framework me ya bina framework ke chalta hai. React jaisa "reusable tukda" ka vichaar wahi hai, par tareeka alag.`],
   ['Slot kya hota hai?', `[[<slot>]] ek **khaali jagah** hai custom tag ke andar. Jaise [[<meri-card>Namaste</meri-card>]] me "Namaste" slot me jakar baith jata hai. Isse component me alag-alag content daal sakte ho.`]],
  compare:{title:'Web Component vs React Component', head:['','Web Component','React Component'], rows:[
   ['Kaun chalata','Browser (native)','React library'],
   ['Style isolation','Shadow DOM se milta hai','CSS modules/styled se banate hain'],
   ['Seekhna','Thoda lamba JS','Aasaan JSX']]},
  before:[['html5-apis-overview','Browser ke baaki bade features.'],['global-attributes','Custom element ke bhi attributes hote hain.']],
  after:[['why-react','Jis problem ko Web Components hal karte hain, React usi ko apne tareeke se hal karta hai.'],['what-is-a-design-system','Reusable UI ka vichaar.']] },

'build-semantic-resume': {
  deep:[
   ['Step by step kaise banayein', `1) Kaagaz par sections likho (About, Skills, Projects, Education). 2) Har section ko sahi tag do ([[section]] + [[h2]]). 3) Skills = [[ul]], Education = [[table]] ya [[dl]]. 4) Links me [[rel]] lagao. 5) CSS ke bina browser me kholke dekho — padhne layak lagna chahiye.`],
   ['Khud ko kaise check karo', `[[Tab]] dabake sirf keyboard se saare links tak jao. Page ko 200% zoom karo. "View outline" jaisa extension chalao: kya headings ka order sahi hai? Ye wahi accessibility check hai jo aage seekhoge.`]],
  compare:{title:'Kamzor vs mazboot resume page', head:['','Kamzor','Mazboot'], rows:[
   ['Structure','Sab [[div]]','header/main/section/footer'],
   ['Headings','Size ke liye chune','Order ke liye chune'],
   ['Photo','alt nahi','Matlab wala alt']]},
  before:[['semantic-elements','Layout ke tags.'],['lists-ul-ol-dl','Skills list.'],['links-anchor-tag','Email/profile links.'],['images-alt-srcset','Profile photo.']],
  after:[['build-style-the-html-resume-with-pure-css','Isi resume ko styling doge — next project.'],['accessible-forms','Resume me contact form jodna ho to.']] },
};

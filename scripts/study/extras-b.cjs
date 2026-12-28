// Extra depth for Stage 1.1 · Chapter 2 (Accessibility)
module.exports = {
'why-accessibility': {
  deep:[
   ['Kaun-kaun fayda uthata hai?', `**Permanent:** nabeena (screen reader), kam dikhne wale (zoom), rang-andh, kam sunne wale (captions), haath na chalne wale (keyboard/voice). **Temporary:** toota haath, aankh ka operation. **Situational:** tej dhoop, shor wali jagah, ek haath me bachcha. Yani kabhi na kabhi **hum sab** is group me aate hain.`],
   ['Business ka fayda', `Accessible site ke users badhte hain, Google ranking behtar hoti hai (semantic HTML + alt text), aur legal risk kam hota hai. Interview me bhi "a11y jaante ho?" ek bada differentiator hai.`]],
  compare:{title:'Accessible vs inaccessible site', head:['','Inaccessible','Accessible'], rows:[
   ['Keyboard','Mouse ke bina atak jate hain','Har kaam Tab/Enter se'],
   ['Images','alt nahi','Matlab wala alt'],
   ['Rang','Sirf rang se matlab','Rang + text/icon'],
   ['Result','Kai log chhod dete hain','Sab use kar sakte hain']]},
  before:[['semantic-elements','Sahi tags = accessibility ki neev.'],['images-alt-srcset','Alt text pehle seekha.']],
  after:[['aria-roles','Jab HTML kam pad jaye to ARIA.'],['keyboard-navigation','Keyboard access.'],['color-contrast','Padhne layak rang.'],['storybook-a11y-addon','Accessibility audit (Lighthouse, axe).']] },

'aria-roles': {
  deep:[
   ['ARIA bina kaam kiye label hi kyun hai?', `[[role="button"]] screen reader ko sirf **bolta** hai "button". Browser us div ko Enter/Space se click karna, focus lena, disable hona — kuch nahi sikhata. Wo sab tumhe JS se likhna padega. Isliye asli [[<button>]] sasta aur safe hai.`],
   ['Landmark roles', `[[role="banner"]], [[role="main"]], [[role="navigation"]], [[role="contentinfo"]] — ye wahi hain jo [[header]], [[main]], [[nav]], [[footer]] khud de dete hain. Naye code me tag use karo, role nahi.`]],
  compare:{title:'Native tag vs ARIA role', head:['','Native [[button]]','[[div role="button"]]'], rows:[
   ['Keyboard focus','Apne aap','[[tabindex="0"]] khud lagao'],
   ['Enter/Space','Apne aap','JS likho'],
   ['Disabled state','[[disabled]] kaafi','[[aria-disabled]] + JS']]},
  before:[['why-accessibility','Pehle "kyun" samjha.'],['semantic-elements','Native tags me roles pehle se hote hain.']],
  after:[['aria-attributes','Role ke saath states/properties.'],['keyboard-navigation','Role laga ke keyboard dena na bhoolo.'],['interview-accessible-dropdown','Custom widget banane me roles ka asli upyog.'],['headless-ui-libraries','UI libraries (Radix/Headless UI) ye sab pehle se sambhalti hain.']] },

'aria-attributes': {
  deep:[
   ['Teen naam dene ke tareeke', `1) Visible text ([[<button>Save</button>]]). 2) [[aria-labelledby]] — page ke kisi aur text ko naam banao. 3) [[aria-label]] — jab koi text dikhta hi nahi (icon button). Order: pehle text, phir labelledby, sabse last me aria-label.`],
   ['aria-live kab', `Jab page ke andar text **apne aap** badle (cart count, "Saved", search results) — [[aria-live="polite"]] (user ki baat khatam hone par bolo) ya [[assertive]] (turant, sirf zaroori errors).`]],
  compare:{title:'aria-label vs aria-labelledby vs aria-describedby', head:['Attribute','Kya deta hai','Example'], rows:[
   ['[[aria-label]]','Seedha naam (text me)','Icon "X" ka naam: Band karo'],
   ['[[aria-labelledby]]','Kisi dikhte text ko naam banata hai','Dialog ka heading'],
   ['[[aria-describedby]]','Extra madad / error','Password rules']]},
  before:[['aria-roles','Role ne bataya "kya ho", ab batao "kis haal me ho".'],['images-alt-srcset','Alt ek tarah ka label hi hai.']],
  after:[['accessible-forms','Error ko field se [[aria-describedby]] se jodna.'],['interview-accessible-dropdown','[[aria-expanded]], [[aria-selected]] ka pura use.'],['attributes-dataset','JS se [[aria-expanded]] ko true/false badalna.']] },

'keyboard-navigation': {
  deep:[
   ['Tab order kaise decide hota hai?', `Tab ka order **HTML me likhne ke order** se chalta hai. Isliye layout CSS se ulta-seedha kiya aur HTML ka order alag raha to focus idhar-udhar kudega. HTML ka order wahi rakho jo dikhne ka order hai.`],
   ['Roving tabindex (menu/tabs me)', `Tab-bar me 5 tabs hain to Tab key se 5 baar ruk-ruk ke jaana thaka dega. Roving tabindex me sirf **ek** tab [[tabindex="0"]] hota hai, baaki [[-1]]; arrow keys se focus ghoomta hai. Isse poora widget ek Tab-stop banta hai.`]],
  compare:{title:'tabindex ke teen maan', head:['Value','Matlab','Kab'], rows:[
   ['[[0]]','Normal Tab order me aao','Custom clickable element'],
   ['[[-1]]','Tab se nahi, code se focus','Modal ka title, error box'],
   ['[[1+]]','Order bigadta hai','Kabhi nahi']]},
  before:[['global-attributes','[[tabindex]] pehle dekha.'],['aria-roles','Role + keyboard dono saath.']],
  after:[['focus-styles','Focus dikhna bhi zaroori.'],['skip-links-landmarks-headings','Skip link keyboard user ke liye hi hai.'],['interview-accessible-dropdown','Arrow keys aur Esc ka poora pattern.'],['event-object','[[keydown]] events handle karna.']] },

'focus-styles': {
  deep:[
   ['Focus ring me kya hona chahiye?', `WCAG 2.2 ke hisaab se ring kam se kam **2px** moti, background se **3:1 contrast** wali ho. Safed background par halka grey ring fail hai. Dark aur light dono theme me check karo.`],
   ['outline vs box-shadow', `[[outline]] layout nahi badalta aur Windows "High Contrast" mode me bhi dikhta hai. [[box-shadow]] us mode me gayab ho sakta hai. Isliye pehli pasand [[outline]] + [[outline-offset]].`]],
  compare:{title:':focus vs :focus-visible', head:['','[[:focus]]','[[:focus-visible]]'], rows:[
   ['Mouse click par','Dikhta hai','Nahi dikhta'],
   ['Keyboard Tab par','Dikhta hai','Dikhta hai'],
   ['Kab use','Purane browsers','Aaj ka best']]},
  before:[['keyboard-navigation','Keyboard se focus aata hai, ab use dikhana hai.'],['color-contrast','Ring ka bhi contrast chahiye.']],
  after:[['prefers-reduced-motion','Ring ke animation me bhi motion ka dhyan.'],['pseudo-classes','[[:focus-within]], [[:has()]] aur transitions.']] },

'color-contrast': {
  deep:[
   ['Ratio kaise nikalta hai?', `Dono rangon ki **chamak (luminance)** nikali jaati hai; ratio = (zyada chamak + 0.05) ÷ (kam chamak + 0.05). Safed-kaala = 21:1 (sabse zyada), same rang = 1:1 (kuch nahi dikhta). Tumhe formula nahi, tool chalana hai.`],
   ['Tool se kaise check karein?', `Chrome DevTools me text select → Elements → Styles me color box par click → **Contrast ratio** dikhta hai (AA/AAA ke tick ke saath). Ya WebAIM Contrast Checker me do hex daalo. Light aur dark dono theme check karo.`]],
  compare:{title:'WCAG AA vs AAA', head:['','AA (minimum)','AAA (behtar)'], rows:[
   ['Normal text','4.5 : 1','7 : 1'],
   ['Bada text (24px+ ya 18.7px bold)','3 : 1','4.5 : 1'],
   ['Icons / borders / focus ring','3 : 1','3 : 1'],
   ['Kab chuno','Har site ka target','Sarkari/health jaisi sites']]},
  before:[['focus-styles','Ring ke liye bhi contrast.'],['text-hierarchy','Text ka size aur contrast saath dekha jata hai.']],
  after:[['accessible-forms','Error text ka rang + text dono.'],['colors','Rang tokens aur dark mode me contrast bachana.'],['what-is-a-design-system','Rang palette ko pehle se AA-safe banana.']] },

'skip-links-landmarks-headings': {
  deep:[
   ['Skip link kab dikhna chahiye?', `Skip link **hamesha DOM me** ho, par sirf **focus hone par dikhe** (jaise Tab dabane par upar kona me aa jaye). [[display:none]] karoge to wo Tab se milega hi nahi. Click par [[#main]] par focus jaye, isliye [[main]] par [[tabindex="-1"]] lagao.`],
   ['Heading ki list se page padhna', `Screen reader users (NVDA me [[H]] key) heading se heading kood kar page ka **summary** nikaalte hain. Isliye har heading apne section ka sahi naam ho — "Aur jaankari" jaisa vague naam nahi.`]],
  compare:{title:'Landmark tag vs ARIA role', head:['Tag','Role','Kitni baar'], rows:[
   ['[[header]] (page-level)','[[banner]]','Ek'],
   ['[[nav]]','[[navigation]]','Kai (naam do)'],
   ['[[main]]','[[main]]','Ek'],
   ['[[footer]] (page-level)','[[contentinfo]]','Ek']]},
  before:[['semantic-elements','Landmarks wahi semantic tags hain.'],['text-hierarchy','Heading order.'],['links-anchor-tag','Skip link ek anchor hai.']],
  after:[['screen-reader-testing','Landmarks ko screen reader se sunkar dekhna.'],['keyboard-navigation','Skip link keyboard user ke liye.'],['react-router-basics','Page badalne par focus ko [[main]]/[[h1]] par le jaana.']] },

'alt-text-best-practices': {
  deep:[
   ['Achha alt likhne ka 3-sawal test', `1) Photo na dikhe to uski jagah kya padhna theek rahega? 2) Kya wo **kaam** batata hai, shakal nahi? 3) Kya 125 akshar ke andar hai? Teeno ka jawab haan to alt achha hai.`],
   ['Kab alt khaali, kab text', `**Sirf sajawat** (line, decorative shape) → [[alt=""]]. **Text image me likha hai** (banner) → wahi text alt me. **Chart** → chhota alt + paas me poora data/text. **Logo link** → "Coodley home" (kaam).`]],
  compare:{title:'Kharab vs achha alt', head:['Photo','Kharab alt','Achha alt'], rows:[
   ['Dadaji chai pite hue','[[alt="IMG_2043.jpg"]]','[[alt="Dadaji kulhad me chai pite hue"]]'],
   ['Sirf sajawati line','[[alt="line"]]','[[alt=""]]'],
   ['Search icon button','[[alt="magnifier"]]','[[alt="Search karo"]]']]},
  before:[['images-alt-srcset','Alt ka basic.'],['why-accessibility','Kaun alt par nirbhar hai.']],
  after:[['screen-reader-testing','Alt ko sunkar check karo.'],['lighthouse','Image SEO me alt ki bhoomika.']] },

'screen-reader-testing': {
  deep:[
   ['Pehli baar screen reader chalaoge to', `Pehle awaaz tez/dheemi karna seekho. Fir page kholo aur sirf **keyboard + kaan** se chalo. Ghabrao mat — pehle 10 minute me sirf 3 cheezein dekho: heading list, link list, ek form.`],
   ['Automatic tool kitna pakadta hai?', `Lighthouse/axe achhe hain par lagbhag **30–40%** issues hi pakadte hain (jaise alt ghayab). "Alt galat hai ya sahi?" ya "focus order theek hai?" insaan hi bata sakta hai. Isliye tool + khud ka test.`]],
  compare:{title:'Kaun sa screen reader kab', head:['Tool','Platform','Kab use'], rows:[
   ['NVDA','Windows (free)','Roz ka testing'],
   ['VoiceOver','Mac / iPhone (built-in)','Safari par testing'],
   ['TalkBack','Android (built-in)','Mobile testing'],
   ['JAWS','Windows (paid)','Enterprise users ka real-world']]},
  before:[['alt-text-best-practices','Alt ko sunna.'],['skip-links-landmarks-headings','Landmarks aur headings se navigation.'],['aria-attributes','Labels sahi bol rahe hain ya nahi.']],
  after:[['accessible-forms','Form ko khud sunkar test karo.'],['interview-accessible-dropdown','Dropdown ko screen reader me test karna.'],['tests-in-ci','Accessibility ko CI me automate karna (axe).']] },

'accessible-forms': {
  deep:[
   ['Error kab aur kaise batayein?', `Submit par ek **summary** upar ([[role="alert"]]) aur har galat field ke paas apna message. Message me **kya galat hai + kaise theek karein** likho: "Email me @ chahiye, jaise ravi@mail.com". Sirf "Invalid" mat likho.`],
   ['Autocomplete ka faayda', `[[autocomplete="email"]], [[autocomplete="name"]] se browser user ki jaankari bhar deta hai — typing mushkil hone wale logon ke liye bahut bada sahara (WCAG ka ek niyam).`]],
  compare:{title:'Placeholder vs Label', head:['','[[placeholder]]','[[label]]'], rows:[
   ['Type karte waqt','Gayab','Dikhta rehta hai'],
   ['Screen reader','Pakka naam nahi','Pakka naam'],
   ['Contrast','Aksar halka','Normal text jaisa'],
   ['Kab','Sirf example dikhane','Hamesha']]},
  before:[['form-input-types','Types.'],['form-elements-label-select','Label/fieldset.'],['form-attributes-validation','Validation.'],['aria-attributes','[[aria-describedby]], [[aria-invalid]].']],
  after:[['interview-accessible-dropdown','Ek custom form control banane ki puri soch.'],['controlled-vs-uncontrolled-inputs','Controlled forms me bhi yehi accessibility rules.'],['api-response-envelope','Server error ko field-wise user tak lana.']] },

'prefers-reduced-motion': {
  deep:[
   ['Kaun si motion kharab hai?', `**Zyada khatarnaak:** bade parallax, spinning/zooming, auto-scroll slider, flash. **Kam khatarnaak:** halka fade, chhota color change. Reduced-motion me bhi fade jaisi chhoti cheez rakh sakte ho — bas **position badalne wali** badi motion hatao.`],
   ['JS animations me kaise', `JS me pehle check karo: [[matchMedia("(prefers-reduced-motion: reduce)").matches]]. True ho to auto-play carousel band rakho aur scroll-animations skip karo. User ko pause/stop ka button bhi do.`]],
  compare:{title:'Motion ke do raaste', head:['','Bina check ke','Reduced-motion ka samman'], rows:[
   ['Animation','Sab ko same','User ki setting ke hisaab se'],
   ['Sensitive user','Chakkar/migraine ka khatra','Surakshit'],
   ['Code','Seedha animation','[[@media]] me animation: none']]},
  before:[['focus-styles','Ring ke transitions.'],['media-video-audio-iframe','Autoplay video par bhi lagoo.']],
  after:[['animations','Animations likhte waqt isse jodna aadat bana lo.'],['core-web-vitals','Kam motion = behtar performance bhi.']] },

'interview-accessible-dropdown': {
  deep:[
   ['2-minute ka jawab ka dhaancha', `**(1)** "Pehle native [[select]] dekhta hoon." **(2)** "Custom ho to trigger button + [[listbox]]/[[option]] roles." **(3)** "Keyboard: Enter/Space/Arrows/Esc/Home/End." **(4)** "Focus management aur [[aria-expanded]]." **(5)** "Screen reader + contrast test." Ye 5 line hi yaad rakho.`],
   ['Interviewer ko impress karne ke 2 extra points', `Type-ahead (letter dabane par us option par jao) aur "baahar click par band". Aur ye bolo: "Main Radix/Headless UI jaisi tested library prefer karunga — khud ka widget bug-prone hota hai."`]],
  compare:{title:'Native select vs Custom dropdown', head:['','Native [[select]]','Custom'], rows:[
   ['Accessibility','Free, tested','Sab khud banana'],
   ['Styling','Limited','Poori azaadi'],
   ['Mobile','OS ka picker','Khud handle karo'],
   ['Rule','Pehli pasand','Sirf design me zaroori ho to']]},
  before:[['aria-roles','Roles.'],['aria-attributes','States.'],['keyboard-navigation','Keys.'],['focus-styles','Ring.'],['screen-reader-testing','Test.']],
  after:[['build-five-standalone-components','Is dropdown jaisa ek reusable component banaoge.'],['headless-ui-libraries','Design system me accessible components.']] },
};

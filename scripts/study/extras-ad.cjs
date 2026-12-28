// Extra depth for Stage 1.6 · Chapter 2 (Storybook & Design Systems) · topics 0-13 (keyed by slug)
module.exports = {
'what-is-a-design-system': {
  deep:[
    ['Design system ke teen star: foundation, components, patterns', `**Foundation** (tokens, typography, grid, icons) sabse neeche; us par **components** (Button, Input); us par **patterns** (login form, search bar, empty state). Neeche ka star badla to upar sab badalta — isliye foundation sabse **dhyan se.** Upar ke star **kam badalte, kam toot-te.** Is soch se tay hota kaun sa kaam pehle: **tokens → components → patterns.**`],
    ['Adoption: system tab hi safal jab log use karein', `Sabse bada khatra **tech nahi, adoption** hai. Agar teams ko system **dheema, kam, ya band-sa** lage to wo **apna button** bana lengi aur system murjha jaayega. Isliye: **docs achhe, contribution aasaan, jaldi jawab dene wali owner team.** Naapo: **kitne apps/components system se.** **System ek product hai** — uske users developers aur designers hain.`]],
  compare:{title:'Style guide vs Component library vs Design system', head:['Pehlu','Style guide','Component library','Design system'], rows:[
    ['Kya hai','Rang/font ke niyam (doc)','Code ke components','Tokens + components + patterns + docs + governance'],
    ['Kaun use','Designer','Developer','Dono + QA + PM'],
    ['Maintain','Kam','Medium','Owner team zaroori'],
    ['Kab','Chhota brand','Ek app/team','Kai teams/apps']]},
  before:[['why-react','React ke components ka vichaar.'],['color-contrast','Palette ko AA-safe rakhna.']],
  after:[['design-tokens','System ki buniyaad: tokens.'],['component-library-api-design','Components ka API.']] },

'design-tokens': {
  deep:[
    ['Naming ka kam-se-kam niyam', `Token ka naam **maksad** bataye, **value nahi.** [[--color-primary]] theek, [[--color-blue]] nahi (kal primary hara ho sakta). **Pattern:** [[--category-property-variant-state]]. Ek baar tay karke **likh do** (docs me). Scale chhota: spacing 4px grid, 6-8 font sizes. **Zyada tokens = zyada confusion.**`],
    ['Tokens ka source of truth', `Chhote web project me [[tokens.css]] hi source of truth. Kai platforms (web, iOS, Android) ya Figma sync chahiye to **JSON tokens** + **Style Dictionary** jaisa tool sab ke liye output banata. **Figma Variables** designer ke side ka ghar. W3C Design Tokens format abhi badalta — **verify karo.** Seekh: **ek hi sach ka source**, baaki generated.`]],
  compare:{title:'Primitive vs Semantic tokens', head:['Pehlu','Primitive','Semantic'], rows:[
    ['Udaharan','[[--blue-600]]','[[--color-primary]]'],
    ['Naam batata','Kaun sa rang','Kis kaam ka rang'],
    ['Components use?','Nahi','Haan'],
    ['Dark mode me','Wahi rehta','Mapping badalti']]},
  before:[['what-is-a-design-system','Design system ka bada chitra.'],['color-contrast','Rang chunte waqt contrast.']],
  after:[['component-library-api-design','Tokens ko components me lagana.'],['theming-dark-mode-strategy','Tokens se theming.']] },

'component-library-api-design': {
  deep:[
    ['API badalna mehnga kyun', `Library publish hone ke baad **kai apps** us par tike hote. Ek prop ka naam badla ya hataya to **sab toot** sakte. Isliye shuru me **kam props**, **saaf naam**, aur **galat use mushkil.** **Jodna aasaan, hatana mushkil** — chhote API se shuru karo aur maangne par badhao.`],
    ['Composition ka asli fayda', `20 props wala [[Card]] har nayi zaroorat par ek aur prop maangta. **Chhote hisse** ([[Card.Header]], [[Card.Body]]) dene se user **khud jod** leta — API **band nahi** hota. Ye same idea [[children]] ka bhi hai: **jagah do, har cheez ka prop mat banao.**`]],
  compare:{title:'Configuration vs Composition', head:['Pehlu','Props ki list','Composition'], rows:[
    ['Flexibility','Kam','Zyada'],
    ['API badhna','Prop par prop','Chhote hisse'],
    ['Seekhna','Aasaan shuru me','Thoda zyada'],
    ['Galat combos','Zyada','Kam']]},
  before:[['props','Props ki buniyaad.'],['design-tokens','Tokens jo components use karenge.'],['ts-generics','TypeScript props ke liye.']],
  after:[['storybook-setup-vite','Components dikhane ka showroom.'],['headless-ui-libraries','Behavior ke liye headless library.']] },

'storybook-setup-vite': {
  deep:[
    ['Isolation ka fayda', `Storybook component ko **app se alag** chalata: login, API, router ke bina. Isse **har state turant** dikhta (loading, error) jo app me banana **mushkil** hota. **Development tez**, aur designer/QA **bina app chalaye** component dekh paate. Ye hi **alag showroom** ka asli matlab.`],
    ['Setup ke baad pehli jaanch', `Chalane ke baad dekho: (1) stories dikh rahi? (2) **tokens/CSS** laga? (3) **Controls** kaam kar rahe? (4) **TypeScript** theek? Agar component **unstyled** hai to [[preview.ts]] me CSS import karo. Router/Context wale component ko **decorator** do. Storybook ke naye versions me setup/addons badle — **verify karo.**`]],
  compare:{title:'main.ts vs preview.ts', head:['File','Kaam','Udaharan'], rows:[
    ['[[main.ts]]','Config (build-time)','stories glob, addons, framework'],
    ['[[preview.ts]]','Har story par lagne wala','global CSS, decorators, parameters']]},
  before:[['component-library-api-design','Components jo dikhane hain.'],['react-devtools','Debug ka dusra tool.']],
  after:[['storybook-stories-args-controls','Stories likhna.'],['storybook-autodocs-mdx','Docs.']] },

'storybook-stories-args-controls': {
  deep:[
    ['Stories = test cases ki tarah', `Har story ek **dikhne wali halat** hai — to stories ka set **component ka "state list"** hai. Jab koi naya bug aaye to **uski story likho** (reproduce) phir fix. Wahi story **a11y, interaction aur visual tests** ka input banti. **Ek baar likho, kai jagah kaam.**`],
    ['Args vs render', `**Args-based** story (props [[args]] me) Controls, docs aur test tool sab ke saath **achhi** chalti. Jab sach me custom wrapper chahiye tab [[render]] function. Pehle **args**, zaroorat par render. **Decorators** wrapper ke liye, **parameters** config ke liye.`]],
  compare:{title:'Args, Decorators, Parameters', head:['Cheez','Kaam'], rows:[
    ['Args','Story ke props, Controls se badalte'],
    ['Decorators','Story ko wrapper (provider/padding)'],
    ['Parameters','Story/addon ki config (layout, backgrounds)']]},
  before:[['storybook-setup-vite','Setup.'],['ts-utility-types','Props ke types.']],
  after:[['storybook-autodocs-mdx','Stories se docs.'],['storybook-interaction-visual-tests','Stories se tests.']] },

'storybook-autodocs-mdx': {
  deep:[
    ['Purani docs ka ilaaj', `Docs ko **code se banao** — props table **TypeScript types** se, demo **stories** se, text **JSDoc** se. Code badle to docs badle. **Alag wiki** me docs likhna aksar **purane** hone ka rasta hai. MDX sirf **kahani/niyam** ke liye rakho.`],
    ['Achhi component doc ka dhaancha', `**1) Ek line me kya hai. 2) Kab use karo / kab nahi. 3) Variants/states ka live demo. 4) A11y notes. 5) Do/Don't. 6) Code snippet.** Is dhaanche ko **template** bana lo — har component ki docs ek jaisi, padhne wale ko dhoondhna nahi padta.`]],
  compare:{title:'Autodocs vs MDX', head:['Pehlu','Autodocs','MDX'], rows:[
    ['Banta','Apne aap (types/stories se)','Haath se likha'],
    ['Kaam','Props table, demo','Kahani, niyam, guide'],
    ['Purana hone ka khatra','Kam','Zyada'],
    ['Kab','Har component','Intro, tokens, principles']]},
  before:[['storybook-stories-args-controls','Stories.'],['alt-text-best-practices','A11y notes likhne ke liye.']],
  after:[['storybook-a11y-addon','A11y check.'],['practice-button-input-modal-toast','Docs ke saath practice.']] },

'storybook-a11y-addon': {
  deep:[
    ['Automated tool ki seema', `axe jaise tools **kuch hi** a11y issues pakadte (aam andaza 30-50%, **verify karo**). **Alt text ka matlab sahi hai?**, **focus order logical?**, **screen reader me samajh aata hai?** — ye **insaan** dekhta. Tool "kya toota" batata, "kya achha hai" nahi. **Dono chahiye.**`],
    ['A11y ko aadat banao', `**PR checklist** me keyboard test, **CI me a11y test**, **error/focus/disabled states ki stories**, dono themes. Naya violation PR me hi pakda jaaye. **Rule band** karna ho to **kaaran comment** me. Is tarah a11y "baad ka kaam" nahi, **roz ka kaam** ban jaata.`]],
  compare:{title:'Automated vs Manual a11y', head:['Pehlu','Automated (axe)','Manual'], rows:[
    ['Pakadta','Contrast, labels, alt, ARIA','Keyboard flow, screen reader, matlab'],
    ['Tez','Haan','Nahi'],
    ['Sab kuch?','Nahi','Zyada, par mehnat']]},
  before:[['accessible-forms','Form a11y.'],['screen-reader-testing','Haath se test.'],['color-contrast','Contrast.']],
  after:[['storybook-interaction-visual-tests','Aage ke tests.'],['practice-button-input-modal-toast','Components par a11y.']] },

'storybook-interaction-visual-tests': {
  deep:[
    ['Test pyramid me Storybook tests', `**Interaction tests** chhote, tez (ek component ka behavior). **Visual regression** component ki **dikhawat.** **E2E (Playwright)** poori app. Storybook tests **beech ka star** hain: unit se bade, E2E se tez aur sasta. **Shared UI** ke liye bahut achhe.`],
    ['Flaky tests ki keemat', `Flaky visual test **bharosa tod** deta — log "fir se fail" bol kar **ignore** karne lagte, aur asli bug chhoot jaata. **Animation band, fixed data, ek environment.** Baseline approve **dhyan se**, "sab approve" aadat nahi. **Kam par bharosemand** tests **zyada par flaky** tests se behtar.`]],
  compare:{title:'Testing ke prakaar', head:['Test','Kya jaanchta','Kitna tez'], rows:[
    ['Interaction (play)','Behavior','Tez'],
    ['Visual regression','Dikhawat','Medium'],
    ['A11y (axe)','Kuch a11y issues','Tez'],
    ['E2E','Poori app ka flow','Dheema']]},
  before:[['storybook-a11y-addon','A11y check.'],['storybook-stories-args-controls','Stories.']],
  after:[['testing-pyramid-frontend','Vitest, RTL aur Playwright ka poora chapter.'],['practice-button-input-modal-toast','Practice me tests.']] },

'headless-ui-libraries': {
  deep:[
    ['Mushkil hissa kisi aur ka', `Dropdown ka **focus, arrow keys, typeahead, ARIA, screen reader** sahi karna **hafton** ka kaam hai. Headless library ye **already** kar chuki aur hazaaron ne **test** kiya. Tum **styling aur API** par dhyan do. **Apna Select zero se** sirf tab jab sach me alag cheez ho.`],
    ['Wrapper kyun', `App code me [[Dialog.Root]] seedha lagaoge to Radix **poori app me** phail jaayega. **Apna [[Modal]]** banao (open, onOpenChange, title) — app ko library ka **pata nahi.** Kal library badalni ho ya API badle to **ek jagah** badlav. Ye design system ka **asli kaam** hai.`]],
  compare:{title:'Radix vs Headless UI vs shadcn/ui', head:['Pehlu','Radix','Headless UI','shadcn/ui'], rows:[
    ['Styling','Nahi (unstyled)','Nahi (unstyled)','Hai (Tailwind, aam taur par)'],
    ['Kaise aata','npm package','npm package','Code copy (CLI)'],
    ['Update','npm update','npm update','Khud karna'],
    ['Customisation','Poora','Poora','Poora (code tumhara)']]},
  before:[['component-library-api-design','Wrapper ka API.'],['portals','Portal kaise kaam karta.'],['aria-roles','ARIA roles.']],
  after:[['theming-dark-mode-strategy','Styling ka theming.'],['practice-button-input-modal-toast','Modal banana.']] },

'theming-dark-mode-strategy': {
  deep:[
    ['Theme ka teen-mode UX', `**Light / Dark / System** — teen choices. Default **System**; user manually badle to **uska choice save** (aur system ko override). **Flash** se bachne ke liye theme **HTML render se pehle** set ho. Server cookie ya head me chhota script — **CSP** ke hisaab se **verify karo.**`],
    ['Dark mode ka design', `Dark = rang ulta nahi. **Pure black nahi**, **surface ki layers** (elevation = halka lighter), **contrast dobara AA**, **saturation thoda kam**, **images/logos ka dark version.** Tokens ke **semantic layer** ne ye sab **ek jagah** badalna **aasaan** bana diya.`]],
  compare:{title:'Theme lagane ke tareeke', head:['Tareeka','Fayda','Dikkat'], rows:[
    ['prefers-color-scheme (CSS)','Bina JS','User choice nahi'],
    ['data-theme + localStorage','User choice','Flash ka khatra'],
    ['Cookie + server','Flash nahi','Server setup'],
    ['Teeno (system + choice)','Sabse accha UX','Thoda zyada code']]},
  before:[['design-tokens','Semantic tokens.'],['color-contrast','Dono theme me contrast.']],
  after:[['publish-component-package-npm','Theme ke saath package.'],['build-design-system-project','Project me dark mode.']] },

'publish-component-package-npm': {
  deep:[
    ['Peer dependency ki zid', `React **ek hi copy** chalna chahiye. Library me bundle ho gaya to app ka React aur library ka React **do alag** — hooks "Invalid hook call" se toot-te. Isliye [[peerDependencies]] aur build me **external.** Ye library publish ki **sabse aam galti** hai.`],
    ['Semver sirf number nahi, vaada hai', `[[^1.2.0]] likhne wala user **vishwas** karta ki 1.x me kuch na tootega. **Prop hatana/naam badalna = MAJOR.** Tum sach me semver nibhaoge to log **bharose se update** karenge. **Changesets** is vaade ko **PR level** par likhwa dete (kya badla, kitna bada).`]],
  compare:{title:'Semver bump', head:['Badlav','Bump','Udaharan'], rows:[
    ['Bug fix','PATCH 1.2.3 → 1.2.4','Button focus ring theek'],
    ['Naya feature (purana na toote)','MINOR 1.2.4 → 1.3.0','Naya Tabs component'],
    ['Breaking','MAJOR 1.3.0 → 2.0.0','[[variant]] ka naam badla']]},
  before:[['ts-declaration-files','Types publish karna.'],['headless-ui-libraries','Dependencies.']],
  after:[['practice-button-input-modal-toast','Components jo publish honge.'],['build-design-system-project','Poora project.']] },

'practice-button-input-modal-toast': {
  deep:[
    ['Chaar components chaar alag seekh', `**Button** — variants aur states. **Input** — form aur a11y (label, error). **Modal** — focus aur overlay. **Toast** — state, timing, live region. In chaaron me **zyadatar design system ki samasyayein** aa jaati hain. Ye chaar aache se ban gaye to baaki components usi sanche me.`],
    ['"Poora" ka matlab', `Component tab **poora** jab: **tokens, types+JSDoc, native props, a11y (keyboard/focus/ARIA), har state ki story, docs, ek test.** Sirf "dikhta hai" kaafi nahi. Is **checklist** ko har component par chalao; ye hi **quality ki aadat** hai.`]],
  compare:{title:'Chaar components ki mukhya seekh', head:['Component','Mukhya seekh'], rows:[
    ['Button','Variants, loading, focus-visible'],
    ['Input','Label, error, aria-describedby'],
    ['Modal','Focus trap, Esc, scroll lock'],
    ['Toast','Live region, auto-dismiss, hover']]},
  before:[['storybook-interaction-visual-tests','Tests.'],['accessible-forms','Input a11y.'],['useid','Id ke liye useId.'],['build-five-standalone-components','Pehle ke components.']],
  after:[['build-design-system-project','Ab poora design system.']] },

'build-design-system-project': {
  deep:[
    ['Chhota par poora', `Recruiter **10 poore** components ko **50 adhoore** se zyada maanta: **docs, a11y, tests, release** sab dikhta. Scope **jaan-boojh kar chhota.** "Maine data table nahi banaya kyunki..." bolna bhi **achhi soch** dikhata hai.`],
    ['Asli check: dusri app me install', `Publish karke **alag fresh app** me [[npm i]] aur import chalao. **Yahin** [[exports]], [[types]], CSS, peer React ki galtiyan pakdi jaati — tumhare repo ke andar sab chalta dikhta. Ye **ek kadam** project ko "chalta hai" se "sach me use hota hai" me badalta.`]],
  compare:{title:'Phase aur kaam', head:['Phase','Kaam','Output'], rows:[
    ['Tokens','Palette, scales, light/dark','tokens.css + Tokens page'],
    ['Components','10 poore','Stories + docs + tests'],
    ['Quality','a11y, interaction, visual, CI','Hari CI'],
    ['Deploy + publish','Storybook + npm','Live URL + package']]},
  before:[['practice-button-input-modal-toast','Practice.'],['publish-component-package-npm','Publish.'],['build-lighthouse-50-to-90','Pichhla project jaise case study.']],
  after:[['interview-reusable-component-library','Is project ko interview me bolo.'],['testing-pyramid-frontend','Aage ka chapter.']] },

'interview-reusable-component-library': {
  deep:[
    ['Junior vs senior jawab', `**Junior:** "Main Button, Input, Modal banaunga React me." **Senior:** "Pehle poochhunga kaun use karega; tokens se shuru; API composition se; a11y default; Storybook docs; semver release; aur **adoption plan.**" Farak **soch ka dayra** hai — component se **team** tak.`],
    ['Build vs buy ka jawab', `**Poora zero se** (kam dependency, bahut mehnat), **headless + tokens** (balance — aksar best), **styled library (MUI/Chakra)** (tez, kam customisation). Jawab **context** par: teams kitni, brand kitna alag, a11y ki zaroorat, time. **Ek sahi jawab nahi** — **trade-off** bolo.`]],
  compare:{title:'Build vs Buy', head:['Raasta','Fayda','Keemat'], rows:[
    ['Zero se','Poora control','Bahut mehnat, a11y ka bojh'],
    ['Headless + tokens','Control + a11y free','Styling khud'],
    ['Styled library','Sabse tez','Customisation kam']]},
  before:[['build-design-system-project','Apna project.'],['interview-slow-page-debug','Pichhle chapter ka interview style.']],
  after:[['testing-pyramid-frontend','Testing ka chapter.']] },
};

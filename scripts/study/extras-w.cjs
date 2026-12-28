// Extra depth for Stage 1.5 · Chapter 2 (React Hooks — Core) · topics 0-11 (keyed by slug)
module.exports = {
'rules-of-hooks': {
  deep:[
    ['Hooks kyun aaye: class se function tak', `Hooks (React 16.8, 2019) se pehle state aur lifecycle sirf **class components** me thi. Dikkatein: (1) **[[this]]** aur [[bind]] ki uljhan. (2) **Ek hi kaam ki logic alag-alag lifecycle methods me bikhri** — jaise data lana [[componentDidMount]] me aur band karna [[componentWillUnmount]] me. (3) Logic dobara use karne ke liye **wrapper (HOC/render props)** ka ghana jaal. Hooks ne ye badla: **ek hi kaam ki logic ek jagah** ([[useEffect]] me setup aur cleanup saath) aur reuse ke liye **custom hooks**. Dhyan: hooks ko class lifecycle ka **1-to-1 naksha mat** samjho ([[useEffect(..., [])]] ≠ [[componentDidMount]] bilkul) — hooks ki apni soch hai: **sync karo**, ghatna mat suno.`],
    ['ESLint plugin aur React Compiler ke saath rules', `**[[eslint-plugin-react-hooks]]** code ko **bina chalaye** (static analysis) padhta hai: jo function [[use]] se shuru ho ya jo component ho, uske andar hooks ki jagah check karta hai (**[[rules-of-hooks]]** — error) aur effect/memo ki dependencies jaanchta hai (**[[exhaustive-deps]]** — warning). **React Compiler** (build-time auto-memoization) bhi inhi "Rules of React" par tika hai — jo component rules todta hai use compiler **chhod deta hai** ya warning deta hai; compiler ke lint niyam naye plugin me jude hain (setup **verify karo** apne project me). Sabak: lint ki laal line ko **band mat karo**, wo tumhara sabse sasta debugger hai.`]],
  compare:{title:'Hook kahan bula sakte ho', head:['Jagah','Bula sakte?','Kyun'], rows:[
    ['Component ke top level','Haan','Har render me ek hi order'],
    ['Custom hook ([[useXxx]]) ke top level','Haan','Wo bhi component ke render me hi chalta'],
    ['[[if]] / [[else]] ke andar','Nahi','Kabhi bulega, kabhi nahi — order bigad jaata'],
    ['Loop ([[for]], [[map]]) me','Nahi','Har render me bulane ki ginti badal sakti hai'],
    ['Event handler / callback me','Nahi','Render ke dauran nahi chalta'],
    ['Early [[return]] ke baad','Nahi','Kuch renders me line tak pahunchta hi nahi']]},
  before:[['functions','Hook bhi ek function hi hai.'],['closures','Hooks aur unki values closure par chalti hain.'],['eslint','ESLint ka setup — [[react-hooks]] plugin yahi chalata hai.'],['functional-components','Jis function ke andar hooks bulaye jaate hain.']],
  after:[['usestate','Pehla aur sabse zaroori hook.'],['useeffect','Doosra bada hook.'],['interview-rules-of-hooks','Rules ka asli jawab — order wali kahani.']] },

'usestate': {
  deep:[
    ['useState andar se: ek chhota sa model', `React har component ke liye hooks ki **list** rakhta hai (rules-of-hooks wali kahani). Har [[useState]] ka ek **khana** hai jisme do cheezein hain: abhi ki **value** aur **pending updates ki queue**. [[setCount(5)]] bulane par React queue me update **daal deta** hai aur ek **naya render schedule** karta hai. Naye render me [[useState]] bulte hi React queue ke updates **ek-ek karke** chalakar nayi value nikaalta hai aur tumhe deta hai. Isiliye [[setCount]] ke turant baad [[count]] purana dikhta hai — update abhi **queue me** hai, apply **agle render** me hota hai. Aur isiliye hooks ko **order** me bulana padta hai: React khana order se dhoondhta hai.`],
    ['State minimal rakho: kya state ho, kya nahi', `React docs ke niyam: (1) **Saath badalne wali values ek jagah** (object/reducer). (2) **Virodhabhasi state mat banao** (isLoading + isError dono true na ho sake). (3) **Dohrai mat rakho** — [[fullName]] ko state me mat rakho, [[first]] aur [[last]] se nikaalo. (4) **Copy mat rakho:** [[selectedItem]] (poora object) ki jagah [[selectedId]] rakho aur item list me se dhoondho — warna list badli to copy purani rahegi. (5) **Gehri nesting se bacho**, state ko chapta rakho. Jo value props/state se nikal sakti hai wo **state nahi**, render me nikaalo.`]],
  compare:{title:'Normal variable vs useState vs useRef', head:['Baat','Normal variable','[[useState]]','[[useRef]]'], rows:[
    ['Render ke beech yaad rehta?','Nahi (har render par naya)','Haan','Haan'],
    ['Badalne par re-render?','Nahi','Haan','Nahi'],
    ['Screen par dikhane layak?','Nahi','Haan','Nahi (peeche ka kaam)'],
    ['Kab lo','Sirf render ke andar ka hisaab','Dikhne wali, badalti value','Timer id, DOM node, flags']]},
  before:[['variables-var-let-const','Normal variable ka behaviour — aur wo kyun kaafi nahi.'],['destructuring','[[[value, setValue]]] array destructuring hi hai.'],['closures','Render ka snapshot closure se samjho.'],['react-event-handling','State badalne wale events.']],
  after:[['usestate-objects','Object aur array state.'],['usestate-functional-update','Purane par nirbhar update.'],['useref-vs-usestate','State ya ref — faisla.'],['usereducer','Jatil state ke liye.']] },

'usestate-objects': {
  deep:[
    ['Immutability: React ko badlav kaise dikhta hai', `React purani aur nayi state ko [[Object.is]] se milata hai — **gehri jaanch nahi**, sirf "kya ye wahi object hai?" Isliye **naya object = badlav**, wahi object = kuch nahi. **Structural sharing:** jab tum [[{ ...user, name: "A" }]] likhte ho, to [[user.address]] jaisi **na-badli hui** shakhayein **wahi purane reference** par rehti hain. Iska fayda: [[memo]] wala child jise sirf [[user.address]] mila hai, wo dekhta hai "reference wahi" aur **dobara render nahi hota.** Isliye nested update me **sirf us raaste ko copy karo jo badla**, baaki ko mat chhedo.`],
    ['Immer aur structuredClone: gehre state ka aasaan tareeka', `Gehre nested state me spread ka dher likhna thaka deta hai. **Immer** ([[produce]], ya React ke liye [[use-immer]]) tumhe **"seedha badalne jaisa"** likhne deta hai ([[draft.address.city = "Pune"]]) aur andar se **naya immutable copy** banata hai — sirf badli hui shakha naya. **[[structuredClone(obj)]]** poora **deep copy** deta hai (par har jagah **naye references** — to [[memo]] ka fayda khatam), isliye chhote state me hi. [[JSON.parse(JSON.stringify(...))]] ka jugaad [[Date]], [[Map]], [[undefined]] jaisi cheezein bigaad deta hai. ([[shallow-vs-deep-copy]] topic yaad karo.)`]],
  compare:{title:'Array: badalne wale vs naya dene wale methods', head:['Kaam','Mat lo (state ko badalte)','Lo (naya array)'], rows:[
    ['Jodna','[[push]], [[unshift]]','[[[...arr, x]]], [[concat]]'],
    ['Hatana','[[pop]], [[shift]], [[splice]]','[[filter]], [[slice]]'],
    ['Ek item badalna','[[arr[i] = x]]','[[map]] (match par naya object)'],
    ['Sort / ulta','[[sort]], [[reverse]]','[[[...arr].sort()]], [[toSorted()]], [[toReversed()]]']]},
  before:[['spread-rest-in-objects','[[...obj]] spread ka kaam.'],['shallow-vs-deep-copy','Spread kitna copy karta hai (sirf ek level).'],['array-mutation','Kaun se array methods asli array badalte hain.'],['array-map','[[map]] se ek item update.'],['array-filter','[[filter]] se item hatana.']],
  after:[['usestate-functional-update','[[...prev]] ke saath safe update.'],['usereducer','Reducer me bhi yehi (no-mutation) niyam.'],['when-not-to-memoize','Reference sthirta ka asar.']] },

'usestate-functional-update': {
  deep:[
    ['Update queue kaise chalti hai: ek hisaab', `Maan lo [[count]] 0 hai aur handler me likha: [[setCount(count + 5)]]; [[setCount((c) => c + 1)]]; [[setCount(42)]]. React queue me teeno rakhta hai aur render me **order se** chalata hai: shuru **0** → pehla update **5 se badal** deta hai (value di gayi) → **5** → doosra updater **[[5 + 1]] = 6** → **6** → teesra update **42 se badal** deta hai → **42**. Aakhri natija **42**. Yaani: **value** purana sab **mita ke likh** deti hai; **updater** pichhle natije par kaam karta hai. **StrictMode** dev me updater ko **do baar** chalata hai — isiliye wo **pure** hona chahiye (mutation/side effect nahi), warna galti pakdi jaati hai.`],
    ['Stale closure ke aur roop aur ilaaj', `Stale closure sirf [[setInterval]] me nahi: (1) [[setTimeout(() => alert(count), 3000)]] — alert **click ke waqt wali** [[count]] dikhata hai (ye kai baar theek bhi hai — snapshot ka matlab). (2) **Event listener** jo ek baar lagaya aur purani [[count]] pakde rahi. (3) **[[await]] ke baad** ka code. **Ilaaj:** (a) **functional update** jab naya state purane par nirbhar ho. (b) **[[useRef]] me latest value** rakho jab sirf padhni ho. (c) effect ko dependencies ke saath **dobara chalne do** (cleanup ke saath). (d) naye React ka [[useEffectEvent]] (effect ke andar "hamesha taaza" padhne ke liye — verify). Lint ([[exhaustive-deps]]) inme se zyadatar pakad leta hai.`]],
  compare:{title:'Value dena vs updater dena', head:['Baat','[[setCount(count + 1)]]','[[setCount((c) => c + 1)]]'], rows:[
    ['Kis par tika','Render ke **snapshot** par','Queue ke **taaze** natije par'],
    ['Teen baar likho to (0 se)','Natija [[1]]','Natija [[3]]'],
    ['Timer / [[await]] ke andar','Purani value ka khatra','Hamesha sahi'],
    ['Kab lo','Value purane par nirbhar nahi ([[setCount(0)]])','Naya state purane par nirbhar ho']]},
  before:[['closures','Stale closure ki jad — function apne bante waqt ki values pakadta hai.'],['callbacks','Functions ko arguments me dena ([[prev => ...]]).'],['arrow-functions','[[(prev) => ...]] arrow function hi hai.'],['usestate','Basic state.']],
  after:[['useeffect','Timers aur listeners effect me.'],['usecallback','Functional update se dependencies chhoti rehti hain.'],['usereducer','Aur bada upaay — saari logic ek jagah.']] },

'useeffect': {
  deep:[
    ['Effect ko samajhne ka sahi tareeka: synchronization', `**Galat soch:** "mount par ye chalao, unmount par wo." **Sahi soch:** "ye cheez **bahar ki duniya se sync** karni hai." Har render ka apna effect hota hai (apni values ke saath). React kehta hai: **sync shuru karo → (values badli to) purana sync band karo (cleanup) → naye values se shuru karo → (hatne par) band karo.** Chat connection ka udaharan: [[roomId]] se judo; [[roomId]] badli to purane se **nikalo** aur naye se **judo.** Tumhe "kab mount hua" sochna hi nahi padta — sirf "is [[roomId]] ke liye sync kaise shuru aur band karte hain." StrictMode ka double-run isi sync/stop ko jaanchta hai.`],
    ['Effect kab nahi: 5 aam galat upyog aur ilaaj', `(1) **Data transform** ([[filtered = items.filter(...)]]) — **render me nikaalo**, effect+state nahi. (2) **User ke kaam par logic** (submit, click) — **event handler** me. (3) **Prop badalne par state reset** — [[key]] lagao ([[<Profile key={id} />]]). (4) **Parent ko batana** — handler me hi parent ka function bulao, effect se nahi. (5) **Effects ki chain** (A effect → state → B effect → state...) — ek jagah me logic ikattha karo. Bonus: **bahari store ko sunna** ([[subscribe]]) ho to [[useSyncExternalStore]] (aage ke chapter me), aur **data lana** ho to library. Har naya effect likhne se pehle poocho: "kya main ise bina effect ke kar sakta hoon?"`]],
  compare:{title:'Render vs Event handler vs Effect', head:['Baat','Render (component body)','Event handler','Effect'], rows:[
    ['Kab chalta','Har render par','User ke kaam par','Render ke baad (deps ke hisaab se)'],
    ['Pure hona zaroori?','Haan','Nahi','Nahi'],
    ['Side effects','Nahi','Haan','Haan'],
    ['Udaharan','[[total = price * qty]]','Form submit karna','[[document.title]], subscription, timer']]},
  before:[['async-await','Async kaam ki samajh.'],['events-addeventlistener','Listener lagana aur hatana.'],['abortcontroller','Request radd karna.'],['localstorage','Browser storage ek side effect hai.'],['usestate','State ke bina effect adhoora.']],
  after:[['useeffect-dependencies','Effect kab dobara chalega.'],['useeffect-cleanup','Effect ko band kaise karna.'],['useeffect-async','Effect me async kaam.'],['uselayouteffect','Paint se pehle chalne wala bhai.']] },

'useeffect-dependencies': {
  deep:[
    ['Dependencies kaise compare hote hain: [[Object.is]] aur reference', `React har dependency ko purani value se [[Object.is]] se milata hai — **gehri jaanch nahi.** **Primitive** (number, string, boolean): value barabar to barabar ([[5]] aur [[5]]). **Object/array/function**: **reference** barabar ho tab hi barabar — [[{}]] aur [[{}]] **alag** hain, [[[]]] aur [[[]]] **alag**. Isliye component ke andar bana object har render par "naya" lagta hai aur effect baar-baar chalta hai. **Functions bhi reactive value hain** (har render par naya), isliye lint unhe bhi dependency maangta hai. Isi wajah se sahi upaay: primitive field lo, ya cheez ko effect ke andar/component ke bahar le jao.`],
    ['Dependency theek karne ke tareeke (kram se)', `(1) **Function ko effect ke andar** likho (agar sirf wahi use karta hai). (2) **Component ke bahar** le jao agar wo component ki values par nirbhar nahi (constant, helper). (3) **Primitive dependency** lo ([[user.id]], [[filters.page]]), poora object nahi. (4) **[[useCallback]]/[[useMemo]]** se reference sthir karo (jab upar ke tareeke na chalein). (5) **Functional update** se state ko dependency se hatao ([[setCount(c => c + 1)]]). (6) **[[useEffectEvent]]** (naya — verify) jab effect me aisa logic ho jo badalne par effect dobara nahi chalana. (7) Sabse upar: **kya ye effect chahiye hi?** Kai baar jawab "nahi" hota. **Kabhi mat:** [[eslint-disable]] se warning chhupana.`]],
  compare:{title:'Dependency array ke teen roop', head:['Roop','Kab chalta hai','Udaharan'], rows:[
    ['Array nahi','Har render ke baad','[[useEffect(() => { log() })]]'],
    ['[[[]]]','Sirf mount ke baad (dev me double)','[[useEffect(() => { init() }, [])]]'],
    ['[[[a, b]]]','Mount par + [[a]]/[[b]] badle','[[useEffect(() => { load(id) }, [id])]]']]},
  before:[['closures','Stale closure ka kaaran.'],['usestate-functional-update','State ko dependency se hatane ka tareeka.'],['shallow-vs-deep-copy','Object reference ki baat.'],['useeffect','Effect ki buniyaad.']],
  after:[['usecallback','Function ka reference sthir karna.'],['usememo','Object/array ka reference sthir karna.'],['useeffect-cleanup','Dependency badalne par cleanup chalta hai.'],['useeffect-async','Dependency ke saath fetch.']] },

'useeffect-cleanup': {
  deep:[
    ['Cleanup ki timeline: ek chat room ka udaharan', `Component [[roomId]] se judta hai. **Mount ([["general"]]):** [[connect("general")]]. **[[roomId]] "travel" hui:** pehle **purane** effect ka cleanup — [[disconnect("general")]] — phir naya setup [[connect("travel")]]. **Unmount:** [[disconnect("travel")]]. Dev me StrictMode shuru me ek **extra** (connect → disconnect → connect) chalata hai. Dhyan do: cleanup **purani [[roomId]]** ke saath chalta hai (wo us render ki value pakadta hai) — isliye sahi room se nikalta hai. Agar console me **"connect, connect"** dikhe bina beech ke "disconnect" ke, to cleanup gayab hai.`],
    ['Kin cheezon ko cleanup chahiye aur leak ki pehchaan', `**Chalte rehne wali cheezein:** [[setInterval]]/[[setTimeout]], [[addEventListener]], WebSocket/[[EventSource]] ([[server-sent-events]]), [[IntersectionObserver]]/[[ResizeObserver]] ([[disconnect]]), [[requestAnimationFrame]] ([[cancelAnimationFrame]]), bahari widgets ([[destroy]]), chal rahi [[fetch]] ([[abort]]). **Leak ke lakshan:** ek click par kai baar code chalna, memory badhti jaana, timers jo band hone par bhi chalte rahein, ya unmounted component par update. Cleanup na hone par app dheere-dheere dheema hota jaata hai — itna dheere ki pakadna mushkil. **Dev ka StrictMode isiliye hai.**`]],
  compare:{title:'Effect me shuru, cleanup me band', head:['Kaam','Setup me','Cleanup me'], rows:[
    ['Timer','[[setInterval]] / [[setTimeout]]','[[clearInterval]] / [[clearTimeout]]'],
    ['Event listener','[[addEventListener]]','[[removeEventListener]] (wahi function)'],
    ['Network request','[[fetch(url, { signal })]]','[[controller.abort()]]'],
    ['Observer','[[observer.observe(el)]]','[[observer.disconnect()]]'],
    ['Subscription/socket','[[connect()]] / [[subscribe()]]','[[disconnect()]] / [[unsubscribe()]]'],
    ['Animation','[[requestAnimationFrame]]','[[cancelAnimationFrame]]']]},
  before:[['events-addeventlistener','Listener lagana-hatana.'],['request-animation-frame','Animation frame aur uska cancel.'],['intersection-observer','Observer aur [[disconnect]].'],['server-sent-events','Chalta rehne wala connection.'],['abortcontroller','Request radd karna.']],
  after:[['useeffect-async','Async effect me cleanup se race rokna.'],['useref','Timer id ref me.'],['build-custom-hooks','Cleanup wale chhe custom hooks.']] },

'useeffect-async': {
  deep:[
    ['Race condition: ek timeline', `User ne id **1** chuni (request-1 gayi, t0), phir turant id **2** (request-2 gayi, t1). **Server request-2 ka jawab pehle deta hai (t2)** — screen par id 2 ka data. **Phir request-1 ka dheema jawab aata hai (t3)** — aur [[setUser(data1)]] chal jaata hai! Ab screen par **id 1 ka data** par header/URL id **2** ka. Ye bug network ki **tezi-dheemi** par nirbhar hai, isliye kabhi-kabhi hi aata hai (pakadna mushkil). **Ilaaj:** id badalte hi pichhle effect ka **cleanup** chalta hai — wahan [[ignore = true]] ya [[abort()]] se request-1 ka jawab **bekaar** kar do. Dev me StrictMode ka double-fetch bhi isi se sahi chalta hai.`],
    ['Effect me fetch ke aage ka raasta', `Haath se fetch me tumhe cache, dohrai request ki roktham, retry, background refresh, pagination, error/loading ke patterns **sab khud** likhne padte hain. **TanStack Query/SWR** ye sab dete hain ([[useQuery]]). React ke naye raaste: **[[use(promise)]] + Suspense** (promise ko cache karke, aage ke chapter me) aur **frameworks ke loaders / Server Components** (data server par). Naye bade projects me aksar inhi me se kuch lete hain, effect me haath se fetch nahi. **Phir bhi** effect wala fetch seekhna zaroori hai — andar ka tareeka, race aur cleanup yahin samajh aate hain. (Status/API **verify** karo.)`]],
  compare:{title:'Data lane ke tareeke', head:['Tareeka','Fayda','Kami'], rows:[
    ['[[useEffect]] + [[fetch]] (haath se)','Seekhne ke liye saaf, koi library nahi','Cache/retry/race sab khud'],
    ['Custom [[useFetch]]','Logic ek jagah, reuse','Phir bhi cache nahi'],
    ['TanStack Query / SWR','Cache, retry, refetch free','Naya dependency'],
    ['Framework (loaders / Server Components)','Server par data, kam client JS','Framework seekhna padta']]},
  before:[['async-await','[[async]]/[[await]] ka kaam.'],['fetch-api','[[fetch]] aur [[res.ok]].'],['abortcontroller','Request radd karna.'],['promises','Promise ka haal.'],['build-weather-app','Fetch wala asli project.']],
  after:[['usereducer-vs-usestate','Loading/error/data ki state machine.'],['build-custom-hooks','Apna [[useFetch]] banana.'],['error-boundaries','Loading/error ka bada tareeka.'],['tanstack-query','Cache ke saath fetching.']] },

'useref': {
  deep:[
    ['Ref andar se: ek sthir dabba', `[[useRef(init)]] ke andar bhi hooks list ka ek **khana** hota hai jisme ek **object** [[{ current: init }]] rakha hai — wahi object **har render me** milta hai (isliye ref badalne par React ko khabar nahi hoti). **DOM ref ka samay:** React DOM banane ke **baad** (commit me) [[ref.current]] me node daalta hai, aur **effects chalne se pehle**; element hatne par [[null]]. Isliye [[useEffect]]/handler me [[ref.current]] safe hai, render me nahi. **Callback ref** me React node aane par tumhara function bulata hai (aur React 19 me wo cleanup return kar sakta hai).`],
    ['Ref ke zyada upyog: scroll, media, list, bahari library', `**Naya message aane par scroll:** [[endRef.current.scrollIntoView()]] effect me. **Video:** [[videoRef.current.play()]]/[[pause()]], aur state me [[isPlaying]] bhi taaki button ka text badle (**state UI ke liye, ref command ke liye**). **List ke har item ka ref:** [[ref={(node) => { map.set(id, node); return () => map.delete(id); }}]] (callback ref + [[Map]]). **Bahari library (chart/map):** container ka ref lo, [[useEffect]] me library ka instance banao, **cleanup me [[destroy()]]**. **Size dekhna:** [[ResizeObserver]] + ref. Yaad: jahan React ke paas apna tareeka hai (text, class, dikhana) wahan DOM ref se mat chhedo.`]],
  compare:{title:'DOM ke kaam: state/props ya ref', head:['Kaam','State/props se','Ref se'], rows:[
    ['Text ya content badalna','Haan (JSX me)','Nahi'],
    ['Class/style lagana','Haan ([[className]], [[style]])','Nahi'],
    ['Focus karna / scroll karna','Nahi ho sakta','Haan'],
    ['Element ka size naapna','Nahi','Haan'],
    ['Video/audio play-pause','Nahi (sirf sanket state se)','Haan']]},
  before:[['selecting-elements','[[querySelector]] jaisa DOM element pakadna.'],['dom-tree','DOM node kya hota hai.'],['events-addeventlistener','Handler aur effect me DOM kaam.'],['usestate','State se dono ka farak.']],
  after:[['useref-vs-usestate','Ref ya state — faisla.'],['forwardref','Ref ko andar ke element tak bhejna.'],['useimperativehandle','Ref se chuna hua API dena.'],['uselayouteffect','Naap kar paint se pehle badalna.']] },

'useref-vs-usestate': {
  deep:[
    ['"Latest ref" pattern aur usePrevious', `**Latest ref:** ek callback ya value ko ref me rakho aur har render ke baad effect me update karo ([[latest.current = handler]]). Phir lambe samay tak jeene wale listener/timer ke andar [[latest.current]] padho — **hamesha taaza**, aur listener ko dobara lagana nahi padta ([[useOnClickOutside]] isi tarah banta hai). **usePrevious:** [[useEffect(() => { prev.current = value })]] aur [[return prev.current]] — render ke dauran [[prev.current]] **pichhli** value hai (kyunki effect baad me chalta hai). **Sakht chetavani:** ref ko **render ke dauran likhna** concurrent rendering me galat natije de sakta hai — likho effect/handler me.`],
    ['Data kahan rakho: state, ref, derived, URL ya store?', `Har value ke liye socho: (1) **Dusri value se nikal sakti hai?** → **derived**, render me nikaalo. (2) **UI badalti hai?** → **state**. (3) **Peeche ka kaam (timer id, DOM)?** → **ref**. (4) **Share/bookmark hona chahiye** (search query, filters, page) → **URL** (query params). (5) **Bahut components ko chahiye aur kam badalti hai** → **Context**. (6) **Server ka data** → **TanStack Query** jaisi library. (7) **Refresh ke baad bhi bachna chahiye** → **[[localStorage]]**. Galat jagah par rakhne se hi zyadatar "state ke bug" aate hain.`]],
  compare:{title:'State vs Ref', head:['Baat','[[useState]]','[[useRef]]'], rows:[
    ['Badalne par re-render','Haan','Nahi'],
    ['Value badalne ka tareeka','Setter se (naya copy)','Seedha [[ref.current = x]]'],
    ['Render me padhna','Surakshit (snapshot)','Mana (sirf handler/effect me)'],
    ['Kis liye','UI ki value','Peeche ka kaam: timer id, DOM node, pichhli value']]},
  before:[['useref','[[useRef]] ki buniyaad.'],['usestate','[[useState]] ki buniyaad.'],['closures','Snapshot aur taaza value ka farak closure se.']],
  after:[['usecontext','Bahut jagah chahiye wali value.'],['usereducer','Jatil state.'],['build-custom-hooks','Latest-ref pattern [[useOnClickOutside]] me.']] },

'forwardref': {
  deep:[
    ['Ref props me kyun nahi aata: React ka design', `React me **[[key]]** aur **[[ref]]** khaas naam hain — React unhe **props se alag** sambhalta tha (React 18 tak): [[key]] list ke liye, [[ref]] DOM/instance ke liye. Isliye component ko wo [[props]] me nahi milte the. **React 19** me function components ke liye [[ref]] ab **normal prop** hai (isliye [[function X({ ref })]] chalta hai); [[key]] ab bhi khaas hi hai. **[[forwardRef]]** abhi chalta hai par aage **deprecate** hoga — React ne codemod diya hai. DevTools me naam ke liye [[forwardRef]] ke andar **naam wala function** do (ya [[displayName]]).`],
    ['Design system me ref: merge refs aur focus', `Reusable [[Input]] me aksar do ref chahiye: **andar ka** (jaise textarea ko auto-resize karne ke liye) aur **bahar wale ka** (parent ka [[focus()]]). Dono ko **mila** do: ek callback ref jo dono [[ref.current]] set kare ([[composeRefs]] / [[useMergeRefs]] jaisa chhota helper, ya Radix jaisi libraries ka). **Focus management:** dialog khulte hi andar kisi element par [[focus()]], band hone par **kholne wale button par wapas** focus — iske liye button ka ref aur [[forwardRef]]/[[ref]] prop kaam aate hain. (Poora modal accessibility ka kaam agle patterns chapter me.)`]],
  compare:{title:'[[forwardRef]] vs [[ref]] prop (React 19)', head:['Baat','[[forwardRef]] (React 18 aur purana)','[[ref]] prop (React 19)'], rows:[
    ['Likhna','[[forwardRef((props, ref) => ...)]]','[[function X({ ref, ...props })]]'],
    ['Extra wrapper','Haan','Nahi'],
    ['Halat','Chalta hai, aage deprecate hoga','Naya tareeka'],
    ['Kab lo','Purane project/library ko support','Naye React 19 project']]},
  before:[['useref','[[useRef]] se ref banana.'],['functional-components','Component aur unke arguments.'],['props','Props aur [[...rest]].']],
  after:[['useimperativehandle','Poore DOM ki jagah chuna hua API.'],['build-five-standalone-components','Reusable Button/Input me ref.'],['portals','Modal me focus aur ref.']] },

'useimperativehandle': {
  deep:[
    ['Declarative vs imperative: commands kab theek', `React ka mool: **declarative** — batao UI kaisi dikhe ([[open={true}]]). Par kuch kaam **"abhi karo" (commands)** hain jo state nahi hote: **focus karna**, **scroll karna**, **video play**, **animation shuru**. In ke liye imperative handle theek hai. **Pehle puchho:** kya ye **prop** se ho sakta hai? (Jaise modal ka [[open]]; ya ek counter prop jo badalne par effect me focus kare.) Agar nahi, to handle me **sirf command** do — kabhi [[setValue]] ya state ka seedha access nahi. Handle jitna chhota, utna surakshit.`],
    ['Handle ek public API hai: naam aur badlav', `Jo methods tum expose karte ho wo tumhare component ka **public API** ban jaate hain — parent un par nirbhar ho jaata hai. Isliye: **naam saaf aur sthir** ([[focus]], [[reset]], [[validate]]), **document** karo, aur baad me naam badloge to parent toot jayenge. Fayda ye hai ki **andar ka dhaancha** (input ki jagah textarea) badlo to bhi parent par asar nahi jab tak API wahi hai. Test: parent me [[ref.current.validate()]] seedha bulakar dekho. TypeScript me handle ka type likhne se galat use compile ke waqt pakda jaata hai.`]],
  compare:{title:'Poora DOM vs Imperative handle', head:['Baat','Poora DOM node ([[forwardRef]])','[[useImperativeHandle]]'], rows:[
    ['Parent ko kya milta','Asli DOM element (sab kuch)','Sirf chuna hua API object'],
    ['Surakshit?','Nahi — parent kuch bhi badal sakta','Haan — andar chhupa rehta'],
    ['Andar badalne par','Parent toot sakta hai','API wahi to theek'],
    ['Kab lo','Simple wrapper, sab chahiye','Component ke andar ka dhaancha chhupana hai']]},
  before:[['forwardref','Ref ko aage bhejna.'],['useref','Andar ka ref.'],['props','Prop se kya ho sakta hai.']],
  after:[['build-five-standalone-components','Modal/Input me chuna hua API.'],['component-composition','Props aur context se bada API design.']] },
};

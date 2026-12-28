// Extra depth for Stage 1.5 · Chapter 2 (React Hooks — Core) · topics 12-22 (keyed by slug)
module.exports = {
'usememo': {
  deep:[
    ['useMemo andar se aur React.memo se rishta', `[[useMemo]] ke andar hooks list ka ek khana hota hai jisme **pichhla natija aur pichhli dependencies** rakhi hoti hain. Har render par React nayi deps ko purani se [[Object.is]] se milata hai; **barabar** to purana natija deta hai, **alag** to function chalata hai aur khana update karta hai. **[[React.memo]]** alag cheez hai: wo **poore component** ko skip karta hai jab props wahi hon. Dono ka jod: [[useMemo]] se **object/array prop** ka reference sthir rakho taaki [[memo]] wala child skip kare. Bina is jod ke [[useMemo]] ka "stable reference" wala fayda bekaar jaata hai.`],
    ['Naapna kaise: console.time, Profiler aur CPU slowdown', `**[[console.time("label")]] / [[console.timeEnd("label")]]** calculation ke aas-paas lagao aur dekho kitne millisecond. Tumhara laptop tez hota hai, isliye DevTools Performance me **CPU 4x/6x slowdown** karke bhi dekho (sasta phone jaisa). **React Profiler** me dekho kaun sa component render ho raha hai aur kitna. **Production build** par naapo ([[npm run build]] + [[preview]]) kyunki dev build dheema hota hai. **Ek upayogi sawal:** "kya user ko atakna mehsoos hota hai?" — agar nahi, to optimize mat karo. Aur agar [[useMemo]] ke baad bhi time wahi, to wo dependencies har render par badal rahi hain (jaal).`]],
  compare:{title:'Calculation ke teen tareeke', head:['Tareeka','Kab chalta hai','Kab lo'], rows:[
    ['Seedha render me','Har render par','Calculation chhoti ho (zyadatar)'],
    ['[[useMemo]]','Sirf deps badle tab','Naap kar bhaari nikle / reference sthir chahiye'],
    ['[[useEffect]] + [[setState]]','Render ke baad + extra render','Derived value ke liye **kabhi nahi**']]},
  before:[['array-map','[[map]]/[[filter]]/[[sort]] jaisi calculations.'],['array-sorting','Sort ka kharcha aur mutation.'],['performance-api','[[performance.now()]] se naapna.'],['useeffect-dependencies','Deps aur reference ki samajh.']],
  after:[['usecallback','Function ke liye wahi soch.'],['when-not-to-memoize','Kab memo nahi lagana.'],['react-memo','Component ko skip karna.']] },

'usecallback': {
  deep:[
    ['useCallback aur React.memo ka poora chakkar', `Jab parent render hota hai, uske **saare bachche render hote hain** (jab tak [[memo]] na ho). [[memo(Child)]] kehta hai: "props **wahi** (shallow compare) to skip karo." Par parent ka naya function har render par **naya reference** hai — to [[memo]] ko lagta hai prop badla. [[useCallback]] us function ko **sthir** rakhta hai, tab [[memo]] kaam karta hai. **Teeno mil kar kaam karte hain:** [[memo]] (child), [[useCallback]] (function props), [[useMemo]] (object/array props). **Ek bhi kam to chain tootti hai.** Isliye ek ko lagake rukna bekaar hai — pehle Profiler me dekho ki child sach me bina zaroorat render ho raha hai.`],
    ['Stale closure se bachne ke upaay useCallback ke saath', `[[useCallback(() => { console.log(count) }, [])]] — [[count]] hamesha **pehli render wali** dikhegi (deps khaali). **Upaay:** (1) deps me [[count]] do (par function phir badalta rahega). (2) **Functional update** — [[setCount(c => c + 1)]] (state padhna hi nahi pada). (3) Latest value **[[useRef]] me** rakho. (4) [[useEffectEvent]] (effect ke liye, verify). Lint ([[exhaustive-deps]]) [[useCallback]] ko bhi jaanchta hai — uski baat maano. **Salaah:** jab function ko bahut saari state chahiye, to shayad design me gadbad hai (shayad [[useReducer]] chahiye).`]],
  compare:{title:'Teeno memoization', head:['Cheez','Kya yaad rakhta','Kab'], rows:[
    ['[[useMemo]]','Ek **value** (natija)','Bhaari calculation / object-array ka reference'],
    ['[[useCallback]]','Ek **function** ka reference','[[memo]] child ya hook-dependency ko function dena'],
    ['[[React.memo]]','Poora **component** (skip karna)','Child bhaari ho aur props kam badalte hon']]},
  before:[['functions','Function ek object hai — har baar naya.'],['closures','Stale closure ka kaaran.'],['usememo','Value ki memoization.'],['usestate-functional-update','Deps chhote rakhne ka tareeka.']],
  after:[['when-not-to-memoize','Kab ye sab mat lagao.'],['usecontext','Context value ko sthir rakhna.'],['react-memo','Component ko skip karna.']] },

'when-not-to-memoize': {
  deep:[
    ['State ko neeche le jana (colocation): sabse achha upaay', `Maan lo [[Page]] me ek search input ki state hai aur [[Page]] me ek bhaari [[Chart]] bhi. Har akshar par [[Page]] render hota hai, to [[Chart]] bhi. **Memo se pehle** socho: ye state sach me [[Page]] ki hai? Agar sirf input use karta hai, to ise **[[SearchBox]] me le jao** — ab typing par sirf [[SearchBox]] render hota hai. **Nuksaan kuch nahi, code saaf, aur koi memo nahi.** React docs ka asli sujhav: **state ko jitna ho sake, use karne wale ke paas rakho.** Jab do siblings ko chahiye tabhi **upar le jao** (lifting state up). Ye principle seekho — ye memo se zyada kaam aata hai.`],
    ['React Compiler ke baad ki duniya', `**React Compiler** build ke waqt tumhare components ko padhta hai aur zaroorat ke hisaab se **apne aap memoization** laga deta hai (jaise har value/function par chhupa [[useMemo]]/[[useCallback]]) — **v1.0 pichhle saal aaya; apne project me setup aur status verify karo.** Matlab: naye code me tum **seedha saada code** likhte ho aur compiler optimize karta hai (agar tumne **Rules of React** — purity, no mutation — mane hain). Isse haath se memo lagane ka kaam **bahut kam** hota hai. Par: purane projects me abhi bhi haath ka memo milega, aur compiler ko bhi **saaf, pure code** chahiye — isliye is chapter ki saari basics (pure render, immutability, state placement) ab bhi utni hi zaroori hain.`]],
  compare:{title:'Memo ke bina upaay vs memo', head:['Upaay','Kya karta hai','Kab pehle lo'], rows:[
    ['State neeche le jao','Re-render ka daayra chhota','**Sabse pehle**'],
    ['[[children]] upar uthao','Bhaari bachche parent ki state se alag','Wrapper (Panel/Layout) ki state ho'],
    ['Virtualization / pagination','Kam DOM','Hazaaron rows'],
    ['[[memo]] / [[useMemo]] / [[useCallback]]','Reference aur skip','Profiler ne dikhaya + upar ke upaay na chale']]},
  before:[['lighthouse','Page ki asli speed naapna.'],['performance-api','Code ke time ka naap.'],['chrome-devtools','Performance tab.'],['react-devtools','Profiler tab.']],
  after:[['usecontext','Context me re-render ka asar.'],['usedeferredvalue-usetransition','Typing ko smooth rakhne ke naye tool.'],['react-performance','Virtualization aur code-splitting.']] },

'usecontext': {
  deep:[
    ['Context me re-render kaise hota hai aur kaise bachayein', `Jab Provider ka [[value]] badalta hai ([[Object.is]]), React **us context ko padhne wale har component** ko dobara render karta hai — beech me [[memo]] ho tab bhi. **Samasya:** [[value={{ user, theme }}]] har render par **naya object** → jab bhi Provider ka parent render ho, **sab consumers** render. **Upaay:** (1) [[useMemo]] se [[value]] sthir. (2) **Context baanto:** [[ThemeContext]] aur [[UserContext]] alag, taaki theme badalne par user-padhne wale render na hon. (3) **State aur dispatch alag context** (state kam sthir, dispatch hamesha sthir). (4) Tez badalne wala data **context me mat daalo.** (5) **Provider ke [[children]]** ko parent se bahar rakho taaki Provider ki state badalne par bachche (children prop) skip hon.`],
    ['createContext default, [[use]] aur Provider ke naye roop', `[[createContext(defaultValue)]] ka default sirf tab milta hai jab **upar koi Provider nahi**. Bahut log default me [[null]] dete hain aur custom hook me check karte hain (saaf error ke liye). **React 19:** [[<ThemeContext value={...}>]] seedha Provider ka kaam karta hai ([[.Provider]] hataya ja sakta hai), aur **[[use(ThemeContext)]]** context ko padh sakta hai — **condition ya loop ke andar bhi** (jabki [[useContext]] nahi). [[use]] ka asli kaam Promise padhna bhi hai (aage ke chapter me). **Verify karo** apne version ke docs me. Poora Context API pattern (provider banawat, performance) agle chapter me.`]],
  compare:{title:'Data baantne ke tareeke', head:['Tareeka','Kab','Kami'], rows:[
    ['Props','Seedha parent-child','Gehre level par drilling'],
    ['Composition ([[children]])','Beech ke components ko data nahi dena','Har jagah nahi chalta'],
    ['Context','Kam badalta, bahut jagah chahiye (theme, user)','Value badle to sab consumers render'],
    ['State library (Redux/Zustand)','Bada, tez badalta global state','Naya dependency, seekhna padta']]},
  before:[['props','Prop drilling ki samasya.'],['usestate','Provider ki state.'],['usememo','Context [[value]] ko sthir karna.'],['usecallback','Context me functions sthir rakhna.']],
  after:[['usereducer','Context + reducer ka pattern.'],['context-api','Context ka poora pattern aur performance.'],['zustand','Bade app ke liye global state.']] },

'usereducer': {
  deep:[
    ['useReducer andar se aur Redux se rishta', `Andar se [[useState]] bhi ek simple reducer par bana hai ([[(state, action) => action instanceof Function ? action(state) : action]] jaisa). **[[useReducer]]** me tum **apna reducer** dete ho. **Redux** isi soch (action → reducer → nayi state) ko **poore app ke liye ek global store** me failata hai, saath me devtools, middleware. React me [[useReducer]] **ek component (ya Context ke zariye ek subtree)** ke liye hai. Isliye [[useReducer]] seekhne se Redux ka pattern aasaan lagta hai. Bade aur gehre global state ke liye aage ke chapter me **Redux Toolkit/Zustand** dekhenge.`],
    ['Reducer ko test karna aur actions ki naming', `Reducer ek **pure function** hai: [[expect(cartReducer(init, { type: "CLEAR" })).toEqual(init)]] — React, DOM, kuch nahi chahiye. **Actions ki naming:** ghatna batao ([["item_added"]], [["form_submitted"]]) — **"kya hua"**, na ki "kya set karo" ([["SET_ITEMS"]]). Isse reducer me logic saaf aur ek hi ghatna ke kai asar (cart + total + message) ek jagah sambhalte hain. **Payload** chhota aur seedha rakho. TypeScript me actions ko **union type** banao to galat action compile me pakda jaata hai. Dev me **actions ko log** karna (console me [[dispatch]] wrapper) debug ka sasta tareeka hai.`]],
  compare:{title:'Reducer ke hisse', head:['Hissa','Kaam','Niyam'], rows:[
    ['[[state]]','Abhi ki value','Read-only'],
    ['[[action]]','Kya hua ({ type, payload })','Plain object, ghatna ka naam'],
    ['[[reducer]]','(state, action) → naya state','Pure; mutation/side effect nahi'],
    ['[[dispatch]]','Action bhejna','Sthir reference']]},
  before:[['array-reduce','[[reduce]] bhi (accumulator, item) → naya accumulator.'],['usestate-objects','Naya object/array banane ke niyam.'],['usestate-functional-update','Updater wala soch.'],['usecontext','Context ke saath jodna.']],
  after:[['usereducer-vs-usestate','Kab [[useReducer]], kab [[useState]].'],['redux-toolkit','Bade app me wahi soch.'],['build-custom-hooks','Reducer wale hooks.']] },

'usereducer-vs-usestate': {
  deep:[
    ['State machine: asambhav halat ko ban-ne se rokna', `"Status" wali state me sirf **chuni hui halatein** hoti hain: [[idle]], [[loading]], [[success]], [[error]]. Aur reducer tay karta hai ki kis halat se kaunsa action chalega (jaise [[success]] ke baad dobara [[SUCCESS]] ignore). Yaani **"loading + error dono"** jaisi galat halat ka rasta hi nahi. Ye tareeka **state machine** kehlata hai — bade logic (checkout steps, multi-step form, video player) ke liye bahut kaam ka. Aur bhi aage: **XState** jaisi libraries poori state machines banane deti hain. Seedha niyam: **kya ho sakta hai** wo likho, baaki sab apne aap mana ho jaata hai.`],
    ['useState se useReducer me kaise badlein: 3 kadam ek udaharan', `**Udaharan:** teen [[useState]] — [[todos]], [[filter]], [[editingId]] aur 6 handlers. **Kadam 1:** setters ko **actions** me badlo ([[add]], [[toggle]], [[remove]], [[setFilter]], [[startEdit]], [[finishEdit]]). **Kadam 2:** ek [[reducer]] likho jisme har action ka naya state ek jagah ho. **Kadam 3:** teen [[useState]] ko ek [[useReducer]] se badlo (ek object state). Handlers ab bas [[dispatch({ type: ... })]] karte hain, **chhote aur saaf**. Phir bhi har component me [[useReducer]] mat lo — chhoti state ko [[useState]] me hi chhodo.`]],
  compare:{title:'useState vs useReducer', head:['Baat','[[useState]]','[[useReducer]]'], rows:[
    ['Code ki matra','Kam','Zyada (reducer + actions)'],
    ['Logic kahan','Handlers me bikhri','Ek reducer me'],
    ['Kai related values','Alag setters, bhoolne ka darr','Ek action se sab sahi'],
    ['Alag se test','Mushkil','Aasaan (pure function)'],
    ['Kab lo','Seedhi, alag state','Jatil transitions, state machine']]},
  before:[['usestate','Seedhi state.'],['usestate-objects','Object state ke niyam.'],['useeffect-async','Loading/error/data state ka dohrav.'],['usereducer','Reducer ka pattern.']],
  after:[['usecontext','[[dispatch]] ko context me baantna.'],['redux-toolkit','Bade app ke liye.'],['build-custom-hooks','Reducer-based custom hook.']] },

'uselayouteffect': {
  deep:[
    ['Paint se pehle ka matlab: browser ka pipeline', `Browser ka kaam: **JavaScript chalao → style → layout (jagah/size nikaalo) → paint (pixels banao) → compose.** React ka **commit** DOM badalta hai; phir [[useLayoutEffect]] **usi turant** chalta hai — browser abhi paint **nahi** kar chuka. Is waqt tum [[getBoundingClientRect()]] se naap sakte ho (browser ko layout dobara karwana padta hai — isliye ye mehenga hai) aur [[setState]] se badal sakte ho; React is update ko bhi **paint se pehle** hi nipta deta hai. [[useEffect]] me wahi kaam paint **ke baad** hota — user ko pehle ka (galat) roop ek frame dikh jaata hai. Isliye farak sirf tab dikhta hai jab **DOM ka naap + badlav** ho.`],
    ['Kaise pata chalega ki flicker hai, aur SSR ke saath', `**Flicker pakadne ke liye:** DevTools Performance me **CPU slowdown** laga kar dekho ya ek frame screenshot lo; ya sach me dekho ki element ek pal galat jagah dikhta hai ya nahi. Pehle [[useEffect]] se likho; flicker dikhe tabhi [[useLayoutEffect]] lo. **SSR (server rendering, Next.js jaise):** server par DOM hota hi nahi, isliye ye hook server par nahi chalta; naap wale kaam ka asar shuruaati HTML me nahi hoga. Aise jagah ya to **client-only** component me rakho, ya shuruaati dikhne wale roop (CSS se) ko aisa banao ki naap ke bina bhi theek dikhe. (SSR ki warning ka haal React version ke hisaab se badla hai — **verify karo.**)`]],
  compare:{title:'[[useEffect]] vs [[useLayoutEffect]]', head:['Baat','[[useEffect]]','[[useLayoutEffect]]'], rows:[
    ['Kab chalta','Paint ke **baad**','DOM ke baad, paint se **pehle**'],
    ['Paint rokta?','Nahi','Haan (isliye kaam chhota rakho)'],
    ['Flicker rokna','Nahi kar sakta','Kar sakta hai'],
    ['Kab lo','Zyadatar sab kuch (default)','DOM naap kar turant badalna ho']]},
  before:[['useeffect','Effect ki buniyaad.'],['useref','DOM ka handle.'],['request-animation-frame','Frame aur paint ka samay.'],['resize-observer','Size naapne ka dusra tareeka.']],
  after:[['useid','Agla hook.'],['usedeferredvalue-usetransition','Responsiveness ke naye tool.'],['portals','Positioning wale components.']] },

'useid': {
  deep:[
    ['useId SSR me kyun zaroori hai: hydration mismatch', `Server React se HTML banata hai aur browser me React us HTML ko **"hydrate"** karta hai (usme jaan daalta hai). Agar server par [[id="a1"]] bani aur client par [[Math.random()]] se [[id="b7"]], to dono **mel nahi khate** — React warning/error deta hai (hydration mismatch). [[useId]] ki id **server aur client par wahi** banti hai, kyunki wo component ke **tree me jagah** se nikalti hai, random se nahi. Isiliye SSR/Next.js me id ke liye **sirf [[useId]]**. Id ka format/shape React versions me badalta rehta hai — uske **text par kabhi nirbhar mat raho** (na CSS selector me, na parsing).`],
    ['Accessible form me id ke kaam: label, hint, error, group', `Ek field me teen jod: **[[label htmlFor]] ↔ [[input id]]** (click par focus, screen reader ko naam), **[[aria-describedby]]** (hint/error ka id), aur **[[aria-errormessage]]/[[aria-invalid]]**. Radio/checkbox **group** me [[fieldset]] + [[legend]] se jodte hain (id ki zaroorat nahi). **Tooltip:** [[aria-describedby]] tooltip ki id par. **Modal:** [[aria-labelledby]] title ki id par. In sab me id ko [[useId]] se do (suffix jod kar), aur ek **base id** se kai ids banao. (Poore aria niyam: [[aria-attributes]], [[accessible-forms]] topics.)`]],
  compare:{title:'Id banane ke tareeke', head:['Tareeka','Unique?','SSR me safe?'], rows:[
    ['Hard-coded [[id=\"email\"]]','Nahi (component do baar lage to duplicate)','Haan (par duplicate ki dikkat)'],
    ['[[Math.random()]] / [[Date.now()]]','Haan (lagbhag)','**Nahi** (hydration mismatch)'],
    ['Global counter','Haan','Aksar nahi (server/client me alag ginti)'],
    ['[[useId]]','Haan, har instance ki','**Haan**']]},
  before:[['accessible-forms','Label aur error ke niyam.'],['aria-attributes','[[aria-describedby]], [[aria-labelledby]].'],['form-elements-label-select','[[label for]] aur [[id]].'],['functional-components','Reusable [[Field]] component.']],
  after:[['usedeferredvalue-usetransition','Agla hook.'],['build-five-standalone-components','Modal/Input me [[useId]].'],['build-custom-hooks','Hooks ka project.']] },

'usedeferredvalue-usetransition': {
  deep:[
    ['Concurrent rendering andar se: ruk-ruk ke render', `React 18 se render **rok** sakta hai. **Urgent update** (typing, click) ek **tez lane** me jaate hain; **transition** (kam urgent) ek **dheemi lane** me. React pehle tez lane ka kaam **turant** karta hai (screen par nayi akshar), phir dheemi lane ka bhaari render **chhote-chhote hisson me** karta hai aur har hisse ke baad dekhta hai — **kya koi urgent kaam aaya?** Agar aaya, to wo **bhaari render ko rok kar** (ya poora chhod kar) pehle urgent kaam karta hai, phir wapas laut-ta hai. Isiliye "purana transition **radd** ho sakta hai." Ye sab **JavaScript ek hi thread** par hota hai — React bas kaam ko chatur tareeke se baant-ta hai.`],
    ['Isse Suspense, aur search/filter ke asli patterns', `**Tab ya page badalna:** transition ke andar state badalne par agar naya content **load ho raha hai (Suspense)**, to React **purana UI dikhata rehta hai** aur [[isPending]] se tum halka sanket de sakte ho — beech me "loading..." wala jhatka nahi. **Search/filter:** input ki value **urgent**, filtered list **deferred**; bhaari list ko [[memo]] karo. **Dhyan:** transition ke andar **async function** ab React 19 me chalta hai (verify) — par har [[await]] ke baad ke state-updates ko bhi [[startTransition]] me lapetna padta hai. Aur **controlled input ki value kabhi transition me nahi.**`]],
  compare:{title:'[[useTransition]] vs [[useDeferredValue]] vs debounce', head:['Baat','[[useTransition]]','[[useDeferredValue]]','Debounce'], rows:[
    ['Kya wrap karte','Apna [[setState]]','Ek value (peeche chalti copy)','Value/function ko ruk-ruk ke'],
    ['Tay deri?','Nahi','Nahi','Haan (jaise 300ms)'],
    ['Chalte render ko roke?','Haan','Haan','Nahi'],
    ['API calls kam?','Nahi','Nahi','Haan'],
    ['Kab lo','Tab/page switch, button','Props/search se aayi value','Network calls kam karni ho']]},
  before:[['event-loop','JS ek thread par kaise chalta hai.'],['usememo','Bhaari calculation.'],['when-not-to-memoize','Pehle aasaan upaay.'],['react-devtools','Profiler se naapna.']],
  after:[['build-custom-hooks','[[useDebounce]] jaisa dusra tareeka.'],['error-boundaries','Transition aur Suspense saath.'],['react-performance','Virtualization aur code-splitting.']] },

'build-custom-hooks': {
  deep:[
    ['Custom hook design: kya return karein, kya na', `**Kya return karein:** **[[useState]] jaisa array** ([[[value, setValue]]]) jab 1-2 cheez ho aur naam call karne wala rakhe; **object** ([[{ data, loading, error }]]) jab kai cheezein ho (naam fix, order ki chinta nahi). **Stable functions** return karo ([[useCallback]]) jab user unhe [[memo]]/effect me daalega. **Parameters:** simple values ya ek options object. **Dhyan:** hook ke andar **UI mat banao** — wo sirf logic. Naam me **kaam** batao ([[useOnClickOutside]]), na ki kaise ([[useEventListenerHook]]). Aur har hook ke upar **ek line ka comment** likho ki wo kya cleanup karta hai.`],
    ['SSR, useSyncExternalStore aur testing', `[[useWindowSize]]/[[useMediaQuery]] jaise hooks me **[[window]]** par seedha jaane se server rendering me error aata hai — shuruaat me **[[typeof window !== "undefined"]]** check lo, ya shuruaati value neutral rakho. Browser ke bahari "store" (matchMedia, online status, storage) ko sunne ka **sahi React tareeka** [[useSyncExternalStore]] hai (tearing se bachata hai — aage ke chapter me; **verify** karo). **Testing:** React Testing Library ka **[[renderHook]]** hook ko bina component ke chalata hai — [[act]] me state badlo aur [[result.current]] dekho. Timers ke liye fake timers ([[vi.useFakeTimers]]) se [[useDebounce]] ko test karo.`]],
  compare:{title:'Chhe hooks ek nazar me', head:['Hook','Kaam','Cleanup / khaas baat'], rows:[
    ['[[useDebounce]]','Value ko ruk-ruk ke badalna','[[clearTimeout]]'],
    ['[[useLocalStorage]]','State + browser storage','[[try/catch]], lazy init, [[JSON]]'],
    ['[[useWindowSize]]','Window ki chaudai-unchai','[[removeEventListener]]'],
    ['[[useMediaQuery]]','CSS media query ka boolean','[[change]] listener hatao'],
    ['[[useOnClickOutside]]','Bahar click par kuch karna','Do listeners hatao, handler ref me'],
    ['[[useFetch]]','Data lana: data/loading/error','[[AbortController.abort()]]']]},
  before:[['usestate','State.'],['useeffect-cleanup','Cleanup ka kaam.'],['useref','Latest-ref aur DOM ref.'],['localstorage','Browser storage ke niyam.'],['abortcontroller','Request radd karna.']],
  after:[['interview-rules-of-hooks','Hooks ke niyam ka asli jawab.'],['component-composition','Compound components, Portals, memo.'],['tanstack-query','[[useFetch]] ka asli roop.']] },

'interview-rules-of-hooks': {
  deep:[
    ['Hooks ki list andar se: ek chhota model', `Soch lo har component ke paas ek **list** ([[cells]]) hai aur ek **pointer** ([[i]]). Har hook call par React kaam karta hai: "pointer par jo khana hai wo padho, phir pointer aage badhao." **Pehli render (mount):** khane **banate** jaate hain (state ki shuruaati value, ref ka object...). **Agli render (update):** wahi pointer shuru se chalta hai aur **wahi khane order se padhta** hai. Isliye **pehle hook = khana 0** har render me. Real React me ye list **Fiber** ke [[memoizedState]] me **linked list** hai. Agar ek render me ek hook call **chhoot** gaya, to pointer ek khana **peeche** rah jaata hai aur baad ke saare hooks **galat khana** padhte hain — React tab type/ginti mismatch pakadta hai aur error deta hai. Yahi poori kahani hai.`],
    ['Follow-up sawal aur unke chhote jawab', `**"Hooks ko naam kyun nahi dete?"** — API chhoti rahe, naam takrane ka darr na ho, aur custom hooks bina jhanjhat ke ek list me jud jayein. **"Custom hook me hooks condition me?"** — wahi rule, kyunki custom hook bhi component ke render me hi chalta hai. **"Early return se pehle hook?"** — haan, saare hooks [[return]] se **pehle**. **"[[use]] (React 19) condition me kyun chalta?"** — wo alag tarah se bana hai (Promise/Context padhta hai), hooks ki order-wali list par nirbhar nahi (verify). **"ESLint kaise pakadta hai?"** — code ko **padh kar (static analysis)**, [[use]] naam aur component naam dekh kar. **"StrictMode me kya?"** — double-render se impure/galat hooks pakde jaate hain.`]],
  compare:{title:'Sahi vs galat jawab ka dhaancha', head:['Baat','Kamzor jawab','Mazboot jawab'], rows:[
    ['Rules','\"Hooks condition me nahi chalte\"','Do niyam: sirf React function/custom hook me, sirf top level par'],
    ['Kyun','\"React allow nahi karta\"','**Order** se list me yaad kiye jaate, mismatch par galat state/error'],
    ['Udaharan','Koi nahi','Render 1 me hook tha, Render 2 me nahi → khane khisak gaye'],
    ['Ilaaj','Koi nahi','Shart hook ke andar / alag component'],
    ['Tooling','Koi nahi','ESLint [[rules-of-hooks]] plugin']]},
  before:[['rules-of-hooks','Rules ka basic roop.'],['closures','Hooks aur closure.'],['usestate','Hooks ka sabse aam udaharan.'],['build-custom-hooks','Custom hooks ka project.']],
  after:[['component-composition','Compound components, Portals, memo.'],['~Interview: React rendering & reconciliation — aage','Agla React interview sawal.']] },
};

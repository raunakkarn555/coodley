// Stage 1.5 · Chapter c1-5-2 (React Hooks — Core) · topics 0-3
module.exports = [
{ i:0, slug:'rules-of-hooks', icon:'lock', title:'Rules of Hooks — only in components/custom hooks, only at top level, not in conditions',
  hook:`Tumhari **school ki roll-call** yaad karo. Teacher register me naam **ek hi order me** padhti hai — \"pehla, dusra, teesra...\" — aur har bachcha apne **number** se pehchana jaata hai. Agar kisi din teacher beech ka ek naam **chhod de**, to us ke baad ka har bachcha **ek number aage khisak** jaata hai — aur sabka hisaab bigad jaata hai! **React hooks bilkul aise hi chalte hain.** React ko naam nahi pata — usse sirf ye pata hai ki \"is component me pehla hook, dusra hook, teesra hook.\" Isliye hooks **hamesha ek hi order me, har render me** bulane padte hain. Ye hi **Rules of Hooks** ka poora raaz hai. Is page me tum seekhoge: hook kya hai, do rules kya hain, aur ESLint tumhari kaise madad karta hai.`,
  points:[
    `**Hook kya hai:** ek khaas function jiska naam **[[use]]** se shuru hota hai ([[useState]], [[useEffect]], [[useRef]]...). Isse **function component** ko wo taaqatein milti hain jo pehle sirf class me thi — **state (yaaddasht), side effects, context, ref**. Hooks React 16.8 (2019) me aaye. Naye React code me lagbhag sab kuch hooks se hota hai.`,
    `**Rule 1 — Hooks sirf React ke andar bulao:** (a) **function component** ke andar, ya (b) apne **custom hook** ([[useXxx]] naam ka function) ke andar. **Mat bulao:** normal JS function me, **class component** me, ya **event handler/callback** ke andar. Event handler me ye value chahiye ho to hook ko component ke **upar** bulao aur uski value handler me use karo.`,
    `**Rule 2 — Sirf top level par bulao:** hook ko **[[if]]**, **loop ([[for]]/[[map]])**, **nested function**, **[[try/catch]]**, aur **early [[return]] ke baad** mat bulao. Kaise yaad rakho: **component ke shuru me, ek ke baad ek, bina kisi shart ke** saare hooks likh do; condition aur return **uske baad** aayein.`,
    `**Kyun ye rules? (saar):** React har component ke hooks ko ek **list me order se** yaad rakhta hai — \"pehla hook = ye state, dusra = wo ref.\" Agar kisi render me ek hook **chhoot** gaya (condition ki wajah se), to sab ka mapping khisak jaata hai: galat hook ko galat state mil jaati hai ya error aata hai: \"Rendered fewer hooks than expected.\" (Poori kahani is chapter ke aakhri interview topic me.)`,
    `**Condition chahiye to kahan lagao:** hook ko hamesha bulao, **condition hook ke andar** (ya hook ki value par) lagao. Jaise [[if (user) { const [x] = useState() }]] **galat**; sahi: [[const [x, setX] = useState(null); if (!user) return null;]]. Agar kisi child ko hi hook chahiye (sirf kisi shart me) to **alag chhota component** banao aur condition se wo component dikhao — us component ke hooks apne aap safe rahenge.`,
    `**Loop me hooks nahi:** 5 items ke liye 5 [[useState]] ek loop me bulana **galat** hai. **Ilaaj:** ek hi state me **array/object** rakho, ya har item ke liye **alag component** banao (har component ke apne hooks). List-rendering me yahi pattern hai: [[items.map(i => <Row key={i.id} />)]] aur [[Row]] ke andar hooks.`,
    `**Naam ka niyam:** custom hook ka naam **[[use]] + Bada letter** ([[useCounter]], [[useFetch]]). ESLint isi naam se pehchanta hai ki ye hook hai aur uspar rules lagata hai. Aur jis function ke andar hooks use hue ho uska naam [[use]] se hi shuru hona chahiye (ya wo component ho — PascalCase).`,
    `**ESLint tumhara chowkidaar:** [[eslint-plugin-react-hooks]] do niyam deta hai: **[[rules-of-hooks]]** (galti — **error**) aur **[[exhaustive-deps]]** (dependency list ki chetavani — **warning**). Vite ke React template me ye pehle se lagaa hota hai. **Inhe band ([[eslint-disable]]) mat karo** — jab lint hook par laal ho, to sach me bug hota hai.`,
    `**Ek chhoti baat — [[use]] (React 19):** ek naya API [[use(...)]] hai jise (sirf isse) condition ya loop me bulane ki chhoot hai. Par wo alag cheez hai (Promise/Context padhna). Baaki sab hooks par rule pakka hai. **Har component ke hooks uske apne hain:** do alag [[<Counter />]] ke [[useState]] alag-alag state rakhte hain, aur ek custom hook do jagah bulaya to dono ki state alag.`],
  code:{demo:false, src:`import { useState, useEffect } from "react";

// ---------- GALAT ----------
function Bad({ user, items }) {
  if (!user) return null;                 // early return ...
  const [count, setCount] = useState(0);  // ... uske BAAD hook: GALAT (kabhi bulega, kabhi nahi)

  if (count > 5) {
    useEffect(() => {});                  // condition ke andar hook: GALAT
  }
  items.forEach(() => useState(0));       // loop me hook: GALAT

  function onClick() {
    const [x] = useState(1);               // event handler me hook: GALAT
  }
  return <button onClick={onClick}>{count}</button>;
}

// ---------- SAHI ----------
function Good({ user }) {
  // 1) Pehle saare hooks, top level par, bina shart ke
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count > 5) {                      // condition HOOK KE ANDAR
      console.log("5 se zyada");
    }
  }, [count]);

  // 2) Uske baad conditions / early return
  if (!user) return null;

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}`, note:`Rule yaad rakhne ka tareeka: **hook = component ki sabse upar ki line-up. Condition aur return uske neeche.**`},
  mistakes:[
    `Pehle [[if (!user) return null;]] likh dena aur **uske baad** [[useState]]/[[useEffect]] bulana. Pehle render me [[user]] nahi tha, to ye hooks bule hi nahi; agle render me bule — order bigad gaya aur React error deta hai. **Saare hooks early return se pehle** likho.`,
    `Hook ko **event handler**, [[setTimeout]], ya normal function ([[function helper() { useState() }]]) ke andar bulana. Hooks sirf component/custom-hook ke **top level** par chalte hain. Handler me value chahiye to hook component ke upar bulao aur handler me wo value use karo.`],
  quiz:[
    {q:`Rules of Hooks ke do mukhya niyam kya hain?`, a:`(1) Hooks sirf **function component ya custom hook** ke andar bulao (normal function/class/handler me nahi). (2) Hooks sirf **top level** par bulao — **if, loop, nested function, try/catch aur early return ke baad nahi.**`},
    {q:`Condition ke hisaab se kuch karna ho to hook ke saath kya karoge?`, a:`Hook ko **hamesha bulao**, aur **condition hook ke andar** (jaise [[useEffect]] ke callback me) ya hook ki value par lagao. Agar kisi child ko hi hook chahiye to usse **alag component** bana kar condition se dikhao.`}],
  recap:`Hooks sirf components/custom hooks me, aur sirf top level par — har render me ek hi order me. Condition hook ke andar; ESLint ke [[rules-of-hooks]] ko kabhi band mat karo.`,
  can:[`Galat jagah (condition, loop, handler, early return ke baad) par bulaye gaye hook ko pehchan kar theek kar sakte ho.`, `\"Hooks order se yaad kiye jaate hain\" ka saar dost ko roll-call ke udaharan se samjha sakte ho.`]},

{ i:1, slug:'usestate', icon:'toggle', title:'useState — const [state, setState] = useState(initial); lazy initializer',
  hook:`**Cricket ka scoreboard** socho. Match chalta rehta hai, par board par score **tab tak nahi badalta** jab tak scorer us par **naya number likh na de**. Aur jab number badalta hai, **poora stadium** naya score dekh leta hai. **useState wahi scoreboard hai:** ek **yaaddasht** jo component ke dobara-dobara chalne par bhi **yaad rehti** hai, aur jab tum use badalte ho to React screen **naye score ke saath dobara banata** hai. Normal variable ([[let count = 0]]) ye nahi kar sakta — wo har render par 0 se shuru ho jaata hai, aur badalne par screen ko pata bhi nahi chalta. Is page me tum [[useState]] ke saare tareeke seekhoge, aur **lazy initializer** (ek chhota par bahut kaam ka trick) bhi.`,
  points:[
    `**State kya hai:** component ki **apni yaaddasht** jo render ke beech yaad rehti hai. Normal variable kyun nahi chalta: (1) **har render par component function dobara chalta** hai, to local variable phir shuru se banta hai; (2) variable badalne par React ko **pata hi nahi** chalta ki screen dobara banani hai. State in dono kaam karta hai: **yaad rakhta hai + re-render karwata hai.**`,
    `**Syntax:** [[const [count, setCount] = useState(0);]]. [[useState(0)]] ek **array** deta hai: pehla = **abhi ki value** ([[count]]), doosra = **value badalne wala function** ([[setCount]]). Array destructuring se naam tum khud do — chalan: [[value]] aur [[setValue]]. Value kuch bhi ho sakti hai: number, string, boolean, array, object, [[null]].`,
    `**Shuruaati value sirf pehli baar:** [[useState(0)]] ka [[0]] **sirf pehle render** me kaam aata hai. Baad ke renders me React purani yaad ki hui value deta hai, shuruaati value ko **ignore** karta hai. [[useState(props.start)]] likha to bhi start sirf pehli baar padha jaata hai — baad me prop badle to state apne aap nahi badlegi.`,
    `**State badalna — [[setCount(...)]] bulao:** [[setCount(5)]] ya [[setCount(count + 1)]]. **Kabhi seedha mat badlo** ([[count = 5]], [[count++]]) — React ko pata nahi chalega aur screen nahi badlegi. Setter bulane par React **naya render schedule** karta hai, aur us render me [[count]] ki **nayi value** hoti hai.`,
    `**Setter turant nahi badalta (snapshot):** [[setCount(count + 1); console.log(count);]] — [[console.log]] **purani** value dikhayega. Wajah: jis render me tum ho, us render ka [[count]] ek **tasveer (snapshot)** hai jo us poore render me nahi badalti. Nayi value **agle render me** milti hai. Isi liye ek hi handler me kai baar [[setCount(count+1)]] likhne ka asar alag aata hai (agla topic).`,
    `**Same value par kuch nahi:** agar tum wahi value set karo jo pehle se hai ([[Object.is]] se barabar), React re-render **chhod deta** hai. Isiliye object/array ko **naya copy** bana kar set karna padta hai (agle topic me).`,
    `**Lazy initializer — mehenga kaam sirf ek baar:** [[useState(expensive())]] me [[expensive()]] **har render par chalta** hai (uska natija sirf pehli baar kaam aata hai, baaki ignore). Isse bachne ke liye **function do:** **[[useState(() => expensive())]]** — React is function ko **sirf pehle render me** chalata hai. Kab: [[localStorage]] se padhna, [[JSON.parse]], bada array banana, mehengi calculation. **Dhyan:** [[() => ...]] likho, [[expensive()]] seedha nahi. Initializer pure ho aur use koi argument na ho.`,
    `**Function ko state me rakhna ho:** [[setState(fn)]] me [[fn]] ko React **\"updater\"** samajhta hai aur bula deta hai. Asli function store karna ho to usse function me lapeto: [[useState(() => myFn)]] aur [[setState(() => otherFn)]]. (Rare hai, par jaal se bachne ke liye pata ho.)`,
    `**Kai state, aur kya state NA banao:** ek component me kai [[useState]] ho sakte hain — har ek **alag aur independent** ([[name]], [[age]], [[isOpen]]). **Jo value baaki state/props se nikal sakti hai use state mat banao:** [[fullName = first + \" \" + last]] ko render me hi nikaalo. Props ko state me copy karne se bacho (do jagah sach rehta hai). **Har component instance ki state alag** hai — do [[<Counter />]] ka count alag. Component hatne par state ud jaati hai.`],
  code:{demo:false, src:`import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);           // shuruaati value 0

  // LAZY INITIALIZER: localStorage sirf pehli baar padhna
  const [name, setName] = useState(() => {
    try { return localStorage.getItem("name") || ""; } catch { return ""; }
  });

  function handleAdd() {
    setCount(count + 1);          // setter bulao; count = count + 1 NAHI
    console.log(count);           // PURANI value (snapshot) dikhayega
  }

  return (
    <section>
      <p>Count: {count}</p>
      <button type="button" onClick={handleAdd}>Jodo</button>
      <button type="button" onClick={() => setCount(0)}>Reset</button>

      <label htmlFor="n">Naam</label>
      <input id="n" value={name} onChange={(e) => setName(e.target.value)} />
    </section>
  );
}

// GALAT:
//   let count = 0;  count++;        // screen nahi badlegi, render par phir 0
//   useState(expensive())           // expensive() har render par chalta
// SAHI:
//   useState(() => expensive())     // sirf pehle render par`, note:`[[useState(() => ...)]] wala function sirf ek baar chalta hai. [[console.log(count)]] setter ke turant baad **purani** value dikhata hai — nayi value agle render me.`},
  mistakes:[
    `State ko seedha badalna: [[count = count + 1]] ya [[count++]]. React ko pata nahi chalta, screen nahi badalti. **Hamesha setter** ([[setCount]]) bulao.`,
    `Setter ke turant baad nayi value padhne ki umeed rakhna, aur [[useState(expensive())]] likhna. Nayi value **agle render** me aati hai (is render me snapshot purana hai). Mehengi shuruaati value ke liye **[[useState(() => expensive())]]**.`],
  quiz:[
    {q:`Normal variable ki jagah state kyun chahiye? [[useState]] kya-kya deta hai?`, a:`Normal variable **har render par reset** hota hai aur badalne par React ko pata nahi chalta. [[useState]] ek jodi deta hai — **abhi ki value** aur **setter**. Value render ke beech yaad rehti hai aur setter bulane par React **re-render** karta hai.`},
    {q:`Lazy initializer kya hai? [[useState(fn())]] aur [[useState(() => fn())]] me kya farak?`, a:`Pehle me [[fn()]] **har render par** chalta hai (natija sirf pehli baar kaam aata). Doosre me function **sirf pehle render me** chalta hai — mehengi shuruaati value (jaise [[localStorage]] padhna) ke liye sahi tareeka.`}],
  recap:`[[const [value, setValue] = useState(initial)]] — value yaad rehti hai, setter re-render karwata hai. Shuruaati value sirf pehli baar; mehengi ho to [[useState(() => ...)]]; state seedha mat badlo.`,
  can:[`Ek counter ya input state se bana sakte ho aur setter ka sahi use kar sakte ho.`, `Lazy initializer kab aur kyun lagana hai, aur snapshot ki wajah se [[console.log]] purani value kyun dikhata hai — samjha sakte ho.`]},

{ i:2, slug:'usestate-objects', icon:'box', title:'useState with objects — always spread previous state',
  hook:`Tumhara **Aadhaar card** socho. Agar sirf **address badalna** hai to UIDAI poora **naya card chhapta** hai — par naam, janm-tithi, photo **purane card se copy** karke. **Poora naya card** banta hai, purane par kuch likha nahi jaata. React ke object-state me bhi yahi niyam hai: object me ek field badalni ho to **naya object banao** (purane ki saari fields copy karke, bas ek nayi), purane ko **chhedo mat**. Is copy ke liye ek chhota sa jaadu-chinh hai: **spread [[...]]**. Isse tum object ke saath-saath **array** (list) ko bhi sahi tareeke se badalna seekhoge.`,
  points:[
    `**Kyun naya copy, purana badalna kyun nahi:** React state ki **purani aur nayi value ko reference se compare** karta hai ([[Object.is]]). Agar tumne wahi object badal ke wapas set kiya ([[user.name = \"A\"; setUser(user)]]), to reference **wahi** hai — React ko laga \"kuch nahi badla\" aur **screen nahi badli**. Isliye rule: **state ko read-only maano; badalna ho to naya object do.**`,
    `**Spread se object update:** [[setUser({ ...user, name: \"Riya\" })]]. **[[...user]]** purane object ki **saari fields copy** kar deta hai, aur uske baad likhi [[name: \"Riya\"]] us field ko **naye value se override** kar deti hai. Natija naya object — baaki fields wahi.`,
    `**Merge apne aap nahi hota:** class ke [[setState]] me purana + naya milta tha. [[useState]] me nahi! [[setUser({ name: \"Riya\" })]] likha to **baaki fields (age, city) gayab** — poora object badal gaya. Isliye hamesha [[...user]] pehle likho.`,
    `**Sabse surakshit tareeka — functional update:** [[setUser((prev) => ({ ...prev, name: \"Riya\" }))]]. [[prev]] hamesha **sabse taaza** state hoti hai (agla topic: kyun zaroori). Jab naya state purane par nirbhar ho, ye tareeka lo.`,
    `**Dynamic key (form ke liye):** [[setForm((p) => ({ ...p, [e.target.name]: e.target.value }))]]. **[[ [name] ]]** = computed key — jis naam ka input, wahi field badle. 10 inputs, ek handler.`,
    `**Nested object:** spread **sirf ek level** copy karta hai (shallow). Andar wale object ko bhi alag se copy karo: [[setUser({ ...user, address: { ...user.address, city: \"Pune\" } })]]. Bahut gehra ho to **state ko chapta (flat) rakho**, ya **Immer** ([[use-immer]]) jaisi library lo jo \"seedha badalne jaisa\" likhne deti hai par andar se copy banati hai.`,
    `**Array update ke 4 tareeke:** **Jodna:** [[[...items, newItem]]] ya [[items.concat(x)]] ([[push]] **nahi**). **Hatana:** [[items.filter((i) => i.id !== id)]] ([[splice]] **nahi**). **Ek item badalna:** [[items.map((i) => i.id === id ? { ...i, done: true } : i)]]. **Beech me daalna:** [[[...items.slice(0, n), x, ...items.slice(n)]]]. **Sort/reverse:** pehle copy: [[[...items].sort(...)]] (naya: [[toSorted()]]).`,
    `**Kaun se methods state ko badalte hain (mat lo):** [[push]], [[pop]], [[shift]], [[unshift]], [[splice]], [[sort]], [[reverse]] aur seedha [[arr[0] = x]]. **Naya array dene wale (lo):** [[concat]], [[filter]], [[map]], [[slice]], spread, aur naye [[toSorted]], [[toSpliced]], [[with]]. (JS ke Arrays chapter ki baat yaad karo.)`,
    `**Fayda aur salaah:** immutability se React change **turant pehchanta** hai, [[memo]]/dependency kaam karte hain, aur debug/undo aasaan hota hai. **Salaah:** state **chhoti aur flat** rakho; jo values alag-alag badalti hain unhe alag [[useState]] me rakho; jo saath badalti hain unhe ek object me — ya aage [[useReducer]] lo.`],
  code:{demo:false, src:`import { useState } from "react";

function Profile() {
  const [user, setUser] = useState({
    name: "Riya",
    age: 20,
    address: { city: "Jaipur", pin: "302001" },
  });
  const [todos, setTodos] = useState([
    { id: 1, text: "Doodh lao", done: false },
    { id: 2, text: "Bill bharo", done: false },
  ]);

  // OBJECT: purani fields copy + ek nayi
  const rename = () => setUser((prev) => ({ ...prev, name: "Aarav" }));

  // NESTED: har level ko copy karo
  const moveToPune = () =>
    setUser((prev) => ({ ...prev, address: { ...prev.address, city: "Pune" } }));

  // ARRAY: jodo / hatao / ek item badlo (naya array, push/splice nahi)
  const add = () => setTodos((prev) => [...prev, { id: Date.now(), text: "Naya kaam", done: false }]);
  const remove = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));
  const toggle = (id) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  // GALAT (mutation): user.name = "X"; setUser(user);   todos.push(x); setTodos(todos);
  return <button type="button" onClick={rename}>{user.name}</button>;
}`, note:`Har jagah **naya object/array** ban raha hai ([[...prev]], [[filter]], [[map]]) — purana kabhi nahi badla. Isliye React ko badlav turant dikhta hai.`},
  mistakes:[
    `Object ya array ko **seedha badal kar** wahi set karna ([[user.name = \"A\"; setUser(user);]], [[todos.push(x); setTodos(todos);]]). Reference wahi rehta hai, React ko badlav nahi dikhta — screen nahi badalti. **Naya copy** do: [[{ ...user, name: \"A\" }]], [[[...todos, x]]].`,
    `Spread bhool jaana ([[setUser({ name: \"A\" })]] — baaki fields gayab) ya sochna ki spread gehra copy karta hai. Spread sirf **ek level** copy karta hai; nested object ko bhi alag se spread karo ([[address: { ...user.address, ... }]]).`],
  quiz:[
    {q:`State me object/array ko seedha kyun nahi badalte? Sahi tareeka kya hai?`, a:`React purani aur nayi state ko **reference** se compare karta hai. Seedha badalne par reference wahi rehta hai, to React ko badlav nahi dikhta. Sahi: **naya copy** — object ke liye [[{ ...prev, field: new }]], array ke liye [[[...prev, x]]], [[filter]], [[map]].`},
    {q:`Array me item hatane aur ek item ko update karne ka code likho.`, a:`Hatana: [[setItems((p) => p.filter((i) => i.id !== id))]]. Update: [[setItems((p) => p.map((i) => i.id === id ? { ...i, done: true } : i))]]. ([[splice]]/direct assign nahi.)`}],
  recap:`State read-only hai — badalna ho to naya copy. Object: [[{ ...prev, key: value }]]; array: [[[...prev, x]]], [[filter]], [[map]]; nested me har level copy; [[push]]/[[splice]]/direct assign kabhi nahi.`,
  can:[`Object aur array state ko bina mutation ke add/remove/update kar sakte ho.`, `Spread kitne level tak copy karta hai aur nested state ko kaise sambhalna hai — bata sakte ho.`]},

{ i:3, slug:'usestate-functional-update', icon:'repeat', title:'useState functional update — setState(prev=>prev+1) for stale closures',
  hook:`Maan lo tumhare **bank passbook me balance Rs 500** hai. Tum do tarah se instruction de sakte ho. **Ek:** \"balance **Rs 600 likh do**\" — ye us waqt ki **purani photo** par tika hai; agar beech me kisi ne 100 jod diye to tumhara 600 purani photo se aaya. **Doosra:** \"**abhi jo balance hai usme 100 jod do**\" — ye **hamesha taaza balance** par kaam karta hai. React me pehla tareeka **[[setCount(count + 1)]]** hai, doosra **[[setCount(prev => prev + 1)]]**. Jab naya state **purane par nirbhar** ho, doosra tareeka hi sahi hai, aur kayi mushkil bug (**stale closure**) isi se door ho jaate hain. Chalo samjhein kaise.`,
  points:[
    `**Pehle samasya dekho:** ek click handler me [[setCount(count + 1)]] **teen baar** likha aur [[count]] shuru me 0 tha. Natija **1** aata hai, 3 nahi! **Wajah:** is render me [[count]] ek **tasveer (snapshot)** hai = 0. Teeno line me [[0 + 1]] ho raha hai, teeno [[setCount(1)]] ban gaye.`,
    `**Functional update ka jaadu:** [[setCount((c) => c + 1)]] teen baar likho to natija **3**. Yahan tum React ko **instruction** de rahe ho (\"jo abhi ho usme 1 jodo\"), value nahi. React in instructions ko ek **queue** me rakhta hai aur **ek ke baad ek** chalata hai — har ek ko pichhla natija milta hai: 0 → 1 → 2 → 3.`,
    `**Rule: kab functional update lo:** jab **naya state purane state par nirbhar** ho — [[count + 1]], [[!isOpen]], [[[...items, x]]], [[{ ...prev, a: 1 }]]. Jab naya value **purane par nirbhar nahi** ([[setName(\"Riya\")]], [[setCount(0)]]) to seedha value dena theek hai.`,
    `**Stale closure — chhupa hua bug:** [[setInterval]], [[setTimeout]], event listener, ya [[await]] ke baad ka code **purane render ke [[count]]** ko pakde rehta hai (closure). Jaise: [[useEffect(() => { setInterval(() => setCount(count + 1), 1000) }, [])]] — [[count]] hamesha **0** pakda hai, to count 1 par atak jaata hai. **Ilaaj:** [[setCount((c) => c + 1)]] — ab purani tasveer ki zaroorat hi nahi. Bonus: [[count]] ko dependency list me bhi nahi daalna padta.`,
    `**Updater function pure ho:** [[(prev) => ...]] ke andar sirf **naya state return** karo. **Mat karo:** [[prev]] ko mutate karna, API call, [[console.log]] se bahar kuch badalna, random/Date par nirbhar. Development me StrictMode updater ko **do baar** chalata hai taaki aisi galtiyan pakdi jaayein.`,
    `**Object aur array ke saath:** [[setUser((p) => ({ ...p, age: p.age + 1 }))]], [[setItems((p) => [...p, item])]], [[setItems((p) => p.filter((i) => i.id !== id))]]. Pichhle topic ka [[...prev]] yahin kaam aata hai.`,
    `**Milaana-julaana:** [[setCount(count + 5); setCount((c) => c + 1);]] — pehle \"5\" (snapshot 0 se) fir \"+1\" = **6**. Queue me jo value ya instruction aaye, wahi order me chalta hai: value-set pichhla sab mita deta hai, instruction taaze par kaam karta hai.`,
    `**Batching:** ek hi event me kai [[setState]] ho to React unhe **jodkar ek hi render** karta hai (React 18 se async code me bhi). Isliye [[setA(1); setB(2)]] do render nahi banate. **Setter [[await]] ke baad bhi** chalta hai par [[await]] ke baad ka [[count]] **purani snapshot** hi hota hai — wahan bhi functional update lo.`],
  code:{demo:false, src:`import { useState, useEffect } from "react";

function Demo() {
  const [count, setCount] = useState(0);

  function addThreeWrong() {
    setCount(count + 1);   // 0 + 1
    setCount(count + 1);   // 0 + 1  (wahi snapshot)
    setCount(count + 1);   // 0 + 1  -> natija 1
  }
  function addThreeRight() {
    setCount((c) => c + 1);   // 0 -> 1
    setCount((c) => c + 1);   // 1 -> 2
    setCount((c) => c + 1);   // 2 -> 3  -> natija 3
  }

  return (
    <div>
      <p>{count}</p>
      <button type="button" onClick={addThreeWrong}>+3 (galat)</button>
      <button type="button" onClick={addThreeRight}>+3 (sahi)</button>
    </div>
  );
}

// STALE CLOSURE
function Ticker() {
  const [n, setN] = useState(0);
  useEffect(() => {
    const id = setInterval(() => {
      // setN(n + 1);          // GALAT: n hamesha 0 -> 1 par atak jaata
      setN((x) => x + 1);      // SAHI: hamesha taaza
    }, 1000);
    return () => clearInterval(id);
  }, []);                      // n dependency me nahi chahiye
  return <p>{n} second</p>;
}`, note:`[[setCount(count + 1)]] **value** deta hai (purani tasveer se), [[setCount(c => c + 1)]] **instruction** deta hai (taaze par). Naya purane par nirbhar ho to instruction do.`},
  mistakes:[
    `Naya state purane par nirbhar ho phir bhi [[setCount(count + 1)]] kai baar likhna, ya [[setInterval]]/[[await]] ke andar [[setCount(count + 1)]] likhna — **purani value** ki wajah se count atak jaata hai ya kam badhta hai. **[[setCount((c) => c + 1)]]** lo.`,
    `Updater function ko **impure** bana dena: [[setItems((prev) => { prev.push(x); return prev; })]] (mutation) ya uske andar API call/[[console.log]] jaisa side effect. Updater me sirf **naya state banao aur return karo** ([[[...prev, x]]]).`],
  quiz:[
    {q:`[[count]] 0 hai aur ek handler me [[setCount(count + 1)]] teen baar likha. Natija? [[setCount(c => c + 1)]] teen baar likhte to?`, a:`Pehle me natija **1** (teeno baar [[0 + 1]], snapshot wahi). Doosre me **3** — React instructions ko queue me ek-ek karke chalata hai (0 → 1 → 2 → 3).`},
    {q:`Stale closure kya hai aur functional update se kaise bachta hai?`, a:`Timer/listener/[[await]] ke baad ka code **purane render ke [[count]]** ko pakde rehta hai, isliye purani value par kaam hota hai. [[setCount((c) => c + 1)]] me purani value chahiye hi nahi — React taaza state khud deta hai.`}],
  recap:`Naya state purane par nirbhar ho to [[setState((prev) => ...)]] lo. Isse batching/queue me galat value nahi aati, aur timers/async me stale closure ka bug nahi hota. Updater pure rakho.`,
  can:[`Kai [[setState]] ek saath aur [[setInterval]] jaise jagahon par sahi count/values nikal sakte ho.`, `Stale closure ka kaaran aur uska ilaaj (functional update) dost ko samjha sakte ho.`]},
];

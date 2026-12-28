// Stage 1.5 · Chapter c1-5-3 (React Patterns & Architecture) · topics 0-3
module.exports = [
{ i:0, slug:'component-composition', icon:'blocks', title:'Component composition — children, render props, compound components',
  hook:`**Mithai ki dukaan ka dabba** socho. Dabba ka **design ek hi hai** — rang, dhakkan, ribbon. Par **andar kya jaayega** ye dabba nahi jaanta: kaju katli, ladoo ya soan papdi — **jo grahak chahe.** Dabba sirf **jagah deta hai**, andar ka saaman **bahar se aata hai.** **React me yahi composition hai:** ek component ek **dhaancha** banata hai, aur andar ki cheezein **bahar se** aati hain. Is se bhi aage: kabhi dukaandaar kehta hai \"tum bas ye batao ki **har mithai kaise sajaani hai**, baaki main sambhal lunga\" (**render prop**). Aur kabhi **thali** jaisa — thali, katori, chamach **alag-alag cheezein hain par ek saath hi matlab banati hain** (**compound components**). React me code dobara use karne ka **asli tareeka** yahi hai. Aao teeno ko ek-ek karke samjhein.`,
  points:[
    `**Composition kya hai:** chhote components ko **jodkar** bada component banana — jaise ek app ke andar page, page ke andar card, card ke andar button. React ki salaah: code share karne ke liye **inheritance (class ka class se viraasat) nahi, composition** lo. Matlab \"Button se DangerButton **viraasat se** banao\" nahi, balki \"DangerButton ke andar Button ko **props dekar** use karo.\"`,
    `**1) [[children]] prop (containment):** jo cheez tum component ke **opening aur closing tag ke beech** likhte ho wo andar [[props.children]] ban kar milti hai. [[function Card({ title, children })]] — [[<Card title=\"Chai\"><p>Adrak wali</p></Card>]]. [[children]] **kuch bhi** ho sakta hai: text, ek element, kai elements, ya [[null]]. Component ko pata nahi hota andar kya hai — **yahi uski taakat hai.** (Basic [[children]] tum Functional components me padh chuke ho.)`,
    `**2) Slots (naam wale JSX props):** kabhi kai alag **jagah** chahiye — header, sidebar, content. Tab JSX ko **prop me** bhejo: [[<Layout header={<TopBar />} sidebar={<Menu />}>...</Layout>]]. **JSX bhi ek value hai**, use prop me de sakte ho. Fayda: data ko 5 level neeche props se pahunchane ki jagah, **bana-banaya element** hi neeche bhej do (prop drilling kam).`,
    `**3) Specialization (khaas roop):** ek **general** component banao, phir uske **khaas roop** props se. [[function DangerButton(props) { return <Button variant=\"danger\" {...props} />; }]]. **Boolean props ka jungle mat banao** ([[isPrimary isLarge isRounded isOutlined]]) — ye **ulajh** jaata hai. Ek [[variant]] ya [[size]] prop (text) ya alag chhote components behtar.`,
    `**4) Render props:** ek prop jo **function** hota hai aur **JSX return** karta hai. [[<List items={chai} renderItem={(c) => <b>{c.name}</b>} />]]. **Kaun kya karta hai:** [[List]] **logic** sambhalta hai (loop, key, khaali list), aur **dikhna kaisa hai** wo bulane wala tay karta hai. Ise **inversion of control** kehte hain — \"kya parosna hai tum batao, parosne ka kaam main karunga.\" [[children]] khud bhi function ho sakta hai: [[<Mouse>{({ x, y }) => <p>{x},{y}</p>}</Mouse>]].`,
    `**Render props aaj kahan milte hain:** pehle ye **logic share** karne ka sabse bada tareeka tha. Ab logic ke liye **custom hooks** behtar hain (nesting nahi hoti). Par render prop abhi bhi **sahi** hai jab **dikhna caller ka ho**: list/virtual list ke [[renderItem]], react-hook-form ka [[Controller]] ka [[render]], dropdown libraries (Downshift). Dhyan: inline function har render par **naya reference** hai — [[memo]] wale child ke saath dhyan rakho.`,
    `**5) Compound components:** ek **parent + uske kai chhote bhai** jo **chhupi hui (implicit) state** [[Context]] se baantte hain. Jaise HTML me [[<select>]] aur [[<option>]], ya [[<ul>]] aur [[<li>]] ek-doosre ke bina adhure hain. React me: [[<Tabs><Tabs.Tab id=\"a\">...</Tabs.Tab><Tabs.Panel id=\"a\">...</Tabs.Panel></Tabs>]]. **Fayda:** bulane wala **order, layout aur beech ke extra elements** khud tay karta hai; API saaf; boht saare props nahi.`,
    `**Compound andar se kaise chalta hai:** [[Tabs]] ek [[Context]] banata hai jisme [[{ active, setActive }]] hai. [[Tab]] aur [[Panel]] us context ko [[useContext]] se padhte hain. Aakhir me [[Tabs.Tab = Tab; Tabs.Panel = Panel;]] likhke bachche parent ke naam se jod dete hain. **[[React.Children.map]] + [[cloneElement]] se prop sarkana** purana aur **nazuk** tareeka hai — wrapper div aate hi toot jaata hai. **Context lo.**`,
    `**[[children]] ka ek chhupa fayda:** agar Provider/wrapper ke paas **state** hai aur uske [[children]] **parent ne banaye** hain, to wrapper ki state badalne par [[children]] ka element **wahi purana object** hai — React unhe **dobara render nahi karta.** Isliye \"state wale wrapper me [[children]] lo\" ek **muft optimization** hai (When NOT to memoize topic ka yaad karo).`,
    `**Kab kaun sa:** sirf andar ki cheez badalni ho → **[[children]]**. Kai alag jagah → **slots**. Har item ka roop bulane wale ko tay karna ho → **render prop**. Kai chhote hisse jo **ek state baantte** hon (Tabs, Accordion, Menu, Select) → **compound**. Sirf **logic** share karna ho, UI nahi → **custom hook**. **Accessibility:** compound se banaya Tabs/Menu **apne aap accessible nahi** hota — role ([[tablist]], [[tab]], [[tabpanel]]), [[aria-selected]], keyboard arrows tumhe likhne padenge; ya Radix UI / React Aria jaisi libraries lo jinme ye pehle se hota hai (version aur API verify karo).`],
  code:{demo:false, src:`import { createContext, useContext, useState } from "react";

// ---------- 1) children + slots ----------
function Card({ title, footer, children }) {
  return (
    <article>
      <h3>{title}</h3>
      <div>{children}</div>                       {/* andar ki cheez bahar se */}
      {footer && <footer>{footer}</footer>}       {/* slot: JSX bhi prop hai */}
    </article>
  );
}

// ---------- 2) render prop ----------
function List({ items, renderItem }) {
  return (
    <ul>
      {items.map((item) => <li key={item.id}>{renderItem(item)}</li>)}
    </ul>
  );
}

// ---------- 3) compound components ----------
const TabsContext = createContext(null);

function Tabs({ defaultId, children }) {
  const [active, setActive] = useState(defaultId);
  return <TabsContext.Provider value={{ active, setActive }}>{children}</TabsContext.Provider>;
}
function Tab({ id, children }) {
  const { active, setActive } = useContext(TabsContext);
  return (
    <button type="button" role="tab" aria-selected={active === id} onClick={() => setActive(id)}>
      {children}
    </button>
  );
}
function Panel({ id, children }) {
  const { active } = useContext(TabsContext);
  return active === id ? <div role="tabpanel">{children}</div> : null;
}
Tabs.Tab = Tab;
Tabs.Panel = Panel;

// ---------- Use ----------
const chai = [{ id: 1, name: "Adrak chai", price: 15 }, { id: 2, name: "Masala chai", price: 20 }];

function App() {
  return (
    <Card title="Chai ki tapri" footer={<small>Subah 6 se raat 10</small>}>
      <Tabs defaultId="menu">
        <div role="tablist">
          <Tabs.Tab id="menu">Menu</Tabs.Tab>
          <Tabs.Tab id="about">Baare me</Tabs.Tab>
        </div>
        <Tabs.Panel id="menu">
          <List items={chai} renderItem={(c) => <b>{c.name} - Rs {c.price}</b>} />
        </Tabs.Panel>
        <Tabs.Panel id="about">Rozana taaza doodh se.</Tabs.Panel>
      </Tabs>
    </Card>
  );
}`, note:`[[Card]] andar ka saaman nahi jaanta ([[children]] + slot). [[List]] loop sambhalta hai, dikhna **bulane wala** tay karta hai. [[Tabs]] ke bachche [[Context]] se state baantte hain — bulane wala unka **order aur layout** khud rakhta hai.`},
  mistakes:[
    `Compound components me **[[React.Children.map]] + [[cloneElement]]** se bachchon ko prop dena. Jaise hi koi [[<div>]] ya [[<>...</>]] ya condition bachchon ke beech aati hai, ye **toot jaata hai** (direct bachche nahi rahe). **[[Context]]** se state baanto — kitna bhi gehra nest ho, chalega.`,
    `**Boolean props ka jungle** ([[isPrimary isLarge isOutlined isRounded]]) ya data ko **5 level props se sarkana** jabki bana-bana JSX ek [[children]]/slot me bheja ja sakta tha. Pehle [[children]] aur slots socho; phir [[variant]]-jaisa ek text prop; compound tab lo jab kai hisse ek state baantein.`],
  quiz:[
    {q:`[[children]], render prop aur compound components — teeno ek-ek line me batao. Kab kaun sa?`, a:`**[[children]]:** tag ke beech ki cheez andar milti hai (sirf andar ka saaman badalna ho). **Render prop:** function-prop jo JSX return kare, taaki **dikhna bulane wala** tay kare (har item ka roop). **Compound:** parent + chhote bhai jo [[Context]] se ek state baantte hain (Tabs, Accordion, Select). Logic-only ho to **custom hook**.`},
    {q:`Compound components me [[cloneElement]] ki jagah [[Context]] kyun behtar hai?`, a:`[[cloneElement]] sirf **seedhe bachchon** par kaam karta hai; beech me wrapper [[div]]/Fragment/condition aate hi toot jaata hai. [[Context]] **kitni bhi gehraai** par state pahuncha deta hai aur bulane wale ko layout ki azaadi deta hai.`}],
  recap:`Composition = chhote tukde jodo, inheritance nahi. [[children]] (andar ka saaman), slots (naam wale JSX props), render prop (dikhna bulane wale ka), compound (parent + bachche, Context se ek state). Logic-only ho to custom hook.`,
  can:[`Ek [[Card]]/[[Layout]] [[children]] aur slots ke saath banakar reuse kar sakte ho.`, `Compound [[Tabs]] aur render-prop [[List]] banakar teeno pattern me fark samjha sakte ho.`]},

{ i:1, slug:'higher-order-components', icon:'package', title:'Higher-Order Components (HOC) — wrapper function pattern',
  hook:`Tumhari society ke **gate par ek chowkidar** hai. Flat (component) apne aap me alag hai, par **andar jaane se pehle chowkidar pehchaan-patra dekhta hai.** Ab maan lo ek aisi **machine** ho jisme tum **koi bhi dukaan ya flat daalo** aur bahar aaye **\"chowkidar wali dukaan\"** — dukaan wahi, bas ek **jaanch ki parat upar se.** **HOC bilkul aisi machine hai:** ek **function** jo ek component **leta hai** aur ek **naya, thoda behtar component** wapas deta hai. Jaise [[withAuth(Profile)]] — Profile wahi, par ab login dekhne wali parat ke saath. Ye pattern purane React codebases aur kai libraries me **bahut** milta hai, isliye isko **padhna aana** zaroori hai. Likhna kab hai, ye bhi dekhenge.`,
  points:[
    `**HOC kya hai:** ek **function** jo **component leta hai aur naya component return karta hai** — [[const Enhanced = withSomething(BaseComponent)]]. Ye React ki koi **khaas API nahi**, ek **pattern** hai jo component ko value ki tarah use karne se aata hai (composition ka ek roop). Naam ki parampara: **[[with]]** se shuru — [[withAuth]], [[withLogger]], [[withLoading]].`,
    `**Sabse chhota HOC:** [[function withAuth(Component) { function WithAuth(props) { const user = useAuth(); if (!user) return <Login />; return <Component {...props} user={user} />; } return WithAuth; }]]. Teen cheezein dhyan se: (1) **bahar ka function** component leta hai, (2) **andar naya component** jo wapas jaata hai, (3) andar **original component ko render** karte hain, uske saath **sab props aage**.`,
    `**Props hamesha aage bhejo:** [[<Component {...props} />]] — warna original component ke props **kho jaate** hain. Apni taraf se extra props ([[user]]) **saaf naam** se jodo, aur original ke props ko **dabao mat** (same naam se overwrite mat karo). Aur **original component ko mutate mat karo** ([[Component.prototype.x = ...]]) — **lapeto, badlo nahi.**`,
    `**HOC kahan kaam aate hain:** wo kaam jo **kai components par ek jaisa** lage aur **rendering ko ghere** — (a) **auth guard** (login nahi to doosra kuch dikhao), (b) **logging / analytics** (page dikha to event bhejo), (c) **feature flag** (band ho to render hi na karo), (d) **error boundary wrapper** ([[withErrorBoundary]]), (e) **loading/empty state** ka wrapper. Purane libraries me: react-redux ka [[connect]], React Router v5 ka [[withRouter]]. Yaad: [[memo]] bhi ek tarah ka HOC hai (component leta hai, component deta hai).`,
    `**Pehla niyam — HOC render ke andar mat banao:** [[function App() { const Enhanced = withAuth(Profile); return <Enhanced />; }]] — har render par **naya component type** ban-ta hai, React use **alag component** samajhta hai, **poora subtree hata kar naya** bana deta hai aur **state kho jaati hai.** Hamesha **module ke upar (bahar)** banao: [[const ProtectedProfile = withAuth(Profile);]]. (Kyun: Reconciliation topic me type ki pehchaan aayegi.)`,
    `**[[displayName]] do:** DevTools me bina naam ke sab [[WithAuth]]/[[Anonymous]] dikhega. [[WithAuth.displayName = \"withAuth(\" + (Component.displayName || Component.name || \"Component\") + \")\";]] — ab tree me [[withAuth(Profile)]] saaf dikhega, debug aasaan.`,
    `**Do chhoti kamiyan:** (1) **Static methods** original se wrapper par **apne aap nahi aate** ([[Profile.fetchData]] gayab) — [[hoist-non-react-statics]] library ye karti hai. (2) **[[ref]]:** React 18 tak [[ref]] ek normal prop nahi tha, HOC me [[{...props}]] se aage nahi jaata tha ([[forwardRef]] lagana padta tha). **React 19 me function component [[ref]] ko prop ki tarah leta hai** — apne version me verify karo.`,
    `**Kai HOC jodna:** [[withAuth(withLogger(Page))]] — **bahar wala pehle chalta hai.** Do-teen se zyada ho to DevTools me **\"wrapper hell\"** ([[WithAuth > WithLogger > WithTheme > Page]]) dikhta hai aur padhna mushkil. Ek chhota [[compose]] helper kaam aata hai, par zyada mat jodo.`,
    `**HOC vs Hook vs Wrapper component:** aaj ka asli niyam — **logic share** karna ho to **custom hook** ([[const user = useAuth()]]). **Rendering ko ghera/badalna ho** (login nahi to kuch aur dikhao) to ek **wrapper component** [[<RequireAuth><Profile /></RequireAuth>]] zyada **saaf** hai — React Router ka protected route aage isi tarah banega. HOC tab, jab **bahut saare components** ko ek hi jaisa lapetna ho, ya jab tum **purana code/library padh rahe ho.** Is topic ka maqsad: HOC **pehchanna** aur **sahi kab** ye jaanna.`],
  code:{demo:false, src:`import { createContext, useContext } from "react";

const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

// HOC: component lo, jaanch wala component do
function withAuth(Component) {
  function WithAuth(props) {
    const user = useAuth();
    if (!user) return <p>Pehle login karo.</p>;
    return <Component {...props} user={user} />;     // props aage + extra user
  }
  WithAuth.displayName =
    "withAuth(" + (Component.displayName || Component.name || "Component") + ")";
  return WithAuth;
}

function Profile({ user, theme }) {
  return <h2>Namaste, {user.name} ({theme})</h2>;
}

// MODULE ke upar banao — render ke andar nahi
const ProtectedProfile = withAuth(Profile);

function App() {
  return (
    <AuthContext.Provider value={{ name: "Riya" }}>
      <ProtectedProfile theme="dark" />
    </AuthContext.Provider>
  );
}

// Wahi kaam wrapper component se (aksar zyada saaf):
// function RequireAuth({ children }) { return useAuth() ? children : <p>Pehle login karo.</p>; }
// <RequireAuth><Profile theme="dark" /></RequireAuth>`, note:`[[ProtectedProfile]] ko [[theme]] diya — wo [[...props]] se [[Profile]] tak pahuncha. [[user]] HOC ne jodiya. **HOC bahar (module level)** banaya hai, render ke andar nahi.`},
  mistakes:[
    `HOC ko **component ke render ke andar** banana ([[const E = withAuth(Profile)]] function body me). Har render par naya component type → React poora subtree **hata kar dobara banata** hai, **state kho jaati hai**, input ka focus ud jaata hai. HOC ko hamesha **file ke upar** ek baar banao.`,
    `Wrapper me **[[{...props}]] bhoolna** ya original component ko **mutate karna.** Props na bheje to original component ko uske props nahi milte (chup-chaap [[undefined]]). Hamesha [[<Component {...props} />]] likho, naya prop **alag naam** se jodo, original ko chhedo mat.`],
  quiz:[
    {q:`HOC kya hota hai? Ek chhota udaharan batao.`, a:`Ek **function jo component leta hai aur naya component return karta hai.** Jaise [[withAuth(Profile)]]: andar ka naya component login dekhta hai, theek ho to [[<Profile {...props} user={user} />]] dikhata hai. [[with]] naam ki parampara hai.`},
    {q:`HOC ko render ke andar kyun nahi banate? Aaj logic share karne ke liye kya behtar hai?`, a:`Har render par **naya type** banta hai, to React subtree **hata kar naya** bana deta hai aur state kho jaati hai. Logic share karne ke liye **custom hook** behtar; rendering ghera/badalna ho to **wrapper component**; HOC tab jab bahut components ko ek jaisa lapetna ho ya purana code padhna ho.`}],
  recap:`HOC = component leta hai, naya component deta hai ([[withX(Base)]]). Props aage bhejo, original mutate mat karo, module level par banao, [[displayName]] do. Aaj logic ke liye hook, rendering ghere ke liye wrapper component; HOC ko purane code me pehchano.`,
  can:[`[[withAuth]]/[[withLogger]] jaisa chhota HOC likh sakte ho aur [[displayName]] de sakte ho.`, `Kab HOC, kab hook aur kab wrapper component — ye faisla samjha sakte ho.`]},

{ i:2, slug:'context-api', icon:'globe', title:'Context API — createContext, Provider, useContext — when to use',
  hook:`Society ki **terrace par ek common dish antenna** laga hai. Har flat ko **apna antenna** nahi lagana padta — antenna ek jagah, aur **cable se har flat ke TV tak channel list** pahunchti hai. **Provider wahi antenna hai, useContext har flat ka TV.** Par ek sawal: **kya har cheez antenna se bhejni chahiye?** Channel list kabhi-kabhi badalti hai — theek hai. Par agar **har second badalne wali live stream** bhi usi cable se jaaye to saare TV **har second jhapakne** lagenge. Isi liye Context me **kya daalna hai aur kya nahi** — ye seekhna utna hi zaroori hai jitna Context ka syntax. Pichhle chapter me tumne [[useContext]] hook padha; aaj **poora pattern**: Provider kahan rakhein, value kaise sthir rakhein, contexts kaise baantein, aur **kab library lo.**`,
  points:[
    `**Samasya (prop drilling):** data upar hai aur sabse neeche wale ko chahiye; beech ke components props **sirf aage sarkaate** hain. **Context** ek jagah se data deta hai aur neeche **koi bhi** use seedha le leta hai. (Pehle [[children]]/slots se bacha sakte ho — Composition topic.)`,
    `**Teen cheezein:** [[createContext(defaultValue)]] — context banata hai. **Provider** ([[<Ctx.Provider value={...}>]]) — value deta hai. [[useContext(Ctx)]] — value leta hai. **Default value** sirf tab milti hai jab upar **Provider hi na ho.** React 19 me seedha [[<Ctx value={...}>]] bhi chalta hai aur [[use(Ctx)]] bhi (verify karo).`,
    `**Provider component pattern:** ek alag component banao jo **state rakhe aur Provider laga de** — [[function AuthProvider({ children }) { const [user, setUser] = useState(null); ... return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>; }]]. Isse state ka poora logic **ek file** me rehta hai aur [[main.jsx]] me bas [[<AuthProvider><App /></AuthProvider>]].`,
    `**Provider kahan rakhein:** jahan tak data **chahiye** bas utna ho (blast radius chhota). Theme/auth **poore app** ko chahiye → [[main.jsx]] me sabse upar. Kisi ek section ka data (jaise ek page ka filter) → **usi page ke upar.** Do Provider = do **alag** values — isliye ek hi context ko **alag hisson me alag value** de sakte ho (jaise ek card dark, baaki light).`,
    `**Custom hook lagao (guard ke saath):** [[export function useAuth() { const ctx = useContext(AuthContext); if (ctx === null) throw new Error(\"useAuth ko AuthProvider ke andar chalao\"); return ctx; }]]. Fayda: (1) [[AuthContext]] ko bahar nahi dikhana padta, (2) Provider bhoolne par **saaf error**, (3) baad me context ki jagah library laga do to **sirf hook badlega.**`,
    `**Value sthir rakho:** [[value={{ user, login }}]] har Provider-render par **naya object** → **saare consumers re-render.** Ilaaj: [[useMemo]] se object, [[useCallback]] se functions. Reducer ka [[dispatch]] pehle se sthir hota hai.`,
    `**Context baanto:** ek bada [[AppContext]] (user + theme + cart + modal) mat banao — **koi bhi ek badla to sabhi consumers** render. **Baantne ke do raaste:** (1) **vishay se** — [[AuthContext]], [[ThemeContext]], [[CartContext]]. (2) **badalne ki gati se** — kam badalne wala aur zyada badalne wala alag. **State aur dispatch alag** context me: sirf dispatch karne wale components state badalne par render nahi honge.`,
    `**Context + [[useReducer]] = chhota store:** [[const [state, dispatch] = useReducer(reducer, init)]], state aur dispatch ko do contexts me do. Chhote-darmiyaane app me ye kaafi hai — Redux ki zaroorat nahi.`,
    `**Kab Context sahi hai:** **kam badalne wala + bahut jagah chahiye** — theme, bhasha, **logged-in user**, feature flags, toast dikhane ka function, kisi compound component ki state. **Kab nahi:** (a) **tezi se badalne wala** — har akshar ka input, mouse/scroll position, animation. (b) **Server se aaya data / cache** (list, details) — iske liye **TanStack Query** (aage). (c) **Bada, jatil global state** jisme kai components alag-alag hisse sunte hon — **Zustand/Redux** (aage).`,
    `**Context ke baare me galat-fehmiyaan:** Context **\"global\"** nahi — wo **tree ke andar** ka hai; Provider ke bahar wale component ko nahi milta. Portal ke andar wale components ko **context milta hai** (React tree me hain). Alag React root (alag [[createRoot]]) me **nahi** milta. Aur Context **state nahi hai** — state [[useState]]/[[useReducer]] me hai, Context sirf use **pahunchata** hai.`],
  code:{demo:false, src:`import { createContext, useContext, useReducer } from "react";

// state aur dispatch ALAG contexts: dispatch-wale state badalne par render nahi honge
const CartStateContext = createContext(null);
const CartDispatchContext = createContext(null);

function cartReducer(items, action) {
  switch (action.type) {
    case "add":
      return [...items, action.item];            // naya array
    case "clear":
      return [];
    default:
      throw new Error("Anjaan action: " + action.type);
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  return (
    <CartStateContext.Provider value={items}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}

export function useCart() {
  const items = useContext(CartStateContext);
  if (items === null) throw new Error("useCart ko CartProvider ke andar chalao");
  return items;
}
export function useCartDispatch() {
  const dispatch = useContext(CartDispatchContext);
  if (dispatch === null) throw new Error("useCartDispatch ko CartProvider ke andar chalao");
  return dispatch;
}

// ---------- Use ----------
function AddButton({ item }) {
  const dispatch = useCartDispatch();            // cart badalne par ye context ki wajah se render nahi hota
  return <button type="button" onClick={() => dispatch({ type: "add", item })}>Jodo</button>;
}
function CartCount() {
  const items = useCart();                       // ye cart sunta hai
  return <span>Cart: {items.length}</span>;
}

// main.jsx:  <CartProvider><App /></CartProvider>`, note:`[[dispatch]] hamesha sthir hai, aur [[items]] tabhi naya hota hai jab reducer naya array de — isliye [[useMemo]] ki zaroorat nahi. [[AddButton]] sirf dispatch sunta hai, [[CartCount]] sirf state.`},
  mistakes:[
    `**Ek hi bada [[AppContext]]** me user, theme, cart, modal sab daal dena. Koi ek bhi cheez badli to **sabhi consumers** dobara render. Vishay aur badalne ki gati ke hisaab se **alag contexts** banao; state aur dispatch bhi alag.`,
    `Context ko **tez badalne wale data** (input text, mouse position) ya **server data ke cache** ke liye use karna. Har badlav par saare consumers render hote hain aur loading/refresh/cache ka kaam tumhe khud likhna padta hai. Tez data **paas ki state** me, server data **TanStack Query** me, bada global state **Zustand/Redux** me.`],
  quiz:[
    {q:`Provider component pattern aur custom hook ([[useAuth]]) kyun banate hain?`, a:`**Provider component** state ka logic ek file me rakhta hai. **Custom hook** [[useContext]] ko chhupata hai, Provider bhoolne par **saaf error** deta hai, aur baad me context ki jagah library lagani ho to **sirf hook badalna** padta hai.`},
    {q:`Context me kya daalna chahiye aur kya nahi?`, a:`**Daalo:** kam badalne wala, bahut jagah chahiye — theme, bhasha, logged-in user, flags. **Mat daalo:** tez badalne wala (input, mouse), server data cache (TanStack Query), bada jatil global state (Zustand/Redux). Kaaran: [[value]] badalne par **saare consumers** render hote hain aur Context me selector nahi hota.`}],
  recap:`Context = [[createContext]] + Provider + [[useContext]]. Provider component me state, custom hook me guard, value sthir ([[useMemo]]), contexts vishay/gati se alag, state aur dispatch alag. Kam badalne wale data ke liye; tez ya server data ke liye nahi.`,
  can:[`[[AuthProvider]] + [[useAuth]] aur [[CartProvider]] (state/dispatch alag) bana sakte ho.`, `Context, props, state library aur TanStack Query me se kaun kab — samjha sakte ho.`]},

{ i:3, slug:'react-memo', icon:'zap', title:'React.memo — shallow prop comparison, custom comparator',
  hook:`Kirana dukaandaar ka **udhaar ka bahi-khata** dekho. Roz subah wo **poori bahi dobara nahi likhta.** Jis grahak ka hisaab **badla**, sirf **wahi page** naya likhta hai; baaki pannon ko **jaisa tha waisa** chhod deta hai — kyunki likhna **mehnat** hai aur kuch badla hi nahi. **React.memo yahi karta hai.** Normal React me **parent render hua to uske saare bachche** dobara render ho jaate hain, chahe unke props **bilkul wahi** hon. [[memo]] bachche se kehta hai: \"props pichhli baar jaise the, **wahi** hain? To dobara mat likho, **purana natija** hi rakho.\" Par ye **tabhi** kaam karta hai jab tum \"wahi\" ka matlab sahi samjho — aur yahin zyadatar log atakte hain. Aao dhyan se dekhein.`,
  points:[
    `**Pehle samasya:** React me **parent render hone par uske saare bachche render hote hain** — chahe unke props nahi badle. Ye **galti nahi, normal** hai aur **zyadatar jagah tez** hota hai. Dikkat tab hai jab bachcha **bhaari** ho (hazaaron rows, chart) aur baar-baar bekaar render ho. Tab [[memo]] kaam aata hai.`,
    `**[[memo]] kya hai:** [[const Row = memo(function Row({ item }) { ... });]]. [[memo]] ek component **lapetta** hai. Har baar parent render par React **naye props ko pichhli baar ke props se milata hai.** **Barabar** → bachche ko **skip** (purana output). **Alag** → render. Naam do ([[function Row]]), taaki DevTools me [[Row]] dikhe, [[Anonymous]] nahi.`,
    `**\"Barabar\" ka matlab — shallow compare:** har **prop** par [[Object.is(purana, naya)]]. **Text/number/boolean** → **value** milti hai. **Object, array, function** → **reference (pata)** milta hai, andar ki cheez nahi. [[{ a: 1 }]] aur [[{ a: 1 }]] (do alag bane) **alag** hain! Yahi sabse badi gaanth hai.`,
    `**[[memo]] ko bekaar karne wali cheezein:** parent ke har render par **naya ban-ne wala** prop — [[style={{ color: \"red\" }}]], [[onClick={() => ...}]], [[items={data.filter(...)}]], [[options={[1, 2]}]]. Har baar naya reference → [[memo]] ko lagta hai prop badla → **skip nahi.** **Ilaaj:** [[useCallback]] (function), [[useMemo]] (object/array), ya **component ke bahar** constant (agar kabhi badalta hi nahi).`,
    `**[[children]] bhi naya hai:** [[<Row><b>x</b></Row>]] me [[<b>x</b>]] parent ke har render par **naya element object** hai → [[memo]] wale [[Row]] ko **skip nahi** milega. [[memo]] aur JSX-[[children]] ka jod aksar bekaar hota hai.`,
    `**[[memo]] kya nahi rokta:** (1) component ki **apni state** badli to render hoga. (2) jo **Context** wo padhta hai wo badla to render hoga. (3) props sach me badle to render hoga. Yaani [[memo]] sirf **\"parent ke kaaran faltu render\"** rokta hai.`,
    `**Custom comparator:** [[memo(Comp, (prev, next) => prev.id === next.id && prev.version === next.version)]]. **Dhyan:** ye function **[[true]] return kare to SKIP** (props barabar) — purane class ke [[shouldComponentUpdate]] ka **ulta.** **Khatre:** (a) jo prop screen par dikhta hai use ginna bhool gaye → **purana UI** dikhega. (b) function prop ko ignore kiya → **stale closure**. (c) deep-equal laga diya → compare khud **mehnga**. Zyadatar maamlo me default (shallow) hi sahi hai.`,
    `**Teen ka jod (chain):** **[[memo]]** (bachcha) + **[[useCallback]]** (function props) + **[[useMemo]]** (object/array props). **Ek bhi kam to chain toot-ti hai** aur [[memo]] ka koi fayda nahi. Isliye pehle **Profiler me dekho** ki bachcha sach me faltu render ho raha hai aur bhaari hai.`,
    `**Kab lo / kab nahi:** **Lo** — bhaari bachcha, **bahut baar** parent ke kaaran render, aur props **kam badalte** hon (list ki row, chart, bada form section). **Mat lo** — saste components, props **har render par badalte** hon, chhota app. [[memo]] ka compare bhi **kuch kharcha** hai. **Pehle** state ko neeche le jao aur [[children]] trick lagao (When NOT to memoize topic).`,
    `**Dekhne ke tool:** React DevTools → Settings → **\"Highlight updates when components render\"** (render par border chamakta hai) aur Profiler me **\"Why did this render?\"** (\"Props changed: onDelete\"). **React Compiler** (verify karo apne project me) chalu ho to bahut sa [[memo]] **apne aap** lag jaata hai — par pure, saaf code ki shart ke saath.`],
  code:{demo:false, src:`import { memo, useCallback, useState } from "react";

// memo + naam wala function: DevTools me "Row" dikhega
const Row = memo(function Row({ item, onDelete }) {
  console.log("Row render:", item.name);          // kab chalta hai dekho
  return (
    <li>
      {item.name}
      <button type="button" onClick={() => onDelete(item.id)}>Hatao</button>
    </li>
  );
});

function Menu() {
  const [items, setItems] = useState([
    { id: 1, name: "Chai" },
    { id: 2, name: "Samosa" },
  ]);
  const [query, setQuery] = useState("");

  // function ka reference sthir: functional update => deps khaali
  const handleDelete = useCallback((id) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Khojo" />
      <ul>
        {items.map((i) => (
          <Row key={i.id} item={i} onDelete={handleDelete} />
        ))}
      </ul>
    </>
  );
}
// Likhne par Menu render hota hai, par Row nahi:
// item wahi object, handleDelete wahi function => memo skip karta hai`, note:`Agar [[handleDelete]] ko [[useCallback]] ke bina seedha arrow function likhte, to har akshar par naya function banta aur [[Row]] **har baar** render hota — [[memo]] bekaar. Console me [[Row render]] dekhkar farak jaancho.`},
  mistakes:[
    `[[memo]] lagana par **inline [[onClick={() => ...}]], [[style={{...}}]] ya [[items={arr.filter(...)}]]** dena. Har render naya reference → shallow compare hamesha \"alag\" → [[memo]] ka koi fayda nahi. [[useCallback]]/[[useMemo]] se sthir karo ya constant bahar rakho.`,
    `[[memo]] ko **state ya context badalne se bhi rokne wala** samajhna, ya custom comparator me **kisi dikhne wale prop ko ginna bhool jaana** (purana UI) / **function prop ignore karna** (stale closure). [[memo]] sirf parent ke kaaran render rokta hai; comparator likhna ho to har istemaal hone wala prop ginao.`],
  quiz:[
    {q:`[[React.memo]] kaise decide karta hai ki skip karna hai? [[{ a: 1 }]] se [[{ a: 1 }]] ka kya hota hai?`, a:`Har prop par **[[Object.is]] (shallow compare)**. Text/number value se, object/array/function **reference** se milte hain. Do alag bane [[{ a: 1 }]] **alag** hain, isliye parent har render par naya object de to [[memo]] skip nahi karta.`},
    {q:`[[memo]] ke saath [[useCallback]] aur [[useMemo]] kyun lagate hain? Comparator me [[true]] return karne ka matlab?`, a:`Function aur object/array props har render par naye ban-te hain, to [[memo]] bekaar. [[useCallback]]/[[useMemo]] unka reference **sthir** karte hain — teeno ka jod chahiye. Comparator me **[[true]] = props barabar = SKIP** (class ke [[shouldComponentUpdate]] ka ulta).`}],
  recap:`[[memo]] = parent ke kaaran faltu render rokta hai, props ko shallow compare karke (value ya reference). Inline object/function/children use bekaar kar dete hain; [[useCallback]]/[[useMemo]] ke saath chain banao; state/context ke render nahi rokta. Pehle Profiler, phir [[memo]].`,
  can:[`Bhaari [[Row]] ko [[memo]] + [[useCallback]] se faltu render se bacha sakte ho aur console se saabit kar sakte ho.`, `Shallow compare, comparator ka [[true]] matlab aur [[memo]] kab bekaar hai — samjha sakte ho.`]},
];

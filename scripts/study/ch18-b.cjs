// Stage 1.5 · Chapter c1-5-4 (React Router & State Management) · topics 3-5
module.exports = [
{ i:3, slug:'nested-routes-outlet', icon:'layout', title:'Nested routes — layout routes with Outlet — shared header/sidebar',
  hook:`Apne **school ki building** socho. **Gate, notice board (header), canteen aur bathroom (footer/sidebar)** hamesha wahin rehte hain. Sirf **classroom ke andar** ka kaam badalta hai — kabhi Maths, kabhi Science. Kya school har period me **poori building dobara banata** hai? Nahi. **Nested routes yahi karte hain:** ek **layout (building ka dhaancha)** jo hamesha dikhta hai, aur uske andar ek **khaali jagah ([[Outlet]])** jahan **URL ke hisaab se alag page** aata hai. Bina iske tum har page me [[Header]] aur [[Sidebar]] **dohrate** ho, aur page badalte hi sidebar ki state (khula/band, scroll) **mit jaati** hai. Aao dekhein kaise.`,
  points:[
    `**Samasya:** har page ke andar [[<Header />]], [[<Sidebar />]], [[<Footer />]] likhna — **dohrava**, aur page badalte hi wo sab **dobara ban-te hain** (sidebar ka scroll/state gayab). Hum chahte hain: dhaancha **ek baar**, andar ka hissa **URL se badle.**`,
    `**Nested route:** ek [[Route]] ke **andar** doosre [[Route]]. [[<Route path=\"/dashboard\" element={<DashboardLayout />}><Route index element={<Overview />} /><Route path=\"settings\" element={<Settings />} /></Route>]]. Bachche ka [[path]] **bina [[/]] ke** likhte hain — wo parent ke path se **judta** hai: [[/dashboard/settings]]. (Bachche me [[/settings]] likha to wo **poora absolute** raasta ban jaata hai aur nesting tootti hai.)`,
    `**[[Outlet]] — khaali jagah:** parent ke [[element]] (layout) me [[<Outlet />]] likho — **wahin** match hua bachcha dikhta hai. [[function DashboardLayout() { return (<><Sidebar /><main><Outlet /></main></>); }]]. **[[Outlet]] bhool gaye to bachche kabhi nahi dikhenge** (khaali jagah). [[Outlet]] ko [[children]] ka router wala bhai samjho.`,
    `**[[index]] route:** [[<Route index element={<Overview />} />]] — jab URL bas parent tak ho ([[/dashboard]]) to **default bachcha.** Bina [[index]] ke [[/dashboard]] par layout dikhta par andar khaali.`,
    `**Layout route (bina path ka):** [[<Route element={<MainLayout />}> ... </Route>]] — **[[path]] nahi**. Ye URL me kuch nahi jodta, sirf **apne bachchon par layout (ya guard) lagata** hai. Isse **do alag layouts** milte hain: [[PublicLayout]] (home, about, login — simple header) aur [[AppLayout]] (dashboard — sidebar). Protected routes bhi isi tarah banenge (agla topic).`,
    `**Layout zinda rehta hai:** bachche ke URL badalne par **parent layout dobara mount nahi hota** — wahi instance. Isliye sidebar ki khula/band state, scroll, layout me chalta timer **bach jaate hain.** Aur layout ka data **ek hi baar** laana kaafi hai. (Ye Reconciliation ka seedha asar hai: wahi jagah, wahi type = wahi instance.)`,
    `**Relative [[NavLink]]:** layout ke andar [[<NavLink to=\"settings\">]] ya [[to=\".\"]] — **current route ke hisaab se**. [[to=\".\"]] ke saath [[end]] lagao taaki bachche ke URL par bhi \"Overview\" active na rahe. Poore raaste ([[/dashboard/settings]]) likhna bhi theek hai.`,
    `**Outlet se data (chhota):** [[<Outlet context={{ user }} />]] aur bachche me [[const { user } = useOutletContext();]]. Sirf **layout se seedhe bachche ko** data dena ho to theek; zyada jagah chahiye to **Context** ya store.`,
    `**Params aur nesting:** [[<Route path=\"users/:userId\" element={<UserLayout />}><Route path=\"posts\" element={<UserPosts />} /></Route>]] — URL [[/users/7/posts]] par **dono (parent aur bachche) me** [[useParams().userId]] milta hai. Tabs wale pages ([[Profile / Posts / Settings]]) ke liye ye bahut kaam ka hai.`,
    `**Nested 404:** [[<Route path=\"*\" element={<DashboardNotFound />} />]] layout ke **andar** — ab galat URL par bhi **sidebar dikhta rehta** hai. Bahar ka [[*]] poore app ke 404 ke liye.`,
    `**Config tareeke:** JSX ki jagah routes **array** me bhi likh sakte ho — [[useRoutes([...])]] ya [[createBrowserRouter([{ path, element, children: [...] }])]]. Sab ek hi baat hai. Data router me layout par [[errorElement]] ([[loader]] ki galti ka page) bhi lagta hai (verify).`,
    `**Accessibility:** layout me **ek hi [[<main id=\"main\">]]** rakho jisme [[<Outlet />]] ho, aur ek **skip link** ([[href=\"#main\"]]). [[<nav aria-label=\"...\">]] ke naam alag-alag rakho (mukhya/sidebar). Page badalne par [[h1]] par focus (pichhle topic ka effect layout me ek baar likho).`],
  code:{demo:false, src:`import { NavLink, Outlet, Route, Routes } from "react-router";

// ---------- Layouts ----------
function PublicLayout() {
  return (
    <>
      <a href="#main" className="skip">Seedha content par jao</a>
      <header><NavLink to="/" end>Home</NavLink> <NavLink to="/login">Login</NavLink></header>
      <main id="main"><Outlet /></main>
      <footer>Coodley Chai</footer>
    </>
  );
}

function DashboardLayout() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <nav aria-label="Dashboard">
        <NavLink to="." end>Overview</NavLink><br />
        <NavLink to="orders">Orders</NavLink><br />
        <NavLink to="settings">Settings</NavLink>
      </nav>
      <main id="main"><Outlet /></main>        {/* bachcha yahan aata hai */}
    </div>
  );
}

const Home = () => <h1>Ghar</h1>;
const Login = () => <h1>Login</h1>;
const Overview = () => <h1>Overview</h1>;
const Orders = () => <h1>Orders</h1>;
const Settings = () => <h1>Settings</h1>;

export default function App() {
  return (
    <Routes>
      {/* bina path ka layout route: public pages par PublicLayout */}
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
      </Route>

      {/* /dashboard ke bachche: bina "/" ke relative paths */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="orders" element={<Orders />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<h1>Dashboard me ye page nahi hai</h1>} />
      </Route>

      <Route path="*" element={<h1>404</h1>} />
    </Routes>
  );
}`, note:`[[/dashboard/orders]] se [[/dashboard/settings]] par jaane par [[DashboardLayout]] (sidebar) **dobara nahi banta** — sirf [[Outlet]] ka bachcha badalta hai. DevTools me dekho: sidebar ka DOM wahi rehta hai.`},
  mistakes:[
    `Layout me **[[<Outlet />]] bhool jaana** (bachche kabhi nahi dikhte — khaali jagah), ya bachche ke path me **[[/settings]] (leading slash)** likhna — wo absolute ban kar nesting tod deta hai. Layout me [[Outlet]] rakho, bachche me [[settings]] likho.`,
    `Sochna ki **bachcha badalne par layout ki state reset hogi** (nahi hogi — wahi instance), ya phir **har page me [[<Sidebar />]] dohrana** (nested route ka maqsad hi yahi bachana hai). State reset chahiye to layout par [[key]]; warna dhaancha ek baar layout me.`],
  quiz:[
    {q:`[[Outlet]] kya hai aur [[index]] route kya karta hai?`, a:`[[Outlet]] parent layout ke andar **khaali jagah** hai jahan URL ke hisaab se match hua **bachcha** dikhta hai. [[index]] route jab URL sirf parent tak ho ([[/dashboard]]) tab ka **default bachcha** hai.`},
    {q:`Bina path wala layout route kab kaam aata hai? Bachche badalne par layout ka kya hota hai?`, a:`Jab URL badle bina kuch routes par **ek layout (ya guard)** lagana ho — jaise [[PublicLayout]] aur [[AppLayout]]. Bachche badalne par layout **dobara mount nahi** hota (wahi instance), isliye uski state/scroll bach jaati hai.`}],
  recap:`Nested routes = parent layout + [[<Outlet />]] jahan bachcha aata hai. Bachche ke path relative (bina [[/]]), [[index]] default, bina-path layout route se alag layouts, layout zinda rehta hai (state bachti), relative [[NavLink]], params dono me, nested [[*]] 404, ek [[main]] + skip link.`,
  can:[`Public aur dashboard ke alag layouts [[Outlet]] ke saath bana sakte ho.`, `Samjha sakte ho ki layout dobara kyun nahi banta aur [[index]]/bina-path route kya karte hain.`]},

{ i:4, slug:'protected-routes', icon:'lock', title:'Protected routes — Navigate component, auth check pattern',
  hook:`**Airport ke gate** par security wala **pehchaan-patra** dekhta hai. Tumhare paas hai to **andar jaane do.** Nahi hai to wo tumhe **registration desk** bhejta hai. Registration ke baad tumhe **seedha wahin** bheja jaata hai jahan tum jaana chahte the — wapas gate par nahi. **Protected route yahi gate hai.** Dashboard, profile, orders jaise pages sirf **login kiye hue** user ke liye. Agar koi bina login ke [[/dashboard]] URL type kare, to use [[/login]] par bhejo, aur login ke baad **seedha [[/dashboard]]** par lao. **Par ek sach pehle hi sun lo:** ye gate **sirf anubhav (UX)** ke liye hai, **suraksha ke liye nahi.** Asli suraksha server par hoti hai. Dono baatein dhyan se.`,
  points:[
    `**Samasya:** kuch pages sirf logged-in user ke liye hain. Bina guard ke koi bhi [[/dashboard]] type karke khol sakta hai (khaali ya toota hua page). Hume chahiye: **login nahi to [[/login]]**, aur login ke baad **wapas wahin.**`,
    `**Guard component (sabse aam pattern):** [[function RequireAuth() { const { user } = useAuth(); const location = useLocation(); if (!user) return <Navigate to=\"/login\" state={{ from: location }} replace />; return <Outlet />; }]]. Teen cheezein: (1) **user nahi** to [[<Navigate>]] se login par; (2) [[state={{ from: location }}]] me **kahan jaana tha** yaad rakho; (3) user hai to [[<Outlet />]] — **bachche dikhao.**`,
    `**Layout route ki tarah lagao:** [[<Route element={<RequireAuth />}><Route path=\"/dashboard\" element={<Dashboard />} /><Route path=\"/profile\" element={<Profile />} /></Route>]]. **Ek baar likho, kai pages guard.** (Pichhle topic ka bina-path layout route yahi hai.) Doosra roop: [[<RequireAuth><Dashboard /></RequireAuth>]] — ye [[children]] return karta hai; har page par alag lagana padta hai.`,
    `**[[replace]] zaroor:** [[<Navigate ... replace />]] se redirect **history me nayi entry nahi** banata. Bina [[replace]] ke user back dabaye to [[/dashboard]] par wapas → phir redirect → **atka hua back button.**`,
    `**Login ke baad wapas:** [[Login]] page me [[const from = location.state?.from?.pathname || \"/dashboard\";]] aur login safal hone par [[navigate(from, { replace: true })]] (pichhla topic). Isse user ko wahin milta hai jahan wo gaya tha.`,
    `**Loading ka phanda:** refresh par app ko pehle **session check** karna padta hai (storage/server se) — tab tak [[user]] abhi [[null]] hota hai. Agar tum turant redirect kar do to **logged-in user bhi refresh par login par phenk diya jaayega** (jhalak). **Ilaaj:** auth me [[loading]] state — [[if (loading) return <p role=\"status\">Check ho raha hai...</p>;]] — redirect **sirf tab** jab [[loading]] khatam aur [[user]] sach me nahi.`,
    `**Role-based guard:** [[function RequireRole({ allow }) { const { user } = useAuth(); if (!allow.includes(user.role)) return <Forbidden />; return <Outlet />; }]]. **Dhyan:** user **login hai par ijazat nahi** — use **login par mat bhejo** (loop), **\"403 — aapko ijazat nahi\" page** dikhao. Login-nahi aur ijazat-nahi alag halaat hain.`,
    `**Ulta guard ([[GuestOnly]]):** pehle se login user jab [[/login]] ya [[/signup]] kholta hai to use [[/dashboard]] par bhejo. Isse login page par bhatakna band.`,
    `**Sabse zaroori suraksha-satya:** frontend guard **sirf anubhav** hai. Tumhara poora JavaScript **har user ke browser me** hai — koi bhi usse padh sakta, guard hata sakta, ya seedha API ko request bhej sakta. **Asli data/kaam server par** token/cookie jaanchkar hi hona chahiye; guard na ho tab bhi server **401 (login nahi) / 403 (ijazat nahi)** de. Sensitive cheez kabhi sirf \"chhupe hue route\" ke bharose nahi.`,
    `**Server ka 401 sambhalo:** API 401 de (token expire) to ek jagah (API client / TanStack Query ka error handler) me **logout karo aur [[/login]] par bhejo** ([[state.from]] ke saath). Har component me alag nahi.`,
    `**Auth state kahan:** [[AuthProvider]] (Context) me [[user]], [[loading]], [[login]], [[logout]]. Token ke liye **httpOnly cookie** ko [[localStorage]] se behtar maana jaata hai (XSS se bachav) — iski poori kahani Backend unit me. Notes app me tumne [[user ? <NotesPage /> : <LoginPage />]] likha tha — ab wahi [[RequireAuth]] + Router se **asli URL** ke saath.`,
    `**Test aur accessibility:** guard ko [[MemoryRouter]] me render karke test karo (user na ho to login par jaata?). Redirect ke baad **focus aur title** badlo; login page par saaf sandesh: \"Pehle login karo\" (chup-chaap redirect se user confuse hota hai).`],
  code:{demo:false, src:`import { createContext, useContext } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useNavigate } from "react-router";

// ---- Auth (Context + custom hook) ----
const AuthContext = createContext(null);
const useAuth = () => useContext(AuthContext);

// Dhyan: user, loading — dono chahiye (refresh par session check hota hai)

// ---- Guard 1: login chahiye ----
function RequireAuth() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p role="status">Check ho raha hai...</p>;     // redirect abhi nahi
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <Outlet />;                                                  // bachche dikhao
}

// ---- Guard 2: role chahiye (login hai par ijazat?) ----
function RequireRole({ allow }) {
  const { user } = useAuth();
  if (!allow.includes(user.role)) return <h1>403 — aapko ijazat nahi hai</h1>;
  return <Outlet />;
}

// ---- Guard 3: sirf mehmaan (login wale ko dashboard bhejo) ----
function GuestOnly() {
  const { user } = useAuth();
  return user ? <Navigate to="/dashboard" replace /> : <Outlet />;
}

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from?.pathname || "/dashboard";

  async function onSubmit(e) {
    e.preventDefault();
    await login();                                 // naqli/asli login
    navigate(from, { replace: true });             // jahan jaana tha wahin
  }
  return <form onSubmit={onSubmit}><h1>Login</h1><button type="submit">Login karo</button></form>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<GuestOnly />}>
        <Route path="/login" element={<Login />} />
      </Route>

      <Route element={<RequireAuth />}>            {/* neeche ke sab pages guard me */}
        <Route path="/dashboard" element={<h1>Dashboard</h1>} />
        <Route element={<RequireRole allow={["admin"]} />}>
          <Route path="/admin" element={<h1>Admin panel</h1>} />
        </Route>
      </Route>

      <Route path="*" element={<h1>404</h1>} />
    </Routes>
  );
}
// Yaad: ye guard UX ke liye hai. Asli suraksha SERVER par (401/403).`, note:`[[RequireAuth]] ek **layout route** hai — ek baar likha, kai pages guard. [[loading]] ke bina refresh par logged-in user bhi login par chala jaata. Aur ye sab frontend ka dikhaava hai — server ko bhi jaanchna hai.`},
  mistakes:[
    `**Frontend guard ko asli suraksha samajhna.** JS har user ke browser me hai — guard hataya ja sakta hai ya seedha API call ho sakti hai. Server par **har protected request par token/cookie jaanch** aur 401/403 zaroor; guard sirf anubhav (UX) hai.`,
    `**[[loading]] ka dhyan na rakhna** (refresh par logged-in user login par phenk diya jaata hai) aur redirect me **[[replace]]/[[state.from]] na dena** (back button atakta hai, login ke baad wapas nahi aata). Aur ijazat-nahi (403) ko login-nahi samajhkar login par bhejna (loop).`],
  quiz:[
    {q:`[[RequireAuth]] kaise likhte hain aur [[state={{ from: location }}]] kyun?`, a:`[[useAuth()]] se user dekho; nahi hai to [[<Navigate to=\"/login\" state={{ from: location }} replace />]], hai to [[<Outlet />]]. [[from]] isliye ki login ke baad user ko **wahin** bhej sako jahan jaana tha; [[replace]] se back button na atke.`},
    {q:`Protected route sirf frontend par kyun kaafi nahi? [[loading]] state kyun chahiye?`, a:`JS user ke browser me hai — guard bypass ya seedha API call ho sakti hai, isliye **server par token jaanch + 401/403** zaroori. [[loading]] isliye ki refresh par session check hote waqt [[user]] [[null]] hota hai; turant redirect karne se logged-in user bhi login par chala jaata.`}],
  recap:`Protected route = guard layout route ([[RequireAuth]]: user nahi to [[<Navigate to=\"/login\" state={{ from }} replace />]], hai to [[<Outlet />]]). [[loading]] check, role-guard (403 alag), [[GuestOnly]], login ke baad [[from]] par wapas. Ye sirf UX hai — asli suraksha server par; 401 ek jagah sambhalo.`,
  can:[`[[RequireAuth]], [[RequireRole]] aur [[GuestOnly]] guards bana kar login-ke-baad-wapas flow chala sakte ho.`, `Samjha sakte ho ki frontend guard suraksha kyun nahi, aur [[loading]]/[[replace]] ka kya kaam hai.`]},

{ i:5, slug:'zustand', icon:'zap', title:'Zustand — create, useStore, slices pattern, persist middleware',
  hook:`Society ki **common notice board** socho. Board par kai kaagaz hain — lift ka timing, paani ka schedule, meeting ki soochna. **Har flat ko poora board nahi chahiye** — kisi ko sirf \"lift ka timing\" wala kaagaz dekhna hai. Aur jab **sirf paani ka schedule badle**, to jo flat sirf lift dekhta hai use **pareshan karne ki zaroorat nahi.** Context me aisa nahi tha — value badli to **saare padhne wale** jaag jaate the. **Zustand wahi smart notice board hai:** ek **store** (board) jahan state aur use badalne ke functions rehte hain, aur har component sirf **apne kaagaz (selector)** ko sunta hai — wahi badle tabhi render. Na Provider, na bahut saari boilerplate. Jarman me \"zustand\" matlab \"halat/state.\" Chhota (~1 KB), tez, aur medium apps ke liye bahut pasand kiya jaata hai.`,
  points:[
    `**Kyun Zustand:** **Context** me selector nahi (value badli to sab consumers render) aur Provider lagana padta hai. **Redux** (poora) me boilerplate zyada. **Zustand:** chhota, **Provider nahi**, hook jaisa use, aur **selector** se sirf zaroori re-render. Medium complexity (cart, filters, UI state) ke liye achha beech ka raasta.`,
    `**Install aur store banana:** [[npm i zustand]]. [[import { create } from \"zustand\";]] — [[const useCartStore = create((set, get) => ({ items: [], add: (p) => set((s) => ({ items: [...s.items, p] })), clear: () => set({ items: [] }) }));]]. **State aur uske functions (actions) ek hi object me.** [[create]] ek **hook** deta hai ([[useCartStore]]). Store file ek baar likho, kahin se bhi import karo.`,
    `**Component me use — SELECTOR ke saath:** [[const items = useCartStore((s) => s.items);]] aur [[const add = useCartStore((s) => s.add);]]. Selector batata hai \"mujhe **sirf ye** chahiye.\" Component **tabhi dobara render** hota hai jab chuna hua hissa badle ([[Object.is]]). **[[useCartStore()]] bina selector** poore store ko sunta hai — har badlav par render (zyadatar galat).`,
    `**[[set]] kaise kaam karta hai:** [[set({ count: 1 })]] — **upar-upar ka (shallow) merge** (baaki keys rehti hain). Purani state se: [[set((s) => ({ count: s.count + 1 }))]]. **Poora badalna:** [[set(newState, true)]]. **Andar gehre object** ko badalna ho to **haath se spread** ([[{ user: { ...s.user, name } }]]) — mutate mat karo — ya [[immer]] middleware.`,
    `**[[get]] aur async actions:** action ke andar abhi ki state chahiye to [[get().items]]. Async: [[load: async () => { set({ loading: true }); const r = await fetch(...); set({ data: await r.json(), loading: false }); }]] — chalta hai, par **server ka data** (cache, refetch, error) ke liye **TanStack Query** behtar hai (aage). Zustand me **client state** rakho.`,
    `**Kai values ek saath — [[useShallow]] (v5 ka dhyan):** selector agar **naya object/array** return kare ([[(s) => ({ items: s.items, add: s.add })]]) to har render par naya reference → Zustand v5 me **infinite re-render / \"Maximum update depth\"** ka khatra. **Do hal:** (1) alag-alag selector (sabse saada). (2) [[useShallow]]: [[import { useShallow } from \"zustand/react/shallow\";]] [[useCartStore(useShallow((s) => ({ items: s.items, add: s.add })))]]. (Apne version ke docs verify karo.)`,
    `**Derived value selector me:** [[useCartStore((s) => s.items.reduce((t, i) => t + i.price * i.qty, 0))]] — **number (primitive)** return hota hai, isliye theek. Naya array banana ([[.filter]], [[.map]]) hai to [[useShallow]] ya [[useMemo]] ke saath.`,
    `**React ke bahar bhi:** [[useCartStore.getState()]] (abhi ki state), [[useCartStore.setState({...})]], [[useCartStore.subscribe(fn)]]. API client ya utility file jahan hook nahi chal sakta wahan kaam aata hai (jaise token padhna). Test me state ko har baar [[setState(initial)]] se reset karo.`,
    `**Middleware — [[persist]]:** [[create(persist((set) => ({...}), { name: \"cart\" }))]] — state **[[localStorage]]** me apne aap save aur reload par wapas. Options: [[partialize: (s) => ({ items: s.items })]] (sirf kuch hissa), [[version]] + [[migrate]] (store ka dhaancha badle to purana data theek karo), [[storage]] (sessionStorage). **Dhyan:** token ya nijee jaankari [[localStorage]] me mat rakho. SSR (Next.js) me hydration ka alag dhyan (aage).`,
    `**Middleware — [[devtools]] aur [[immer]]:** [[devtools]] se Redux DevTools extension me state aur har action dikhta hai (debug aasaan). [[immer]] se [[set((s) => { s.items.push(p); })]] jaisa \"mutate-jaisa\" likhna (andar se immutable). Jodna: [[create(devtools(persist((set) => ({...}), { name: \"cart\" })))]]. (TypeScript me [[create<T>()(...)]] likhte hain — TS chapter me.)`,
    `**Slices pattern:** bada store ho to **tukdon (slices)** me baanto: [[const createCartSlice = (set, get) => ({ items: [], add: ... })]], [[const createUiSlice = (set) => ({ theme: \"light\", ... })]], aur [[create((...a) => ({ ...createCartSlice(...a), ...createUiSlice(...a) }))]]. Zustand ka aam salaah: **kai chhote alag stores** bhi theek hain ([[useCartStore]], [[useUiStore]]) — sabse saada.`,
    `**Kab lo / kab nahi:** **Lo:** dur-dur ke components ko chahiye client state — cart, filters, modal/sidebar khula-band, theme, multi-step form ka data. **Mat lo:** (1) **server se aaya data** → TanStack Query. (2) **Ek hi component ki state** → [[useState]]. (3) **Form ke fields** → react-hook-form. Zustand ko **\"sab kuch ka dabba\"** mat banao.`],
  code:{demo:false, src:`import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";

// ---------- store (stores/cartStore.js) ----------
export const useCartStore = create(
  devtools(
    persist(
      (set, get) => ({
        items: [],                                   // { id, title, price, qty }

        add: (product) =>
          set((s) => {
            const found = s.items.find((i) => i.id === product.id);
            const items = found
              ? s.items.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
              : [...s.items, { ...product, qty: 1 }];
            return { items };                        // naya array (immutable)
          }),

        remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
        clear: () => set({ items: [] }),

        // get() se abhi ki state (action ke andar)
        total: () => get().items.reduce((t, i) => t + i.price * i.qty, 0),
      }),
      { name: "cart-v1", partialize: (s) => ({ items: s.items }) }   // sirf items save
    ),
    { name: "cart" }                                  // Redux DevTools me naam
  )
);

// ---------- components ----------
function CartBadge() {
  // sirf ginti: items badle tabhi render
  const count = useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0));
  return <span aria-label={count + " cheezein cart me"}>Cart ({count})</span>;
}

function AddButton({ product }) {
  const add = useCartStore((s) => s.add);            // action sthir hai: kabhi extra render nahi
  return <button type="button" onClick={() => add(product)}>Cart me jodo</button>;
}

function CartList() {
  // kai values ek saath: useShallow (naya object return hota hai)
  const { items, remove } = useCartStore(useShallow((s) => ({ items: s.items, remove: s.remove })));
  return (
    <ul>
      {items.map((i) => (
        <li key={i.id}>
          {i.title} x {i.qty}
          <button type="button" onClick={() => remove(i.id)}>Hatao</button>
        </li>
      ))}
    </ul>
  );
}

// React ke bahar (jaise api helper me): useCartStore.getState().items`, note:`Koi Provider nahi lagaya. [[CartBadge]] sirf ginti sunta hai, [[AddButton]] sirf action (jo kabhi nahi badalta). Page refresh karo — [[persist]] ki wajah se cart bacha rehta hai.`},
  mistakes:[
    `**Selector ke bina [[useCartStore()]]** (poora store sunna — har badlav par render) ya selector se **naya object/array return karna** bina [[useShallow]] ke (v5 me re-render loop). Chhote primitive selectors lo, ya [[useShallow]].`,
    `**State ko seedha mutate karna** ([[s.items.push(p)]]) — Zustand ko badlav nahi dikhta; [[set]] me naya array/object do. Aur **server ka data store me bharna** (khud loading/refetch/cache likhna) ya token [[persist]] me rakhna — server data TanStack Query me, nijee cheezein [[localStorage]] me nahi.`],
  quiz:[
    {q:`Zustand Context se behtar kyun (selector ke kaaran)? Component kab dobara render hota hai?`, a:`Context me value badli to **saare consumers** render hote hain; Zustand me [[useStore((s) => s.x)]] selector se component **tabhi render** hota hai jab **chuna hua hissa** badle ([[Object.is]]). Provider bhi nahi lagana padta.`},
    {q:`[[persist]] kya karta hai? [[useShallow]] kab chahiye?`, a:`[[persist]] state ko [[localStorage]] me save karke reload par wapas laata hai ([[name]], [[partialize]], [[version]]/[[migrate]]). [[useShallow]] tab, jab selector **naya object/array** return kare (kai values ek saath) — warna v5 me har render par naya reference aur re-render loop.`}],
  recap:`Zustand = Provider-rahit store: [[create((set, get) => ({ state, actions }))]]. Component me selector se sunna ([[useStore((s) => s.x)]]), kai values ke liye [[useShallow]], naya object/array [[set]] me (mutate nahi), [[persist]]/[[devtools]]/[[immer]] middleware, slices ya kai chhote stores. Client state ke liye; server data TanStack Query ke liye.`,
  can:[`Cart/filters ka Zustand store banakar selectors ke saath use aur [[persist]] se save kar sakte ho.`, `Context vs Zustand, [[useShallow]] aur Zustand kab nahi — samjha sakte ho.`]},
];

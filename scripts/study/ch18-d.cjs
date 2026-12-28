// Stage 1.5 · Chapter c1-5-4 (React Router & State Management) · topics 9-11
module.exports = [
{ i:9, slug:'jotai-recoil', icon:'grid', title:'Jotai and Recoil — atom-based state for fine-grained updates',
  hook:`**Excel ya Tally** ki sheet socho. Har **cell** ek chhoti alag value hai. Kuch cells me **formula** hai jo doosre cells par tika hai — jaise \"Total = A1 + A2.\" Jab tum **A1 badalte ho** to **sirf Total** dobara hisaab karta hai, poori sheet nahi. **Atom-based state yahi sheet hai.** Redux/Zustand me tum **ek bada store** rakhte ho aur **upar se neeche** sochte ho. Jotai me tum state ko **chhote, swatantra tukdon (atoms)** me todte ho, aur derived values ko **formula** ki tarah likhte ho — component sirf **us atom** ko sunta hai jo use chahiye. Isse **bahut baareek (fine-grained)** control milta hai: kam re-render, aur code chhote-chhote tukdon me. **Jotai** aaj lokpriya hai; **Recoil** pehle Facebook ka tha par ab uski sthiti alag hai — dono ko samjhenge.`,
  points:[
    `**Atom-based vichaar:** state ko **chhote swatantra tukdon (atoms)** me baanto. Component **jis atom ko padhta hai sirf uske badalne par** render hota hai. Derived (nikli hui) value ek **formula-atom** hai jo doosre atoms par tika hai. Ye **neeche se upar (bottom-up)** soch hai; Redux/Zustand **upar se neeche (top-down)** — ek store, fir selector.`,
    `**Jotai (v2) — shuruaat:** [[npm i jotai]]. [[import { atom, useAtom } from \"jotai\";]] [[const countAtom = atom(0);]] (module ke **upar**). Component me [[const [count, setCount] = useAtom(countAtom);]] — bilkul [[useState]] jaisa, par **kisi bhi component me, bina prop-drilling.** **Provider zaroori nahi** (default store); alag store/scoping chahiye to optional [[<Provider>]].`,
    `**Derived atom (formula):** [[const doubleAtom = atom((get) => get(countAtom) * 2);]] — padhne wala atom. [[get(otherAtom)]] se dusre atom ki value; **jab [[countAtom]] badle to [[doubleAtom]] apne aap naya.** Component: [[const double = useAtomValue(doubleAtom);]]. Alag [[useMemo]]/selector likhne ki zaroorat nahi.`,
    `**Likhne wale atoms:** (1) **Writable derived:** [[atom(get => ..., (get, set, value) => set(baseAtom, value / 2))]]. (2) **Write-only (action) atom:** [[const incAtom = atom(null, (get, set, by) => set(countAtom, get(countAtom) + by));]] — Zustand ke action jaisa. Chalana: [[const inc = useSetAtom(incAtom); inc(5);]].`,
    `**Teen hooks (kam render ke liye):** [[useAtom]] = padho + likho (dono). **[[useAtomValue]]** = sirf padho. **[[useSetAtom]]** = sirf likho — **ye atom ki value badalne par dobara render nahi hota.** Jis component ko sirf button dabana hai (likhna) use [[useSetAtom]] do; Zustand ke \"selector se sirf zaroori\" jaisa fayda.`,
    `**Atom module ke upar banao:** component ke **andar** [[atom(0)]] likha to **har render par naya atom** = nayi alag state (purani gayab). Atoms **file ke upar**. Parameter wale atoms ([[todoAtom(id)]]) ke liye [[atomFamily]] ([[jotai/utils]]).`,
    `**Kaam ke utils ([[jotai/utils]]):** [[atomWithStorage(\"theme\", \"light\")]] — [[localStorage]] me apne aap save; [[atomWithReset]] (shuruaati value par wapas); [[atomFamily]]; [[selectAtom]] (bade object ka ek hissa). Debug: [[atom.debugLabel = \"count\"]] aur jotai-devtools (verify).`,
    `**Async atoms:** [[const userAtom = atom(async () => (await fetch(...)).json());]] — Suspense ke saath chalta hai. Par **server ke data** (cache, refetch, stale) ke liye **TanStack Query** behtar hai (Jotai ka uske liye jodne wala package bhi hai — verify). Jotai ko **client state** ke liye rakho.`,
    `**Recoil — parichay:** Facebook (Meta) ne banaya, vichaar wahi (atoms aur selectors). Syntax: [[<RecoilRoot>]] se lapeto, [[atom({ key: \"count\", default: 0 })]], [[selector({ key: \"double\", get: ({ get }) => get(countAtom) * 2 })]], hooks [[useRecoilState]]/[[useRecoilValue]]/[[useSetRecoilState]]. **Har atom/selector ka unique string [[key]]** dena padta hai (duplicate = galti).`,
    `**Recoil ki sthiti (zaroori):** Meta ne Recoil ka repository **archive kar diya hai (ab sakriya vikaas nahi)** — **verify karo**. Isliye **naye project me Jotai lo**; Recoil sirf **purane code padhne** ke liye jaano. Jotai chhota hai, string [[key]] nahi chahiye, [[Provider]] zaroori nahi, aur sakriya hai.`,
    `**Kab atom-based:** bahut saari **swatantra chhoti state** ya **ek-doosre par tiki derived values** (filters, spreadsheet-jaisa, design/drawing tool, multi-step wizard), jahan **kam re-render** chahiye. **Kab Zustand:** ek hi store + actions ka saaf vichaar. **Kab Redux Toolkit:** bahut bada app/team, strict structure. Teeno **client state** ke auzaar hain — **server data** TanStack Query ke liye.`,
    `**Tracker ka note:** \"Jotai: simpler. Recoil: Facebook-backed\" — pehla hissa sahi hai; doosre me ab \"backed\" ka matlab (archived) badal gaya, isliye naye kaam me Jotai. Tum **ek hi** state library chuno — teeno ek saath app me mat milao.`],
  code:{demo:false, src:`import { atom, useAtom, useAtomValue, useSetAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";

// ---------- atoms (module ke UPAR) ----------
const searchAtom = atom("");                                   // chhota swatantra tukda
const categoryAtom = atom("all");
const themeAtom = atomWithStorage("theme", "light");          // localStorage me yaad

const productsAtom = atom([
  { id: 1, title: "Adrak chai", category: "chai", price: 15 },
  { id: 2, title: "Masala chai", category: "chai", price: 20 },
  { id: 3, title: "Samosa", category: "snack", price: 12 },
]);

// derived atom = formula: search/category/products badle to apne aap naya
const filteredAtom = atom((get) => {
  const q = get(searchAtom).trim().toLowerCase();
  const cat = get(categoryAtom);
  return get(productsAtom).filter(
    (p) => (cat === "all" || p.category === cat) && p.title.toLowerCase().includes(q)
  );
});

// write-only action atom
const resetFiltersAtom = atom(null, (get, set) => {
  set(searchAtom, "");
  set(categoryAtom, "all");
});

// ---------- components ----------
function SearchBox() {
  const [q, setQ] = useAtom(searchAtom);                       // padho + likho
  return (
    <>
      <label htmlFor="q">Khojo</label>
      <input id="q" value={q} onChange={(e) => setQ(e.target.value)} />
    </>
  );
}

function ResultList() {
  const items = useAtomValue(filteredAtom);                    // sirf padho
  return (
    <ul>
      {items.map((p) => (
        <li key={p.id}>{p.title} - Rs {p.price}</li>
      ))}
    </ul>
  );
}

function ResetButton() {
  const reset = useSetAtom(resetFiltersAtom);                  // sirf likho: value badalne par render nahi
  return <button type="button" onClick={reset}>Saaf karo</button>;
}

function ThemeToggle() {
  const [theme, setTheme] = useAtom(themeAtom);
  return (
    <button type="button" aria-pressed={theme === "dark"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      Dark mode
    </button>
  );
}
// Koi Provider nahi chahiye. SearchBox me type karo => ResultList render hoti hai, ThemeToggle nahi.`, note:`[[ResetButton]] [[useSetAtom]] se sirf likhta hai, isliye search badalne par wo dobara render nahi hota. [[filteredAtom]] ek formula hai — hamne alag [[useMemo]]/selector nahi likha.`},
  mistakes:[
    `**Atom ko component ke andar banana** ([[const a = atom(0)]] function body me) — har render par naya atom, state kho jaati hai. Atoms **file ke upar**; parameter wale ke liye [[atomFamily]].`,
    `Har jagah **[[useAtom]]** lagana (jahan sirf likhna ho wahan bhi value par render) aur **naye project me Recoil** lena (archived) ya Recoil me **duplicate [[key]]** dena. Padhna/likhna alag ho to [[useAtomValue]]/[[useSetAtom]], aur naye kaam me Jotai.`],
  quiz:[
    {q:`Atom-based state aur Redux/Zustand ke store me soch ka kya farak hai? Derived atom kya hai?`, a:`Atom-based: state **chhote swatantra tukdon** me, component sirf **apna atom** sunta hai (neeche se upar). Store-based: **ek bada store** aur selector (upar se neeche). **Derived atom** ek formula hai ([[atom((get) => get(a) * 2)]]) jo dusre atoms par tika hai aur unke badalne par apne aap naya hota hai.`},
    {q:`[[useAtom]], [[useAtomValue]] aur [[useSetAtom]] me farak? Recoil ki sthiti kya hai?`, a:`[[useAtom]] = padho+likho; [[useAtomValue]] = sirf padho; [[useSetAtom]] = sirf likho (value badalne par render nahi). Recoil ka repo **archived** hai (verify) — naye project me **Jotai**; Recoil me har atom ko unique string [[key]] bhi chahiye.`}],
  recap:`Atom-based = chhote swatantra atoms + formula (derived) atoms, kam re-render. Jotai: [[atom]], [[useAtom]]/[[useAtomValue]]/[[useSetAtom]], atoms module ke upar, [[atomWithStorage]]/[[atomFamily]], Provider optional. Recoil (RecoilRoot, [[key]]) archived — naye kaam me Jotai. Client state ke liye; server data TanStack Query ke liye.`,
  can:[`Jotai se search/category atoms aur [[filteredAtom]] jaisa derived atom bana sakte ho.`, `Atom-based vs store-based, [[useSetAtom]] ka fayda aur Recoil ki sthiti samjha sakte ho.`]},

{ i:10, slug:'server-vs-client-state', icon:'columns', title:'Server state vs client state — what belongs where',
  hook:`**Bank ka balance** socho. Passbook me jo likha hai wo **bank ka** record hai — **asli sach bank ke paas** hai, tumhare paas to bas ek **copy** hai jo **purani ho sakti hai** (kisi ne tumhare khaate me paise daale ho, tumhe pata nahi). Aur doosri taraf tumhari **jeb ki diary** jisme tumne likha \"aaj chai pe Rs 20\" — ye **sirf tumhari** hai, kisi aur ko isse matlab nahi, aur tum use kabhi bhi badal sakte ho. **React app me bhi do tarah ki state hoti hai.** **Server state** — bank ka balance: server par rehti hai, tumhare paas copy, purani ho sakti hai, doosre bhi badal sakte hain. **Client state** — tumhari diary: modal khula hai ya nahi, kaun sa tab chuna, dark mode. **Dono ko ek hi tarah (ek hi store me) sambhalna React ki sabse badi galtiyon me se ek hai.** Is topic ka ek sawal: **kaun si cheez kahan rakhein?**`,
  points:[
    `**Client state:** wo state jo **sirf tumhare app ki** hai aur **turant (sync)** milti hai — modal khula/band, chuna hua tab, theme, form ka adhura text, sidebar, cart ka **abhi-chal-raha** hissa. Tum hi iske **maalik** ho; kabhi purani nahi hoti.`,
    `**Server state:** wo data jo **server (database) par rehta** hai aur tumhare paas **copy** hai — users, products, orders, notes. Iski khaasiyat: (1) **async** (aane me waqt), (2) **sajha** (kai users/components), (3) **purana ho sakta hai (stale)** — kisi aur ne badal diya ho, (4) **doosre badal sakte hain.** Maalik **server** hai, tum nahi.`,
    `**Server state mushkil kyun hai:** isme **cache** (baar-baar na mangwana), **dohrav-rokna** (do component, ek request), **stale pehchan**, **dobara laana** (focus/reconnect par), **pagination/infinite**, **optimistic update**, **retry**, **race condition**, **safai (garbage collection)** sab sambhalna padta hai. Ye \"async + sajha + purana\" ka jaal hai — iske liye **khaas auzaar** chahiye.`,
    `**Sabse aam galti:** server ka data **fetch → [[useState]]/Redux/Zustand/Context me copy → haath se sync**. Phir tum khud likhte ho: [[loading]], [[error]], \"kab dobara mangwayein\", \"mutation ke baad list kaise badle\" — **bahut code, bahut bugs** (do jagah sach, purana data). Server data ko store me **copy hi mat karo.**`,
    `**Seedha niyam:** **server state → TanStack Query (ya RTK Query)** — wo cache aur taazagi sambhalta hai. **Client state → [[useState]]** (ek component) → **lift up / Context** (kuch components) → **Zustand/Jotai/Redux** (poore app me). Server ke data ko in teeno me **mat** daalo; wo Query ke cache me hi rahe.`,
    `**State ke paanch \"ghar\":** (1) **Local component state** ([[useState]]/[[useReducer]]) — sirf ek component ko chahiye (modal khula, input draft). (2) **URL** (route params, query string) — share/bookmark/refresh me bachna chahiye (page, filter, product id). (3) **Server cache** (TanStack Query) — server ka data. (4) **Global client store** (Zustand/Context/Jotai/Redux) — kai dur components ko chahiye (cart, theme, auth-UI). (5) **Form library** (react-hook-form) — form ke fields. **Sawal poochho:** kise chahiye? kitni der rehni chahiye? kya share/refresh me bachni chahiye?`,
    `**Udaaharan — kaun si cheez kahan:** products ki list → **server cache**. Chuna hua category/page/search → **URL**. Cart me items → **global client store** (Zustand). Cart ka total → **derived** (store ya selector se nikalo, store mat karo). Modal khula/band → **local state**. Signup form ke fields → **react-hook-form**. Logged-in user → **server state** (\"me\" query) + chhota auth flag. Theme → client (Context/Zustand, [[localStorage]]).`,
    `**Derive karo, copy nahi:** \"chuna hua category\" (client/URL) aur \"saare products\" (server) se **dikhne wali list** [[useMemo]] ya Query ke [[select]] se **nikalo** — alag state me **mat rakho.** Jo cheez doosri state se nikal sakti hai wo **kabhi alag state nahi** hoti. (State ke \"single source of truth\" ka niyam.)`,
    `**Server data + user ka draft:** edit form me server ka data ek **shuruaati value** hai, par user ka **adhura likha (draft)** **client state** (react-hook-form) me. **Refetch ke baad draft ko mat kuchlo.** Save par [[useMutation]] → safal hone par [[invalidateQueries]]. Query data ko seedha input me ghusana (aur user ke type karte waqt refetch aa jana) classic bug hai.`,
    `**Taazagi ka faisla (staleTime):** **kam badalne wala** data (categories, countries) → lamba [[staleTime]] (ghante). **Thoda badalne wala** (products) → ek-dedh minute. **Jhatpat badalne wala** (stock, live score) → chhota [[staleTime]] ya [[refetchInterval]]. Har data ki taazagi **alag** socho.`,
    `**Ye karne ke baad kya hota hai:** jab server data TanStack Query me chala gaya, to **global client state bahut chhota** reh jaata hai (cart, theme, UI flags). Isliye aksar **[[useState]] + Context ya Zustand kaafi** hai — **bade Redux ki zaroorat kam** padti hai. Isi liye aaj ki salaah: **TanStack Query + chhota client store.**`,
    `**Interview me zubani jawab:** \"Main state ko do hisson me dekhta hoon. **Server state** (users, products) ka maalik server hai, wo async, sajha aur stale ho sakta hai, isliye use **TanStack Query** me rakhta hoon (cache, refetch, invalidate). **Client state** (modal, theme, cart-UI) **useState se shuru**, zaroorat par Context ya Zustand. Jo share/refresh me bachna chahiye wo **URL** me, form **react-hook-form** me. Aur jo cheez nikal sakti hai use store nahi karta, **derive** karta hoon.\"`],
  code:{demo:false, src:`import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { create } from "zustand";

// ---------- GHAR 4: global CLIENT store (cart) ----------
const useCartStore = create((set) => ({
  items: [],                                                  // { id, title, price, qty }
  add: (p) => set((s) => ({ items: [...s.items, { ...p, qty: 1 }] })),
}));

// ---------- GALAT: server data haath se state me ----------
function ProductsBad() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // + useEffect, fetch, cleanup, race-condition, cache, refetch... sab haath se
  return null;
}

// ---------- SAHI: har cheez apne ghar me ----------
function Products() {
  // GHAR 2: URL — refresh/share me bacha rahe
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "all";

  // GHAR 1: local state — sirf is component ka draft
  const [showHelp, setShowHelp] = useState(false);

  // GHAR 3: SERVER state — TanStack Query ka cache
  const { data, isPending, isError } = useQuery({
    queryKey: ["products"],
    queryFn: async ({ signal }) => {
      const res = await fetch("https://dummyjson.com/products?limit=30", { signal });
      if (!res.ok) throw new Error("Products nahi aaye");
      return res.json();
    },
    staleTime: 60_000,
  });

  const add = useCartStore((s) => s.add);

  // DERIVE: dikhne wali list store nahi hoti, nikaali jaati hai
  const shown = useMemo(() => {
    if (!data) return [];
    return category === "all" ? data.products : data.products.filter((p) => p.category === category);
  }, [data, category]);

  if (isPending) return <p role="status">Load ho raha hai...</p>;
  if (isError) return <p role="alert">Kuch gadbad ho gayi.</p>;

  return (
    <section>
      <button type="button" onClick={() => setSearchParams({ category: "beauty" })}>Sirf beauty</button>
      <button type="button" onClick={() => setShowHelp((v) => !v)} aria-expanded={showHelp}>Madad</button>
      {showHelp && <p>Category URL me hai, isliye link share kar sakte ho.</p>}
      <ul>
        {shown.map((p) => (
          <li key={p.id}>
            {p.title} <button type="button" onClick={() => add(p)}>Cart me</button>
          </li>
        ))}
      </ul>
    </section>
  );
}`, note:`Ek hi component me **char alag ghar**: URL ([[category]]), local ([[showHelp]]), server cache ([[useQuery]]), global client ([[cart]]). Dikhne wali [[shown]] list kahin **store nahi hui** — [[useMemo]] se nikali gayi.`},
  mistakes:[
    `**Server data ko [[useState]]/Redux/Zustand me copy karna** aur [[loading]]/[[error]]/refetch haath se sambhalna. Do jagah sach ban jaata hai aur data purana dikhta hai. Server data TanStack Query/RTK Query me; store me sirf client state.`,
    `**Sab kuch ek hi ghar me** (har cheez global store me — modal ka bool, form ka text, filter, server list) ya **derive ho sakne wali value ko alag state me rakhna** ([[filteredProducts]] ko [[useState]] me). Paanch ghar yaad rakho (local, URL, server cache, global client, form) aur nikalne wali cheez [[useMemo]]/[[select]] se nikalo.`],
  quiz:[
    {q:`Server state aur client state me kya farak hai? Har ek ke liye kaun sa auzaar?`, a:`**Server state:** server par rehti, tumhare paas copy, async/sajha/purani ho sakti — **TanStack Query (ya RTK Query)**. **Client state:** sirf tumhare app ki, turant milti — [[useState]] → Context → Zustand/Jotai/Redux. Server data ko store me copy mat karo.`},
    {q:`State ke paanch \"ghar\" kaun se hain? Filtered list kahan rakhoge?`, a:`Local state, **URL**, **server cache**, **global client store**, **form library**. Filtered list **kahin store nahi** — server data aur chune hue filter se [[useMemo]]/[[select]] se **derive** karte hain.`}],
  recap:`Server state (maalik server, async, sajha, stale) → TanStack Query/RTK Query. Client state → [[useState]] → Context → Zustand/Jotai/Redux. Paanch ghar: local, URL, server cache, global client, form. Derive karo, copy nahi; draft aur refetch alag; har data ka alag [[staleTime]]. Isse client store chhota ho jaata hai.`,
  can:[`Kisi bhi feature ki har state ko sahi \"ghar\" me rakh sakte ho (URL, local, server cache, global, form).`, `Interview me server vs client state aur TanStack Query + chhote client store ka tark de sakte ho.`]},

{ i:11, slug:'build-cart-zustand-tanstack-query', icon:'tool', title:'Build: Shopping cart with Zustand, product list with TanStack Query',
  hook:`Ek **kirana/online dukaan** banate hain. Ek taraf **dukaan ki shelf** — products, jo **server (dukaandaar ke godown)** se aate hain; tum unhe sirf **dekhte aur khojte** ho, badalte nahi. Doosri taraf **tumhari tokri (cart)** — jise **tum** bharte ho, hatate ho, ginti badalte ho; wo **sirf tumhari** hai. Pichhle topic ka sabak yahi hai: **shelf = server state (TanStack Query)**, **tokri = client state (Zustand)**, aur **kaun sa category/page** hai ye **URL** me. Is project me chapter ke **saare tukde ek saath** aate hain: Router, nested layout, protected checkout, Zustand, TanStack Query. Ye tumhare portfolio ka **asli e-commerce jaisa** project hai. Pehle plan, phir kadam.`,
  points:[
    `**Kya banana hai:** (1) **Product list** (server se): khoj (search), category filter, pagination — **sab URL me.** (2) **Product detail** page ([[/products/:id]]). (3) **Cart** (Zustand): jodo, hatao, ginti badlo, total, **refresh par bacha rahe.** (4) **Checkout** (login chahiye — protected route): login ke baad wahin wapas, order bhejo (naqli), cart khaali, thank-you page. (5) Loading/error/khaali halat, 404, accessibility.`,
    `**Ek sach pehle:** payment, asli login aur asli cart-server **nahi** banayenge (Backend unit me). Login **naqli** hai, order **naqli** (demo API). Products ki list ke liye ek public **demo API** ([[dummyjson.com]]) use karenge — iske endpoints aur jawab ka roop (jaise categories ka format) **docs me dekhkar verify karo**, kyunki wo badalte rehte hain. README me likho ki ye demo hai.`,
    `**Setup:** [[npm create vite@latest shop]] (React) → [[npm i react-router @tanstack/react-query zustand]] (chaho to [[react-hook-form zod @hookform/resolvers]] login/checkout form ke liye aur [[react-error-boundary]]). **Folder (features):** [[features/products]] (api, hooks, components), [[features/cart]] (store, components), [[features/auth]] (store, RequireAuth, Login), [[shared]], [[app]] (router, providers), [[pages]]. [[@]] alias.`,
    `**Kadam 1 — Providers aur router:** [[main.jsx]] me [[QueryClientProvider]] ([[staleTime: 60_000]]) + [[ReactQueryDevtools]] + [[BrowserRouter]] ([[ErrorBoundary]] ke andar). Routes: ek **[[Layout]]** (header me nav aur **cart badge**, [[<main><Outlet /></main>]], footer), uske bachche: [[index]] (products), [[products/:id]], [[cart]], aur ek **[[RequireAuth]] layout route** ke andar [[checkout]]; [[login]] ([[GuestOnly]]); [[*]] 404. **Cart aur checkout pages [[lazy]]** (Suspense fallback).`,
    `**Kadam 2 — Products API + hook:** [[fetchProducts({ page, q, category, signal })]] — [[res.ok]] par [[throw]]. [[useProducts({ page, q, category })]]: [[useQuery({ queryKey: [\"products\", { page, q, category }], queryFn, placeholderData: keepPreviousData, staleTime: 60_000 })]]. Detail ke liye [[useProduct(id)]] ([[queryKey: [\"product\", id]]], [[enabled: !!id]]). **Galat id** par saaf \"nahi mila\".`,
    `**Kadam 3 — URL state:** page, search ([[q]]), category — sab [[useSearchParams]] se; [[page = Math.max(1, Number(sp.get(\"page\")) || 1)]]. **Filter ya search badalte hi [[page]] 1** (handler me). Search input ko URL se jodo aur **query key me debounced value** ([[useDebounce]]) do taaki har akshar par request na jaye; type karte waqt [[setSearchParams(..., { replace: true })]].`,
    `**Kadam 4 — Product list UI:** [[ProductCard]] ([[memo]], [[img]] me [[width]]/[[height]] aur [[loading=\"lazy\"]], [[alt]], naam par [[Link]] to [[/products/:id]], \"Cart me jodo\" button). Pagination ek [[nav aria-label=\"Pages\"]] ([[aria-current=\"page\"]], prev/next [[disabled]], [[isPlaceholderData]] par agla band). Natijon ki ginti [[role=\"status\"]]/[[aria-live=\"polite\"]] me. **Khaali natija** ka message. Card par **hover/focus par [[queryClient.prefetchQuery]]** (detail pehle se) — bonus.`,
    `**Kadam 5 — Cart store (Zustand):** [[useCartStore]] me [[items]], [[add]], [[remove]], [[setQty]] (ginti 1 se kam nahi), [[clear]]; [[persist]] ([[name: \"cart-v1\"]], [[partialize]]). **Total aur ginti store me mat rakho — selector se nikalo** ([[useCartStore((s) => s.items.reduce(...))]]). **Immutable updates.** Cart me **sirf zaroori** ([[id, title, price, thumbnail, qty]]) — pura product object nahi. Header ka [[CartBadge]] sirf ginti sunta hai.`,
    `**Kadam 6 — Cart page:** list, har item ka **+ / − / hatao**, total ([[Intl.NumberFormat(\"en-IN\", { style: \"currency\", currency: \"INR\" })]] ya API ki currency ke hisaab se), khaali cart par \"Cart khaali hai — [[Link]] shopping karo.\" Buttons ke [[aria-label]] (\"Adrak chai ki ginti badhao\"). Ginti badalne par [[aria-live]] me naya total.`,
    `**Kadam 7 — Auth + checkout (protected):** naqli [[useAuthStore]] ([[user]], [[login]], [[logout]]; [[persist]]). [[RequireAuth]]: user nahi to [[<Navigate to=\"/login\" state={{ from: location }} replace />]]. [[Login]] ke baad [[navigate(from, { replace: true })]]. [[Checkout]]: [[useMutation]] se naqli order ([[POST]]), safal par [[cart.clear()]], [[navigate(\"/thank-you\", { replace: true })]]. **Yaad:** ye guard UX hai, asli order/payment server par jaanchi jaayegi.`,
    `**Kadam 8 — Majboot banao:** [[ErrorBoundary]] Layout ke [[Outlet]] ke around (retry + [[resetKeys={[pathname]}]]); har query par [[isPending]]/[[isError]]/khaali halat; [[404]] page; network band hone par saaf sandesh. **Page badalne par** [[h1]] par focus + [[document.title]] (Layout me ek effect). [[ScrollToTop]].`,
    `**Kadam 9 — Naapo:** (1) **React Query DevTools** — cache me [[[\"products\", {...}]]] entries aur unki taazagi; wapas usi page par jaao to **nayi request nahi** ([[staleTime]]). (2) **Network tab** — cart/checkout ka chunk tabhi aaye jab khule. (3) **Profiler** — cart me ginti badalne par poori product list render na ho. (4) Lighthouse a11y; [[npm run build]] chunks.`,
    `**Checklist:** [ ] filter/search/page URL me, link share karne par wahi. [ ] filter badalte hi page 1. [ ] page badalte waqt jhalak nahi ([[keepPreviousData]]). [ ] cart refresh par bachta hai, total sahi. [ ] ginti 1 se neeche nahi. [ ] checkout bina login par login, phir wapas wahin. [ ] order ke baad cart khaali + replace. [ ] loading/error/khaali/404 sab. [ ] server data kisi store me copy nahi hua. [ ] keyboard se poora flow. [ ] README: demo API, naqli login, [[npm]] steps.`,
    `**Interview me zubani jawab:** \"Maine state ko **ghar** ke hisaab se rakha: products **server state** — TanStack Query ([[queryKey]] me page/search/category, [[keepPreviousData]], [[staleTime]]); filter aur page **URL** me; cart **client state** — Zustand ([[persist]], total derived selector se); form **react-hook-form**. Routes **nested layout** me, checkout **protected route** ([[from]] state ke saath), cart/checkout **lazy**. Server data store me copy nahi kiya, isliye stale/duplicate bugs nahi.\" Ye jawab **server vs client state** ki samajh dikhata hai.`,
    `**Bonus:** optimistic cart-sync (server cart), infinite scroll ([[useInfiniteQuery]]), wahi project **RTK Query + Redux Toolkit** me dobara (fark seekhne ke liye), tests (Vitest + RTL, MSW se mock API), TypeScript ([[z.infer]]), **Next.js** me SSR se SEO, aur asli payment (Razorpay/Stripe — backend ke saath).`],
  code:{demo:false, src:`// ---------- features/products/api.js ----------
const BASE = "https://dummyjson.com";            // demo API — docs me endpoints verify karo
export const PAGE_SIZE = 8;

export async function fetchProducts({ page, q, category, signal }) {
  const skip = (page - 1) * PAGE_SIZE;
  const paging = "limit=" + PAGE_SIZE + "&skip=" + skip;
  let url = BASE + "/products?" + paging;
  if (q) url = BASE + "/products/search?q=" + encodeURIComponent(q) + "&" + paging;
  else if (category) url = BASE + "/products/category/" + encodeURIComponent(category) + "?" + paging;

  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error("Products nahi aaye: " + res.status);   // fetch khud nahi phenkta
  return res.json();                                                   // { products, total, ... }
}

export async function fetchProduct(id, signal) {
  const res = await fetch(BASE + "/products/" + id, { signal });
  if (res.status === 404) return null;                                 // "nahi mila"
  if (!res.ok) throw new Error("Product nahi aaya");
  return res.json();
}

// ---------- features/products/hooks.js ----------
import { keepPreviousData, useQuery } from "@tanstack/react-query";

export function useProducts({ page, q, category }) {
  return useQuery({
    queryKey: ["products", { page, q, category }],                    // sab variables key me
    queryFn: ({ signal }) => fetchProducts({ page, q, category, signal }),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });
}
export function useProduct(id) {
  return useQuery({ queryKey: ["product", id], queryFn: ({ signal }) => fetchProduct(id, signal), enabled: !!id });
}

// ---------- features/cart/cartStore.js ----------
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],                                                       // { id, title, price, thumbnail, qty }
      add: (p) =>
        set((s) => {
          const found = s.items.find((i) => i.id === p.id);
          if (found) return { items: s.items.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i)) };
          return { items: [...s.items, { id: p.id, title: p.title, price: p.price, thumbnail: p.thumbnail, qty: 1 }] };
        }),
      setQty: (id, qty) =>
        set((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i)) })),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      clear: () => set({ items: [] }),
    }),
    { name: "cart-v1" }
  )
);
// derived (store nahi): total
export const selectTotal = (s) => s.items.reduce((t, i) => t + i.price * i.qty, 0);
export const selectCount = (s) => s.items.reduce((n, i) => n + i.qty, 0);

// ---------- pages/ProductsPage.jsx (URL = state) ----------
import { useSearchParams } from "react-router";

function ProductsPage() {
  const [sp, setSp] = useSearchParams();
  const page = Math.max(1, Number(sp.get("page")) || 1);
  const q = sp.get("q") ?? "";
  const category = sp.get("category") ?? "";

  const debouncedQ = useDebounce(q, 300);                              // custom hook (pehle banaya)
  const { data, isPending, isError, isPlaceholderData } = useProducts({ page, q: debouncedQ, category });
  const add = useCartStore((s) => s.add);

  function update(next) {                                              // filter badle => page 1
    const params = new URLSearchParams(sp);
    Object.entries(next).forEach(([k, v]) => (v ? params.set(k, v) : params.delete(k)));
    if (!("page" in next)) params.set("page", "1");
    setSp(params, { replace: true });
  }

  if (isPending) return <p role="status">Load ho raha hai...</p>;
  if (isError) return <p role="alert">Products nahi aaye. Dobara koshish karo.</p>;

  const totalPages = Math.max(1, Math.ceil(data.total / PAGE_SIZE));
  return (
    <section>
      <label htmlFor="q">Khojo</label>
      <input id="q" value={q} onChange={(e) => update({ q: e.target.value })} />
      <p role="status">{data.total} products mile</p>
      <ul>
        {data.products.map((p) => (
          <li key={p.id}>
            <Link to={"/products/" + p.id}>{p.title}</Link> - Rs {p.price}
            <button type="button" onClick={() => add(p)}>Cart me jodo</button>
          </li>
        ))}
      </ul>
      <button type="button" disabled={page <= 1} onClick={() => update({ page: String(page - 1) })}>Pichhla</button>
      <span> {page} / {totalPages} </span>
      <button type="button" disabled={isPlaceholderData || page >= totalPages} onClick={() => update({ page: String(page + 1) })}>Agla</button>
    </section>
  );
}`, note:`Ye poora project nahi, **neev ke tukde** hain: API + hook (server state), cart store (client state), aur URL-driven list. Login/checkout ke guard ke liye [[RequireAuth]] (Protected routes topic) aur layout ke liye Nested routes topic ka code jodo. Demo API ke endpoints verify karo.`},
  mistakes:[
    `**Server data (products) ko Zustand me copy karna** ya cart ka **total/ginti store me alag rakhna** (sync bigad jaata hai). Products TanStack Query me, total/ginti **selector se nikalo**; store me sirf client state.`,
    `**Filter badalne par [[page]] 1 na karna** (khaali page), **[[queryKey]] me page/q/category chhodna** (purana data), debounce ke bina har akshar par request, aur **checkout guard ko asli suraksha samajhna.** Handler me [[page=1]], key me sab variables, [[useDebounce]], aur order/payment ki jaanch server par.`],
  quiz:[
    {q:`Is project me kaun si state kahan rakhi aur kyun? (products, cart, filter, total)`, a:`**Products:** server state → TanStack Query (cache, [[keepPreviousData]], [[staleTime]]). **Cart:** client state → Zustand ([[persist]]). **Filter/page/search:** **URL** (share/refresh). **Total:** store nahi — selector se **derive**.`},
    {q:`Checkout ko kaise protect kiya aur kya ye kaafi hai? Cart page ko [[lazy]] kyun?`, a:`[[RequireAuth]] layout route — user nahi to [[<Navigate to=\"/login\" state={{ from }} replace />]], login ke baad [[from]] par wapas. **Kaafi nahi** — ye UX hai, asli order/payment server par jaanchna hoga. Cart/checkout [[lazy]] taaki unka code tabhi aaye jab khule.`}],
  recap:`Shop = Router (nested layout, protected checkout, lazy pages) + TanStack Query (products/detail, key me page/q/category, [[keepPreviousData]]) + Zustand (cart, [[persist]], total derived) + URL (filter/page). Server data copy nahi, handler me page 1, debounce, loading/error/khaali/404, a11y, DevTools se jaancho; login/order naqli.`,
  can:[`Router + TanStack Query + Zustand se ek poora shopping app (list, detail, cart, protected checkout) bana sakte ho.`, `Interview me state ke \"ghar\" ka tark aur apne project ka architecture samjha sakte ho.`]},
];

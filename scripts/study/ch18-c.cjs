// Stage 1.5 · Chapter c1-5-4 (React Router & State Management) · topics 6-8
module.exports = [
{ i:6, slug:'redux-toolkit', icon:'layers', title:'Redux Toolkit — createSlice, createAsyncThunk, configureStore, useSelector, useDispatch',
  hook:`Ek **sarkari daftar** socho. Wahan **ek hi record-room** hai jisme poore daftar ka data rakha hai. Tum us record-room me **seedha haath nahi daal sakte.** Kuch badalna ho to ek **form (action)** bharte ho — \"Ramesh ka pata badlo.\" Form **clerk (reducer)** ke paas jaata hai, jo **tay niyam** se record me entry karta hai. Aur daftar ke paas har form ka **register** hai: kab, kisne, kya badla — chaho to **peeche ja kar dekh sako.** **Redux yahi daftar hai:** poore app ki state ek **store** me, badlav sirf **actions** se, aur ek hi disha me. Purana Redux boht **boilerplate** maangta tha, isliye log ghabrate the. **Redux Toolkit (RTK)** ne wo sab saaf kar diya — aaj Redux ka **official aur ek-matra sahi tareeka** yahi hai. Bade app aur badi team me ye aaj bhi bahut chalta hai.`,
  points:[
    `**Redux kya hai:** poore app ki state **ek jagah (store)**. Teen niyam: (1) state **sirf-padhne** ke liye, (2) badalne ke liye **action** ([[{ type: \"cart/addItem\", payload }]]) **bhejo (dispatch)**, (3) badlav **reducer** (pure function) karta hai. Data **ek hi disha** me behta hai — isse bade app me \"ye kisne badla?\" ka jawab milta hai (DevTools se).`,
    `**Redux Toolkit kyun:** purane Redux me action types, action creators, [[switch]] reducers aur haath se immutable updates — bahut dohrava. **RTK** ye sab **kam code** me deta hai aur sahi aadatein ([[Immer]], DevTools, thunk) pehle se lagata hai. Purana [[createStore]] ab **chhod diya** gaya hai — naya code [[configureStore]] se. Install: [[npm i @reduxjs/toolkit react-redux]].`,
    `**[[createSlice]]:** ek tukde ki state + uske reducers ek jagah. [[const cartSlice = createSlice({ name: \"cart\", initialState: { items: [] }, reducers: { addItem(state, action) { state.items.push(action.payload); }, clear(state) { state.items = []; } } });]]. Ye **action creators** ([[cartSlice.actions]]) aur **reducer** ([[cartSlice.reducer]]) apne aap banata hai. Action ka [[type]] bhi khud ([[\"cart/addItem\"]]).`,
    `**Immer — \"mutate-jaisa\" likhna safe:** [[createSlice]] ke reducer ke andar [[state.items.push(x)]] likh sakte ho — ye **seedha mutate nahi** hota; Immer andar se **naya immutable state** banata hai. **Niyam:** reducer me ya to **state ko mutate karo** ya **naya value return karo** — dono ek saath nahi. Reducer ke **bahar** ye jaadu nahi chalta.`,
    `**[[configureStore]]:** [[export const store = configureStore({ reducer: { cart: cartReducer } });]]. Ye apne aap **Redux DevTools**, **thunk middleware** aur dev me **galtiyon ki jaanch** (state mutate ya non-serializable) laga deta hai. [[reducer]] ke keys store ki state ke hisse ban jaate hain ([[state.cart]]).`,
    `**App ko store dena:** [[import { Provider } from \"react-redux\";]] [[<Provider store={store}><App /></Provider>]] ([[main.jsx]] me). Ab neeche kahin bhi hooks chalte hain. (Ye Context ka hi upyog hai.)`,
    `**[[useSelector]] aur [[useDispatch]]:** padhna — [[const items = useSelector((state) => state.cart.items);]]. Badalna — [[const dispatch = useDispatch(); dispatch(addItem(product));]]. [[useSelector]] **selector** hai: component tabhi dobara render hota hai jab **chuni hui value badle** ([[===]] se). **Dhyan:** selector me **naya object/array banake return mat karo** ([[state => ({ a: state.a })]]) — har baar naya, har baar render. Bhaari derived data ke liye [[createSelector]] (memoized selector, RTK me aata hai).`,
    `**[[createAsyncThunk]] (async kaam):** [[export const fetchUsers = createAsyncThunk(\"users/fetch\", async () => { const r = await fetch(\"/api/users\"); if (!r.ok) throw new Error(\"Fail\"); return r.json(); });]]. Ye **teen actions** deta hai: [[pending]], [[fulfilled]], [[rejected]]. Unhe slice ke **[[extraReducers]]** me sunte hain: [[builder.addCase(fetchUsers.pending, (s) => { s.status = \"loading\"; }).addCase(fetchUsers.fulfilled, (s, a) => { s.status = \"succeeded\"; s.list = a.payload; }).addCase(fetchUsers.rejected, (s, a) => { s.status = \"failed\"; s.error = a.error.message; })]]. Component me [[dispatch(fetchUsers())]].`,
    `**Par ab server-data ke liye ye bhi purana tareeka:** [[createAsyncThunk]] + [[status]]/[[error]] haath se = bahut code, **cache nahi, dohrav nahi roka**. Isliye server ke data ke liye **RTK Query** ya **TanStack Query** (agle topics) lo; RTK me bhi aaj official salaah yahi hai. Thunk tab, jab koi anokha async kaam ho.`,
    `**Redux ki state ke niyam:** (1) **Serializable** hona chahiye — [[Date]], class object, function **state/action me nahi** (text/number/array/plain object). (2) **Kam se kam global state** — modal khula hai ya input ka text jaisi **local** cheezein Redux me mat bharo. (3) **Derived data selector se**, store me dobara mat rakho. (4) Bade collections ke liye [[createEntityAdapter]] (id se normalize).`,
    `**Folder aur DevTools:** [[app/store.js]] me store, har feature me [[features/cart/cartSlice.js]] (Feature folders topic). **Redux DevTools** extension me har action, pehle/baad ki state, aur **time travel** (peeche jaakar dekhna) milta hai — debug ki sabse badi taakat. **Kab Redux:** bada app, bahut log, kai features ki jatil client-state, strict structure/devtools/middleware chahiye. **Kab nahi:** chhota-darmiyaana app ([[Zustand]]/Context kaafi), ya sirf server data ([[TanStack Query]]).`],
  code:{demo:false, src:`// ---------- app/store.js ----------
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cartSlice";
import usersReducer from "../features/users/usersSlice";

export const store = configureStore({
  reducer: { cart: cartReducer, users: usersReducer },
});

// ---------- features/cart/cartSlice.js ----------
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },                     // { id, title, price, qty }
  reducers: {
    addItem(state, action) {                       // Immer: "mutate-jaisa" safe
      const found = state.items.find((i) => i.id === action.payload.id);
      if (found) found.qty += 1;
      else state.items.push({ ...action.payload, qty: 1 });
    },
    removeItem(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    clear(state) {
      state.items = [];
    },
  },
});
export const { addItem, removeItem, clear } = cartSlice.actions;
export default cartSlice.reducer;

// ---------- features/users/usersSlice.js (async thunk) ----------
import { createAsyncThunk, createSlice as slice } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk("users/fetch", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  if (!res.ok) throw new Error("Users load nahi hue");   // fetch khud nahi phenkta
  return res.json();
});

const usersSlice = slice({
  name: "users",
  initialState: { list: [], status: "idle", error: null },   // idle | loading | succeeded | failed
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (s) => { s.status = "loading"; })
      .addCase(fetchUsers.fulfilled, (s, a) => { s.status = "succeeded"; s.list = a.payload; })
      .addCase(fetchUsers.rejected, (s, a) => { s.status = "failed"; s.error = a.error.message; });
  },
});
export default usersSlice.reducer;

// ---------- main.jsx ----------
// import { Provider } from "react-redux";
// <Provider store={store}><App /></Provider>

// ---------- component ----------
import { useDispatch, useSelector } from "react-redux";

function CartBadge() {
  const count = useSelector((s) => s.cart.items.reduce((n, i) => n + i.qty, 0));  // number: theek
  return <span>Cart ({count})</span>;
}
function AddButton({ product }) {
  const dispatch = useDispatch();
  return <button type="button" onClick={() => dispatch(addItem(product))}>Jodo</button>;
}`, note:`[[state.items.push(...)]] sirf [[createSlice]] ke reducer ke **andar** safe hai (Immer). [[CartBadge]] ka selector ek **number** return karta hai, naya object nahi — isliye faltu render nahi.`},
  mistakes:[
    `Reducer ke **bahar** state mutate karna, ya reducer me **mutate bhi karna aur [[return]] bhi** karna, ya **non-serializable** cheez ([[Date]], function, class) state/action me daalna. Mutation sirf [[createSlice]] reducer ke andar (Immer); ya to mutate, ya naya return; aur state me sirf plain data.`,
    `**Sab kuch Redux me bharna** (form ka text, modal khula-band, server ka cache haath se [[createAsyncThunk]] se), aur [[useSelector]] se **naya object return karna**. Local cheezein [[useState]] me, server data RTK Query/TanStack Query me, aur selector se primitive ya [[createSelector]].`],
  quiz:[
    {q:`[[createSlice]] kya deta hai aur Immer ka kya kaam hai? Dono ek saath mutate aur return kyun nahi?`, a:`[[createSlice]] state + reducers se **action creators aur reducer** banata hai. **Immer** [[state.items.push(x)]] jaise \"mutate-jaise\" code ko andar se **naye immutable state** me badal deta hai. Ya to draft ko mutate karo ya naya value return karo — dono se confusion/galti hoti hai.`},
    {q:`Redux Toolkit me server ka data kaise laate hain, aur kab Redux nahi lena?`, a:`[[createAsyncThunk]] ([[pending]]/[[fulfilled]]/[[rejected]]) se ho sakta hai par cache aur dohrav haath se; behtar **RTK Query**/TanStack Query. Redux na lo: chhote-darmiyaane app me ([[Zustand]]/Context) ya sirf server data ke liye.`}],
  recap:`Redux Toolkit = store + actions + reducers, kam boilerplate ke saath. [[createSlice]] (Immer), [[configureStore]], [[Provider]], [[useSelector]]/[[useDispatch]], [[createAsyncThunk]] (async), serializable state, DevTools. Server data ke liye RTK Query/TanStack Query; chhote app ke liye Zustand/Context.`,
  can:[`[[cartSlice]] banakar [[configureStore]] + [[Provider]] se jod kar [[useSelector]]/[[useDispatch]] chala sakte ho.`, `Samjha sakte ho ki Immer, serializable state aur Redux kab/nahi.`]},

{ i:7, slug:'rtk-query', icon:'package', title:'RTK Query — createApi, endpoints, useGetQuery, useMutation, cache invalidation',
  hook:`Tum **library se ek kitaab** laate ho aur ghar rakh lete ho. Agli baar wahi kitaab chahiye to **library nahi jaate** — ghar ki copy padhte ho (**cache**). Do doston ne wahi kitaab maangi? Library ne **ek hi copy** di, **dono ne milkar** padhi (**dohrav nahi**). Jab library me **naya edition aaye** (data badla), tab tum purani copy **hata kar naya** lete ho (**invalidate**). **RTK Query yahi library-system hai** server ke data ke liye. Pichhle topic me tumne [[createAsyncThunk]] se loading, error, status sab **haath se** likha. RTK Query ek **tayyar auzaar** hai jo fetch, **cache, loading/error, dobara-fetch aur dohrav-rokna** sab khud sambhalta hai — **bahut kam code** me. Agar tum Redux Toolkit pehle se use kar rahe ho to server data ka **pehla vikalp** yahi hai.`,
  points:[
    `**Samasya:** har API ke liye [[createAsyncThunk]], slice, [[status]], [[error]], aur khud ka cache/refetch/dohrav-rokna — **bahut dohrava**, aur galtiyan hoti hain (do component, do request). **RTK Query** (RTK ke saath hi aata hai, alag install nahi) ye sab **ek jagah, kam code** me karta hai.`,
    `**[[createApi]]:** [[export const api = createApi({ reducerPath: \"api\", baseQuery: fetchBaseQuery({ baseUrl: \"https://dummyjson.com/\" }), tagTypes: [\"Product\"], endpoints: (builder) => ({ ... }) });]]. [[baseQuery]] ([[fetchBaseQuery]]) batata hai ki request kaise bhejni hai. [[tagTypes]] cache ke **label** hain (neeche). [[endpoints]] me tumhari saari API ki list.`,
    `**Query endpoint (padhna, GET):** [[getProducts: builder.query({ query: (page) => "products?limit=6&skip=" + page * 6, providesTags: ["Product"] })]]. [[query]] URL/args return karta hai. [[providesTags]]: \"ye data **[Product]** label ka hai.\"`,
    `**Mutation endpoint (badalna, POST/PUT/DELETE):** [[addProduct: builder.mutation({ query: (body) => ({ url: \"products/add\", method: \"POST\", body }), invalidatesTags: [\"Product\"] })]]. [[invalidatesTags]]: \"ye kaam hone par **[Product] label wala saara cache purana** maano\" — jo bhi component us data ko dekh raha hai, **apne aap dobara fetch** karta hai.`,
    `**Hooks apne aap bante hain:** [[export const { useGetProductsQuery, useAddProductMutation } = api;]]. Naam ka niyam: [[use]] + endpoint ka naam + [[Query]]/[[Mutation]]. Ye **tum nahi likhte**, RTK Query code-generate karta hai.`,
    `**Store me jodna (zaroori):** [[configureStore({ reducer: { [api.reducerPath]: api.reducer }, middleware: (gDM) => gDM().concat(api.middleware) })]]. **Middleware bhool gaye to cache expire, refetch, polling kuch kaam nahi karega.**`,
    `**Query hook ka use:** [[const { data, isLoading, isFetching, isError, error, refetch } = useGetProductsQuery(page);]]. **[[isLoading]]** = pehli baar, abhi koi data nahi. **[[isFetching]]** = koi bhi fetch chal raha hai (refetch bhi). Argument ([[page]]) badla to **nayi request**. Options: [[{ skip: true }]] (abhi mat chalao), [[pollingInterval]] (har kuch second me), [[refetchOnMountOrArgChange]].`,
    `**Cache aur dohrav:** do components [[useGetProductsQuery(1)]] bulaye to **ek hi request** jaati hai aur **dono ko wahi cached data**. Cache **endpoint + argument** ke jodi se pehchana jaata hai. Jab **koi component use na kare**, data [[keepUnusedDataFor]] (default **60 second**) tak rakha jaata hai, phir hat jaata hai. Window focus par refetch ke liye [[setupListeners(store.dispatch)]] aur [[refetchOnFocus]].`,
    `**Mutation ka use:** [[const [addProduct, { isLoading }] = useAddProductMutation();]] phir [[await addProduct(body).unwrap();]]. **[[.unwrap()]]** na lagao to galti [[throw]] nahi hoti (result object me aati hai); [[unwrap]] se [[try/catch]] kaam karta hai.`,
    `**Tags ka asli khel:** list ko saare ek-label ([[\"Product\"]]) se jodna **moti** baat hai (kuch bhi badla to poori list dobara). **Baareeki se:** @@providesTags: (result) => result ? [...result.products.map(({ id }) => ({ type: \"Product\", id })), { type: \"Product\", id: \"LIST\" }] : [{ type: \"Product\", id: \"LIST\" }]@@, aur mutation me @@invalidatesTags: [{ type: \"Product\", id: \"LIST\" }]@@ (naya jodne par list) ya [[{ type: \"Product\", id }]] (ek badalne par sirf wahi). Itna jaanna kaafi hai ki tags ka matlab **\"kaun kiski jaankari rakhta hai\"**.`,
    `**Aur kaam:** [[transformResponse]] (jawab ka roop badalna), [[selectFromResult]] (sirf chahiye hissa — kam re-render), [[onQueryStarted]] + [[updateQueryData]] se **optimistic update**, aur [[injectEndpoints]] se endpoints kai files me baantna (code splitting). Galti ka roop: [[error.status]] aur [[error.data]] (network/server ki galti).`,
    `**RTK Query ya TanStack Query:** Redux Toolkit pehle se hai to RTK Query (ek hi jagah, ek hi DevTools). Redux nahi hai to **TanStack Query** (agla topic) — zyada lokpriya, aur concepts bilkul milte hain. **Ek hi data ke liye dono mat chalao**, aur server ke data ko **alag slice me copy mat karo** (do jagah sach = bug).`],
  code:{demo:false, src:`// ---------- services/api.js ----------
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com/" }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    // padhna
    getProducts: builder.query({
      query: (page) => "products?limit=6&skip=" + page * 6,
      providesTags: (result) =>
        result
          ? [...result.products.map(({ id }) => ({ type: "Product", id })), { type: "Product", id: "LIST" }]
          : [{ type: "Product", id: "LIST" }],
    }),
    // badalna
    addProduct: builder.mutation({
      query: (body) => ({ url: "products/add", method: "POST", body }),
      invalidatesTags: [{ type: "Product", id: "LIST" }],      // list purani maano => refetch
    }),
  }),
});

// hooks apne aap bane
export const { useGetProductsQuery, useAddProductMutation } = api;

// ---------- app/store.js ----------
import { configureStore } from "@reduxjs/toolkit";
export const store = configureStore({
  reducer: { [api.reducerPath]: api.reducer },
  middleware: (getDefault) => getDefault().concat(api.middleware),   // bhoolna mat
});

// ---------- component ----------
import { useState } from "react";

function Products() {
  const [page, setPage] = useState(0);
  const { data, isLoading, isFetching, isError } = useGetProductsQuery(page);
  const [addProduct, { isLoading: saving }] = useAddProductMutation();

  if (isLoading) return <p role="status">Load ho raha hai...</p>;
  if (isError) return <p role="alert">Products nahi aaye. Dobara koshish karo.</p>;

  async function onAdd() {
    try {
      await addProduct({ title: "Naya chai masala", price: 99 }).unwrap();
    } catch {
      alert("Save nahi hua");
    }
  }

  return (
    <section aria-busy={isFetching}>
      <ul>{data.products.map((p) => <li key={p.id}>{p.title} - Rs {p.price}</li>)}</ul>
      <button type="button" onClick={() => setPage((p) => Math.max(0, p - 1))} disabled={page === 0}>Pichhla</button>
      <button type="button" onClick={() => setPage((p) => p + 1)}>Agla</button>
      <button type="button" onClick={onAdd} disabled={saving}>Naya jodo</button>
    </section>
  );
}`, note:`Hook se hi loading/error/data mile, [[useEffect]] aur [[useState]] nahi likhna pada. [[addProduct]] ke baad [[invalidatesTags]] list ko apne aap dobara mangwata hai. (Ye demo API sirf naqli add karti hai — asli list me nayi entry nahi dikhegi; refetch ka tareeka samajhne ke liye hai.)`},
  mistakes:[
    `Store me **[[api.reducer]] ya [[api.middleware]] jodna bhool jaana** (cache/refetch/polling nahi chalte), ya **[[unwrap()]] ke bina** mutation par [[try/catch]] likhna (galti pakdi hi nahi jaati). Dono ko [[configureStore]] me jodo aur mutation par [[.unwrap()]] lagao.`,
    `**Tags galat/gayab:** mutation par [[invalidatesTags]] na dena ya query ke [[providesTags]] se na milana — list purani dikhti rehti hai. Aur server ka data **dobara apne slice/[[useState]] me copy** karna (do jagah sach). Tags ka mel baithao aur [[data]] ko seedha hook se use karo.`],
  quiz:[
    {q:`RTK Query me [[providesTags]] aur [[invalidatesTags]] kaise milkar kaam karte hain?`, a:`Query [[providesTags]] se batati hai ki uska cached data kaun se **label** ka hai; mutation [[invalidatesTags]] se kehti hai ki **us label ka cache purana** hai. Tab jo component us data ko dekh raha hai wo **apne aap dobara fetch** karta hai.`},
    {q:`[[isLoading]] aur [[isFetching]] me farak? RTK Query vs [[createAsyncThunk]] ka bada fayda?`, a:`[[isLoading]] = pehli baar, abhi data nahi; [[isFetching]] = koi bhi fetch (refetch bhi). RTK Query **cache, dohrav-rokna, loading/error, refetch** khud sambhalta hai — [[createAsyncThunk]] me ye sab haath se likhna padta hai.`}],
  recap:`RTK Query = RTK ka server-data auzaar. [[createApi]] ([[baseQuery]], [[tagTypes]], [[endpoints]]), apne aap bane hooks ([[useGetXQuery]], [[useXMutation]]), store me [[api.reducer]] + [[api.middleware]], cache endpoint+arg se (dohrav nahi, 60s), tags se invalidation, [[unwrap]]. Redux hai to RTK Query, nahi to TanStack Query.`,
  can:[`[[createApi]] se endpoints aur hooks bana kar list/mutation chala sakte ho.`, `Tags se cache invalidation aur RTK Query vs thunk vs TanStack Query samjha sakte ho.`]},

{ i:8, slug:'tanstack-query', icon:'activity', title:'TanStack Query — useQuery, useMutation, QueryClient, staleTime, gcTime, invalidateQueries',
  hook:`Tumhara **dudhwala** roz subah dudh deta hai. Tum use **kitni der tak taaza maanoge?** Maan lo **4 ghante** (**staleTime**) — us dauran koi doosra packet nahi mangoge. 4 ghante baad dudh **\"baasi\" (stale)** maana jayega, par tum **pehle wahi pee lete ho** aur peeche se **naya mangwa lete ho** (background refetch). Aur jo packet **kisi ne piya hi nahi**, fridge me kitni der rakhoge? **5 minute** (**gcTime**), phir phenk doge. **TanStack Query yahi dudhwala-system hai** server ke data ke liye. Agar tum [[useEffect]] + [[fetch]] se data laate ho to loading, error, **race condition**, cache, retry, dobara-fetch sab **khud sambhalna** padta hai. TanStack Query ye sab **ek hi hook** me deta hai — isiliye ise **server data ka industry standard** kehte hain. (Hum **v5** padhenge — kuch naam v4 se alag hain.)`,
  points:[
    `**Server state ki samasya:** server ka data **tumhara nahi, ek copy hai** — wo kabhi bhi badal sakta, **purana (stale)** ho sakta hai, aur kai components ko chahiye. [[useEffect]] + [[fetch]] se: loading/error haath se, **race condition** (purana jawab naye ko kuchal de), cache nahi, retry nahi, dohrav nahi, window par wapas aane par refresh nahi. **TanStack Query ye sab deta hai.** (Server state vs client state agla topics me poori tarah.)`,
    `**Setup:** [[npm i @tanstack/react-query]] (devtools: [[@tanstack/react-query-devtools]]). [[main.jsx]] me: [[const queryClient = new QueryClient();]] aur [[<QueryClientProvider client={queryClient}><App /></QueryClientProvider>]]. [[QueryClient]] **cache ka ghar** hai. DevTools ([[<ReactQueryDevtools />]]) se cache ki har query, uski taazagi dikhti hai — **zaroor lagao.**`,
    `**[[useQuery]] (v5 — sirf object):** [[const { data, isPending, isError, error, isFetching } = useQuery({ queryKey: [\"products\", page], queryFn: () => fetchProducts(page) });]]. Teen zaroori: [[queryKey]] (pehchaan), [[queryFn]] (data laane wala function jo **Promise** return kare). **v5 me [[isPending]]** = abhi data nahi (v4 ke [[isLoading]] ki jagah); [[isFetching]] = koi bhi fetch chal raha.`,
    `**[[queryKey]]:** ek **array** jo data ki **pehchaan** hai ([[[\"products\", page]]], [[[\"product\", id]]]). **Niyam:** [[queryFn]] me jo bhi **variable** use ho wo key me ho (jaise [[useEffect]] ki dependencies). Key badli → **apne aap nayi fetch.** Key **layered** rakho ([[\"products\"]] phir filters) taaki baad me ek saath invalidate ho sake.`,
    `**[[queryFn]] ko galti phenkni chahiye:** **[[fetch]] 404/500 par bhi nahi phenkta!** Isliye [[if (!res.ok) throw new Error(\"Fail \" + res.status);]]. Tabhi [[isError]] aata hai. Aur rok-sakne ke liye: [[queryFn: ({ signal }) => fetch(url, { signal })]] — key badalne par purani request apne aap cancel (AbortController).`,
    `**[[staleTime]] aur [[gcTime]]:** **[[staleTime]]** (default **0**) = data kitni der **taaza** maane. Taaza me dobara fetch **nahi**; stale (baasi) me **cache turant dikhao + peeche se naya laao** (stale-while-revalidate). **[[gcTime]]** (default **5 minute**; v4 me [[cacheTime]]) = jab **koi use na kare** to cache kitni der rakho phir hata do. Aam setting: [[staleTime: 60_000]] (1 min).`,
    `**Kab apne aap refetch:** component **mount** hone par (agar stale), **window focus** par, **internet wapas aane** par, aur [[refetchInterval]] se. **[[retry]]** default **3 baar** (badhte hue intezaar ke saath). Ye sab [[QueryClient]] ke [[defaultOptions]] me ek baar tay kar sakte ho: [[new QueryClient({ defaultOptions: { queries: { staleTime: 60_000, retry: 1 } } })]].`,
    `**[[useMutation]] (badalna):** [[const mutation = useMutation({ mutationFn: addProduct, onSuccess: () => queryClient.invalidateQueries({ queryKey: [\"products\"] }) });]]. Chalana: [[mutation.mutate(data)]] (ya [[mutateAsync]] jo Promise deta hai). Halat: [[isPending]], [[isError]], [[error]]. Callbacks: [[onSuccess]], [[onError]], [[onSettled]]. [[queryClient]] [[useQueryClient()]] se milta hai.`,
    `**[[invalidateQueries]]:** [[queryClient.invalidateQueries({ queryKey: [\"products\"] })]] — us key se **shuru hone wali sab queries** ([[[\"products\", 1]]], [[[\"products\", 2]]]) ko **stale** maan kar, jo screen par **chal rahi** hain unhe **turant dobara** laata hai. Mutation ke baad ka sabse aam kadam. [[setQueryData]] se cache seedha badal bhi sakte ho.`,
    `**Optimistic update (jhatpat dikhana):** mutation ke dauran UI **pehle hi badal** do, galti aaye to wapas. Teen kadam: [[onMutate]] (purani cache ko [[cancelQueries]], snapshot, [[setQueryData]] se nayi dikhao) → [[onError]] (snapshot wapas) → [[onSettled]] ([[invalidateQueries]]). Like/todo toggle jaisi cheezon ke liye bahut achha anubhav.`,
    `**Pagination aur infinite:** page badalne par jhalak (khaali) na aaye — [[placeholderData: keepPreviousData]] (v5; purana page naye aane tak dikhta rahe). **Infinite scroll:** [[useInfiniteQuery]] ([[initialPageParam]], [[getNextPageParam]], [[fetchNextPage]]).`,
    `**Aur madadgaar:** [[enabled: !!id]] (shart par hi chalao — dependent query), [[select]] (data ka roop badlo/chhoto hissa le), [[useQueries]] (kai ek saath), [[useSuspenseQuery]] (Suspense ke saath), [[throwOnError]] (galti ko Error Boundary tak). **Do aadatein:** (1) [[data]] ko [[useState]] me **copy mat karo** — seedha use karo/derive karo. (2) **Zustand/useState = UI state, TanStack Query = server data** — alag rakho. (Accessibility: loading par [[role=\"status\"]], galti par [[role=\"alert\"]].)`],
  code:{demo:false, src:`// main.jsx
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },   // 1 min taaza
});
// <QueryClientProvider client={queryClient}>
//   <App />
//   <ReactQueryDevtools initialIsOpen={false} />
// </QueryClientProvider>

// ---------- api/products.js ----------
const PAGE_SIZE = 6;

export async function fetchProducts(page, signal) {
  const res = await fetch(
    "https://dummyjson.com/products?limit=" + PAGE_SIZE + "&skip=" + (page - 1) * PAGE_SIZE,
    { signal }
  );
  if (!res.ok) throw new Error("Products nahi aaye: " + res.status);   // fetch khud nahi phenkta
  return res.json();                                                   // { products, total }
}

export async function addProduct(body) {
  const res = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Save nahi hua");
  return res.json();
}

// ---------- ProductList.jsx ----------
import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

function ProductList() {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const { data, isPending, isError, error, isFetching, isPlaceholderData } = useQuery({
    queryKey: ["products", page],                       // page badla => nayi fetch
    queryFn: ({ signal }) => fetchProducts(page, signal),
    placeholderData: keepPreviousData,                  // page badalte waqt purana dikhta rahe
  });

  const add = useMutation({
    mutationFn: addProduct,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),  // list taaza karo
  });

  if (isPending) return <p role="status">Load ho raha hai...</p>;
  if (isError) return <p role="alert">{error.message}</p>;

  const totalPages = Math.ceil(data.total / PAGE_SIZE);

  return (
    <section aria-busy={isFetching}>
      <ul>
        {data.products.map((p) => (
          <li key={p.id}>{p.title} - Rs {p.price}</li>
        ))}
      </ul>
      <button type="button" onClick={() => setPage((p) => p - 1)} disabled={page === 1}>Pichhla</button>
      <span> Page {page} / {totalPages} </span>
      <button
        type="button"
        onClick={() => setPage((p) => p + 1)}
        disabled={isPlaceholderData || page >= totalPages}
      >
        Agla
      </button>
      <button type="button" onClick={() => add.mutate({ title: "Naya chai masala", price: 99 })} disabled={add.isPending}>
        {add.isPending ? "Jod rahe hain..." : "Naya jodo"}
      </button>
    </section>
  );
}`, note:`[[useEffect]], [[useState(loading)]] aur race-condition ka koi code nahi. Page badalne par purana page tab tak dikhta hai jab tak naya aaye ([[keepPreviousData]]). DevTools kholkar [[[\"products\", 1]]] jaisi queries aur unki taazagi dekho.`},
  mistakes:[
    `**[[queryKey]] me variable chhodna** ([[[\"products\"]]] likha par [[queryFn]] [[page]] use karta hai — page badalne par purana data), aur [[data]] ko **[[useState]] me copy** karke sync karna. Key me wo sab daalo jo [[queryFn]] use kare, aur [[data]] seedha use karo.`,
    `**[[queryFn]] me [[res.ok]] na jaanchna** ([[fetch]] 404/500 par nahi phenkta, to [[isError]] kabhi nahi aata), aur v5 me **[[isLoading]] ko \"pehli baar\" samajhna** ya [[staleTime: 0]] ka matlab na samajhna (har mount/focus par refetch). Galti par [[throw]], pehli baar ke liye [[isPending]], aur zaroorat ke hisaab se [[staleTime]] lagao.`],
  quiz:[
    {q:`[[staleTime]] aur [[gcTime]] me kya farak hai? Stale-while-revalidate kya hai?`, a:`**[[staleTime]]** (default 0): data kitni der **taaza** — taaze me refetch nahi. **[[gcTime]]** (default 5 min): jab **koi use na kare** to cache kitni der rakhna. **Stale-while-revalidate:** baasi data **turant cache se dikhao** aur peeche se naya laao.`},
    {q:`Mutation ke baad list kaise taaza karte hain? [[queryKey]] me kya hona chahiye?`, a:`[[onSuccess]] me [[queryClient.invalidateQueries({ queryKey: [\"products\"] })]] — us key se shuru sab queries stale hokar (jo screen par hain wo) dobara aati hain. [[queryKey]] me **wo sab variable** jo [[queryFn]] use kare (jaise [[page]]), taaki key badalne par apne aap nayi fetch ho.`}],
  recap:`TanStack Query = server data ka industry standard. [[QueryClientProvider]], [[useQuery({ queryKey, queryFn })]] (v5: [[isPending]]), key me sab variables, [[queryFn]] [[res.ok]] par [[throw]], [[staleTime]]/[[gcTime]], [[useMutation]] + [[invalidateQueries]], [[keepPreviousData]], optimistic update, DevTools. [[data]] ko state me copy mat karo.`,
  can:[`[[useQuery]] se paginated list aur [[useMutation]] + [[invalidateQueries]] se add chala sakte ho.`, `[[staleTime]] vs [[gcTime]], [[queryKey]] ke niyam aur v5 ke [[isPending]] ka matlab samjha sakte ho.`]},
];

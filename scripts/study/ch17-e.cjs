// Stage 1.5 · Chapter c1-5-3 (React Patterns & Architecture) · topics 13-15 (Compiler, use(), React 19.2)
module.exports = [
{ i:13, slug:'react-compiler', icon:'cpu', title:'React Compiler — automatic memoization',
  hook:`Pehle halwai ko khud yaad rakhna padta tha ki **kaun si chashni pehle se bani** hai. Ek samajhdaar **helper** aa gaya jo rasoi dekhte hi khud tay karta hai: ye cheez badli nahi, dobara mat banao. **React Compiler** wahi helper hai. Jo [[useMemo]], [[useCallback]] aur [[React.memo]] tum haath se lagate the, wo **build ke waqt** compiler khud laga deta hai.`,
  points:[
    `**Kya hai:** ek **build-time** tool (Babel plugin [[babel-plugin-react-compiler]]), version **1.0 stable**. Tumhara component code padh kar usme **memoization jod** deta hai. Runtime par koi nayi library seekhni nahi.`,
    `**Kya bachata hai:** (1) parent ke re-render par bachchon ka **faltu re-render**; (2) render ke andar **mehnge hisaab** ka dohraav; (3) har render par naye function/object bankar niche wale memo ka tootna.`,
    `**Next.js me:** [[npm i -D babel-plugin-react-compiler]] aur [[next.config.ts]] me [[reactCompiler: true]]. Build thoda dheema ho sakta hai.`,
    `**Vite me:** [[@vitejs/plugin-react]] ke saath [[reactCompilerPreset]] aur [[@rolldown/plugin-babel]] lagta hai (code neeche). Purane plugin-react (v5 tak) me [[react({ babel: { plugins: [...] } })]] likhte the — apne version ka README dekho.`,
    `**React 19** me seedha chalta hai. **17/18** me [[react-compiler-runtime]] package aur [[target]] option chahiye.`,
    `**Shart — Rules of React:** render **pure** ho, props/state **mutate** na karo, Hooks ke niyam maano. [[eslint-plugin-react-hooks]] ke naye rules ye galtiyan pakadte hain. Niyam tootne par compiler us component ko aksar **chhod deta** hai (galat optimize karne se behtar).`,
    `**Kaise pata chale chala ya nahi:** React DevTools me component ke saath **"Memo"** ka nishaan (sparkle) dikhta hai.`,
    `**Manual memo ka kya:** naye code me zyadatar likhna nahi padta. Purana [[useMemo]]/[[useCallback]] **turant mat mitao** — pehle test karo; kabhi Effect ki dependency stable rakhne ke liye haath wala memo ab bhi kaam aata hai.`,
    `**Opt-out / dheere apnana:** kisi function me [["use no memo"]] se band. Poore project me ek saath nahi chahiye to [[compilationMode: "annotation"]] aur jahan chahiye wahan [["use memo"]].`,
    `**Ye jaadu nahi:** dheema network, badi list (virtualization chahiye), ya galat jagah rakhi state ko compiler theek nahi karta. **Pehle naapo** (Profiler).`],
  code:{demo:false, src:`// Tum likhte ho: saada code, koi useMemo/useCallback nahi
function ProductList({ products, onAdd }) {
  const sorted = [...products].sort((a, b) => a.price - b.price);
  return (
    <ul>
      {sorted.map((p) => (
        <li key={p.id}>
          {p.name} Rs {p.price}
          <button type="button" onClick={() => onAdd(p.id)}>Add</button>
        </li>
      ))}
    </ul>
  );
}

// vite.config.js  (@vitejs/plugin-react v6)
// npm i -D babel-plugin-react-compiler @rolldown/plugin-babel
import { defineConfig } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

export default defineConfig({
  plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
});

// next.config.ts
// npm i -D babel-plugin-react-compiler
// const nextConfig = { reactCompiler: true };
// export default nextConfig;`, note:`Ye do alag files hain, ek jagah dikhayi gayi. Build ke baad DevTools me [[ProductList]] ke saath Memo nishaan dekho. Compiler [[sorted]] ko tabhi dobara banata hai jab [[products]] badle.`},
  mistakes:[
    `Compiler lagate hi **saare [[useMemo]]/[[useCallback]] bina test** ke mita dena. Pehle chalao, profile karo, phir dheere hatao.`,
    `Props ya state ko **seedha mutate** karna ([[products.sort()]]) aur sochna compiler sambhal lega. Copy banao ([[[...products].sort()]]) aur ESLint ki chetavni theek karo.`],
  quiz:[
    {q:`React Compiler kab aur kya karta hai?`, a:`**Build ke waqt** component aur hooks me **memoization** jod deta hai, taaki faltu re-render aur dobara hisaab na ho.`},
    {q:`Compiler ke liye code me kya zaroori hai?`, a:`**Rules of React:** pure render, mutation nahi, Hooks ke niyam. ESLint plugin se galtiyan pakdo.`}],
  recap:`React Compiler 1.0 = build par automatic memoization. Next me [[reactCompiler: true]], Vite me preset + babel plugin. Rules of React maano. Manual memo ab kam, par andha-dhundh mat mitao.`,
  can:[`Next.js ya Vite project me React Compiler chalu kar sakte ho aur DevTools se jaanch sakte ho.`, `Bata sakte ho compiler kya theek karta hai aur kya nahi.`]},

{ i:14, slug:'use-hook-suspense-data', icon:'history', title:'use() aur Suspense ke saath data fetching',
  hook:`Dhaba par **token** milta hai. Token (promise) haath me hai, khana abhi nahi. Tum table par **"ban raha hai"** ka board dekhte ho (Suspense fallback). Khana aaya to seedha plate me. Kuch bigda to manager aata hai (Error Boundary). [[use()]] se component bolta hai: **"is token ka khana do"** — aur jab tak na aaye, React khud rukta hai. Na [[useEffect]], na [[isLoading]].`,
  points:[
    `**[[use()]] kya hai (React 19):** render ke andar kisi **promise** ya **context** ki value padhna. [[const user = use(userPromise);]]. Promise baaki ho to component **suspend** hota hai.`,
    `**[[<Suspense>]]:** [[<Suspense fallback={<p>Load ho raha...</p>}><User /></Suspense>]]. Andar kuch suspend hua to fallback dikhta hai, ready hote hi asli UI.`,
    `**Galti:** promise **reject** hua to nazdeeki **Error Boundary** pakadta hai. [[use()]] ko [[try/catch]] ke andar mat rakho.`,
    `**Hooks se fark:** [[use()]] ko **[[if]] aur loop ke andar** bula sakte ho. Par sirf component ya custom hook ke andar. [[use(ThemeContext)]] bhi chalta hai, shart ke saath bhi.`,
    `**Sabse bada phanda:** render ke andar **naya promise** banana ([[use(fetch(url))]]). Har render par naya promise → baar-baar fallback/request. Promise **cache** hona chahiye: module-level [[Map]], library (TanStack Query, framework), ya parent/Server Component se prop.`,
    `**Server → Client (Next.js):** Server Component [[const postsPromise = getPosts();]] bina [[await]] ke banaye aur Client Component ko prop de; wahan [[use(postsPromise)]]. Page turant jaata hai, data **stream** hota hai.`,
    `**Waterfall:** parent suspend hota hai to bachche baad me shuru hote hain. Requests **pehle shuru** karo (promise banao), baad me [[use()]] karo. Alag [[Suspense]] se hisse alag-alag aate hain.`,
    `**Update par purana UI rakho:** naya data mangwana ho to [[startTransition(() => setId(2))]] — poora fallback dobara nahi chamakta, purana dikhta rehta hai jab tak naya ready na ho.`,
    `**Suspense kisko pakadta hai:** [[use()]], [[lazy()]], Server Components, aur Suspense-wali libraries ko. [[useEffect]] ke andar wala fetch **nahi** pakadta.`,
    `**Asli app me:** haath ka cache seekhne ke liye theek. Production me cache, retry, refetch ke liye **TanStack Query** ([[useSuspenseQuery]]) ya framework ka data layer lo.`],
  code:{demo:false, src:`import { Component, Suspense, use, useState, useTransition } from "react";

// Ek id ka promise ek hi baar: cache
const cache = new Map();
function getUser(id) {
  if (!cache.has(id)) {
    cache.set(
      id,
      fetch("https://jsonplaceholder.typicode.com/users/" + id).then((res) => {
        if (!res.ok) throw new Error("User nahi mila");
        return res.json();
      })
    );
  }
  return cache.get(id);
}

function UserCard({ id }) {
  const user = use(getUser(id));          // ready hone tak suspend
  return <p>{user.name}</p>;
}

class ErrorBox extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed
      ? <p role="alert">Kuch gadbad hui</p>
      : this.props.children;
  }
}

export default function App() {
  const [id, setId] = useState(1);
  const [isPending, startTransition] = useTransition();

  return (
    <>
      <button type="button" onClick={() => startTransition(() => setId(id + 1))}>
        Agla user
      </button>
      <ErrorBox>
        <Suspense fallback={<p>Load ho raha...</p>}>
          <div style={{ opacity: isPending ? 0.5 : 1 }}>
            <UserCard id={id} />
          </div>
        </Suspense>
      </ErrorBox>
    </>
  );
}`, note:`Pehli baar fallback dikhta hai. "Agla user" par fallback **nahi** aata; purana naam halka hokar rukta hai, phir naya. [[cache]] hata do to request baar-baar jaati dikhegi.`},
  mistakes:[
    `Render me **har baar naya promise** banana aur [[use()]] me dena. Cache karo ya bahar se prop me lo.`,
    `[[Suspense]] lagaya par **Error Boundary bhool gaye** — request fail hui to poora tree gir sakta hai. Dono saath rakho.`],
  quiz:[
    {q:`[[use()]] aur [[useEffect]] wale fetch me kya fark?`, a:`[[use()]] render me promise padhta hai; loading [[Suspense]] aur error **Error Boundary** sambhalte hain. Effect wale tareeke me state, race condition sab khud.`},
    {q:`Promise render ke andar kyun nahi banana?`, a:`Har render par **naya promise** → React use phir se intezaar karta hai, fallback aur request dohrate hain. Same id ka **cached** promise do.`}],
  recap:`[[use(promise)]] suspend karta hai; [[Suspense]] loading, Error Boundary galti. Promise cache karo, requests pehle shuru karo, update ke liye [[startTransition]]. Server se promise prop me bhej kar stream kar sakte ho.`,
  can:[`[[use()]] + [[Suspense]] + Error Boundary se data screen bana sakte ho.`, `Uncached promise aur waterfall ke phande pehchaan sakte ho.`]},

{ i:15, slug:'activity-and-useeffectevent', icon:'eye', title:'React 19.2 — <Activity> aur useEffectEvent',
  hook:`Sarkari form bharte hue chai lene gaye. Form **folder me band** karke rakh diya (dikh nahi raha), par likha hua **wahi ka wahi**. Ye [[<Activity>]] hai. Aur socho chowkidaar ko ghanti bajne par **aaj ka** menu batana hai, par menu badalne par **naya chowkidaar** rakhna bewakoofi hai. Effect ke andar "taaza value padho par is wajah se dobara mat chalo" — ye [[useEffectEvent]] hai.`,
  points:[
    `**[[<Activity>]] (19.2):** [[<Activity mode={open ? "visible" : "hidden"}><Filters /></Activity>]]. Hidden me UI [[display: none]] hota hai, par **state aur DOM bache** rehte hain.`,
    `**Effects ka kya:** hidden hote hi andar ke **Effects cleanup** ho jaate hain (subscription, timer band); wapas visible par **dobara chalte** hain. Isliye Effect ka cleanup sahi likhna zaroori.`,
    `**[[{open && <X />}]] se fark:** wo component **hata** deta hai (state gayi). Activity **chhupata** hai (state bachi). Tabs, sidebar, "wapas jao" me filled form — Activity; kabhi-kabhi dikhne wala modal — normal condition.`,
    `**Pehle se tayyari:** hidden Activity ka content **kam priority** par render hota hai, to agla tab khulte hi tez. Video/audio apne aap **nahi rukte** — [[useLayoutEffect]] ke cleanup me [[pause()]] karo.`,
    `**[[useEffectEvent]] ki samasya:** chat room se judne wala Effect [[theme]] bhi padhta hai (notification ka rang). [[theme]] dependency me → theme badalte hi **reconnect**. Hatao → **purani** value (stale).`,
    `**Hal:** [[const onConnected = useEffectEvent(() => notify(theme));]] phir Effect me [[onConnected()]]. Ye hamesha **taaza** props/state padhta hai aur Effect ko dobara nahi chalata. Dependency me sirf [[roomId]].`,
    `**Niyam 1:** Effect Event ko **sirf Effect ke andar se** bulao (ya doosre Effect Event se). Render me ya [[onClick]] me nahi.`,
    `**Niyam 2:** ise kisi **component ya hook ko pass mat karo**, aur dependency array me **mat daalo**.`,
    `**Niyam 3:** lint chup karane ke liye nahi. Jo badalne par **Effect dobara chalna chahiye** (jaise [[roomId]]), wo dependency hi rahega.`,
    `**Version:** dono **React 19.2+** me. [[eslint-plugin-react-hooks]] naya rakho taaki wo Effect Event ko samjhe.`],
  code:{demo:false, src:`import { Activity, useEffect, useEffectEvent, useState } from "react";

// Naqli chat connection
function connect(roomId, onReady) {
  console.log("judne lage:", roomId);
  const timer = setTimeout(onReady, 500);
  return () => {
    clearTimeout(timer);
    console.log("alag hue:", roomId);
  };
}

function Room({ roomId, theme }) {
  const [status, setStatus] = useState("jud rahe...");
  const onReady = useEffectEvent(() => {
    setStatus("jude (" + theme + " theme)");   // theme hamesha taaza
  });

  useEffect(() => connect(roomId, () => onReady()), [roomId]);  // theme nahi

  return (
    <label>
      {status}
      <textarea placeholder={"Message in " + roomId} />
    </label>
  );
}

export default function App() {
  const [open, setOpen] = useState(true);
  const [theme, setTheme] = useState("light");

  return (
    <>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        Chat
      </button>
      <button type="button" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Theme
      </button>
      <Activity mode={open ? "visible" : "hidden"}>
        <Room roomId="general" theme={theme} />
      </Activity>
    </>
  );
}`, note:`Kuch likho, Chat band karke kholo: likha hua **bacha** hai, console me "alag hue" aur phir "judne lage". Theme badalne par **reconnect nahi** hota.`},
  mistakes:[
    `[[useEffectEvent]] ko har dependency hatane ka **shortcut** banana. Jis value par Effect ko dobara judna chahiye wo Effect Event me chhupai to bug aayega.`,
    `Sochna ki hidden [[<Activity>]] ke Effects chalte rehte hain. Wo **cleanup** ho jaate hain; aur video/audio ko tumhe khud rokna padta hai.`],
  quiz:[
    {q:`[[<Activity mode="hidden">]] aur [[&&]] se hatane me fark?`, a:`Activity **state aur DOM bachata** hai, Effects band karta hai. [[&&]] component **unmount** karta hai, state chali jaati hai.`},
    {q:`[[useEffectEvent]] kab lagate ho?`, a:`Jab Effect ke andar koi logic **taaza value padhe** par uske badalne par Effect **dobara na chale**. Sirf Effect se bulao, pass ya dependency nahi.`}],
  recap:`[[<Activity>]] chhupata hai par yaad rakhta hai; Effects cleanup hote hain. [[useEffectEvent]] Effect ka "taaza padhne wala" hissa alag karta hai. Dono React 19.2+.`,
  can:[`Tabs/sidebar ki state [[<Activity>]] se bacha sakte ho.`, `Stale value aur faltu reconnect ko [[useEffectEvent]] se sahi theek kar sakte ho.`]},
];

// Stage 1.5 · Chapter c1-5-3 (React Patterns & Architecture) · topics 8-10
module.exports = [
{ i:8, slug:'react-performance', icon:'activity', title:'React performance — Profiler, flamegraph, wasted renders, virtualization',
  hook:`Tum doctor ke paas jaate ho aur kehte ho \"mujhe kamzori lagti hai.\" Achha doctor **seedha dawa nahi likhta** — pehle **jaanch** karta hai: BP, khoon ki report, X-ray. Jaanch se pata chalta hai **asli bimari** kya hai. **Performance me bhi yahi niyam hai:** \"app slow hai\" sunkar har component par [[memo]] chhidak dena **bina jaanch ke dawa** hai. Pehle **Profiler** se dekho **kaun sa component, kitni der, kyun** render hua. Phir ek aur kahani: kirana dukaan me **10,000 saaman** hai, par grahak ek baar me sirf **counter ke saamne wali shelf** dekh sakta hai. Dukaandaar **sirf wahi shelf sajata** hai, baaki godown me rakhta hai. **List ke liye ye virtualization hai.** Is topic me **naapna, samajhna aur sahi dawa** — teeno seekhenge.`,
  points:[
    `**Pehla niyam — pehle naapo, phir sudharo:** \"mujhe lagta hai ye slow hai\" **andaaza** hai, naap nahi. Pehle **asli lakshan** dekho: typing me **atakna**, scroll me **jhatke**, click ke baad der se jawab. (Ise browser **INP — Interaction to Next Paint** me naapta hai; Stage 1.6 me aayega.) Bina naape optimize karna **kaam badhata hai, code bigadta hai**, aur asli samasya wahin ki wahin.`,
    `**Slowness ke teen alag kaaran (alag ilaaj):** (1) **Render dheema** — bahut saare/bhaari components baar-baar chal rahe hain, ya render me **bhaari calculation**. (2) **DOM bhaari** — hazaaron nodes (10,000 row ki list). (3) **Network/bundle bada** — page der se aata hai (Code splitting topic). Pehchaanna zaroori hai ki kaun sa hai.`,
    `**React DevTools Profiler (tumhara stethoscope):** DevTools → **Profiler** tab → **Record** dabao → app me wo kaam karo jo slow lagta hai (jaise search me type karna) → **Stop**. Ab har **commit** (screen ke ek update) ki report milti hai. Dev server par bhi dekh sakte ho, par **numbers bade** aate hain ( [[StrictMode]] ka double render, dev ka extra kaam ). Final naap **production jaise build** par karo ([[npm run build]] + [[npm run preview]]; production me profiling ke liye alag setup lag sakta hai — verify karo).`,
    `**Profiler ke teen chitra:** (1) **Flamegraph** — har component ek patti; **chaudai/rang = render me lagi der**; **bhoora (grey) = is commit me render hi nahi hua.** (2) **Ranked chart** — sabse **mehnge** component upar. (3) Upar ki **commit bars** — har bar ek update; lambi/peeli bar = bhaari commit. Pehle ranked chart se **sabse mehnga** dhundo, phir flamegraph se dekho kaun uska **parent** hai.`,
    `**\"Why did this render?\":** Profiler ki Settings (gear) → **\"Record why each component rendered while profiling\"** chalu karo. Ab har component ke saath likha milta hai: **\"Props changed: onDelete\"**, **\"Hooks changed\"**, **\"Parent rendered\"**, **\"Context changed\"**. Ye batata hai ki [[memo]] kyun nahi chal raha — jaise \"Props changed\" me tumhara inline function hota hai.`,
    `**[[<Profiler>]] component (code se naapna):** [[<Profiler id=\"List\" onRender={(id, phase, actualDuration) => console.log(id, phase, actualDuration)}>...</Profiler>]]. [[phase]] = \"mount\" ya \"update\"; [[actualDuration]] = us commit me us tukde ke render ka time (ms). Ye **extra bojh** daalta hai aur production build me aam taur par **band** hota hai (verify). Zyadatar kaam DevTools se chal jaata hai.`,
    `**Wasted render kya hai:** component **render hua par output wahi** nikla — kaam bekaar gaya. Ye React me **bilkul normal** hai (parent render → bachche render), aur **tab tak chinta nahi** jab tak render **saste** hain. Dikkat tab jab render **bhaari ya bahut baar** ho. Pehchan: Profiler me wo component baar-baar aaye aur **\"Parent rendered\"** likha ho; ya DevTools Settings me **\"Highlight updates when components render\"** se chamakta dikhe.`,
    `**Sudhar ki seedhi (is order me):** (1) **State neeche le jao** — jo state sirf ek hisse ko chahiye, wahin rakho. (2) **[[children]]/slots trick** — state wale wrapper ke [[children]] parent se aayein. (3) **Bhaari kaam render se hatao** — [[useMemo]] ya state ko is tarah baanto ki hisaab kam ho. (4) **[[memo]] + [[useCallback]] + [[useMemo]]** ka chain. (5) **Context baanto.** (6) **[[useTransition]]/[[useDeferredValue]]** — typing turant, bhaari list baad me. (7) **Lists:** sthir [[key]], pagination ya **virtualization.** (8) **Code splitting** aur images ka lazy loading. (9) **React Compiler** (verify). **Upar ke upaay sasta aur saaf; [[memo]] aakhir me.**`,
    `**Virtualization (windowing):** 10,000 rows ko DOM me daalna = 10,000 nodes = bhaari. **Idea:** user ko ek baar me sirf ~15-20 rows dikhti hain, to **sirf wahi rows DOM me** banao; scroll par badlo. **Hisaab:** list ek **fixed oonchai wale dabbe** me, andar ek **bada khaali jagah** ([[items.length × rowHeight]]) taaki scrollbar sahi ho; [[start = floor(scrollTop / rowHeight)]]; sirf [[items.slice(start, start + dikhne_wali)]] banao aur unhe [[top = index × rowHeight]] par rakho. **Overscan** (upar-neeche 2-3 extra rows) se jhalak nahi aati.`,
    `**Asli project me library lo:** **react-window** (halki), **TanStack Virtual** (headless, bahut lachila), **react-virtuoso** (variable height aasaan). Inki **API version ke saath badalti** hai (react-window ka naya version purane se alag hai) — docs dekhkar likho. Variable-height rows me khud hisaab mushkil hota hai, isliye library behtar.`,
    `**Virtualization ki keemat:** (1) browser ka **Ctrl+F** sirf dikhne wali rows me dhundhega. (2) **Screen reader** ko list ki poori lambai nahi pata chalti (ARIA se bataani padti: [[aria-rowcount]], [[aria-setsize]], [[aria-posinset]]). (3) Row hatne par uska **focus/state** chala jaata hai. (4) Variable height ka hisaab. Isliye **pehle pagination/\"aur dikhao\"** socho — sasta aur accessible. Kuch maamlo me CSS [[content-visibility: auto]] (browser offscreen hissa chhod deta hai) bhi madad karta hai (support verify).`,
    `**Aam bhaari kaaran:** render me **bada array [[sort/filter]]** har baar; bina key ya galat key ki lambi list; ek **bahut upar wali state** jo har akshar par poora page render kare; ek hi bada Context; bade images; [[useEffect]] me [[setState]] ki **zanjeer** (state → effect → state, extra render). Aur ek: **StrictMode ka double render** sirf dev me hai — use production ki slowness mat samjho.`,
    `**Sudhar ke baad dobara naapo:** wahi Profiler recording, wahi kaam — pehle/baad ka **commit time**. DevTools Performance me **CPU 4x slowdown** se sasta phone jaisa dekho. Phir bhi fark nahi to [[memo]] hata do (kharcha hai). **Zubani jawab:** \"Main pehle Profiler se naapta hoon, kaaran dhundhta hoon (wasted render, bhaari calc, bhaari DOM, bada bundle), phir sabse sasta upaay lagata hoon — state neeche, [[children]], [[memo]] — aur lambi list ke liye pagination ya virtualization.\"`],
  code:{demo:false, src:`import { Profiler, useState } from "react";

const ROW_H = 40;        // har row ki oonchai (px) — fixed
const VIEW_H = 400;      // dikhne wali khidki ki oonchai
const OVERSCAN = 3;      // upar-neeche thodi extra rows (jhalak se bachne ko)

// Virtualization ka bunyadi vichaar (asli project me react-window / TanStack Virtual lo)
function VirtualList({ items }) {
  const [scrollTop, setScrollTop] = useState(0);

  const start = Math.max(0, Math.floor(scrollTop / ROW_H) - OVERSCAN);
  const count = Math.ceil(VIEW_H / ROW_H) + OVERSCAN * 2;
  const visible = items.slice(start, Math.min(items.length, start + count));

  return (
    <div
      style={{ height: VIEW_H, overflowY: "auto" }}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      tabIndex={0}
      role="list"
      aria-label="Lambi list"
    >
      {/* poori list jitni oonchi jagah: scrollbar sahi dikhe */}
      <div style={{ height: items.length * ROW_H, position: "relative" }}>
        {visible.map((item, i) => (
          <div
            key={item.id}
            role="listitem"
            style={{ position: "absolute", top: (start + i) * ROW_H, left: 0, right: 0, height: ROW_H }}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
}

const data = Array.from({ length: 10000 }, (_, i) => ({ id: i, name: "Item number " + i }));

function App() {
  return (
    // Profiler: har update par kitne ms lage, console me
    <Profiler
      id="VirtualList"
      onRender={(id, phase, actualDuration) =>
        console.log(id, phase, actualDuration.toFixed(1) + " ms")
      }
    >
      <VirtualList items={data} />
    </Profiler>
  );
}
// 10,000 items hone par bhi DOM me sirf ~20 rows hoti hain.`, note:`DevTools → Elements me dekho: 10,000 nahi, sirf kuch rows [[div]] hain. Scroll karte hi [[start]] badalta hai aur wahi rows naye data se bhar jaati hain.`},
  mistakes:[
    `**Bina naape optimize karna** — har jagah [[memo]]/[[useMemo]] chhidakna, ya dev build ke numbers dekhkar ghabra jaana. Pehle Profiler se kaaran dhundho (production-jaise build par), sabse sasta upaay lagao (state neeche, [[children]]), phir dobara naapo.`,
    `**Hazaaron rows seedha render karna** (ya har render par bade array ka [[sort]]/[[filter]] karna, ya list me index key) aur phir [[memo]] se chhupane ki koshish. Asli ilaaj: **pagination ya virtualization**, hisaab [[useMemo]] me, aur sthir [[key]]. Virtualization me [[Ctrl+F]] aur screen-reader ki kami ka bhi dhyan rakho.`],
  quiz:[
    {q:`Profiler me flamegraph aur ranked chart se kya dekhte hain? \"Why did this render?\" kya batata hai?`, a:`**Flamegraph:** har component ki patti — chaudai/rang = render time, bhoora = render nahi hua. **Ranked chart:** sabse mehnge component upar. **Why did this render?** batata hai kaaran — Props/Hooks/Context changed ya Parent rendered, jisse samajh aata hai [[memo]] kyun nahi chala.`},
    {q:`Virtualization kya hai aur iski keemat kya hai? Pehle kya try karna chahiye?`, a:`Hazaaron rows me se sirf **dikhne wali (~20) rows DOM me** banana, scroll par badalna. Keemat: Ctrl+F, screen reader (ARIA batani padti), focus/state, variable height ki mushkil. Pehle **pagination / \"aur dikhao\"** aur sasta upaay (state neeche, [[useMemo]]) try karo.`}],
  recap:`Pehle naapo (Profiler: flamegraph, ranked, why-did-this-render), kaaran pehchano (render / DOM / bundle), sabse sasta upaay pehle (state neeche, [[children]], [[useMemo]], [[memo]] chain), lambi list ke liye pagination ya virtualization, aur baad me dobara naapo.`,
  can:[`Profiler se recording karke sabse mehnga component aur uska kaaran dhundh sakte ho.`, `Virtualization ka idea ([[scrollTop]], [[start]], overscan) samjha sakte ho aur uski keemat bata sakte ho.`]},

{ i:9, slug:'feature-folder-structure', icon:'layout', title:'Feature folder structure — /features/auth, /features/products, shared/',
  hook:`**Chandni Chowk** jaise bazaar ko socho. **Kapde ki gali** me kapde ki saari dukaanein saath hain, **mithai ki gali** me mithai ki, **sone ki gali** me sarafa. Agar tum **kurta** khareedne aaye ho to **ek hi gali** me ghoomte ho. Ab ulta socho: sabhi **dukaanon ke darwaze ek gali me, sabhi gaddi ek me, sabhi tarazu ek me** — kurta khareedne ke liye **teen gali** ghoomna padega. **Chhote app me ye dikkat nahi dikhti**, par jab app bada hota hai, [[components/]] folder me 80 files aur ek hi feature ki 6 files 6 folders me bikhri — **kuch badalna ho to har jagah bhaago.** **Feature folders bazaar ki galiyaan hain:** ek feature ki saari cheezein **ek jagah**, aur beech ki **common sadak, bijli, paani** (shared) alag. Aao dekhein kaise.`,
  points:[
    `**Samasya:** shuru me [[components/]], [[hooks/]], [[pages/]], [[utils/]] theek chalta hai. App badhne par: [[components/]] me 80 files; **\"login\" badalne** ke liye [[components/]], [[hooks/]], [[api/]], [[utils/]], [[styles/]] sab me jaana; naya developer **kuch dhundh nahi paata.** Folder structure ka kaam: **jo cheezein saath badalti hain wo saath rahein.**`,
    `**Do tareeke:** (1) **Type-based (parat ke hisaab se):** [[components/]], [[hooks/]], [[services/]] — sab features ki ek jaisi cheezein ek jagah. (2) **Feature-based (kaam ke hisaab se):** [[features/auth/]], [[features/notes/]] — ek kaam ki saari cheezein (component, hook, api, test) ek folder me. Bade app me doosra tareeka zyada saaf rehta hai; chhote me pehla bhi theek.`,
    `**Ek feature ke andar kya:** [[components/]] (us feature ke UI), [[hooks/]], [[api/]] (server/storage se baat), [[utils/]] ya [[schema.js]] (Zod), aur ek [[index.js]] (**public API**). Zaroori nahi ki har feature me sab ho — jo chahiye wahi banao.`,
    `**[[shared/]] (ya [[common/]]):** wo cheezein jo **kai features** use karein — [[Button]], [[Modal]], [[Input]], [[useDebounce]], [[useLocalStorage]], [[lib/]] (api client, helper). **Niyam:** shared me **kisi feature ka gyaan nahi** hona chahiye ([[Button]] ko \"cart\" ya \"notes\" ke baare me nahi pata). Warna wo shared nahi, us feature ka hissa hai.`,
    `**[[app/]] aur [[pages/]]:** [[app/]] me poore app ka dhaancha — [[App.jsx]], **providers ek jagah** ([[AuthProvider]], [[ThemeProvider]]), baad me router/store. [[pages/]] (ya [[routes/]]) me **patle screens** jo **features ko jodte** hain: [[NotesPage]] = [[features/notes]] + [[features/auth]] ke tukde. Page me bhaari logic nahi — logic feature me.`,
    `**Nirbharta ki disha (dependency rule):** ek hi taraf ka teer — **[[shared]] ← [[features]] ← [[app/pages]].** (1) [[shared]] **kisi feature ko import nahi** karta. (2) Ek [[feature]] **doosre feature ko seedha import nahi** karta — unhe **page/app level par jodo.** (3) [[app/pages]] sab ko import kar sakta hai. Isse **gol-chakkar imports (circular)** nahi bante. Is niyam ko ESLint se pakka kar sakte ho ([[eslint-plugin-boundaries]] ya [[import/no-restricted-paths]]; verify).`,
    `**Public API ([[index.js]]):** feature ke [[index.js]] me **sirf wahi export** karo jo bahar chahiye — [[export { LoginForm } from \"./components/LoginForm\";]] [[export { useAuth } from \"./hooks/useAuth\";]]. Dusre [[\"@/features/auth\"]] se import karenge, [[\"@/features/auth/components/LoginForm\"]] (andar ghuskar) se nahi. Fayda: feature ke **andar ka fer-badal bahar nahi tootta.** Dhyan: bahut bade barrel ([[index.js]]) dev-server ko dheema/tree-shaking ko kamzor kar sakte hain — chhote rakho.`,
    `**Colocation (saath rakho):** jo cheez saath badalti hai saath rakho — [[NoteCard/NoteCard.jsx]], [[NoteCard.module.css]], [[NoteCard.test.jsx]] **ek folder me.** Feature ke hook ko feature ke andar, sirf ek component ka helper us component ke paas. **Shared me tabhi daalo jab 2-3 jagah use ho.**`,
    `**Import path saaf rakho (alias):** [[../../../../shared/Button]] likhna dukhad hai. Vite me [[resolve.alias]] ( [[\"@\"]] → [[src]] ) aur editor ke liye [[jsconfig.json]] ke [[paths]]: [[import { Button } from \"@/shared/components/Button\";]]. Asaan padhna, file hilane par toot-ta nahi.`,
    `**Kab shuru karein:** pehle ek simple structure rakho. Jab **2-3 saaf kaam (auth, notes, billing)** dikhein aur [[components/]] bhari lage, tab feature folders. **Pehle se bahut folders (over-engineering)** bhi galat hai — khaali folders aur [[utils/]] ka \"kabaad ka dabba.\" Naam: folder chhote aur ek jaise, component file [[PascalCase]], ek file me ek component, hooks [[useXyz.js]].`,
    `**Kaun si cheez kahan:** feature ka **context/provider** us feature ke andar ([[features/auth/hooks/useAuth.js]]). Poore app ka store [[app/]] me. API calls [[features/x/api/]]. **Ek maanya example:** \"bulletproof-react\" naam ka open-source repo feature-based structure ka lokpriya udaharan hai (dekhne se pehle verify karo). Next.js/React Router ke apne file-based niyam aage aayenge.`],
  code:{demo:false, src:`// Folder naksha (ek chhota Notes app)
src/
  app/
    App.jsx
    providers.jsx            // AuthProvider, ThemeProvider ek jagah
  features/
    auth/
      components/LoginForm.jsx
      hooks/useAuth.js
      api/authApi.js
      schema.js              // Zod
      index.js               // PUBLIC API
    notes/
      components/NoteCard/NoteCard.jsx
      components/NoteCard/NoteCard.module.css
      components/NoteList.jsx
      hooks/useNotes.js
      api/notesApi.js
      index.js
    theme/
      ThemeProvider.jsx
      index.js
  shared/
    components/Button.jsx
    components/Modal.jsx
    hooks/useDebounce.js
    lib/storage.js
  pages/
    NotesPage.jsx            // features ko jodta hai
    LoginPage.jsx
  main.jsx

// features/auth/index.js — sirf wahi jo bahar chahiye
export { LoginForm } from "./components/LoginForm";
export { AuthProvider, useAuth } from "./hooks/useAuth";

// pages/NotesPage.jsx
import { useAuth } from "@/features/auth";            // sahi: public API se
import { NoteList } from "@/features/notes";
import { Button } from "@/shared/components/Button";
// import { LoginForm } from "@/features/auth/components/LoginForm";   // galat: andar ghuskar

// vite.config.js — "@" ka matlab src
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
});

// jsconfig.json (editor ko batane ke liye)
// { "compilerOptions": { "baseUrl": ".", "paths": { "@/*": ["src/*"] } } }`, note:`[[shared]] kisi feature ko import nahi karta; [[features/notes]] seedha [[features/auth]] ko nahi chhoota — dono [[pages/NotesPage]] par jud-te hain. Andar ke fer-badal [[index.js]] ke peeche surakshit rehte hain.`},
  mistakes:[
    `**Pehle se over-engineering:** 5 component ke app me 12 folder, khaali [[hooks/]] aur [[utils/]] me sab kuch ka kabaad. Structure **zaroorat se** badhao: pehle simple, phir jab saaf kaam dikhein tab feature folders; [[shared]] me tabhi daalo jab 2-3 jagah use ho.`,
    `**Features ka aapas me (ya [[shared]] ka feature me) import:** [[features/notes]] se [[features/auth/components/...]] seedha, ya [[shared/Button]] ka [[features/cart]] import karna. Gol-chakkar import ([[undefined]] aane ka kaaran) ban jaate hain. Dhaara ek taraf: [[shared]] ← [[features]] ← [[app/pages]]; features ko page par jodo; [[index.js]] se hi import.`],
  quiz:[
    {q:`Type-based aur feature-based structure me kya farak hai? Kab kaun sa?`, a:`**Type-based:** [[components/]], [[hooks/]] — parat ke hisaab. **Feature-based:** [[features/auth/]] — ek kaam ki saari cheezein ek jagah. Chhote app me simple/type-based chalta hai; jab 2-3 saaf kaam (auth, notes) aur bhari [[components/]] ho tab feature-based.`},
    {q:`Dependency rule kya hai aur feature ka [[index.js]] (public API) kyun?`, a:`[[shared]] ← [[features]] ← [[app/pages]]: shared kisi feature ko, aur feature doosre feature ko seedha import nahi karta (page par jodo) — circular imports se bachav. [[index.js]] me sirf bahar ke liye export hota hai, to feature ka andar badalne se bahar kuch nahi tootta.`}],
  recap:`Feature folders = ek kaam ki saari cheezein ek jagah ([[features/auth]]), common cheezein [[shared]], dhaancha [[app]], patle [[pages]]. Teer ek taraf ([[shared]] ← [[features]] ← [[pages]]), [[index.js]] public API, colocation, [[@]] alias; zaroorat par hi badhao.`,
  can:[`Ek app ke liye [[features]]/[[shared]]/[[app]]/[[pages]] ka naksha bana sakte ho aur [[@]] alias laga sakte ho.`, `Dependency rule aur public API ([[index.js]]) ka kaaran samjha sakte ho.`]},

{ i:10, slug:'react-hook-form', icon:'clipboard', title:'react-hook-form — register, handleSubmit, errors, watch, setValue, Controller',
  hook:`Sarkari **admission form** ka counter yaad karo. Ek tareeka: tum **har akshar likhte ho aur clerk har akshar par poora form dobara jaanchta hai** — \"naam likha? theek. ab ek aur akshar? phir se poora form dekhta hoon.\" Bahut **thakaane wala aur dheema.** Doosra tareeka: tum **aaram se poora form bharte ho**, aur **submit counter par clerk ek baar jaanchta hai** — galti ho to **sirf wahi khana** laal nishaan se dikhata hai. **react-hook-form (RHF) doosre tareeke wala clerk hai.** Pichhle chapter me tumne [[useState]] se form banaya tha — har field ka state, har akshar par poora form dobara render, aur galtiyon ka haath se hisaab. RHF ye sab **kam code** aur **kam re-render** me karta hai. Aaj React ki **sabse lokpriya form library** ka poora upyog.`,
  points:[
    `**Haath ke form ki dikkat:** har field ke liye [[useState]], har ek ke liye [[onChange]], galtiyon ke liye alag state, aur har akshar par **poora form dobara render.** 10 field ka form = bahut saara dohrata code. (Controlled vs uncontrolled topic yaad karo.)`,
    `**RHF ka vichaar:** inputs **uncontrolled** rehte hain — value **browser ke DOM me** rehti hai, RHF use [[ref]] se padhta hai. Tum har akshar par state nahi badalte, isliye **poora form re-render nahi hota** — tez. Install: [[npm i react-hook-form]] (v7; naye version me kuch badla ho to docs verify karo).`,
    `**[[useForm()]]:** [[const { register, handleSubmit, formState: { errors }, watch, setValue, reset, control } = useForm({ defaultValues: {...}, mode: \"onTouched\" });]]. **[[defaultValues]] hamesha do** — har field ka shuruaati roop (khaali string). Isse [[reset]] aur [[watch]] sahi chalte hain aur \"uncontrolled se controlled\" ki chetavani nahi aati.`,
    `**[[register]]:** [[<input {...register(\"email\", { required: \"Email zaroori hai\" })} />]]. [[register(\"naam\")]] ek object deta hai ([[name]], [[onChange]], [[onBlur]], [[ref]]) jise **spread** karte hain. Ye input ko RHF se jodta hai. **Naam wahi hona chahiye** jo submit ke data me key banega ([[email]] → [[data.email]]).`,
    `**Niyam (rules):** [[required]], [[minLength]]/[[maxLength]] ([[{ value: 8, message: \"...\" }]]), [[min]]/[[max]], [[pattern]] ([[{ value: /regex/, message }]]), aur **[[validate]]** — apna function jo [[true]] ya **galti ka message (string)** return kare: [[validate: (v) => v === watch(\"password\") || \"Password match nahi karte\"]]. Number input ke liye [[valueAsNumber: true]].`,
    `**[[handleSubmit]]:** [[<form onSubmit={handleSubmit(onSubmit)} noValidate>]]. [[onSubmit(data)]] **sirf tab** chalta hai jab sab niyam paas hon, aur [[data]] ek saaf object hota hai. Ye apne aap [[preventDefault]] karta hai. [[onSubmit]] **async** ho sakta hai — tab [[formState.isSubmitting]] chalte waqt [[true]] rehta hai (button disable karne ke kaam ka). **[[noValidate]]** lagao taaki browser ke bubble ki jagah **tumhare** message dikhein.`,
    `**Galtiyan dikhana:** [[{errors.email && <p role=\"alert\">{errors.email.message}</p>}]]. Input par [[aria-invalid={!!errors.email}]] aur [[label htmlFor]]/[[id]] (Accessible forms yaad karo). Submit galat hone par RHF **pehle galat field par focus** bhi le jaata hai. **[[mode]]:** [[onSubmit]] (default), [[onBlur]], [[onChange]], [[onTouched]] (pehli baar chhodne par, phir har badlav par), [[all]]. **[[onTouched]]** aksar achha anubhav deta hai.`,
    `**[[watch]], [[getValues]], [[useWatch]]:** [[watch(\"country\")]] us field ki value deta hai aur **badalne par component re-render** karta hai (dependent field ke liye: country → state). [[getValues(\"x\")]] **bina subscribe** kiye abhi ki value (re-render nahi). [[useWatch({ control, name })]] ko **chhote child me** lagao taaki sirf wahi render ho. Upar ke component me [[watch()]] (sab) lagana poore form ko render karata hai.`,
    `**[[setValue]], [[reset]], [[setError]], [[trigger]]:** [[setValue(\"x\", val, { shouldValidate: true })]] — code se value badlo. [[reset(values)]] — form ko naye/shuruaati values par lao (**edit form** me purana note bharne ke liye). [[setError(\"email\", { type: \"server\", message: \"Ye email pehle se hai\" })]] — **server ki galti** field par dikhao. [[trigger()]] — turant jaancho.`,
    `**[[Controller]] — jab input \"normal\" na ho:** kuch components (react-select, date picker, star rating, kuch UI libraries) [[ref]] wala asli input nahi dete, bas [[value]]/[[onChange]] lete hain. Wahan [[<Controller name=\"rating\" control={control} render={({ field }) => <StarRating value={field.value} onChange={field.onChange} />} />]]. [[field]] me [[value]], [[onChange]], [[onBlur]], [[name]], [[ref]] hote hain. **Sirf zaroorat par** — normal input ke liye [[register]].`,
    `**[[formState]] ke kaam ke flags:** [[errors]], [[isSubmitting]], [[isDirty]] (kuch badla?), [[isValid]], [[touchedFields]], [[dirtyFields]], [[isSubmitSuccessful]]. **Dhyan:** [[formState]] ek **Proxy** hai — jo tum **padhte** ho wahi RHF track karta hai; kuch padhoge hi nahi to uske liye re-render nahi hoga. Isliye [[formState]] se **sirf wahi** nikaalo jo chahiye.`,
    `**Accessibility ka saar:** har input ka [[label]], galti [[role=\"alert\"]] me, [[aria-invalid]], sirf rang par bharosa nahi (text bhi), keyboard se poora chale, aur [[noValidate]] ke saath apne message. Zod ke saath validation aage ek **schema** se hogi (agla topic) — tab [[register]] me niyam nahi likhne padte.`],
  code:{demo:false, src:`import { useForm } from "react-hook-form";

function SignupForm() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { name: "", email: "", password: "", confirm: "" },
    mode: "onTouched",
  });

  async function onSubmit(data) {                     // sirf valid hone par
    await new Promise((r) => setTimeout(r, 800));      // server ka naqli intezaar
    console.log("Bheja:", data);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label htmlFor="name">Naam</label>
      <input
        id="name"
        aria-invalid={!!errors.name}
        {...register("name", {
          required: "Naam zaroori hai",
          minLength: { value: 2, message: "Kam se kam 2 akshar" },
        })}
      />
      {errors.name && <p role="alert">{errors.name.message}</p>}

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        aria-invalid={!!errors.email}
        {...register("email", {
          required: "Email zaroori hai",
          pattern: { value: /^\\S+@\\S+\\.\\S+$/, message: "Sahi email likho" },
        })}
      />
      {errors.email && <p role="alert">{errors.email.message}</p>}

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        aria-invalid={!!errors.password}
        {...register("password", {
          required: "Password zaroori hai",
          minLength: { value: 8, message: "Kam se kam 8 akshar" },
        })}
      />
      {errors.password && <p role="alert">{errors.password.message}</p>}

      <label htmlFor="confirm">Password dobara</label>
      <input
        id="confirm"
        type="password"
        aria-invalid={!!errors.confirm}
        {...register("confirm", {
          validate: (v) => v === watch("password") || "Password match nahi karte",
        })}
      />
      {errors.confirm && <p role="alert">{errors.confirm.message}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Bhej rahe hain..." : "Sign up"}
      </button>
    </form>
  );
}

// Third-party / custom component ke liye Controller:
// import { Controller } from "react-hook-form";   // control, useForm se milta hai
// <Controller
//   name="rating"
//   control={control}
//   render={({ field }) => <StarRating value={field.value} onChange={field.onChange} />}
// />`, note:`Har akshar par poora form render nahi hota. [[handleSubmit]] sirf valid data par [[onSubmit]] chalata hai; galti ho to [[errors]] me aati hai aur pehle galat field par focus jaata hai.`},
  mistakes:[
    `[[register]] ko **spread na karna** ([[register(\"email\")]] bas likh diya), ya spread ke **baad** apna [[onChange]]/[[ref]] likhna jo RHF ke wale ko **mita deta** hai, ya [[defaultValues]] na dena. Hamesha [[{...register(\"naam\")}]] likho, apna [[onChange]] chahiye to [[register]] ke option me ([[onChange]] key) do, aur [[defaultValues]] do.`,
    `**Har field ke liye [[Controller]]** lagana, ya sabse upar [[watch()]] (sab) se **poora form re-render** karana. Normal input = [[register]]; [[Controller]] sirf third-party ke liye; ek field dekhna ho to [[watch(\"x\")]] ya chhote child me [[useWatch]]; bina subscribe padhna ho to [[getValues]].`],
  quiz:[
    {q:`react-hook-form me re-render kam kyun hote hain? [[register]] aur [[handleSubmit]] kya karte hain?`, a:`Inputs **uncontrolled** hain — value DOM me, RHF [[ref]] se padhta hai, har akshar par state nahi badalti. [[register(\"x\", rules)]] input ko RHF se jodta hai; [[handleSubmit(fn)]] niyam jaanchta hai aur sirf valid hone par [[fn(data)]] chalata hai (aur [[preventDefault]] karta hai).`},
    {q:`[[Controller]] kab, aur [[watch]]/[[getValues]]/[[useWatch]] me kya farak?`, a:`[[Controller]] tab jab component me normal [[ref]] wala input nahi (react-select, date picker, custom rating). [[watch]] value deta hai aur badalne par render karata hai; [[getValues]] bina subscribe abhi ki value; [[useWatch]] chhote child me lagakar re-render ko wahin tak seemit rakhta hai.`}],
  recap:`RHF = uncontrolled inputs, kam re-render. [[useForm({ defaultValues })]], [[register]] spread, [[handleSubmit]], [[errors]] (role=alert), [[watch]]/[[getValues]]/[[useWatch]], [[setValue]]/[[reset]]/[[setError]], [[Controller]] sirf third-party ke liye. Schema ke saath Zod resolver aage.`,
  can:[`Signup/login form [[register]], [[handleSubmit]] aur galti-sandesh ke saath bana sakte ho.`, `[[watch]], [[reset]], [[setError]] aur [[Controller]] ka sahi upyog samjha sakte ho.`]},
];

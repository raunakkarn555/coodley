// Stage 1.5 · Chapter c1-5-3 (React Patterns & Architecture) · topics 11-12
module.exports = [
{ i:11, slug:'zod-validation', icon:'filter', title:'Zod — schema validation, z.object, .string().email(), safeParse, infer',
  hook:`**Passport office** ka document-verification counter yaad karo. Clerk ke paas ek **checklist** hai: \"naam likha hai? umar 18 se upar? email sahi format me? photo lagi hai?\" Tum jo bhi kagaz laate ho, clerk **usi checklist se milata** hai. Kuch galat ho to wo batata hai **kaun sa khana galat hai aur kyun** — \"umar 18 se kam.\" **Zod wahi checklist hai.** Tumhare app me data **bahar se** aata hai — form se, server ke jawab se, URL se, localStorage se — aur uspar **bharosa nahi kar sakte.** Har jagah haath se [[if/else]] likhne ki jagah tum **ek schema** (checklist) ek baar likhte ho, aur Zod har data ko usse milakar batata hai: **sahi hai, ya kaun si cheez galat.** React-hook-form ke saath mil kar ye **form validation ka sabse lokpriya jodi** hai.`,
  points:[
    `**Samasya:** data **bahar se** aata hai — form, API ka response, URL ke parameters, [[localStorage]]. Bahar ka data **kuch bhi** ho sakta hai (khaali, galat type, purana format). Har jagah [[if (!x || typeof x !== ...)]] likhna **dohrata, bhoolne-wala** kaam hai. **Zod:** ek **schema** (niyamon ki list) ek jagah likho, use jahan chaho laga do.`,
    `**Install:** [[npm i zod]]. Zod ka naya major version (v4) aa chuka hai; **is page ke zyadatar udaaharan v3 aur v4 dono me chalte hain**, kuch naye shortcut sirf v4 me hain — apne version ke hisaab se docs verify karo. Import: [[import { z } from \"zod\";]].`,
    `**Bunyadi types:** [[z.string()]], [[z.number()]], [[z.boolean()]], [[z.date()]], [[z.array(z.string())]], [[z.enum([\"low\", \"high\"])]], [[z.literal(\"admin\")]], aur **[[z.object({ ... })]]** (ek object ka poora dhaancha). Modifiers: [[.optional()]] (ho bhi sakta, na bhi), [[.nullable()]] ([[null]] chalega), [[.default(x)]] (na ho to ye).`,
    `**String ke jaanch-niyam:** [[.min(2, \"Kam se kam 2 akshar\")]], [[.max(80)]], [[.email(\"Sahi email likho\")]] (v4 me [[z.email()]] bhi), [[.url()]], [[.regex(/^[0-9]{10}$/, \"10 ank\")]], [[.trim()]], [[.toLowerCase()]]. **Number:** [[.int()]], [[.min(18)]], [[.positive()]]. Galti ka **message doosre argument** me do (v4 me [[{ error: \"...\" }]] bhi chalta hai; verify). Message **dost jaise Hinglish** me rakho.`,
    `**Object schema:** [[const userSchema = z.object({ name: z.string().min(2), email: z.string().email() });]]. Schema ke **bahar ki extra keys** by default **hata di** jaati hain; agar extra key par error chahiye to [[z.strictObject({...})]] ([[.strict()]] v3 me). Isse **bhaari-bharkam, bekaar data** andar nahi jaata.`,
    `**[[parse]] vs [[safeParse]]:** [[schema.parse(data)]] — sahi ho to **saaf data**, galat ho to **[[ZodError]] phenkta hai** (try/catch chahiye). **[[schema.safeParse(data)]]** — kabhi nahi phenkta; [[{ success: true, data }]] ya [[{ success: false, error }]] deta hai. **UI me [[safeParse]] lo.** [[error.issues]] ek array hai: har ek me [[path]] (kaun sa field, jaise [[[\"email\"]]]), [[message]], [[code]].`,
    `**Form me aane wala data text hota hai:** [[<input type=\"number\">]] ki value bhi **string** hai ([[\"25\"]]). [[z.coerce.number()]] use [[25]] bana deta hai. **Phande ki baat:** khaali input [[\"\"]] ko [[coerce]] [[0]] bana deta hai — isliye [[.min(1)]]/[[.min(18)]] jaise niyam saath lagao, ya RHF me [[valueAsNumber]].`,
    `**Do fields ko milakar jaanchna:** [[.refine((d) => d.password === d.confirm, { message: \"Password match nahi karte\", path: [\"confirm\"] })]]. **[[path]] zaroor do** — wahi tay karta hai ki galti **kis field** par dikhegi (nahi doge to kisi field par nahi dikhti). Kai galtiyan ek saath dene ho to [[.superRefine]]. Data badalna ho (jaise text ko number) to [[.transform(fn)]].`,
    `**Schema se type — [[z.infer]]:** [[type Signup = z.infer<typeof signupSchema>;]] — **ek hi schema** se validation **aur** TypeScript type, dono. Alag type dobara likhna nahi padta aur dono kabhi **ulte-seedhe** nahi hote. JavaScript me abhi bhi editor ko autocomplete JSDoc se milta hai; TypeScript chapter me ye poora kaam aayega.`,
    `**react-hook-form ke saath:** [[npm i @hookform/resolvers]]. [[useForm({ resolver: zodResolver(schema), defaultValues })]]. Ab [[register(\"email\")]] me **niyam nahi likhne padte** — saari jaanch schema me; galtiyan wahi [[formState.errors]] me aati hain. Dono libraries ke **version mel khate hon**, ye [[@hookform/resolvers]] ke docs me jaancho.`,
    `**Sirf form hi nahi — har \"bahar ki seema\" par:** (1) **API ka jawab:** [[UserSchema.safeParse(json)]] — server ne format badla to turant pakdo, app **andar se na tute**. (2) **[[localStorage]]** ka data (purane version ka kharab data). (3) URL ke [[searchParams]]. (4) Environment variables. Isse **\"data pe bharosa\" ek jagah** hota hai.`,
    `**Sabse zaroori suraksha-niyam:** frontend par Zod **user ke anubhav (UX)** ke liye hai — turant, saaf message. **Ye suraksha nahi hai** — koi bhi tumhara JavaScript hata kar seedha server ko request bhej sakta hai. **Server par bhi wahi jaanch zaroori hai** (Backend unit me). Aur schema ko **feature ke andar** ([[features/notes/schema.js]]) rakho; create/edit me bacha-khucha dobara use ke liye [[.pick]], [[.omit]], [[.partial]], [[.extend]].`],
  code:{demo:false, src:`import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// 1) EK schema: saare niyam ek jagah
const signupSchema = z
  .object({
    name: z.string().trim().min(2, "Kam se kam 2 akshar"),
    email: z.string().email("Sahi email likho"),
    age: z.coerce.number().int("Poori sankhya likho").min(18, "Umar 18+ chahiye"),
    password: z.string().min(8, "Kam se kam 8 akshar"),
    confirm: z.string(),
  })
  .refine((d) => d.password === d.confirm, {
    message: "Password match nahi karte",
    path: ["confirm"],                             // galti confirm wale khane par dikhegi
  });

// 2) Bina React ke bhi chalta hai — safeParse kabhi phenkta nahi
const result = signupSchema.safeParse({
  name: "R", email: "x", age: "17", password: "123", confirm: "1",
});
if (!result.success) {
  console.log(result.error.issues.map((i) => i.path.join(".") + ": " + i.message));
  // ["name: Kam se kam 2 akshar", "email: Sahi email likho", "age: Umar 18+ chahiye", ...]
} else {
  console.log("Saaf data:", result.data);          // age ab number hai
}

// 3) react-hook-form ke saath
function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: "", email: "", age: "", password: "", confirm: "" },
  });

  return (
    <form onSubmit={handleSubmit((data) => console.log("Server ko:", data))} noValidate>
      <label htmlFor="name">Naam</label>
      <input id="name" aria-invalid={!!errors.name} {...register("name")} />
      {errors.name && <p role="alert">{errors.name.message}</p>}

      <label htmlFor="age">Umar</label>
      <input id="age" inputMode="numeric" aria-invalid={!!errors.age} {...register("age")} />
      {errors.age && <p role="alert">{errors.age.message}</p>}

      <label htmlFor="confirm">Password dobara</label>
      <input id="confirm" type="password" aria-invalid={!!errors.confirm} {...register("confirm")} />
      {errors.confirm && <p role="alert">{errors.confirm.message}</p>}

      <button type="submit">Sign up</button>
    </form>
  );
}
// (email aur password ke khane bhi aise hi — yahan chhote rakhe hain)

// TypeScript me: type Signup = z.infer<typeof signupSchema>;`, note:`Niyam [[register]] me nahi, **schema me** hain. [[age]] text se number ban kar aata hai. [[confirm]] ki galti [[refine]] ke [[path]] ki wajah se sahi khane par dikhti hai.`},
  mistakes:[
    `Sirf **frontend par Zod** lagakar server par jaanch na karna. Frontend ki jaanch ko koi bhi **bypass** kar sakta hai (seedha request). Zod UX ke liye hai, suraksha ke liye nahi — **server par wahi niyam dobara** lagao.`,
    `[[.refine]] me **[[path]] na dena** (galti kisi field par nahi dikhti, form chup-chaap atka lagta hai) aur **[[z.coerce.number()]]** ko khaali string par bhi \"theek\" samajhna ([[\"\"]] → [[0]]). [[path]] do, aur [[.min(...)]] ya [[valueAsNumber]] se khaali ko pakdo.`],
  quiz:[
    {q:`[[parse]] aur [[safeParse]] me kya farak hai? [[error.issues]] me kya hota hai?`, a:`[[parse]] galat data par **[[ZodError]] phenkta** hai (try/catch chahiye), [[safeParse]] kabhi nahi phenkta — [[{ success, data }]] ya [[{ success: false, error }]] deta hai. [[error.issues]] array hai: har issue me [[path]] (kaun sa field), [[message]], [[code]].`},
    {q:`Zod ko react-hook-form ke saath kaise jodte hain, aur frontend Zod ke baad bhi server par jaanch kyun?`, a:`[[useForm({ resolver: zodResolver(schema) })]] — niyam [[register]] me nahi, schema me; galtiyan [[formState.errors]] me. Server par jaanch isliye ki frontend ko bypass kiya ja sakta hai — Zod **UX** hai, **suraksha nahi.**`}],
  recap:`Zod = ek schema me data ke niyam ([[z.object]], [[z.string().email()]], [[.min]], [[.refine]] + [[path]]). UI me [[safeParse]], [[z.infer]] se type, [[zodResolver]] se react-hook-form me. Form, API jawab, localStorage — har bahar ke data par; par server par bhi jaanch zaroori.`,
  can:[`Signup/note ka Zod schema bana kar [[safeParse]] se galtiyan nikaal sakte ho.`, `[[zodResolver]] se react-hook-form jodkar, aur server-side jaanch ki zaroorat samjha sakte ho.`]},

{ i:12, slug:'build-notes-crud-app', icon:'tool', title:'Project: Full CRUD React app — Notes app with auth, search, pagination, dark mode',
  hook:`Ek **personal diary** socho. Us par **tala** laga hai (login). Tum **naye panne likhte** ho (Create), **purane padhte** ho (Read), **badalte** ho (Update), **faad dete** ho (Delete). Panne bahut ho gaye to **khojne** ka tareeka chahiye (search), aur sab ek saath dikhana mushkil hai to **6-6 panne ek page par** (pagination). Aur raat ko padhne ke liye **roshni kam** (dark mode). **Ye Notes app wahi diary hai.** Aur sabse khaas baat: is chhote project me **is chapter ke saare topics ek saath kaam aate hain** — composition, Context, [[memo]], lazy loading, Error Boundary, Portal, feature folders, react-hook-form aur Zod. Ye tumhare **portfolio ka pehla asli project** hai. Pehle poora plan banate hain, phir ek-ek kadam.`,
  points:[
    `**Kya banana hai:** (1) **CRUD** — note banao, dekho, badlo, hatao. (2) **Auth** — signup, login, logout (har user ke **apne** notes). (3) **Search** — title/content me khojo. (4) **Pagination** — 6 note ek page par. (5) **Dark mode** — yaad rahe. (6) Saath me: form validation (RHF + Zod), Error Boundary, lazy-loaded editor, Portal wala modal, [[memo]] wale cards.`,
    `**Do zaroori sach pehle:** (a) **Router abhi nahi aaya** (Chapter 4 me hai) — isliye screens **conditional rendering** se: [[user ? <NotesPage /> : <LoginPage />]]. Router aane par refactor karna **bonus** hai. (b) **Asli backend nahi hai** (Backend unit aage) — isliye auth **naqli (fake)** hai: users [[localStorage]] me. **Password ko seedha localStorage me rakhna sirf seekhne ke liye hai — asli app me kabhi nahi** (server par hash karke, secure cookie/token). Isko app me **likh bhi do** (README me).`,
    `**Setup:** [[npm create vite@latest notes-app]] (React, JavaScript) → [[npm i react-hook-form zod @hookform/resolvers react-error-boundary]]. **Feature folders** (pichhla topic): [[features/auth]], [[features/notes]], [[features/theme]], [[shared]], [[app]], [[pages]]. [[@]] alias lagao.`,
    `**Data ka naksha:** user = [[{ id, name, email, password }]]; note = [[{ id, title, content, ownerId, updatedAt }]]. [[id]] ke liye [[crypto.randomUUID()]] (secure context me — [[localhost]]/https). Storage keys: [[notes:v1]], [[users:v1]], [[session:v1]], [[theme]]. **\"Naqli server\" ki ek parat** ([[notesApi.js]]): [[listNotes]], [[saveNote]], [[removeNote]] — sab **async (Promise)** aur thoda [[setTimeout]] delay. Isse baad me asli [[fetch]] lagane par **UI nahi badlega.**`,
    `**Kadam 1 — Theme (dark mode):** [[ThemeProvider]] (Context). Shuruaati theme: [[localStorage]] ka saved, nahi to [[matchMedia(\"(prefers-color-scheme: dark)\")]] (lazy initializer). [[useEffect]] me [[document.documentElement.dataset.theme = theme]] aur save. CSS me [[:root { --bg: ...; --fg: ... }]] aur [[[data-theme=\"dark\"] { ... }]]. Toggle button par [[aria-pressed]]. Dono themes me **contrast** jaancho.`,
    `**Kadam 2 — Auth:** Zod schemas ([[loginSchema]], [[signupSchema]] — confirm-password [[refine]] ke saath). [[AuthProvider]] me [[user]] state + [[login]]/[[signup]]/[[logout]] (naqli api se). [[useAuth]] hook (Provider na mile to error). **Login/Signup form RHF + zodResolver** se. Galat password par [[setError(\"root\", { message: \"Email ya password galat\" })]]. Session [[localStorage]] me taaki refresh par login bana rahe.`,
    `**Kadam 3 — Notes ka state:** [[useNotes(ownerId)]] custom hook: mount par [[listNotes]] bulao ([[useEffect]] me, **cleanup** ke saath taaki purana jawab naye ko na ruaaye), [[status]] ([[loading]] / [[ready]] / [[error]]), aur [[add]], [[update]], [[remove]] (**immutable** updates: [[[note, ...prev]]], [[prev.map(...)]], [[prev.filter(...)]]). Chaho to [[useReducer]] + Context (state/dispatch alag).`,
    `**Kadam 4 — Note form + modal:** [[NoteForm]] RHF + [[noteSchema]] (title 1-80, content max 2000). **Edit** me [[reset(note)]] se purana note bharo. Form ko **Modal (Portal)** me kholo. Modal ke andar ka bhaari **editor ko [[lazy]]** karo ([[React.lazy]] + [[Suspense]] fallback [[role=\"status\"]]) — **Network tab me dekho** ki chunk click par hi aata hai. Modal me focus, Escape, [[aria-modal]], scroll cleanup (Portal topic ka checklist).`,
    `**Kadam 5 — List, search, pagination:** search input ko **debounce** karo ([[useDebounce]], 300ms). [[useMemo]] se filter (title/content, chhote akshar). [[PAGE_SIZE = 6]], [[totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))]], [[safePage = Math.min(page, totalPages)]] (**aakhri page ka aakhri note hatane par page bahar na ho**), [[pageItems = filtered.slice(...)]]. **Search badalte hi [[setPage(1)]]** — **onChange handler me**, [[useEffect]] me nahi. Pagination ek [[nav aria-label=\"Pages\"]], current par [[aria-current=\"page\"]], prev/next [[disabled]]. Khaali natije ka **saaf message.**`,
    `**Kadam 6 — NoteCard:** [[memo]] se; [[key={note.id}]]; [[onEdit]]/[[onDelete]] ko [[useCallback]] se sthir (functional update). **Delete se pehle confirm** (chhota modal). Tarikh: [[new Intl.DateTimeFormat(\"en-IN\", { dateStyle: \"medium\" }).format(note.updatedAt)]]. [[children]]/slot ka upyog (Card ka footer).`,
    `**Kadam 7 — Majboot banao:** [[ErrorBoundary]] poore app ke around aur [[NoteList]] ke around (retry button ke saath). [[localStorage]] se padhne par **Zod [[safeParse]]** — kharab/purane format ka data ho to chhodkar khaali list (app tute nahi). [[try/catch]] jahan [[JSON.parse]]/storage ho (storage band ho sakta hai).`,
    `**Kadam 8 — Accessibility aur polish:** har input ka [[label]], galtiyan [[role=\"alert\"]], \"Note save ho gaya\" jaise sandesh ke liye [[aria-live=\"polite\"]] ya [[role=\"status\"]], keyboard se poora kaam, dono themes me contrast, [[prefers-reduced-motion]], [[:focus-visible]]. Phone (360px) par bhi check.`,
    `**Kadam 9 — Apne kaam ko naapo:** (1) **Profiler:** search me type karte waqt [[NoteCard]]s dobara render **nahi** hone chahiye (sirf query wala hissa). (2) **Network:** editor ka chunk tabhi aaye jab modal khule. (3) **Lighthouse** me Accessibility score. (4) [[npm run build]] — chunks ki list dekho. Jo mile use README me likho (screenshot ke saath).`,
    `**Checklist (khud jaancho):** [ ] naya note banta hai, refresh par bacha rehta hai. [ ] edit/delete sahi note par lagta hai. [ ] doosre user ke note nahi dikhte. [ ] search + page 1 par reset + khaali natija. [ ] aakhri page ka aakhri note hatane par page sahi. [ ] dark mode refresh par yaad. [ ] form me Zod ki galtiyan sahi khane par. [ ] [[ErrorBoundary]] ek component tod kar test kiya. [ ] modal: Escape, focus, scroll wapas. [ ] keyboard se poora app. [ ] README: features, [[npm]] steps, \"auth naqli hai.\"`,
    `**Interview me zubani jawab:** \"Maine **feature-based structure** rakha — auth, notes, theme alag, [[shared]] me common UI. Theme aur logged-in user **Context** me (kam badalte hain), notes ki state ek custom hook me, search/page page ki local state me. Forms **react-hook-form + Zod** se. Editor modal **lazy + Portal** me. List ke cards **[[memo]]** + [[useCallback]]. **Error Boundary** aur [[localStorage]] data par Zod se bachav. Backend aaye to [[notesApi]] ki jagah [[fetch]] aur server-state ke liye TanStack Query, aur Router se pages.\" Ye jawab batata hai ki tumne **saare patterns jod kar** kaam kiya.`,
    `**Bonus (agle chapters ke baad):** React Router se pages + protected routes; TanStack Query; tags aur pin; \"undo delete\" toast; JSON export (Blob download); Tailwind; tests (Vitest + RTL); TypeScript ([[z.infer]]); deploy (Netlify/Vercel).`],
  code:{demo:false, src:`// ---------- features/theme/ThemeProvider.jsx ----------
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);

function getInitialTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch { /* storage band ho sakta hai */ }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(getInitialTheme);        // lazy initializer
  useEffect(() => {
    document.documentElement.dataset.theme = theme;            // CSS: [data-theme="dark"] { ... }
    try { localStorage.setItem("theme", theme); } catch { /* ignore */ }
  }, [theme]);
  const value = useMemo(
    () => ({ theme, toggle: () => setTheme((t) => (t === "dark" ? "light" : "dark")) }),
    [theme]
  );
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme ko ThemeProvider ke andar chalao");
  return ctx;
}

// ---------- features/notes/api/notesApi.js (naqli server) ----------
import { z } from "zod";

export const noteSchema = z.object({
  title: z.string().trim().min(1, "Title zaroori hai").max(80, "Title 80 akshar tak"),
  content: z.string().trim().max(2000, "Content 2000 akshar tak"),
});
const storedNote = noteSchema.extend({ id: z.string(), ownerId: z.string(), updatedAt: z.number() });
const KEY = "notes:v1";

function readAll() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    const parsed = z.array(storedNote).safeParse(raw);
    return parsed.success ? parsed.data : [];                  // kharab data => khaali list
  } catch {
    return [];
  }
}
const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms));

export async function listNotes(ownerId) {
  await delay();
  return readAll().filter((n) => n.ownerId === ownerId);
}
export async function saveNote(ownerId, input, id) {
  await delay();
  const all = readAll();
  const note = { ...input, id: id ?? crypto.randomUUID(), ownerId, updatedAt: Date.now() };
  const next = id ? all.map((n) => (n.id === id ? note : n)) : [note, ...all];
  localStorage.setItem(KEY, JSON.stringify(next));
  return note;
}
export async function removeNote(id) {
  await delay();
  localStorage.setItem(KEY, JSON.stringify(readAll().filter((n) => n.id !== id)));
}

// ---------- pages/NotesPage.jsx ke andar: khoj + pagination ka hisaab ----------
const PAGE_SIZE = 6;
const q = useDebounce(query, 300);

const filtered = useMemo(() => {
  const s = q.trim().toLowerCase();
  return notes.filter((n) => n.title.toLowerCase().includes(s) || n.content.toLowerCase().includes(s));
}, [notes, q]);

const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
const safePage = Math.min(page, totalPages);                    // delete ke baad page bahar na ho
const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

// khoj badalte hi (onChange handler me, effect me nahi):
// function onSearch(e) { setQuery(e.target.value); setPage(1); }`, note:`Ye poora project nahi, **kaam ke teen tukde** hain: theme (Context), naqli server (Zod ke saath), aur search + pagination ka hisaab. Baaki — login form, [[NoteForm]], Modal, [[NoteCard]], [[ErrorBoundary]] — pichhle topics ke code se jodo. Auth ko **naqli** hi maano.`},
  mistakes:[
    `**Naqli auth ko asli suraksha samajhna** — password [[localStorage]] me seedha rakhna aur isi ko \"login\" kehna. Ye **sirf seekhne** ke liye hai; asli app me password server par **hash** hota hai aur session secure cookie/token se chalta hai. README me saaf likho ki auth naqli hai.`,
    `**Search/pagination ke kinaare chhodna:** search badalne par [[page]] 1 par na laana (khaali page dikhna), aakhri page ka aakhri note hatane par [[page]] bahar rehna, har akshar par filter (debounce nahi), ya saari state ek bade [[App]] me rakhna. [[setPage(1)]] handler me, [[safePage]] ka hisaab, [[useDebounce]], aur state **us jagah** jahan chahiye.`],
  quiz:[
    {q:`Is project me Context, local state aur RHF me se kaun si cheez kahan rakhi aur kyun?`, a:`**Context:** theme aur logged-in user (kam badalte, bahut jagah chahiye). **Feature hook/local state:** notes ki list, aur page ki **query/page** (sirf usi page ko chahiye). **RHF:** form ke fields (uncontrolled, kam re-render). Tez badalne wala text Context me nahi.`},
    {q:`Backend aaye to is project me kya badlega aur kya nahi?`, a:`[[notesApi]]/auth ki **naqli parat** asli [[fetch]]/API se badlegi (server-state ke liye TanStack Query), auth server-side hoga (hash, secure cookie/JWT) aur pages Router se. **UI components, form, schema (server par bhi), Context/provider ka dhaancha** wahi rahenge — isi liye api ki alag parat banayi thi.`}],
  recap:`Notes app = CRUD + naqli auth + search (debounce) + pagination + dark mode, feature folders me. Theme/auth Context me, forms RHF + Zod, editor lazy + Portal, cards [[memo]], [[ErrorBoundary]] aur Zod se storage ka bachav. Edge cases (page reset, safePage), a11y, Profiler/Network se check, aur auth ko naqli maanna.`,
  can:[`Feature-folder structure me ek poora CRUD app (auth, search, pagination, dark mode) bana sakte ho.`, `Interview me bata sakte ho ki is chapter ka har pattern project me kahan aur kyun lagaya.`]},
];

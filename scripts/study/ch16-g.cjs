// Stage 1.5 · Chapter c1-5-2 (React Hooks — Core) · topics 23-25 (React 19 Actions, derived state, state placement)
module.exports = [
{ i:23, slug:'react-19-actions', icon:'send', title:'React 19 Actions — useActionState, useFormStatus, useOptimistic',
  hook:`Bank ke counter par **form** jama karte ho. Clerk bolta hai **"ruko, ho raha hai"** (pending), thodi der me **parchi** milti hai — "ho gaya" ya "signature galat hai" (nateeja). Aur UPI me to paise bhejte hi screen par **"bhej raha hoon"** ke saath entry turant dikh jaati hai; fail hui to wapas (optimistic). Pehle React me ye teeno cheezein tum **haath se** sambhalte the: ek [[loading]] state, ek [[error]] state, [[try/catch/finally]]. React 19 ne is poore chakkar ko naam diya: **Actions**. Ye Next.js ke bina, **saade React (Vite)** me bhi chalte hain.`,
  points:[
    `**Action kya hai:** ek function jo **transition** ke andar chalta hai aur [[async]] ho sakta hai. React khud **pending** yaad rakhta hai. Sabse seedha roop: [[<form action={saveFunction}>]] — submit par React function ko **[[FormData]]** deta hai; [[e.preventDefault()]] likhne ki zaroorat nahi.`,
    `**[[useActionState]]:** [[const [state, formAction, isPending] = useActionState(action, initialState);]]. Tumhara action **do cheezein** leta hai: **pichhli state** aur [[formData]] — [[async (prev, formData) => newState]]. Jo return karoge wahi nayi [[state]] banegi (success message, error, jo chaho).`,
    `**Galti ko value ki tarah lautao:** "naam khaali hai" jaisi **umeed wali galti** ko [[return { error: "..." }]] karo. **Anokhi** galti (bug, server gira) [[throw]] ho to nazdeeki **Error Boundary** pakadta hai.`,
    `**Phanda — form reset:** action poora hone par React **uncontrolled form ko apne aap reset** kar deta hai, **error lautane par bhi**. User ka likha mit na jaaye, isliye submitted value state me wapas do aur [[defaultValue={state.name}]] lagao.`,
    `**[[useFormStatus]]:** [[import { useFormStatus } from "react-dom"]]. [[const { pending, data } = useFormStatus();]] — ye **apne upar wale [[<form>]]** ka haal batata hai. Isliye ise **form ke andar rakhe child component** me bulao; jis component me [[<form>]] likha hai wahan [[pending]] hamesha [[false]] rahega. Ek reusable [[SubmitButton]] bilkul fit.`,
    `**[[useOptimistic]]:** [[const [optimisticLikes, addOptimistic] = useOptimistic(likes, (current, n) => current + n);]]. Server ke jawab se **pehle** UI badlo. Action khatam hote hi optimistic value hat jaati hai aur **asli state** dikhti hai — fail hua to UI **apne aap purani** ho jaata hai. [[addOptimistic]] ko **action ya [[startTransition]] ke andar** hi bulao.`,
    `**Form ke bina Action:** [[const [isPending, startTransition] = useTransition();]] phir [[startTransition(async () => { await save(); })]]. [[useActionState]] ka [[formAction]] bhi button click se chalana ho to [[startTransition]] ke andar bulao.`,
    `**Queue:** ek hi [[useActionState]] ke actions **ek ke baad ek** chalte hain, taaki agle ko sahi [[prev]] mile. Parallel fire-and-forget kaam ke liye ye sahi auzaar nahi.`,
    `**Server Actions se rishta:** Next.js me yahi hooks **Server Action** ([["use server"]]) ke saath chalte hain (Next.js chapter me dekhoge). Fark sirf itna ki function **kahan chalta hai** — hooks wahi hain.`,
    `**Accessibility:** natija [[role="status"]] aur galti [[role="alert"]] me rakho; pending me button [[disabled]] ke saath text bhi badlo ("Save ho raha...").`],
  code:{demo:false, src:`import { startTransition, useActionState, useOptimistic, useState } from "react";
import { useFormStatus } from "react-dom";

// Naqli server: 1 second baad save
const saveName = (name) => new Promise((ok) => setTimeout(() => ok(name), 1000));

function SubmitButton() {
  const { pending } = useFormStatus();        // upar wale <form> ka haal
  return <button disabled={pending}>{pending ? "Save ho raha..." : "Save"}</button>;
}

export default function Profile() {
  const [saved, setSaved] = useState("Asha");          // asli (pakka) naam
  const [shownName, showName] = useOptimistic(saved);  // turant dikhane wala

  const [state, formAction] = useActionState(
    async (prev, formData) => {
      const name = String(formData.get("name")).trim();
      if (name.length < 3) {
        return { typed: name, error: "Kam se kam 3 akshar" };
      }
      showName(name);                                  // turant dikhao
      await saveName(name);
      startTransition(() => setSaved(name));           // await ke baad dobara transition
      return { typed: "", error: null };
    },
    { typed: "", error: null }
  );

  return (
    <form action={formAction}>
      <p role="status">Naam: {shownName}</p>
      <label htmlFor="name">Naya naam</label>
      {/* defaultValue: error par likha hua wapas */}
      <input id="name" name="name" defaultValue={state.typed} />
      <SubmitButton />
      {state.error && <p role="alert">{state.error}</p>}
    </form>
  );
}`, note:`Koi [[loading]] state, [[preventDefault]] ya [[finally]] nahi. Save dabate hi naya naam **turant** dikhta hai, button "Save ho raha..." ho jaata hai. 2 akshar likh kar dekho: error aata hai aur likha hua **bacha rehta** hai.`},
  mistakes:[
    `[[useFormStatus]] ko **usi component me** bulana jo [[<form>]] render karta hai. [[pending]] kabhi [[true]] nahi hoga. Button ko **alag child component** banao aur hook wahan lagao.`,
    `[[addOptimistic]] ko **action/transition ke bahar** bulana (warning aati hai, value turant wapas), ya error lautate waqt **typed value wapas na dena** (form reset hokar user ka likha gayab).`],
  quiz:[
    {q:`[[useActionState]] kya-kya lautata hai aur action ke arguments kya hain?`, a:`[[[state, formAction, isPending]]]. Action ko **pichhli state** aur **payload** (form me [[FormData]]) milta hai; jo return ho wahi nayi state.`},
    {q:`Optimistic value fail hone par wapas kaise hoti hai?`, a:`Alag se rollback likhna nahi padta. [[useOptimistic]] ki value sirf **action chalne tak** rehti hai; khatam hote hi **asli state** dikhti hai. Asli state badli hi nahi to purani dikhegi.`}],
  recap:`Action = transition me chalne wala [[async]] function. [[useActionState]] se natija + pending, [[useFormStatus]] se form ke bachche ko pending, [[useOptimistic]] se turant UI. Umeed wali galti return karo, form reset ka dhyan rakho. Ye saade React me bhi chalte hain.`,
  can:[`Bina [[loading]]/[[error]] state ke jhanjhat ke form submit, pending aur error sambhal sakte ho.`, `Like/comment jaisa optimistic UI bana sakte ho jo fail hone par khud theek ho.`]},

{ i:24, slug:'you-might-not-need-an-effect', icon:'filter', title:'"You might not need an Effect" aur derived state',
  hook:`Kirane wale ki **bahi** socho. Har item ka daam likha hai. **Total** wo alag register me note karke nahi rakhta — jab chahiye **jod leta hai**. Alag likhta to item badalne par total **bhool se purana** reh jaata. React me bhi yahi: jo cheez **maujooda state/props se nikal sakti hai**, use alag state me rakh kar [[useEffect]] se sync karna bekaar aur bug ka ghar hai. Ise **derived state** kehte hain — **render me hi nikaal lo**.`,
  points:[
    `**Effect ka asli kaam:** React ke **bahar** ki cheez se taal-mel — network connection, timer, browser API, third-party widget. Agar tumhare Effect me **sirf [[setState]]** hai jo dusri state se nikalta hai, to lagbhag pakka Effect ki zaroorat nahi.`,
    `**Galat:** [[const [fullName, setFullName] = useState(""); useEffect(() => setFullName(first + " " + last), [first, last]);]]. **Sahi:** [[const fullName = first + " " + last;]]. Galat wale me pehle **purana** UI paint hota hai, phir doosra render.`,
    `**Filter/sort/total:** [[const visible = todos.filter((t) => !t.done);]] render me hi. Sach me dheema ho (profiler se naapo) to [[useMemo]] — ya React Compiler khud memo karta hai.`,
    `**Event ka kaam event me:** "Buy dabane par analytics/POST" ko [[onClick]]/action me likho, [[useEffect]] me nahi. Test: **ye kisliye chal raha hai?** User ne kuch kiya → event handler. Component screen par dikha → Effect.`,
    `**Props badle to poori state reset:** [[useEffect(() => setComment(""), [userId])]] ki jagah parent me [[<Profile key={userId} userId={userId} />]]. [[key]] badalte hi nayi component instance, saari state taaza (agla topic).`,
    `**Selected item:** poora object state me mat rakho; **[[selectedId]]** rakho aur [[const selected = items.find((i) => i.id === selectedId) ?? null;]] se nikalo. List update hui to selection apne aap sahi.`,
    `**Parent ko batana:** child me state badli to [[useEffect]] se [[onChange]] mat bulao. Usi event handler me [[setOn(next); onChange(next);]] — ya state **parent me lift** kar do.`,
    `**Effects ki zanjeer:** ek Effect state badle, doosra use dekh kar doosri badle — har kadi ek extra render aur samajhna mushkil. Saara hisaab **ek event handler** me karo.`,
    `**Bahar ka store padhna** ([[navigator.onLine]], store library): [[useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)]] — Effect + [[setState]] se saaf aur SSR-safe.`,
    `**Data fetching:** Effect me fetch chalta hai, par race condition, cache, loading khud sambhalna padta hai. App me **framework ka data loader** ya **TanStack Query** behtar (aage [[use()]] bhi).`],
  code:{demo:false, src:`import { useState } from "react";

const ITEMS = [
  { id: 1, name: "Atta", price: 250 },
  { id: 2, name: "Chai patti", price: 180 },
  { id: 3, name: "Cheeni", price: 50 },
];

export default function Cart() {
  // Sirf wahi state jo kahin se nikal NAHI sakti
  const [query, setQuery] = useState("");
  const [qty, setQty] = useState({ 1: 1, 2: 0, 3: 2 });

  // Derived: har render me nikaalo, na useState na useEffect
  const visible = ITEMS.filter((i) =>
    i.name.toLowerCase().includes(query.toLowerCase())
  );
  const total = ITEMS.reduce((sum, i) => sum + i.price * qty[i.id], 0);

  return (
    <section>
      <label htmlFor="q">Dhoondo</label>
      <input id="q" value={query} onChange={(e) => setQuery(e.target.value)} />
      <ul>
        {visible.map((i) => (
          <li key={i.id}>
            {i.name} x {qty[i.id]}{" "}
            <button
              type="button"
              aria-label={i.name + " ek aur"}
              onClick={() => setQty((q) => ({ ...q, [i.id]: q[i.id] + 1 }))}
            >
              +
            </button>
          </li>
        ))}
      </ul>
      <p role="status">Total: Rs {total}</p>
    </section>
  );
}`, note:`Sirf 2 state hain: [[query]] aur [[qty]]. [[visible]] aur [[total]] kabhi "out of sync" ho hi nahi sakte, kyunki wo har render me taaza bante hain.`},
  mistakes:[
    `Props/state se nikalne wali cheez ko **nayi state + [[useEffect]]** se rakhna. Ek extra render, purani value ki jhalak, aur sync ke bugs. Render me seedha [[const]] banao.`,
    `"Button dabne par" wala kaam Effect me daalna (flag state set karke). Page reload ya Strict Mode me dobara chal sakta hai. Kaam **event handler** me likho.`],
  quiz:[
    {q:`[[fullName]] ko state me rakhna kyun galat hai?`, a:`Wo [[first]] aur [[last]] se **nikal sakta** hai. State + Effect se pehle purana UI, phir dobara render, aur bhoolne par mismatch. [[const fullName = ...]] kaafi.`},
    {q:`Kaise tay karo ki kaam Effect me jaaye ya event handler me?`, a:`Wajah poochho. **User ke kisi action** se hai → event handler. **Component dikhne/bahar ke system se jude rehne** ke liye hai → Effect.`}],
  recap:`Effect bahar ki duniya se sync ke liye hai. Derived data render me nikalo, event ka kaam handler me, reset ke liye [[key]], selection ke liye id, bahar ke store ke liye [[useSyncExternalStore]]. Kam state = kam bug.`,
  can:[`Faltu [[useEffect]] + [[setState]] pehchaan kar derived value se badal sakte ho.`, `Kisi kaam ko Effect, handler ya render me sahi jagah rakh sakte ho.`]},

{ i:25, slug:'lifting-state-up', icon:'layers', title:'Lifting state up, state kahan rakhein, aur key se state reset',
  hook:`Ghar me **ek hi TV remote** do bhai-behen ko chahiye. Dono apna-apna "kaun sa channel" yaad rakhein to jhagda. Hal: remote **mummy ke paas** — wahi tay karti hain aur dono ko batati hain. React me do components ko **ek hi jaankari** chahiye to state unke **sabse nazdeeki common parent** me le jaate hain. Ise **lifting state up** kehte hain. Aur jab kisi dabbe ko **bilkul naya** karna ho (naya chat khula, purana draft saaf) to uski [[key]] badal dete hain.`,
  points:[
    `**Lifting state up:** child se [[useState]] hata kar parent me rakho; value **props se neeche** bhejo aur badalne ka function ([[onChange]]) bhi. Data neeche, event upar.`,
    `**Ek sach (single source of truth):** ek jaankari ki state **ek hi jagah**. Do jagah copy = kabhi na kabhi mismatch.`,
    `**Controlled component:** jiski value parent props se chalata hai ([[<Panel isOpen={...} onToggle={...} />]]). **Uncontrolled:** apni state khud rakhta hai. Do panel me ek time par ek hi khula chahiye → controlled banao.`,
    `**State kahan rakhein (kram):** (1) sirf ek component ko chahiye → **wahin**. (2) do-teen bhai-behen → **common parent**. (3) URL me share hone layak (filter, page) → **URL**. (4) server ka data → **TanStack Query / framework**. (5) door-door tak, kam badalne wala (theme, user) → **Context**. (6) bahut jagah, baar-baar badalne wala → **Zustand/Redux**.`,
    `**Zyada upar mat uthao:** har akshar par badalne wali input state [[App]] me rakhi to **poora app re-render**. State ko jitna ho sake **neeche** rakho (colocation) aur zaroorat par hi upar.`,
    `**State kis se judi hoti hai:** React state ko component ke **naam se nahi, tree me uski jagah** se yaad rakhta hai. Same jagah par same type → state **bachi** rehti hai, chahe props badal jaayein.`,
    `**Phanda:** [[isFancy ? <Counter fancy /> : <Counter />]] — dono **ek hi jagah** hain, to count **reset nahi** hota. Aur component ko kisi doosre component ke **andar define** karoge to har render par naya type banega, state har baar udegi.`,
    `**[[key]] se reset:** [[<ChatBox key={contact.id} contact={contact} />]]. Contact badla → key badli → React purana component hata kar **naya** banata hai; draft, scroll, sab taaza. Effect se ek-ek state saaf karne se behtar.`,
    `**[[key]] sirf list ke liye nahi:** kisi bhi element par laga sakte ho. Par dhyan: poora DOM dobara banta hai, aur child ka focus/data bhi chala jaata hai — jaan-boojh kar karo.`,
    `**Reset nahi, yaad chahiye to:** state parent me id ke hisaab se rakho ([[drafts[contact.id]]]) ya [[<Activity>]] se chhupao (React 19.2 wala topic).`],
  code:{demo:false, src:`import { useState } from "react";

const CONTACTS = [
  { id: "a", name: "Asha" },
  { id: "r", name: "Ravi" },
];

// Controlled: apni state nahi, sab parent se
function ContactList({ selectedId, onSelect }) {
  return (
    <ul>
      {CONTACTS.map((c) => (
        <li key={c.id}>
          <button
            type="button"
            aria-pressed={c.id === selectedId}
            onClick={() => onSelect(c.id)}
          >
            {c.name}
          </button>
        </li>
      ))}
    </ul>
  );
}

// Draft sirf isi box ka kaam hai, isliye state yahin
function ChatBox({ contact }) {
  const [draft, setDraft] = useState("");
  return (
    <label>
      {contact.name} ko message
      <textarea value={draft} onChange={(e) => setDraft(e.target.value)} />
    </label>
  );
}

export default function Messenger() {
  // List aur box dono ko chahiye: common parent me
  const [selectedId, setSelectedId] = useState("a");
  const contact = CONTACTS.find((c) => c.id === selectedId);

  return (
    <>
      <ContactList selectedId={selectedId} onSelect={setSelectedId} />
      {/* key hatao to Asha ka draft Ravi ko dikhega */}
      <ChatBox key={contact.id} contact={contact} />
    </>
  );
}`, note:`Asha ko kuch likho, phir Ravi chuno: box **khaali**. Ab [[key]] hata kar dobara dekho — wahi draft Ravi ke box me dikhega, yaani galat aadmi ko message jaane ka khatra.`},
  mistakes:[
    `Do components me **ek hi data ki do state** rakhna aur [[useEffect]] se barabar karte rehna. State common parent me lift karo, neeche props do.`,
    `Har cheez ko [[App]] ya global store me daal dena. Faltu re-render aur uljhan. Pehle **wahin** rakho jahan chahiye; zaroorat par hi upar.`],
  quiz:[
    {q:`Lifting state up kab karte ho?`, a:`Jab **do ya zyada components** ko ek hi badalne wali jaankari chahiye: state unke **nazdeeki common parent** me, value aur handler props se.`},
    {q:`[[key]] badalne se kya hota hai?`, a:`React use **alag component** maanta hai: purana unmount, naya mount, state **shuruaati** par. Props badalne par poora reset chahiye to yahi saaf tareeka.`}],
  recap:`State wahin rakho jahan chahiye; share karni ho to common parent me lift karo. Ek jaankari, ek jagah. State tree ki jagah se judti hai; [[key]] badal kar reset karo.`,
  can:[`Do components ko ek lifted state se sync kar sakte ho.`, `Kisi state ki sahi jagah chun sakte ho aur [[key]] se form/chat reset kar sakte ho.`]},
];

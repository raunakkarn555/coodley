// Stage 1.6 · Chapter c1-6-5 (React Native Overview) · topics 10-12
module.exports = [
{ i:10, slug:'build-expo-habit-expense-tracker', icon:'wrench', title:'Build: a mobile app (habit tracker or expense tracker) with Expo, navigation and local storage',
  hook:`Cycle seekhna **kitabon se nahi, cycle chalakar** hota hai. Mobile bhi aisa hi: **ek chhota asli app apne phone par chalao** — tab hi sab concepts jud jaate. Ye project **ek app me sab seekh** dikhata: **Expo setup, screens, navigation, FlatList, form, local storage, aur apne phone par chalana.** Habit tracker ya expense tracker — **jo pasand**, dono ka dhaancha ek.`,
  points:[
    `**Goal:** **2-3 screens ka app**, **data phone me save** (band-khuli par bhi rahe), **apne phone par chal raha.** **Resume me likhne layak** — "Expo + React Native app, navigation, local persistence, real device par test."`,
    `**Option A — Habit tracker:** **habits ki list**, **roz tick**, **streak** (lagataar din), **daily reminder** (local notification, optional). **Option B — Expense tracker:** **kharch jodo** (amount, category, date), **list + total**, **category-wise summary.** (Rupees ke liye [[Intl.NumberFormat('en-IN', ...)]] — **verify karo** format.)`,
    `**Phase 0 — Plan:** **3 screens:** (1) **List/Home**, (2) **Add/Edit**, (3) **Summary/Stats.** **Data shape** pehle: habit — [[{ id, name, doneDates: [] }]]; expense — [[{ id, amount, category, date }]]. **Wireframe haath se.**`,
    `**Phase 1 — Setup:** [[npx create-expo-app@latest]], **Expo Router** (template me aa jaata), **TypeScript** (agar chaaho). [[npx expo start]] → **phone par Expo Go se QR.** **Git init + commit.**`,
    `**Phase 2 — Navigation:** **bottom tabs** (Home, Add, Stats) **ya** **stack** (list → add). **File-based routes** banao. **Back/navigation** theek chale.`,
    `**Phase 3 — UI:** **FlatList** me items, **Pressable** rows, **TextInput** form, **StyleSheet**, **safe area.** **Empty state** ("abhi koi habit nahi — pehla jodo") aur **keyboard** (form ke upar na aaye — [[KeyboardAvoidingView]]). **Accessibility labels.**`,
    `**Phase 4 — State aur storage:** **Context ya Zustand** me data, **AsyncStorage me persist** (load on start, save on change). **Pehle seedha AsyncStorage**, phir chaaho to **SQLite** ya **Zustand persist middleware** (**verify karo**). **try/catch** JSON ke saath. **Loading state** (storage padhte waqt).`,
    `**Phase 5 — Features:** **Habit:** streak ginti (date logic — **timezone/din badalne** par dhyan), **local reminder.** **Expense:** **category filter, mahine ka total**, **delete (swipe ya long-press)**. **Validation:** amount number ho, khaali na ho.`,
    `**Phase 6 — Polish:** **dark mode** ([[useColorScheme]]), **haptics** (tick par halka), **icons**, **splash/app icon** (app.json). **Chhote animations** (hona zaroori nahi).`,
    `**Phase 7 — Test aur release-taiyari:** **asli phone + ek low-end Android** par chalao; **preview APK** ([[eas build --profile preview]]) **dosto ko bhejo.** **README** (screenshots, kaise chalayein). **Bonus:** store checklist (privacy policy page) — **publish zaroori nahi.**`,
    `**Testing (chhota):** logic (streak/total) ke **unit tests** ([[Jest]]/Vitest — RN me Jest aam, **verify karo**), aur **React Native Testing Library** se ek screen. Dekho **frontend testing** chapter ka rtl wala seekh.`,
    `**Galtiyan:** (1) **Sab ek file me.** (2) **Data save na karna** (band karte hi gaya). (3) **ScrollView + map.** (4) **Keyboard form dhak de.** (5) **Date/streak me timezone bug.** (6) **Sirf emulator** par test. (7) **Bina README/screenshots** ke chhod dena.`
  ],
  code:{demo:false, src:`// ---------- Project dhaancha (Expense tracker ka udaharan) ----------
// app/
//   _layout.tsx                 -> root (Provider + Stack)
//   (tabs)/_layout.tsx          -> tabs: Home, Add, Stats
//   (tabs)/index.tsx            -> expense list (FlatList) + total
//   (tabs)/add.tsx              -> form
//   (tabs)/stats.tsx            -> category-wise total
// src/
//   store/expenses.ts           -> Zustand store + AsyncStorage persist
//   utils/money.ts              -> format + total helpers (unit test yahan)

// src/store/expenses.ts — Zustand + persist (API verify karo)
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useExpenses = create(
  persist(
    (set) => ({
      items: [],
      add: (e) => set((s) => ({ items: [{ id: String(Date.now()), ...e }, ...s.items] })),
      remove: (id) => set((s) => ({ items: s.items.filter((x) => x.id !== id) })),
    }),
    { name: 'expenses-v1', storage: createJSONStorage(() => AsyncStorage) }
  )
);

// src/utils/money.ts — pure functions (test karna aasaan)
export const total = (items) => items.reduce((sum, x) => sum + x.amount, 0);
export const byCategory = (items) =>
  items.reduce((acc, x) => ({ ...acc, [x.category]: (acc[x.category] || 0) + x.amount }), {});
export const inr = (n) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(n);   // verify karo

// Test (Jest) — logic ka
// expect(total([{amount: 100},{amount: 50}])).toBe(150);
// expect(byCategory([{category:'chai',amount:20},{category:'chai',amount:30}])).toEqual({chai:50});`, note:`Ye dhaancha ek udaharan hai; zustand persist aur package naam versions ke saath badalte hain, verify karo. Logic ko pure functions me rakho taaki test aasaan ho.`},
  mistakes:[
    `**Data persist na karna** aur **sab ek file** me likhna. Storage (AsyncStorage/SQLite) jodo aur logic ko alag, test-yogya functions me rakho.`,
    `**Sirf emulator** par test karna aur **keyboard form dhak de** ya **date/timezone** bug na dekhna. Asli aur low-end phone par chalao.`],
  quiz:[
    {q:`Is project se kaun se concepts saath seekhte ho?`, a:`**Expo setup, file-based navigation (tabs/stack), FlatList aur forms, StyleSheet/flexbox, state (Context/Zustand), local persistence (AsyncStorage), asli phone par chalana, preview APK**, aur chhote tests.`},
    {q:`Data app band karne par bhi kaise bachega?`, a:`**AsyncStorage** (ya SQLite) me **save on change, load on start.** Zustand persist middleware ye aasaan karta. JSON parse par try/catch aur load ke waqt loading state.`}],
  recap:`Habit ya expense tracker: 3 screens, Expo Router navigation, FlatList + form, StyleSheet, Zustand/Context state, AsyncStorage persistence. Logic pure functions me aur unit test. Asli + low-end phone par chalao, preview APK dosto ko. README aur screenshots. Timezone aur keyboard bugs dhyan se.`,
  can:[`Expo me multi-screen app data persistence ke saath bana sakte ho.`, `Use asli phone par chala kar preview APK share kar sakte ho.`]},

{ i:11, slug:'interview-rn-how-it-works-bridge-new-architecture', icon:'help', title:'Interview: How does React Native work under the hood — old bridge vs new architecture?',
  hook:`Do **dukaan** socho: pehle **ek dukandaar aur ek godown-wala** sirf **chitthi (bridge)** se baat karte — har baar **likho, bhejo, intezaar karo.** Nayi vyavastha me **dono ek hi kamre me, seedhe baat** karte. Yahi **RN ka purana bridge vs naya architecture** hai. Interviewer **"React Native kaise kaam karta?"** isliye poochta ki **samajh dikhe** — sirf "JS se app banta" nahi. Dhaancha: **"Threads → purana bridge → uski dikkat → naya (JSI, Fabric, TurboModules) → fayda → mera anubhav."**`,
  points:[
    `**Interviewer kya dekhta hai:** (1) **Threads ka samajh** (JS thread, UI thread). (2) **Bridge kya aur kyun dheema.** (3) **New architecture ke parts** aur **fayde.** (4) **Honest** — jahan pakka na pata, **"verify karo"** bolna. (5) **Practical asar** (performance, startup).`,
    `**Mool tasveer — teen cheezein:** (1) **JavaScript** (tumhara React code) — **JS engine** me chalta (**Hermes**). (2) **Native/UI side** (Android/iOS asli views). (3) **Beech ka jod** — JS aur native ek doosre se **kaise baat karte.** Purane aur naye architecture ka farak **isi jod** me hai.`,
    `**Threads:** **JS thread** (tumhara logic, React render), **UI/main thread** (asli screen draw, touch), aur **background threads** (layout/shadow-tree ka kaam). **Main thread ko free rakhna** zaroori, warna **jank.**`,
    `**Purana architecture — "Bridge":** JS aur native **asynchronous messages (JSON)** se baat karte — **serialize karo, queue me daalo, doosri taraf padho.** **Batched aur async.** Matlab **"abhi ke abhi jawab"** nahi mil sakta.`,
    `**Bridge ki dikkat:** (1) **JSON serialize/deserialize ka kharch.** (2) **Hamesha async** — **seedha call nahi**, scroll jaisi cheez me **late/atakna.** (3) **Bhaari data** (bade list/props) par **bottleneck.** (4) **Startup par saare native modules load.** Isse kuch apps me **jank aur dheema startup.**`,
    `**Naya architecture ke 4 parts (naam yaad rakho):** **JSI** (JavaScript Interface) — JS **seedha native objects/functions** se jud sakta, **bina JSON bridge ke**, aur **synchronous** bhi. **Fabric** — **naya rendering system** (UI banana), **concurrent React** features ke saath. **TurboModules** — native modules **lazy load** (jab zaroori), JSI par. **Codegen** — **type-safe interfaces** auto generate.`,
    `**Fayde (saaransh):** **seedha/sync call**, **kam overhead**, **tez startup (lazy modules)**, **behtar UI responsiveness** (concurrent rendering, layout sync). **React 18+ features** (transitions, Suspense) ka sahi sahaara. **Type safety** (Codegen).`,
    `**Status (verify karo!):** **New Architecture** ab **naye RN versions me default** hai aur **purana bridge dheere-dheere hat raha** — **exact version aur Expo SDK ka support** hamesha **official docs/blog** se dekho. Interview me bolo: "**mere jaankari ke hisaab se default hai, par version verify karna chahiye.**" (Isse **imaandaari** dikhti.)`,
    `**Hermes:** RN ka **JS engine** — **bytecode precompile** (tez startup, kam memory). **Production release me ON.** JavaScriptCore se alag. (Version-wise default **verify karo.**)`,
    `**Practical asar tumhare liye:** (1) **Library compatibility** — kuch purani libraries naye architecture par **update chahiye** (**verify karo**). (2) **Bhaari kaam JS thread par** mat daalo (list me heavy compute) → **UI jank.** (3) **Animations UI thread par** (Reanimated jaisi libs) — **JS thread block hone par bhi smooth** (**verify karo**).`,
    `**Sample answer (60 sec):** "RN me mera JS code Hermes engine me chalta, aur native side asli views banata. Pehle dono **asynchronous JSON bridge** se baat karte the — jo serialization aur async ke kaaran dheema ho sakta tha. **New architecture** me **JSI** se JS seedha native se judta hai, **Fabric** naya renderer hai, **TurboModules** lazy-loaded native modules hain, aur Codegen type-safety deta. Isse startup aur responsiveness behtar. Exact default version main docs se verify karta."`,
    `**Galtiyan:** (1) **"RN webview hai"** bolna. (2) **Bridge ko aaj bhi sahi** maan lena (new arch ko na jaanna). (3) **Naam ratna, matlab nahi** (JSI/Fabric ka kaam na bata paana). (4) **Pakka na hone par bhi confident jhooth.** (5) **Performance ke practical asar** na batana.`
  ],
  code:{demo:false, src:`# RN under the hood — ek page (naam aur default status verify karo)

TumhaaraReactCode (JS)  --Hermes engine-->  JS thread
                                              |
              PURANA:  async JSON "Bridge"    |    NAYA:  JSI (seedha, sync bhi ho sakta)
                                              v
                                       Native (UI thread) -> asli Android/iOS views

Purana bridge:   serialize(JSON) -> queue -> deserialize   (async, overhead, bhaari data par dheema)
Naya (4 parts):
  JSI           JS <-> native seedha (bina JSON bridge)
  Fabric        naya renderer (concurrent React ke saath)
  TurboModules  native modules lazy-load (jab zaroori)
  Codegen       type-safe native interfaces generate

# Jank se bachne ke niyam (dono me kaam ke)
- JS thread par bhaari compute mat karo
- Animations UI thread par chalao (Reanimated jaisi libs — verify karo)
- Bade lists ke liye FlatList/FlashList
- Release build + Hermes ON me performance naapo`, note:`Ye mool tasveer hai. New architecture ka default status aur exact version RN/Expo docs se verify karo. Naam yaad karne se zyada zaroori hai ki har ek ka kaam samjho.`},
  mistakes:[
    `**RN ko webview** batana ya **purana bridge aaj bhi aisa hi** maan lena. New architecture (JSI, Fabric, TurboModules) ka naam aur kaam bata paao.`,
    `**Naam ratna par matlab na batana**, ya **pakka na hone par bhi confident jhooth.** Jahan unsure ho, "docs se verify karunga" bolo.`],
  quiz:[
    {q:`Purane RN bridge ki mukhya dikkat kya thi?`, a:`JS aur native **async JSON messages** se baat karte: **serialize/deserialize ka kharch**, **hamesha async** (seedha call nahi), **bhaari data par bottleneck**, aur startup par saare modules load. Isse jank/dheema startup ho sakta tha.`},
    {q:`New architecture ke parts aur ek-ek line ka kaam.`, a:`**JSI** — JS seedha native se (bina JSON bridge). **Fabric** — naya renderer. **TurboModules** — native modules lazy-load. **Codegen** — type-safe interfaces generate. Fayda: kam overhead, tez startup, behtar responsiveness.`}],
  recap:`JS (Hermes) logic chalata, native asli views banata. Purana bridge async JSON se baat karta: overhead aur dheema. Naya architecture: JSI (seedha), Fabric (renderer), TurboModules (lazy), Codegen (types). Fayda: tez startup aur responsiveness. Default status aur versions verify karo. Bhaari kaam JS thread par nahi.`,
  can:[`60 second me RN under the hood samjha sakte ho.`, `Purane bridge aur naye architecture ka farak aur uske parts bata sakte ho.`]},

{ i:12, slug:'interview-when-not-react-native', icon:'help', title:'Interview: When would you not choose React Native?',
  hook:`Ek achha **doctor har bimari me wahi dawa** nahi deta — **kab dawa na do** ye jaanna bhi **kala** hai. Interviewer ye isliye poochta kyunki jo **sirf "RN sabse achha" bole**, wo **hype** me hai; jo **"kab nahi"** bhi bataye, wo **soch-samajh** wala hai. Dhaancha: **"Kab chunta hoon (fit) → kab nahi (red flags) → vikalp kya → faisla kaise (sawal) → mera anubhav."**`,
  points:[
    `**Interviewer kya dekhta hai:** (1) **Balanced soch** (na hype, na dushmani). (2) **Trade-offs** pehchaan. (3) **Concrete red flags.** (4) **Vikalp** pata (native, Flutter, PWA, web). (5) **Team/business** context ka khayal.`,
    `**Pehle jahan RN theek hai (1 line):** **business apps** (e-commerce, social, fintech UI, delivery), **JS/React team**, **jaldi launch**, **ek codebase**, **zyadatar standard UI.** Ye "kab chuno" ki neev; ab **"kab nahi."**`,
    `**Red flag 1 — Heavy graphics/games/AR/3D:** **60-120 FPS custom rendering**, game engines, **AR/VR**, bahut heavy animations → **native ya game engine (Unity)** behtar. RN UI ke liye hai, game engine nahi.`,
    `**Red flag 2 — Deep OS/hardware integration:** **background services, Bluetooth/NFC ka kaafi gehra kaam, custom camera pipelines, widgets, watch/TV apps, naye OS features turant** → **native modules likhne** padte; agar **zyadatar app wahi** hai to **pure native** seedha behtar.`,
    `**Red flag 3 — Team ke paas native skills nahi aur jaldi nahi, ya ulta:** **bada, mature native team + kai saal ka native codebase** — rewrite ka **fayda nahi.** (Ya naye feature ke liye **brownfield RN** jodna alag option.)`,
    `**Red flag 4 — Platform-specific "polish" sabse upar:** **har OS ka pixel-perfect native feel**, **platform ke naye UI components** turant (jaise naye OS design) — RN me **thodi der** lag sakti (library update). **Premium/design-led** app jahan ye **dealbreaker.**`,
    `**Red flag 5 — Bahut chhota app size ya bahut kam device (very low-end)** par **kadi performance** — RN me **Hermes + JS bundle** ka thoda bojh; **bahut simple app** ke liye **native ya PWA** halka. (Naapo, andaza nahi.)`,
    `**Red flag 6 — Sirf content/utility, web hi mukhya:** **store ki zaroorat nahi, device features kam** → **PWA/responsive web** sasta aur jaldi. **Do codebase bachana** hai to **web se shuru.**`,
    `**Red flag 7 — Ecosystem/maintenance risk:** **zaroori native library RN me maujood nahi / purani**, **upgrade ka bojh** (RN versions badalte, **new architecture migration**) uthane ki **team capacity nahi** → vikalp tolna. **Third-party dependency** ka risk.`,
    `**Faisle ke 6 sawal:** (1) **Team ka skill?** (2) **Performance/graphics ki zaroorat?** (3) **Device features kitne gehre?** (4) **Time-to-market/budget?** (5) **Web + mobile code share?** (6) **Lambi umar/maintenance?** Inke jawab se **RN, Flutter, native ya PWA** nikalta. Dekho **rn-vs-flutter-pwa-native.**`,
    `**Sample answer (60 sec):** "Main RN tab chunta jab team JS/React me strong ho aur app mostly standard UI ho. Par **heavy graphics/games/AR**, **bahut gehra OS/hardware integration (background, BLE/NFC)**, ya **jab har-OS native polish dealbreaker** ho to main **native (ya Unity)** dekhta. **Sirf content/utility** ho to **PWA**. Agar zaroori library RN me na ho aur upgrade ka bojh team na utha sake, to bhi vikalp tolta. Faisla team skill, performance, device features aur time/budget par."`,
    `**Galtiyan:** (1) **"RN kabhi galat nahi"** (hype). (2) **Sirf "slow hai"** bolna (bina saboot). (3) **Vikalp na batana.** (4) **Team/business context** ignore. (5) **Purani jaankari** (bridge wale dinon ki shikayat) — new architecture ke baad badli (**verify karo**).`
  ],
  code:{demo:false, src:`# "RN kab nahi" — jawab ka dhaancha (60 second)

1) Pehle: RN kab theek (standard UI business apps, JS team, jaldi, ek codebase)
2) Phir red flags:
   - Heavy graphics / games / AR / 3D        -> native ya game engine
   - Gehra OS/hardware (background, BLE/NFC) -> native (RN me bhi native module likhna padega)
   - Bada mature native team/codebase        -> rewrite ka fayda nahi
   - Har-OS native polish dealbreaker        -> native
   - Sirf content/utility, store zaroori nahi -> PWA / web
   - Zaroori library nahi / upgrade bojh     -> vikalp tolo
3) Vikalp: native, Flutter, PWA, web
4) Faisle ke sawal: team skill? performance? device features? time/budget? code share? maintenance?

# Yaad rakho: "kab nahi" bolna kamzori nahi, soch-samajh ki nishani hai.
# Aur purani shikayatein (bridge-era) naye architecture ke baad badli ho sakti hain — verify karo.`, note:`Ye jawab ka dhaancha hai, kadak niyam nahi. Balanced raho: pehle fit, phir red flags, phir vikalp aur faisle ke sawal. Version-specific baatein verify karo.`},
  mistakes:[
    `**"RN kabhi galat nahi"** ya sirf **"slow hai"** bolna. Concrete red flags (graphics, gehra OS integration, native polish) aur saboot ke saath balanced raho.`,
    `**Vikalp aur context na batana.** Native, Flutter, PWA ke naam lo aur team skill, time, budget se faisla samjhao.`],
  quiz:[
    {q:`RN ke khilaaf 3 concrete red flags batao.`, a:`(1) **Heavy graphics/games/AR/3D.** (2) **Gehra OS/hardware integration** (background, BLE/NFC, widgets). (3) **Har-OS native polish dealbreaker** ya bada mature native team/codebase. (Sirf content/utility ho to PWA.)`},
    {q:`Faisla kaise loge ki RN chuno ya nahi?`, a:`Sawal: **team ka skill, performance/graphics zaroorat, device features kitne gehre, time/budget, web+mobile code share, lambi umar ka maintenance.** Inse RN, Flutter, native ya PWA me se chunta hoon.`}],
  recap:`Pehle RN kab fit: standard UI business apps, JS team, jaldi, ek codebase. Red flags: heavy graphics/AR, gehra OS/hardware integration, native polish dealbreaker, mature native team, content-only (PWA), library/upgrade risk. Vikalp: native, Flutter, PWA. Faisla team skill, performance, features, budget se. Hype se bachna.`,
  can:[`Balanced 60 second jawab de sakte ho: RN kab chunna aur kab nahi.`, `Red flags ke saath vikalp aur faisle ke sawal bata sakte ho.`]},
];

// Extra depth for Stage 1.5 · Chapter 6 (TypeScript with React) · topics 0-14 (keyed by slug)
module.exports = {
'why-typescript': {
  deep:[
    ['Compile ka safar: TS se JS tak (type-check aur emit alag)', `TypeScript ke do alag kaam hain: **(1) type-check** (galtiyan dhoondhna) aur **(2) emit** (JavaScript banana). Vite/Next.js me **emit** ka kaam bundler ([[esbuild]]/[[SWC]]) karta hai — wo types **bas hata deta** hai (bahut tez, par **jaanch nahi karta**). **Jaanch** ka kaam [[tsc --noEmit]] ya editor karta hai. Isliye **\"build chal gaya\" ka matlab \"types sahi\" nahi** ho sakta — CI me [[tsc --noEmit]] alag chalao. **Types erased** hone ka matlab: run-time par [[typeof User]] jaisa kuch nahi; [[interface]] se [[instanceof]] nahi; aur [[enum]] jaise kuch features **asli JS code** bhi banate.`],
    ['TS ka asli fayda: bade code ko samajhna aur badalna', `Chhote code me TS ka fayda kam dikhta; **bade code me** badhta hai: (1) **Naye banda** code padhe to types **dastavez** ka kaam karte. (2) **Refactor** ke baad **kya toota** turant pata. (3) **API ke contract** ( [[props]], response) **likhe hue** — team me galat-fehmi kam. (4) **Autocomplete** ki wajah se kam dastavez kholna. **Keemat:** seekhna, thoda zyada likhna, aur kabhi **\"type ki ladai\"** (jatil types). **Sach:** aadhe se zyada fayda **simple types** se milta — jatil generics ki zaroorat kam padti. Is liye **simple se shuru.**`]],
  compare:{title:'JavaScript vs TypeScript', head:['Pehlu','JavaScript','TypeScript'], rows:[
    ['Galti kab pata','**Chalne par** (run-time)','**Likhte hi** (compile-time)'],
    ['Autocomplete','Anumaan','**Saccha** (types se)'],
    ['Refactor','Daravna','**Safe**'],
    ['Run-time jaanch','Nahi','**Nahi** (Zod chahiye)'],
    ['Seekhna','Aasaan','Thoda zyada']]},
  before:[['jsx','JSX ka syntax.'],['props','Props jinhe ab type milega.'],['zod-validation','Run-time jaanch ka doosra hissa.'],['nextjs-file-routing','[[.tsx]] files.']],
  after:[['tsconfig-json','TS ke niyam.'],['ts-basic-types','Pehle types.'],['react-typescript-components','React me TS.'],['testing-pyramid-frontend','Types + tests.']] },

'tsconfig-json': {
  deep:[
    ['Tsconfig ka milaan: kaun padhta hai (editor, tsc, bundler)', `[[tsconfig.json]] ko **teen** log padhte hain: (1) **Editor (VS Code)** — red underline aur autocomplete isi se. (2) **[[tsc]]** — [[tsc --noEmit]] se poori jaanch. (3) **Bundler** (Vite/Next) — **kuch hi** options padhta ([[jsx]], [[paths]], [[target]] ke kuch roop); **type-check nahi** karta. **Isliye alag-alag jagah alag nateeja** ho sakta: editor khush par build me \"cannot resolve\" ([[paths]] ka bundler me alias na hona) ya build khush par [[tsc]] me error. **Teeno ko mel me rakho.** Monorepo me ek **base [[tsconfig]]** aur har package me [[extends]].`],
    ['Strict ke andar kya hai aur dheere-dheere kaise chalu karein', `[[strict]] ek chhatri hai: [[noImplicitAny]], [[strictNullChecks]], [[strictFunctionTypes]], [[strictBindCallApply]], [[strictPropertyInitialization]], [[noImplicitThis]], [[useUnknownInCatchVariables]], [[alwaysStrict]]. **Purane JS project** me ek saath on karne par **sainkdon error.** Tareeka: (1) [[strict: false]] se shuru, [[allowJs]]. (2) **Ek-ek flag** ([[noImplicitAny]] pehle, phir [[strictNullChecks]]) — har flag par errors theek karo. (3) Naye files [[.ts]] me. (4) Aakhir me [[strict: true]]. **Naye project me seedha [[strict]]** — baad me badalne se mushkil.`]],
  compare:{title:'Zaroori tsconfig options', head:['Option','Kaam','Aam value'], rows:[
    ['[[strict]]','Sakht jaanch ki chhatri','[[true]] (hamesha)'],
    ['[[target]]','Kaun si JS version','[[ES2022]]'],
    ['[[module]] / [[moduleResolution]]','Import kaise dhundhna','[[ESNext]] / [[bundler]]'],
    ['[[jsx]]','React ka JSX','[[react-jsx]] (Next: [[preserve]])'],
    ['[[paths]]','Import alias','[[\"@/*\": [\"src/*\"]]]'],
    ['[[noEmit]]','Sirf jaanch','[[true]] (bundler wale project)']]},
  before:[['why-typescript','TS kyun.'],['jsx','JSX ka transform.'],['nextjs-env-variables','Config ka vichaar.']],
  after:[['ts-basic-types','Types ka aarambh.'],['ts-declaration-files','[[types]], [[.d.ts]].'],['react-typescript-components','React + TS.'],['testing-pyramid-frontend','Test me TS config.']] },

'ts-basic-types': {
  deep:[
    ['Types ek set hain: subtype aur assignability', `Type ko **values ka set** samjho: [[string]] = saare strings; [[\"a\"]] = sirf ek ({[[\"a\"]]}). **Chhota set bade me ja sakta**: [[\"a\"]] ko [[string]] me de sakte ([[assignable]]), ulta nahi. [[unknown]] = **sab values** (sabse bada set); [[never]] = **khaali set** (kuch nahi); [[any]] = **special — dono taraf chalta** (isi liye type system todta). Isse **union** ([[A | B]] = dono sets ka jod), **intersection** ([[A & B]] = common hissa), aur [[never]] ( [[string & number]] = khaali) sab **ek hi tasveer** se samajh aate. **Ye ek soch poore TS ko aasaan bana deti.**`],
    ['Structural typing: TS naam nahi, shape dekhta hai', `TS me do types **bina naam ke, sirf shape se** milte: [[type A = { x: number }]], [[type B = { x: number }]] — dono **interchangeable.** Isse **duck typing** kehte ( \"agar wo batakh jaisa chalta aur bolta hai...\"). **Extra fields:** [[const p = { x: 1, y: 2 }; const a: A = p]] **chalta** (extra [[y]] theek, kyunki variable hai); par [[const a: A = { x: 1, y: 2 }]] (seedha literal) **error** (**excess property check** — typo pakadne ke liye). **Nateeja:** TS me object ki **kism class se nahi, shape se** tay hoti — Java/C# se alag.`]],
  compare:{title:'any vs unknown vs never', head:['Type','Matlab','Use karna','Kab'], rows:[
    ['[[any]]','Jaanch band','Kuch bhi','Lagbhag kabhi nahi'],
    ['[[unknown]]','Kuch bhi, par jaanch ke baad','Narrow karke','Bahar ka data, [[catch]]'],
    ['[[never]]','Koi value nahi','Kabhi nahi lautta','Exhaustive check, [[throw]]'],
    ['[[void]]','Kuch nahi lautata','Return type','Callbacks, [[log]]']]},
  before:[['why-typescript','TS kyun.'],['tsconfig-json','[[strict]] aur [[strictNullChecks]].'],['usestate','State ke values.']],
  after:[['ts-type-inference','TS khud kab samajhta.'],['ts-union-intersection','Types jodna.'],['ts-type-narrowing','[[unknown]] ko narrow karna.'],['interview-unknown-vs-any-generics','Interview sawal.']] },

'ts-type-inference': {
  deep:[
    ['Control flow analysis: TS code padhta hai', `TS sirf **declaration** nahi, code ka **flow** padhta hai. [[let x: string | number = \"a\"]] — [[x]] ab **[[string]]** hai (assign ke baad narrow). [[if (typeof x === \"number\")]] ke andar [[number]]. [[return]]/[[throw]] ke baad ka code **unreachable**. Isliye **variable ka type jagah-jagah badalta** dikhta — hover karke dekho. Ye **narrowing** ka aadhaar hai (aage). **Kaam ka sabak:** annotation zyada nahi, **flow saaf** rakho — early return, [[const]], chhote function — to TS **khud** sab samajh leta.`],
    ['Inference kab dhokha deta aur kaise pakdein', `(1) **Khaali collection:** [[const xs = []]] → ([[any[]]] ya [[never[]]]) — annotate. (2) **Object me literal widening:** [[{ mode: \"dark\" }]] → [[string]] — [[as const]]/annotate. (3) **Callback me variable badla:** narrowing toot-ti. (4) **Ternary/&& se union:** [[cond && \"a\"]] → [[false | \"a\"]] ([[\"\"]]/[[0]] jaise falsy bhi). (5) **[[JSON.parse]], [[res.json()]]** → [[any]] (inference nahi). **Pakadne ka tareeka:** (a) **hover**; (b) [[satisfies]] se jaanch; (c) kabhi-kabhi **[[type X = typeof value]]** se dekho; (d) galat anumaan ho to **annotate** — [[as]] se mat dabao.`]],
  compare:{title:'Kab likhein, kab chhodein', head:['Jagah','Annotate?','Wajah'], rows:[
    ['Function parameters','**Haan**','TS infer nahi kar sakta'],
    ['Khaali [[[]]]/[[null]] shuruaat','**Haan**','Anumaan galat/tang'],
    ['[[const]] local variable','Nahi','Khud pata'],
    ['Callback parameters','Nahi','Contextual typing'],
    ['Exported function ka return','**Haan (achha)**','Contract/galti jaldi'],
    ['Bahar ka data ([[JSON]])','**Haan / Zod**','[[any]] aata hai']]},
  before:[['ts-basic-types','Types ke naam.'],['usestate','[[useState]] ka inference.'],['jsx','Props ka inference.']],
  after:[['ts-interfaces-vs-types','Types ko naam dena.'],['ts-literal-types','[[as const]] aur literal.'],['ts-generics','Inference + generics.'],['typescript-react-hooks','Hooks me kab generic.']] },

'ts-interfaces-vs-types': {
  deep:[
    ['Structural typing aur excess property check', `Dono ([[interface]]/[[type]]) **shape** se kaam karte — naam se nahi. **Seedha object literal** me extra field to **error** (typo pakadne ke liye): [[const u: User = { id: 1, name: \"R\", emial: \"x\" }]] ([[emial]] typo — error). Par **variable ke raaste** nikal jaata. **Props** me ye bahut kaam ka: [[<Button lable=\"x\" />]] turant error. **Extra chahiye** to [[& { [key: string]: unknown }]] ya [[Record]]. Ye **TS ka safety-net** hai jo [[any]] hate hi chala jaata.`],
    ['Public API aur library ke liye kaun sa', `**Library likh rahe ho** to [[interface]] (merging se users **extend** kar sakte — jaise [[Window]]), aur **[[type]]** union/computed ke liye. **App ke andar** ek hi ko chuno. **Zod/Prisma/tRPC** jaise tools se **types nikaalo** ([[z.infer]], [[Prisma.UserGetPayload]]) — haath se **dohrav** na likho: **source of truth ek** (schema), types **derived.** Isse API/DB badalne par types apne aap sahi.`]],
  compare:{title:'interface vs type', head:['Pehlu','[[interface]]','[[type]]'], rows:[
    ['Extend','[[extends]]','[[&]]'],
    ['Declaration merging','**Haan**','Nahi'],
    ['Union / tuple / primitive','Nahi','**Haan**'],
    ['Mapped / conditional','Nahi','**Haan**'],
    ['Sirf object shape ke liye','Haan','Haan']]},
  before:[['ts-type-inference','Kab annotate.'],['props','Props ka shape.'],['zod-validation','[[z.infer]].']],
  after:[['ts-union-intersection','[[&]] aur [[|]] gehra.'],['ts-utility-types','Ek type se baaki.'],['ts-declaration-files','Merging ka asli upyog.'],['react-typescript-components','Props types.']] },

'ts-union-intersection': {
  deep:[
    ['Impossible states ko type se asambhav banana', `Zyadatar UI bugs **\"aisi halat jo hone hi nahi chahiye\"** se aate: [[isLoading: true]] aur [[data]] dono, ya [[error]] aur [[data]] dono. **Booleans ka jaal** ([[2^n]] mel) me kai **galat mel** ban sakte. **Discriminated union** me **sirf sahi mel** likhe ja sakte: [[idle]] | [[loading]] | [[success + data]] | [[error + message]] — **4 hi halat.** Isse (1) UI me [[switch]] **saaf**, (2) naya state jodne par **compile error** jahan chhoota, (3) **test kam** (galat mel ban hi nahi sakte). **\"Make impossible states impossible\"** — functional programming ka mashhoor niyam.`],
    ['Union ka naya rang: variants aur polymorphic props', `**Variants:** [[type Props = { as: \"a\"; href: string } | { as: \"button\"; onClick: () => void }]] — [[as=\"a\"]] ho to [[href]] zaroori aur [[onClick]] nahi. **Result type:** [[{ ok: true; value: T } | { ok: false; error: E }]] (Rust ka [[Result]] jaisa) — error ko **value** ki tarah lautao, [[throw]] ki jagah. **Event types:** [[type Action = ...]] (useReducer). **API response:** [[type R = Success | ValidationError | ServerError]]. **Intersection ka upyog:** [[Props & React.ComponentPropsWithoutRef<\"button\">]] — apne + native props. **Dhyan:** intersection me **takrate fields** → [[never]].`]],
  compare:{title:'State modeling ke tareeke', head:['Tareeka','Impossible states?','Padhna'], rows:[
    ['Alag booleans ([[isLoading]], [[isError]])','**Ban sakti hain**','Mushkil (if ka jaal)'],
    ['Ek [[status]] string + optional [[data?]]','Kuch ban sakti','Theek'],
    ['**Discriminated union**','**Nahi ban sakti**','**Saaf** ([[switch]])'],
    ['State machine library (XState)','Nahi','Bade flows ke liye']]},
  before:[['ts-basic-types','Types ka set.'],['ts-interfaces-vs-types','[[&]] extend.'],['usereducer','Action/state ka vichaar.']],
  after:[['ts-literal-types','Tag ke liye literal.'],['ts-type-narrowing','Union ko narrow.'],['typescript-react-hooks','[[useReducer]] action.'],['build-saas-dashboard-nextjs','Async states.']] },

'ts-literal-types': {
  deep:[
    ['[[as const]] aur [[readonly]] ki gehraai', `[[as const]] teen kaam ek saath: (1) **literal** types ([[\"a\"]], [[3]]), (2) **[[readonly]]** (object/array badal nahi sakte), (3) array ko **tuple** banata ([[readonly [\"a\",\"b\"]]]). **Config/route tables** me bahut kaam ka: [[const routes = { home: \"/\", blog: \"/blog\" } as const]]; [[type Route = (typeof routes)[keyof typeof routes]]] → [[\"/\" | \"/blog\"]]. **Dhyan:** [[as const]] sirf **compile-time** hai — run-time par freeze nahi ([[Object.freeze]] alag). Aur [[satisfies]] ke saath ([[as const satisfies Record<...>]]) **jaanch + tang type** dono.`],
    ['Literal unions se design: enum, config aur safe API', `**Enum ki jagah:** [[type Status = \"active\" | \"paused\"]] — **zero run-time**, JSON me seedha ([[\"active\"]]), aur server se **string hi aata**. **Config:** [[const cfg = { retries: 3, mode: \"fast\" } as const satisfies Config]]. **API:** [[function request(method: \"GET\" | \"POST\", path: \`/\${string}\`)]] — typo pakda. **Pitfall:** run-time par type nahi — [[switch (x)]] me default **zaroor** (bahar ka data) aur Zod ([[z.enum]]). **Autocomplete + exhaustive** — yahi asli fayda.`]],
  compare:{title:'Tay values ko type dene ke tareeke', head:['Tareeka','Run-time code','Kab'], rows:[
    ['[[string]]','Nahi','Jab values tay nahi'],
    ['Literal union','**Nahi**','**Aaj ki salaah** — tay values'],
    ['[[as const]] object + [[typeof]]','Haan (object)','List se type + run-time list'],
    ['[[enum]]','**Haan** (code banta)','Purana code']]},
  before:[['ts-type-inference','[[const]] vs [[let]].'],['ts-union-intersection','Union.'],['zod-validation','[[z.enum]].']],
  after:[['ts-type-narrowing','Literal se narrow.'],['ts-mapped-conditional-types','Template literal types.'],['react-typescript-components','Variant props.'],['nextjs-server-actions','Typed actions.']] },

'ts-type-narrowing': {
  deep:[
    ['Narrowing ka gantavya: control flow aur [[never]]', `TS har [[if]]/[[switch]]/[[return]] ke baad **type ka set chhota karta jaata.** Union ke saare members nikaal do to bacha **[[never]]** — isi liye [[default: const _x: never = s]] **exhaustive check** hai: agar koi member bacha (handle nahi hua) to [[never]] me **nahi** ja sakta → error. **Isi se naya case jodne par jahan-jahan switch hai wahan compile error** aata hai — **bahut bada fayda** bade code me. Aur **early return** (guard clause) se baaki function me type saaf — React ke [[if (loading) return ...]] ka yahi raaz.`],
    ['Run-time jaanch vs type guard: bharosa kisse', `**Type guard** ([[v is User]]) **TS ko vaada** deta hai; **sach me jaanch** tumhare function ke andar hai. **Galat guard = jhooth.** Bahar ke data ke liye: (1) **Zod** ([[schema.safeParse(x)]]) — **sabse surakshit**, type bhi deta. (2) **Chhote guards** ([[typeof]]/[[in]]) — andar ka kaam sach me kare. (3) **[[as]] se dabana** — sabse kam surakshit. **Niyam:** **jahan data tumhare control ke bahar se aaye** (server, user, [[localStorage]], [[URL]]) wahan **run-time jaanch** — types akele kaafi nahi.`]],
  compare:{title:'Narrowing ke tareeke', head:['Tareeka','Kis par','Dhyan'], rows:[
    ['[[typeof]]','Primitives','[[null]] bhi [[object]]'],
    ['[[instanceof]]','Classes ([[Error]], [[Date]])','Interface par nahi'],
    ['[[in]]','Property ki maujoodgi','Tag wala union behtar'],
    ['Discriminated union ([[kind]])','Tagged union','**Sabse saaf**'],
    ['Custom guard ([[v is T]])','Kuch bhi','Galat likha to jhooth'],
    ['Zod [[parse]]','Bahar ka data','**Sabse surakshit**']]},
  before:[['ts-basic-types','[[unknown]] aur [[never]].'],['ts-union-intersection','Union.'],['ts-literal-types','Literal tag.'],['error-boundaries','Error handling.']],
  after:[['ts-generics','Generic guards.'],['typescript-react-hooks','[[catch (e)]], context null.'],['interview-unknown-vs-any-generics','Interview.'],['zod-validation','Run-time jaanch.']] },

'ts-generics': {
  deep:[
    ['Generics andar se: type ka function', `Generic ko **type par chalne wala function** samjho: [[Box<T>]] ek function hai jo [[T]] leta aur ek naya type lautaata. [[Box<string>]] = us function ko [[string]] dena. **Inference** wo hai jab TS [[T]] **tumhare arguments se khud nikaalta.** **Constraints** [[T extends U]] = \"[[T]] ko [[U]] ka subtype hona hi hoga\" (type-level ka **parameter ki jaanch**). Isi soch se [[Array<T>]], [[Promise<T>]], [[Partial<T>]], [[ReturnType<T>]] sab **type-functions** hain. Jab ye samajh aa gaya to **mapped/conditional types** ([[T extends U ? X : Y]]) **type-level if-else** lagne lagte.`],
    ['Generic kab bekaar aur kab ladne ki cheez', `**Bekaar:** [[T]] sirf ek jagah ([[(x: T): void]]) — [[unknown]]/concrete kaafi. **Over-engineering:** 5 type parameters, gehre conditionals — **padhne me mushkil.** **Behtar rasta:** (1) **pehle concrete type** likho, (2) **dohrav** dikhe tab generic banao, (3) **naam do** ([[TItem]], [[TKey]]), (4) **default** ([[T = unknown]]). **Asli upyog:** data-fetch hooks, API wrappers, list/select/table components, store helpers. **Dhyan:** generic component ko [[.tsx]] me [[<T,>]] ya [[<T extends unknown>]] likhna padta (JSX se takrata) — verify.`]],
  compare:{title:'Alag-alag tareeke se same kaam', head:['Tareeka','Type bachti?','Kab'], rows:[
    ['[[any]]','**Nahi**','Kabhi nahi'],
    ['[[unknown]] + narrowing','Haan (jaanch ke baad)','Bahar ka data'],
    ['Overloads','Haan','Kuch fixed combos'],
    ['**Generics**','**Haan, har type ke liye**','Input-output type ka rishta']]},
  before:[['ts-interfaces-vs-types','Shape ko naam.'],['ts-type-inference','Inference.'],['ts-union-intersection','Union.'],['usestate','[[useState<T>]].']],
  after:[['ts-utility-types','Generic utility types.'],['ts-mapped-conditional-types','Type-level functions.'],['typescript-react-hooks','Generic hooks.'],['interview-unknown-vs-any-generics','Interview.']] },

'ts-utility-types': {
  deep:[
    ['Utility types andar se: sab mapped aur conditional se bane', `[[Partial<T>]] = [[{ [K in keyof T]?: T[K] }]]. [[Required<T>]] = [[{ [K in keyof T]-?: T[K] }]]. [[Readonly<T>]] = [[{ readonly [K in keyof T]: T[K] }]]. [[Pick<T, K>]] = [[{ [P in K]: T[P] }]]. [[Record<K, V>]] = [[{ [P in K]: V }]]. [[Omit<T, K>]] = [[Pick<T, Exclude<keyof T, K>>]]. [[Exclude<T, U>]] = [[T extends U ? never : T]]. [[ReturnType<T>]] = [[T extends (...a: any) => infer R ? R : any]]. **Ye sab 1-2 line ke hain** — jab padh liya to **jaadu khatam, auzaar bacha.** Hover → \"Go to definition\" se **asli code** dekh sakte ho.`],
    ['Apne project me utility types ka sahi dhaancha', `**Ek asli type** ([[User]], [[Product]] — aksar **Zod/Prisma se** nikla) aur **derived** types: [[UserListItem = Pick<User, ...>]], [[CreateUserInput = Omit<User, \"id\" | \"createdAt\">]], [[UpdateUserInput = Partial<CreateUserInput>]], [[PublicUser = Omit<User, \"password\">]]. **Props:** [[ComponentProps<typeof X>]]. **Maps:** [[Record<Status, ...>]] (exhaustive). **Naam do:** gehre jaal ki jagah [[type UserPatch = ...]]. **Kal field badla** to sab apne aap — yahi **single source of truth.** (Prisma ke apne [[Prisma.UserCreateInput]] bhi hain.)`]],
  compare:{title:'Kaun sa utility kab', head:['Chahiye','Utility','Udaharan'], rows:[
    ['Sab optional','[[Partial<T>]]','Update/patch'],
    ['Sirf kuch fields','[[Pick<T, K>]]','List item'],
    ['Kuch fields hata','[[Omit<T, K>]]','Public user, create input'],
    ['Key → value map','[[Record<K, V>]]','Status → label'],
    ['Function ka nateeja','[[ReturnType]] / [[Awaited]]','Async data type'],
    ['Component ke props','[[ComponentProps<typeof X>]]','Wrapper component']]},
  before:[['ts-interfaces-vs-types','Asli type.'],['ts-generics','Generic ki samajh.'],['ts-literal-types','[[Record]] keys.']],
  after:[['ts-mapped-conditional-types','Inke andar ka code.'],['react-typescript-components','[[ComponentProps]].'],['prisma-nextjs','Prisma ke types.'],['zod-validation','[[z.infer]].']] },

'ts-mapped-conditional-types': {
  deep:[
    ['Type-level programming: kab roko', `Mapped + conditional + template literal + recursion mil kar **type-level programming** ban jaata (kuch log pure types me [[sort]] likh dete!). **Fayda:** library ke types (Zod, tRPC, TanStack) **bahut surakshit** bante. **Nuksaan:** (1) **error messages** darawne, (2) **compile dheema**, (3) **team ko padhna mushkil**, (4) **jaldi toot-ne wale.** **Niyam:** **app code me saada rakho**; jatil types **library/shared utilities** me aur **test ke saath** ([[expectTypeOf]] — vitest/tsd). Aur **chhote helpers ko saaf naam**. **\"Types bhi code hain\"** — unhe bhi simple, test aur document karo.`],
    ['Zod/Prisma jaisi libraries inhi se kaam karti hain', `[[z.infer<typeof Schema>]] ek **conditional + infer** hai jo schema ka **output type** nikaalta. Prisma ka [[findMany({ select: { id: true } })]] ka return **tum jo select karo** usi shape ka — **mapped + conditional types**. TanStack Query ke [[queryKey]]/[[queryFn]] se data ka type **inference chain**. **Seekhne ka faayda:** library ke types **padh paoge**, error samajh paoge, aur **sahi jagah apna chhota helper** bana paoge. **Pehle utility types pakke karo**, phir ye.`]],
  compare:{title:'Type-level auzaar', head:['Auzaar','Syntax','Kaam'], rows:[
    ['Mapped','[[{ [K in keyof T]: ... }]]','Har key par loop'],
    ['Conditional','[[T extends U ? X : Y]]','Type ka if-else'],
    ['[[infer]]','[[T extends (infer R)[] ? R : never]]','Andar ka type nikaalo'],
    ['Template literal','[[\`on\${Capitalize<E>}\`]]','Strings jodna'],
    ['Key remap','[[as \`get\${...}\`]]','Keys badalna']]},
  before:[['ts-generics','Type-functions.'],['ts-utility-types','Inka istemaal.'],['ts-literal-types','Template literal ki neev.']],
  after:[['react-typescript-components','Typed components.'],['typescript-react-hooks','Typed hooks.'],['ts-declaration-files','Library types ko badhana.'],['trpc-problem-shared-types-no-codegen','End-to-end types.']] },

'react-typescript-components': {
  deep:[
    ['Props ko design karna: variants, polymorphism aur safe defaults', `Achha component ka **API (props)** socho: (1) **Chhota aur saaf** — kam props. (2) **Variants literal union** se ([[variant: \"primary\" | \"ghost\"]]). (3) **Impossible combos nahi** (discriminated union). (4) **Native props aage** ([[ComponentPropsWithoutRef<\"button\">]] + [[...rest]]). (5) **[[children]] ya render prop** ([[ReactNode]]). (6) **Callbacks [[onXxx]]** ke clear types. (7) **Accessibility props** ([[aria-*]]) bhi native se aa jaate. **Polymorphic [[as]] prop** ([[as?: ElementType]]) — advanced, generics ke saath ([[<Box as=\"a\" href=...>]]) — design systems me; shuruat me skip karo.`],
    ['React 19 / purane types me farak aur sahi aadat', `Naye React/types me kuch badlaav: [[ref]] seedha prop (forwardRef kam), [[JSX]] namespace [[React.JSX]], [[useRef]] ko initial value zaroori, [[FC]] se [[children]] hata (pehle hi). **Isliye:** (1) **function par props annotate** karo (aage bhi chalega). (2) **[[ReactNode]]** [[children]] ke liye. (3) **[[ComponentProps]]** se native props. (4) Apne **[[@types/react]] version** ka dastavez dekho (verify). **Aadat:** props ko **naam wale [[type Props]]** me likho aur component ke paas rakho; **export** karo agar doosre use karein. [[any]] props se bacho.`]],
  compare:{title:'Props typing ke tareeke', head:['Tareeka','Fayda','Dhyan'], rows:[
    ['Function par [[Props]]','**Saada, generic ho sakta**','Aaj ki salaah'],
    ['[[React.FC<Props>]]','Purana, kuch jagah milega','Generic mushkil; zaroori nahi'],
    ['[[PropsWithChildren<P>]]','[[children]] jodta','[[ReactNode]] seedha bhi kaafi'],
    ['[[ComponentProps<\"button\">]]','Native props sab','Design-system buttons'],
    ['[[ComponentProps<typeof X>]]','Component ke props nikaalo','Wrapper']]},
  before:[['props','Props ki samajh.'],['why-typescript','TS kyun.'],['ts-union-intersection','Variant union.'],['ts-generics','Generic components.'],['ts-utility-types','[[ComponentProps]].'],['jsx','JSX types.']],
  after:[['typescript-react-hooks','Hooks ke types.'],['build-saas-dashboard-nextjs','Is project ko typed banana.'],['ts-declaration-files','Library ke types.'],['what-is-a-design-system','Typed design system.']] },

'typescript-react-hooks': {
  deep:[
    ['State ko type se design karna: derived, discriminated aur reducer', `**Kam state, zyada derived:** state me sirf **sachchi** cheez ([[items]]), baaki [[total]] **nikaalo** (type me bhi derived). **Async state** — discriminated union ([[status]] tag). **Complex state** — [[useReducer]] + action union. **Form state** — [[react-hook-form]] ([[useForm<FormValues>]]) ya [[z.infer]] se. **Server state** — TanStack Query ke generics ([[useQuery<Product[], Error>]]). **Soch:** **type pehle** (\"ye state kaun si halatein le sakti hai?\"), phir code. Isse bug ke **galat halatein** type par hi **band** ho jaati.`],
    ['Hooks ke sach me kaam aane wale types aur galti ke sandesh', `**Sabse aam errors:** (1) [[Argument of type 'X' is not assignable to parameter of type 'SetStateAction<null>']] → [[useState<X | null>(null)]] bhoole. (2) [[Object is possibly 'null']] ([[ref.current]]) → [[?.]] ya narrow. (3) [[Property 'value' does not exist on type 'HTMLElement']] → element type [[HTMLInputElement]]. (4) [[Type 'Promise<void>' is not assignable to type 'void | Destructor']] → [[useEffect(async ...)]]. (5) [[Type 'never[]' ...]] → [[useState<T[]>([])]]. **Error ko padho** — aksar saaf batata kya type chahiye. **Generics ko haath se dena** tab jab TS anumaan nahi kar paye.`]],
  compare:{title:'Hook aur uska type', head:['Hook','Type kab likhein','Udaharan'], rows:[
    ['[[useState]]','[[null]]/khaali/literal par','[[useState<User | null>(null)]]'],
    ['[[useRef]] (DOM)','Hamesha element type','[[useRef<HTMLInputElement>(null)]]'],
    ['[[useReducer]]','Action union likho','[[reducer(state: S, action: A): S]]'],
    ['[[useContext]]','[[createContext<T | null>(null)]]','Custom hook me [[throw]]'],
    ['[[useEffect]]','Zaroorat nahi','[[async]] nahi'],
    ['Custom hook','Generic [[<T>]]','[[useFetch<T>]]']]},
  before:[['usestate','State ka aadhaar.'],['useref','Ref ka aadhaar.'],['usereducer','Reducer ka aadhaar.'],['context-api','Context.'],['build-custom-hooks','Custom hooks.'],['react-typescript-components','Components ke types.'],['ts-generics','Generics.']],
  after:[['ts-declaration-files','Libraries ke types.'],['interview-unknown-vs-any-generics','Interview.'],['tanstack-query','Typed queries.'],['testing-pyramid-frontend','Hooks ke tests.']] },

'ts-declaration-files': {
  deep:[
    ['Module resolution: TS import ko kaise dhundhta hai', `[[import x from \"lib\"]] par TS (1) [[node_modules/lib/package.json]] ke [[\"types\"]]/[[\"exports\"]] dekhta, (2) [[node_modules/@types/lib]], (3) tumhare [[.d.ts]]/[[paths]]. **Nahi mila** → \"Could not find a declaration file\" ([[noImplicitAny]] me error). **Dhyan:** [[moduleResolution]] ([[bundler]]/[[NodeNext]]) is khoj ke **niyam** badalta. **Debug:** [[tsc --traceResolution]] (lamba output par saaf). Aur **editor ko workspace ka TS** version dikhao. **Types ka sansaar 3 star:** library ke andar → [[@types]] → tumhara.`],
    ['Types ko surakshit badhana: augmentation ke niyam', `**Module augmentation** ek **mojood module ke andar** [[declare module \"x\" { ... }]] se uska [[interface]] badhaata (merge). **Niyam:** (1) augmentation file me **ek top-level [[import]]/[[export]]** ho (warna naya ambient module ban jaata, merge nahi). (2) File [[tsconfig]] ke [[include]] me ho. (3) **Sirf interface** merge hota ([[type]] alias nahi). **Global augmentation:** [[declare global { interface Window {...} }]]. **Jokhim:** tum type **jhooth** bol sakte ho ([[window.dataLayer]] type hai par run-time me nahi) — **declare ek vaada hai.** Isliye [[?.]]/jaanch rakho.`]],
  compare:{title:'Types kahan se aate', head:['Source','Kaise','Kab'], rows:[
    ['Library ke saath','[[package.json]] [[types]]','Aaj zyadatar'],
    ['[[@types/*]]','[[npm i -D @types/x]]','Purani JS libraries'],
    ['Khud ka [[.d.ts]]','[[declare module]]','Types nahi milte'],
    ['Augmentation','[[declare module \"x\" { interface ... }]]','Library ka type badhana'],
    ['Global','[[declare global]]','[[Window]], env']]},
  before:[['tsconfig-json','[[types]], [[include]], [[skipLibCheck]].'],['ts-interfaces-vs-types','Merging.'],['authjs-nextauth','[[Session]] badhana.'],['nextjs-env-variables','Env ke types.']],
  after:[['interview-unknown-vs-any-generics','Interview.'],['build-saas-dashboard-nextjs','Typed SaaS project.'],['testing-pyramid-frontend','Test libraries ke types.'],['what-is-nodejs-v8-libuv','Backend me Node.js ka parichay.']] },

'interview-unknown-vs-any-generics': {
  deep:[
    ['Jawab ko gehra kaise banayein: 3 star ka dhaancha', `**Star 1 — definition (10 sec):** \"[[unknown]] surakshit, [[any]] khatarnak.\" **Star 2 — udaharan/kaaran (30 sec):** [[any]] jaanch band, phailta; [[unknown]] narrowing maangta; bahar ke data aur [[catch]] me [[unknown]]. **Star 3 — asli anubhav (20 sec):** \"Mere project me API ka response [[unknown]] rakh kar **Zod** se parse kiya; generic [[useFetch<T>]] me [[T]] nikala.\" **Aise 3 star** ek rattu jawab se bahut upar jaate. **Aakhir me khud follow-up de do:** \"...aur main [[as]] se bachta hoon kyunki wo jaanch nahi karta.\" (Interviewer ko aage poochhne ka raasta mil jaata.)`],
    ['Chalaaki wale sawal aur seedhe jawab', `**\"Kya [[unknown]] ko kisi bhi type me assign kar sakte?\"** — **Nahi**, sirf [[unknown]] aur [[any]] me; baaki narrow kar ke. **\"[[any]] [[never]] me jaata?\"** — **Nahi** ([[any]] [[never]] ke alawa sab me). **\"[[object]] vs [[{}]] vs [[Object]]?\"** — [[object]] = non-primitive; [[{}]] = [[null]]/[[undefined]] ke alawa sab (primitives bhi!); [[Object]] mat likho. **\"Generics vs overloads?\"** — generics jab type ka rishta; overloads jab **alag fixed combos.** **\"[[T]] ko kaise limit karo?\"** — [[extends]]. **\"[[keyof typeof obj]]?\"** — object ki keys ka union. **Yaad rakho:** pata na ho to **\"verify karunga\"** bolo, andaza mat lagao.`]],
  compare:{title:'Interview ke teen sawal ek nazar me', head:['Sawal','Mukhya jawab','Udaharan'], rows:[
    ['[[unknown]] vs [[any]]','Pehle narrow vs jaanch band','[[typeof u === \"string\"]]'],
    ['Generics kab','Input-output type ka rishta','[[first<T>]], [[useFetch<T>]]'],
    ['[[interface]] vs [[type]]','Merging vs union/computed','[[Window]] badhana'],
    ['[[as]] vs type guard','Vaada vs run-time jaanch','Zod [[parse]]']]},
  before:[['ts-basic-types','[[any]]/[[unknown]]/[[never]].'],['ts-type-narrowing','Narrowing.'],['ts-generics','Generics.'],['interview-rules-of-hooks','Pichhla interview topic.'],['zod-validation','Zod.']],
  after:[['testing-pyramid-frontend','Aage ka chapter.'],['~Stage 2.1 — Node.js Runtime (TypeScript)','Backend me TS.'],['build-saas-dashboard-nextjs','Project me TS lagao.']] },
};

// Stage 2.5 · Chapter c2-5-2 · topics 0-3
module.exports = [
{ i:0, slug:'what-is-monorepo-benefits-drawbacks', icon:'layers', title:'What a monorepo is — benefits and drawbacks',
  hook:`Ek **joint family ka ghar** socho: **ek hi chhat**, ek rasoi, ek bijli ka meter; sab ek-doosre ki zaroorat dekh lete hain. **Alag-alag flats** (multi-repo) me har kisi ka apna meter, apna intercom, aur **saman ek se doosre le jaana jhanjhat.** Monorepo = **kai projects ek hi repository me.** Fayda saath, par ghar bada hone ke **naye niyam** bhi.`,
  points:[
    `**Monorepo kya hai:** **ek hi Git repo** me **kai apps aur packages**: web app, API, mobile, shared UI, shared types. **Ye ek bada project nahi**: har hissa **apna package.json**, apni build, apna deploy rakhta; bas **repo ek.** (Google, Meta ye bade paimane par karte; chhoti teams bhi.)`,
    `**Monorepo vs polyrepo:** **Polyrepo** = har project ka **alag repo** (web-repo, api-repo, ui-repo). **Monorepo** = sab **ek me.** **Monolith** (ek hi program) se **alag**: monorepo me bhi **kai deploy hone wali services** ho sakti hain.`,
    `**Fayda 1 — Code share aasaan:** **shared types/UI** ek folder se import. Polyrepo me **package publish -> version badhao -> sabme update** ka chakkar. Monorepo me **ek hi commit** me type badla aur dono taraf theek. **tRPC wale chapter ka router type** yahi share karta.`,
    `**Fayda 2 — Atomic changes:** **ek PR me** API aur frontend dono badlo; **beech me toota hua state nahi.** **Ek jagah code review**, ek CI. Refactor (naam badalna) **poore codebase me ek saath.**`,
    `**Fayda 3 — Ek tooling aur dependency niyam:** **ek ESLint/TypeScript/Prettier config** sab ke liye; **ek lockfile** (ek hi React version sab me). Naya developer **ek clone** me sab dekh leta.`,
    `**Nuksan:** (1) **Tooling zaroori**: bina Turborepo/Nx ke **build aur test dheere** (har cheez har baar). (2) **Repo bada**: clone/IDE/CI dheema (**sparse checkout, caching** se sambhalte). (3) **Access control mota**: sab ko sab dikhta (CODEOWNERS se thoda). (4) **CI ki jatilta.** (5) **Ek galat dependency sab ko tod sakti.**`,
    `**Kab sahi:** **ek team/kai teams jo code bahut share karti**, **full-stack TypeScript**, **kai apps ek product ke** (web + admin + API). **Kab nahi:** **bilkul alag products/teams**, **alag release cycle aur alag access** (jaise open-source library jo sab ke liye ho). **Chhote project** me sirf folder bhi chal jaata.`,
    `**Tools ka naksha:** **Workspaces** (pnpm/npm/yarn) = packages ko aapas me jodna. **Turborepo/Nx** = **tasks chalana aur cache.** **Changesets** = versioning/publish. **Is chapter ka kram yahi.** (Pehle ka [[npm-workspaces-publish-audit]] topic ye hi buniyaad.)`,
    `**Galtiyan:** (1) **Monorepo = ek bada tangled project** samajhna (packages ki seema na rakhna). (2) **Bina caching ke** bada monorepo chalana. (3) **Sab kuch ek package me daal dena.** (4) **Circular dependency** (a -> b -> a). (5) **Sirf "trend" ki wajah se** apnana. (6) **Ek hi CI job** me sab (dheema).`
  ],
  code:{demo:false, src:`# Ek monorepo ka naksha (asli me banaya aur chalaya)
mono/
  package.json            # root: devDependencies (turbo, typescript), scripts
  pnpm-workspace.yaml     # kaun se folders packages hain
  turbo.json              # tasks: build, test (dependsOn, outputs)
  apps/
    api/                  # Express server        (@mono/api)
  packages/
    types/                # shared types          (@mono/types)
    utils/                # shared helper         (@mono/utils)  -> types par nirbhar

# Ek commit me types badlo aur api me use karo, ek hi PR, ek hi CI.
# Polyrepo me: types publish -> version -> api me upgrade -> alag PR.`, note:`Ek repo, kai packages. apps/ deploy hone wale, packages/ share hone wale.`},
  mistakes:[
    `**Monorepo ko ek bada tangled project banana.** Har package ki apni seema aur apna package.json rakho; packages ke beech circular dependency mat banao.`,
    `**Bina caching/task runner ke bada monorepo chalana.** Har baar sab build/test hota; Turborepo jaise tool se sirf badla hua chalao.`],
  quiz:[
    {q:`Monorepo ke teen bade fayde aur teen nuksan batao.`, a:`**Fayde:** code share aasaan, ek PR me atomic change, ek tooling/lockfile. **Nuksan:** build/CI tooling bina dheema, repo bada, access control mota, ek galti sab ko tod sakti.`},
    {q:`Monorepo aur monolith me kya farak?`, a:`**Monorepo = ek repo me kai projects** (alag deploy ho sakte). **Monolith = ek hi program/deploy.** Dono alag sawal: repo ka dhancha aur deploy ka dhancha.`}],
  recap:`Monorepo = ek Git repo me kai apps aur packages. Fayda: share, atomic changes, ek tooling. Nuksan: tooling ki zaroorat, bada repo, mota access, CI jatilta. Monolith se alag. Tools: workspaces (jodna), Turborepo (task+cache), changesets (version).`,
  can:[`Monorepo aur polyrepo ka farak aur kab kaun sahi hai samjha sakte ho.`, `Monorepo ke fayde-nuksan aur uske tools ka kram bata sakte ho.`]},

{ i:1, slug:'pnpm-basics-store-symlinks-lockfile', icon:'package', title:'pnpm basics — store, symlinks, lockfile, pnpm vs npm vs yarn',
  hook:`npm ka tareeka: **har project apni kitaabon ki poori photocopy** rakhe, 10 projects = 10 copy. pnpm ka tareeka: **ek bada pustakalaya (store)** aur har project me sirf **"is shelf par dekho" ki parchi (link).** **Jagah bachti, install tez**, aur ek **bonus**: tum wahi kitaab uthaate ho jo tumne **maangi** thi.`,
  points:[
    `**pnpm kya hai:** ek **package manager** (npm jaisa). Install: [[npm i -g pnpm]] ya [[corepack enable]]. Commands lagbhag wahi: [[pnpm install]], [[pnpm add express]], [[pnpm remove x]], [[pnpm run build]] (ya [[pnpm build]]). Asli me **pnpm 10.28** chalaya.`,
    `**Content-addressable store:** pnpm har package ki file **ek global store** me rakhta (pata: [[pnpm store path]], jaise [[~/.local/share/pnpm/store]]). Project me jab kuch install ho, to **store se hard link** banta. **Asli test:** typescript ki file par [[2 links]] dikhe: **ek store, ek project, jagah ek hi baar.** **10 project = 10 copy nahi.**`,
    `**node_modules ka dhancha (symlinks):** pnpm me [[node_modules]] ke andar sirf **tumhari seedhi dependencies** ke **symlinks** ([[turbo -> .pnpm/turbo@2.11.10/node_modules/turbo]]). Asli files [[node_modules/.pnpm/]] me. **Fayda:** tum **wo hi import** kar sakte jo [[package.json]] me likha. **npm/yarn (classic) me flat** hone se **bina likhe dependency** bhi import ho jaati (phantom dependency).`,
    `**Phantom dependency kya:** npm me tumne [[A]] install kiya; A ne [[B]] liya; flat folder me [[B]] bhi upar aa gaya, to tum **bina package.json me likhe** [[import B]] kar lete. Kal [[A]] ne [[B]] chhoda to **tumhara code tootta.** **pnpm ye rokta**: [[B]] tumhe dikhta hi nahi, **galti turant.**`,
    `**Lockfile:** [[pnpm-lock.yaml]] **exact versions** pakadta (npm ka [[package-lock.json]], yarn ka [[yarn.lock]]). **Commit karo.** CI me [[pnpm install --frozen-lockfile]] (lockfile se alag ho to **fail**; npm ka [[npm ci]]). Lockfile ek, **poore monorepo ka.**`,
    `**pnpm vs npm vs yarn:** **npm** = Node ke saath aata, sab jagah chalta, **jagah zyada**. **yarn** = tez pehle, **classic (v1)** aur **Berry (v2+, Plug'n'Play)**. **pnpm** = **tez, kam jagah, strict**, workspaces ke liye bahut achha. **Monorepo me pnpm aam pasand** (Turborepo, Nx dono ke saath). **Sab chalte**, pasand team ki.`,
    `**packageManager field:** root [[package.json]] me [[ "packageManager": "pnpm@10.28.0" ]] likho; **corepack** wahi version chalata. **Poori team aur CI me ek version**, "mere yahan chal raha" band. **[[engines]]** se Node ka version bhi.`,
    `**Zaroori commands:** [[pnpm add -D typescript -w]] (**root me** daalo), [[pnpm --filter @mono/api add express]] (sirf ek package me), [[pnpm -r build]] (**recursive**, sab me), [[pnpm dlx create-vite]] (npx jaisa), [[pnpm why react]] (kaun laaya). **Security:** pnpm 10 me **dependencies ki install scripts by default band** (zaroorat par [[onlyBuiltDependencies]]; **verify karo**).`,
    `**Galtiyan:** (1) **Lockfile commit na karna.** (2) **Ek hi repo me npm aur pnpm** mila dena (do lockfile). (3) **Phantom dependency par nirbhar** rehna. (4) **Team me alag pnpm version.** (5) **CI me [[pnpm install]]** bina [[--frozen-lockfile]]. (6) **node_modules commit karna.** (7) **Root me galti se app ki dependency** daalna.`
  ],
  code:{demo:false, src:`# asli me chalaya (pnpm 10.28)
$ pnpm store path
/root/.local/share/pnpm/store/v10

$ ls -la node_modules
turbo -> .pnpm/turbo@2.11.10/node_modules/turbo      # symlink, sirf seedhi dependency
.pnpm/                                               # asli files yahan

$ stat -c '%h links %n' node_modules/.pnpm/typescript@5.9.3/node_modules/typescript/package.json
2 links ...                                          # store aur project, ek hi file ke do naam

$ pnpm --filter @mono/api add express   # sirf ek package me
$ pnpm -r build                         # sab packages me
$ pnpm install --frozen-lockfile        # CI me: lockfile se alag ho to fail

# root package.json:  "packageManager": "pnpm@10.28.0"`, note:`Ek store, project me symlink aur hard link. Seedhi dependency hi dikhti, isliye phantom dependency ki galti turant pakdi jaati.`},
  mistakes:[
    `**Lockfile commit na karna ya npm aur pnpm dono mila dena.** Versions alag chalte aur "mere yahan chal raha" shuru; ek manager, ek lockfile, commit karo.`,
    `**Phantom dependency par nirbhar rehna.** Jo package.json me nahi likha use import mat karo; pnpm ye rokta, par npm me chhup jaata.`],
  quiz:[
    {q:`pnpm jagah kaise bachata hai?`, a:`Har package ki file **ek global content-addressable store** me; projects me **hard links** aur node_modules me **symlinks.** Asli test me ek file ke **2 links** mile: jagah ek hi baar.`},
    {q:`Phantom dependency kya hai aur pnpm use kaise rokta?`, a:`Jo package **package.json me nahi likha** par flat node_modules ki wajah se import ho jaata (npm). pnpm me node_modules me sirf **seedhi dependencies** ke symlinks, isliye import turant fail.`}],
  recap:`pnpm: global store + hard links, node_modules me symlinks (strict, phantom dependency nahi), pnpm-lock.yaml (commit; CI me --frozen-lockfile). npm sab jagah, yarn Berry/classic, pnpm tez aur kam jagah. packageManager field se ek version. Commands: add, --filter, -r, dlx, why.`,
  can:[`pnpm ka store, symlink aur lockfile kaise kaam karte hain samjha sakte ho.`, `pnpm, npm aur yarn me kab kaun chunna hai bata sakte ho.`]},

{ i:2, slug:'pnpm-workspaces-yaml-workspace-protocol', icon:'link', title:'pnpm workspaces — pnpm-workspace.yaml, workspace: protocol',
  hook:`Mohalle ke **sab ghar ek hi society (workspace)** me aa jaayein to **ek-doosre se saman maangna** aasaan: **ghar-ghar jaake (internet se) nahi**, **seedha padosi se (local folder se)**. pnpm workspace wahi karta: ek package doosre ko **local folder se** uthaata, **registry par jaaye bina.**`,
  points:[
    `**pnpm-workspace.yaml:** root par ek file jo batati **kaun se folders packages hain**: [[packages: ["apps/*", "packages/*"]]] (YAML me do line). Is file ki **maujoodgi hi** workspace banati. Jo folder match kare aur jisme [[package.json]] ho, wo **ek package.**`,
    `**workspace: protocol:** [[ "@mono/utils": "workspace:*" ]] dependency me: matlab **"registry se nahi, apne workspace se lo."** Asli test: [[apps/api/node_modules/@mono/utils -> ../../../../packages/utils]] **symlink** bana. **Edit turant dikhta** (alag install nahi).`,
    `**workspace: ke roop:** [[workspace:*]] (jo bhi version workspace me), [[workspace:^]] ya [[workspace:~]] (**publish ke waqt** ^/~ range me badal jaata), [[workspace:1.2.3]]. **Asli test:** [[pnpm pack]] ke baad [[workspace:*]] **exact "0.0.1"** me badla; yani **publish hone par asli version**, workspace: sirf andar ka.`,
    `**Naam niyam:** package ka [[name]] **unique** ho; **scope** lagao ([[@mono/utils]]) taaki **registry ke naam se takraav** nahi (kisi ne [[utils]] pehle le liya ho). Folder ka naam aur [[name]] alag ho sakte, par **dhyan rakho**.`,
    `**Commands:** [[pnpm install]] root se (sab packages ka ek saath). [[pnpm --filter @mono/api add express]]. [[pnpm --filter @mono/api... build]] (**api aur uski dependencies**). [[pnpm -r run build]] (sab, **topological order** me: pehle jis par doosre nirbhar). [[pnpm --filter ./packages/* test]]. [[pnpm -w add -D x]] root me.`,
    `**Root package.json:** [[private: true]] (root kabhi publish nahi), **devDependencies** (turbo, typescript, eslint), **scripts** ([[build]], [[test]], [[lint]]). **App ki dependency root me nahi**, usi app me. **Sab ka dev tool root me**, taaki **ek version.**`,
    `**Shared versions ka tareeka:** pnpm **catalogs** ([[catalog:]] aur [[pnpm-workspace.yaml]] me [[catalog:]]) se **ek jagah version** likh ke sab packages me [[ "react": "catalog:" ]] — naya, **verify karo** apne pnpm me. Alternative: **root me hi** rakho ya [[syncpack]] jaise tool.`,
    `**npm aur yarn workspaces se tulna:** **npm:** [[ "workspaces": ["packages/*"] ]] root package.json me (asli me chalaya: [[node_modules/@x/a -> ../../packages/a]] symlink bana). **yarn** me bhi package.json me; **pnpm ki alag yaml file** aur **strict** node_modules. **Bunyaadi idea teeno me ek.** (Pichhla [[npm-workspaces-publish-audit]].)`,
    `**Galtiyan:** (1) **Folder pattern galat** ([[packages/*]] likha par folder [[libs/]]). (2) **workspace:* ki jagah version** likhna (registry se milne ki koshish, 404). (3) **Package naam takraav / bina scope.** (4) **Root ko publish** hone dena ([[private]] bhoolna). (5) **Circular dependency.** (6) **Nayi dependency ke baad [[pnpm install]]** na chalana. (7) **Package ke [[main/types]] build se pehle** ([[dist]] nahi bana) import.`
  ],
  code:{demo:false, src:`# pnpm-workspace.yaml
packages:
  - "apps/*"
  - "packages/*"

// packages/utils/package.json
{ "name": "@mono/utils", "version": "0.0.1",
  "main": "dist/index.js", "types": "dist/index.d.ts",
  "scripts": { "build": "tsc -p ." },
  "dependencies": { "@mono/types": "workspace:*" } }       // registry nahi, workspace se

# asli me chalaya:
$ pnpm install
$ ls -la apps/api/node_modules/@mono
types -> ../../../../packages/types       # symlink
utils -> ../../../../packages/utils

$ pnpm pack            # packages/utils me
#   package.json ke andar:  "@mono/types": "0.0.1"   <- workspace:* badal gaya`, note:`workspace: dependency symlink banati. Publish (pack) par workspace:* asli version me badal jaata.`},
  mistakes:[
    `**workspace:* ki jagah seedha version likhna.** pnpm registry se laane lagta, aur local package ki jagah purana ya 404; workspace: likho taaki local folder jude.`,
    `**Package ke main/types ka build pehle na hona.** dist nahi bana to doosra package import nahi kar paata; turbo me dependsOn ^build se pehle build karao.`],
  quiz:[
    {q:`workspace:* ka matlab aur pack par kya hota hai?`, a:`**Registry nahi, apne workspace se** package lo (symlink). **pack/publish par** [[workspace:*]] **exact version** me badal jaata (asli me [[0.0.1]]).`},
    {q:`pnpm-workspace.yaml kya karti hai?`, a:`Batati hai **kaun se folders packages hain** ([[apps/*]], [[packages/*]]). Is file se root ek workspace banta aur [[pnpm install]] sab packages ko ek saath jodta.`}],
  recap:`pnpm-workspace.yaml me packages ke patterns. workspace:* se local symlink dependency; pack par asli version. Scoped unique naam, root private. Commands: install root se, --filter, -r (topological). Catalogs se shared versions (verify). npm/yarn workspaces ka idea wahi, pnpm strict.`,
  can:[`Ek pnpm workspace banakar packages ko workspace: se jod sakte ho.`, `workspace: ke roop aur publish par uska badalna samjha sakte ho.`]},

{ i:3, slug:'repo-structure-apps-and-packages', icon:'layout', title:'Repo structure — apps/ and packages/',
  hook:`Society me **flats** aur **saajha cheezein** alag: **flat (apps/)** me log rehte aur **jaate-aate** (deploy hote), **saajha bijli-paani (packages/)** sabke kaam aata par **khud kahin nahi jaata.** Ye **ek niyam** poore repo ko **saaf** rakhta.`,
  points:[
    `**Aam dhancha:** [[apps/]] me **deploy hone wali cheezein** (web, api, admin, docs, mobile). [[packages/]] me **share hone wali library** (ui, types, utils, config). Root par config files. **Turborepo ka bhi yahi sujhaya dhancha.** **Naam ka mudda nahi, niyam ka hai:** apps **kisi par nirbhar nahi hota (leaf)**, packages **apps par nahi**.`,
    `**Dependency ki disha (zaroori):** **apps -> packages -> packages** (neeche ki taraf). **Package kabhi app ko import na kare**, aur **app app ko import na kare** (chahiye to **shared package** banao). Isse **circular dependency** aur uljhan nahi hoti. **Ek line yaad rakho: "neeche se oopar nahi."**`,
    `**Ek package ke andar:** [[package.json]], [[src/]], [[tsconfig.json]], (build ho to) [[dist/]], [[README]]. **[[package.json]] me [[name]], [[version]], [[main]]/[[exports]], [[types]], [[scripts]]** (build, test, lint, dev). **Chhota, ek kaam wala**: "UI buttons", "zod schemas", "date helpers".`,
    `**Naming:** **ek scope** ([[@mono/ui]], [[@mono/types]]; asli company ke naam par [[@myco/...]]). **Folder ka naam = package ka chhota naam.** Config packages: [[@mono/eslint-config]], [[@mono/tsconfig]]. **Samajh me aane wale naam**, "common" ya "misc" jaisa kachra-package nahi.`,
    `**Alag-alag dhancha chalte hain:** (1) **apps/ + packages/** (aam). (2) **services/ + libs/** (backend-bhaari). (3) **Sirf packages/** (library-monorepo, jaise React ka). **Dhancha nahi, niyam:** ek hi tarah har jagah, **README me likho.** [[pnpm-workspace.yaml]] ke patterns dhancha follow karein.`,
    `**Root par kya:** [[package.json]] (private, devDependencies, scripts), [[pnpm-workspace.yaml]], [[turbo.json]], [[tsconfig.base.json]], [[.gitignore]] ([[node_modules, dist, .turbo, *.tsbuildinfo]]), [[.github/workflows]], [[.changeset]], [[README]]. **Root me app ka code nahi.**`,
    `**Kahan kya rakhein (sawal-jawab):** Ek hi app ko chahiye -> **app ke andar rakho** (shared mat banao). **Do apps ko chahiye** -> **package banao.** **Shuru me saral:** pehle app me likho, **doosre ko zaroorat pade tab package** (**pehle se over-engineer mat karo**). Ye **DRY** ka samajhdaar roop.`,
    `**Config sharing:** [[tsconfig.base.json]] root me aur har package [[extends]] kare; ESLint/Prettier ka **shared config package** ([[@mono/eslint-config]]); [[.env]] **har app me apna** (root me nahi). **Ek hi jagah badlo, sab me**: monorepo ka asli fayda.`,
    `**Galtiyan:** (1) **Package ne app import** kiya (ulti disha). (2) **Ek "shared" package me sab kuch** (god-package; kuch badla to sab rebuild). (3) **Pehle hi bahut packages** (har function ka package). (4) **Root me app ka code ya dependency.** (5) **Naam bina scope**. (6) **Har app ka alag config** (copy-paste). (7) **README/niyam na likhna.**`
  ],
  code:{demo:false, src:`mono/
  apps/
    web/            # Next.js           (deploy hoti)
    api/            # Express           (deploy hoti)
  packages/
    ui/             # React components  (@mono/ui)
    types/          # shared TS types   (@mono/types)
    utils/          # helpers           (@mono/utils)
    eslint-config/  # shared lint       (@mono/eslint-config)
    tsconfig/       # shared tsconfig   (@mono/tsconfig)
  package.json  pnpm-workspace.yaml  turbo.json  tsconfig.base.json

# Niyam: apps -> packages -> packages (neeche ki taraf).
#   package kabhi app ko import na kare; app app ko import na kare.
#   Ek hi app ko chahiye: app ke andar. Do apps ko: package.`, note:`apps deploy hoti, packages share hote. Dependency sirf neeche ki taraf, taaki circular na bane.`},
  mistakes:[
    `**Package se app import kar dena.** Ulti disha se circular dependency aur uljhan; sirf apps -> packages dekho, shared hissa package me nikaalo.`,
    `**Ek "shared" package me sab kuch daal dena.** Kuch bhi badla to sab rebuild aur sab affected; chhote, ek-kaam wale packages rakho, aur pehle app me likho, zaroorat par package banao.`],
  quiz:[
    {q:`apps/ aur packages/ me farak aur dependency ka niyam?`, a:`**apps/** = deploy hone wali cheezein, **packages/** = share hone wali libraries. Niyam: **apps -> packages -> packages** (neeche); package app ko aur app app ko import na kare.`},
    {q:`Kab code ko shared package banana chahiye?`, a:`Jab **do ya zyada apps** ko chahiye. Ek hi app ko chahiye to app ke andar rakho; pehle se over-engineer mat karo.`}],
  recap:`apps/ deploy hone wale, packages/ share hone wale. Dependency neeche ki taraf (apps -> packages), circular nahi. Package me package.json, src, tsconfig, dist. Scoped naam. Root par config, root me app ka code nahi. Pehle app me likho, do apps ko chahiye to package banao. Shared config packages.`,
  can:[`apps/packages ka sahi dhancha aur dependency niyam laga sakte ho.`, `Kab shared package banana hai aur kab nahi, tay kar sakte ho.`]},
];

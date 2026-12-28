// Stage 2.5 · Chapter c2-5-2 · topics 4-8
module.exports = [
{ i:4, slug:'shared-packages-ui-config-types-utils', icon:'cube', title:'Shared packages — ui, config, types, utils',
  hook:`Society ki **saajha cheezein**: **lift (ui)**, **niyam-patti (config)**, **naksha (types)**, **auzaar-peti (utils)**. Har flat apni lift nahi banata. Lekin **lift ki chaabi sab ko dene se pehle** soch lo: **kaun sa shared hissa kitna bada ho**, aur **kaise use kare** (pehle build karke ya seedha source se).`,
  points:[
    `**types package:** shared **TypeScript types/interfaces** ([[User]], [[Note]], API ke request/response). **Sabse sasta, sabse zyada fayda**: web aur api ek hi [[User]] type. **Sirf type export** karo ([[export type]]), **runtime code nahi** ho to build bhi halka. Asli me [[@mono/types]] banaya aur [[@mono/utils]] ne use kiya.`,
    `**utils package:** **bina framework ke helper** (date format, slug, validation). **Pure functions**, **test aasaan.** Tip: **ek package me bahut alag-alag cheez** mat daalo; **ek kaam, ek package** (ya andar folders). **Browser aur Node dono me chale** to [[fs]] jaisa kuch mat lagao.`,
    `**ui package:** shared **React components** ([[Button]], [[Card]]). [[react]] ko **peerDependencies** me rakho (**do React copy** na bane, warna hooks error). **CSS**: Tailwind/CSS Modules ka tareeka sochna (**app ke Tailwind config ko ui ka path** dikhao). **Storybook** se alag dekhna.`,
    `**config packages:** [[@mono/tsconfig]] (base tsconfig files: [[base.json]], [[node.json]], [[react.json]]), [[@mono/eslint-config]], [[prettier-config]]. App me [[ "extends": "@mono/tsconfig/node.json" ]]. **Ek jagah badlo, sab me.** (Ye packages ka code nahi, **sirf config files**.)`,
    `**Package ko "kaise de":** **(A) Build karke:** [[main: dist/index.js]], [[types: dist/index.d.ts]] aur [[build]] script ([[tsc]]); **turbo** [[dependsOn: ["^build"]]] se pehle build. **Asli test me yahi kiya.** **Fayda:** sab tool jaisa publish ke baad. **(B) "Just-in-time" (bina build):** [[main: ./src/index.ts]] seedha **TypeScript source**; **consumer ka bundler** (Next.js [[transpilePackages]], Vite) compile kare. **Kam setup**, par **sirf bundler wale consumers** ke liye (Node server ko tsx/loader chahiye). **Verify karo.**`,
    `**exports field:** [[ "exports": { ".": "./dist/index.js", "./button": "./dist/button.js" } ]] se **kaun se paths bahar se import ho sakte**; **andar ki file** par [[import '@mono/ui/src/x']] **rokta.** Aur [[types]] ka sahi path. **ESM/CJS dono** ka mudda aata ([[exports]] me [[import]]/[[require]]); **verify karo** apne build tool ke saath.`,
    `**Versioning andar ke packages ka:** andar ke packages [[0.0.1]] par rakhe jaa sakte ([[private: true]] agar publish nahi karna). **Bahar publish** karna ho to **changesets** (aage ka topic). **Andar sirf [[workspace:*]].**`,
    `**Ek asli galti jo mili (asli test):** [[tsc]] me [[composite: true]] lagaya par **[[rootDir]] nahi** diya, to output [[dist/index.js]] ki jagah **[[dist/src/index.js]]** gaya; aur [[types: dist/index.d.ts]] **nahi mila**: [[error TS2307: Cannot find module '@mono/types']]. **Hal:** [[rootDir: "src"]] saaf likho aur [[main/types]] ka path **asli output se milao.**`,
    `**Galtiyan:** (1) **main/types ka path** build output se na milna. (2) **react ko dependency** me rakhna (do React). (3) **God-package** (sab kuch utils me). (4) **Package ka build** turbo me [[^build]] se na jodna. (5) **exports ke bina andar ki file** import. (6) **types package me runtime code.** (7) **Config ko copy-paste** karna (package nahi). (8) **Circular dependency** (ui -> utils -> ui).`
  ],
  code:{demo:false, src:`// packages/types/package.json   (asli me chalaya)
{ "name": "@mono/types", "version": "0.0.1",
  "main": "dist/index.js", "types": "dist/index.d.ts",
  "scripts": { "build": "tsc -p ." } }

// packages/types/tsconfig.json
{ "compilerOptions": { "target": "ES2022", "module": "commonjs",
    "declaration": true, "outDir": "dist", "rootDir": "src",     // rootDir bhoolna = dist/src/... (galti!)
    "strict": true, "composite": true },
  "include": ["src"] }

// packages/types/src/index.ts
export type User = { id: number; name: string };

// packages/ui/package.json (idea)
{ "name": "@mono/ui", "peerDependencies": { "react": "^19" },    // do React copy nahi
  "exports": { ".": "./dist/index.js" } }

// Galat dikha:  rootDir na dene par  error TS2307: Cannot find module '@mono/types'
//   kyunki output dist/src/index.js gaya aur "types": "dist/index.d.ts" mila nahi.`, note:`Build karke dene wala package. Asli galti: rootDir bhoolna, jisse dist ka rasta badal gaya aur doosre package ko types nahi mile.`},
  mistakes:[
    `**main/types ka path build output se na milana.** TS2307 jaisa error aata; rootDir saaf likho aur dist ke asli path se package.json milao.`,
    `**react ko dependencies me rakhna (ui package me).** Do React copy ban jaati aur hooks toot jaate; peerDependencies me rakho.`],
  quiz:[
    {q:`Shared package ko "build karke" aur "just-in-time" dene me kya farak?`, a:`**Build:** [[dist]] banta, [[main/types]] dist par, turbo [[^build]] se pehle build. **Just-in-time:** [[main]] seedha TS source par, **consumer ka bundler** compile kare; setup kam par sirf bundler wale consumers.`},
    {q:`ui package me react ko peerDependencies me kyun rakhte hain?`, a:`Taaki **app ka hi React** use ho, **do copy** na bane. Do React se hooks ka error ("invalid hook call") aata.`}],
  recap:`Shared packages: types (sabse sasta), utils (pure helpers), ui (react peerDependency), config (tsconfig/eslint). Build karke (dist, main/types, ^build) ya just-in-time (TS source, bundler compile; verify). exports se paths niyantrit. rootDir saaf likho, main/types ko asli output se milao. God-package aur circular se bacho.`,
  can:[`types, utils, ui aur config packages sahi tarah se bana sakte ho.`, `Build karke aur just-in-time dene ka farak aur kab kaun, samjha sakte ho.`]},

{ i:5, slug:'turborepo-turbo-json-pipeline-task-dependencies', icon:'zap', title:'Turborepo — turbo.json pipeline, task dependencies',
  hook:`Rasoi me **pehle sabzi kato, phir pakao, phir parosyo**: kaam ka **kram** hota. Bina kram ke koi **kachchi sabzi** paros de. Turborepo **tumhare packages ke kaam (build, test, lint)** ka **kram aur samantar chalna** sambhalta: **pehle jis par doosre nirbhar, phir baaki**, jo ek-doosre par nirbhar nahi, **saath-saath.**`,
  points:[
    `**Turborepo kya hai:** monorepo ke liye **task runner**: **package.json ke scripts** ko **sahi kram me**, **samantar**, aur **cache ke saath** chalata. **Install:** [[pnpm add -Dw turbo]]; chalao [[pnpm turbo run build]] (ya root script [[turbo run build]]). Asli me **turbo 2.11** chalaya. **Package manager nahi**, wo pnpm hi hai.`,
    `**turbo.json (v2):** root par. Key **[[tasks]]** (v1 me [[pipeline]]): [[{ "tasks": { "build": { "dependsOn": ["^build"], "outputs": ["dist/**"] }, "test": { "dependsOn": ["build"] } } }]]. **Naam** = **scripts ka naam** jo packages me hain. **Jis package me script nahi, wahan skip.** [[\$schema]] se editor madad.`,
    `**dependsOn aur ^:** [[^build]] = **meri dependencies ka build pehle.** [[build]] (bina ^) = **isi package ka build pehle** (jaise [[test]] ke liye). Asli dry-run: [[@mono/api#build deps: @mono/types#build, @mono/utils#build]]; [[@mono/api#test deps: @mono/api#build]]. Yaani **graph apne aap** [[package.json]] ki dependencies se.`,
    `**outputs (cache ke liye zaroori):** [[outputs: ["dist/**"]]] batata ki **task ka natija kahan** (cache me yahi save aur wapas). **Bhool gaye** to cache hit par **dist wapas nahi aata** (aur agla task toota). **Test jaise tasks** jinka output nahi: [[outputs]] khaali (log hi cache). [[.next/**]] likho, par [[!.next/cache/**]] hatao (Next.js).`,
    `**Parallel aur topological:** jo **ek-doosre par nirbhar nahi** wo **saath chalte** (concurrency, CPU ke hisaab). **Nirbhar** wale kram se. Isliye **dependency graph sahi** ho (package.json me [[workspace:*]]). **Graph dekhna:** [[turbo run build --graph]] (Graphviz) ya [[--dry=json]] (asli me use kiya).`,
    `**dev jaise lambe tasks:** [[ "dev": { "cache": false, "persistent": true } ]]: **cache nahi** (server chalta rehta) aur **persistent** (khatam nahi hota). Dusre task [[dev]] par [[dependsOn]] **nahi** kar sakte (kyunki khatam hi nahi hota). **Pehle libs ka build/watch**: har package ka **[[dev]] script apna** (tsc --watch).`,
    `**Env variables aur inputs:** [[env: ["API_URL"]]] (task ke liye), [[globalEnv]] (sabke liye), [[inputs]] (kaun si files cache-key me; default **package ki saari git-tracked files**). **Env batana bhoolne par** alag env me **galat cache hit** (production ki jagah dev ka build). **Verify karo** (strict env mode me turbo **unlisted env hata deta**).`,
    `**Root tasks aur package tasks:** [[//#lint]] jaisa **root ka task** (poore repo par). **Package-specific override:** package me [[turbo.json]] me [[extends: ["//"]]]. **Zaroorat par hi**; shuru me ek root turbo.json kaafi.`,
    `**Galtiyan:** (1) **outputs na dena** (cache hit par dist gayab). (2) **^build bhoolna** (dependency ka dist nahi bana). (3) **dev ko cache true** chhodna. (4) **Env na batana** (galat cache). (5) **Script ka naam package me alag-alag** (build vs compile). (6) **Pipeline (v1) naam** v2 me chalana ([[tasks]] likho). (7) **Zaroorat se zyada dependsOn** (serial, dheema).`
  ],
  code:{demo:false, src:`// turbo.json   (asli me chalaya, turbo 2.11)
{
  "$schema": "https://turbo.build/schema.json",
  "tasks": {
    "build": { "dependsOn": ["^build"], "outputs": ["dist/**"] },
    "test":  { "dependsOn": ["build"] },
    "dev":   { "cache": false, "persistent": true }
  }
}

$ pnpm turbo run test --dry=json      # graph dekha
@mono/api#build    deps: @mono/types#build, @mono/utils#build
@mono/api#test     deps: @mono/api#build
@mono/types#build  deps:
@mono/utils#build  deps: @mono/types#build
@mono/utils#test   deps: @mono/utils#build

# ^build  = pehle meri dependencies ka build;  build = isi package ka build`, note:`turbo.json me tasks ka kram dependsOn se. Graph package.json dependencies se banta. outputs cache ke liye zaroori.`},
  mistakes:[
    `**outputs na likhna.** Cache hit par dist wapas nahi aata aur agla task toot jaata; outputs me dist/** (ya .next) do.`,
    `**dev server ko cache aur persistent flag na dena.** Wo khatam nahi hota; cache false aur persistent true rakho.`],
  quiz:[
    {q:`dependsOn me ^build aur build ka farak?`, a:`[[^build]] = **meri dependencies ka build pehle.** [[build]] (bina ^) = **isi package ka build pehle** (jaise test se pehle). Asli dry-run me graph aise hi bana.`},
    {q:`outputs kyun zaroori hai?`, a:`Cache me **kya save aur wapas** karna ye isi se tay hota. Bhoolne par **cache hit par dist nahi aata** aur agle tasks (jaise doosre package ka build) toot jaate.`}],
  recap:`Turborepo: task runner (kram, samantar, cache). turbo.json tasks: dependsOn (^build = dependencies pehle), outputs (cache ke liye), dev me cache false + persistent true. Graph package.json se; --dry=json se dekho. env/inputs cache-key ko prabhavit karte; env batao. Root tasks //#, per-package override.`,
  can:[`turbo.json me build/test/dev tasks aur dependsOn ^ sahi tarah likh sakte ho.`, `Dry-run se task graph padh sakte ho.`]},

{ i:6, slug:'turborepo-caching-local-and-remote', icon:'history', title:'Caching — local and remote cache',
  hook:`Maa ne **kal ki sabzi** fridge me rakhi. **Aaj wahi bananee ki zaroorat** to naya na banao, **fridge se nikalo** (cache). Aur agar **padosi ne bhi wahi banai** aur **saajha fridge** hai to **tumhe bhi bani-banai** mil jaaye (remote cache). Turborepo **input wahi to output wahi** maan kar **kaam chhod deta.**`,
  points:[
    `**Idea:** **Same input -> same output.** Turbo task ke inputs ka **hash** nikalta (source files, dependencies ke hash, env, tasks ka config, lockfile). **Hash pehle dekha hai** to **chalaye bina** pichhla **output (dist + logs) wapas** rakh deta. Natija: **cache hit.** Naya hash = **cache miss**, task chalta aur output save.`,
    `**Asli test ka natija:** pehli baar [[cache miss, executing]] (3 tasks, 5.9s). Dobara bina badle: **[[cache hit, replaying logs]] teeno, [[Time: 4ms >>> FULL TURBO]].** **Fir sirf [[@mono/utils]] ka source badla** to **[[@mono/types]] hit**, **utils aur api miss** (kyunki api utils par nirbhar). Yaani **sirf jo badla aur uske nirbhar** dobara bane.`,
    `**Local cache:** [[.turbo/]] (repo me) aur [[node_modules/.cache/turbo]] me, **apni machine par.** **[[.gitignore]] me [[.turbo]]** daalo. Cache **saaf**: [[--force]] (cache ko andekha kar ke chalao), ya folder hatao. **Kab bharosa na karo:** agar task ka **natija bahari cheez par** (network, time) nirbhar ho.`,
    `**Ek asli jhatka (mili galti):** shuru me **dobara chalane par bhi cache miss** aaya. **Wajah:** [[tsc]] ne [[tsconfig.tsbuildinfo]] package folder me banayi aur **ye "input" gini gayi**, har run me badli. **Hal:** repo me **git** ho aur [[.gitignore]] me [[*.tsbuildinfo]], [[dist]], [[.turbo]] ho; fir **FULL TURBO** mila. **Seekh:** **banaye gaye (generated) files ko gitignore** karo, warna wo cache-key bigaadte.`,
    `**Remote cache:** cache **cloud me** taaki **team aur CI** ke beech baante. **Mai ne build kiya, tumhe cache hit.** **CI me** bahut waqt bachta. **Vercel Remote Cache** ([[turbo login]], [[turbo link]]) ya **khud ka server** (open API; [[--api]], [[TURBO_API]]; **verify karo**). **Maine sandbox me nahi chalaya** (login chahiye).`,
    `**Remote cache ki suraksha:** cache me **build outputs** hote; **secrets build me na ghusein** (env me secret ho aur dist me chhap jaaye to cache ke saath baant jaata). **Signature** ([[remoteCache.signature]]) se cache ki **sachchai** jaanch sakte. **Token CI secret** me. **Bharosemand logon tak hi access** rakho.`,
    `**Cache key kya badalta:** (1) **Package ki files** (git ke hisaab se). (2) **Dependencies ke packages ke hash** (internal). (3) **Lockfile/external dependencies.** (4) **[[env]], [[globalEnv]], [[inputs]], [[globalDependencies]]** (jaise [[.env]]). (5) **Turbo version aur task ka config.** **[[inputs]]** se kam kar sakte ([[!README.md]] jaise ko bahar).`,
    `**Debug (miss kyun aaya):** [[--summarize]] ya [[--dry=json]] me **hash ke hisse** ([[hashOfExternalDependencies]], [[inputs]]) dekho; **do run ke summary ka diff.** Aam wajah: **galat env, generated file input me, timestamp banti file, outputs galat.** **Dhairya se ek-ek chhodo.**`,
    `**Galtiyan:** (1) **Generated files gitignore me nahi** (cache bigad). (2) **outputs galat/khaali** (hit par dist nahi). (3) **Env na batana** (galat environment ka cache). (4) **Secrets build output me** + remote cache. (5) **Cache par andha bharosa** (network wale task). (6) **Remote cache ka token repo me.** (7) **.turbo commit** karna.`
  ],
  code:{demo:false, src:`# asli me chalaya (turbo 2.11, pnpm 10.28)
$ pnpm turbo run build               # 1) pehli baar
@mono/types:build: cache miss, executing 265afe74785cb114
@mono/utils:build: cache miss, executing 7f9c8f20bb126c2c
@mono/api:build:   cache miss, executing 0e809fb37321b605
 Tasks: 3 successful, 3 total     Cached: 0 cached     Time: 5.95s

$ pnpm turbo run build               # 2) bina badle
@mono/types:build: cache hit, replaying logs 265afe74785cb114
@mono/utils:build: cache hit, replaying logs 7f9c8f20bb126c2c
@mono/api:build:   cache hit, replaying logs 0e809fb37321b605
 Tasks: 3 successful     Cached: 3 cached     Time: 4ms >>> FULL TURBO

$ echo "// c" >> packages/utils/src/index.ts       # 3) sirf utils badla
@mono/types:build: cache hit          # types nahi badla
@mono/utils:build: cache miss         # badla
@mono/api:build:   cache miss         # utils par nirbhar

# Galti jo mili: .gitignore me *.tsbuildinfo na hone par har run par miss.
# Remote cache:  turbo login && turbo link     (verify karo; yahan nahi chalaya)`, note:`Pehli baar miss, dobara FULL TURBO (4ms). Sirf badla hua aur uske nirbhar packages dobara bane. Generated file gitignore me na ho to cache miss aata.`},
  mistakes:[
    `**Generated files (tsbuildinfo, dist) ko gitignore na karna.** Wo input ban kar har run me hash badalti aur cache miss aata; gitignore me daalo.`,
    `**Build me secrets chhap dena aur remote cache chalana.** Cache ke saath secret team aur CI me baant jaata; env ke secret build output me na jaayein.`],
  quiz:[
    {q:`Turborepo cache hit kab deta hai?`, a:`Jab task ke **inputs ka hash** (source, dependencies, lockfile, env, config) **pehle dekha ho.** Tab chalaye bina **output (dist) aur logs** wapas. Asli me dobara chalane par **FULL TURBO (4ms).**`},
    {q:`Local aur remote cache me farak aur remote ka fayda?`, a:`**Local:** apni machine par ([[.turbo]]). **Remote:** cloud me, **team aur CI me baanta**; ek ne build kiya to sabko hit. CI ka samay bahut bachta. Secrets aur token ka dhyan.`}],
  recap:`Turbo input ka hash nikalta: wahi hash to output cache se. Asli test: miss, phir hit (FULL TURBO 4ms), phir sirf badla hua aur nirbhar miss. Local cache .turbo (gitignore). Generated files gitignore karo. Remote cache (login/link, verify) team aur CI me baante; secrets aur token ka dhyan. Miss debug: summarize/dry, env, outputs.`,
  can:[`Cache hit aur miss ki wajah samajh kar debug kar sakte ho.`, `Local aur remote cache ka fayda aur suraksha ka dhyan bata sakte ho.`]},

{ i:7, slug:'turborepo-filtering-affected-tasks', icon:'filter', title:'Filtering and running affected tasks only',
  hook:`Society me **ek flat ka nal tuta** to **poori society ka plumber** nahi bulate, **sirf wo flat aur uske neeche wale** (jin tak paani jaata) dekhte. Turborepo ka **filter** wahi: **sirf wo package aur uske nirbhar** chalao, **baaki chhodo.** Bade monorepo ko **tez** rakhne ka doosra raaz (cache ke baad).`,
  points:[
    `**--filter ke roop (asli me chalaye):** [[--filter=@mono/types]] ("sirf ye package"; asli me **Packages in scope: @mono/types**), [[--filter=./packages/*]] (folder se; asli me **types aur utils**, api nahi), [[--filter=@mono/api]] (api **aur uski dependencies ke build**, ^build ki wajah se).`,
    `**... ka matlab (zaroori):** [[@mono/api...]] = api **aur jo usne use kiye (dependencies).** [[...@mono/types]] = types **aur jo types ko use karte (dependents)**: asli me **api, utils, types** teeno. **Seedha yaad:** [[pkg...]] **neeche (dependencies)**, [[...pkg]] **oopar (dependents)**. [[^]] se khud ko hatao: [[...^@mono/types]] (sirf dependents).`,
    `**--affected (naya, aasaan):** [[turbo run build --affected]] = **git ke hisaab se badle hue packages** (base branch se) **aur unke dependents.** **Git zaroori**: bina git repo ke asli me error: [[Unable to query SCM ... is not part of a Git repository]]. **CI me [[fetch-depth: 0]]** (poori history) ya kam se kam base commit chahiye; **verify karo** apne CI me.`,
    `**Git-based filter:** [[--filter='[HEAD^1]']]: **pichhle commit se badle** packages (asli me chalaya). [[--filter='[origin/main]']]: **main se alag** packages. **Asli test (zaroori):** [[@mono/ui]] badla to [[--filter='[HEAD^1]']] me **web nahi aaya** (sirf badla hua + uski dependencies), par [[--filter='...[HEAD^1]']] me **web bhi aaya** (dependents). **Shared package badle to ... zaroor.** **Mila-jula:** [[--filter='...[origin/main]']] = **badle hue aur unke dependents** (--affected ka purana roop). **Quotes zaroor** (shell [[[ ]]] ko kha jaata).`,
    `**Dependency task bhi aate:** dry-run me **api ka build** chunne par **types aur utils ka build** bhi list me aaya (**^build** ki wajah se). **Wo cache hit** ho to turant. Yaani filter **"kaun chalega"** badalta par **zaroori pehle ke tasks** phir bhi jodta.`,
    `**Kab filter, kab turbo ka cache:** **cache** = **jo pehle ho chuka use na dohrao.** **Filter/affected** = **jo badla hi nahi use shuru hi mat karo** (hash nikalne ka bhi kharcha bachta). **CI me dono**: affected se chhota graph, cache se uska bhi bojh kam. **Deploy** me filter se **sirf badli app** deploy.`,
    `**pnpm ka --filter alag cheez:** [[pnpm --filter @mono/api build]] **pnpm ka filter** (turbo ke bina). **Syntax milta-julta** ([[...]], [[./path]]) par **turbo ka cache/graph nahi.** [[turbo run build --filter=...]] ko **turbo ke liye**, [[pnpm --filter ...]] ko **install/ek script** ke liye.`,
    `**Task-level filter:** sirf **ek task** ke saath ek package: [[turbo run test --filter=@mono/utils]]. **Kai filter**: [[--filter=a --filter=b]] (jod). **Bahar rakhna:** [[--filter=!@mono/docs]]. Naye packages **naam badalne** par filter tootte; **naam stable** rakho.`,
    `**Galtiyan:** (1) **... ki disha ulti** (dependencies vs dependents). (2) **Bina git** ya **shallow clone** me [[--affected]] (galat/error). (3) **Quotes bhoolna** ([[[HEAD^1]]]). (4) **Naam badal diye** (filter purana). (5) **Sirf filter par bharosa**, shared package badla to **dependents bhi** chalne chahiye ([[...]] se). (6) **pnpm filter aur turbo filter** mila dena. (7) **CI me history na lana.**`
  ],
  code:{demo:false, src:`# asli me chalaya (turbo 2.11; dry-run se list dekhi)
$ turbo run build --filter=@mono/types
 • Packages in scope: @mono/types                     # sirf ek

$ turbo run build --filter='./packages/*'
@mono/types#build, @mono/utils#build                  # api nahi

$ turbo run build --filter=@mono/api --dry=json       # api + uski dependencies ka build
@mono/api#build, @mono/types#build, @mono/utils#build

$ turbo run build --filter='...@mono/types'           # types + jo types ko use karte (dependents)
@mono/api#build, @mono/types#build, @mono/utils#build

$ turbo run build --filter='[HEAD^1]'                 # pichhle commit se badle hue
$ turbo run build --affected                          # git ke hisaab se badle + dependents
# bina git repo ke:  Unable to query SCM: ... is not part of a Git repository

# yaad: pkg... = neeche (dependencies);  ...pkg = oopar (dependents)`, note:`Filter ke roop: naam, folder, ..., git-based, --affected. ... ki disha dhyan se; --affected ko git aur history chahiye.`},
  mistakes:[
    `**... ki disha ulti samajhna.** pkg... dependencies hai aur ...pkg dependents; shared package badla to ...pkg chahiye taaki use karne wale bhi chalein.`,
    `**CI me shallow clone par --affected chalana.** Base commit nahi milta aur galat ya error aata; fetch-depth 0 ya base fetch karo.`],
  quiz:[
    {q:`...@mono/types aur @mono/types... me farak?`, a:`**...pkg = pkg aur uske dependents** (jo use karte); **pkg... = pkg aur uski dependencies.** Shared package badle to dependents ke liye ...pkg.`},
    {q:`Cache aur --affected dono kyun?`, a:`**Affected** badla hi nahi use shuru nahi karta; **cache** jo chalna hi hai par input wahi to output wapas deta. Dono milke CI aur local dono tez.`}],
  recap:`turbo --filter: naam, ./folder, pkg... (dependencies), ...pkg (dependents), [git-ref], !bahar. --affected git ke hisaab se badle + dependents (git aur history chahiye). Dependency tasks list me phir bhi aate (cache hit). Filter + cache dono. pnpm --filter alag cheez. Quotes lagao.`,
  can:[`--filter aur --affected se sirf zaroori packages chala sakte ho.`, `... ki disha aur CI me history ka dhyan rakh sakte ho.`]},

{ i:8, slug:'typescript-project-references-path-aliases', icon:'braces', title:'TypeScript project references and path aliases',
  hook:`Society ke har flat ka **apna naksha**, par **ek mukhya naksha** jo kehta "flat A ka naksha B ke baad dekho." **Project references** wahi: TypeScript ko batana **kaun sa package kis ke baad build ho** aur **sirf badla hua dobara.** Aur **path aliases** = **chhota raasta (shortcut)** jaise "@mono/types" ka **seedha pata**, lambe [[../../../]] nahi.`,
  points:[
    `**Path aliases (paths):** [[tsconfig.json]] me [[ "baseUrl": ".", "paths": { "@mono/types": ["packages/types/src/index.ts"] } ]]. Ab [[import ... from "@mono/types"]] **seedha source par** type-check hota (asli test: [[src/bad.ts]] me galat [[User]] par **error TS2741: Property 'name' is missing**). **Bina build ke** editor me types dikhte.`,
    `**Path alias ka bada jaal:** **sirf type-checker ke liye**; **runtime ko nahi pata** ([[tsc]] alias ko badalta **nahi**). Node par chalaoge to [[Cannot find module '@mono/types']]. **Hal:** **bundler** (Vite/Next/tsup) ka alias, [[tsx]]/[[tsconfig-paths]], ya **workspace dependency** (asli rasta: [[workspace:*]] + [[main/types]]). **Monorepo me workspace dependency zyada saaf**, paths sirf andar ke [[@/]] jaise shortcut ke liye.`,
    `**Do tareeke sachchai ke:** **(1) Workspace package** ([[node_modules]] symlink, [[main/types]] ya [[exports]]): **runtime aur types dono ka asli rasta.** **(2) Path alias:** sirf **type-check/IDE**. **Dono saath** ho sakte (paths dev me source dikhaye, build workspace se). **Seekh:** runtime ka rasta alag, type ka alag, **dono milao.**`,
    `**Project references:** package ke [[tsconfig.json]] me [[composite: true]] aur [[references]]: [[ "references": [{ "path": "../types" }] ]]. **Fayda:** (1) **kram:** pehle types, phir utils. (2) **Incremental:** **sirf badla hua** dobara compile (.tsbuildinfo). (3) **Seema:** utils **sirf declare ki hui references** dekh sake. Asli me [[tsc -b]] ne **types/dist phir utils/dist** banaye.`,
    `**Zaroori settings:** [[composite: true]] (isse [[declaration: true]] bhi, [[rootDir]] default tsconfig folder), **[[rootDir: "src"]]** (**saaf likho**, warna [[dist/src/...]]; mili galti), [[outDir]], [[include]]. **Referenced project ko [[composite]] zaroor.** [[tsc -b]] (build mode) chalao, [[tsc -p]] (plain) nahi; [[tsc -b --clean]], [[--watch]].`,
    `**Shared tsconfig:** root [[tsconfig.base.json]] me **common** options ([[strict]], [[target]]); har package [[ "extends": "../../tsconfig.base.json" ]]. **Ya config package** ([[@mono/tsconfig/node.json]]). **Dhyan:** [[paths]] **extends** me aaye to **baseUrl ke relative**, aur **relative paths config file ke hisaab se** nikalte (**verify karo**).`,
    `**Turborepo ke saath:** turbo ka [[^build]] **pehle se kram** deta, to **kai teams references nahi** lagati (simple: har package apna [[tsc]]). **References** tab jab **ek editor/tsc me** poora type-check aur incremental chahiye. **Dono mila mat dena bina soche**: **ek mukhya tareeka** chuno (aam: **turbo + workspace dependency**), references **zaroorat par**.`,
    `**Editor (go-to-definition):** workspace package ka [[types]] **dist/index.d.ts** par le jaata (build chahiye), **source par nahi.** **Source par** le jane ke liye: **paths**, **[[declarationMap: true]]** (d.ts se .ts par), ya **just-in-time package** ([[main]] source par). **Chhota sa sudhaar, bada sukh.**`,
    `**Galtiyan:** (1) **Sirf paths** se runtime chalane ki ummeed. (2) **rootDir bhoolna** (dist/src). (3) **composite bina references** ya **references bina composite.** (4) **tsc -p** ki jagah **tsc -b**. (5) **Circular references** (a -> b -> a; tsc mana karta). (6) **paths aur workspace dono ulte** (alag file par point). (7) **Build output git me** commit.`
  ],
  code:{demo:false, src:`// tsconfig.base.json     (root)
{ "compilerOptions": { "target": "ES2022", "module": "commonjs", "strict": true,
    "baseUrl": ".", "paths": { "@mono/types": ["packages/types/src/index.ts"] } } }
//   Asli test: galat User par  error TS2741: Property 'name' is missing in type '{ id: number; }'
//   (paths sirf type-check ke liye; runtime ko nahi pata)

// packages/utils/tsconfig.json   (project references)
{ "compilerOptions": { "target": "ES2022", "module": "commonjs", "declaration": true,
    "outDir": "dist", "rootDir": "src", "strict": true, "composite": true },
  "include": ["src"],
  "references": [{ "path": "../types" }] }

$ cd packages/utils && npx tsc -b        # asli me: pehle types, phir utils
$ ls ../types/dist ../utils/dist         # dono me index.d.ts, index.js

// Runtime ka asli raasta:  "@mono/types": "workspace:*"  (symlink) + main/types
// Type-check ka shortcut:  paths   (dono milao, ek doosre ki jagah nahi)`, note:`paths type-check ka shortcut hai, runtime ka nahi. references (composite + tsc -b) kram aur incremental build dete.`},
  mistakes:[
    `**Sirf path alias se runtime chalane ki ummeed.** tsc alias ko badalta nahi; Node par Cannot find module aata, workspace dependency ya bundler/loader alias chahiye.`,
    `**composite me rootDir na dena ya tsc -p se build karna.** Output dist/src me jaata aur references kaam nahi karte; rootDir likho aur tsc -b chalao.`],
  quiz:[
    {q:`Path alias aur workspace dependency me farak?`, a:`**Path alias** sirf **type-check/IDE** ka shortcut, runtime ko nahi pata. **Workspace dependency** ([[workspace:*]] + [[main/types]]) **runtime aur types dono** ka asli rasta. Dono ek-doosre ki jagah nahi.`},
    {q:`Project references se kya milta hai?`, a:`**Build ka kram**, **incremental compile** (sirf badla), aur **seema.** [[composite: true]] + [[references]] aur [[tsc -b]]; asli me types phir utils bane.`}],
  recap:`paths alias type-check ka shortcut (runtime nahi). Runtime ke liye workspace dependency + main/types. Project references: composite + rootDir + references + tsc -b (kram, incremental). Shared tsconfig.base. Turbo ke saath aam taur par turbo + workspace dependency; references zaroorat par. declarationMap se source par jao.`,
  can:[`Path alias aur project references sahi tarah se lagakar type-check sambhal sakte ho.`, `Runtime aur type ke rasta ka farak samjha sakte ho.`]},
];

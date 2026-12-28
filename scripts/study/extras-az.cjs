// Extra depth for Stage 2.5 · Monorepos · topics 0-6
module.exports = {
'what-is-monorepo-benefits-drawbacks': {
  deep:[
    ['Atomic change ka matlab', `**Atomic** = **ya poora hota hai ya bilkul nahi.** Monorepo me [[@mono/types]] ka field badla aur uske **sab use karne wale (api, web)** **ek hi commit** me theek: beech me **"types naye, api purani"** wala **toota hua pal** nahi. Polyrepo me ye **do-teen PR aur ek publish** me bantta.`],
    ['Tooling ke bina dard', `Bina turbo/nx ke monorepo me [[pnpm -r build]] **sab packages har baar** build karta. 3 packages me chalta, **50 me nahi.** Isliye **monorepo ka asli fayda tooling ke saath** (cache + affected). Ye is chapter ka agla hissa.`]],
  compare:{title:'Monorepo vs Polyrepo', head:['Baat','Monorepo','Polyrepo'], rows:[
    ['Code share','Aasaan (workspace)','Publish + version'],
    ['Cross-project change','Ek PR','Kai PR'],
    ['Access control','Mota','Bareek'],
    ['CI','Jatil, tooling chahiye','Saral'],
    ['Repo ka size','Bada','Chhota']]},
  before:[['npm-workspaces-publish-audit','Workspaces ki buniyaad.'],['trpc-problem-shared-types-no-codegen','Shared types ki zaroorat.']],
  after:[['pnpm-basics-store-symlinks-lockfile','Package manager.'],['interview-monorepo-vs-multiple-repos','Interview jawab.']] },

'pnpm-basics-store-symlinks-lockfile': {
  deep:[
    ['Hard link vs symlink', `**Hard link** = **ek hi file ke do naam** (store aur project; asli me link count 2). **Symlink** = **shortcut** jo kisi doosre rasta ko dikhata ([[node_modules/turbo -> .pnpm/...]]). pnpm **dono** use karta: **store se hard link** (jagah bachaye), **node_modules me symlink** (strict dhancha).`],
    ['Frozen lockfile ka matlab', `[[--frozen-lockfile]]: **lockfile ko badalne ki ijazat nahi.** package.json aur lockfile alag ho to **install fail**, taaki **CI wahi versions** chalaye jo tumne test kiye. CI me **default aksar yahi** (**CI detect hone par**; **verify karo**). npm ka [[npm ci]] wahi kaam.`]],
  compare:{title:'Package managers', head:['Baat','npm','yarn','pnpm'], rows:[
    ['node_modules','Flat','Flat / PnP','Symlinks (strict)'],
    ['Jagah','Zyada','Medium','Kam (store)'],
    ['Lockfile','package-lock.json','yarn.lock','pnpm-lock.yaml'],
    ['Workspaces','Haan','Haan','Haan (alag yaml)']]},
  before:[['npm-package-json','package.json ki buniyaad.'],['what-is-monorepo-benefits-drawbacks','Monorepo kya.']],
  after:[['pnpm-workspaces-yaml-workspace-protocol','Workspaces.'],['docker-layers-caching-package-json-first','Lockfile aur Docker cache.']] },

'pnpm-workspaces-yaml-workspace-protocol': {
  deep:[
    ['Topological order', `[[pnpm -r build]] packages ko **dependency ke kram** se chalata: jis par doosre nirbhar **pehle**. [[@mono/types]] -> [[@mono/utils]] -> [[@mono/api]]. Ye kram **package.json ki dependencies** se banta, isliye [[workspace:*]] **sahi likhna** zaroori. Turbo isi graph ko **samantar aur cache** ke saath sambhalta.`],
    ['Publish par workspace: ka badlav', `[[pnpm pack]] / [[pnpm publish]] par [[workspace:*]] **us waqt ke asli version** me badalta (asli me [[0.0.1]]); [[workspace:^]] **[[^0.0.1]]** me. **Isliye registry ke user ko workspace: kabhi nahi dikhta.** Ye **sirf andar ka** shortcut hai.`]],
  compare:{title:'workspace: ke roop', head:['Likha','Publish par','Kab'], rows:[
    ['workspace:*','Exact version','Andar ke packages'],
    ['workspace:^','^version','Range chahiye'],
    ['workspace:~','~version','Patch range'],
    ['workspace:1.2.3','1.2.3','Pinned']]},
  before:[['pnpm-basics-store-symlinks-lockfile','pnpm ki buniyaad.'],['npm-workspaces-publish-audit','npm workspaces.']],
  after:[['repo-structure-apps-and-packages','Dhancha.'],['changesets-versioning-and-publishing','Version aur publish.']] },

'repo-structure-apps-and-packages': {
  deep:[
    ['Dependency graph DAG hoti hai', `Packages ka graph **DAG** (directed acyclic graph) = **disha wala, bina chakkar ka.** **Circular** ([[a -> b -> a]]) ho to **build ka kram nahi** nikalta (turbo error deta). Isliye **"neeche ki taraf"** niyam: **apps -> packages -> chhote packages.**`],
    ['Package kab todna', `**Ek package bahut bada** (sab kuch) ya **do alag kaam** ek me ho to **todo**; par **bahut jaldi nahi** (har function ka package **bojh**). **Kasauti:** "kya do apps ko ye alag-alag chahiye?" **Haan** to package. **Nahi** to app ke andar.`]],
  compare:{title:'Kahan rakhein', head:['Code','Kahan','Kyun'], rows:[
    ['Sirf web ka component','apps/web','Ek hi use'],
    ['Web aur admin ka Button','packages/ui','Do apps'],
    ['User type','packages/types','Web + api'],
    ['Lint config','packages/eslint-config','Sab me ek']]},
  before:[['pnpm-workspaces-yaml-workspace-protocol','Workspace.'],['what-is-monorepo-benefits-drawbacks','Monorepo kyun.']],
  after:[['shared-packages-ui-config-types-utils','Shared packages.'],['turborepo-turbo-json-pipeline-task-dependencies','Task graph.']] },

'shared-packages-ui-config-types-utils': {
  deep:[
    ['Do React copy ki bimari', `ui package me [[react]] **dependencies** me ho aur app me bhi React ho to **do copy**; hooks **"Invalid hook call"** deta (kyunki hooks **ek hi React** ke saath chalte). **Hal:** ui me [[react]] **peerDependencies** me, aur dev ke liye [[devDependencies]] me.`],
    ['Just-in-time ka dard', `**Bina build wala** package **sabse aasaan** par: Node server ko [[.ts]] seedha nahi chalta (**tsx/loader** chahiye), aur **har consumer ko bundler** se compile karna padta. **Next.js/Vite** ke liye theek, **Express** ke liye **build karke dena** zyada saaf. **Dono ek repo me** ho sakte (asli me: ui just-in-time, types/utils build).`]],
  compare:{title:'Package dene ke tareeke', head:['Tareeka','Fayda','Dard'], rows:[
    ['Build (dist)','Sab consumer chalein','Build step, ^build'],
    ['Just-in-time (src)','Kam setup, turant edit','Bundler chahiye'],
    ['Publish (npm)','Bahar ke log','Version/release']]},
  before:[['repo-structure-apps-and-packages','Dhancha.'],['ts-declaration-files','Types ka bahar aana.']],
  after:[['turborepo-turbo-json-pipeline-task-dependencies','Build kram.'],['typescript-project-references-path-aliases','TS references.']] },

'turborepo-turbo-json-pipeline-task-dependencies': {
  deep:[
    ['Turbo script nahi, task chalata', `Turbo **naya build system nahi**: wo **tumhare package.json ke scripts** ko hi chalata ([[tsc -p .]], [[next build]]). **Sirf kram, samantar, cache** jodta. Isliye **har package me [[build]] script** zaroori; jis me nahi, wahan **skip** (asli me [[@mono/ui]] ka build chala hi nahi).`],
    ['v1 se v2 ka naam', `**Turbo v1** me [[pipeline]] key thi, **v2** me [[tasks]]. Purane tutorial copy karo to **[[pipeline]] ko [[tasks]]** karo. [[npx @turbo/codemod migrate]] se badal sakte (**verify karo**). Aur [[packageManager]] field v2 me **zaroori** hai.`]],
  compare:{title:'dependsOn ke roop', head:['Likha','Matlab','Udaharan'], rows:[
    ['^build','Dependencies ka build pehle','types -> utils'],
    ['build','Isi package ka build pehle','test se pehle'],
    ['other#build','Doosre package ka task','web, api#build ke baad'],
    ['(khaali)','Kisi par nirbhar nahi','lint']]},
  before:[['shared-packages-ui-config-types-utils','Packages.'],['pnpm-workspaces-yaml-workspace-protocol','Workspace graph.']],
  after:[['turborepo-caching-local-and-remote','Cache.'],['turborepo-filtering-affected-tasks','Filter.']] },

'turborepo-caching-local-and-remote': {
  deep:[
    ['Hash me kya jaata', `Task ka hash **in sab se** banta: package ki **git-tracked files**, **dependencies ke packages ka hash**, **lockfile**, **[[env]]/[[globalEnv]]**, **task config**, **turbo version.** In me se **ek bhi badla to naya hash = miss.** Isliye **[[.gitignore]] me generated files** zaroori (asli me tsbuildinfo ne bigaada).`],
    ['Cache par bharosa kab nahi', `Jo task **bahari cheez** par nirbhar (**network call, current time, random**) uska cache **galat** ho sakta: wahi input par bhi output alag. Aise task ke liye [[cache: false]]. Aur **deploy jaise side-effect** wale task kabhi cache nahi.`]],
  compare:{title:'Cache ke star', head:['Star','Kahan','Kaun baante'], rows:[
    ['Local','.turbo / node_modules/.cache','Sirf ek machine'],
    ['Remote (Vercel)','Cloud','Team + CI'],
    ['Remote (self-hosted)','Apna server','Team + CI'],
    ['CI cache action','GitHub cache','CI runs']]},
  before:[['turborepo-turbo-json-pipeline-task-dependencies','Task config.'],['docker-layers-caching-package-json-first','Docker layer cache wahi soch.']],
  after:[['turborepo-filtering-affected-tasks','Filter.'],['monorepo-ci-caching-affected-builds','CI me cache.']] },
};

// Extra depth for Stage 2.5 · Monorepos · topics 7-13
module.exports = {
'turborepo-filtering-affected-tasks': {
  deep:[
    ['Dependencies vs dependents', `**Dependencies** = jo tum **use karte**. **Dependents** = jo tumhe **use karte.** [[@mono/types]] badla to uske **dependents (utils, api, web)** dobara build hone chahiye, uski dependencies (kuch nahi) nahi. Isliye **shared package ke badalne par [[...pkg]]** (asli me types badalne par teen packages aaye).`],
    ['Filter ek dry-run se jaancho', `Naya filter likha to pehle [[--dry=json]] chalao aur **task ki list dekho**: **kaun kaun chalega.** Bina dekhe CI me daalna **khatarnaak.** Dry-run **kuch chalata nahi**, sirf graph aur hash dikhata.`]],
  compare:{title:'Filter ke roop', head:['Likha','Kya chunta','Kab'], rows:[
    ['--filter=pkg','Sirf pkg','Ek package'],
    ['--filter=pkg...','pkg + dependencies','Ek app ka build'],
    ['--filter=...pkg','pkg + dependents','Shared package badla'],
    ['--filter=./packages/*','Folder ke sab','Sab libs'],
    ['--affected','Git se badla + dependents','CI']]},
  before:[['turborepo-caching-local-and-remote','Cache.'],['pnpm-workspaces-yaml-workspace-protocol','pnpm filter.']],
  after:[['typescript-project-references-path-aliases','TS ka kram.'],['monorepo-ci-caching-affected-builds','CI me affected.']] },

'typescript-project-references-path-aliases': {
  deep:[
    ['declarationMap ka chhota jadu', `Workspace package ka **go-to-definition** [[dist/index.d.ts]] par jaata, **source par nahi.** [[declarationMap: true]] (aur [[sourceMap]]) se editor **.d.ts se asli .ts** par pahunch jaata. **Chhota setting, rozana ka aaram.**`],
    ['Alias ko runtime tak kaise pahunchayein', `**Bundler alias** (Vite [[resolve.alias]], Next [[paths]] khud padhta), **[[tsx]] + tsconfig paths**, ya **sabse saaf: workspace package.** **Express/Node** me paths ko seedha **chalu nahi** karte: wahan **workspace dependency** ya build ke baad **path rewrite tool** (**verify karo**).`]],
  compare:{title:'Raaste ka sach', head:['Cheez','Type-check','Runtime'], rows:[
    ['paths alias','Haan','Nahi (tool chahiye)'],
    ['workspace dependency','Haan (types)','Haan (main)'],
    ['project references','Haan + incremental','Alag (build output)']]},
  before:[['shared-packages-ui-config-types-utils','Packages.'],['ts-declaration-files','d.ts ka kaam.']],
  after:[['monorepo-ci-caching-affected-builds','CI.'],['build-turborepo-nextjs-express-shared-ui-types','Project.']] },

'monorepo-ci-caching-affected-builds': {
  deep:[
    ['Do cache, do kaam', `**pnpm store cache** = **install** tez (packages dobara download nahi). **Turbo cache** = **build/test** tez (kaam dobara nahi). **Alag cheez**, **dono chahiye.** Install ka cache lockfile par, build ka cache source ke hash par.`],
    ['PR par affected, main par poora', `**PR par** [[--affected]] se **jaldi feedback.** **Main par** (merge ke baad) **poora** build-test (cache se tez): **kuch chhoota ho to yahan pakda jaaye.** Is tarah **tez + surakshit** dono.`]],
  compare:{title:'CI ke nobs', head:['Nob','Asar','Dhyan'], rows:[
    ['pnpm store cache','Install tez','Lockfile key'],
    ['Turbo remote cache','Build/test tez','Token, secrets'],
    ['--affected','Kam tasks','fetch-depth 0'],
    ['Matrix/shard','Samantar','Kharcha badhta']]},
  before:[['ci-pipeline-lint-test-build-image','CI ka basic.'],['github-actions-workflows-jobs-steps-triggers','Actions.']],
  after:[['deploying-monorepo-apps-vercel-netlify-docker','Deploy.'],['changesets-versioning-and-publishing','Release.']] },

'deploying-monorepo-apps-vercel-netlify-docker': {
  deep:[
    ['Prune ka sach', `[[turbo prune @mono/api]] sirf **api aur uske transitive packages** (utils, types) rakhta; **web, ui nahi.** **Asli me web ke liye types, ui, web** hi aaye. Isliye **api me ui badalne par docker cache nahi tootta.** Aur [[pnpm-lock.yaml]] bhi **chhota** hota (sirf zaroori).`],
    ['Alag image, alag tag', `Har app ka **alag Dockerfile** ([[apps/api/Dockerfile]]) ya **ek Dockerfile + [[ARG APP]]**; **image tag commit-sha**. Build context **repo root** (kyunki shared packages bahar). **[[.dockerignore]]** me [[node_modules]], [[.git]], [[.next]], [[dist]] (pichhla topic).`]],
  compare:{title:'Platform ke settings', head:['Platform','Root','Skip build'], rows:[
    ['Vercel','Root Directory = apps/web','turbo-ignore'],
    ['Netlify','base = apps/web','ignore command'],
    ['Railway/Render','--filter pkg... ya root dir','Watch paths'],
    ['Docker','Context = repo root','Image tag by sha']]},
  before:[['docker-layers-caching-package-json-first','Layer cache.'],['vercel-frontend-serverless-edge','Vercel.']],
  after:[['cd-pipeline-deploy-on-merge','CD.'],['changesets-versioning-and-publishing','Release.']] },

'changesets-versioning-and-publishing': {
  deep:[
    ['Changeset PR ka niyam', `Team niyam: **har PR jo publish hone wale package ko chhooye usme changeset.** CI me [[changeset status]] se **bina changeset ka PR fail** (aur sirf docs/test badla to [[--empty]] changeset). **Reviewer** bump ka star (patch/minor/major) **jaanche.**`],
    ['Private monorepo me bhi?', `Agar **kuch bahar publish nahi** hota (sirf apps), **changesets zaroori nahi**; **git tags/release notes** kaafi. **Changesets tab** jab **packages npm par jaate** ya tum **internal packages ka bhi CHANGELOG** chahte.`]],
  compare:{title:'Bump ka star', head:['Star','Kab','Udaharan'], rows:[
    ['patch','Bug fix','hello ka typo'],
    ['minor','Naya feature, purana na tute','greeting ka option'],
    ['major','Breaking','hello ka signature badla']]},
  before:[['npm-workspaces-publish-audit','npm publish.'],['npm-package-json','package.json fields.']],
  after:[['build-turborepo-nextjs-express-shared-ui-types','Project.'],['interview-monorepo-vs-multiple-repos','Interview.']] },

'build-turborepo-nextjs-express-shared-ui-types': {
  deep:[
    ['Dev me sab saath', `[[turbo run dev]]: **web (next dev) aur api (tsx watch / tsc --watch)** saath chalte ([[persistent: true]]). **Libs ko watch** me ([[tsc --watch]]) taaki **badlav turant dikhe.** **ui just-in-time** hone se web me **bina build** badlav dikhta; types/utils ke liye **watch script.**`],
    ['Agle kadam', `**CI** ([[github-actions-workflows-jobs-steps-triggers]]), **Docker** ([[docker-layers-caching-package-json-first]]), **changesets**, **remote cache**, **lint/type-check** ka shared config, aur **tRPC** (tRPC wala setup) se api-web ke beech **end-to-end types.** Ye project **tRPC wale chapter ke router type** ko share karne ki **seedhi jagah** hai.`]],
  compare:{title:'Project ke hisse', head:['Hissa','Tool','Kaam'], rows:[
    ['web','Next.js 15','UI'],
    ['api','Express 5','Server'],
    ['types/utils','tsc build','Shared logic'],
    ['ui','just-in-time','Shared UI'],
    ['turbo','Tasks + cache','Kram aur tezi']]},
  before:[['trpc-setup-express-nextjs','tRPC ka setup.'],['repo-structure-apps-and-packages','Dhancha.']],
  after:[['interview-monorepo-vs-multiple-repos','Interview.'],['logs-metrics-traces-three-pillars','Agla chapter: observability.']] },

'interview-monorepo-vs-multiple-repos': {
  deep:[
    ['Follow-up: bada hone par', `"**Repo bahut bada ho jaaye to?**" **Cache + affected**, **sparse checkout**, **CODEOWNERS**, **package seema (lint rule se circular rokna)**, aur **bahut bade par** Nx/Bazel jaise tool. **Tab tak sochna** ki **repo ko todna** bhi vikalp hai.`],
    ['Follow-up: access', `"**Kuch code sirf kuch logon ko?**" Monorepo me **mushkil**: **CODEOWNERS** review ko rokta par **dekhne** ko nahi. **Strict access chahiye** to **alag repo** (ya private package registry). Ye **polyrepo ke sahi karan** me se ek.`]],
  compare:{title:'Faisle ka sawaal', head:['Sawal','Haan','Nahi'], rows:[
    ['Bahut code share?','Monorepo','Polyrepo'],
    ['Ek team/product?','Monorepo','Polyrepo'],
    ['Alag release/access?','Polyrepo','Monorepo'],
    ['Alag tech (Java/Node)?','Polyrepo','Monorepo']]},
  before:[['what-is-monorepo-benefits-drawbacks','Monorepo kya.'],['rest-vs-graphql-vs-trpc','Ek aur tool-chunaav ka interview.']],
  after:[['logs-metrics-traces-three-pillars','Agla chapter: observability.']] },
};

// Stage 2.5 · Chapter c2-5-2 · topics 9-13
module.exports = [
{ i:9, slug:'monorepo-ci-caching-affected-builds', icon:'rotate', title:'CI for monorepos — caching, affected builds',
  hook:`Society me **roz poori building ki safai** karne ke bajay **sirf wo floors** saaf karo jahan **kuch gira.** CI (har push par chalne wali jaanch) me monorepo ke **sab packages ka build-test** har baar chalana **paisa aur samay** barbaad. **Cache + affected** se CI **minutes se seconds** par aa sakti.`,
  points:[
    `**Samasya:** monorepo me **10-50 packages**; ek line badli aur **CI sab build/test** kare to **20 minute**, **kai developer, kai PR**: **bahut kharcha.** Hal: **(1) cache** (pehle ho chuka na dohrao), **(2) affected** (jo badla hi nahi na chalao), **(3) samantar** jobs.`,
    `**Basic workflow (GitHub Actions; verify karo, yahan nahi chalaya):** [[actions/checkout]] (**[[fetch-depth: 0]]** affected ke liye), [[pnpm/action-setup]], [[actions/setup-node]] ([[cache: pnpm]]), [[pnpm install --frozen-lockfile]], [[pnpm turbo run lint test build --affected]]. **Pichhla CI/CD chapter** ([[ci-pipeline-lint-test-build-image]], [[github-actions-workflows-jobs-steps-triggers]]) ka hi roop, **turbo ke saath.**`,
    `**Install ka cache:** [[actions/setup-node]] ka [[cache: pnpm]] pnpm **store** cache karta (lockfile ke hash par). **pnpm store** hard links se **install tez.** **Alag turbo cache** (neeche). **Do alag cache**: **install ka** aur **build ka.**`,
    `**Turbo ka cache CI me:** **(A) Remote cache:** [[TURBO_TOKEN]] aur [[TURBO_TEAM]] CI secrets/vars me; **har run aur har developer ka cache baanta** (**sabse behtar**; turbo login/link; **verify karo**). **(B) Local cache ko CI ke cache action se** ([[actions/cache]] ko [[.turbo]] par, key me branch/sha) ya self-hosted runner par. **Dono me fayda wahi:** unchanged package ka build **hit.**`,
    `**Affected builds:** [[--affected]] ya [[--filter='...[origin/main]']] (**dependents ke saath!**). **Asli test:** ui badla to [[--filter='[HEAD^1]']] me web nahi aaya, [[...[HEAD^1]]] me aaya. **PR me base = main**, **main par push me base = pichhla commit.** **Poori history ya base fetch** ([[fetch-depth: 0]]) **warna galat/error** (bina git ya shallow clone). **Verify karo.**`,
    `**Kab sab chalao:** **main branch par** (merge ke baad) ya **raat ko** poora build-test **safety ke liye** (cache hit se tez). **Root config badla** ([[turbo.json]], [[pnpm-lock.yaml]], [[tsconfig.base.json]]) to **sab affected** (turbo [[globalDependencies]] se ye khud karta). **Rule:** PR par affected, main par poora (cache ke saath).`,
    `**Samantar aur matrix:** **ek job me turbo khud parallel** ([[--concurrency]]). **Bahut bada** ho to **alag jobs**: lint, test, build (har job turbo ko filter ke saath), ya **matrix** (shards). **Pehle simple**, jab **ek job 10 min se zyada** ho tab todo. **Fail-fast** aur **concurrency group** (purane run radd) se kharcha kam.`,
    `**Lint/test sirf badle par:** [[turbo run lint test --affected]]; **type-check** ko alag task ([[check-types]]) banao (turbo cache hota). **Docker image** build sirf jab **us app ya uske packages** badle ([[paths]] filter ya turbo prune ka hash). **Deploy ka niyam:** badli hui app hi deploy (**agla topic**).`,
    `**Galtiyan:** (1) **fetch-depth default (1)** par --affected (history nahi; galat/error). (2) **[HEAD^1] bina ...** (dependents chhoot gaye; asli me dekha). (3) **Remote cache bina token** (hamesha miss). (4) **Lockfile ke bina** cache key. (5) **Secrets build output me.** (6) **Sab kuch ek serial job.** (7) **main par bhi sirf affected** (base galat ho to kuch chhoot sakta). (8) **frozen-lockfile bhoolna.**`
  ],
  code:{demo:false, src:`# .github/workflows/ci.yml   (verify karo, yahan GitHub par nahi chalaya)
name: ci
on:
  pull_request:
  push: { branches: [main] }
jobs:
  check:
    runs-on: ubuntu-latest
    env:
      TURBO_TOKEN: \${{ secrets.TURBO_TOKEN }}        # remote cache
      TURBO_TEAM:  \${{ vars.TURBO_TEAM }}
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }                      # --affected ke liye history
      - uses: pnpm/action-setup@v4                    # version package.json ke packageManager se
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: pnpm }       # pnpm store cache
      - run: pnpm install --frozen-lockfile
      - run: pnpm turbo run lint check-types test build --affected   # PR: sirf badla + dependents

# Asli me (local) jaanch:  ...[HEAD^1] ne ui ke badalne par web bhi chuna;  [HEAD^1] ne nahi.`, note:`PR par affected, cache (install + turbo remote), history poori. Workflow ka format maine yahan GitHub par nahi chalaya, isliye verify karo.`},
  mistakes:[
    `**Default shallow clone par --affected chalana.** Base commit nahi milta; fetch-depth 0 do ya base fetch karo.`,
    `**Sirf [HEAD^1] filter lagana.** Badle hue package ke dependents chhoot jaate; ...[origin/main] ya --affected se dependents bhi chalao.`],
  quiz:[
    {q:`Monorepo CI tez karne ke teen tareeke?`, a:`**Cache** (turbo remote cache + pnpm store), **affected** (--affected, dependents ke saath), **samantar** jobs (turbo khud, zaroorat par matrix). Main par poora aur raat ko poora safety ke liye.`},
    {q:`CI me --affected ke liye kya zaroori hai?`, a:`**Git history/base commit** ([[fetch-depth: 0]]); bina uske error ya galat set. Aur **dependents** bhi aane chahiye (...[ref] ya --affected).`}],
  recap:`CI ka kharcha cache + affected + samantar se kam. Workflow: checkout (fetch-depth 0), pnpm setup, setup-node cache pnpm, frozen-lockfile, turbo run --affected. Do cache: pnpm store aur turbo (remote, TURBO_TOKEN/TEAM). Dependents ke saath, main par poora. Galtiyan: shallow clone, [HEAD^1] bina ..., token bina.`,
  can:[`Monorepo ke liye ek CI workflow cache aur affected ke saath likh sakte ho.`, `Kab affected aur kab poora build chalana hai tay kar sakte ho.`]},

{ i:10, slug:'deploying-monorepo-apps-vercel-netlify-docker', icon:'globe', title:'Deploying apps from a monorepo (Vercel, Netlify, Docker)',
  hook:`Society ke ek flat ka saman **dusre shehar bhejna** ho to **poori society ka saman** nahi bhejte, **sirf us flat ka aur jo uske saajha zaroori hai** (lift ka ek purza). Deploy me bhi: **ek app ko bhejo**, par **uske shared packages saath** chahiye, aur **doosri apps ka bojh nahi.**`,
  points:[
    `**Mool samasya:** deploy karne wale platform ko **kaun si app, kaunsa root folder, kaun sa build command**, aur **shared packages** kaise milenge batana padta. **Sirf [[apps/web]] ko deploy** karo par uska **[[@mono/ui]]** bhi chahiye jo **repo ke baahar** (apps/web ke andar nahi). Isliye **poora repo clone** hota par **build sirf us app ka** (turbo filter).`,
    `**Vercel:** project banate waqt **Root Directory = [[apps/web]]**; Vercel **monorepo detect** karta; **"Include source files outside of the Root Directory"** chalu (shared packages ke liye, default aam taur par on). **Build:** [[pnpm turbo run build --filter=@mono/web]] ya Vercel ka **turbo support**. **Ignored Build Step:** [[npx turbo-ignore]] (**agar web ya uski dependencies nahi badli to build skip**). **Settings verify karo.** (Pehle ka [[vercel-frontend-serverless-edge]].)`,
    `**Netlify:** **base directory** ([[apps/web]]), **build command** ([[cd ../.. && pnpm turbo run build --filter=@mono/web]] ya [[netlify.toml]] ke [[base]]/[[command]]/[[publish]]); Netlify **pnpm monorepo auto-detect** karta (**verify karo**). **Jab sirf kuch badle tab build**: **ignore command**. **Next.js ke liye adapter** platform sambhalta.`,
    `**Railway/Render (API):** **root directory** ya **build command** me [[pnpm --filter @mono/api... build]] ([[...]] se **dependencies ke saath**), **start:** [[node apps/api/dist/index.js]]. **Watch paths** (sirf **api ya uske packages** badle to redeploy). Pichhla [[railway-render-deploy-nodejs-backend]]. **Verify karo** apne platform ke menu.`,
    `**Docker + turbo prune (asli me chalaya):** [[turbo prune @mono/web --docker]] ne [[out/]] banaya: [[out/json/]] (**sirf package.json files + lockfile**: web, ui, types) aur [[out/full/]] (**poora source**). **api aur utils nahi aaye** (web ko nahi chahiye). **Fayda:** Docker **sirf ye hi** dekhe, **doosri apps badlein to cache na tootte.** **Kyun do folder?** **Pehle sirf json** copy kar [[pnpm install]] (layer **cache**), **phir full source.** Pichhla [[docker-layers-caching-package-json-first]] ka hi vistaar.`,
    `**Dockerfile ka dhancha (verify karo, yahan docker build nahi chalaya):** **Stage 1 (pruner):** [[COPY . .]], [[RUN npx turbo prune @mono/api --docker]]. **Stage 2 (builder):** [[COPY --from=pruner /app/out/json/ .]], [[RUN pnpm install --frozen-lockfile]], [[COPY --from=pruner /app/out/full/ .]], [[RUN pnpm turbo run build --filter=@mono/api]]. **Stage 3 (runner):** chhota image, **non-root user**, sirf **[[dist]] aur production dependencies**. **Build context repo ka root**, [[.dockerignore]] me [[node_modules]], [[.git]], [[dist]].`,
    `**Sirf badli hui app deploy:** (1) **Vercel/Netlify ignore step** ([[turbo-ignore]]). (2) **CI me affected** se pata kiya fir **us app ka deploy job.** (3) **Docker image tag** commit-sha par. Pichhla [[cd-pipeline-deploy-on-merge]]. **Shared package badla** to **uske sab dependents ko redeploy** (isliye **...** chahiye).`,
    `**Env aur secrets:** **har app ke apne env** (platform me alag set). **NEXT_PUBLIC_** wale **browser me jaate**, secret na rakho. **Turbo ke env batao** ([[env]] / [[globalEnv]]) **warna galat cache** (pichhla topic). Pichhle [[environment-variables-env-secrets-never-hardcode]] ke niyam yahan bhi.`,
    `**Galtiyan:** (1) **Root directory galat** (shared packages nahi dikhe; build fail). (2) **"files outside root" band** (Vercel). (3) **Har push par har app build** (ignored step na lagana). (4) **Docker me poora repo COPY** karke install (cache har baar tootta). (5) **prune ke baad lockfile na lena.** (6) **Next.js ka [[transpilePackages]]** bhoolna (just-in-time ui package; asli me lagaya). (7) **Root user** container me. (8) **Env turbo ko na batana.**`
  ],
  code:{demo:false, src:`# Asli me chalaya (turbo 2.11):
$ pnpm turbo prune @mono/web --docker
 - Added @mono/types
 - Added @mono/ui
 - Added @mono/web                      # api aur utils nahi aaye
out/json/   -> sirf package.json files + pnpm-lock.yaml + pnpm-workspace.yaml
out/full/   -> poora source

# Dockerfile ka dhancha (verify karo, docker build yahan nahi chalaya)
FROM node:22-slim AS pruner
WORKDIR /app
RUN corepack enable
COPY . .
RUN npx turbo prune @mono/api --docker

FROM node:22-slim AS builder
WORKDIR /app
RUN corepack enable
COPY --from=pruner /app/out/json/ .          # pehle sirf json -> install ka layer cache
RUN pnpm install --frozen-lockfile
COPY --from=pruner /app/out/full/ .          # phir poora source
RUN pnpm turbo run build --filter=@mono/api

# Vercel: Root Directory = apps/web, "include files outside root" on, Ignored Build Step = npx turbo-ignore
# Netlify: base = apps/web, command = cd ../.. && pnpm turbo run build --filter=@mono/web`, note:`prune ne web ke liye sirf zaroori packages liye. Dockerfile aur platform settings ko apne platform par verify karo.`},
  mistakes:[
    `**Docker me poora repo copy karke install karna.** Koi bhi file badli to install layer tootti; turbo prune --docker se json aur full alag karo.`,
    `**Platform par root directory ya files-outside-root galat rakhna.** Shared packages nahi milte aur build fail; root directory tay karo aur outside-root files allow karo.`],
  quiz:[
    {q:`turbo prune --docker kya deta hai aur kyun?`, a:`**out/json** (sirf package.json + lockfile) aur **out/full** (source), **sirf us app ke zaroori packages ke.** Pehle json se install (layer cache), phir source: doosri apps badalne par cache nahi tootta.`},
    {q:`Monorepo me sirf badli hui app kaise deploy karein?`, a:`**Ignored build step** ([[turbo-ignore]]) platform par, ya **CI me affected** se chun kar us app ka job. Shared package badle to uske **dependents** sab redeploy.`}],
  recap:`Deploy: root directory + shared packages ke liye outside-root files. Vercel (Root Directory, turbo-ignore), Netlify (base, command), Railway/Render (--filter pkg..., watch paths). Docker: turbo prune --docker, multi-stage (pruner, builder, runner), non-root. Sirf badli app deploy, env turbo ko batao. Platform aur Dockerfile ko verify karo.`,
  can:[`Monorepo ki ek app ko Vercel/Netlify/Docker par deploy karne ka tareeka bata sakte ho.`, `turbo prune se chhota Docker build bana sakte ho.`]},

{ i:11, slug:'changesets-versioning-and-publishing', icon:'tag', title:'Versioning and publishing — changesets',
  hook:`Society ke har **flat ke saman ka bill-book**: **kisne kya badla, kitna bada badlav (chhota/bada), aur uski chitthi.** **Changesets** wahi: har PR me **ek chhoti note** ki "ye package badla, minor", aur release ke waqt **tool khud version badhata, CHANGELOG likhta, publish karta.** **Haath se version sochne ka jhanjhat khatam.**`,
  points:[
    `**Kyun zaroori:** **jo packages bahar publish hote** (npm par) unke **version** (semver) **sahi** badhne chahiye aur **CHANGELOG** chahiye. **Kai packages, ek-doosre par nirbhar**: ek ka version badhne par **jo use karte unka bhi.** Haath se karna galti-bhara. (**Sirf andar ke private packages** ke liye zaroori nahi.)`,
    `**Semver yaad:** [[MAJOR.MINOR.PATCH]]: **patch** = bug fix, **minor** = naya feature (purana na tootta), **major** = **breaking** change. Changesets me tum **kitna bada** (patch/minor/major) batate, **tool version nikalta.** (Pichhla [[npm-workspaces-publish-audit]], [[npm-package-json]].)`,
    `**Setup:** [[pnpm add -Dw @changesets/cli]], [[.changeset/config.json]] ([[baseBranch]], [[access]], [[updateInternalDependencies]], [[ignore]]). **Asli me chalaya (cli 3.0.3):** config aur ek changeset file banayi. **Dhyan:** [[changeset init]] kuch jagah **interactive** ho sakta, **config khud bana lo** ya terminal me chalao (**mere sandbox me ruk gaya**).`,
    `**Changeset kaise banta:** [[pnpm changeset]] poochta **kaun se packages**, **patch/minor/major**, **summary.** Banti hai [[.changeset/brave-owls.md]]: [[--- "@mono/utils": minor --- hello ab greeting ke saath]]. **Ye file PR ke saath commit.** Reviewer dekhta **kaun sa badlav, kitna bada.** **CI me check:** [[changeset status]] (bina changeset ka PR rokna, **verify karo**).`,
    `**Version badhana (asli me chalaya):** [[pnpm changeset version]] ne **[[@mono/utils]] ko [[0.0.1 -> 0.1.0]]** kiya aur **[[CHANGELOG.md]]** banayi ("Minor Changes - hello ab greeting ke saath"), aur **changeset file hata di.** **Jo package ki dependency me [[workspace:*]]** hai uska **range apne aap sahi** hota (publish par). **Private** app ([[@mono/api]], [[private: true]]) ka version **nahi** badla.`,
    `**Publish:** [[pnpm changeset publish]] (ya [[pnpm -r publish]]): **jo naya version npm par nahi** use publish, **git tag** banaye. **Pehle build** ([[pnpm turbo run build]]). **[[workspace:*]]** publish par **asli version** me badalta (asli pack me dekha). **npm token** ([[NPM_TOKEN]]) CI secret me; **2FA/provenance** (**verify karo**). **Maine npm par publish nahi kiya.**`,
    `**CI ke saath (changesets/action):** main par push par **"Version Packages" PR** khud banta (**sab changesets jama**, version aur changelog badli). **Us PR ko merge** karte hi **publish.** Is tarah **release ek review** se guzarta. (**Action ka config verify karo.**) **Pre-release:** [[changeset pre enter beta]] (beta versions).`,
    `**Config ki khaas baatein:** [[fixed]] (kuch packages **hamesha ek hi version**), [[linked]] (saath-saath badhein), [[ignore]] (kuch packages chhodo), [[access: public]] (scoped package public chahiye to). **Internal dependents:** [[updateInternalDependencies: patch]] (dependency ka version badla to dependents me bhi **patch bump**). **Verify karo** apne jaruraton ke liye.`,
    `**Galtiyan:** (1) **Changeset file commit na karna** (version badhta nahi). (2) **Galat bump** (breaking par minor). (3) **Publish se pehle build na karna.** (4) **Private package publish** karne ki koshish. (5) **Scoped package ka [[access]]** bhoolna (private ho jaata, paid). (6) **Token repo me.** (7) **Haath se package.json ka version** badalna. (8) **baseBranch galat** (changeset status ruk jaata; asli me git base na milne par error aaya).`
  ],
  code:{demo:false, src:`# asli me chalaya (changesets cli 3.0.3)
// .changeset/config.json
{ "$schema": "https://unpkg.com/@changesets/config/schema.json",
  "changelog": "@changesets/cli/changelog", "commit": false,
  "access": "restricted", "baseBranch": "main",
  "updateInternalDependencies": "patch", "ignore": [] }

// .changeset/brave-owls.md      (PR ke saath commit hoti)
---
"@mono/utils": minor
---
hello ab greeting ke saath

$ pnpm changeset version
# packages/utils/package.json:  "version": "0.1.0"        (pehle 0.0.1)
# packages/utils/CHANGELOG.md:
#   ## 0.1.0
#   ### Minor Changes
#   - hello ab greeting ke saath
# changeset file hata di; @mono/api (private) ka version nahi badla.

$ pnpm turbo run build && pnpm changeset publish      # npm par publish (yahan nahi chalaya)
# pack me:  "@mono/types": "workspace:*"  ->  "0.0.1"`, note:`Changeset file se version aur CHANGELOG ban gaye. Publish yahan nahi chalaya, isliye npm token, provenance aur action ka config verify karo.`},
  mistakes:[
    `**Changeset file commit na karna ya galat bump chunna.** Version nahi badhta ya breaking change minor ban jaata; har PR me changeset aur sahi semver chuno.`,
    `**Build kiye bina publish karna.** dist khaali ya purana publish ho jaata; pehle turbo build phir publish.`],
  quiz:[
    {q:`Changesets ka kaam kya hai?`, a:`Har PR me **changeset file** (kaunsa package, patch/minor/major, summary). Release par **changeset version** version badhata aur CHANGELOG banata; **changeset publish** npm par bhejta. Haath se version ki galti khatam.`},
    {q:`Private app aur publish hone wale package me changesets kaise alag?`, a:`**Private** (private: true) app ka version aam taur par badhta nahi aur publish nahi hota. **Publish hone wale** package ka version badhta, CHANGELOG banta, workspace:* asli version ban kar npm par jaata.`}],
  recap:`Changesets: PR me .changeset/*.md (package + patch/minor/major). changeset version version aur CHANGELOG badhata (asli: utils 0.0.1 -> 0.1.0), changeset publish npm par. workspace:* publish par asli version. CI me version-PR (verify). fixed/linked/ignore/access config. Private app publish nahi hoti.`,
  can:[`Changesets se package ka version aur CHANGELOG ek flow me sambhal sakte ho.`, `Semver ke hisaab se sahi bump chun sakte ho.`]},

{ i:12, slug:'build-turborepo-nextjs-express-shared-ui-types', icon:'book', title:'Build: a Turborepo with a Next.js web app, an Express API and shared ui and types packages',
  hook:`Ab **society banate** hain: ek **Next.js web app**, ek **Express API**, aur **saajha UI + types.** **Naksha, neev (workspace), deewarein (packages), bijli-paani (turbo), aur jaanch (cache, filter, prune).** Aakhir me tumhare paas **ek kaam karta monorepo** hoga jo **tezi se build** hota.`,
  points:[
    `**Kya banana hai:** [[apps/web]] (Next.js 15, App Router), [[apps/api]] (Express 5, TypeScript), [[packages/types]] ([[User]] type), [[packages/ui]] ([[Greeting]] React component), [[packages/utils]] ([[hello]] helper). **Dono apps** [[@mono/types]] use karein; **web** [[@mono/ui]]; **api** [[@mono/utils]]. **Asli me banaya aur chalaya** (nattija neeche).`,
    `**Step 1 — Workspace:** root [[package.json]] ([[private]], [[packageManager: pnpm@10.28.0]], devDependencies [[turbo, typescript]]), [[pnpm-workspace.yaml]] ([[apps/*, packages/*]]), [[.gitignore]] ([[node_modules, dist, .next, .turbo, *.tsbuildinfo]]), [[git init]] (turbo ko git chahiye). Pichhle topics ka dhancha.`,
    `**Step 2 — types aur utils:** [[packages/types/src/index.ts]]: [[export type User = { id: number; name: string }]]. [[utils]] me [[hello(u: User)]]. Dono ke [[package.json]] me [[main/types]] ([[dist]]) aur [[build: tsc -p .]]; tsconfig me [[composite, rootDir: src, outDir: dist, declaration]]. **utils** ki dependency [[@mono/types: workspace:*]].`,
    `**Step 3 — ui (just-in-time):** [[packages/ui]] ka [[main/types]] seedha [[./src/index.tsx]]; [[react]] [[peerDependencies]]; [[@mono/types]] workspace dependency. **Next.js me [[transpilePackages: ['@mono/ui']]]** ([[next.config.mjs]]) taaki Next uska TS source compile kare. **Build step nahi** (asli me **ui ka build task hi nahi** chala, sirf type aur web ne compile kiya).`,
    `**Step 4 — web:** [[apps/web/app/page.tsx]]: [[import { Greeting } from '@mono/ui'; const u: User = { id:1, name:'Asha' }; return <Greeting user={u} />]]. [[apps/web/package.json]]: [[build: next build]], [[dev: next dev]], dependencies [[@mono/ui: workspace:*]], [[next, react, react-dom]]. **Asli me [[next build]] pass** (route [[/]] static).`,
    `**Step 5 — api:** [[apps/api/src/index.ts]]: [[express()]], [[app.get('/hello/:name', ...)]] jo [[hello(user)]] ka [[json]] de. **Asli galti:** [[import express from 'express']] par [[error TS1259 ... esModuleInterop]] (aur chalte waqt [[express_1.default is not a function]]); **hal:** tsconfig me [[esModuleInterop: true]]. **Asli natija:** [[GET /hello/Asha -> { message: 'Namaste, Asha' }]].`,
    `**Step 6 — turbo.json:** [[tasks.build: { dependsOn: ["^build"], outputs: ["dist/**", ".next/**", "!.next/cache/**"] }]], [[dev: { cache: false, persistent: true }]]. **Asli test:** pehli baar **4 tasks, 32.9s, 0 cached**; dobara **types/utils/api hit** (web ne baad me badli config se miss). **Seekh:** [[.next]] outputs me, par [[.next/cache]] nahi.`,
    `**Step 7 — jaanch:** (1) [[pnpm turbo run build]] (cache hit aaye). (2) **ui badlo** -> [[--filter='...[HEAD^1]']] me **types, ui, web** aaye (api nahi, kyunki wo ui par nirbhar nahi). (3) [[turbo prune @mono/web --docker]] me sirf **types, ui, web** aaye. **Ye teeno asli me chalaye.** **Agle kadam:** CI workflow, Docker, changesets (pichhle topics).`,
    `**Interview me bologe:** "Maine **pnpm + Turborepo** monorepo banaya: **Next.js web** aur **Express API**, **shared types aur ui**; **workspace:* se local packages**, **turbo se kram aur cache** (FULL TURBO), **--filter/--affected** se sirf badla, **turbo prune** se chhota Docker. **Ek asli galti**: tsbuildinfo ne cache bigaadi, gitignore se thik hui." **Galtiyan:** [[esModuleInterop]] bhoolna, [[transpilePackages]], outputs me [[.next]].`
  ],
  code:{demo:false, src:`# asli me banaya aur chalaya (pnpm 10.28, turbo 2.11, next 15, express 5)
mono/
  package.json  pnpm-workspace.yaml  turbo.json  .gitignore
  apps/
    web/   (Next.js: app/page.tsx, next.config.mjs -> transpilePackages: ['@mono/ui'])
    api/   (Express: src/index.ts)
  packages/
    types/ (User)   utils/ (hello)   ui/ (Greeting, just-in-time: main = ./src/index.tsx)

// apps/api/src/index.ts
import express from 'express';
import { hello } from '@mono/utils';
import type { User } from '@mono/types';
const app = express();
app.get('/hello/:name', (req, res) => {
  const user: User = { id: 1, name: req.params.name };
  res.json({ message: hello(user) });
});
app.listen(4000);
// tsconfig me esModuleInterop: true  (bina uske: TS1259 aur "express_1.default is not a function")

// apps/web/app/page.tsx
import { Greeting } from '@mono/ui';
import type { User } from '@mono/types';
export default function Page() { const u: User = { id: 1, name: 'Asha' }; return <Greeting user={u} />; }

# Natija
$ pnpm turbo run build     ->  Tasks: 4 successful, 0 cached (32.9s);  dobara: types/utils/api cache hit
$ GET /hello/Asha          ->  { message: 'Namaste, Asha' }
$ turbo run build --filter='...[HEAD^1]'   (ui badla)  ->  types, ui, web
$ turbo prune @mono/web --docker           ->  types, ui, web`, note:`Poora monorepo asli me bana: web, api, shared packages, cache, filter, prune. Do asli galtiyan: esModuleInterop aur gitignore na hone se cache miss.`},
  mistakes:[
    `**Next.js me shared ui package ke liye transpilePackages bhoolna.** TS source compile nahi hota aur build fail; next.config me transpilePackages do ya ui ko build karke do.`,
    `**turbo outputs me .next na dena ya .next/cache bhi shamil karna.** Cache hit par build wapas nahi aata ya cache bhari ho jaata; .next/** aur !.next/cache/** likho.`],
  quiz:[
    {q:`Is monorepo me dependency ka graph kya hai?`, a:`**web** -> ui, types. **api** -> utils, types. **utils** -> types. Sab [[workspace:*]]; turbo ka [[^build]] isi se kram tay karta (types pehle).`},
    {q:`ui package badla to kaun kaun dobara build hona chahiye?`, a:`**ui** aur uske **dependents** ([[web]]); **dependencies** ([[types]]) cache hit. [[...[HEAD^1]]] ne asli me types, ui, web chune; **api nahi** (wo ui par nirbhar nahi).`}],
  recap:`Turborepo monorepo: Next.js web (transpilePackages), Express api (esModuleInterop), shared types/utils (build karke), ui (just-in-time). workspace:* se local, turbo.json (^build, outputs dist/.next), git zaroori. Asli: 4 tasks 32.9s, phir cache hit; ...[HEAD^1] aur prune ne sahi packages chune. Aage: CI, Docker, changesets.`,
  can:[`Next.js + Express + shared packages ka Turborepo monorepo shuru se bana sakte ho.`, `Cache, filter aur prune ka asli asar is project par dikha sakte ho.`]},

{ i:13, slug:'interview-monorepo-vs-multiple-repos', icon:'help', title:'Interview: When would you choose a monorepo over multiple repositories?',
  hook:`Interviewer: **"Monorepo kab, polyrepo kab?"** Ye sawal **"hum kya karte hain" ka nahi, "tum kyun karoge" ka** hai. Sahi jawab **ek taraf ka nahi**: **sthiti** dekho (team, code share, release, access), dono ke **fayde-nuksan** batao, aur **ek asli anubhav** jodo.`,
  points:[
    `**Pehle ek line me:** "**Jahan kai projects mein bahut code share hota ho aur ek hi team/product ho (jaise web + API + shared types), wahan monorepo** — **atomic changes, easy sharing, ek tooling**. **Jahan alag teams, alag release cycle, alag access ya alag products ho, wahan polyrepo.** **Kaun sa** ye **sthiti** par, **ek hi sahi nahi.**"`,
    `**Monorepo chunne ke karan:** (1) **Code share bahut** (types, ui, config). (2) **Ek PR me kai jagah badlav** (API + frontend). (3) **Ek tooling/dependency version** (React ek). (4) **Naya developer aasan** (ek clone). (5) **Refactor safe** (sab jagah ek saath). (6) **Turborepo/Nx se tez** (cache, affected). **Asli test:** shared type badla to **ek commit me** api aur web dono.`,
    `**Polyrepo chunne ke karan:** (1) **Alag teams, alag zimmedari** (swatantrata). (2) **Alag release cycle aur alag tech** (ek Java, ek Node). (3) **Alag access/security** (kuch code sirf kuch logon ko). (4) **Chhote, seedhe repo** (CI saral, clone chhota). (5) **Open-source library** jo alag chale. (6) **Tooling ka bojh nahi.** **Sabse bada nuksan:** **shared code ka publish/version ka chakkar.**`,
    `**Monorepo ke nuksan (imaandari se):** **tooling zaroori** (turbo/nx, nahi to dheema), **bada repo** (clone, IDE), **access control mota**, **CI jatil**, **ek galat change sab ko tod sakta**, **zyada discipline** (seema, circular na ho). **Mitigation:** **cache + affected**, **CODEOWNERS**, **sparse checkout**, **clear package seema.** Isse **maturity** dikhti.`,
    `**Mila-jula raasta:** **kuch monorepos** (har domain/team ka ek) ya **polyrepo + shared package registry me**. **Kaun sa** ye **nazariya hai**, **dharm nahi.** **Chhote startups** ke liye aam taur par **ek monorepo** (kam overhead); **bade, alag-alag organisation** me **kuch ek, kuch alag.** Google/Meta jaise **bahut bade** monorepo apne custom tooling ke saath.`,
    `**Monorepo vs monolith (confusion saaf):** **monorepo = repo ka dhancha**, **monolith = deploy ka dhancha.** Monorepo me bhi **alag deploy hone wali apps/services** (microservices) ho sakti. Ye farak batane se **gehrai** dikhti.`,
    `**Tools ka sawal (follow-up):** "**Workspaces** (pnpm) packages jodte, **Turborepo/Nx** tasks aur cache sambhalte, **Changesets** versioning. **Turborepo** simple aur turant (**tasks + cache**), **Nx** zyada bhaari (**generators, plugins, graph UI**). **Bazel** bahut bade/multi-language ke liye." (Mere anubhav me **pnpm + Turborepo.**)`,
    `**Anubhav ki kahani (STAR):** "**Situation:** web aur API ke alag repo, **types copy-paste** aur **drift** hota. **Action:** **ek Turborepo**, **@mono/types** shared. **Result:** **ek PR me dono**, **cache se CI chhoti**; **tsbuildinfo ki cache galti** gitignore se theek. **Seekha:** **tool + discipline dono.**"`,
    `**Galtiyan (jo mat bolna):** "Monorepo hamesha behtar" ya "polyrepo purana hai." **Sirf fayde** ginna. **Monolith se mila dena.** **Tooling ka zikr na karna** (bina cache ke dukh). **"Google karta hai to humein bhi"** (paimana alag). **Anubhav na batana.**`
  ],
  code:{demo:false, src:`// Zubani dhaancha (30-40 second): "sthiti, karan, nuksan, mitigation, anubhav"

// 1) Ek line: "Zyada code share + ek team/product -> monorepo.
//               Alag teams/release/access/tech -> polyrepo. Sthiti par nirbhar."
// 2) Monorepo ke karan: atomic change, easy sharing, ek tooling, safe refactor.
// 3) Nuksan: tooling zaroori, bada repo, mota access, CI jatil.  Hal: turbo cache + affected, CODEOWNERS.
// 4) Polyrepo ke karan: swatantrata, alag cycle/tech/access, chhota repo.  Nuksan: shared code ka version chakkar.
// 5) monorepo != monolith (repo ka dhancha vs deploy ka dhancha).
// 6) Anubhav: "types copy-paste drift -> Turborepo + @mono/types, ek PR me dono, cache se CI chhoti."

// Yaad rakhne ka sutra:  "Jo saath badalta hai, wo saath rakho."`, note:`Jawab ka dhaancha: sthiti, karan, nuksan aur hal, monolith se farak, ek asli anubhav. Aakhir me ek sutra.`},
  mistakes:[
    `**"Monorepo hamesha behtar" jaisa ek-tarfa jawab.** Interviewer trade-off aur sthiti sunna chahta hai; dono ke fayde-nuksan aur kab kaun batao.`,
    `**Monorepo aur monolith ko ek samajhna.** Ek repo ka dhancha hai, doosra deploy ka; monorepo me alag deploy hone wali apps ho sakti.`],
  quiz:[
    {q:`Monorepo kab chunoge aur kab polyrepo?`, a:`**Monorepo:** zyada code share, ek team/product, atomic changes, ek tooling. **Polyrepo:** alag teams, alag release cycle/tech/access, open-source library. Sthiti par nirbhar; mila-jula bhi.`},
    {q:`Monorepo ke nuksan aur unka hal?`, a:`Tooling ki zaroorat, bada repo, mota access, CI jatil. **Hal:** Turborepo cache + affected, CODEOWNERS, sparse checkout, saaf package seema.`}],
  recap:`Monorepo: zyada code share, ek team/product, atomic change, ek tooling. Polyrepo: alag team/release/access/tech. Nuksan ka imaandar zikr aur hal (cache, affected, CODEOWNERS). Monorepo != monolith. Tools: pnpm workspaces, Turborepo/Nx, Changesets. STAR anubhav. Sutra: jo saath badalta hai wo saath rakho.`,
  can:[`Interview me monorepo vs polyrepo ka trade-off saaf dhaanche me bata sakte ho.`, `Monorepo ke nuksan aur unke hal ek anubhav ke saath rakh sakte ho.`]},
];

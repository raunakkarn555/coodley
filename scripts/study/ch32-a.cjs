// Stage 2.4 · Chapter c2-4-2 (CI/CD & Cloud Deployment) · topics 0-3
module.exports = [
{ i:0, slug:'github-actions-workflows-jobs-steps-triggers', icon:'repeat', title:'GitHub Actions — workflows, jobs, steps, triggers (push, PR, schedule)',
  hook:`Dukaan band karne se pehle **ek hi list** rakhi hai: **tala lagana, gas band, hisaab milana.** Har roz **koi bhi** karta, **bhoolta nahi** kyunki list **khud chalti.** **GitHub Actions** wahi **apne-aap-chalne-wali list** hai: tumne **code push** kiya, GitHub ek **nayi machine** par **tests, build, deploy** sab chalaa deta. **Tum soyo, kaam chalta rahe.**`,
  points:[
    `**Actions kya hai:** GitHub ka **built-in automation.** Jab **koi ghatna (event)** ho (push, PR, samay), **GitHub ek virtual machine (runner)** chalaakar **tumhare likhe kadam** chalata. **CI/CD ka sabse aasaan raasta** jab code GitHub par ho. Alag server nahi chahiye.`,
    `**Workflow:** ek **YAML file**, jagah [[.github/workflows/ci.yml]]. File ka **naam** tumhara, **folder pakka.** Ek repo me **kai workflows** (ci, deploy, nightly). Har workflow me **name**, **on** (kab), **jobs** (kya).`,
    `**Triggers ([[on]]):** [[push]] (branch/tag par), [[pull_request]] (PR khulne/badalne par), [[schedule]] (cron, **UTC** me! [[0 2 * * 1]] = har Somvar 02:00 UTC), [[workflow_dispatch]] (**haath se button**), [[workflow_run]] (**doosre workflow ke baad**), [[release]]. **Filter:** [[branches: [main]]], [[paths: ['src/**']]] (sirf in files badli to).`,
    `**Jobs:** workflow me **kaam ke samuh.** **Default me sab jobs saath-saath (parallel)**, har ek **alag naye runner** par (**kuch share nahi**). **Kram chahiye** to [[needs: test]] (pehle test, phir deploy). Har job [[runs-on: ubuntu-latest]] (kaun si machine).`,
    `**Steps:** job ke andar **upar se neeche** kadam. **Do tarah:** [[uses: actions/checkout@v4]] (**bana-banaya action** chalao) aur [[run: npm ci]] (**shell command**). **Ek job ke steps ek hi machine** par, to **files share** (checkout ki hui code agle steps ko dikhti).`,
    `**Actions marketplace:** log **bane-banaye actions** likhte: [[actions/checkout]] (code lao), [[actions/setup-node]] (Node lagao, [[cache: npm]] se **dependencies cache**), [[docker/build-push-action]]. **Version pin** karo ([[@v4]]); **zyada suraksha** ke liye **commit SHA** se (**verify karo**). **Anjaan actions par bharosa mat karo** (tumhare secrets dekh sakte).`,
    `**Matrix, secrets, permissions:** [[strategy.matrix]] se **ek job kai versions par** (Node 20 aur 22). **Secrets:** @@\${{ secrets.DEPLOY_TOKEN }}@@ (repo settings me rakho, logs me chhup jaate). **GITHUB_TOKEN** khud milta. **[[permissions: contents: read]]** se **kam adhikaar** (default zyada ho sakta). **concurrency** se **purani run** naye push par **band.**`,
    `**Dhyan ke jaal:** (1) **Fork wale PR par secrets nahi** milte (suraksha). (2) **Schedule UTC** me (IST se 5:30 peeche). (3) **Har job naya runner**: build ka natija agle job ko chahiye to **artifact** ([[upload-artifact]]). (4) **YAML indentation** nazuk (galat to workflow chalta hi nahi; **validator** se jaancho). (5) **Free minutes ki seema** private repos par (**verify karo**).`,
    `**Galtiyan:** (1) **Secret ko run me echo** karna. (2) **Action ko bina version** ([[@main]]). (3) **Permissions chhodna** (zyada adhikaar). (4) **Cache na lagana** (har baar npm install). (5) **needs bhoolna** (deploy test se pehle chal gaya). (6) **pull_request_target** bina samjhe (fork ka code secrets ke saath). (7) **Workflow ko bina jaanch** push karna.`
  ],
  code:{demo:false, src:`# .github/workflows/ci.yml   (action-validator se jaanchi gayi)
name: CI

on:
  push:
    branches: [main]
  pull_request:
  schedule:
    - cron: '0 2 * * 1'          # har Somvar 02:00 UTC
  workflow_dispatch:             # haath se chalane ka button

concurrency:
  group: ci-\${{ github.ref }}
  cancel-in-progress: true       # naya push aaye to purani run band

permissions:
  contents: read                 # kam se kam adhikaar

jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node: [20, 22]           # do versions par
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: \${{ matrix.node }}
          cache: npm             # npm cache bachao
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --coverage
      - run: npm run build`, note:`Triggers, matrix, cache, concurrency aur kam permissions. Action versions (v4) aur free-minutes aaj ke hisaab se verify karo.`},
  mistakes:[
    `**Action ko bina version ya @main se lagana.** Kal wo badal kar kuch bhi kar sakta; version ya commit SHA pin karo.`,
    `**Job ko needs ke bina chalana.** Deploy test ke saath saath chal jaata; kram chahiye to needs lagao.`],
  quiz:[
    {q:`Workflow, job aur step me kya fark hai?`, a:`**Workflow:** poori YAML file. **Job:** ek **alag naye runner** par chalne wala kaam ka samuh (default me parallel). **Step:** job ke andar ek kadam ([[uses]] ya [[run]]).`},
    {q:`Alag-alag jobs ke beech files share kyun nahi hoti aur kya karein?`, a:`Har job **naya runner** hai, to filesystem alag. Natija share karna ho to **artifact** ([[upload-artifact]]/[[download-artifact]]) use karo, ya ek hi job me steps rakho.`}],
  recap:`GitHub Actions events par apne aap workflows chalata. Workflow = .github/workflows/*.yml, jobs (parallel, alag runner, needs se kram), steps (uses/run). Triggers: push, pull_request, schedule (UTC), workflow_dispatch. Matrix, secrets, kam permissions, cache, concurrency. Actions ko version/SHA se pin karo, secrets echo mat karo.`,
  can:[`Ek workflow YAML likh sakte ho jo push/PR par test chalaye.`, `Workflow, job aur step ka farak aur runner ka alag hona samjha sakte ho.`]},

{ i:1, slug:'ci-pipeline-lint-test-build-image', icon:'check', title:'CI pipeline — lint, test, build, publish image on PR',
  hook:`School me **paper jaanchne se pehle** teacher **roll number, naam, pen ka rang** dekhta: **galat to wahin wapas.** CI bhi **pehla chhalna** hai: har PR par **lint (safai), test (jaanch), build (banana), image (dibba)** apne aap, **kuch toota to PR par laal (X)**, aur **main me wahi code ghusta jo hara.** **"Mere machine par chala"** ki jagah **"sabke liye chala."**`,
  points:[
    `**CI kya hai:** **Continuous Integration**: **har badlav** (push/PR) par **automatic jaanch** shared machine par. **Lakshya:** **bug jaldi pakdo**, **main branch hamesha hari**, **merge ka darr kam.** **CI ka natija** PR par hara tick ya laal X dikhta.`,
    `**Pipeline ke kadam (kram):** (1) **checkout + install** ([[npm ci]], **lockfile se pakka**). (2) **Lint** ([[eslint]], **galat style/bug**). (3) **Type check** (TypeScript, [[tsc --noEmit]]). (4) **Test** (unit/integration, pichhle chapter). (5) **Build** (compile/bundle toota to nahi). (6) **Image build** (Docker, **PR par push nahi**, bas jaanch). Sasti jaanch **pehle** (fail fast).`,
    `**Fail fast aur kharcha:** **lint/type** seconds me; **integration tests** minutes. **Sasta pehle**, mehnga baad me; pehle wala toota to **baaki rokdo** (**time aur paisa bacha**). Jobs **alag** karke **parallel** bhi chalao (lint || test) agar machines hain.`,
    `**Services (test DB):** integration test ko **Postgres/Redis** chahiye to job me [[services: postgres: image: postgres:16 ...]] (container **side me** chalta). Pichhle chapter ka **test database** wahi, bas CI me. **[[DATABASE_URL]]** env me do. (Image tag aur healthcheck **verify karo**.)`,
    `**Speed:** (1) **Dependencies cache** ([[setup-node]] ka [[cache: npm]]). (2) **Docker layer cache** ([[cache-from: type=gha]]). (3) **Sirf badle hue** par ([[paths]] filter, monorepo me). (4) **Matrix** zyada mat banao (har version = ek aur run). **CI 10 minute se upar** to **log chhod dete**, isliye **tez rakho.**`,
    `**Image PR par:** PR par **sirf build** (jaanch ki Dockerfile theek), **push nahi.** **Main/tag par push** (registry me). [[docker/build-push-action]] me [[push: \${{ github.event_name != 'pull_request' }}]]. Image **tag me commit SHA ya version** (**latest nahi**).`,
    `**Branch protection (CI ko lagu karna):** GitHub me **Settings -> Branches** me **"CI pass hona zaroori"** aur **review chahiye** rakho. Warna CI **sirf salah** hai, koi bhi **laal ke baad bhi merge** kar de. **Main me seedha push band.**`,
    `**Flaky aur dheema CI:** **flaky test** (kabhi pass kabhi fail) CI ka **bharosa** tod deta; **theek karo ya alag karo.** **Test report/coverage** artifact me upload karo. **Failed log** padhna seekho: pehla **laal step** dekho, upar ke **warning** nahi. **Local par wahi command** chalao ([[npm run lint && npm test]]).`,
    `**Galtiyan:** (1) **CI hai par branch protection nahi.** (2) **npm install** ([[npm ci]] ki jagah, lockfile nahi maanta). (3) **Sab kuch ek lamba step.** (4) **PR par image push** (kachra registry me). (5) **Secrets PR (fork) par maanna.** (6) **Cache na lagana** (10 minute). (7) **Fail hone par bhi aage badhna** ([[continue-on-error]] bina soche).`
  ],
  code:{demo:false, src:`# .github/workflows/ci-image.yml  (jaisa ki upar ka workflow; ye image wala hissa)
name: CI + image

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read
  packages: write

jobs:
  check:                            # sasti jaanch pehle
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test

  image:
    needs: check                    # check hara ho tabhi
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        if: github.event_name != 'pull_request'
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v6
        with:
          context: .
          push: \${{ github.event_name != 'pull_request' }}   # PR par sirf build
          tags: ghcr.io/\${{ github.repository }}:\${{ github.sha }}
          cache-from: type=gha
          cache-to: type=gha,mode=max`, note:`Pehle sasti jaanch (lint, test), phir image. PR par image sirf build, main par push. Tag me commit SHA. Action versions verify karo.`},
  mistakes:[
    `**CI chalana par branch protection na lagana.** Laal hone par bhi koi merge kar sakta; "CI pass zaroori" rule lagao.`,
    `**npm install CI me chalana.** Lockfile ki pakki versions nahi manta; CI me npm ci use karo.`],
  quiz:[
    {q:`CI pipeline me kadam kis kram me rakhte hain aur kyun?`, a:`**Sasta pehle**: install -> lint/type -> test -> build -> image. Pehle wala toota to **baaki rokdo** (fail fast), time aur paisa bachta.`},
    {q:`PR par Docker image push kyun nahi karte?`, a:`PR ka code **abhi review me** hai; push se registry me **kachra jama** hota. PR par **sirf build** (jaanch), **main/tag par push.**`}],
  recap:`CI har push/PR par automatic jaanch: npm ci, lint, type check, test, build, image. Sasta pehle (fail fast), services se test DB, cache se tez. PR par image sirf build, main par push (tag me SHA). Branch protection se CI lagu. Flaky tests theek karo, CI tez rakho.`,
  can:[`Lint, test, build aur image wala CI workflow likh sakte ho.`, `Fail-fast, caching aur branch protection ka mahatva samjha sakte ho.`]},

{ i:2, slug:'cd-pipeline-deploy-on-merge', icon:'ffwd', title:'CD pipeline — deploy on merge to main',
  hook:`Dukaan me **naya maal** aaya: pehle **jaanch (CI)**, phir **shelf par lagana (deploy)**, aur **bik na paaye to wapas bhandar me (rollback).** **CD** me **main me merge hote hi** naya code **apne aap server par** pahunch jaata, **bina kisi ke haath lagaye.** Par **galat deploy** ka darr bhi sahi, isliye **approval, health check aur rollback** saath.`,
  points:[
    `**CD kya hai:** **Continuous Delivery/Deployment.** **Delivery:** code **tayyar** (artifact/image), deploy **ek click (approval)** se. **Deployment:** **bina haath lagaye** apne aap production tak. Dono me **CI pass hone ke baad** hi. **Fayda:** **chhote aur baar-baar** deploy (chhota badlav = chhota khatra).`,
    `**Trigger kaise:** **main me merge** par ([[on: push: branches: [main]]]) ya **CI ke baad** ([[workflow_run]]), ya **tag** ([[v1.2.0]]) par. **Kaun sa ghatna** tay karo: aam: **main merge -> staging**, **tag/approval -> production.**`,
    `**Do hissa: build karo ek baar, deploy kai baar:** **ek hi image/artifact** staging aur production dono me. **Dobara build mat karo** (alag nikla to **jo test hua wo nahi chala**). **Config (env) alag**, image wahi. (Ye **12-factor** ka niyam.)`,
    `**Environments aur approval:** GitHub **[[environment: production]]**: **required reviewers** (kisi ki manzoori), **alag secrets**, **kaun si branch deploy kar sake.** **Production ko manzoori ke baad** hi. **Staging apne aap.**`,
    `**Deploy ke tareeke:** **Platform push** (Railway/Render: git se apne aap, **agle topic**). **SSH + docker pull + compose up** (apna server). **Cloud CLI** (AWS ECS/Lambda update). **Kubernetes** (baad me). **Simple se shuru**: chhote app me **platform ya SSH** kaafi.`,
    `**Rollout ke prakaar:** **Rolling** (**ek-ek karke** purane instances badlo, **bina band**), **Blue-green** (**do poore set**, trafic **ek jhatke me switch**, **wapas aasaan**), **Canary** (**thode % user** ko naya, theek to badhao). **Jab downtime nahi chahiye** to inme se.`,
    `**Health check aur rollback:** deploy ke baad **/health** par **jaancho** (jawab 200?). **Fail** to **apne aap purana version** wapas (**rollback**). Isliye **purani image/tag saaf-sambhaal** kar rakho (**latest** nahi, **versioned tag**). **Rollback ka abhyas** karo, kaam ke din hi na seekho.`,
    `**Database migrations ka jaal:** **code aur schema ek saath** badalte. **Purana code + naya schema** (ya ulta) **toot** sakta. **Backward-compatible migration** (pehle **column jodo**, code badlo, **baad me purana hatao**). **Migration deploy ke pehle ya andar** chalao, **fail par rok** do. (Unit 3 me detail.)`,
    `**Galtiyan:** (1) **Staging par bina test** seedha production. (2) **Har baar dobara build** (jo test hua wo nahi chala). (3) **Health check nahi.** (4) **Rollback ki tayyari nahi.** (5) **Secrets workflow me likhna.** (6) **Migration aur code ek saath tode.** (7) **Shukrawar shaam** deploy (**koi dekhne wala nahi**). (8) **Approval bina production.**`
  ],
  code:{demo:false, src:`# .github/workflows/deploy.yml   (action-validator se jaanchi gayi)
name: Deploy

on:
  workflow_run:
    workflows: [CI]
    branches: [main]
    types: [completed]

jobs:
  deploy:
    if: \${{ github.event.workflow_run.conclusion == 'success' }}   # CI hara ho tabhi
    runs-on: ubuntu-latest
    environment: production      # approval + alag secrets
    steps:
      - uses: actions/checkout@v4
      - name: Deploy
        env:
          DEPLOY_TOKEN: \${{ secrets.DEPLOY_TOKEN }}
        run: ./scripts/deploy.sh

# scripts/deploy.sh ka vichaar (apna server; asli me SSH keys aur host apna):
#   1) naya image pull:   docker pull ghcr.io/asha/api:\$IMAGE_TAG
#   2) naya chalao:       docker compose up -d
#   3) health check:      curl -fsS https://api.example.com/health || ROLLBACK
#   4) fail ho to:        purana tag wapas (rollback)`, note:`CI hara hone par hi deploy, environment se approval aur alag secrets. Health check fail par rollback ka vichaar. Asli deploy.sh platform ke hisaab se alag.`},
  mistakes:[
    `**Test kiye image ki jagah dobara build karna.** Jo test hua wo nahi chala; ek baar build karke wahi image staging aur production me chalao.`,
    `**Rollback ki tayyari na rakhna.** Deploy bigde to ghabrahat; purani versioned image rakho aur health check fail par wapas jaana tay karo.`],
  quiz:[
    {q:`Continuous Delivery aur Continuous Deployment me kya fark hai?`, a:`**Delivery:** code tayyar rehta, production deploy **ek manzoori (click)** se. **Deployment:** **bina haath lagaye** apne aap production tak. Dono me CI pehle pass.`},
    {q:`Blue-green aur canary rollout me kya fark hai?`, a:`**Blue-green:** do poore set, trafic **ek jhatke me** naye par, wapas aasaan. **Canary:** **thode % users** ko naya, theek lage to dheere badhao.`}],
  recap:`CD CI ke baad naya code apne aap deploy karta (delivery me manzoori, deployment me bina). Ek baar build, kai jagah deploy, config alag. GitHub environments se approval aur secrets. Rolling/blue-green/canary rollout. Health check fail par rollback, versioned images. Migrations backward-compatible rakho.`,
  can:[`Main me merge par CI ke baad chalne wala deploy workflow bana sakte ho.`, `Rollout ke tareeke aur rollback/health check ka mahatva samjha sakte ho.`]},

{ i:3, slug:'environment-management-dev-staging-production-secrets', icon:'sliders', title:'Environment management — dev, staging, production, secrets management',
  hook:`Cricketer **nets (practice)**, phir **practice match**, phir **asli match** khelta. **Nets me galti chalti**, asli match me nahi. Software me bhi **dev (nets)**, **staging (practice match, production jaisa)**, **production (asli match, asli users)**. **Har jagah alag database aur alag chaabiyan**; ek me galti **doosre ko na bigaade.**`,
  points:[
    `**Teen aam environments:** **Development (dev):** tumhara laptop/local; **galti chalti**, nakli data. **Staging:** **production jaisa** (same image, similar server), **asli deploy se pehle jaanch**, nakli ya **anonymized** data. **Production:** **asli users, asli data, asli paisa**; **sabse surakshit.** Kuch jagah **test/QA** bhi.`,
    `**Ek hi code, alag config:** **image/code wahi**, **sirf configuration alag** (database URL, API keys, log level). Config **env variables** me ([[process.env]]), **code me nahi.** Isse **staging me jo test hua wohi production me chala.** ([[NODE_ENV]] ke bharose **behavior** mat badlo; saaf config rakho.)`,
    `**Alag resources:** **har environment ka apna database, Redis, bucket, mail-account.** **Staging production DB se judi to** test se **asli data ud** sakta. **Naming** saaf ([[myapp-staging-db]]). **Cost** ka dhyan: staging **chhota** rakho par **kaam ka**.`,
    `**Secrets kya hain:** **chaabiyan jo leak na honi chahiye**: DB password, API keys, JWT secret, payment key, cloud credentials. **Config ka wo hissa** jo **public hua to nuksan.** **Git me kabhi nahi**, **logs me kabhi nahi**, **chat/email me nahi.**`,
    `**Secrets kahan rakhein:** (1) **Platform ke secrets** (Railway/Render/Vercel dashboard, **GitHub Environments/Secrets**): **chhote app ke liye kaafi.** (2) **Cloud secret manager** (AWS Secrets Manager/Parameter Store, GCP Secret Manager): **access control, audit, rotation.** (3) **HashiCorp Vault** (bade). (4) **Local:** [[.env]] (**.gitignore me**, **.env.example** commit me bina values).`,
    `**Rotation aur least privilege:** secret **badalte rehna** (kuch mahine), **leak ka shak** to **turant badlo**. **Har secret ko sirf wahi dekhe jise zaroorat** (staging key production ko nahi). **Alag keys har environment ki.** **Cloud me IAM roles** (**chaabi code me nahi**, machine ko **role**) sabse behtar.`,
    `**Leak hone par:** secret **git me chala gaya** to **git history se mitaana kaafi nahi** (copy ho chuki). **Turant secret badlo (rotate/revoke)**, phir **history saaf** (BFG/filter-repo), aur dekho **kisi ne use** to nahi kiya. **GitHub secret scanning/push protection** (**verify karo**) chalu karo.`,
    `**Config jaanch (fail fast):** app **shuru hote hi** env variables **validate** kare (**zod**): kuch **galat/gayab** to **chalu hi na ho**, **confusing error baad me** nahi. **Neeche ka demo asli me chalaya.** **Default** sirf **safe** cheezon ke liye (port, log level), **secrets ka default kabhi nahi.**`,
    `**Galtiyan:** (1) **Staging ko production DB se jodna.** (2) **Secrets git me.** (3) **Ek hi key sab environments ki.** (4) **.env.example bina** (naya dev atka). (5) **Config validate nahi** (galat config par chalu). (6) **Secrets logs/error me chhapna.** (7) **Rotation kabhi nahi.** (8) **Staging production se bahut alag** (jaanch bekaar).`
  ],
  code:{demo:false, src:`// config.js : env ko jaanch kar frozen config banao (fail fast)
const { z } = require('zod');

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL chahiye'),
  JWT_SECRET: z.string().min(32, 'JWT_SECRET kam se kam 32 akshar'),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  for (const i of parsed.error.issues) console.error('config galat:', i.path.join('.'), '-', i.message);
  process.exit(1);                      // galat config par app chalu hi nahi
}
module.exports = Object.freeze(parsed.data);

// Chalana (asli me jaanchi gayi):
//   node --env-file=.env.development main.js
//     -> env: development port: 4000 level: info
//   .env me JWT_SECRET=short ho to:
//     -> config galat: JWT_SECRET - JWT_SECRET kam se kam 32 akshar   (exit 1)
//   Shell ka PORT=9999 file ke PORT par bhaari padta
//   Production me file nahi, platform ke secrets se env aate

// .env.example (commit karo, values nahi):
//   DATABASE_URL=
//   JWT_SECRET=`, note:`Config zod se jaancha, galat ho to app chalu hi nahi hoti. node --env-file local ke liye; production me platform secrets. .env.example commit hota, .env nahi.`},
  mistakes:[
    `**Staging ko production database se jodna.** Test se asli data ud sakta; har environment ka alag DB aur alag keys rakho.`,
    `**Secret git me chale jaana aur sirf history mitana.** Copy ho chuki hoti; turant secret badlo (rotate), phir history saaf karo.`],
  quiz:[
    {q:`Dev, staging aur production me kya fark hai?`, a:`**Dev:** apna laptop, galti chalti. **Staging:** production jaisa, deploy se pehle jaanch. **Production:** asli users aur data. **Code wahi, config alag**, har ek ka apna DB aur keys.`},
    {q:`Config validation ko fail-fast kyun rakhte hain?`, a:`Galat/gayab env par app **chalu hi na ho**, to galti **turant aur saaf** dikhe, baad me ulte-seedhe error aur galat behavior se bachaav.`}],
  recap:`Dev (laptop), staging (production jaisa), production (asli). Ek hi code/image, config env variables me. Har environment ka alag DB aur keys. Secrets git/logs me nahi; platform secrets, cloud secret manager, IAM roles; .env.example commit. Rotation aur least privilege; leak par turant badlo. Config zod se jaanch (fail fast).`,
  can:[`Teen environments ka config alag rakh kar app ek image se chala sakte ho.`, `Secrets kahan rakhein aur leak par kya karein, bata sakte ho.`]},
];

// Stage 1.6 · Chapter c1-6-3 (Frontend Testing) · topics 10-13
module.exports = [
{ i:10, slug:'snapshot-testing', icon:'frame', title:'Snapshot testing — when it helps and when it hurts',
  hook:`Ghar ki **purani photo** rakhi hai; aaj ki photo se milate ho — **kuch badla?** Snapshot test yahi hai: component ka **output (HTML/text) ek file me save**, agli baar **naye output se tulna**; farak ho to test fail. **Chhoti photo** (ek button) me ye **kaam ka**. **Poore ghar ki 10,000 line ki photo** me **koi dekhta hi nahi** — sab "update" daba dete. Isliye: **chhota rakho, soch kar rakho.**`,
  points:[
    `**Snapshot kya:** [[expect(value).toMatchSnapshot()]] pehli baar **snapshot file** ([[__snapshots__/]]) banata; baad me **tulna.** **Inline:** [[toMatchInlineSnapshot()]] — expected **test ke andar hi** likha (review aasaan). Vitest aur Jest dono me.`,
    `**Kab madadgaar:** (1) **Chhota, stable output** — ek error message ka text, ek function ka **structured output**, config object, generated CSS/markup chhota. (2) **Serialization** (JSON/AST/emails ka HTML template). (3) **Characterization** — purane code ka behavior pakadna refactor se pehle. (4) **Ek chhota component ka DOM** ( 10-20 line ).`,
    `**Kab nuksaan:** (1) **Bade DOM snapshot** — 500 line; **reviewer padhta nahi**, "update" press. (2) **Har chhote badlav par fail** (class naam, wrapper div) — **shor** (noise). (3) **Behavior nahi, structure** jaanchta — **bug nahi pakadta** jab tak dikhne wala badla na ho. (4) **Galat snapshot approve** karna aam.`,
    `**"Update" ki aadat ka khatra:** snapshot fail → [[-u]] / [[--update]] se **bina padhe** update → **bug snapshot me hi aa jaata.** Niyam: **diff padho**, samjho kyun badla, tab update. **PR me snapshot diff review** ka hissa.`,
    `**Behavior test behtar:** "button dabane par count 1" **snapshot se zyada bharosa** deta. Snapshot **"kuch badla" batata**, "**sahi hai ya galat**" nahi. **Pehle behavior test, snapshot sirf kuch jagah.**`,
    `**Inline snapshot ke fayde:** expected **seedha test me** dikhta, alag file nahi — **chhote output** ke liye behtar. **Vitest/Jest** khud likh deta pehli baar ([[toMatchInlineSnapshot()]] khaali chhodo). Prettier format ki zaroorat — version ke hisaab se **verify karo.**`,
    `**Unstable cheezein hatao:** **date, random id, timestamp** snapshot me **hamesha badlega.** **Property matchers** ([[expect.any(String)]]), ya **fake timers/system time**, ya **mock id.** Warna **flaky** snapshot.`,
    `**Visual snapshot (screenshot) alag cheez:** **pixels ki tasveer** (Playwright/Chromatic) — **dikhawat** ke liye, DOM text ke liye nahi. Dono alag; Storybook wale topic me aaya.`,
    `**Rules of thumb:** (1) **Snapshot chhota (< 30 line).** (2) **Ek cheez ka** snapshot, poori page ka nahi. (3) **Inline** tarjeeh. (4) **Behavior pehle.** (5) **Update se pehle diff padho.** (6) **Unstable data hatao.** (7) **Purane/obsolete snapshots** saaf karo.`,
    `**Galtiyan:** (1) **Poore page ka snapshot.** (2) **Bina padhe [[-u]].** (3) **Behavior test ki jagah snapshot.** (4) **Date/random id** snapshot me. (5) **Third-party library ka DOM** snapshot (unki update se fail). (6) **Obsolete snapshots** chhodna. (7) **Snapshot ko review me skip.**`
  ],
  code:{demo:false, src:`// 1) Chhota, stable output — inline snapshot (expected test ke andar)
test("buildOrderSummary output", () => {
  const summary = buildOrderSummary([{ name: "Chai", qty: 2, price: 20 }]);
  expect(summary).toMatchInlineSnapshot(\`
    {
      "items": 1,
      "total": 40,
    }
  \`);
});

// 2) Chhota component ka DOM (10-20 line) — theek hai
import { render } from "@testing-library/react";
test("Badge renders markup", () => {
  const { container } = render(<Badge tone="success">Paid</Badge>);
  expect(container.firstChild).toMatchSnapshot();
});

// 3) Unstable data: property matchers (id/date har baar alag)
test("created order shape", () => {
  const order = createOrder("Chai");
  expect(order).toMatchSnapshot({
    id: expect.any(String),
    createdAt: expect.any(String),
  });
});

// KHARAB: poore page ka snapshot (500 line) — koi padhta nahi, "update" daba dete
// expect(container).toMatchSnapshot();

// Fail aaye to: pehle diff padho -> samjho kyun -> tab update
//   vitest -u            # (bina soche nahi!)
// Behavior test ko tarjeeh:
//   await user.click(...); expect(screen.getByText("Count: 1")).toBeInTheDocument();`, note:`Snapshot chhota aur stable rakho, inline tarjeeh. Fail par diff padh kar hi update karo. Behavior tests snapshot se zyada bharosa dete. Unstable data (date, id) ke liye property matchers ya fake time.`},
  mistakes:[
    `**Poore page ka bada snapshot** lena aur **bina diff padhe [[-u]]** chalana. Chhota (< 30 line) snapshot; diff padho, samjho, tab update.`,
    `**Behavior test ki jagah snapshot** aur **date/random id** snapshot me rakhna. Pehle behavior test; unstable data ke liye property matchers ya fake time.`],
  quiz:[
    {q:`Snapshot testing kab madadgaar aur kab nuksaandeh?`, a:`**Madad:** chhota, stable output (error message, JSON, chhota component, serialization), refactor se pehle characterization. **Nuksaan:** bade DOM snapshot (koi padhta nahi, noise), bina padhe update, behavior nahi jaanchta.`},
    {q:`Snapshot fail ho to kya karein?`, a:`Diff **padho**, samjho kyun badla (intended ya bug). Intended ho tabhi update ([[-u]]); warna bug fix. Bina padhe update se bug snapshot me hi baith jaata.`}],
  recap:`Snapshot = saved output se tulna. Inline tarjeeh. Madad: chhota stable output, serialization, characterization. Nuksaan: bade DOM, noise, bina padhe -u, behavior nahi jaanchta. Unstable data: property matchers/fake time. Behavior pehle. Visual snapshot alag. Obsolete saaf.`,
  can:[`Snapshot ko sahi jagah (chhota, stable) use kar sakte ho.`, `Snapshot fail hone par diff padhkar sahi faisla le sakte ho.`]},

{ i:11, slug:'test-coverage-meaning', icon:'target', title:'Coverage — what it tells you and what it does not',
  hook:`Padhai me **"syllabus ka 100% padh liya"** ka matlab **"100% aata hai"** nahi. Coverage bhi yahi: **kitni code lines test ke dauran chali** — par ye **nahi batata ki test ne sahi jaancha ya nahi.** Bina assert ke test bhi coverage badhata hai! Isliye: **coverage ek torch hai — jahan test nahi wahan dikhata — par "sab theek hai" ka saboot nahi.**`,
  points:[
    `**Coverage kya naapta:** test chalne par **kaun si code chali.** **Lines**, **statements**, **branches** (if/else ke dono raaste), **functions.** **Branch coverage** sabse kaam ki (har if ka dono taraf).`,
    `**Kaise nikaalein (Vitest):** [[npm i -D @vitest/coverage-v8]]; [[vitest run --coverage]]; config: [[test: { coverage: { provider: "v8", reporter: ["text", "html"], exclude: [...] } }]]. **HTML report** me line-by-line dikhta (laal = chali nahi). **Package/option naam version ke hisaab se verify karo.**`,
    `**Kya batata hai:** **jo code kabhi chali hi nahi** (untested) — **risk ka nakshaa.** Nayi file/feature par **0%** to saaf ishaara. **Missing branches** (error path chhoot gaya). **Ye iska asli fayda.**`,
    `**Kya NAHI batata:** (1) **Test ne sahi jaancha ya nahi** — bina [[expect]] ke test bhi coverage deta. (2) **Edge cases** (ek line ek input se chali, par bahut inputs se tootti). (3) **Behavior sahi hai ya nahi.** (4) **Integration/UX** ki sahi-ness. **100% coverage + bug = sambhav.**`,
    `**Goodhart ka niyam:** "Jab koi measure **target** ban jaata hai, wo achha measure nahi rehta." **"100% hona chahiye"** niyam → log **bekaar tests** likhte (sirf lines chalane ke liye), **getters/trivial code** ke tests. **Test ki quality girti.**`,
    `**Meaningful coverage:** **Critical logic** (payment, auth, calculations, validation) par **zyada** (80-90%+); **UI/glue code** par **kam** theek. **Ek number sab par nahi** — **jahan bug mehnga, wahan zyada.** "**Kitna**" se zyada "**kahan**" dekho.`,
    `**Threshold kab:** CI me **minimum** ([[thresholds: { lines: 70 }]]) — **neeche girne se rokna** (ratchet). **Naya code** par coverage ([[diff coverage]] tools) zyada kaam ka. **Sarvajanik 100% mat maango.**`,
    `**Mutation testing (aage ki soch):** tool (Stryker) **code me jaan-boojh ke bug** daalta aur dekhta test fail hota ya nahi — **test ki asli quality** naapta. **Dheema**, par **coverage se sachcha.** Ek jhalak: **verify karo, zaroorat par.**`,
    `**Exclude karo:** config, types, generated code, stories, test utils, [[main.tsx]]. **Number saaf** rahe. Par **galat chiz chhupakar** number mat sudhaaro.`,
    `**Galtiyan:** (1) **100% ka junoon.** (2) **Bina assert ke test** (sirf coverage ke liye). (3) **Coverage ko quality maan lena.** (4) **Sab file par ek threshold.** (5) **Trivial code ke tests.** (6) **Sirf lines dekhna, branches nahi.** (7) **Report ko dekhna hi nahi** (sirf % number).`
  ],
  code:{demo:false, src:`# Install + chalana (version/package verify karo)
npm i -D @vitest/coverage-v8
npx vitest run --coverage

// vite.config.ts
export default defineConfig({
  test: {
    environment: "jsdom",
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],            // html report me line-by-line laal/hara
      include: ["src/**/*.{ts,tsx}"],
      exclude: ["src/**/*.stories.tsx", "src/main.tsx", "src/**/*.d.ts", "src/test/**"],
      thresholds: { lines: 70, branches: 65 },   // neeche girne par CI fail (ratchet)
    },
  },
});

// Coverage dhokha: ye test coverage badhata hai par kuch jaanchta nahi
test("calls applyDiscount", () => {
  applyDiscount(100, "SAVE10");          // koi expect nahi -> line chali, par check nahi
});

// Behtar: branch + edge case dono
test.each([
  [100, "SAVE10", 90],
  [100, "BAD",    100],     // invalid coupon branch
  [0,   "SAVE10", 0],       // edge
])("applyDiscount(%i, %s) = %i", (price, code, expected) => {
  expect(applyDiscount(price, code)).toBe(expected);
});`, note:`Coverage batata hai kaun si code kabhi chali hi nahi; ye nahi batata ki test ne sahi jaancha. Branch coverage aur critical logic par zor do. Threshold ratchet ki tarah; 100% ka junoon nahi. Package aur option naam version par depend — verify karo.`},
  mistakes:[
    `**100% coverage ka junoon** aur **bina [[expect]] ke test** likhna. Critical logic par zyada coverage, meaningful assertions; coverage ko torch maano, saboot nahi.`,
    `**Sirf % number dekhna** (report nahi) aur **sab file par ek threshold.** HTML report me laal branches dekho; jahan bug mehnga wahan zyada.`],
  quiz:[
    {q:`Coverage kya batata hai aur kya nahi?`, a:`**Batata:** kaun si code/branch test me kabhi chali hi nahi (risk ka nakshaa). **Nahi batata:** test ne sahi jaancha ya nahi, edge cases, behavior sahi hai ya nahi — bina assert ke test bhi coverage deta.`},
    {q:`100% coverage ka lakshya kyun galat?`, a:`Goodhart ka niyam — target banne par bekaar tests (sirf lines chalane ke liye) likhe jaate, quality girti. Critical logic par zyada (80-90%+), UI/glue par kam theek; kahan zyada zaroori wo dekho.`}],
  recap:`Coverage: lines, statements, branches, functions. v8 provider, html report. Batata: untested code. Nahi: test quality, edge cases. Goodhart. Meaningful: critical logic zyada. Threshold ratchet. Mutation testing (Stryker). Exclude config/types. Branch coverage. Package verify.`,
  can:[`Coverage report padhkar untested branches dhundh sakte ho.`, `Coverage ki seemayein aur sahi threshold ki soch samjha sakte ho.`]},

{ i:12, slug:'playwright-e2e-testing', icon:'monitor', title:'End-to-end testing with Playwright — locators, auto-wait, traces',
  hook:`Component tests **ek-ek hissa** jaanchte hain. **E2E test asli grahak ki tarah poori dukaan ghoomta hai:** asli browser kholta, asli app chalata, **login karta, cart me daalta, payment tak jaata.** Sab hissa **jud kar** chalte hain ya nahi — ye **sirf E2E** batata. **Playwright** (Microsoft) iska aaj ka lokpriya tool: **tez, bharosemand, auto-wait, aur "trace" jisse fail dekhna aasaan.**`,
  points:[
    `**E2E kab:** **critical user flows** — **login, signup, checkout, search→book.** Jo toote to **business ko seedha nuksaan.** **Kam par bahut keemati** tests. **Har chhoti cheez E2E me nahi** — dheema aur flaky (component/integration me).`,
    `**Playwright kyun:** **Chromium, Firefox, WebKit** (Safari engine) teeno; **auto-wait** (element tayyar hone tak khud ruka); **parallel**; **trace viewer**; **codegen**; TypeScript. Alternative **Cypress** (alag design). **Verify karo** apne project ke hisaab se.`,
    `**Setup:** [[npm init playwright@latest]] (config, example test, [[tests/]] banata); browsers download. **[[playwright.config.ts]]:** [[testDir]], [[use: { baseURL, trace: "on-first-retry" }]], [[projects]] (browsers/devices), **[[webServer]]** (dev/preview server **khud chalaye** test se pehle), [[retries]] (CI me), [[workers]].`,
    `**Locators (RTL jaisa!):** [[page.getByRole("button", { name: "Login" })]], [[getByLabel]], [[getByText]], [[getByPlaceholder]], [[getByTestId]]. **Wahi priority — role pehle.** **CSS/XPath aakhri.** Locator **lazy** hota (action par dhundta) — **re-query apne aap**, stale element nahi.`,
    `**Auto-waiting:** [[await locator.click()]] khud **intezaar** karta element **visible, stable, enabled, receives events** hone ka. **Arbitrary [[waitForTimeout]] nahi.** Ye Playwright ki **sabse badi taakat** — flaky kam.`,
    `**Web-first assertions:** [[await expect(locator).toBeVisible()]], [[toHaveText]], [[toHaveURL]] — ye **retry** karte jab tak timeout. **[[expect(await locator.isVisible()).toBe(true)]] nahi** (turant ek baar, retry nahi). **Hamesha locator par [[expect]].**`,
    `**Ek test ka udaharan:** [[await page.goto("/login")]]; [[getByLabel("Email").fill(...)]]; [[getByRole("button",{name:"Login"}).click()]]; [[await expect(page).toHaveURL("/dashboard")]]; [[await expect(getByRole("heading",{name:"Dashboard"})).toBeVisible()]]. **User ki tarah**, bina internals.`,
    `**Traces (debug ka jaadu):** [[trace: "on-first-retry"]] → fail par **trace.zip** — [[npx playwright show-trace]]: **har step ka screenshot, DOM snapshot, network, console** — **time me peeche jaakar dekho.** Plus [[screenshot: "only-on-failure"]], [[video]]. **CI me fail samajhne ka sabse acha tareeka.**`,
    `**Login ek baar (storageState):** har test me login **dheema.** **Setup project** me ek baar login karo → [[storageState]] me **cookies save** → baaki tests **logged-in shuru.** Test ko **independent** rakho (apna data).`,
    `**Network ko control:** [[page.route(urlPattern, route => route.fulfill({ json: [...] }))]] — **API mock** (error/slow case), ya asli/staging backend. **Third-party** (payment) ko **mock** ya **test mode.** **Test data** — har test ka **apna** (shared data se tests ek-doosre par asar).`,
    `**Debug tareeke:** [[npx playwright test --ui]] (UI mode), [[--debug]], [[codegen]] (browser me click karo, code bane), [[page.pause()]], VS Code extension. **Headed** ([[--headed]]) me dekho.`,
    `**Galtiyan:** (1) **[[waitForTimeout]]/sleep** (flaky, dheema). (2) **CSS selector/XPath** (kamzor). (3) **Sab kuch E2E** (dheema, kharcha). (4) **Tests ek-doosre par depend** (order, shared data). (5) **Har test me login.** (6) **[[expect(await x.isVisible())]]** (retry nahi). (7) **Asli third-party/payment** par chalana. (8) **Trace/screenshot band** (CI fail samajh nahi aata). (9) **Local par dev server ready nahi** — [[webServer]] config.`
  ],
  code:{demo:false, src:`# Setup
npm init playwright@latest
npx playwright test            # sab chalao
npx playwright test --ui       # UI mode (debug)
npx playwright show-trace trace.zip

// playwright.config.ts
import { defineConfig, devices } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e",
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: "http://localhost:4173",
    trace: "on-first-retry",             // fail par trace.zip
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile",   use: { ...devices["Pixel 7"] } },
  ],
  webServer: {                            // test se pehle app khud chalaye
    command: "npm run build && npm run preview",
    url: "http://localhost:4173",
    reuseExistingServer: !process.env.CI,
  },
});

// e2e/login.spec.ts
import { test, expect } from "@playwright/test";

test("user can log in and see the dashboard", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("raj@example.com");
  await page.getByLabel("Password").fill("secret123");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page).toHaveURL(/dashboard/);                                 // web-first assertion
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
});

test("shows error on wrong password (API mock)", async ({ page }) => {
  await page.route("**/api/login", (route) => route.fulfill({ status: 401, json: { error: "bad" } }));
  await page.goto("/login");
  await page.getByLabel("Email").fill("raj@example.com");
  await page.getByLabel("Password").fill("wrong");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(page.getByRole("alert")).toContainText(/galat/i);
});`, note:`E2E sirf critical flows ke liye. Playwright me role-based locators, auto-wait aur web-first assertions flaky tests kam karte hain. Trace viewer se fail ko samjho. webServer se app khud chale; login ek baar storageState se. Config option naam version par depend — verify karo.`},
  mistakes:[
    `**[[waitForTimeout]]/sleep** lagana aur **CSS/XPath selectors** par tikna. Auto-wait aur web-first assertions, role/label locators use karo.`,
    `**Sab kuch E2E me** karna aur **tests ko ek-doosre par depend** karana. Sirf critical flows; har test independent, apna data; login storageState se ek baar.`],
  quiz:[
    {q:`Playwright me auto-wait aur web-first assertion kya hain?`, a:`Actions (click/fill) khud **intezaar** karte element visible/stable/enabled hone ka. [[await expect(locator).toBeVisible()]] jaise assertions **retry** karte timeout tak — [[waitForTimeout]] aur [[isVisible()]] ek baar wale check se behtar.`},
    {q:`E2E me kya test karein aur kya nahi?`, a:`**Karo:** login, signup, checkout jaise **critical flows** (jo toote to business ko nuksaan). **Nahi:** har chhota UI case — wo component/integration me; E2E dheema aur flaky hota.`}],
  recap:`E2E = asli browser, critical flows. Playwright: 3 engines, auto-wait, web-first expect, role locators, trace viewer, codegen, parallel. Config: baseURL, trace on-first-retry, projects, webServer, retries. Login storageState. page.route API mock. Independent tests. sleep/CSS nahi. Option naam verify.`,
  can:[`Playwright se login jaise critical flow ka E2E test likh sakte ho.`, `Trace viewer se fail hue test ko debug kar sakte ho.`]},

{ i:13, slug:'tests-in-ci', icon:'repeat', title:'Running tests in CI and blocking merges on failure',
  hook:`Test **sirf tumhare laptop par** chalte hain to **bhool jaane ka** khatra — "aaj thak gaya, test nahi chalaye." **CI (Continuous Integration)** wo **chaukidaar** hai jo **har code push/PR par automatic** saare tests chalata aur **fail hua to merge rok deta.** Jaise **school ke gate par bag check** — har din, har bacche ka, bina yaad dilaye. Niyam: **unit/component har PR par, E2E main ya nightly (ya chhota set PR par).**`,
  points:[
    `**CI kyun:** (1) **Bhool nahi** — har PR par chalta. (2) **"Mere machine par chalta hai" khatam** — saaf, ek jaisa environment. (3) **Merge se pehle** pata chale. (4) **Team ka bharosa.** **Test bina CI adhoora.**`,
    `**GitHub Actions (udaharan):** repo me [[.github/workflows/ci.yml]]. **Trigger:** [[on: pull_request]] aur [[push: branches: [main]]]. **Job steps:** [[actions/checkout]] → [[actions/setup-node]] (cache: npm) → [[npm ci]] → lint → typecheck → [[npm run test:run]] → build. Action versions badalte — **verify karo.**`,
    `**[[npm ci]] vs [[npm install]]:** [[npm ci]] **lock file ke hisaab se exact**, tez, aur **lock se mismatch par fail** — **CI ke liye sahi.** [[npm install]] lock badal sakta.`,
    `**Order (jaldi fail):** **sasta pehle:** lint → typecheck → unit/component tests → build → E2E. **Jo sasta aur jaldi fail hota wo pehle** — mehnga E2E tab chale jab upar ka sab hara. **Parallel jobs** se time kam.`,
    `**Merge block karna:** GitHub me **Branch protection rule** (Settings → Branches): "**Require status checks to pass before merging**" me CI job chuno; "**Require pull request reviews**"; direct main push **band.** Bina iske CI sirf **salaah** hai, **roka nahi.**`,
    `**E2E CI me:** browsers install ([[npx playwright install --with-deps]]), [[webServer]] app chalaye, **[[retries: 2]]**, **trace artifact upload** ([[actions/upload-artifact]] — [[playwright-report]]/trace). **Dheema** — **PR par chhota smoke set**, poora **main/nightly** par; ya **sharding** (kai machine me baant). Strategy team ke time ke hisaab se.`,
    `**Flaky tests ka ilaaj:** flaky test CI par **bharosa tod** deta ("fir fail, dobara chala do"). **Pehchano** (retry se pass hona), **quarantine** (alag tag, jaldi theek), **jad dhundo** (race, shared data, sleep) aur **theek karo** — **"re-run" ki aadat mat banao.**`,
    `**Caching/speed:** [[setup-node]] ka npm cache; **sirf badle hue** par (affected tests, monorepo tools — **verify karo**); parallel workers; chhote tests. **CI 10 minute se zyada** to log **bypass** karne lagte.`,
    `**Secrets/env:** **API keys** repo me nahi — **GitHub Secrets**; test me **fake/test credentials.** Fork PR par secrets nahi milte (suraksha) — E2E ko dhyan. **Real payment/production DB par test nahi.**`,
    `**Reports/badges:** **coverage report** (artifact ya Codecov), **PR comment** me result, **README badge** ("tests passing"). **Fail hone par** log me **saaf message** — kaun sa test, kyun.`,
    `**Galtiyan:** (1) **Tests CI me nahi** (sirf local). (2) **Branch protection nahi** (CI salaah, roka nahi). (3) **[[npm install]] CI me.** (4) **E2E sab PR par, dheema** (log bypass). (5) **Flaky ko "re-run"** se chhupana. (6) **Secrets repo me.** (7) **Mehnga pehle, sasta baad me.** (8) **Artifacts/trace upload nahi** (fail samajh nahi aata). (9) **CI me watch mode** ([[vitest]] atak jaata) — [[vitest run]].`
  ],
  code:{demo:false, src:`# .github/workflows/ci.yml  (action versions verify karo)
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  checks:                                  # sasta pehle: lint, types, unit/component
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci                        # lock ke hisaab se exact
      - run: npm run lint
      - run: npx tsc --noEmit
      - run: npm run test:run -- --coverage   # vitest run (watch nahi)
      - run: npm run build

  e2e:                                     # mehnga baad me
    needs: checks
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test           # webServer config app khud chalata
      - uses: actions/upload-artifact@v4   # fail par report/trace
        if: always()
        with:
          name: playwright-report
          path: playwright-report/

# GitHub me: Settings -> Branches -> Branch protection rule (main):
#   [x] Require a pull request before merging
#   [x] Require status checks to pass  (checks, e2e chuno)
#   [x] Block direct pushes`, note:`CI har PR par lint, types, tests, build chalata; branch protection ke bina wo sirf salaah hai. Sasta pehle, mehnga baad me; npm ci; E2E ke liye browsers install aur report upload. Flaky tests ko theek karo. Action versions aur Playwright flags verify karo.`},
  mistakes:[
    `**Branch protection na lagana** (CI sirf salaah) aur **[[npm install]] CI me** chalana. Required status checks lagao; [[npm ci]] use karo.`,
    `**Flaky tests ko "re-run" se chhupana** aur **sab E2E har PR par** chalana (dheema, log bypass karte). Flaky ki jad theek karo; E2E ka chhota set PR par, poora main/nightly par.`],
  quiz:[
    {q:`CI me tests ko kaise "merge block" banate hain?`, a:`GitHub **Branch protection rule**: "Require status checks to pass before merging" me CI jobs chuno, PR review aur direct push band. Bina iske CI sirf salaah hai, roka nahi.`},
    {q:`CI me checks ka order aur kyun?`, a:`**Sasta/jaldi pehle:** lint → typecheck → unit/component → build → E2E (mehnga). Jaldi fail ho to time/paisa bachta; [[npm ci]] se exact, saaf environment.`}],
  recap:`CI: har PR par automatic, saaf environment. GitHub Actions: checkout, setup-node (cache), npm ci, lint, tsc, vitest run, build, E2E. Sasta pehle. Branch protection + required checks. Playwright: install browsers, retries, artifact upload. Flaky theek karo. Secrets GitHub Secrets. CI 10 min se kam. Action versions verify.`,
  can:[`GitHub Actions me lint, types, tests aur build ka CI workflow likh sakte ho.`, `Branch protection se failing tests par merge block kar sakte ho.`]},
];

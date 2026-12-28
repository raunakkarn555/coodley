// Stage 1.6 · Chapter c1-6-3 (Frontend Testing) · topics 14-18
module.exports = [
{ i:14, slug:'practice-rtl-todo-app', icon:'clipboard', title:'Practice: write RTL tests for a todo app — add, toggle, delete, filter, error state',
  hook:`Cricket seekhne ke liye **net practice**; testing seekhne ke liye **todo app** sabse achha net — chhota, par usme **add, toggle, delete, filter, loading, error** sab milte. Aaj tum **ek todo app ke liye RTL tests** likhoge, jo **user ki tarah** kaam karein, aur **90% behavior** pakdein. Ye practice **agle build topic aur interviews** ki neev hai.`,
  points:[
    `**App ka dhaancha (jaanch ke liye):** [[TodoApp]]: input + "Add" button, list ([[<ul>]]), har item me **checkbox (done)** aur **Delete** button, **filter** (All/Active/Done), **API se load** ([[GET /api/todos]]), **save** ([[POST]]), **error banner + Retry.** Agar tumhare paas nahi to ek chhota banao (30-40 line).`,
    `**Setup:** Vitest + jsdom + RTL + user-event + jest-dom + **MSW** (topics 1, 7). **[[test-utils]]** ka [[renderWithProviders]] (agar Router/Query ho). **MSW handlers:** [[GET /api/todos]] (2 items), [[POST /api/todos]]. File: [[TodoApp.test.tsx]].`,
    `**Test list (kam se kam):** (1) **Loading phir list** dikhe. (2) **Empty state.** (3) **Add** — likho + Add → item dikhe, input khaali. (4) **Khaali add nahi** (validation). (5) **Toggle** — checkbox → done (strikethrough/[[toBeChecked]]). (6) **Delete** — item gayab. (7) **Filter** — Active/Done sahi items. (8) **API error** → alert + **Retry** → success. (9) **Keyboard** — Enter se add. (10) **Counter** "2 items left."`,
    `**Naam behavior me:** "adds a todo and clears the input", "shows an error with Retry when loading fails", "filters active todos". **Implementation naam nahi.**`,
    `**Queries:** [[getByRole("textbox", {name: /new todo/i})]], [[getByRole("button", {name: /add/i})]], [[findAllByRole("listitem")]], [[getByRole("checkbox", {name: "Chai lao"})]]. **Item ke andar** [[within(item)]] se **uska Delete.** Test id nahi.`,
    `**Ek item par kriya:** [[const item = screen.getByRole("listitem", {name: ...})]] ya [[getByText("Chai lao").closest("li")]] (kam pasand) — behtar ki list item me **accessible name** ya checkbox label ho. **Ye test ko behtar HTML ke liye majboor karta** (a11y).`,
    `**Mock ka istemaal:** **MSW** se network; **component ka koi hissa mock nahi.** **POST** par request body jaancho ([[request.json()]]) — **sahi data gaya?** **Error:** [[server.use(...500)]] us test me.`,
    `**Jaanch-suchi:** (1) Har test **behavior** ka? (2) Role/label queries? (3) **[[await]]** user-event/findBy par? (4) **Loading/empty/error** teeno? (5) **Retry** flow? (6) Koi **sleep nahi?** (7) Tests **independent** (order se nahi)? (8) Coverage me **laal branches** dekhe? (9) **Refactor test:** state ko [[useReducer]] banao — tests **pass** rahe? (10) **Mock sirf network.**`,
    `**Refactor-proof ki jaanch (zaroor karo):** component ka **andar badlo** (useState → useReducer, naam badlo, alag components me todo) — **tests pass hone chahiye.** Fail hue to **implementation test** the. **Ye RTL ki asli parakh.**`,
    `**Bonus:** [[jest-axe]]/[[vitest-axe]] se ek a11y test; **persistence** (localStorage) ka test; **optimistic update** (turant dikhe, fail par wapas); **drag reorder** (user-event pointer) — kathin.`,
    `**Galtiyan:** (1) **State/handler** test. (2) **[[container.querySelector]].** (3) **Sleep.** (4) **Error/empty path** na likhna. (5) **Tests ek-doosre par depend** (shared state). (6) **POST ka body** na jaanchna. (7) **[[getByText]] button ke liye.** (8) **Ek bada test, sab kuch** (fail par kaaran nahi pata).`
  ],
  code:{demo:false, src:`// TodoApp.test.tsx  (Vitest + RTL + user-event + MSW)
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server } from "../test/server";
import { renderWithProviders } from "../test/test-utils";
import { TodoApp } from "./TodoApp";

const todos = [
  { id: 1, title: "Chai lao",  done: false },
  { id: 2, title: "Code karo", done: true  },
];
beforeEach(() => server.use(http.get("/api/todos", () => HttpResponse.json(todos))));

test("shows loading then the todos", async () => {
  renderWithProviders(<TodoApp />);
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
  expect(await screen.findByText("Chai lao")).toBeInTheDocument();
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

test("adds a todo and clears the input", async () => {
  const user = userEvent.setup();
  let posted: any;
  server.use(http.post("/api/todos", async ({ request }) => {
    posted = await request.json();
    return HttpResponse.json({ id: 3, title: posted.title, done: false }, { status: 201 });
  }));
  renderWithProviders(<TodoApp />);
  await screen.findByText("Chai lao");

  const input = screen.getByRole("textbox", { name: /new todo/i });
  await user.type(input, "Padhai karo{Enter}");              // Enter se add

  expect(await screen.findByText("Padhai karo")).toBeInTheDocument();
  expect(input).toHaveValue("");
  expect(posted).toEqual({ title: "Padhai karo" });           // sahi data gaya
});

test("does not add an empty todo", async () => {
  const user = userEvent.setup();
  renderWithProviders(<TodoApp />);
  await screen.findByText("Chai lao");
  await user.click(screen.getByRole("button", { name: /add/i }));
  expect(screen.getAllByRole("listitem")).toHaveLength(2);
});

test("toggles and deletes a todo", async () => {
  const user = userEvent.setup();
  renderWithProviders(<TodoApp />);
  await screen.findByText("Chai lao");

  const box = screen.getByRole("checkbox", { name: "Chai lao" });
  await user.click(box);
  expect(box).toBeChecked();

  const item = screen.getByText("Code karo").closest("li")!;
  await user.click(within(item).getByRole("button", { name: /delete/i }));
  expect(screen.queryByText("Code karo")).not.toBeInTheDocument();
});

test("filters active todos", async () => {
  const user = userEvent.setup();
  renderWithProviders(<TodoApp />);
  await screen.findByText("Chai lao");
  await user.click(screen.getByRole("button", { name: /active/i }));
  expect(screen.getByText("Chai lao")).toBeInTheDocument();
  expect(screen.queryByText("Code karo")).not.toBeInTheDocument();
});

test("shows an error with Retry when loading fails", async () => {
  const user = userEvent.setup();
  server.use(http.get("/api/todos", () => new HttpResponse(null, { status: 500 })));
  renderWithProviders(<TodoApp />);
  expect(await screen.findByRole("alert")).toBeInTheDocument();

  server.use(http.get("/api/todos", () => HttpResponse.json(todos)));
  await user.click(screen.getByRole("button", { name: /retry/i }));
  expect(await screen.findByText("Chai lao")).toBeInTheDocument();
});`, note:`Todo app ke tests: loading, add (body jaancho), empty validation, toggle, delete, filter, error + retry. Role/label queries, MSW network, no sleep. Refactor-proof ki jaanch: andar badlo, tests pass hone chahiye. Upar ke tests aapke app ke labels/text ke hisaab se badlenge.`},
  mistakes:[
    `**State/handler test karna** aur **error/empty paths na likhna.** User ki tarah behavior test karo; loading, empty, error aur retry chaaron likho.`,
    `**Ek bada test jisme sab kuch** aur **tests ek-doosre par depend.** Chhote, independent tests; har ek ek behavior — fail par kaaran saaf dikhe.`],
  quiz:[
    {q:`Todo app ke liye kaun se tests zaroori hain?`, a:`Loading→list, empty state, add (input clear + POST body), empty add rokna, toggle, delete, filter, API error + Retry, keyboard (Enter) — sab behavior, role/label queries aur MSW se.`},
    {q:`Tests refactor-proof hain ye kaise jaanchein?`, a:`Component ka andar badlo (useState→useReducer, naam, split) — tests **pass** rahne chahiye. Fail hue to implementation test the; behavior test tab tak chalte jab tak user ko dikhne wala badla nahi.`}],
  recap:`Todo practice: loading, empty, add (input clear, POST body), empty add, toggle, delete (within), filter, error+retry, keyboard. Role/label queries, user-event await, MSW, no sleep. Naam behavior. Independent tests. Refactor-proof check. Coverage laal branches dekho.`,
  can:[`Ek todo app ke liye 8-10 behavior tests RTL + MSW se likh sakte ho.`, `Refactor-proof jaanch se implementation test pehchan sakte ho.`]},

{ i:15, slug:'build-testing-setup-ci', icon:'wrench', title:'Build: add Vitest + RTL + MSW + Playwright to one of your projects and run them in GitHub Actions',
  hook:`Ye **testing ka capstone** hai — jaise **ghar me CCTV + alarm + guard** sab ek saath. Tum **apne ek asli project** me **Vitest + RTL + MSW (component/integration) + Playwright (E2E)** lagaoge, **coverage** nikaaloge, aur **GitHub Actions** me chalaoge jisse **fail par merge ruke.** Recruiter ke liye ye **"testing maturity"** dikhata — **zyada log tests likhna jaante, par poora system lagana kam.**`,
  points:[
    `**Project chuno:** apna **portfolio ka koi React app** (todo, dashboard, SaaS, blog) jisme **kuch logic + API + form** ho. **Naya mat banao** — **purane project me testing jodna** asli kaam hai (aur asli duniya jaisa).`,
    `**Phase 1 — Vitest + RTL setup:** topic 1 jaisa: [[vite.config.ts]] me [[test]] block, [[setup.ts]] (jest-dom), scripts ([[test]], [[test:run]], [[coverage]]). **Ek smoke test** ([[App]] render) pehle — setup sahi hai ya nahi.`,
    `**Phase 2 — Unit tests:** **pure functions/utilities/reducers/validators** (aur complex custom hooks, [[renderHook]]). **[[test.each]]** se edge cases. **Ye sabse tez aur sasta** — pehle.`,
    `**Phase 3 — Component/integration (RTL + MSW):** **3-5 mukhya features** ke tests: ek **form** (validation + a11y), ek **list/data fetch** (loading/empty/error/retry), ek **navigation/protected route** (custom render), ek **interactive widget.** **MSW handlers** ek jagah ([[src/test/handlers.ts]]).`,
    `**Phase 4 — Playwright E2E:** **2-3 critical flows** (login, main feature ka happy path, ek error flow). [[playwright.config.ts]] ([[webServer]], [[trace]]). **Login storageState.** **Role locators.** Zyada nahi — **kam par bharosemand.**`,
    `**Phase 5 — Coverage:** [[@vitest/coverage-v8]], HTML report padho; **laal branches** me **critical** ko test karo; **threshold ratchet** (current se thoda neeche). **100% ka junoon nahi** — kahan zaroori wo likho.`,
    `**Phase 6 — GitHub Actions:** [[ci.yml]] — [[npm ci]] → lint → [[tsc]] → [[test:run --coverage]] → build → (E2E job: browsers install → [[playwright test]] → report upload). **Branch protection** lagao (required checks). **Ek jaan-boojh kar failing PR** banakar dikhao ki **merge ruka** — screenshot.`,
    `**Phase 7 — Docs/case study (README):** **testing strategy** (pyramid: kitne unit/component/E2E, kyun), **kaise chalaein** (commands), **coverage badge/number**, **CI badge**, **trade-offs** (kya test nahi kiya aur kyun), **ek bug jo tests ne pakda** (agar mila). **Numbers:** tests ki ginti, coverage %, CI time.`,
    `**"Test ne bug pakda" ka kahani (bahut asardaar):** testing likhte waqt **asli bug mile** to **uska zikr README/interview me.** "RTL test likhte samay pata chala ki error state me button disabled rehta tha" — **ye hi saboot** ki testing kaam karti.`,
    `**Jaanch-suchi:** (1) Vitest+RTL+jest-dom setup? (2) MSW onUnhandledRequest error? (3) Unit + component + E2E teeno? (4) Loading/error/empty tested? (5) a11y query/axe? (6) E2E 2-3 flows, no sleep? (7) Coverage report + threshold? (8) CI green aur branch protection? (9) README strategy + badges? (10) Flaky test nahi? (11) CI time < 10 min?`,
    `**Galtiyan:** (1) **Sab E2E** ya **sirf unit.** (2) **CI/branch protection chhodna.** (3) **Coverage ke liye bekaar tests.** (4) **Flaky tests** chhodkar "re-run." (5) **Strategy na likhna.** (6) **Naya toy project** (asli project ki jagah). (7) **Secrets repo me.**`
  ],
  code:{demo:false, src:`# Roadmap (7 phase) — har phase ke baad commit
#
# Phase 1  Vitest+RTL setup     config, setup.ts, smoke test
# Phase 2  Unit                 utils/reducers/validators/hooks (test.each)
# Phase 3  Component+integration 3-5 features: form, data list, protected route (MSW)
# Phase 4  Playwright E2E        2-3 critical flows, storageState login
# Phase 5  Coverage              v8 report, laal branches, threshold ratchet
# Phase 6  GitHub Actions        ci.yml + branch protection (required checks)
# Phase 7  README                strategy, commands, badges, trade-offs, bug-caught story

# Folder (udaharan)
my-app/
  src/
    features/...        *.test.tsx (code ke paas)
    test/
      setup.ts          jest-dom + MSW server lifecycle
      server.ts         setupServer(...handlers)
      handlers.ts       default mock API
      test-utils.tsx    renderWithProviders
  e2e/
    login.spec.ts       critical flows
    auth.setup.ts       ek baar login -> storageState
  playwright.config.ts
  .github/workflows/ci.yml

# package.json scripts
#   "test": "vitest", "test:run": "vitest run", "coverage": "vitest run --coverage",
#   "e2e": "playwright test", "lint": "eslint .", "typecheck": "tsc --noEmit"

# README ka testing section (dhaancha)
# ## Testing
# - Strategy: ~60% unit/component (Vitest+RTL+MSW), 3 E2E flows (Playwright)
# - Run: npm run test:run | npm run e2e
# - Coverage: 78% lines (critical logic 90%+)   [badge]   CI: passing [badge]
# - Not tested (and why): marketing pages, third-party widgets
# - Bug caught by tests: error state left Submit disabled forever`, note:`Apne asli project me 7 phase me testing lagao: setup, unit, component/integration, E2E, coverage, CI aur README. Branch protection se merge block karke saboot dikhao. Strategy, trade-offs aur tests ne jo bug pakda, ye likhna portfolio ko mazboot banata hai. Commands aur versions verify karo.`},
  mistakes:[
    `**Sirf unit ya sirf E2E** likhna aur **CI/branch protection chhod dena.** Teeno star ka mel, aur required checks ke saath CI.`,
    `**Coverage ke liye bekaar tests**, **flaky ko re-run**, aur **README me strategy/trade-offs na likhna.** Meaningful tests, flaky ki jad theek, aur "kya test nahi kiya aur kyun" likho.`],
  quiz:[
    {q:`Testing capstone ke 7 phase kya hain?`, a:`**Vitest+RTL setup → Unit → Component/integration (MSW) → Playwright E2E → Coverage → GitHub Actions + branch protection → README (strategy, badges, trade-offs).**`},
    {q:`Is project ko portfolio/interview me kaise dikhayein?`, a:`README me testing strategy (pyramid), commands, coverage/CI badge, trade-offs (kya test nahi kiya), **ek bug jo tests ne pakda**, aur ek failing PR ka screenshot jahan merge ruka.`}],
  recap:`Capstone: apne asli project me Vitest+RTL+MSW + Playwright + coverage + GitHub Actions + branch protection. 7 phase. Pyramid: zyada unit/component, 2-3 E2E. MSW onUnhandledRequest. Coverage threshold ratchet. README: strategy, badges, trade-offs, bug-caught story. Naya toy project nahi.`,
  can:[`Ek asli project me unit, component, E2E tests aur CI poora laga sakte ho.`, `Testing strategy ko README me numbers aur trade-offs ke saath likh sakte ho.`]},

{ i:16, slug:'interview-test-component-fetching-data', icon:'help', title:'Interview: How do you test a React component that fetches data?',
  hook:`Interviewer ye isliye poochta hai kyunki isme **kai cheezein ek saath** aati hain: **async, mocking, loading/error states, RTL ka niyam.** Jo **"fetch ko mock kar deta hoon"** par ruk jaata wo **adhoora**; jo **MSW, findBy, teeno states, aur kyun** bata deta wo **mazboot.** Dhaancha: **"Network mock (MSW) → render → loading → findBy success → error/empty → behavior assert → cleanup."**`,
  points:[
    `**Interviewer kya dekhta hai:** (1) **Network ko kahan mock** (fetch ya network layer). (2) **Async sahi** ([[findBy]], sleep nahi). (3) **Teeno states** (loading/success/error). (4) **User-ki-tarah** queries. (5) **Isolation** (tests ek-doosre se alag). (6) **Trade-offs** (mock vs real).`,
    `**Kadam 1 — Network ko mock karo (MSW):** **asli API nahi** (dheema, flaky). **MSW** network layer par request pakadta — component **asli fetch** karta, jawab nakli. [[server.use(http.get("/api/users", ...))]]. **Kyun MSW:** code **mock se anjaan**, **ek hi handlers** tests + Storybook + dev me, [[onUnhandledRequest: "error"]].`,
    `**Kadam 2 — Render aur loading:** [[render(<Users />)]]; **loading dikhna** ([[getByText(/loading/i)]]) — **abhi** (data nahi aaya). **MSW [[delay]]** se loading dikhe.`,
    `**Kadam 3 — Success ka intezaar:** [[await screen.findByText("Raj")]] — **[[findBy]] (waitFor)** data aane tak ruke. **Sleep nahi.** Phir **loading gaya** ([[queryByText(/loading/i)]] null).`,
    `**Kadam 4 — Error aur empty:** handler **500/network error** → [[await findByRole("alert")]] + **Retry**; handler **[]** → "Koi user nahi." **Ye path aksar chhoot jaate** par production me marte.`,
    `**Kadam 5 — Behavior assert:** **jo user dekhe** (naam, count), **POST ke baad** list update, **sahi request gayi** (body/param). **State/internal nahi.** Cache (TanStack Query) ho to **har test naya [[QueryClient]]** ([[retry: false]]).`,
    `**Kadam 6 — Cleanup/isolation:** [[afterEach(server.resetHandlers)]]; unmount cleanup (RTL auto); **tests independent**; fake timers ho to restore. **Pending request** test ke baad na rahe.`,
    `**Alternative jawab (vi.fn mock) aur uski seema:** [[global.fetch = vi.fn().mockResolvedValue(...)]] — **seedha**, par **har test me fetch ke detail** (json(), ok, status) haath se; **URL/headers galat** ho to pata nahi; **code mock se bandha**. **Chhote case me theek**, **bade app me MSW behtar.**`,
    `**Ya custom hook/API function mock ([[vi.mock]]):** [[vi.mock("./api")]] — **component ko API module se alag** kiya; par **network/serialization** test nahi hota. **Trade-off** batao: **kam bharosa, par aasaan.**`,
    `**Follow-up sawal (taiyar raho):** "**Kab real API (E2E)?**" (critical flow, contract, staging). "**Contract badla to?**" (mock aur asli alag — shared types/schema, contract tests). "**Loading flicker?**" (delay/skeleton). "**Race condition?**" (jaldi navigate, AbortController test). "**TanStack Query?**" (naya client, retry false). "**Server Components?**" (RTL se seedha mushkil — E2E/integration; **verify karo**). "**Suspense?**" ([[findBy]] + fallback).`,
    `**Zubani jawab (apne shabdon me):** "Main network ko MSW se mock karta hoon taaki component asli fetch kare aur sirf jawab meri marzi ka ho. Component render karke pehle loading state jaanchta hoon, phir findBy se data aane ka intezaar — sleep nahi. Phir error (500) aur empty state ke tests, jisme retry bhi. Assertions user ki nazar se — jo dikhta hai, aur sahi request gayi ya nahi. Har test ke baad handlers reset aur agar TanStack Query ho to har test me naya QueryClient, retry band. Seedha fetch mock bhi kar sakta hoon par MSW bade app me behtar hai."`,
    `**Aam galtiyan jawab me:** (1) **Sirf "fetch mock"** (MSW/trade-off nahi). (2) **Sleep/setTimeout.** (3) **Sirf success path.** (4) **State/internal assert.** (5) **Isolation (reset, naya client) na bolna.** (6) **Real API par unit test.** (7) **Mock ka contract drift** na jaanna.`
  ],
  code:{demo:false, src:`// Jawab ka dhaancha — 6 kadam
//
// 1) MSW se network mock   (asli fetch chale, jawab meri marzi ka)
// 2) render + loading       getByText(/loading/i)  (abhi)
// 3) findBy                 await screen.findByText("Raj")   (sleep nahi)
// 4) error + empty          500 -> alert + Retry ; [] -> "Koi user nahi"
// 5) behavior assert        jo user dekhe + sahi request gayi (body/param)
// 6) isolation              resetHandlers, naya QueryClient (retry:false)
//
// Chhota udaharan:
import { render, screen } from "@testing-library/react";
import { http, HttpResponse, delay } from "msw";
import { server } from "../test/server";
import { Users } from "./Users";

test("loading, then users", async () => {
  server.use(http.get("/api/users", async () => {
    await delay(50);
    return HttpResponse.json([{ id: 1, name: "Raj" }]);
  }));
  render(<Users />);
  expect(screen.getByText(/loading/i)).toBeInTheDocument();
  expect(await screen.findByText("Raj")).toBeInTheDocument();
});

test("shows an error on 500", async () => {
  server.use(http.get("/api/users", () => new HttpResponse(null, { status: 500 })));
  render(<Users />);
  expect(await screen.findByRole("alert")).toBeInTheDocument();
});

// Seedha fetch mock (chhote case me theek, par har detail haath se):
//   global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => [...] });
// Trade-off bolo: MSW code ko mock se anjaan rakhta, bade app me behtar.`, note:`Jawab ka dhaancha: MSW mock, loading, findBy, error/empty, behavior assert, isolation. fetch mock aur module mock ki seema aur trade-off bolna jawab ko mazboot banata hai. MSW v2 syntax version par depend — verify karo.`},
  mistakes:[
    `**Sirf "fetch mock kar deta hoon"** bolna aur **sleep** lagana. MSW + findBy, aur trade-off (fetch mock vs MSW vs module mock) batao.`,
    `**Sirf success path** test karna aur **isolation (handlers reset, naya QueryClient)** na bolna. Loading, error, empty, retry; aur har test independent.`],
  quiz:[
    {q:`Data fetch karne wale component ka test kaise karoge? (kram)`, a:`**MSW** se network mock → render + **loading** → [[await findBy]] se **success** → **error (500) aur empty** states (+Retry) → user-visible behavior aur sahi request assert → **isolation** (resetHandlers, naya QueryClient).`},
    {q:`fetch ko seedha mock karna vs MSW?`, a:`Seedha mock: aasaan par har test me fetch ke detail haath se, URL/headers galat hone ka pata nahi, code mock se bandha. MSW network layer par intercept — code asli fetch karta, handlers kai jagah (tests/Storybook) reuse, chhupi calls pakde; bade app me behtar.`}],
  recap:`6 kadam: MSW mock, render+loading, findBy success, error+empty (+retry), behavior assert (+request), isolation. Alternatives: fetch mock, vi.mock module — trade-offs. Follow-ups: real API kab, contract drift, race, TanStack Query, Server Components. Sleep nahi. Zubani jawab.`,
  can:[`Data fetch component ke test ka jawab 6 kadam me 2 minute me de sakte ho.`, `MSW, fetch mock aur module mock ke trade-offs samjha sakte ho.`]},

{ i:17, slug:'interview-query-by-role-vs-testid', icon:'target', title:'Interview: Why query by role instead of test id?',
  hook:`Dukaan me **"wo lal dabba"** kehne se behtar **"namak ka dabba"** (jo kaam ka naam). **Role/label** user ke nazariye se hai: "**Save naam ka button**"; **test id** ek **chhupa label** hai jo sirf developer jaanta. Interviewer ye sawal isliye poochta hai ki dekhe tumhe **RTL ka darshan** aur **accessibility ka rishta** samajh aata hai ya sirf "kaam chalao" ka tareeka.`,
  points:[
    `**Interviewer kya dekhta hai:** (1) **RTL ka principle** (user ki tarah). (2) **Accessibility** ka jod. (3) **Refactor-proof** soch. (4) **Test id ka sahi use** (aakhri sahara, par haraam nahi). (5) **Trade-offs.**`,
    `**Mukhya jawab (ek line):** "**Role se dhundhne par test wahi dekhta jo user (aur screen reader) dekhta hai, to test asli use jaisa hota, a11y bhi jaanchta, aur refactor me nahi tootta; test id user ko dikhta hi nahi.**"`,
    `**Kaaran 1 — User ke jaisa:** user **"button jisme Save likha"** dhundhta, **[[data-testid="save-btn"]]** nahi. Test jitna user jaisa, utna bharosa (RTL ka niyam).`,
    `**Kaaran 2 — Accessibility ki jaanch free me:** [[getByRole("button", {name:"Save"})]] **tab hi chalta** jab element **sahi semantic** ho ([[<button>]], accessible name). [[<div onClick>]] par ye **fail** — **a11y bug test ne pakda.** [[getByTestId]] **div par bhi chalta** — bug **chhup** jaata.`,
    `**Kaaran 3 — Refactor-proof:** test id/class/structure badla to toote; **role + name** tab tak jab tak **user ko dikhne wala** badla nahi. Component ko [[<button>]] se [[<a>]] banaya → role badla (aur test ne sahi pakda); styling badli → test pass.`,
    `**Kaaran 4 — Production code me test-only attribute nahi:** [[data-testid]] **sirf test ke liye** DOM me — noise. Role/label **asli code ka hissa.** (Chaho to build me strip, par kyun jhanjhat.)`,
    `**Test id kab theek:** jab **koi role/label/text natural na ho:** canvas/chart/map, **third-party widget**, **dynamic text** jo badalta, **kai identical elements** jinke alag karne ka aur raasta nahi. **Aakhri sahara**, **par sach me sahara** — dogma nahi. Aur ye bhi sochna: **HTML me aria-label/semantic jodna behtar nahi?**`,
    `**Priority order batao:** role → label → placeholder → text → display value → alt → title → **test id.** **Kaun sa kab:** form field **label**, button/link **role**, paragraph **text**, image **alt.**`,
    `**Counter-argument (taiyar):** "**Role query dheemi (zyada kaam)?**" — haan thodi dheemi (a11y tree), par **ghadi me farak nahi** aam tests me; bahut bade DOM me [[hidden: true]]/[[name]] se tez. "**Text badla to toot-ta?**" — haan, par **user ko dikhne wala text badla** to test ko bhi batana chahiye; **i18n** me regex/translation key. "**Role/name dhundhna mushkil?**" — [[screen.logTestingPlaygroundURL()]] / error ke roles list / Chrome DevTools a11y tree.`,
    `**Udaharan (jawab me bolo):** "[[<div onClick={save}>Save</div>]] — [[getByTestId]] se test pass, par screen reader/keyboard user **button hi nahi pa sakta.** [[getByRole("button",{name:"Save"})]] **fail** hota, hum [[<button>]] banate — **bug test se pakda gaya.**"`,
    `**Zubani jawab (apne shabdon me):** "Role se query karne se test user ki tarah element dhundhta hai — jo screen reader ko bhi dikhta hai. Isse accessibility ka bug test hi pakad leta hai, jaise div ko button banake click handler lagana, jo test id se chhup jaata. Aur role aur accessible name tab tak nahi badalte jab tak user ko dikhne wala badal na ho, to refactor me test nahi toot-te. Test id main aakhri sahare ki tarah use karta hoon — canvas, chart, third-party widget jaise jagah jahan koi natural role ya label nahi."`,
    `**Aam galtiyan jawab me:** (1) **"Test id galat hai"** (dogma — kab theek bhi). (2) **A11y ka zikr nahi.** (3) **Refactor-proof na bolna.** (4) **Priority order nahi pata.** (5) **Counter-arguments par chup.** (6) **Udaharan nahi.** (7) **"Role se dheema" ko andekha.**`
  ],
  code:{demo:false, src:`// Jawab: role = user + a11y + refactor-proof;  testid = aakhri sahara
//
// Component (a11y bug wala):
//   <div className="btn" onClick={save} data-testid="save-btn">Save</div>
//
// getByTestId — bug CHHUPA deta (pass ho jaata):
//   await user.click(screen.getByTestId("save-btn"));        // pass, par div hai, button nahi
//
// getByRole — bug PAKAD leta (fail hota):
//   await user.click(screen.getByRole("button", { name: "Save" }));   // FAIL: koi button nahi
//
// Fix (semantic HTML) — ab role query pass:
//   <button type="button" onClick={save}>Save</button>
//
// Priority order (RTL):
//   1 role(+name)  2 label  3 placeholder  4 text  5 display value  6 alt  7 title  8 test id
//
// Test id kab theek:
//   <canvas data-testid="revenue-chart" />     // chart/canvas: natural role nahi
//   third-party widget ka container            // andar ka HTML hamara nahi
//
// Counter: "role dheema?" -> a11y tree ka kaam, aam tests me farak nahi
//          "text badla?"  -> user ko dikhne wala badla; i18n me regex/key
// Madad: screen.logTestingPlaygroundURL()  /  error me available roles ki list`, note:`Role query user aur screen reader jaisa, a11y bug pakadti, refactor me nahi tootti. Test id aakhri sahara hai (canvas, chart, third-party). Counter-arguments (dheemi, text badalna) ke jawab taiyar rakho aur ek asli udaharan (div vs button) bolo.`},
  mistakes:[
    `**"Test id hamesha galat"** jaisa dogma aur **accessibility ka zikr na karna.** Test id aakhri sahara (canvas/chart/third-party); role ka asli fayda a11y + user-jaisa + refactor-proof batao.`,
    `**Counter-arguments par chup rehna** aur **udaharan na dena.** "Dheemi", "text badalta" ke jawab taiyar rakho; div vs button ka udaharan bolo.`],
  quiz:[
    {q:`Interview: Role se query kyun, test id se kyun nahi?`, a:`Role **user/screen reader** ke nazariye se (RTL principle), **a11y bug free me pakadti** (div onClick par fail), **refactor-proof** (role+name tab tak jab tak dikhne wala na badle), aur production code me test-only attribute nahi. Test id sirf aakhri sahara.`},
    {q:`Test id kab theek hai?`, a:`Jab koi natural role/label/text na ho: canvas/chart/map, third-party widget, dynamic text, kai identical elements. Aakhri sahara — par pehle dekho ki semantic HTML/aria-label jod kar role query mumkin to nahi.`}],
  recap:`Role: user jaisa, a11y bug pakadta (div vs button), refactor-proof, test-only attribute nahi. Priority: role→label→placeholder→text→...→testid. Test id aakhri sahara (canvas, chart, third-party). Counters: dheemi (nahi), text badla (user-visible; i18n), role mushkil (playground). Udaharan div onClick. Zubani jawab.`,
  can:[`Role vs test id ka jawab a11y aur refactor-proof ke saath de sakte ho.`, `Test id ke jaayaz use aur counter-arguments sambhal sakte ho.`]},

{ i:18, slug:'interview-unit-integration-e2e-login', icon:'users', title:'Interview: Unit vs integration vs E2E tests — what do you write for a login form?',
  hook:`Ek hi **login form** ke liye **teen alag test** kyun? Jaise **gaadi ke liye:** **engine ke parts alag jaanche (unit)**, **engine + gearbox saath (integration)**, aur **poori gaadi sadak par chalakar (E2E).** Interviewer dekhta hai ki tum **har star ka kaam** jaante ho aur **kya kahan** likhna hai — **zyada nahi, sahi jagah.** Dhaancha: **"Kya risk? → kaun sa star sabse sasta me pakde? → pyramid."**`,
  points:[
    `**Interviewer kya dekhta hai:** (1) **Teeno ka farak** (kya, kitna tez, kitna bharosa). (2) **Kya kahan** (login form ke udaharan se). (3) **Pyramid soch** — zyada neeche, kam upar. (4) **Mock ka faisla** har star par. (5) **Trade-offs** (speed vs bharosa).`,
    `**Login form me kya-kya hai (risk list):** email format validation, password rule, **submit button/disabled**, **API call** (success/401/500), **error message (announced)**, **redirect** success par, **token/session** store, **keyboard (Enter)**, **a11y**, **rate-limit/lockout**, **"remember me."** Har risk ko **sabse sasta star** de.`,
    `**Unit tests (pure logic):** **validators** ([[isValidEmail]], password strength — [[test.each]] edge cases), **helper** ([[buildLoginPayload]]), **reducer/state machine** (idle/submitting/error). **Tez (ms), bahut saare**, **koi React/DOM/network nahi.** **Kaun sa risk:** logic ki galti.`,
    `**Component/integration tests (RTL + MSW):** **LoginForm render** → user type/click → **validation errors dikhe** (aur announced), **success par redirect/onSuccess call**, **401 par "galat password" alert**, **500 par generic error + Retry**, **submit ke dauran button disabled**, **keyboard (Enter)**, label/a11y. **MSW** se API; **router/auth provider asli** (custom render). **Kaun sa risk:** UI + state + API contract ka jod. **Sabse zyada bharosa/kimat.**`,
    `**E2E test (Playwright):** **1-2 test:** (a) **asli browser me login ka happy path** — email/password → dashboard ([[toHaveURL]], heading). (b) shayad **galat password** ka ek. **Asli backend/staging**, cookie/session asli, redirect asli. **Kaun sa risk:** **sab milkar** (deploy, CORS, cookies, middleware) — jo upar ke star nahi pakadte. **Kam par bahut keemati.**`,
    `**Kyun teeno, sirf ek nahi:** **sirf unit** — jod (UI+API) ka bug nahi pakadta. **Sirf E2E** — dheema, flaky, **kaaran dhundhna mushkil**, har case ke liye mehnga. **Pyramid:** neeche sasta aur zyada, upar kam par asli. **Har risk ko sabse sasta star jo use pakde.**`,
    `**Mock ka faisla har star par:** **Unit:** koi mock nahi (pure). **Component/integration:** **network (MSW)** mock, **baaki asli.** **E2E:** **kuch mock nahi** (ya sirf third-party jaise captcha/payment — **test mode**); error cases ke liye kabhi [[page.route]] se. **Jitna upar, utna asli.**`,
    `**Kya E2E me nahi:** har validation message, har error code, har edge — **component test me** (tez). E2E me bas "**poora raasta chalta hai.**" **Security** jaise lockout/rate-limit **backend ke apne tests** me (frontend E2E ka kaam nahi).`,
    `**Security note (jawab me ek line):** frontend validation **suvidha** hai, **suraksha nahi** — **asli validation/auth server par** (aur uska test backend me). Frontend test sirf **UI behavior** jaanche. Password **log me nahi**, test me **fake credentials.**`,
    `**Follow-up sawal (taiyar raho):** "**Kitne tests kitne star par?**" (maan lo ~10 unit, ~8 component, 1-2 E2E — **ek andaza, rule nahi**). "**Flaky E2E?**" (auto-wait, storageState, independent data, trace). "**CI me kab?**" (unit/component har PR, E2E chhota set PR par/poora main par). "**Contract badla (API response)?**" (shared types/schema, contract test, E2E). "**Visual/a11y?**" (axe, Storybook). "**Auth ka session test?**" (E2E me storageState). "**TDD?**" (logic me achha, UI me soch ke).`,
    `**Zubani jawab (apne shabdon me):** "Main har risk ko sabse sasta star par pakadta hoon. Unit tests me validators aur helpers — email aur password rules, table-driven, bina React ke. Component ya integration tests me RTL aur MSW se login form: validation errors, 401 par galat password ka alert, 500 par retry, submit ke dauran button disabled, keyboard se Enter — yahan sabse zyada bharosa milta hai. E2E me Playwright se bas ek ya do critical flow — asli browser me login karke dashboard tak pahunchna — jo deploy, cookies aur redirect jaise jod pakadta hai. Pyramid ki tarah neeche zyada, upar kam, taaki tests tez aur bharosemand rahein."`,
    `**Aam galtiyan jawab me:** (1) **Teeno ka farak** (kya/kitna tez) na batana. (2) **Sab kuch E2E** ya **sirf unit.** (3) **Mock ka faisla** na bolna. (4) **Har validation E2E me.** (5) **Frontend validation = security** maan lena. (6) **Pyramid/kimat** ka zikr nahi. (7) **Udaharan ke bina** (login ke risks nahi ginaye).`
  ],
  code:{demo:false, src:`// Login form: har risk ko sabse sasta star
//
// RISK                                   STAR            KAISE
// ------------------------------------   -------------   ---------------------------------------
// email/password rule galat              UNIT            test.each(isValidEmail / passwordRules)
// state machine (idle/submitting/error)  UNIT            reducer(state, action)
// validation error dikhe + announce      COMPONENT       RTL: type -> findByRole("alert")
// 401 galat password / 500 retry         COMPONENT       RTL + MSW (server.use(status))
// submit par button disabled             COMPONENT       toBeDisabled while pending
// Enter se submit / a11y label           COMPONENT       user.keyboard / getByLabelText
// redirect + provider/router jod         INTEGRATION     custom render (MemoryRouter + Auth)
// poora raasta: cookie, redirect, deploy E2E (1-2 test)  Playwright: login -> dashboard
//
// Pyramid:   E2E (1-2)           <- kam, asli, dheema
//           Integration/Comp (8) <- sabse zyada bharosa
//           Unit (10)            <- tez, sasta, bahut
//
// Mock:  Unit: koi nahi | Component: sirf network (MSW) | E2E: koi nahi (third-party test mode)

// E2E (sirf critical flow):
// test("user can log in", async ({ page }) => {
//   await page.goto("/login");
//   await page.getByLabel("Email").fill("raj@example.com");
//   await page.getByLabel("Password").fill("secret123");
//   await page.getByRole("button", { name: "Login" }).click();
//   await expect(page).toHaveURL(/dashboard/);
// });
//
// Yaad: frontend validation suvidha hai, suraksha nahi — asli check server par (uska test backend me).`, note:`Har risk ko sabse sasta star par pakdo: validators unit me, form behavior component/integration me (RTL + MSW), poora raasta E2E me (1-2 test). Mock ka faisla har star par alag. Frontend validation security nahi; asli check server par. Test ginti sirf andaza hai.`},
  mistakes:[
    `**Sab kuch E2E me** (har validation message) ya **sirf unit** likhna. Har risk ko sabse sasta star par pakdo: logic unit me, form behavior component me, sirf critical raasta E2E me.`,
    `**Mock ka faisla na batana** aur **frontend validation ko security maan lena.** Har star par mock-niti batao (unit nahi, component me network, E2E me nahi); asli validation/auth server par.`],
  quiz:[
    {q:`Interview: Login form ke liye unit, integration aur E2E me kya likhoge?`, a:`**Unit:** validators/helpers/reducer (table-driven). **Component/integration (RTL+MSW):** validation errors (announced), 401/500 states, disabled during submit, Enter, label/a11y, provider/router ke saath. **E2E (1-2):** asli browser me login → dashboard (cookies/redirect/deploy ka jod).`},
    {q:`Teeno star kyun, sirf ek kyun nahi?`, a:`Sirf unit → jod (UI+API) ka bug nahi pakadta. Sirf E2E → dheema, flaky, kaaran dhundhna mushkil, mehnga. Pyramid: har risk ko sabse sasta star par pakdo — neeche zyada, upar kam.`}],
  recap:`Risk list → sabse sasta star. Unit: validators/helpers/reducer. Component/integration: RTL+MSW (errors, 401/500, disabled, keyboard, a11y, providers) — sabse zyada bharosa. E2E: 1-2 critical flows. Pyramid. Mock: unit nahi, component network, E2E nahi. Server-side validation asli. Follow-ups: flaky, CI, contract, TDD. Zubani jawab.`,
  can:[`Login form ke liye teeno star ke tests ka plan 2 minute me bata sakte ho.`, `Pyramid, mock-niti aur kimat-bharosa ka trade-off samjha sakte ho.`]},
];

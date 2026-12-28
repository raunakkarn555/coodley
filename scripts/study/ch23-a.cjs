// Stage 1.6 · Chapter c1-6-3 (Frontend Testing) · topics 0-4
module.exports = [
{ i:0, slug:'testing-pyramid-frontend', icon:'layers', title:'Testing pyramid for frontend — unit, component, integration, end-to-end',
  hook:`Naya **pul** banne ke baad engineer **teen tarah** se jaanchte hain: **ek-ek bolt** (chhoti jaanch, bahut saari, sasti), **ek hissa** (beam + pillar saath), aur **poore pul par truck chalakar** (mehnga, kam baar). Frontend testing me yahi **pyramid** hai: **neeche bahut saare tez tests, upar kam par asli tests.** Maqsad ek hi: **"deploy karne se pehle pata chale ki kuch toota."** Niyam: **behavior test karo, implementation nahi.**`,
  points:[
    `**Test kyun:** (1) **Refactor ka dar** kam. (2) **Bug pehle pakde**, production me nahi. (3) **Dastavez** — test batata component kya karta hai. (4) **Team me bharosa** — merge karne se pehle green. **Test ek bima hai**, bojh nahi — agar **sahi cheez** ka ho.`,
    `**Pyramid (neeche se upar):** **Unit** (ek function/hook, bahut saare, millisecond me) → **Component** (ek component, user ki tarah) → **Integration** (kai components + state + network mock saath) → **E2E** (asli browser, asli app, kam par sabse bharosemand). **Upar jaate: dheema, mehnga, flaky; par asli.**`,
    `**Unit test:** [[formatPrice(1234)]] → [["Rs 1,234"]]. **Pure function**, bina React. Sabse tez aur sabse bharosemand. Validation, formatters, reducers, utilities yahan.`,
    `**Component test:** ek component render karo, **user ki tarah** click/type karo, **jo dikhta hai** wo jaancho. **React Testing Library (RTL)** + Vitest/Jest. Frontend ka **mukhya test**. Fetch ko mock karo (MSW).`,
    `**Integration test:** **page ya feature** — jaise "login form → API (mocked) → dashboard dikhna." Kai components + router + context. Component test aur integration ke beech ki **line dhundhli** hai — zyada chinta mat karo; **user-ke-nazariye** se likho.`,
    `**E2E test (Playwright/Cypress):** **asli browser** me **asli app** (aksar real/staging backend). **Sirf critical flows:** login, checkout, signup. **Dheema aur kabhi flaky**, isliye **kam** likho. Ye **sab kuch jod kar** chalta (deploy, env, network) — jo upar ke tests nahi pakadte.`,
    `**Testing Trophy (Kent C. Dodds):** ek alag soch — **integration tests sabse zyada** (bharosa/kimat sabse achhi), unit kam, E2E chhota. **Dono model sahi** — fark ye ki frontend me **zyada tests component/integration** par jaate. **Static analysis (TypeScript, ESLint)** ko bhi test ki neev maano.`,
    `**Kya test karein, kya nahi:** **Karo:** user ko dikhne wala **behavior**, edge cases (khaali, error, loading), **critical business logic.** **Mat karo:** library ka andar (React ka [[useState]] kaam karta), **CSS styling ke pixels**, **implementation** (state ka naam, kitni baar render). **Implementation test refactor par toot jaate, bug pakadte nahi.**`,
    `**Test likhne ka dhaancha AAA:** **Arrange** (setup, render), **Act** (user ka kaam), **Assert** (nateeja). Ya **Given/When/Then.** Ek test = **ek behavior**, test ka naam **vaakya** me: "shows error when email is invalid".`,
    `**Galtiyan:** (1) **Implementation test** (state/class ke naam). (2) **Sab E2E** (dheema, flaky). (3) **100% coverage ka junoon** (bekaar tests). (4) **Tests ek-doosre par depend.** (5) **Happy path hi.** (6) **Test ko code ke baad "kabhi"** — likhna hi nahi. (7) **Mock ka dher** — kuch asli nahi bacha.`
  ],
  code:{demo:false, src:`// Pyramid ke teen star ka ek-ek chhota udaharan (Vitest + RTL ka style; setup agle topic me)

// 1) UNIT — pure function, bina React
import { formatPrice } from "./formatPrice";
test("formats paise to rupees with commas", () => {
  expect(formatPrice(123400)).toBe("Rs 1,234");
});

// 2) COMPONENT — user ki tarah
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Counter } from "./Counter";
test("increments when button is clicked", async () => {
  const user = userEvent.setup();
  render(<Counter />);
  await user.click(screen.getByRole("button", { name: /add/i }));
  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});

// 3) E2E — asli browser (Playwright), sirf critical flow
// test("user can log in", async ({ page }) => {
//   await page.goto("/login");
//   await page.getByLabel("Email").fill("a@b.com");
//   await page.getByLabel("Password").fill("secret");
//   await page.getByRole("button", { name: "Login" }).click();
//   await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
// });

// Naam vaakya me, AAA dhaancha: Arrange (render) -> Act (click) -> Assert (expect)`, note:`Neeche bahut saare tez unit/component tests, upar kam par asli E2E. Behavior test karo, implementation nahi. Har test ek behavior; naam vaakya me.`},
  mistakes:[
    `**Implementation test** likhna (state ka naam, render ki ginti) aur **sab kuch E2E** me karna. User ko dikhne wala behavior test karo; E2E sirf critical flows ke liye.`,
    `**100% coverage ke peeche bhaagna** aur **mock ka dher** laga dena. Meaningful behavior aur edge cases par dhyan do; sirf network jaisi border ko mock karo.`],
  quiz:[
    {q:`Frontend testing pyramid ke star aur har ka kaam batao.`, a:`**Unit** (pure function/hook, tez), **Component** (RTL, user ki tarah), **Integration** (feature/page, kai components + mock network), **E2E** (asli browser, sirf critical flows). Neeche zyada, upar kam.`},
    {q:`Kya test karna chahiye aur kya nahi?`, a:`**Karo:** user ko dikhne wala behavior, edge cases (empty/error/loading), business logic. **Mat karo:** library ka andar, CSS pixels, implementation (state naam, render count) — wo refactor par toot-te.`}],
  recap:`Pyramid: unit → component → integration → E2E (neeche zyada, upar kam). Trophy: integration par zor. Behavior test karo, implementation nahi. Karo: behavior, edge cases, logic. Mat karo: library andar, pixels. AAA, ek test ek behavior, naam vaakya me. 100% ka junoon nahi.`,
  can:[`Pyramid ke chaar star aur har ka kaam bata sakte ho.`, `Tay kar sakte ho ki koi cheez unit, component ya E2E me test ho.`]},

{ i:1, slug:'setup-vitest-jsdom', icon:'sliders', title:'Setting up Vitest or Jest with jsdom',
  hook:`Cricket practice ke liye **net** chahiye — **asli stadium** har baar nahi. Component test ke liye **asli browser** har baar kholna dheema hai; isliye **jsdom** — Node ke andar **browser ka nakli (fake) DOM.** Aur **Vitest** tez test chalane wala (runner). Vite project me **Vitest** sabse natural: **wahi config, wahi transform**, bahut tez.`,
  points:[
    `**Test runner kya hai:** wo tool jo tumhari test files dhundta, chalata, pass/fail batata. **Vitest** (Vite par bana, Jest jaisa API), **Jest** (purana, bahut use hota). **Vite project → Vitest** (kam config, tez). **Create React App/Next purane setup → Jest** aam. API lagbhag same: [[describe]], [[test]]/[[it]], [[expect]].`,
    `**jsdom kya hai:** Node me chalne wala **DOM ka implementation** — [[document]], [[window]], [[click]] events. **Asli browser nahi** — **layout/CSS/scroll** asli nahi (isliye [[getBoundingClientRect]] zero). Fayda: **bahut tez.** Seema ke liye E2E (Playwright). Alternative **happy-dom** (aur tez, kam complete) — **verify karo.**`,
    `**Install (Vite + React):** [[npm i -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event]]. Versions/packages badalte — **verify karo.** TypeScript ho to types ke liye [[vitest/globals]] ya explicit import.`,
    `**vite.config.ts:** [[test: { environment: "jsdom", globals: true, setupFiles: "./src/test/setup.ts", css: true }]]. [[environment: "jsdom"]] browser jaisa DOM deta. [[globals: true]] se [[describe/test/expect]] bina import. [[setupFiles]] har test se pehle chalta. [[/// <reference types="vitest" />]] ya [[vitest/config]] ka [[defineConfig]] — version ke hisaab se **verify karo.**`,
    `**setup.ts:** [[import "@testing-library/jest-dom/vitest"]] — ye [[toBeInTheDocument]], [[toBeVisible]], [[toHaveTextContent]], [[toBeDisabled]] jaise **DOM matchers** jodta. Import ka path Vitest/Jest ke hisaab se alag — **verify karo.** RTL ka [[cleanup]] aam taur par **apne aap** chalta (globals ke saath); na chale to [[afterEach(cleanup)]].`,
    `**Scripts (package.json):** [[test]]: [[vitest]] (watch mode — badlav par dobara), [[test:run]]: [[vitest run]] (CI ke liye ek baar), [[coverage]]: [[vitest run --coverage]]. **Watch mode** development me bahut madadgaar — sirf badle hue tests chalte.`,
    `**Test file kahan/naam:** [[Button.test.tsx]] ya [[Button.spec.tsx]], component ke **paas** ya [[__tests__/]] me. **Ek convention** chuno. Vitest default [[*.test.ts(x)]] aur [[*.spec.ts(x)]] dhoondhta.`,
    `**Jest ke saath (agar zaroorat):** [[jest-environment-jsdom]], [[ts-jest]]/[[babel-jest]]/[[@swc/jest]], aur CSS/image ke liye [[moduleNameMapper]]. Zyada config. **Vite project me Vitest** hi aasaan. **ESM** ke saath Jest ki purani dikkatein — **verify karo.**`,
    `**Vitest ke khaas:** [[vi.fn()]], [[vi.mock()]], [[vi.spyOn()]], [[vi.useFakeTimers()]] (Jest ke [[jest.*]] ka bhai). **UI mode** ([[vitest --ui]]) aur **browser mode** (asli browser me component test — naya, **verify karo**).`,
    `**Galtiyan:** (1) **jest-dom matchers** import na karna ([[toBeInTheDocument is not a function]]). (2) **environment jsdom** na dena ([[document is not defined]]). (3) **globals** ka mismatch (types ya import). (4) **CI me watch mode** (atak jaata) — [[vitest run]]. (5) **CSS/asset import** par toot-ta (Jest me mapper). (6) **Vite aliases** ([[@/]]) test config me na hona.`
  ],
  code:{demo:false, src:`# Install (versions verify karo)
npm i -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event

// vite.config.ts
import { defineConfig } from "vitest/config";     // vite ki jagah vitest/config se (type ke liye)
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },   // app jaisa alias
  test: {
    environment: "jsdom",            // nakli browser DOM
    globals: true,                   // describe/test/expect bina import
    setupFiles: "./src/test/setup.ts",
    css: true,
  },
});

// src/test/setup.ts
import "@testing-library/jest-dom/vitest";   // toBeInTheDocument, toBeVisible ...

// package.json scripts
//   "test":      "vitest",              // watch mode (development)
//   "test:run":  "vitest run",          // CI: ek baar chalao
//   "coverage":  "vitest run --coverage"

// Pehla test: src/App.test.tsx
import { render, screen } from "@testing-library/react";
import App from "./App";
test("renders heading", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
});`, note:`Vite project me Vitest + jsdom + RTL + jest-dom. Config me environment jsdom, setupFiles me jest-dom import. CI me vitest run. Package naam, import paths aur config helper version par depend karte hain — verify karo.`},
  mistakes:[
    `**jest-dom matchers ya jsdom environment** set na karna ([[document is not defined]], [[toBeInTheDocument is not a function]]). Config me environment aur setup file me jest-dom import do.`,
    `**CI me watch mode** chalana aur **app ke alias test config me na dena.** CI me [[vitest run]]; alias ko Vite config me rakho taaki test ko bhi mile.`],
  quiz:[
    {q:`jsdom kya hai aur uski seema?`, a:`Node me chalne wala **nakli DOM** — tez. Par asli browser nahi: layout/CSS/scroll/real rendering nahi; isliye wo cheezein E2E (Playwright) me jaanchte.`},
    {q:`Vitest config me kaun si 3 cheezein zaroori?`, a:`[[environment: "jsdom"]], [[setupFiles]] (jest-dom matchers import), aur aam taur par [[globals: true]]; aur Vite aliases/plugins wahi jo app me.`}],
  recap:`Runner: Vitest (Vite) / Jest. jsdom = nakli DOM (tez, seema). Install vitest jsdom RTL jest-dom user-event. config: environment jsdom, globals, setupFiles. setup: jest-dom/vitest. Scripts: vitest (watch), vitest run (CI). Naam *.test.tsx. vi.fn/mock. Versions verify.`,
  can:[`Vite + React project me Vitest, jsdom aur RTL set kar sakte ho.`, `jsdom ki seema aur kab E2E chahiye bata sakte ho.`]},

{ i:2, slug:'unit-testing-functions-hooks', icon:'code', title:'Unit testing pure functions and custom hooks',
  hook:`Calculator ki **machine** jaanchni ho to **"2+2 daalo, 4 aaye"** — aur bhi chhote **edge cases:** 0, negative, bahut bada. **Pure function** (jiska output sirf input par tike) ka test sabse **aasaan, tez aur bharosemand.** **Custom hooks** thode tedhe — kyunki hooks **sirf component ke andar** chalte hain — par RTL ka **[[renderHook]]** wo kaam kar deta.`,
  points:[
    `**Pure function ka test:** input do, **output** jaancho. Koi render nahi, DOM nahi. **Table-driven** ([[test.each]]) se kai cases ek saath. **Edge cases** pehle: khaali, 0, null, negative, bahut bada, galat type.`,
    `**[[test.each]]:** [[test.each(cases)("formats %i", fn)]] (cases = input/expected jodiyon ki list) — ek hi logic, kai input. Padhne me saaf, naya case jodna aasaan.`,
    `**[[expect]] ke matchers:** [[toBe]] (primitive ==), [[toEqual]] (object/array deep), [[toStrictEqual]], [[toBeNull]], [[toBeTruthy]], [[toContain]], [[toThrow]] (error), [[toBeCloseTo]] (float). **Float ke liye [[toBeCloseTo]]** ([[0.1+0.2]] ka khel).`,
    `**Errors ka test:** [[expect(() => parse("x")).toThrow("Invalid")]] — function ko **arrow me lapet**, warna error test se pehle hi phat jaata.`,
    `**Reducer ka test (bahut aasaan):** [[reducer(state, action)]] pure hai — [[expect(reducer({count:0}, {type:"inc"})).toEqual({count:1})]]. Isliye **logic ko reducers/utilities me nikaalna** testing ko saral banata.`,
    `**Custom hook ka test — [[renderHook]]:** hooks sirf component me chalte; RTL ka [[renderHook(() => useCounter())]] ek **chhota dummy component** me hook chalata. Return: [[result.current]] (hook ka naya value). State badalne ke liye [[act(() => { result.current.increment() })]].`,
    `**[[act]] kyun:** React ko batata ki "ye update hone wala hai, ruko, phir DOM/state settle." State badalne wali call [[act]] me lapeto, warna **warning** aur galat value. RTL ke [[user-event]]/[[render]] andar [[act]] khud lagate; **hook ke methods** ko tumhe lapetna. React 18/19 me [[act]] ka import (RTL se/React se) — **verify karo.**`,
    `**Props/arguments badalna:** [[renderHook((props) => useX(props.id), { initialProps: { id: 1 } })]]; phir [[rerender({ id: 2 })]]. **Wrapper** (Context/Router chahiye): [[renderHook(..., { wrapper })]].`,
    `**Hook test ya component test?** Hook ka **logic complex** (debounce, counter, form logic) to hook test. Warna **component ke through test** karo — user ki nazar se, **implementation chhupa rahta.** Har chhote hook ka alag test **zaroori nahi.**`,
    `**Timers (debounce):** [[vi.useFakeTimers()]]; [[act(() => vi.advanceTimersByTime(300))]]; ant me [[vi.useRealTimers()]]. Asli [[setTimeout]] ka intezaar **mat** karo.`,
    `**Galtiyan:** (1) **Hook ko seedha component ke bahar** bulana ("Invalid hook call"). (2) **State update [[act]] ke bina.** (3) **[[toBe]] se object compare** (reference) — [[toEqual]]. (4) **Float ko [[toBe]].** (5) **Error test me function ko lapetna bhoolna.** (6) **Asli timer ka intezaar.** (7) **Har hook ka alag test** (implementation test).`
  ],
  code:{demo:false, src:`import { renderHook, act } from "@testing-library/react";
import { useCounter } from "./useCounter";
import { formatPrice } from "./formatPrice";

// Pure function — table-driven
test.each([
  [0,      "Rs 0"],
  [1000,   "Rs 10"],
  [123456, "Rs 1,234.56"],
])("formatPrice(%i) -> %s", (paise, expected) => {
  expect(formatPrice(paise)).toBe(expected);
});

// Error ka test: function ko arrow me lapeto
test("throws on negative price", () => {
  expect(() => formatPrice(-1)).toThrow("Invalid price");
});

// Float
test("adds floats safely", () => {
  expect(0.1 + 0.2).toBeCloseTo(0.3);       // toBe nahi
});

// Custom hook — renderHook + act
test("useCounter increments and resets", () => {
  const { result } = renderHook(() => useCounter(5));
  expect(result.current.count).toBe(5);

  act(() => { result.current.increment(); });     // state badalna act me
  expect(result.current.count).toBe(6);

  act(() => { result.current.reset(); });
  expect(result.current.count).toBe(5);
});

// Props badalna
test("hook reacts to prop change", () => {
  const { result, rerender } = renderHook(({ id }) => useUser(id), { initialProps: { id: 1 } });
  rerender({ id: 2 });
  // ...assert
});`, note:`Pure function ka test sabse aasaan; reducers me logic nikaalo. Hook ke liye renderHook + act. Float toBeCloseTo, errors ke liye arrow me lapeto. act ka import aur React 19 detail version par depend karte hain — verify karo.`},
  mistakes:[
    `**State update [[act]] ke bina** karna aur **hook ko component ke bahar** bulana. Hook ko [[renderHook]] me chalao; state badalne wali call [[act]] me lapeto.`,
    `**Object ko [[toBe]]** se compare karna, **float ko [[toBe]]**, aur error test me function na lapetna. [[toEqual]], [[toBeCloseTo]], aur [[expect(() => fn()).toThrow()]] use karo.`],
  quiz:[
    {q:`Custom hook ka test kaise?`, a:`[[renderHook(() => useX())]] se chalao; value [[result.current]] me; state badalne wali call [[act(() => ...)]] me. Props badalne ke liye [[rerender]], Context ke liye [[wrapper]].`},
    {q:`Kab hook ka alag test, kab component ke through?`, a:`Hook ka logic **complex/reusable** (debounce, counter, form logic) to hook test. Warna component ke through (user ki nazar) — implementation chhupa rahta, har chhote hook ka test zaroori nahi.`}],
  recap:`Pure function test: input/output, test.each, edge cases, toEqual/toBeCloseTo/toThrow (arrow me). Reducer pure — logic nikaalo. Hook: renderHook, result.current, act, rerender, wrapper. Timers: vi.useFakeTimers. Hook vs component test ka faisla. act import verify.`,
  can:[`Pure functions ke table-driven tests likh sakte ho.`, `renderHook aur act se custom hook test kar sakte ho.`]},

{ i:3, slug:'rtl-philosophy-test-like-user', icon:'users', title:'React Testing Library philosophy — test like a user',
  hook:`Dukaan ka **quality check** sochiye: inspector **tarazu ke andar ke gears** nahi kholta — wo **tola hua maal** dekhta hai: "1 kilo maanga, 1 kilo mila?" **RTL ka niyam yahi hai:** "**Tumhare tests jitne user ke use jaise honge, utna zyada bharosa denge.**" User **state ka naam** nahi jaanta, wo **button dekhta, click karta, text padhta.** Test bhi **wahi** kare.`,
  points:[
    `**Guiding principle (RTL):** "The more your tests resemble the way your software is used, the more confidence they can give you." — **user kaise use karta** wahi test.`,
    `**Implementation vs behavior:** **Implementation test:** "state [[count]] 1 hua", "[[handleClick]] bula." **Behavior test:** "button dabane par **'Count: 1' dikha**." Pehla refactor par toota (naam badla), doosra tab tak chalta jab tak **user ko dikhne wala** badla nahi.`,
    `**RTL kya deta hai:** [[render]] (component DOM me), [[screen]] (queries), [[within]], [[waitFor]]/[[findBy]], [[renderHook]]. **Enzyme jaisa** [[shallow]], [[.state()]], [[.instance()]] **nahi** — wo implementation me ghusta tha. RTL **DOM par** kaam karta, component ke andar nahi.`,
    `**[[render]] aur [[screen]]:** [[render(<App />)]] ke baad [[screen.getByRole("button", {name: "Save"})]]. **[[screen]] ka istemaal karo** (destructure [[const {getByText} = render(...)]] ki jagah) — aasaan, har query ek jagah se.`,
    `**Jo user dekhe wahi dhundo:** **role** (button, heading, textbox), **label**, **text**, **alt**, **placeholder**; **test id aakhri sahara.** Ye accessibility ke saath bhi chalta — [[getByRole]] ka chalna ka matlab **a11y tree me element sahi hai.**`,
    `**Test ka naam behavior:** "shows an error when the email is invalid", "disables the button while saving". **[[test("handleSubmit works")]]** jaisa **implementation** wala naam nahi.`,
    `**Kya na karo:** [[component.state]] padhna, **internal functions mock** karna (jab zaroori nahi), **child components ko shallow render**, **CSS class se element dhundna**, [[setState]] seedha bulana. Ye sab **user se alag** hai.`,
    `**Mock kam:** **asli child components** render karo; sirf **border** mock karo (network, timers, browser APIs). **Zyada mock = test asli app jaisa nahi** — jhootha bharosa.`,
    `**Ek test, ek behavior, poora flow:** form bharo → submit → success message. **Chhote-chhote implementation steps** me nahi todna. Isse **integration jaisa bharosa** milta.`,
    `**Galtiyan:** (1) **Implementation details** test karna. (2) **Enzyme style** soch (shallow, state). (3) **Test id har jagah.** (4) **Zyada mock.** (5) **[[container.querySelector(".btn")]]** class se. (6) **Test naam implementation ka.** (7) **Ek test me kai behaviors.**`
  ],
  code:{demo:false, src:`// Component
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Add</button>
    </div>
  );
}

// KHARAB — implementation test (refactor par toot jayega, user ko kya dikha pata nahi)
// const wrapper = shallow(<Counter />);
// wrapper.find("button").simulate("click");
// expect(wrapper.state("count")).toBe(1);       // state ka naam badla to fail

// ACHHA — behavior test (user ki tarah)
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

test("shows the new count after clicking Add", async () => {
  const user = userEvent.setup();
  render(<Counter />);

  await user.click(screen.getByRole("button", { name: "Add" }));   // user ki tarah

  expect(screen.getByText("Count: 1")).toBeInTheDocument();         // jo dikhta wahi
});
// useState ko useReducer banao, naam badlo — test phir bhi pass (behavior wahi).`, note:`RTL ka niyam: test jitne user jaise, utna bharosa. Behavior (jo dikhta) test karo, implementation (state/handler naam) nahi. screen use karo; role/label/text se dhundo; mock kam.`},
  mistakes:[
    `**Implementation details** test karna (state, handler, class) aur **Enzyme-style shallow** soch rakhna. Behavior test karo: user kya dekhta aur kya karta.`,
    `**Zyada mock** aur **CSS class se element dhundna.** Asli child components render karo; sirf border (network/timer) mock; role/label/text se dhundo.`],
  quiz:[
    {q:`RTL ka guiding principle aur uska matlab?`, a:`"Tests jitne software ke use jaise, utna bharosa." Matlab user ki tarah test karo — jo dikhta aur jo user karta, na ki state/handler/class jaisi implementation.`},
    {q:`Implementation test refactor par kyun toot-te?`, a:`Wo internal naam/structure (state, method, class) par tike hote; refactor se naam badla to fail, jabki **user ko behavior wahi** — behavior test tab bhi pass.`}],
  recap:`RTL: tests jitne user jaise, bharosa utna. Behavior vs implementation. render + screen. Role/label/text/alt dhundo; testid aakhri sahara. Naam behavior ka. Shallow/state/class nahi. Mock kam (border only). Ek test ek poora behavior flow.`,
  can:[`Implementation aur behavior test ka farak udaharan se samjha sakte ho.`, `Counter jaise component ka user-style RTL test likh sakte ho.`]},

{ i:4, slug:'rtl-queries-priority', icon:'search', title:'Queries — getBy, queryBy, findBy and priority order',
  hook:`Bheed me **dost ko dhundna** ho to tum pehle **naam se pukarte ho**, phir **kapde ke rang**, aur aakhir me **"wo lamba waala"** — **sabse bharosemand tareeka pehle.** RTL queries ka bhi **priority order** hai: **role → label → placeholder → text → ... → test id.** Aur teen **prakar** (getBy, queryBy, findBy) — kaun sa kab, ye samajh liya to **aadha RTL aa gaya.**`,
  points:[
    `**Teen prakar (variants):** **[[getBy]]** — **abhi** DOM me hona chahiye; **nahi mila to error** (test fail). **[[queryBy]]** — nahi mila to **[[null]]** (gayab hone ka test). **[[findBy]]** — **async**, **intezaar karta** (Promise) jab tak mile ya timeout. **Aur [[getAllBy]]/[[queryAllBy]]/[[findAllBy]]** — kai elements.`,
    `**Kab kaun:** **Dikhna chahiye (abhi):** [[getBy]]. **Nahi dikhna chahiye:** [[queryBy]] + [[.not.toBeInTheDocument()]] ([[getBy]] se **error** aata). **Baad me dikhega (API/timer):** [[await findBy]]. **Yaad:** gayab ki jaanch = [[queryBy]]; async = [[findBy]].`,
    `**Priority order (RTL ki salaah):** **1) [[getByRole]]** (button, link, heading, textbox, checkbox + [[name]]) — **sabse pehla**, a11y tree jaisa. **2) [[getByLabelText]]** (form fields). **3) [[getByPlaceholderText]]** (kamzor). **4) [[getByText]]** (non-interactive: paragraph). **5) [[getByDisplayValue]]**. **6) [[getByAltText]]** (images). **7) [[getByTitle]]**. **8) [[getByTestId]]** (aakhri).`,
    `**[[getByRole]] ke saath [[name]]:** [[getByRole("button", { name: /save/i })]] — **accessible name** (text/aria-label) se. **Regex (case-insensitive)** text ke chhote badlav se bachata. Role ke options: [[level]] (heading), [[checked]], [[pressed]], [[expanded]], [[selected]].`,
    `**Role kaise pata karein:** HTML ke **implicit roles** — [[<button>]] = button, [[<a href>]] = link, [[<h1-h6>]] = heading, [[<input type=text>]] = textbox, [[<nav>]] = navigation. **Galat role?** to **HTML hi galat/non-semantic** ([[<div onClick>]]) — ye **a11y bug** hai jo test ne pakda.`,
    `**Debug:** [[screen.debug()]] DOM print; **[[screen.logTestingPlaygroundURL()]]** playground link dega jo **best query** suggest karta. **Error message** me available roles ki list aati — padho. **[[logRoles]]** bhi.`,
    `**Text ke matchers:** exact string ([[ "Save" ]]) **poora match**, **regex** ([[/save/i]]), ya **function.** Default **trim + whitespace collapse.** **Partial** chahiye to regex. **Jaldi toot-ta text** (tareekh, count) par dhyan.`,
    `**[[within]]:** ek **hisse ke andar** dhundo: [[within(screen.getByRole("list")).getAllByRole("listitem")]]. Jab **kai same naam** ke elements ho (do "Delete" buttons) — row/section ke andar.`,
    `**Test id kab:** jab **koi role/label/text** natural na ho (canvas, chart, third-party). [[data-testid]] **user ko nahi dikhta**, to **kam bharosa** — **aakhri** vikalp. **Production me bhi** rehta (bundle me; chaho to hata sakte).`,
    `**Galtiyan:** (1) **[[getBy]] se gayab** ki jaanch (error). (2) **async par [[getBy]]** (race, flaky) — [[findBy]]. (3) **[[getByTestId]] pehle.** (4) **[[container.querySelector]].** (5) **[[getByText]] button ke liye** (role chhod). (6) **Role aur name ke bina** [[getByRole("button")]] (kai mile → error). (7) **Exact text** jo badalta rehta. (8) [[getBy]] ko [[await]] karna (zaroorat nahi).`
  ],
  code:{demo:false, src:`import { render, screen, within } from "@testing-library/react";

render(<Dashboard />);

// Priority 1: role + accessible name
screen.getByRole("button", { name: /save/i });
screen.getByRole("heading", { level: 1, name: "Dashboard" });
screen.getByRole("checkbox", { name: /remember me/i });

// Priority 2: label (form fields)
screen.getByLabelText("Email");

// Priority 4: text (non-interactive)
screen.getByText(/welcome back/i);

// Aakhri sahara: test id
screen.getByTestId("revenue-chart");

// getBy: abhi dikhna chahiye (nahi mila -> error)
expect(screen.getByRole("alert")).toHaveTextContent("Saved");

// queryBy: gayab hona chahiye (nahi mila -> null)
expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

// findBy: baad me dikhega (API/timer) — await
expect(await screen.findByText("Loaded")).toBeInTheDocument();

// within: ek section ke andar (kai same-naam buttons)
const row = screen.getByRole("row", { name: /chai/i });
within(row).getByRole("button", { name: "Delete" });

// Debug
// screen.debug();                          // DOM print
// screen.logTestingPlaygroundURL();        // best query ka suggestion`, note:`getBy abhi dikhna chahiye, queryBy gayab ki jaanch, findBy async. Priority: role, label, text ... test id aakhri. Role me name do. within se hisse ke andar dhundo. screen.debug aur testing playground se query dhundo.`},
  mistakes:[
    `**Gayab hone ki jaanch [[getBy]] se** aur **async elements par [[getBy]].** Gayab ke liye [[queryBy]] + [[.not.toBeInTheDocument()]]; baad me aane wale ke liye [[await findBy]].`,
    `**[[getByTestId]] pehle** use karna aur [[getByRole]] me **[[name]] na dena** (kai mile → error). Priority order follow karo (role, label, text); role ke saath accessible name do.`],
  quiz:[
    {q:`getBy, queryBy aur findBy me kaun kab?`, a:`**getBy:** abhi dikhna chahiye (nahi mila to error). **queryBy:** gayab ki jaanch ([[null]] deta). **findBy:** async, intezaar karke milta ([[await]]).`},
    {q:`Query ka priority order aur getByRole pehle kyun?`, a:`Role → label → placeholder → text → display value → alt → title → test id. [[getByRole]] pehle kyunki **a11y tree/user ke nazariye** jaisa hai aur HTML semantic galat ho to test hi pakad leta.`}],
  recap:`getBy (abhi, error), queryBy (null, gayab), findBy (async), All variants. Priority: role(name) → label → placeholder → text → display → alt → title → testid. within. Regex text. screen.debug / testing playground. Test id aakhri. getBy se gayab ya async par getBy nahi.`,
  can:[`Sahi query variant (getBy/queryBy/findBy) aur priority order chun sakte ho.`, `screen.debug aur testing playground se element dhundne ki query nikaal sakte ho.`]},
];

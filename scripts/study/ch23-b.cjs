// Stage 1.6 · Chapter c1-6-3 (Frontend Testing) · topics 5-9
module.exports = [
{ i:5, slug:'user-event-interactions', icon:'pointer', title:'User interactions with user-event',
  hook:`**Nakli click** aur **asli click** me farak: nakli me sirf "click event bhej diya"; asli me **mouse upar aaya, dabaya, chhoda, focus mila.** **fireEvent** nakli click hai — ek event. **user-event** asli insaan ki tarah kaam karta: **type karte waqt har akshar par keydown, input, keyup**, click se pehle **hover aur focus.** Isliye RTL bolta hai: **user-event ko tarjeeh do.**`,
  points:[
    `**fireEvent vs userEvent:** [[fireEvent.click(btn)]] **sirf ek DOM event.** [[userEvent.click(btn)]] **poora sequence** (pointer move, mousedown, focus, mouseup, click) — **asli browser jaisa**, aur **disabled/hidden** element par click **nahi hota** (jaisa asli me). Isse **kam jhooti pass** hoti.`,
    `**Setup (v14 ka tareeka):** [[const user = userEvent.setup()]] test ke **shuru me** (render se pehle), phir [[await user.click(...)]]. **Sab calls async** ([[await]] zaroori). Purane v13 ka seedha [[userEvent.click()]] bhi chalta par **setup()** tarjeeh — version ke hisaab se **verify karo.**`,
    `**Click:** [[await user.click(el)]], [[user.dblClick]], [[user.tripleClick]] (text select), [[user.hover(el)]]/[[user.unhover]] (tooltip!), [[user.pointer(...)]] (drag jaisa).`,
    `**Type:** [[await user.type(input, "hello")]] — har akshar par events. **Pehle click/focus** apne aap. **Special keys:** [[{Enter}]], [[{Backspace}]], [[{Shift>}a{/Shift}]], [[{ArrowDown}]]. **Text ka [[{]]** literal ke liye [[{{]] likho. **[[user.clear(input)]]** pehle ka text hataye.`,
    `**Keyboard:** [[await user.keyboard("{Tab}")]], [[user.tab()]] (focus order jaanchne ke liye!), [[user.keyboard("{Escape}")]]. **Keyboard-only flow** ka test a11y ke liye bahut kaam ka: "Tab se button par jao, Enter se dabao."`,
    `**Select/checkbox/file:** [[await user.selectOptions(select, "mumbai")]], [[user.click(checkbox)]] (toggle), [[user.upload(input, file)]], [[user.deselectOptions]]. **Paste:** [[user.paste("text")]]. **Clipboard** ka behavior seema me.`,
    `**Controlled input ka type:** React me **controlled input** ([[value]]+[[onChange]]) par [[user.type]] sahi chalta — **fireEvent.change** me [[{target:{value}}]] **ek hi baar** (asli typing nahi). **Debounce** wala input ho to timers dhyan se (fake timers + [[advanceTimers]] option).`,
    `**Kab fireEvent:** jab user-event **jis event ko support nahi** karta (kuch rare events: [[scroll]], [[resize]], custom). **Default: user-event.** Aur **[[act]] warning** na aaye isliye user-event ke calls **await** karo.`,
    `**Fake timers ke saath:** [[vi.useFakeTimers()]] ho to [[userEvent.setup({ advanceTimers: vi.advanceTimersByTime })]] do, warna user-event atak sakta. **Detail version par depend — verify karo.**`,
    `**Galtiyan:** (1) **[[await]] bhoolna** (test beech me hi chal jaata, flaky). (2) **[[fireEvent]] har jagah.** (3) **[[userEvent.setup()]] render ke baad.** (4) **[[type]] se pehle [[clear]] bhoolna** (purana text jud jaata). (5) **Special key syntax galat** ([[{enter}]] vs [[{Enter}]]). (6) **Fake timers + user-event** atakna. (7) **Hidden/disabled** par click ki ummeed.`
  ],
  code:{demo:false, src:`import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SearchBox } from "./SearchBox";

test("user types a query and submits with Enter", async () => {
  const user = userEvent.setup();               // render se pehle, har test me
  const onSearch = vi.fn();
  render(<SearchBox onSearch={onSearch} />);

  const input = screen.getByRole("searchbox", { name: /search/i });
  await user.type(input, "chai{Enter}");        // har akshar + Enter

  expect(onSearch).toHaveBeenCalledWith("chai");
});

test("clear then retype", async () => {
  const user = userEvent.setup();
  render(<SearchBox onSearch={() => {}} />);
  const input = screen.getByRole("searchbox");

  await user.type(input, "tea");
  await user.clear(input);                       // purana text hatao
  await user.type(input, "coffee");
  expect(input).toHaveValue("coffee");
});

test("keyboard-only: Tab to button and press Enter", async () => {
  const user = userEvent.setup();
  const onSave = vi.fn();
  render(<form><input aria-label="Name" /><button onClick={onSave}>Save</button></form>);

  await user.tab();                              // input par focus
  await user.tab();                              // button par focus
  await user.keyboard("{Enter}");
  expect(onSave).toHaveBeenCalledTimes(1);
});

test("select option and check box", async () => {
  const user = userEvent.setup();
  render(<Filters />);
  await user.selectOptions(screen.getByRole("combobox", { name: /city/i }), "Mumbai");
  await user.click(screen.getByRole("checkbox", { name: /open now/i }));
  expect(screen.getByRole("checkbox", { name: /open now/i })).toBeChecked();
});`, note:`user-event asli insaan ki tarah poora event sequence chalata hai; hamesha await karo aur userEvent.setup() render se pehle. Keyboard-only flow ka test a11y ke liye kaam ka. Fake timers ke saath advanceTimers option; v13/v14 ke API farak ko verify karo.`},
  mistakes:[
    `**[[await]] bhoolna** aur **har jagah [[fireEvent]]** use karna. user-event ke saare calls async hain; await karo aur user-event ko default rakho.`,
    `**[[userEvent.setup()]] render ke baad** bulana aur **fake timers ke saath [[advanceTimers]] na dena.** Setup test ke shuru me; fake timers ho to option do.`],
  quiz:[
    {q:`fireEvent aur userEvent me farak? Kaun pehle?`, a:`[[fireEvent]] sirf ek DOM event; [[userEvent]] poora asli sequence (hover, focus, mousedown/up, keydown/input/keyup) aur disabled par click nahi. RTL ki salaah: **userEvent** pehle.`},
    {q:`Keyboard-only flow ka test kaise?`, a:`[[await user.tab()]] se focus order chalo, [[user.keyboard("{Enter}")]]/[[{Escape}]] se dabao, phir nateeja jaancho — a11y ke liye bahut kaam ka.`}],
  recap:`user-event > fireEvent. userEvent.setup() phir await user.click/type/clear/tab/keyboard/selectOptions/upload/hover. type me {Enter} etc. Keyboard-only flow test. Controlled input par type. Fake timers + advanceTimers. Hamesha await. fireEvent sirf jahan user-event na kare. Version verify.`,
  can:[`user-event se click, type, keyboard aur select ke tests likh sakte ho.`, `fireEvent aur userEvent ka farak aur kab kaun bata sakte ho.`]},

{ i:6, slug:'testing-async-ui', icon:'clock', title:'Testing async UI — findBy, waitFor, loading and error states',
  hook:`Chai ka order diya — **chai abhi nahi aayi**; tum **"kitne second me aayegi"** ginte baithe nahi; tum **chai aane ka intezaar** karte ho aur aate hi pi lete ho. **Async UI test** yahi hai: data **baad me** aata hai (API, timer). **Arbitrary sleep (jaise 2 second ruko)** galat — kabhi zyada dheema, kabhi kam. **findBy/waitFor** ka matlab: **"jab tak ho jaaye tab tak ruk, maximum timeout tak."**`,
  points:[
    `**Async UI ke teen halat:** **Loading** (spinner/skeleton), **Success** (data), **Error** (message). **Teeno test karo** — error/loading wali **bhoolna aam** hai aur production me wahi tootti.`,
    `**[[findBy*]]:** [[getBy]] + [[waitFor]] ka mel — **element aane tak intezaar**, phir mil jaye to return; nahi aaya to timeout par error. [[const row = await screen.findByText("Chai")]]. **Default timeout ~1000 ms** (config badalne yogya — **verify karo**). **Async me pehla vikalp.**`,
    `**[[waitFor]]:** callback ko **baar-baar chalata** jab tak wo error na phenke (ya timeout). [[await waitFor(() => expect(fn).toHaveBeenCalled())]]. **Kab:** jab **element nahi, koi aur condition** (mock call, value badli) ki jaanch ho. **Ek [[expect]]** rakho (zyada nahi — side-effect na ho).`,
    `**[[waitForElementToBeRemoved]]:** loading spinner **gayab hone** ka intezaar: [[await waitForElementToBeRemoved(() => screen.queryByText("Loading..."))]]. **Pehle spinner dikhna chahiye** (nahi to turant error) — dhyan se.`,
    `**Arbitrary sleep nahi:** [[await new Promise(r => setTimeout(r, 2000))]] **kabhi nahi.** Dheema, flaky (CI par kam machine), aur **bekaar intezaar.** Condition par ruko, **time par nahi.**`,
    `**Loading → data ka pura flow:** (1) [[render]]. (2) [[expect(screen.getByRole("progressbar"))]] ya "Loading". (3) [[await screen.findByRole("list")]]. (4) data ke items. **Loading state tab dikhta jab mock response abhi na aaya** — MSW me [[delay()]] se.`,
    `**Error state ka test:** mock ko **fail** karao (500 / network error) → [[await screen.findByRole("alert")]] → message **aur Retry button** jaancho → [[user.click(retry)]] → **success** ho. **Ye path asli users ko sabse zyada marta.**`,
    `**Empty state:** data **khaali list** → "Koi item nahi" message. **Loading/Error/Empty/Success — chaaron.**`,
    `**Unmount ke baad update:** component hata aur promise baad me resolve hua → purani warning. **Cleanup/abort** sahi ho (useEffect me [[AbortController]]). Test ke baad pending requests [[server.resetHandlers]] / cleanup se saaf.`,
    `**[[act]] warnings:** "not wrapped in act(...)" aati jab **test ke baad state update** hui. **Samadhan:** **await findBy/waitFor** se update ka intezaar, **[[act]] khud lagane se pehle** dekho ki test sahi se ruka ya nahi.`,
    `**Galtiyan:** (1) **[[getBy]] async par** (turant error). (2) **Arbitrary sleep.** (3) **Loading/error test na likhna.** (4) **[[waitFor]] me kai expects/side-effects.** (5) **[[waitFor]] ke andar [[userEvent]].** (6) **[[await]] bhoolna.** (7) **Spinner pehle dikha nahi** ([[waitForElementToBeRemoved]] error). (8) **Timeout bahut chhota/bada** bina soche.`
  ],
  code:{demo:false, src:`import { render, screen, waitFor, waitForElementToBeRemoved } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { server } from "../test/server";
import { http, HttpResponse, delay } from "msw";
import { Menu } from "./Menu";

test("loading -> success", async () => {
  server.use(http.get("/api/menu", async () => {
    await delay(100);                                  // loading state dikhne ke liye
    return HttpResponse.json([{ id: 1, name: "Chai" }]);
  }));
  render(<Menu />);

  expect(screen.getByText(/loading/i)).toBeInTheDocument();          // abhi loading
  expect(await screen.findByText("Chai")).toBeInTheDocument();        // findBy = intezaar
  expect(screen.queryByText(/loading/i)).not.toBeInTheDocument();     // spinner gaya
});

test("spinner ke gayab hone ka intezaar", async () => {
  render(<Menu />);
  await waitForElementToBeRemoved(() => screen.queryByText(/loading/i));
});

test("error -> retry -> success", async () => {
  const user = userEvent.setup();
  server.use(http.get("/api/menu", () => new HttpResponse(null, { status: 500 })));
  render(<Menu />);

  expect(await screen.findByRole("alert")).toHaveTextContent(/kuch galat/i);

  server.use(http.get("/api/menu", () => HttpResponse.json([{ id: 1, name: "Chai" }])));
  await user.click(screen.getByRole("button", { name: /retry/i }));
  expect(await screen.findByText("Chai")).toBeInTheDocument();
});

test("empty state", async () => {
  server.use(http.get("/api/menu", () => HttpResponse.json([])));
  render(<Menu />);
  expect(await screen.findByText(/koi item nahi/i)).toBeInTheDocument();
});

// waitFor: jab element nahi, koi aur condition ho
// await waitFor(() => expect(onLoaded).toHaveBeenCalledTimes(1));`, note:`Async me getBy nahi, findBy ya waitFor; arbitrary sleep kabhi nahi. Loading, success, error aur empty chaaron halat test karo. MSW ka delay loading state dikhane me kaam aata hai. MSW v2 syntax (http, HttpResponse, delay) version par depend — verify karo.`},
  mistakes:[
    `**Arbitrary sleep** ya **async par [[getBy]]** use karna. Condition par ruko: [[await findBy]] ya [[waitFor]]; time par nahi.`,
    `**Loading, error, empty states ka test na likhna** aur **[[waitFor]] me kai expects/side-effects** daalna. Chaaron halat test karo; waitFor me ek saaf condition.`],
  quiz:[
    {q:`findBy, waitFor aur waitForElementToBeRemoved kab?`, a:`**findBy:** element baad me aayega. **waitFor:** koi aur condition (mock call, value) ka intezaar. **waitForElementToBeRemoved:** spinner/element gayab hone ka intezaar (pehle dikhna chahiye).`},
    {q:`Arbitrary sleep kyun galat?`, a:`Time par tika — kabhi zyada dheema, kabhi kam (CI machine par flaky). Condition par intezaar karo, jo ho jaate hi aage badh jaata.`}],
  recap:`Async: loading/success/error/empty chaaron test. findBy (element), waitFor (condition, ek expect), waitForElementToBeRemoved. Sleep nahi. MSW delay se loading. Error → retry → success flow. act warning = await sahi se. getBy async par nahi. MSW v2 syntax verify.`,
  can:[`Loading, success, error aur empty states ke async tests likh sakte ho.`, `findBy aur waitFor me sahi chunav kar sakte ho.`]},

{ i:7, slug:'mocking-vitest-msw', icon:'swap', title:'Mocking — vi.fn, module mocks, fetch mocking with MSW',
  hook:`Film ki shooting me **asli sher** nahi, **nakli sher (stuntman/CGI)** hota hai — **safe, control me, baar-baar same.** **Mocking** bhi wahi: **asli API, asli database, asli timer** ki jagah **nakli** jo tumhare control me ho. **Par:** zyada nakli ho gaya to **film asli nahi** lagegi. Niyam: **sirf "seema" (border) mock karo** — network, timer, browser APIs — **tumhara apna code nahi.**`,
  points:[
    `**Mock kyun:** (1) **Tez** (network ka intezaar nahi). (2) **Bharosemand** (API down ho to test na toote). (3) **Control** (error, slow, empty banao). (4) **Side-effect nahi** (asli email/payment). **Par** zyada mock = **asli app se door.**`,
    `**[[vi.fn()]]:** **nakli function** jo **yaad rakhta** kitni baar, kin arguments se bulaya. [[const onSave = vi.fn()]]; [[expect(onSave).toHaveBeenCalledWith({name:"A"})]], [[toHaveBeenCalledTimes(1)]]. Props me callbacks ke liye. [[mockReturnValue]], [[mockResolvedValue]], [[mockImplementation]].`,
    `**[[vi.spyOn]]:** **asli method ko dekhna/badalna**: [[vi.spyOn(console, "error").mockImplementation(() => {})]], [[vi.spyOn(Math, "random").mockReturnValue(0.5)]]. Test ke baad [[mockRestore()]] / [[vi.restoreAllMocks()]] — warna doosre tests me laga rahta.`,
    `**Module mock — [[vi.mock]]:** poora module badal do: [[vi.mock("./api", () => ({ getUser: vi.fn() }))]]. **Hoisting:** [[vi.mock]] file ke **upar** chala jaata (imports se pehle) — andar ke variables ke liye [[vi.hoisted]]. **Sirf zaroori jagah** (analytics, payment SDK, [[next/navigation]]). **Apne hi components mock** karna **galat.**`,
    `**Fetch mock karne ke tareeke:** (1) [[global.fetch = vi.fn()]] — **seedha**, par har test me response banana aur **fetch ke detail** (url, headers) sab tumhe. (2) **MSW** — **network layer par** nakli server. **MSW behtar** (aage).`,
    `**MSW (Mock Service Worker):** **asli network request ko intercept** karke nakli response deta. **Tumhara code [[fetch]]/[[axios]] jaise asli bulata** — mock **chhupa rahta.** Node me [[setupServer]] (tests), browser me service worker (dev). **Ek baar handlers likho, tests aur Storybook dono me.**`,
    `**MSW setup (v2 syntax — verify karo):** [[import { http, HttpResponse } from "msw"]]; handlers: [[http.get("/api/menu", () => HttpResponse.json([...]))]]; [[import { setupServer } from "msw/node"]]; [[export const server = setupServer(...handlers)]]. **setup.ts:** [[beforeAll(() => server.listen({ onUnhandledRequest: "error" }))]], [[afterEach(() => server.resetHandlers())]], [[afterAll(() => server.close())]].`,
    `**[[onUnhandledRequest: "error"]]:** jo request **handler ke bina** gayi use **test fail** karao — **chhupe network calls** pakde jaate. **Bahut kaam ki setting.**`,
    `**Test me handler badalna:** [[server.use(http.get("/api/menu", () => new HttpResponse(null, {status: 500})))]] — **sirf us test ke liye** error/empty/slow. [[afterEach resetHandlers]] se wapas default. **POST ka body** padhna: [[await request.json()]].`,
    `**Mock kab nahi:** apne **components, hooks, utilities** (unhe asli chalao). **Router/Context** (asli provider se — custom render). **Date/Timers:** [[vi.useFakeTimers()]]/[[vi.setSystemTime]] — **zaroorat par.** **Mock jitna kam, utna bharosa.**`,
    `**Galtiyan:** (1) **Apne hi components/hooks mock.** (2) **[[fetch]] ko har test me haath se mock** (detail dohrana). (3) **[[onUnhandledRequest]] nahi** (chhupi calls). (4) **[[resetHandlers]]/[[restoreAllMocks]] bhoolna** (tests ek-doosre me leak). (5) **[[vi.mock]] ke andar bahari variable** (hoisting). (6) **Mock ka dher** — asli kuch nahi bacha. (7) **Mock aur asli API ka contract alag ho gaya** — type/schema share. (8) **MSW v1 vs v2 syntax** milana.`
  ],
  code:{demo:false, src:`// vi.fn — callback prop
const onSave = vi.fn();
render(<Form onSave={onSave} />);
await user.click(screen.getByRole("button", { name: /save/i }));
expect(onSave).toHaveBeenCalledWith({ name: "Chai" });

// vi.spyOn — asli method (console.error chup karna) — baad me restore
const spy = vi.spyOn(console, "error").mockImplementation(() => {});
// ... test ...
spy.mockRestore();

// Module mock — sirf border (analytics SDK)
vi.mock("../lib/analytics", () => ({ track: vi.fn() }));

// ---------- MSW (v2 syntax; version verify karo) ----------
// src/test/handlers.ts
import { http, HttpResponse } from "msw";
export const handlers = [
  http.get("/api/menu", () => HttpResponse.json([{ id: 1, name: "Chai", price: 20 }])),
  http.post("/api/orders", async ({ request }) => {
    const body = await request.json();
    return HttpResponse.json({ id: 99, ...body }, { status: 201 });
  }),
];

// src/test/server.ts
import { setupServer } from "msw/node";
import { handlers } from "./handlers";
export const server = setupServer(...handlers);

// src/test/setup.ts
import "@testing-library/jest-dom/vitest";
import { server } from "./server";
beforeAll(() => server.listen({ onUnhandledRequest: "error" }));   // chhupi calls pakdo
afterEach(() => server.resetHandlers());                            // test-wale override hatao
afterAll(() => server.close());

// Kisi test me error banana
// server.use(http.get("/api/menu", () => new HttpResponse(null, { status: 500 })));`, note:`Sirf border mock karo (network, timers, third-party SDK), apna code nahi. MSW network layer par intercept karta hai, to code asli fetch jaisa chalta. onUnhandledRequest error chhupi calls pakadta hai. MSW v2 syntax aur imports version par depend — verify karo.`},
  mistakes:[
    `**Apne hi components/hooks ko mock** karna aur **mocks ka dher** lagana. Sirf border (network, timers, third-party SDK) mock; baaki asli.`,
    `**[[onUnhandledRequest]] na lagana** aur **[[resetHandlers]]/[[restoreAllMocks]] bhoolna.** Chhupi calls pakdo, test ke baad override/mocks saaf karo taaki tests ek-doosre me leak na hon.`],
  quiz:[
    {q:`MSW seedha fetch mock karne se behtar kyun?`, a:`MSW **network layer** par intercept karta — tumhara code asli [[fetch]]/[[axios]] bulata, mock chhupa; ek hi handlers tests aur Storybook me; [[onUnhandledRequest: "error"]] se chhupi calls pakde.`},
    {q:`Kya mock karna chahiye aur kya nahi?`, a:`**Karo:** network, timers, third-party SDK, browser APIs (border). **Nahi:** apne components/hooks/utilities, Router/Context (asli provider). Zyada mock = asli app se door, jhootha bharosa.`}],
  recap:`vi.fn (nakli function, calledWith), vi.spyOn (restore), vi.mock (module, hoisting, sirf border). MSW: http/HttpResponse, setupServer, listen onUnhandledRequest error, resetHandlers, server.use override. Apna code mock nahi. Contract sync. MSW v2 syntax verify.`,
  can:[`vi.fn, spyOn aur module mock sahi jagah use kar sakte ho.`, `MSW se network ko mock karke success/error/slow tests bana sakte ho.`]},

{ i:8, slug:'testing-forms-validation-a11y', icon:'clipboard', title:'Testing forms, validation and accessibility',
  hook:`Form **dukaan ka counter** hai — yahan **paisa ya sauda galat** hua to nuksaan seedha. Form ke test me **teen cheezein:** **(1) kaam karta hai?** (bharo → submit → success), **(2) galti par sahi message?** (validation), **(3) sab ke liye?** (label, keyboard, screen reader). **Error ka message dikhna kaafi nahi — "announce" bhi hona chahiye** (screen reader ko bataya jaaye).`,
  points:[
    `**Happy path:** fields **label se dhundo** ([[getByLabelText("Email")]]), **bharo** ([[user.type]]), **submit** ([[user.click(getByRole("button", {name:"Sign up"}))]]), **nateeja** jaancho (success message ya [[onSubmit]] ko sahi data). **Ek flow ek test.**`,
    `**Validation ka test:** **galat input** → **error message dikhna** ([[findByText]]/[[findByRole("alert")]]). **Boundary:** khaali, bahut chhota/bada, galat format (email), match nahi (password confirm). **[[onSubmit]] nahi bulana chahiye** ([[expect(onSubmit).not.toHaveBeenCalled()]]).`,
    `**Error ka a11y:** error element par [[role="alert"]] ya [[aria-live]] — screen reader **turant bole.** Field par [[aria-invalid="true"]] aur [[aria-describedby]] (error ke id se). Test: [[expect(email).toBeInvalid()]] (jest-dom), [[expect(email).toHaveAccessibleDescription("Sahi email likho")]]. **Rang ke bharose nahi** — text bhi.`,
    `**Label ke bina field:** [[getByLabelText]] **fail** hoga — **ye hi a11y bug pakadna hai.** Placeholder ko label maanna galat. **Test ka chalna = label sahi.**`,
    `**Required/disabled/loading:** submit ke dauran **button disabled** ([[toBeDisabled]]) aur **double submit nahi.** Server error ([[500]]) par **form ka data bacha** aur message dikha. **Success par** form reset/redirect.`,
    `**Keyboard flow:** [[user.tab()]] se field-to-field, **Enter se submit**, **Escape**. **Focus error par jaye** (pehle galat field par) — kai achhe forms me. [[expect(email).toHaveFocus()]].`,
    `**Libraries ke saath (React Hook Form / Formik / Zod):** **library ko test mat karo**, **tumhara form kaise behave kare** wo. Validation **async** hoti (mode onBlur/onChange) — [[await findBy]]. **Zod schema** ka **alag unit test** (pure) — aur form me integration ka ek.`,
    `**[[jest-axe]]/[[vitest-axe]] se automated a11y:** [[const { container } = render(<Form />)]]; [[expect(await axe(container)).toHaveNoViolations()]]. **Sirf kuch hissa** pakadta (contrast jsdom me nahi) — haath se keyboard/screen reader bhi. Package/matcher setup **verify karo.**`,
    `**Kya na karo:** form library ke andar ka state test, **har field ka alag test** (ek flow me), **class se error dhundna.** **Select/checkbox/radio/date** ke liye bhi user-ki-tarah ([[selectOptions]], [[click]]).`,
    `**Galtiyan:** (1) **Error ki jaanch sirf text**, [[role="alert"]]/[[aria-invalid]] nahi. (2) **[[onSubmit]] nahi bulana** ki jaanch bhoolna. (3) **Placeholder se field dhundna.** (4) **Async validation par [[getBy]].** (5) **Sirf happy path.** (6) **Server error path** na likhna. (7) **axe ko poora a11y maan lena.** (8) **Library internal test.**`
  ],
  code:{demo:false, src:`import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SignupForm } from "./SignupForm";

test("successful signup submits the form data", async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<SignupForm onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText("Email"), "a@b.com");        // label se
  await user.type(screen.getByLabelText("Password"), "secret123");
  await user.click(screen.getByRole("button", { name: /sign up/i }));

  expect(onSubmit).toHaveBeenCalledWith({ email: "a@b.com", password: "secret123" });
});

test("invalid email shows an announced error and does not submit", async () => {
  const user = userEvent.setup();
  const onSubmit = vi.fn();
  render(<SignupForm onSubmit={onSubmit} />);

  const email = screen.getByLabelText("Email");
  await user.type(email, "not-an-email");
  await user.click(screen.getByRole("button", { name: /sign up/i }));

  const alert = await screen.findByRole("alert");                    // announce hona
  expect(alert).toHaveTextContent(/sahi email/i);
  expect(email).toBeInvalid();                                       // aria-invalid
  expect(email).toHaveAccessibleDescription(/sahi email/i);          // aria-describedby
  expect(onSubmit).not.toHaveBeenCalled();
});

test("button is disabled while submitting (no double submit)", async () => {
  const user = userEvent.setup();
  render(<SignupForm onSubmit={() => new Promise(() => {})} />);
  await user.type(screen.getByLabelText("Email"), "a@b.com");
  await user.type(screen.getByLabelText("Password"), "secret123");
  await user.click(screen.getByRole("button", { name: /sign up/i }));
  expect(screen.getByRole("button", { name: /sign up|saving/i })).toBeDisabled();
});

// Automated a11y (jest-axe/vitest-axe; setup verify karo):
// const { container } = render(<SignupForm onSubmit={() => {}} />);
// expect(await axe(container)).toHaveNoViolations();`, note:`Form tests: happy path, validation (error + not submitted), error announce (role=alert, aria-invalid, aria-describedby), disabled during submit. Label se field dhundna a11y bhi jaanchta hai. axe sirf hissa pakadta; keyboard/screen reader haath se. Package setup verify karo.`},
  mistakes:[
    `**Error ka sirf text jaanchna** (announce/aria nahi) aur **[[onSubmit]] nahi bulana** ki jaanch bhoolna. [[role="alert"]], [[toBeInvalid]], [[toHaveAccessibleDescription]] aur [[not.toHaveBeenCalled]] bhi jaancho.`,
    `**Placeholder se field dhundna** aur **sirf happy path** likhna. Label se dhundo (a11y bhi test); validation, server error aur disabled-during-submit paths bhi.`],
  quiz:[
    {q:`Form validation ke test me kya-kya jaanchna chahiye?`, a:`Galat input par **error dikhna** (aur [[role="alert"]]/[[aria-invalid]]/[[aria-describedby]]), **[[onSubmit]] nahi bulana**, boundary cases (khaali, format), aur sahi data par success; submit ke dauran button disabled.`},
    {q:`Test se a11y kaise jaanchte hain? Seema?`, a:`Label se field dhundna, error ka announce, keyboard flow, aur axe ([[toHaveNoViolations]]). Par axe sirf hissa pakadta (jsdom me contrast nahi) — haath se keyboard/screen reader bhi.`}],
  recap:`Form test: happy path (label se), validation (error + not submitted), error a11y (role=alert, aria-invalid/describedby), disabled during submit, server error, keyboard/focus. Library internals nahi. Zod schema alag unit test. axe sirf hissa. Async validation par findBy.`,
  can:[`Signup/login form ka happy path, validation aur a11y test likh sakte ho.`, `Error announce hone ke liye role/aria attributes jaanch sakte ho.`]},

{ i:9, slug:'testing-router-context-custom-render', icon:'wrench', title:'Testing React Router and context providers with custom render',
  hook:`Kai components **akele nahi chalte** — wo **Router, Theme, Auth, Query Client** jaise **providers ke andar** chalte hain. Jaise **ATM card bina machine ke** kaam nahi karta. Test me har baar [[<MemoryRouter><AuthProvider><ThemeProvider>...]] likhna **dohrav** hai. Hal: **ek "custom render" function** jo **sab providers ke saath** render kare — **ek baar likho, har test me use.**`,
  points:[
    `**Samasya:** component [[useNavigate()]] / [[useContext]] / [[useQuery]] use kare to **bina provider** ke error ("useNavigate() may be used only in the context of a Router"). Har test me wrapper dohrana **kachra.**`,
    `**Custom render ka vichaar:** ek helper [[renderWithProviders(ui, options)]] jo [[render(ui, { wrapper: AllProviders })]] chalaye. **Wrapper** = sab providers lapete hue. Tests me [[render]] ki jagah ye. **Saari "setup ki jhanjhat" ek jagah.**`,
    `**Router ke liye:** **[[MemoryRouter]]** (browser URL nahi, memory me) — [[initialEntries={["/orders/5"]}]] se **kisi bhi URL** par shuru. React Router ke **data routers** ke liye [[createMemoryRouter(routes, { initialEntries })]] + [[<RouterProvider router={...}>]] — **loaders/actions** ke saath. Version ke hisaab se **verify karo.**`,
    `**Routes ke saath poora test:** [[<MemoryRouter initialEntries={["/"]}><App /></MemoryRouter>]] → link par click → **naya page dikhna** ([[findByRole("heading", {name:"Orders"})]]). **URL ka jaanch:** current location dikhane wala chhota helper component ya [[router.state.location.pathname]] (data router).`,
    `**Route params/params wala component:** [[<Routes><Route path="/orders/:id" element={<Order />} /></Routes>]] ko [[MemoryRouter initialEntries={["/orders/5"]}]] me. Sirf [[<Order />]] render karoge to [[useParams()]] khaali.`,
    `**Context providers:** **asli provider** chalao ([[AuthProvider]]) — aur **test ke liye initial value** do ([[user={{name:"Raj"}}]]). **Context ko mock mat karo** jab provider aasaan ho. **Custom render me options:** [[renderWithProviders(ui, { user: null })]] se logged-out bhi.`,
    `**TanStack Query ke liye:** har test me **naya [[QueryClient]]** ([[retry: false]], [[gcTime: 0]] — naam version ke hisaab se **verify karo**) — warna **cache tests ke beech leak** aur retry se test **dheema/flaky.** [[QueryClientProvider]] wrapper me.`,
    `**Redux/Zustand:** Redux me [[configureStore({ reducer, preloadedState })]] **har test me naya store** + [[<Provider store>]]. Zustand me store **reset** ([[beforeEach]]) ya mock. **Naya store har test = isolation.**`,
    `**Custom render ka dhaancha:** ek [[test-utils.tsx]]: [[AllProviders]] component; [[renderWithProviders]]; ant me [[export * from "@testing-library/react"]] aur [[export { renderWithProviders as render }]] — taaki tests me **import ek hi jagah** se. (Yaad: [[userEvent]] alag.) **Hook ke liye** [[renderHook(..., { wrapper })]].`,
    `**Galtiyan:** (1) **Har test me providers dohrana.** (2) **Alag testing mein [[QueryClient]] shared** (cache leak, retry se dheema). (3) **[[MemoryRouter]] ki jagah [[BrowserRouter]]** (asli URL, tests ek-doosre par asar). (4) **[[Routes]] ke bina params** wala component render. (5) **Context/Router mock** jab asli aasaan ho. (6) **Redux store shared** (state leak). (7) **Data router aur [[MemoryRouter]] milana** (loader nahi chalte).`
  ],
  code:{demo:false, src:`// src/test/test-utils.tsx
import { render, type RenderOptions } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "../auth/AuthProvider";
import type { ReactElement, ReactNode } from "react";

type Options = Omit<RenderOptions, "wrapper"> & {
  route?: string;
  user?: { name: string } | null;
};

export function renderWithProviders(ui: ReactElement, { route = "/", user = null, ...rest }: Options = {}) {
  // har test ke liye naya client: cache leak nahi, retry nahi
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });

  function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={client}>
        <AuthProvider initialUser={user}>
          <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
        </AuthProvider>
      </QueryClientProvider>
    );
  }
  return render(ui, { wrapper: Wrapper, ...rest });
}

export * from "@testing-library/react";

// Test me
import { renderWithProviders, screen } from "../test/test-utils";
import userEvent from "@testing-library/user-event";

test("logged-in user sees orders page after clicking link", async () => {
  const user = userEvent.setup();
  renderWithProviders(<App />, { route: "/", user: { name: "Raj" } });

  await user.click(screen.getByRole("link", { name: /orders/i }));
  expect(await screen.findByRole("heading", { name: /orders/i })).toBeInTheDocument();
});

test("param route", () => {
  renderWithProviders(
    <Routes><Route path="/orders/:id" element={<Order />} /></Routes>,
    { route: "/orders/5" }
  );
  expect(screen.getByText(/order #5/i)).toBeInTheDocument();
});`, note:`Custom render sab providers (Router, Auth, Query) ek jagah lapetta hai. Har test me naya QueryClient/store taaki state leak na ho. MemoryRouter se kisi bhi URL par shuru karo; data routers ke liye createMemoryRouter. Option names aur router APIs version par depend — verify karo.`},
  mistakes:[
    `**Har test me providers dohrana** aur **QueryClient/Redux store sab tests me shared** rakhna (cache/state leak, retry se dheema). Custom render banao aur har test me naya client/store do.`,
    `**[[BrowserRouter]] test me** use karna aur **params wale component ko [[Routes]] ke bina** render karna. [[MemoryRouter]] + [[Routes/Route]] me render karo; data router ke liye [[createMemoryRouter]].`],
  quiz:[
    {q:`Custom render kya hai aur kyun?`, a:`Ek helper jo [[render]] ko sab providers (Router, Auth, Query, Theme) ke wrapper ke saath chalata. Har test me dohrana nahi padta; initial values (route, user) option se milti; ek jagah badlav.`},
    {q:`Router wale component ka test kaise?`, a:`[[MemoryRouter initialEntries]] me URL do (params ke liye [[Routes/Route]] me render), link click karke naya page [[findBy]] se jaancho; data router me [[createMemoryRouter]] + [[RouterProvider]].`}],
  recap:`Custom render = wrapper me sab providers (test-utils.tsx). MemoryRouter initialEntries; params ke liye Routes/Route; data router: createMemoryRouter. Context: asli provider + initial value. TanStack: naya QueryClient har test (retry false). Redux: naya store. Export * from RTL. Mock kam. Version verify.`,
  can:[`test-utils me renderWithProviders bana sakte ho (Router + Query + Auth).`, `Route params aur navigation wale components ka test likh sakte ho.`]},
];

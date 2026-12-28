// Stage 2.3 · Chapter c2-3-1 · topics 8-11
module.exports = [
{ i:8, slug:'code-coverage-istanbul-thresholds', icon:'scan', title:'Code coverage — Istanbul/nyc, coverage thresholds, what to skip',
  hook:`Paper ke baad teacher **kitab ke kitne panne** tumne **padhe** wo gin leta: **"80% kitab padhi."** Par **padha** matlab **samjha** nahi. **Code coverage** wahi ginti hai: tests ne **code ki kitni lines/branches chalayi.** **Bina chale** hissa **bilkul bina jaanch** ka hai. Par **chalna ≠ jaanchna**, isliye **coverage lakshya nahi, sirf sanket** hai.`,
  points:[
    `**Coverage kya naapta hai:** tests chalte waqt **kaun si lines chali.** Report batati **kaun si lines/branches kabhi nahi chali** (**bina jaanch ke hissa**). Ye **ek surakshit raasta dikhane wala** aujaar hai: **kahan test likhna baaki.** Ye **batata nahi** ki **jo chala wo sahi jaancha gaya.**`,
    `**Chaar naap:** **Statements** (kitne code statements chale), **Branches** ([[if/else]], [[? :]], [[&&]] ke **dono raste**), **Functions** (kitne function bulaye gaye), **Lines** (kitni lines). **Branches sabse kaam ka**: [[if]] ka **sirf ek raasta** test hua to **line** chali dikhti par **doosra raasta** bina jaanch ka.`,
    `**Istanbul/nyc aur v8:** **Istanbul** coverage ka mashhoor aujaar (**code me gintiyan jod** kar); **nyc** uska **command-line** roop (Mocha jaise ke liye). **Jest me Istanbul built-in** hai ([[--coverage]]); **v8** (Node ka apna) bhi **vikalp** ([[coverageProvider: 'v8']], **verify karo** farak). **Vitest** me [[@vitest/coverage-v8]] ya istanbul.`,
    `**Chalana:** [[npx jest --coverage]]. Table me **file-wise** % aur **Uncovered Line #s.** **HTML report** ([[coverageReporters: ['html']]], [[coverage/index.html]]) browser me **lal-hari lines** dikhata. **Kaun si line chhooti** seedha dikhta.`,
    `**Thresholds (seema):** [[coverageThreshold: { global: { statements: 80, branches: 70 } }]]. Coverage **seema se neeche** to **Jest fail** (CI laal). **Ghatne se rokta.** **Zyada ooncha na rakho** (90%+ par log **bekaar tests** likhne lagte). **Naya code** par zyada, **purane** par dheere badhao.`,
    `**Kya chhodein (exclude):** [[collectCoverageFrom]] me **sirf apna src**: **tests, config, generated code, bina logic ke [[index.js]]** (sirf re-export), **seeders, migrations.** [[/* istanbul ignore next */]] **bahut kam, wajah ke saath.** **Jo chhoda wo chhupao mat**, **sochkar** chhodo.`,
    `**100% ka bhram:** 100% coverage ka matlab **har line chali**, **sahi jaanchi** nahi. Ek test **bina [[expect]]** ke bhi **line chala deta.** Isliye **coverage + achhe assertions**. **Lakshya** "coverage badhana" nahi, **"zaroori vyavhar ka bharosa."** Goodhart ka niyam: **naap lakshya bana to bekaar.**`,
    `**Achha upyog:** (1) **Report dekho**: kaun se **raaste** (error handling, edge case) **bina test** hain. (2) **Naye PR** me **coverage na ghate.** (3) **Branch coverage** par dhyan. (4) **Mutation testing** (Stryker, **verify karo**) **asli test ki gunvatta** jaanchta: code me **chhota galat badlav** karke dekhta tests **fail** hote ya nahi.`,
    `**Galtiyan:** (1) **100% ko lakshya** banana. (2) **Bina assertion ke tests** coverage ke liye. (3) **Sirf lines dekhna, branches nahi.** (4) **Generated/config files** gin lena. (5) **Threshold bahut ooncha/kam.** (6) **Coverage ko bug-free ka saboot** maanna.`
  ],
  code:{demo:false, src:`// jest.config.js
module.exports = {
  testEnvironment: 'node',
  collectCoverageFrom: ['src/**/*.js', '!src/**/index.js', '!src/**/*.test.js'],
  coverageThreshold: { global: { statements: 80, branches: 70, functions: 80, lines: 80 } },
  coverageReporters: ['text', 'html'],           // terminal table + coverage/index.html
};

// src/price.js
function discount(price, code) {
  if (price < 0) throw new Error('price galat');
  if (code === 'SAVE10') return price * 0.9;
  if (code === 'SAVE50') return price * 0.5;     // is branch ka koi test nahi
  return price;
}
function neverCalled() { return 'oops'; }       // ye function kabhi nahi bulaya
module.exports = { discount, neverCalled };

// src/price.test.js
const { discount } = require('./price');
test('SAVE10', () => expect(discount(100, 'SAVE10')).toBe(90));
test('koi code nahi', () => expect(discount(100)).toBe(100));
test('negative', () => expect(() => discount(-1)).toThrow());

// npx jest --coverage  ->  statements 77.77%, branches 83.33%, functions 50%
// Jest: Coverage for statements (77.77%) does not meet "global" threshold (80%)   (run fail)`, note:`SAVE50 branch aur neverCalled function bina test ke. Line SAVE50 wali chali dikhti par branch nahi. Threshold ke neeche hone par Jest fail.`},
  mistakes:[
    `**100% coverage ko lakshya banana.** Log bina assertion ke bekaar tests likhte; coverage sirf sanket hai, achhe assertions asli cheez.`,
    `**Sirf lines dekhna, branches nahi.** if ka ek hi raasta test hua to line chali dikhti par doosra raasta bina jaanch; branch coverage dekho.`],
  quiz:[
    {q:`Branch coverage line coverage se zyada kaam ka kyun hai?`, a:`Ek [[if]] line **chali** dikh sakti jabki uska **doosra raasta (else)** kabhi nahi chala. **Branch coverage dono raaste** ginta, to **bina jaanch ke raaste** pakadta.`},
    {q:`100% coverage ka matlab code bug-free kyun nahi?`, a:`Coverage sirf **line chali** ginta, **sahi jaanchi** nahi. Bina [[expect]] ka test bhi line chala deta. Isliye achhe assertions zaroori.`}],
  recap:`Coverage batata tests ne kaun si lines/branches chalayi, ye bina-jaanch hisse dikhane wala sanket hai. Statements, branches, functions, lines; branches sabse kaam ka. Jest me Istanbul built-in (--coverage), v8 vikalp. Thresholds ghatne se rokte, par bahut ooncha na rakho. Sirf apna src gino, generated/config chhodo. Coverage bug-free ka saboot nahi.`,
  can:[`Jest me coverage report aur threshold lagakar uncovered lines dhoondh sakte ho.`, `Samajh sakte ho ki 100% coverage lakshya kyun nahi hona chahiye.`]},

{ i:9, slug:'tdd-red-green-refactor', icon:'rotate', title:'TDD — test-first approach, red-green-refactor cycle',
  hook:`Darzi pehle **naap lete**, phir kapda kaatta. **Pehle likhta** ki "chaati 38 inch honi chahiye", phir **banata**, phir **naap kar dekhta.** TDD me bhi **pehle test (naap)** likhte, phir **code (kapda).** Pehle **test fail** hota (laal), phir **code se pass** (hara), phir **saaf** (refactor). **Chhote-chhote kadam**, har kadam par **bharosa.**`,
  points:[
    `**TDD kya hai:** **Test-Driven Development.** Pehle **test**, phir **code.** **Aisa nahi:** pehle poora code, baad me test. **Aisa:** **ek chhota test** likho jo **abhi fail** hoga, phir **utna hi code** likho ki pass ho, phir **saaf** karo. Phir **agla chhota test.**`,
    `**Red-Green-Refactor chakra:** (1) **RED:** **fail hone wala test** likho (**sach me fail hota dekho**, warna test hi bekaar). (2) **GREEN:** **sabse chhota, seedha code** jo test pass kare (**sundar nahi**, bas pass). (3) **REFACTOR:** ab **code saaf** karo; **tests hare rehne chahiye.** Phir **dobara RED.** Ek chakra **kuch minute** ka.`,
    `**Red kyun dekhna zaroori:** agar test **bina code ke bhi pass** ho gaya to test **kuch jaanchta hi nahi.** Laal dekhna **saabit** karta ki test **asli kaam ka.** Aur **galat wajah** se fail na ho (jaise [[Cannot find module]]) ye bhi dekho; **sahi wajah** (galat natija) se fail ho.`,
    `**Chhote kadam (baby steps):** **ek baar me ek niyam.** Eg: password: (1) 8 se chhota kamzor. (2) bada akshar chahiye. (3) ank chahiye. **Har niyam ka alag test** aur **alag chhota code.** Bade kadam par **kahan galti** pata nahi chalta.`,
    `**Faayde:** (1) **Design behtar**: pehle **function ka istemaal** sochna padta (aasaan interface). (2) **Pura code test hua** (coverage khud). (3) **Refactor ka bharosa.** (4) **Kam debugging.** (5) **Chalti-phirti documentation**: tests dikhate function **kaise chalta.** Khaas kar **business logic, validation, utilities** me.`,
    `**Nuksan/seema:** (1) **Shuru me dheema** lagta, seekhna padta. (2) **UI/design explore** karte waqt (kya banana pata hi nahi) mushkil; pehle **spike** (khoj ka throwaway code), phir TDD. (3) **Galat/zyada mocks** se test **tareeke se jud** jaate. (4) **Dharm nahi**: har line TDD **zaroori nahi.** **Jahan kaam aaye wahan.**`,
    `**Bug fix me TDD:** **bug mila** to pehle **ek test likho jo bug dikhaye (RED)**, phir **fix karo (GREEN).** Isse **wahi bug dobara nahi** aata (**regression test**). **Sabse aasaan aur faaydemand** tareeka TDD seekhne ka.`,
    `**TDD vs baad me test:** **test-after** me tests **code ki sahulat** se likhe jaate (**jo code karta wahi jaancha**), **test-first** me **zaroorat** se. Dono se **kuch** na hone se behtar; par **test-first design** aur **vyavhar-kendrit** tests deta. **Team me ek hi niyam** tay karo.`,
    `**Galtiyan:** (1) **Red dekhe bina** code likhna. (2) **Bade kadam** (bahut saara code ek saath). (3) **Refactor chhodna** (code gandha). (4) **Test ke andar tareeke** jaanchna (mocks ki bharmaar). (5) **Green me sundar code** likhne ki koshish (pehle pass, phir saaf). (6) **Bug fix bina test.**`
  ],
  code:{demo:false, src:`// pass.test.js : RED  (pass.js abhi hai hi nahi -> "Cannot find module './pass'")
const { isStrongPassword } = require('./pass');

test('8 se chhota password kamzor', () => expect(isStrongPassword('Ab1')).toBe(false));
test('8+ akshar, ank aur bada akshar mile to mazboot', () => expect(isStrongPassword('Abcdefg1')).toBe(true));
test('ank nahi to kamzor', () => expect(isStrongPassword('Abcdefgh')).toBe(false));   // naya niyam, naya test

// pass.js : GREEN  (test pass karne laayak sabse chhota code)
exports.isStrongPassword = (p) => p.length >= 8 && /[A-Z]/.test(p) && /\\d/.test(p);

// REFACTOR: ab niyam alag-alag naam wale chhote functions me tod sakte ho;
// tests har kadam par chalao, hare rehne chahiye.
// Phir agla niyam (jaise: special character) -> pehle test (RED), phir code (GREEN).`, note:`Pehle test likha aur laal dekha, phir sabse chhota code, phir saaf karna. Naya niyam aaye to dobara test se shuru.`},
  mistakes:[
    `**Red dekhe bina code likhna.** Ho sakta test kuch jaanchta hi nahi; pehle test ko sahi wajah se fail hota dekho.`,
    `**Bade kadam lena.** Bahut saara code ek saath likhne par galti kahan hai pata nahi chalta; ek niyam, ek test, ek chhota code.`],
  quiz:[
    {q:`Red-Green-Refactor ke teen kadam batao.`, a:`**RED:** fail hone wala test likho. **GREEN:** sabse chhota code jo test pass kare. **REFACTOR:** code saaf karo, tests hare rakho. Phir agla chhota test.`},
    {q:`Bug fix me TDD kaise kaam aata hai?`, a:`Pehle ek **test likho jo bug dikhaye (RED)**, phir **fix karo (GREEN).** Isse wahi bug **dobara nahi** aata (**regression test**).`}],
  recap:`TDD me pehle test, phir code. Red (fail hota test dekho), Green (sabse chhota code se pass), Refactor (saaf, tests hare). Chhote kadam, ek niyam ek test. Design behtar, refactor ka bharosa, par shuru me dheema aur UI-khoj me mushkil. Bug fix me pehle bug dikhane wala test. Dharm nahi, jahan kaam aaye.`,
  can:[`Ek chhote function ko red-green-refactor se banakar dikha sakte ho.`, `Bug fix me regression test pehle likhne ka tareeka samjha sakte ho.`]},

{ i:10, slug:'vitest-jest-compatible-vite-native', icon:'zap', title:'Vitest — Jest-compatible, Vite-native, faster for Vite projects',
  hook:`Jest purani, **bharosemand gaadi** hai. **Vitest** usi jaisi, par **naya engine** (Vite ka) jo **tez** chalta aur **Vite project ke saath seedha** judta. **Steering, pedal wahi** (describe, it, expect), isliye **seekhna kam.** Agar tumhara project **Vite** par hai (React/Vue + Vite), to Vitest **aksar behtar** vikalp.`,
  points:[
    `**Vitest kya hai:** **Vite ke upar bana test framework.** **Jest jaisa API** ([[describe, it, expect, vi.fn]]), **Vite ka config** wahi ([[vite.config.js]]), **ESM aur TypeScript seedha** (alag Babel setup nahi). **Watch mode** bahut tez (Vite ka **HMR jaisa**: sirf badli files dobara).`,
    `**Jest se kaise milta:** [[describe/it/test/expect]], [[test.each]], hooks ([[beforeEach...]]), matchers (**lagbhag sab wahi**: [[toBe, toEqual, toThrow]]). **Fark:** mock ke liye **[[jest.fn]] ki jagah [[vi.fn]]**, [[jest.mock]] ki jagah [[vi.mock]], [[jest.spyOn]] ki jagah [[vi.spyOn]], fake timers [[vi.useFakeTimers]]. **Jest tests lagbhag seedha** chal jaate (**globals** on karke).`,
    `**Setup:** [[npm i -D vitest]], [[\"test\": \"vitest\"]]. **[[vitest]]** (watch, dev me), **[[vitest run]]** (ek baar, **CI** me). Config **[[vitest.config.js]]** ya [[vite.config.js]] ke [[test]] block me: [[environment]] ([[node]] ya [[jsdom]]), [[globals]], [[setupFiles]], [[coverage]].`,
    `**Imports ya globals:** Vitest me default **explicit import**: [[import { describe, it, expect } from 'vitest']] (**saaf, TypeScript-friendly**). Ya [[globals: true]] karo to Jest ki tarah **bina import**. Naye project me **explicit import** pasand.`,
    `**Environment:** [[environment: 'node']] (backend), [[environment: 'jsdom']] (React components; [[happy-dom]] halka vikalp), ya **file ke upar** [[// @vitest-environment jsdom]] (ek file ke liye). **Backend + frontend** ek repo me ho to **file-wise** chuno.`,
    `**Coverage:** [[npm i -D @vitest/coverage-v8]], [[vitest run --coverage]]. **v8** (tez) ya **istanbul** (**verify karo** provider farak). **Thresholds** config me. Ye pichhle topic jaisa hi.`,
    `**Kaun sa kab:** **Vite project (React/Vue/Svelte + Vite)**: **Vitest** (same config, tez, ESM). **Backend Node (CommonJS/purana)** ya **bada Jest code-base**: **Jest** theek, badalne ki **zaroorat nahi.** **Next.js** me aam taur par Jest/Vitest dono chalte (**docs dekho**). Naya **pure Node/TypeScript** project me bhi Vitest pasand ban raha (**verify karo** apni zaroorat).`,
    `**Jest se badalna (migration):** [[jest.fn -> vi.fn]], [[jest.mock -> vi.mock]] (**hoisting** wahi), [[jest.config]] ko [[vitest.config]] me, [[globals: true]] se shuru, [[setupFiles]] me jest-dom. **Chhoti dikkatein:** [[vi.mock]] ka **factory** ESM me alag dhang se; **snapshot** format thoda alag. **Thoda-thoda** badlo.`,
    `**Galtiyan:** (1) **jest.fn likh dena** (Vitest me [[vi.fn]]). (2) **environment jsdom bhoolna** (React test me [[document is not defined]]). (3) **CI me [[vitest]] (watch)** chalana, [[vitest run]] ki jagah (atak jaata). (4) **Jest aur Vitest dono** ek project me mila dena. (5) **Setup file me cleanup** bhoolna. (6) **Sirf "tez hai" sunkar** badalna, jab Jest theek chal raha.`
  ],
  code:{demo:false, src:`// vitest.config.js
import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: {
    environment: 'node',          // React component tests ke liye 'jsdom'
    globals: false,               // true karo to Jest ki tarah bina import
    coverage: { provider: 'v8', thresholds: { statements: 80 } },
  },
});

// math.js
export const add = (a, b) => a + b;

// math.test.js
import { describe, it, expect, vi } from 'vitest';
import { add } from './math.js';

describe('add', () => {
  it('jodta hai', () => expect(add(2, 3)).toBe(5));
  it.each([[1, 1, 2], [0, 0, 0]])('add(%i,%i)=%i', (a, b, want) => expect(add(a, b)).toBe(want));
  it('vi.fn (Jest ka jest.fn)', () => {
    const f = vi.fn(() => 7);
    f();
    expect(f).toHaveBeenCalledOnce();
  });
});
// Chalana: npx vitest (watch)   |   npx vitest run (ek baar, CI)`, note:`Jest jaisa hi API, bas jest ki jagah vi. vitest watch me, vitest run CI me. Config me environment aur coverage.`},
  mistakes:[
    `**CI me vitest (watch mode) chalana.** Process khatam nahi hota aur pipeline atak jaati; CI me vitest run use karo.`,
    `**React test me environment jsdom bhoolna.** document is not defined jaisa error aata; environment: 'jsdom' lagao.`],
  quiz:[
    {q:`Vitest aur Jest ke code me sabse bada farak kya hai?`, a:`API lagbhag same; mock ke naam badalte: **[[jest.fn]] -> [[vi.fn]]**, [[jest.mock]] -> [[vi.mock]], [[jest.spyOn]] -> [[vi.spyOn]]. Vitest **Vite config aur ESM/TypeScript** seedha use karta.`},
    {q:`vitest aur vitest run me kya fark hai?`, a:`**vitest** **watch mode** me chalta (badlav par dobara, dev me). **vitest run** **ek baar** chalkar khatam hota, isliye **CI** me wahi.`}],
  recap:`Vitest Vite par bana, Jest jaisa API (vi.fn, vi.mock, vi.spyOn), ESM/TypeScript seedha, tez watch mode. vitest (watch) aur vitest run (CI). Config me environment (node/jsdom), globals, setupFiles, coverage (v8). Vite project me achha vikalp; chalte Jest ko sirf tez sunkar badalna zaroori nahi.`,
  can:[`Vitest me config karke tests chala sakte ho (node ya jsdom).`, `Jest ke tests ko Vitest me badalne ke mukhya kadam bata sakte ho.`]},

{ i:11, slug:'playwright-cypress-e2e-page-object-model', icon:'monitor', title:'Playwright/Cypress — e2e browser testing, page object model',
  hook:`Tumne **poori gaadi** road par chalayi: **chaabi lagayi, start kiya, gear daala, brake dabaya.** E2E test wahi: **asli browser** khulta, **asli user ki tarah** click aur type karta, poora **flow** (login -> order) chalata. **Sabse bharosemand** par **sabse dheema**, isliye **sirf zaroori raste.** Aur **Page Object** wo **dashboard ka naksha** hai taaki har test me **button dhoondhna** na dohraana pade.`,
  points:[
    `**E2E kya hai:** **asli browser + asli app (frontend + backend + DB)**, **user jaisa poora flow.** Eg: **login karo, cart me daalo, payment karo, order dekho.** Ye jaanchta ki **sab hisse milkar** sach me kaam karte. **Sabse upar ka star** (pyramid).`,
    `**Kab (kam!):** **sirf zaroori raste**: signup/login, payment/checkout, mukhya flow. **Har chhoti baat** e2e me nahi: wo **dheema (seconds-minutes), mehnga, flaky.** **5-20 mukhya flow** kaafi; baaki **unit/integration.**`,
    `**Playwright:** Microsoft ka aujaar; **Chromium, Firefox, WebKit** (Safari ka engine) **teeno**, **auto-wait** (element tayyar hone tak khud ruke), **parallel**, **trace viewer** (fail ka **video/screenshot/steps**), **kai tabs/users**. [[npm init playwright@latest]], [[npx playwright test]]. Aaj **bahut pasand** (**verify karo** ki aaj ka haal).`,
    `**Cypress:** **browser ke andar** chalne wala; **bahut achha test runner UI** (har step ka **time-travel** snapshot), seekhna aasaan. **Seema:** purane me **ek tab/origin** ki dikkat (ab kam, **verify karo**), **kam browsers** ka samarthan Playwright se (**verify karo**). **Dono achhe**; **naya project** me aksar **Playwright.**`,
    `**Locators (dhoondhna):** RTL jaisa falsafa: [[page.getByRole('button', { name: 'Login' })]], [[getByLabel]], [[getByText]], [[getByTestId]] (antim upay). **CSS selector ya lambi XPath se bacho** (design badle to tootein). **Role/label** = **user ki nazar + accessibility.**`,
    `**Auto-wait aur assertions:** [[await expect(locator).toHaveText('...')]] **khud intezaar** karta (kuch second tak dohrata). **[[waitForTimeout(2000)]] (zabardasti sleep) se bacho**: **dheema aur phir bhi flaky.** **Web-first assertions** use karo.`,
    `**Page Object Model (POM):** **har page ke liye ek class** jisme **uske locators aur kaam** ([[login(email)]]). Test me [[login.login('a@x.com')]]. **Faayda:** **page badla to ek jagah** badlo (10 tests me nahi), tests **padhne laayak** ("kya kar rahe", "kaise" nahi). **Zyada jatil mat banao**; chhote app me seedhe bhi chalta.`,
    `**Flaky tests se bachna:** (1) **Auto-wait**, sleep nahi. (2) **Har test akela** (apna data/user, **login ek baar save** karke ([[storageState]]) reuse). (3) **Bahari seva** (payment) **nakli** ([[page.route]] se). (4) **Retries sirf CI me** thode, par **flaky ko theek** karo. (5) **Test data** API se tayyar karo (UI se nahi) taaki **tez.**`,
    `**CI aur debug:** **headless** (bina window) CI me; **trace/screenshot/video** fail par save ([[trace: 'on-first-retry']]). Local me [[npx playwright test --ui]] ya [[--debug]]. **Test environment** (staging/nakli DB) par chalao, **production par nahi.** **Galtiyan:** (1) **Sab kuch e2e.** (2) **sleep/waitForTimeout.** (3) **Tootne wale selectors.** (4) **Tests ek doosre par nirbhar.** (5) **Production par test.** (6) **POM zyada jatil.**`
  ],
  code:{demo:false, src:`// playwright.config.js
const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({
  testDir: '.',
  use: { baseURL: 'http://localhost:4173', trace: 'on-first-retry' },
  webServer: { command: 'node server.js', url: 'http://localhost:4173', reuseExistingServer: true },
});

// LoginPage.js : Page Object (page ke hisse ek jagah)
class LoginPage {
  constructor(page) {
    this.page = page;
    this.email = page.getByLabel('Email');
    this.submit = page.getByRole('button', { name: 'Login' });
    this.status = page.getByRole('status');
  }
  async open() { await this.page.goto('/'); }
  async login(email) { await this.email.fill(email); await this.submit.click(); }
}
module.exports = { LoginPage };

// login.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./LoginPage');

test('login ke baad swagat dikhta hai', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login('asha@example.com');
  await expect(login.status).toHaveText('Swagat, asha@example.com');   // auto-wait
});

test('khaali email par error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.open();
  await login.login('');
  await expect(login.status).toHaveText('Email do');
});
// Pehli baar: npx playwright install   |   chalana: npx playwright test`, note:`Page Object me locators aur kaam ek jagah. Locators role/label se, assertion me auto-wait, koi sleep nahi.`},
  mistakes:[
    `**Zabardasti sleep (waitForTimeout) lagana.** Dheema bhi aur phir bhi flaky; auto-wait wale assertions use karo.`,
    `**Sab kuch e2e me test karna.** Dheema aur flaky; sirf mukhya flow e2e me, baaki unit/integration me.`],
  quiz:[
    {q:`Page Object Model ka fayda kya hai?`, a:`Har page ke **locators aur kaam ek class** me hote. Page badle to **ek jagah** badalna padta (kai tests me nahi), aur tests **"kya"** batate, **"kaise"** nahi, to padhne laayak rehte.`},
    {q:`E2E tests kam kyun rakhte hain aur flaky se kaise bachein?`, a:`**Dheema, mehnga, tootne wala.** Flaky se bachne ke liye **auto-wait** (sleep nahi), **akela test**, **bahari seva nakli**, aur **login ek baar save** karke reuse karo.`}],
  recap:`E2E asli browser me user jaisa poora flow jaanchta; sirf zaroori raste (login, payment). Playwright (Chromium/Firefox/WebKit, auto-wait, trace) aur Cypress (achha runner UI) mukhya. Locators role/label se, assertions me auto-wait, sleep nahi. Page Object Model locators aur kaam ek jagah rakhta. Flaky se bacho, staging par chalao.`,
  can:[`Playwright me page object ke saath ek login e2e test likh sakte ho.`, `E2E kab aur kitne, aur flaky tests se kaise bachein, samjha sakte ho.`]},
];

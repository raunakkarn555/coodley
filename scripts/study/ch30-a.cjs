// Stage 2.3 · Chapter c2-3-1 (Backend Testing) · topics 0-3
module.exports = [
{ i:0, slug:'backend-testing-pyramid-unit-integration-e2e', icon:'layers', title:'Testing pyramid — unit (many), integration (some), e2e (few)',
  hook:`Gaadi bechne se pehle factory me **teen jaanch** hoti hain: **har purze** (spark plug) ki alag jaanch, phir **purze jodkar** (engine chalu hota?), aur aakhir me **poori gaadi road par** chalakar. **Purze ki jaanch sasti aur tez**, poori gaadi ki **mehngi aur dheemi.** Isliye purze ki jaanch **hazaaron**, gaadi ki **kuch hi.** Software testing ka **pyramid** bhi yahi hai.`,
  points:[
    `**Test kyun:** code badalte waqt **darr** lagta ki **kuch aur toot gaya?** **Automatic tests** wo **suraksha jaal** hain: badlav karo, tests chalao, **hara (pass)** to aage badho, **laal (fail)** to turant pata. Bina tests ke **har badlav juaa.**`,
    `**Pyramid ka idea:** neeche **chaudi buniyaad** (bahut **unit tests**), beech me **kuch integration tests**, upar **nok** (bahut kam **e2e tests**). **Jitna upar, utna dheema, mehnga, tootne wala.** Isliye **upar kam, neeche zyada.**`,
    `**Unit test:** **ek chhota hissa** (function/class) **akela**, baaki cheezein **nakli.** **Milliseconds** me chalta. Eg: [[slugify('Hello World')]] sahi deta? **Bahut saare**, kyunki sasta. **Nuksan:** ye nahi batata ki **hisse milkar** chalte.`,
    `**Integration test:** **kai hisse milkar**: route + middleware + database. Eg: [[POST /users]] ko **asli Express app** par bhejo aur dekho **DB me row** bani. **Unit se dheema** (seconds), par **asli galtiyan** (jodne ki) pakadta. Backend me **sabse kaam ka** test.`,
    `**E2E (end-to-end) test:** **asli browser, asli server, asli DB**; user jaise **click karke** poora flow (login -> order). **Sabse bharosemand par sabse dheema** aur **kabhi-kabhi bekaar fail** (flaky). **Sirf zaroori flows** ke liye: login, payment.`,
    `**Backend me kaisa mix:** **business logic** (price, discount, validation) par **unit.** **API routes** par **integration** (supertest + test DB). **2-3 zaroori user flow** par **e2e.** (Frontend me alag mix, wo pehle dekha; yahan **server** ki nazar se.)`,
    `**Ulta pyramid (ice-cream cone):** **zyadatar e2e, unit nahi**: tests **dheemi**, **flaky**, **kahan toota** pata nahi. **Bachna.** Ek aur roop **"honeycomb/trophy"**: **backend me integration tests ko zyada** (kyunki jodne me hi bug), kuch log aise bhi chalate. **Team ke hisaab se**, par **e2e kam** par sab sahmat.`,
    `**Achhe test ki pehchaan:** **tez**, **akela** (doosre test par nirbhar nahi), **dohraane laayak** (kabhi pass kabhi fail nahi), **saaf naam** (kya ghalat hua padhkar pata chale), aur **andar ka tareeka nahi, bahar ka vyavhar** jaanche (refactor par na toote).`,
    `**Galtiyan:** (1) **Tests hi nahi.** (2) **Sirf e2e** (dheemi aur flaky). (3) **Har chhoti line ka test** (andar ka tareeka jaanchna, refactor par toote). (4) **Tests ek doosre par nirbhar.** (5) **Test fail ko ignore/skip** karte jaana. (6) **100% coverage ke peeche** bekaar tests likhna.`
  ],
  code:{demo:false, src:`// app.js: Express app ko export karo, listen server.js me (testing ke liye zaroori)
// pyramid.test.js
const request = require('supertest');
const app = require('./app');

const add = (a, b) => a + b;

// 1) Unit: ek chhota function, bahut saare aise
test('unit: add', () => {
  expect(add(2, 3)).toBe(5);
});

// 2) Integration: route + middleware milkar, kuch hi
test('integration: GET /users/1', async () => {
  const res = await request(app).get('/users/1');
  expect(res.status).toBe(200);
  expect(res.body.name).toBe('Asha');
});

// 3) E2E: asli browser + asli server, bahut kam (Playwright, aage ka topic)

// Chalane ka tareeka:  npx jest`, note:`Teen star ek jhalak me. Unit sabse tez aur zyada, integration beech me, e2e sabse kam. App ko export karna zaroori ki test bina port ke chala sake.`},
  mistakes:[
    `**Sirf e2e tests likhna.** Dheemi aur flaky hoti, fail par kahan toota pata nahi chalta; zyadatar unit/integration rakho.`,
    `**Andar ka tareeka jaanchna.** Refactor par bekaar toot jaate; bahar ka vyavhar (input se output) jaancho.`],
  quiz:[
    {q:`Testing pyramid me kaun zyada aur kaun kam hota hai aur kyun?`, a:`**Unit zyada** (sasta, tez), **integration kuch**, **e2e kam** (mehnga, dheema, flaky). Jitna upar utna mehnga, isliye upar kam.`},
    {q:`Backend me integration test itna kaam ka kyun hai?`, a:`Kyunki **asli bug aksar jodne me** hote (route, middleware, DB). Integration test **asli app aur DB milkar** chalata, unit ke mukable **asli galtiyan** pakadta.`}],
  recap:`Tests badlav ka darr hatate. Pyramid: bahut unit (tez, akela), kuch integration (route+DB), kam e2e (poora flow, dheema, flaky). Backend me integration khaas kaam ka. Achha test tez, akela, dohraane laayak, saaf naam, vyavhar jaanchta. Sirf e2e ya andar ka tareeka jaanchna galat.`,
  can:[`Teen tarah ke tests ka farak aur kab kaun, samjha sakte ho.`, `Ek Express app ko test-friendly (app export, listen alag) bana sakte ho.`]},

{ i:1, slug:'jest-describe-it-expect-hooks', icon:'check', title:'Jest — describe, it, expect, beforeEach/afterEach, beforeAll/afterAll, test.each',
  hook:`School me **paper** ka dhaancha: **vishay (describe)** ke andar **sawal (it)**, har sawal ka **sahi jawab (expect)**. Paper se pehle **kamra tayyar** (beforeEach), baad me **saaf** (afterEach). **Jest** Node ka sabse aam **test chalane wala** (test runner): wo **tests dhoondhta, chalata aur hara/laal** batata.`,
  points:[
    `**Jest kya hai:** JavaScript ka **test framework** (Meta ne banaya). **Ek hi package** me: test runner, assertions ([[expect]]), mocks, coverage. **Setup kam.** Node/React dono ke liye. (Naya Vite project ho to **Vitest**, aage ka topic, jo bahut milta-julta.)`,
    `**Install aur chalana:** [[npm i -D jest]], [[package.json]] me [[\"test\": \"jest\"]], phir [[npm test]]. Jest **khud dhoondhta**: [[*.test.js]] ya [[*.spec.js]] files, aur [[__tests__]] folder. [[npx jest --watch]] (badlav par dobara chalao), [[npx jest -t "naam"]] (ek test).`,
    `**test / it:** [[test('naam', () => {...})]] (ya [[it]], same). **Naam padhne laayak** ho: kya hona chahiye. **Andar:** (1) **Arrange** (tayyari) (2) **Act** (kaam karo) (3) **Assert** (jaancho). Function **error na phenke aur sab expect pass** to test **hara.**`,
    `**describe:** **tests ka samuh** ([[describe('slugify', () => {...})]]). Naam aur **hooks** ek jagah. **Nest** ho sakta (describe ke andar describe), par **do star se zyada** nahi. Report me **saaf nazar aata** kaun sa hissa toota.`,
    `**expect:** [[expect(actual).toBe(expected)]]. **Actual** (tumhare code ka natija) ko **matcher** se **ummeed** se milao. Matcher ke bina expect **kuch nahi karta.** (Matchers agle topic me.)`,
    `**Hooks (tayyari/safai):** [[beforeEach]] **har test se pehle**, [[afterEach]] **har test ke baad**, [[beforeAll]] **ek baar sabse pehle**, [[afterAll]] **ek baar aakhir me.** **Eg:** [[beforeEach]] me **naya khaali data** (tests akele rahein), [[beforeAll]] me **DB connect**, [[afterAll]] me **band.**`,
    `**test.each (ek test, kai input):** @@test.each([[...],[...]])('slugify(%s) -> %s', (input, want) => ...)@@. **Table** do, Jest **har row par alag test** chalaata. **Copy-paste test** bachta. [[%s]] aur [[%i]] naam me **value bharte.**`,
    `**Async tests:** [[async/await]] use karo: [[test('x', async () => { const r = await f(); expect(r)... })]]. **Promise return karna ya await bhoolna** to test **bina jaanche hara** ho sakta (bada jaal). **Error hone par** [[await expect(p).rejects.toThrow()]].`,
    `**Skip aur todo:** [[it.skip]] (abhi chhodo), [[it.todo('emoji')]] (baad ka vichaar), [[it.only]] (sirf ye; **commit me mat chhodo!**). **Tests ko kabhi bina wajah delete/skip** mat karo.`,
    `**Galtiyan:** (1) **await bhoolna** (test bina jaanche pass). (2) **Tests ek doosre ka data** use karte (hook me reset nahi). (3) **it.only commit** kar dena. (4) **Bahut gehre describe.** (5) **Naam "test1"**, kya jaancha pata nahi. (6) **Copy-paste** jahan test.each kaafi tha.`
  ],
  code:{demo:false, src:`// basics.test.js   (npm i -D jest, phir: npx jest)
const slugify = (s) => s.trim().toLowerCase().replace(/\\s+/g, '-');

describe('slugify', () => {
  let calls;
  beforeAll(() => { console.log('ek baar shuru'); });
  beforeEach(() => { calls = 0; });              // har test se pehle naya
  afterEach(() => { calls = 0; });
  afterAll(() => { console.log('ek baar khatam'); });

  it('space ko hyphen banata hai', () => {
    calls++;
    expect(slugify('Hello World')).toBe('hello-world');
    expect(calls).toBe(1);
  });

  test('kinaare ke space hatata hai', () => {
    expect(slugify('  Node JS  ')).toBe('node-js');
  });

  test.each([
    ['A B', 'a-b'],
    ['X  Y', 'x-y'],
    ['Z', 'z'],
  ])('slugify(%s) -> %s', (input, want) => {
    expect(slugify(input)).toBe(want);
  });

  it.skip('baad me', () => {});
  it.todo('emoji ka kya karein');
});
// Natija: 5 passed, 1 skipped, 1 todo`, note:`describe me tests, hooks se tayyari/safai, test.each se ek test kai input par. skip aur todo report me dikhte.`},
  mistakes:[
    `**async test me await bhoolna.** Test bina asli jaanch ke hara dikhta; await karo ya promise return karo.`,
    `**it.only commit kar dena.** Baaki saare tests chupchaap skip ho jaate; commit se pehle hatao.`],
  quiz:[
    {q:`beforeEach aur beforeAll me kya fark hai?`, a:`**beforeEach** har test se **pehle** chalta (naya data, tests akele). **beforeAll** poore describe me **ek hi baar** (jaise DB connect). Isi tarah afterEach/afterAll.`},
    {q:`test.each kab kaam aata hai?`, a:`Jab **ek hi test kai alag input/output** par chalana ho. **Table** do, Jest har row par **alag test** chalaata, copy-paste nahi karna padta.`}],
  recap:`Jest ek framework: test runner, expect, mocks, coverage. test/it ek jaanch, describe samuh, expect(actual).matcher(expected). Hooks beforeEach/afterEach (har test) aur beforeAll/afterAll (ek baar). test.each se kai input. async me await zaroori, skip/todo/only ka dhyan. Naam padhne laayak rakho.`,
  can:[`Jest me describe/it/expect aur hooks ke saath tests likh kar chala sakte ho.`, `test.each se ek test ko kai input par chala sakte ho.`]},

{ i:2, slug:'jest-matchers-tobe-toequal-tothrow', icon:'target', title:'Jest matchers — toBe, toEqual, toStrictEqual, toBeNull, toBeTruthy, toContain, toThrow, toHaveBeenCalledWith',
  hook:`Dukaan par **tarazu (taraazu)** me **wazan** ka milan: **"kya ye ek kilo hai?"** Alag cheez ke liye **alag tareeka**: gehun **wazan** se, dudh **litre** se, kapda **meter** se. Matchers wahi **milane ke tareeke** hain: kisi value ko **kaise** ummeed se milana hai. Galat matcher se **sahi cheez galat** ya **galat cheez sahi** dikh sakti.`,
  points:[
    `**toBe:** [[expect(a).toBe(b)]] = **bilkul wahi** ([[Object.is]], lagbhag [[===]]). **Numbers, strings, booleans** ke liye. **Objects/arrays par mat** use karo: [[{a:1}]] aur [[{a:1}]] **alag objects** hain, [[toBe]] **fail** karega.`,
    `**toEqual:** **gehri barabari** (andar ki values). [[expect({a:1}).toEqual({a:1})]] pass. **Objects/arrays ke liye** yahi. Dhyan: [[toEqual]] **undefined properties ko ignore** karta: [[{a:1, b:undefined}]] aur [[{a:1}]] **barabar** maane jaate.`,
    `**toStrictEqual:** [[toEqual]] se **sakht**: **undefined property bhi ginta**, **array ke khaali slot**, aur **class ka type** bhi dekhta. Jab **exact shape** ki jaanch chahiye (API response ka dhaancha) to ye.`,
    `**Sach/jhooth ke matchers:** [[toBeNull()]] (sirf [[null]]), [[toBeUndefined()]], [[toBeDefined()]], [[toBeTruthy()]] (**kuch bhi sach jaisa**: non-empty string, 1), [[toBeFalsy()]] ([[0, '', null, undefined, false]]). **Sahi matcher chuno**: [[toBeTruthy]] **dheela** hai, **seedha** [[toBe(true)]] ya [[toBeNull]] **behtar** jab exact pata ho.`,
    `**Sankhya:** [[toBeGreaterThan(3)]], [[toBeLessThanOrEqual(5)]], aur **decimal ke liye [[toBeCloseTo(0.3)]]** ([[0.1 + 0.2]] [[0.3]] nahi hota, **floating point**; isliye [[toBe]] nahi).`,
    `**Text aur collection:** [[toContain(2)]] (array me item / string me tukda), [[toContainEqual({id:1})]] (array me **object jaisa**), [[toHaveLength(3)]], [[toMatch(/node/)]] (regex), [[toHaveProperty('n', 1)]], **[[toMatchObject({id:7})]]** (**object me kam se kam ye cheezein** honi chahiye, baaki chalegi, **API response** me bahut kaam ka).`,
    `**toThrow (error):** [[expect(() => f()).toThrow('boom')]]. **Function ko arrow me lapet** kar do (khud mat chalao), warna error **test ko hi tod dega.** [[toThrow(SyntaxError)]] (type), [[toThrow(/regex/)]] ya message. **Async** me [[await expect(promise).rejects.toThrow()]] aur [[resolves]].`,
    `**Mock ke matchers:** [[toHaveBeenCalled()]], [[toHaveBeenCalledTimes(1)]], **[[toHaveBeenCalledWith('a', 2)]]** (kin arguments se bulaya). **Jaanch** ki function **bulaya gaya** (jaise mail bheji). (Mocks agle topic me.) **Asymmetric:** [[expect.any(Number)]], [[expect.objectContaining({...})]] (**badalne wali value** jaise id/time ke liye).`,
    `**not aur galtiyan:** [[.not.toBe(...)]] ulta. **Galtiyan:** (1) **objects par toBe.** (2) **toBeTruthy** jahan exact chahiye. (3) **toThrow me function seedha chalana.** (4) **decimal par toBe.** (5) **Bahut zyada expect** ek test me (kya toota pata nahi). (6) **Async me await bhoolna.**`
  ],
  code:{demo:false, src:`test('matchers', () => {
  expect(2 + 2).toBe(4);                                          // ===, Object.is
  expect({ a: 1, b: { c: 2 } }).toEqual({ a: 1, b: { c: 2 } });   // gehri barabari
  expect({ a: 1, b: undefined }).toEqual({ a: 1 });               // undefined ignore
  expect({ a: 1, b: undefined }).not.toStrictEqual({ a: 1 });     // strict me farak
  expect(null).toBeNull();
  expect('hi').toBeTruthy();
  expect(0).toBeFalsy();
  expect([1, 2, 3]).toContain(2);
  expect([{ id: 1 }]).toContainEqual({ id: 1 });
  expect(0.1 + 0.2).toBeCloseTo(0.3);                             // toBe(0.3) fail hota
  expect({ id: 7, name: 'A', extra: 1 }).toMatchObject({ id: 7, name: 'A' });
  expect(() => JSON.parse('{')).toThrow(SyntaxError);             // function lapeta hua
  expect({ id: 1, at: 123 }).toEqual({ id: 1, at: expect.any(Number) });
});

test('async aur mock ke matchers', async () => {
  await expect(Promise.resolve(5)).resolves.toBe(5);
  await expect(Promise.reject(new Error('x'))).rejects.toThrow('x');
  const fn = jest.fn();
  fn('a', 2);
  expect(fn).toHaveBeenCalledWith('a', 2);
  expect(fn).toHaveBeenCalledTimes(1);
});`, note:`toBe primitives ke liye, toEqual objects ke liye, toStrictEqual sakht. toThrow me function lapeto. Decimal par toBeCloseTo. API response ke liye toMatchObject.`},
  mistakes:[
    `**Objects par toBe.** Do alag objects kabhi toBe se barabar nahi; toEqual ya toStrictEqual use karo.`,
    `**toThrow me function seedha chalana.** Error test ko hi tod deta; arrow function me lapeto: expect(() => f()).toThrow().`],
  quiz:[
    {q:`toEqual aur toStrictEqual me kya fark hai?`, a:`**toEqual** [[undefined]] properties ko **ignore** karta. **toStrictEqual** unhe bhi ginta, array ke khaali slot aur **class type** bhi dekhta, yani **zyada sakht.**`},
    {q:`0.1 + 0.2 ko 0.3 se milane ke liye kaun sa matcher?`, a:`**toBeCloseTo(0.3).** Floating point ki wajah se [[0.1 + 0.2]] exactly [[0.3]] nahi hota, to [[toBe(0.3)]] fail hota.`}],
  recap:`toBe primitives ke liye bilkul barabar, toEqual objects ki gehri barabari (undefined ignore), toStrictEqual sakht. toBeNull/Truthy/Falsy, toBeCloseTo decimal ke liye, toContain/toMatchObject/toHaveLength collections ke liye, toThrow me function lapeto aur async me rejects. Mock ke liye toHaveBeenCalledWith. Ek test me kam expect.`,
  can:[`Sahi matcher chun kar tests likh sakte ho (toBe vs toEqual vs toStrictEqual).`, `Errors aur async code ko toThrow aur rejects se jaanch sakte ho.`]},

{ i:3, slug:'jest-mocking-fn-mock-spyon', icon:'swap', title:'Mocking — jest.fn(), jest.mock(), jest.spyOn(), mockReturnValue, mockResolvedValue',
  hook:`Pilot ko **simulator** me **ladaku jahaz** nahi diya jaata; **nakli cockpit** hota jo **asli jaisa dikhta** par **koi nuksan nahi.** Mock wahi **nakli cockpit** hai. Tum **asli mail seva, payment, DB** ko **nakli** se badal dete, taaki test **tez**, **free** aur **sach me kisi ko mail na bheje.** Par **zyada nakli** to test **kuch asli jaanchta hi nahi.**`,
  points:[
    `**Mock kyun:** unit test me **sirf apna code** jaancho. Asli **mail bhejna, payment, network, time** test me **dheema, kharcha, anishchit.** Inhe **nakli (mock)** se badlo jo **tumhare tay jawab** de aur **yaad rakhe** ki kaise bulaya gaya.`,
    `**jest.fn():** **nakli function.** [[const f = jest.fn()]]. Ye **bulane par kuch nahi karta** par **yaad rakhta** (kitni baar, kin arguments se: [[f.mock.calls]]). Jaanch: [[expect(f).toHaveBeenCalledWith(...)]]. **Callback** ya function jo argument me jaata uske liye.`,
    `**Jawab tay karna:** [[mockReturnValue(9)]] (hamesha 9), [[mockReturnValueOnce(1)]] (pehli baar 1), **[[mockResolvedValue(x)]]** (promise jo **x par** poora ho), **[[mockRejectedValue(err)]]** (promise jo **fail** ho), [[mockImplementation(fn)]] (apna nakli kaam). **Async code** me [[mockResolvedValue]] sabse aam.`,
    `**jest.mock('./mailer'):** **poora module** nakli: uske **sab functions** [[jest.fn()]] ban jaate. Fir [[mailer.send.mockResolvedValue(...)]]. Jest **ise file ke upar** (hoist) kar deta, isliye [[require]] se pehle chalta. **Asli module chalna band**, to **asli mail nahi jaati.**`,
    `**jest.spyOn(obj, 'method'):** **asli object ke method par nazar** rakho aur chaho to **badal** do: [[jest.spyOn(Math, 'random').mockReturnValue(0.5)]]. **Kam se kam badlav** (baaki object asli). **Khatam** par [[spy.mockRestore()]] se **asli wapas.** **Date.now, console, fs** par aam.`,
    `**Mock saaf karna (bhoolne ka jaal):** [[clearAllMocks]] (calls ka record mita, **jawab rahe**), [[resetAllMocks]] (record **aur** tay jawab mita), [[restoreAllMocks]] (spyOn ke **asli wapas**). **Har test ke baad** [[afterEach(() => jest.clearAllMocks())]]; nahi to **pichhle test ka record** chipakta aur test **ek doosre se** jud jaate.`,
    `**Fake timers:** [[jest.useFakeTimers()]], phir [[jest.advanceTimersByTime(1000)]]: **1 second asli me intezaar kiye bina** [[setTimeout]] chal gaya. **Retry, debounce, expiry** ke tests tez. Baad me [[useRealTimers()]].`,
    `**Kitna mock karein:** **sirf sarhad** (network, DB, mail, time) mock karo, **apna logic nahi.** **Bahut zyada mock** to test **sirf mock ko jaanchta**, asli code toote tab bhi **hara.** **Integration test** me **asli DB** use karo (aage). Mock ko **asli jaisa shape** do, warna **galat bharosa.**`,
    `**Galtiyan:** (1) **Mocks saaf na karna** (tests jud gaye). (2) **Sab kuch mock** (test bekaar). (3) **mockResolvedValue ki jagah mockReturnValue** (await par galat). (4) **Asli se alag shape** ka nakli jawab. (5) **spyOn restore bhoolna.** (6) **Implementation ke tareeke** ko jaanchna (kitni baar) jahan **natija** kaafi tha.`
  ],
  code:{demo:false, src:`// mailer.js
exports.send = async () => { throw new Error('asli mail nahi bhejni'); };

// signup.js
const mailer = require('./mailer');
exports.signup = async (email) => { await mailer.send(email, 'Swagat'); return { ok: true }; };

// mock.test.js
jest.mock('./mailer');                                  // poora module nakli
const mailer = require('./mailer');
const { signup } = require('./signup');

afterEach(() => jest.clearAllMocks());                  // har test ke baad record saaf

test('signup mail bhejta hai', async () => {
  mailer.send.mockResolvedValue({ id: 'm1' });          // nakli jawab (promise)
  const r = await signup('a@x.com');
  expect(r).toEqual({ ok: true });
  expect(mailer.send).toHaveBeenCalledWith('a@x.com', 'Swagat');
});

test('mail fail ho to signup fail', async () => {
  mailer.send.mockRejectedValueOnce(new Error('seva down'));
  await expect(signup('b@x.com')).rejects.toThrow('seva down');
});

test('jest.fn aur spyOn', () => {
  const cb = jest.fn().mockReturnValueOnce(1).mockReturnValue(9);
  expect([cb(), cb(), cb()]).toEqual([1, 9, 9]);
  const spy = jest.spyOn(Math, 'random').mockReturnValue(0.5);
  expect(Math.random()).toBe(0.5);
  spy.mockRestore();                                    // asli wapas
});

test('fake timers', () => {
  jest.useFakeTimers();
  const f = jest.fn();
  setTimeout(f, 1000);
  jest.advanceTimersByTime(1000);                       // 1 sec bina rukke
  expect(f).toHaveBeenCalledTimes(1);
  jest.useRealTimers();
});`, note:`mailer poora nakli, jawab mockResolvedValue/mockRejectedValue se tay. spyOn asli ko thodi der badalta aur mockRestore se wapas. Fake timers se intezaar nahi.`},
  mistakes:[
    `**Mocks saaf na karna.** Pichhle test ka record agle me dikhta aur tests ek doosre par nirbhar ho jaate; afterEach me clearAllMocks lagao.`,
    `**Sab kuch mock kar dena.** Test sirf mock ko jaanchta, asli code toote tab bhi hara; sirf network/DB/mail jaisi sarhad mock karo.`],
  quiz:[
    {q:`jest.fn aur jest.spyOn me kya fark hai?`, a:`**jest.fn()** bilkul **naya nakli function** banata. **jest.spyOn(obj, 'method')** **asli method par nazar** rakhta aur chaho to badal deta; baaki object asli rehta aur mockRestore se asli wapas.`},
    {q:`clearAllMocks aur resetAllMocks me kya fark hai?`, a:`**clear** sirf **calls ka record** mitata (tay jawab rehte). **reset** record **aur tay jawab** dono mitata. **restore** spyOn ke **asli** functions wapas laata.`}],
  recap:`Mock sarhad (mail, network, DB, time) ko nakli se badalta taaki test tez aur surakshit ho. jest.fn nakli function, mockReturnValue/mockResolvedValue/mockRejectedValue jawab tay karte. jest.mock poora module, spyOn asli par nazar. Har test ke baad clear/restore. Fake timers se intezaar bachta. Zyada mock se bacho.`,
  can:[`jest.mock se mail jaisa module nakli bana kar uske calls jaanch sakte ho.`, `spyOn aur fake timers se Math.random ya setTimeout wale code ko test kar sakte ho.`]},
];

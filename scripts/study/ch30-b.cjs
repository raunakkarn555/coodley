// Stage 2.3 · Chapter c2-3-1 · topics 4-7
module.exports = [
{ i:4, slug:'supertest-express-integration-tests', icon:'activity', title:'Supertest — HTTP integration tests for Express routes',
  hook:`Restaurant ki jaanch ke liye inspector **grahak ban kar** jaata: **order deta, khana aata, dekhta** theek hai ya nahi. Wo **rasoi ke andar nahi** ghusta. **Supertest** wahi **nakli grahak** hai: tumhari Express app ko **asli HTTP request** bhejta, **jawab (status, body)** dekhta. Par **port kholne ki zaroorat nahi**, isliye **tez aur surakshit.**`,
  points:[
    `**Supertest kya hai:** **HTTP routes test** karne ki library. [[request(app).get('/users/1')]]: **tumhari Express app ko asli request** bhejti (middleware, routes, error handler **sab chalte**) aur **jawab** deti. **Integration test** ka sabse aam aujaar Node me. [[npm i -D supertest]].`,
    `**app aur listen alag karo (zaroori):** [[app.js]] me [[module.exports = app]], **[[server.js]] me [[app.listen(3000)]].** Test **sirf app** import karta. Agar [[app.js]] me hi [[listen]] ho to **test import par server chalu** ho jaata, **port atak** jaata, aur tests **band nahi** hote. Ye **sabse pehla niyam.**`,
    `**Request banana:** [[request(app).get('/users/1')]], [[.post('/users').send({ name: 'Ravi' })]] (JSON body), [[.set('Authorization', 'Bearer ...')]] (header), [[.query({ page: 2 })]], [[.field()/.attach()]] (multipart/file). Ye **promise** deta, to [[await]] karo.`,
    `**Jawab jaanchna:** [[res.status]], [[res.body]] (JSON parse hua), [[res.headers]], [[res.text]]. Jest se: [[expect(res.status).toBe(201)]], [[expect(res.body).toMatchObject({ name: 'Ravi' })]]. Ya supertest ke **chain** se: [[.expect(200)]], [[.expect('Content-Type', /json/)]].`,
    `**Kya-kya jaanchein:** (1) **Happy path** (sahi input, [[200/201]]). (2) **Galat input** ([[400/422]], saaf error message). (3) **Nahi mila** ([[404]]). (4) **Bina login** ([[401]]), **bina haq** ([[403]]). (5) **Response ka shape** (kya field aaye, **password** na aaye!). **Sirf 200 jaanchna kaafi nahi.**`,
    `**Auth wale routes:** test me **login route se token lo** ya seedha **test ka token banao** (secret env me), phir [[.set('Authorization', 'Bearer ' + token)]]. **Har protected route ka 401 wala test** zaroor: ye **sabse aam suraksha bug** pakadta.`,
    `**Tests ek doosre se bachaao:** POST ne **data jod diya** to **agla test** use dekh sakta. Isliye **har test se pehle DB reset** (agle topic me **test database**). Is demo me **memory ka array** hai to **order** par nirbhar mat raho (test **akele chalne** chahiye).`,
    `**Async aur error ke jaal:** [[await]] bhoolna = **test bina jaanche hara.** Agar app [[next(err)]] se error handler tak jaati to **500 aur message** jaanch kar dekho ki **andar ka stack leak** nahi ho raha. **Open handles:** DB connection **afterAll me band** karo, warna Jest **atak** jaata ([[--detectOpenHandles]]).`,
    `**Galtiyan:** (1) **app me hi listen.** (2) **Sirf happy path.** (3) **await bhoolna.** (4) **Tests ke beech data bacha** (ek doosre par nirbhar). (5) **Protected route ka 401 test na likhna.** (6) **Asli bahari seva** (mail, payment) bina mock ke bulana.`
  ],
  code:{demo:false, src:`// app.js  (listen yahan nahi!)
const express = require('express');
const app = express();
app.use(express.json());
const users = [{ id: 1, name: 'Asha' }];

app.get('/users/:id', (req, res) => {
  const u = users.find((x) => x.id === Number(req.params.id));
  if (!u) return res.status(404).json({ error: 'nahi mila' });
  res.json(u);
});
app.post('/users', (req, res) => {
  const { name } = req.body ?? {};
  if (typeof name !== 'string' || !name.trim()) return res.status(400).json({ error: 'name do' });
  const u = { id: users.length + 1, name: name.trim() };
  users.push(u);
  res.status(201).json(u);
});
module.exports = app;
// server.js:  require('./app').listen(3000)

// supertest.test.js
const request = require('supertest');
const app = require('./app');

describe('users API', () => {
  it('GET ek user', async () => {
    const res = await request(app).get('/users/1').expect('Content-Type', /json/).expect(200);
    expect(res.body).toEqual({ id: 1, name: 'Asha' });
  });
  it('GET nahi mila -> 404', async () => {
    const res = await request(app).get('/users/99');
    expect(res.status).toBe(404);
    expect(res.body.error).toBe('nahi mila');
  });
  it('POST naya user -> 201', async () => {
    const res = await request(app).post('/users').send({ name: '  Ravi ' });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ name: 'Ravi' });
  });
  it('POST bina name -> 400', async () => {
    await request(app).post('/users').send({}).expect(400);
  });
});`, note:`App export, listen alag. Sahi, nahi-mila aur galat input teeno rasta jaanche. Supertest port kholta nahi.`},
  mistakes:[
    `**app.js me hi listen likhna.** Test import par server chalu ho jaata aur port/atka hua process; app export karo, listen server.js me.`,
    `**Sirf happy path jaanchna.** 400, 404, 401 wale raste hi aksar toote hote; har route ke galat raste bhi test karo.`],
  quiz:[
    {q:`Supertest ke liye app aur listen alag kyun rakhte?`, a:`Test **sirf app** import kare, **port na khule.** Agar app me hi [[listen]] ho to import par server chalu ho jaata, tests **atak** jaate aur port ka takraav hota.`},
    {q:`Ek route ke kaun-kaun se test likhne chahiye?`, a:`**Happy path** (200/201), **galat input** (400/422), **nahi mila** (404), **bina login** (401), **bina haq** (403), aur **response ka shape** (secret field na aaye).`}],
  recap:`Supertest asli HTTP request se Express routes ko integration-test karta, bina port ke. app.js me export, server.js me listen. get/post/send/set/query, jawab me status, body, headers jaancho. Happy path ke saath 400/404/401/403 bhi. Tests akele rahein, await mat bhoolo, connections afterAll me band.`,
  can:[`Supertest se Express route ke sahi aur galat dono raste test kar sakte ho.`, `App ko test-friendly dhang se (export + listen alag) bana sakte ho.`]},

{ i:5, slug:'react-testing-library-render-screen-userevent', icon:'eye', title:'React Testing Library — render, screen, userEvent, findBy/getBy/queryBy/waitFor',
  hook:`Dukaan ka **maalik** dukaan ko **grahak ki nazar** se dekhta: **board padhta, darwaza kholta, cheez maangta.** Wo **andar ka hisaab-kitaab** nahi dekhta. **React Testing Library (RTL)** component ko **asli user ki tarah** jaanchti: **screen par kya dikha**, **button dabaya to kya hua.** Andar ka state/function ka naam nahi. Isse **refactor par tests nahi tootte.**`,
  points:[
    `**RTL ka falsafa:** **"Test aisa likho jaisa user use karta."** User **text padhta**, **button dabata**, **label dekhta.** Wo **state variable** ya **component ka naam** nahi jaanta. Isliye RTL **DOM me wahi dhoondhne** deti jo user dekhta. (Frontend stage me iska **falsafa** detail me dekha, yahan **tooling aur backend se judne wali baat.**)`,
    `**Setup:** [[npm i -D @testing-library/react @testing-library/user-event @testing-library/jest-dom]] aur **browser jaisa DOM** ([[jsdom]]) test environment me: Jest me [[jest-environment-jsdom]], **Vitest** me [[environment: 'jsdom']]. [[jest-dom]] extra matchers deta ([[toBeInTheDocument]], [[toHaveTextContent]]).`,
    `**render aur screen:** [[render(<Counter />)]] component ko **nakli DOM** me chalaata. [[screen]] **us DOM me dhoondhne** ka object: [[screen.getByText('Count: 0')]]. **Cleanup** har test ke baad (Vitest me [[afterEach(cleanup)]], Jest me **khud** hota).`,
    `**Query ke teen parivaar:** **[[getBy...]]**: **abhi hona hi chahiye**, nahi mila to **error.** **[[queryBy...]]**: mila to element, **nahi mila to [[null]]** (**"nahi hona chahiye"** jaanchne ke liye). **[[findBy...]]**: **async**, **thodi der intezaar** karke dhoondhta (data aane par). Plural: [[getAllBy...]].`,
    `**Kaise dhoondhein (pasand ke kram me):** [[getByRole('button', { name: 'Badhao' })]] (**sabse behtar**, accessibility bhi jaanchta), [[getByLabelText]] (form), [[getByText]], [[getByPlaceholderText]], aakhir me [[getByTestId]] (**antim upay**). **Role/label se** dhoondho; **class ya index se nahi.**`,
    `**userEvent (asli user ki tarah):** [[const user = userEvent.setup()]]; [[await user.click(button)]], [[await user.type(input, 'asha')]]. **fireEvent se behtar**, kyunki user jaise **poori kadi** (hover, focus, click) chalata. **Hamesha [[await]]** karo (async hai).`,
    `**Async: findBy aur waitFor:** data **network se aata** to [[expect(await screen.findByText('Asha')).toBeInTheDocument()]] (**findBy = getBy + intezaar**). Alag jaanch ke liye [[await waitFor(() => expect(...))]]. **Zabardasti [[setTimeout]] intezaar nahi.** Default intezaar ~1 second (**verify karo**).`,
    `**Network ko nakli karna:** component [[fetch]] karta to test me **asli server nahi.** **MSW** (agla topic) se **network par nakli jawab.** Ye **fetch ko mock karne se behtar**, kyunki **component ka asli fetch code chalta.**`,
    `**Galtiyan:** (1) **Andar ka state** jaanchna. (2) **getByTestId har jagah.** (3) **await bhoolna** (user ya findBy par). (4) **queryBy se "hona chahiye"** jaanchna (null par error aata). (5) **getBy se async cheez** dhoondhna (pehle hi error). (6) **Har test ke baad cleanup** bhoolna (Vitest).`
  ],
  code:{demo:false, src:`// Counter.jsx
import { useState } from 'react';
export function Counter() {
  const [n, setN] = useState(0);
  return (
    <div>
      <p>Count: {n}</p>
      <button onClick={() => setN(n + 1)}>Badhao</button>
    </div>
  );
}

// rtl.test.jsx   (Vitest: environment 'jsdom' + @testing-library/jest-dom; Jest me bhi lagbhag yahi)
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Counter } from './Counter.jsx';

test('button dabane par count badhta hai', async () => {
  const user = userEvent.setup();
  render(<Counter />);
  expect(screen.getByText('Count: 0')).toBeInTheDocument();        // getBy: hona hi chahiye
  await user.click(screen.getByRole('button', { name: 'Badhao' })); // role se dhoondha
  expect(screen.getByText('Count: 1')).toBeInTheDocument();
  expect(screen.queryByText('Count: 5')).not.toBeInTheDocument();  // queryBy: nahi hona
});`, note:`User ki tarah: role se button dhoondha, click kiya, dikhne wala text jaancha. getBy/queryBy ka farak dikhaya.`},
  mistakes:[
    `**Component ka andar ka state jaanchna.** Refactor par bekaar toot jaata; sirf wo jaancho jo user screen par dekhta.`,
    `**Async cheez par getBy lagana.** Data aane se pehle hi error aata; findBy ya waitFor use karo.`],
  quiz:[
    {q:`getBy, queryBy aur findBy me kya fark hai?`, a:`**getBy:** abhi hona chahiye, nahi to **error.** **queryBy:** nahi mila to **null** ("nahi hona chahiye" jaanchne ko). **findBy:** **async**, thodi der **intezaar** karke dhoondhta.`},
    {q:`Element dhoondhne me sabse pasandida tareeka kaun sa hai?`, a:`**getByRole** (naam ke saath), kyunki wahi user/screen reader dekhta aur accessibility bhi jaanchta. **getByTestId antim upay.**`}],
  recap:`RTL component ko user ki tarah jaanchti: render, screen, role/label se dhoondhna, userEvent se click/type (await). getBy hona chahiye, queryBy nahi hona chahiye, findBy async. Network ke liye MSW. jsdom environment aur jest-dom matchers. Andar ka state ya testid par zyada bharosa na karo.`,
  can:[`RTL se ek chhote component ka user-jaisa test likh sakte ho.`, `getBy/queryBy/findBy ka sahi use samjha sakte ho.`]},

{ i:6, slug:'msw-mock-service-worker-network-level', icon:'globe', title:'MSW (Mock Service Worker) — intercept fetch at network level in tests',
  hook:`School me **fire drill** hoti hai: **asli aag** nahi, **nakli ghanti**, par **sab bachche asli tarah** bahar bhaagte. **MSW** wahi hai: tumhara component **asli [[fetch]] code** chalaata, par **network par beech me khada MSW** use **nakli jawab** de deta. Component ko **pata hi nahi** ki server nakli hai. [[fetch]] ko **mock karne** se kahin **behtar.**`,
  points:[
    `**Problem:** component [[fetch('/api/users')]] karta. Test me **asli server** nahi (dheema, anishchit). Pehle log [[fetch]] ko hi [[jest.fn()]] banate the, par tab **asli fetch code (headers, error, JSON)** test hi nahi hota. **MSW** network par nakli jawab deta, to **asli code chalta.**`,
    `**MSW kya hai:** **Mock Service Worker** library; **HTTP requests ko pakad (intercept) kar** tumhare tay **handlers** se jawab. Browser me **Service Worker** se, **Node (tests)** me request ke raste me. **Ek hi handlers** dono jagah. [[npm i -D msw]].`,
    `**Handler likhna:** [[http.get('http://localhost/api/users', () => HttpResponse.json([...]))]]. **Method + URL + jawab.** [[HttpResponse.json(data, { status: 201 })]], [[new HttpResponse(null, { status: 500 })]] (error), [[HttpResponse.error()]] (network fail). **Path params** ([[:id]]), **request body** bhi padh sakte ([[await request.json()]]).`,
    `**Node me server (tests):** [[const server = setupServer(...handlers)]] ([[msw/node]] se). Hooks: [[beforeAll(() => server.listen())]], [[afterEach(() => server.resetHandlers())]], [[afterAll(() => server.close())]]. **resetHandlers** zaroori ki **ek test ka override** agle me na jaaye.`,
    `**Ek test me alag jawab:** [[server.use(http.get(url, () => new HttpResponse(null, { status: 500 })))]]. Ye **sirf us test** ke liye (resetHandlers se hat jaata). **Loading, error, empty** teeno haalat **aasani se** test.`,
    `**Unhandled requests:** [[server.listen({ onUnhandledRequest: 'error' })]]. Agar component **aisi request kare jiska handler nahi** to **test fail**, **chupchaap asli network nahi jaata.** Ye **bahut achhi aadat**: nakli server me **kuch chhoot na jaaye.**`,
    `**Kya MSW kab:** **Frontend component tests** (RTL ke saath) me sabse zyada. **Backend me** bhi: tumhara server **doosri API** (payment, mail seva) bulaata to uski **nakli** MSW se (Node me [[fetch]]/[[undici]] pakadta; **verify karo** tumhare HTTP client par kaam karta). **Contract** (asli API jaisa shape) ka dhyan.`,
    `**Seema:** MSW **jawab ka shape tum likhte**, to **asli API badli** to **test fir bhi hara.** Isliye **kuch integration/contract test** asli (ya staging) par, aur **OpenAPI** spec se handlers jodna sochkar karo. **Mock jhootha na ho.**`,
    `**Galtiyan:** (1) **resetHandlers bhoolna** (test jud gaye). (2) **onUnhandledRequest chhodna** (asli network ja sakta). (3) **Asli API se alag shape** likhna. (4) **Har test ke liye lamba handler copy.** (5) **MSW ke baad bhi fetch mock** karna (do jagah). (6) **Version ke setup badalte** (**verify karo** MSW docs).`
  ],
  code:{demo:false, src:`// Users.jsx
import { useEffect, useState } from 'react';
export function Users() {
  const [users, setUsers] = useState(null);
  const [err, setErr] = useState(null);
  useEffect(() => {
    fetch('http://localhost/api/users')
      .then((r) => { if (!r.ok) throw new Error('fail'); return r.json(); })
      .then(setUsers).catch(() => setErr('Load nahi hua'));
  }, []);
  if (err) return <p role="alert">{err}</p>;
  if (!users) return <p>Load ho raha...</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}

// msw.test.jsx
import { render, screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import { Users } from './Users.jsx';

const server = setupServer(
  http.get('http://localhost/api/users', () =>
    HttpResponse.json([{ id: 1, name: 'Asha' }, { id: 2, name: 'Ravi' }])),
);
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('users dikhte hain', async () => {
  render(<Users />);
  expect(screen.getByText('Load ho raha...')).toBeInTheDocument();
  expect(await screen.findByText('Asha')).toBeInTheDocument();
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
});

test('server error par message', async () => {
  server.use(http.get('http://localhost/api/users', () => new HttpResponse(null, { status: 500 })));
  render(<Users />);
  expect(await screen.findByRole('alert')).toHaveTextContent('Load nahi hua');
});`, note:`Asli fetch code chala, jawab MSW ne diya. Ek test me server.use se 500 error dikhaya, resetHandlers se agle test me saaf.`},
  mistakes:[
    `**resetHandlers bhoolna.** Ek test ka override agle test me chala jaata aur tests jud jaate; afterEach me reset karo.`,
    `**Asli API se alag shape ka nakli jawab.** API badle par bhi test hara rehta; kuch contract/integration test asli par rakho.`],
  quiz:[
    {q:`fetch ko jest.fn se mock karne se MSW kyun behtar hai?`, a:`MSW **network par** jawab deta, to component ka **asli fetch code** (headers, error, JSON parse) bhi chalta aur test hota. fetch mock karne par wo hissa test hi nahi hota.`},
    {q:`onUnhandledRequest: 'error' ka fayda kya hai?`, a:`Agar component **aisi request kare jiska handler nahi**, to **test fail** hota, chupchaap **asli network** nahi jaata. Nakli server me **kuch chhoot** nahi paata.`}],
  recap:`MSW network par requests pakad kar nakli jawab deta, isliye component ka asli fetch code chalta. http.get + HttpResponse se handlers, setupServer (msw/node) listen/resetHandlers/close, server.use se ek test ka override. onUnhandledRequest error rakho. Mock jhootha na ho: shape asli jaisa aur kuch contract test.`,
  can:[`MSW se ek component ke loading, success aur error teeno haalat test kar sakte ho.`, `fetch mock vs MSW ka farak samjha sakte ho.`]},

{ i:7, slug:'test-database-sqlite-testcontainers', icon:'box', title:'Test database — in-memory SQLite, test containers, separate test DB',
  hook:`Naya pilot **asli jahaz** par pehli udaan nahi karta, par **simulator me bhi** asli jaisa cockpit chahiye. Test ko bhi **database** chahiye, par **asli (production) DB** par **kabhi nahi** (asli logon ka data ud sakta!). Teen raaste: **chhota sa memory wala DB**, **Docker me asli jaisa DB** (testcontainers), ya **alag test DB.** Har ka **faayda-nuksan.**`,
  points:[
    `**Test me asli DB kyun nahi:** test **data likhte aur mitaate.** **Production DB par chala diye** to **asli data gaya.** Aur **tests ek doosre ka data** dekhne lagte. Isliye **alag, tez, saaf DB** chahiye jo **har test ke liye taaza** ho. **Env se DB URL** ($[[DATABASE_URL]]) alag; test me **guard** lagao ki naam me [[test]] ho.`,
    `**Raasta 1: in-memory SQLite:** [[new DatabaseSync(':memory:')]] (Node ka [[node:sqlite]]) ya [[better-sqlite3]]. **RAM me**, **milliseconds** me, **har test ko naya.** **Fayda:** bahut tez, kuch install nahi. **Nuksan:** **SQLite aur PostgreSQL alag** (types, [[JSONB]], locking, kuch SQL), to test **hara par production me fail** ho sakta. (**node:sqlite** abhi **experimental**, **verify karo**.)`,
    `**Raasta 2: Testcontainers:** test **Docker me asli PostgreSQL/MySQL** container **khud chalata** (library: [[testcontainers]]), test ke baad **hata** deta. **Fayda:** **bilkul production jaisa DB**, bharosemand. **Nuksan:** **Docker chahiye**, container **start hone me kuch second**, CI me bhi Docker. **Integration tests ka sabse bharosemand tareeka.**`,
    `**Raasta 3: alag test database:** ek **permanent test DB** (jaise [[myapp_test]]) **apne laptop/CI** par, **alag URL** se. **Migrations** chalao (schema wahi), tests ke **beech data saaf.** **Fayda:** asli DB, **seedha**. **Nuksan:** **saaf-safai khud** sambhalo, **parallel tests** me takraav, **galti se asli URL** ka darr.`,
    `**Kaun sa kab:** **Tez feedback, chhoti app** ya **simple SQL**: in-memory SQLite. **Production jaisa vyavhar (Postgres features)**: testcontainers ya test Postgres. Aam salaah: **local par tez**, **CI me asli engine** par bhi chalao. **Jo DB production me, wahi test me** jitna ho sake.`,
    `**Har test ko saaf data:** (1) **[[beforeEach]] me naya** in-memory DB / schema. (2) Ya **transaction me test chalao aur [[ROLLBACK]]** kar do. (3) Ya **tables [[TRUNCATE]]** karo. **Test ke beech data na bache**, warna **order par nirbhar** aur **kabhi-kabhi fail** (flaky).`,
    `**Schema aur migrations:** test DB me **wahi migrations** chalao jo production me (alag [[CREATE TABLE]] copy mat likho, warna **schema alag** ho jaata). **Seed data** (kuch pehle se rows) **chhota aur saaf**, **factory function** se banao ([[makeUser({ email })]]), **sab tests ko bhaari seed** mat do.`,
    `**Parallel aur atke connections:** Jest **kai files parallel** chalaata. **Ek hi DB** par to **takraav**. Ya **har worker ko alag DB/schema**, ya [[--runInBand]] (ek ek). **Connection [[afterAll]] me band** karo, warna Jest **atakta.** **Asli bahari seva** (mail) test me bhi **mock.**`,
    `**Galtiyan:** (1) **Production DB URL par test chala dena.** (2) **SQLite me test, Postgres me production** (alag vyavhar) bina soche. (3) **Tests ke beech data bachna.** (4) **Schema ki alag copy.** (5) **Connection band na karna.** (6) **Bhaari seed data** har test ko.`
  ],
  code:{demo:false, src:`// repo.js : DB ko argument me lo (taaki test apna DB de sake)
const { DatabaseSync } = require('node:sqlite');

function createRepo(db) {
  db.exec('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT)');
  return {
    add: (email, name) => {
      const r = db.prepare('INSERT INTO users (email, name) VALUES (?, ?)').run(email, name);
      return Number(r.lastInsertRowid);
    },
    byEmail: (email) => db.prepare('SELECT id, email, name FROM users WHERE email = ?').get(email),
    count: () => db.prepare('SELECT COUNT(*) AS n FROM users').get().n,
  };
}
module.exports = { createRepo };

// repo.test.js
let db, repo;
beforeEach(() => {
  db = new DatabaseSync(':memory:');        // har test ko naya, khaali, tez DB
  repo = createRepo(db);
});
afterEach(() => db.close());

test('add aur byEmail', () => {
  const id = repo.add('a@x.com', 'Asha');
  expect(repo.byEmail('a@x.com')).toMatchObject({ id, name: 'Asha' });
});

test('dohra email UNIQUE se rukta hai', () => {
  repo.add('a@x.com', 'Asha');
  expect(() => repo.add('a@x.com', 'Doosri')).toThrow(/UNIQUE/);
  expect(repo.count()).toBe(1);
});

test('tests ek doosre ko nahi dekhte', () => {
  expect(repo.count()).toBe(0);             // pichhle test ka data nahi
});`, note:`DB argument me di gayi, to test apna memory wala DB de sakta. Har test ko naya DB milta, isliye data nahi bachta. node:sqlite abhi experimental hai.`},
  mistakes:[
    `**Production DB par test chala dena.** Test data likhta/mitaata, asli data ud sakta; alag URL aur guard (naam me test) lagao.`,
    `**Tests ke beech data bachna.** Order par nirbhar aur kabhi-kabhi fail (flaky); har test ko naya ya saaf DB do.`],
  quiz:[
    {q:`In-memory SQLite aur Testcontainers me kaun kab?`, a:`**In-memory SQLite:** bahut tez, kuch install nahi, par **SQLite aur Postgres alag.** **Testcontainers:** Docker me **asli engine**, production jaisa, par Docker chahiye aur thoda dheema. Production jaisa vyavhar chahiye to testcontainers.`},
    {q:`Har test ko saaf DB dene ke teen tareeke batao.`, a:`**beforeEach me naya (in-memory) DB**, **transaction me test chala kar ROLLBACK**, ya **tables TRUNCATE** karna.`}],
  recap:`Test me production DB kabhi nahi. Teen raaste: in-memory SQLite (tez par engine alag), Testcontainers (Docker me asli engine, bharosemand), alag test DB (seedha par saaf-safai khud). Har test ko saaf data (naya DB, rollback, truncate), wahi migrations, factory seed, parallel takraav aur connection band. DB argument me do to test aasaan.`,
  can:[`Test ke liye in-memory DB banakar har test ko saaf data de sakte ho.`, `SQLite, Testcontainers aur alag test DB me se sahi chun sakte ho.`]},
];

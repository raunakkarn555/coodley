// Stage 2.2 · Chapter c2-2-4 (Express in Real Projects) · topics 0-8
module.exports = [
{ i:0, slug:'express-5-changes-migration', icon:'history', title:'Express 5 me kya badla — 4 se upgrade',
  hook:`Naya phone aaya to charger wahi, par kuch button ki jagah badal gayi. Express 5 bhi aisa hi hai.`,
  points:[
    `**Async errors:** rejected promise ab khud error handler tak jaata hai.`,
    `**Wildcard ko naam:** [[/files/*splat]].`,
    `**Optional hissa:** [[/users{/:id}]], purana [[:id?]] nahi.`,
    `**[[req.body]]** parser ke bina [[undefined]].`,
    `**[[req.query]]** ab sirf padhne wala getter; query parser default [[simple]].`,
    `**Hate:** [[app.del]], [[req.param()]], [[res.send(status)]].`,
    `**Node 18+** chahiye.`,
    `**Upgrade:** tests likho, [[npm install express@5]], routes jaancho.`],
  code:{demo:false, src:`// Express 4                          Express 5
// app.get('/files/*', h)             app.get('/files/*splat', h)
// app.get('/users/:id?', h)          app.get('/users{/:id}', h)
// res.send(404)                      res.sendStatus(404)
// req.param('name')                  req.params.name / req.query.name
// app.del('/x', h)                   app.delete('/x', h)

// Express 5 me ye wrapper ki zaroorat nahi:
app.get('/user/:id', async (req, res) => {
  const user = await findUser(req.params.id);   // throw hua to error handler
  res.json(user);
});`, note:`Express team ke codemods kuch badlav apne aap kar dete hain; phir bhi tests chalao.`},
  mistakes:[
    `Purane tutorial ka [[*]] route copy karna.`,
    `Bina tests ke major version upgrade.`],
  quiz:[
    {q:`Express 5 me sirf [[*]] route?`, a:`**Error**; wildcard ko naam do.`},
    {q:`Async handler me throw ka kya?`, a:`Error handler tak **khud** jaata hai.`}],
  recap:`Async errors built-in, path syntax badla, purane methods hate.`,
  can:[`Purana Express code padh kar badal sakte ho.`, `Upgrade ka plan bana sakte ho.`]},

{ i:1, slug:'express-project-structure-layers', icon:'blocks', title:'Project structure — routes, controllers, services',
  hook:`Restaurant me waiter order leta hai, chef pakata hai, store wala saaman rakhta hai. Ek hi aadmi sab kare to gadbad.`,
  points:[
    `**Route:** URL ko function se jodta hai.`,
    `**Controller:** req padho, service bulao, res bhejo.`,
    `**Service:** business rules; Express ko nahi jaanta.`,
    `**Repository:** database ka kaam.`,
    `**[[app.js]] aur [[server.js]] alag:** test me port khole bina app milta hai.`,
    `**Feature-wise folders** bade project me saaf rehte hain.`,
    `**Chhote project** me itni parten zaroori nahi.`,
    `**Ek jagah** error handler.`],
  code:{demo:false, src:`// src/
//   app.js  server.js
//   todos/ todos.routes.js  todos.controller.js  todos.service.js

// todos.service.js
const todos = [];
export function addTodo(title) {
  if (!title?.trim()) throw Object.assign(new Error('title chahiye'), { status: 400 });
  const todo = { id: todos.length + 1, title: title.trim() };
  todos.push(todo);
  return todo;
}

// todos.controller.js
import { addTodo } from './todos.service.js';
export const create = (req, res) => res.status(201).json(addTodo(req.body?.title));

// todos.routes.js
import { Router } from 'express';
import { create } from './todos.controller.js';
export const todosRouter = Router().post('/', create);

// app.js
import express from 'express';
import { todosRouter } from './todos/todos.routes.js';
export const app = express();
app.use(express.json());
app.use('/todos', todosRouter);
app.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.status ? err.message : 'Server error' }));

// server.js
import { app } from './app.js';
app.listen(process.env.PORT || 3000);`, note:`Upar alag-alag files ek saath dikhayi hain; har comment wale hisse ko apni file me rakho.`},
  mistakes:[
    `Saara logic route handler me.`,
    `Service ko [[req]]/[[res]] pass karna.`],
  quiz:[
    {q:`app aur server alag kyun?`, a:`Test me app ko **port khole bina** use karne ke liye.`},
    {q:`Business rule kahan?`, a:`**Service** me.`}],
  recap:`route, controller, service, repository; app alag, server alag.`,
  can:[`Express app ko parton me baant sakte ho.`, `Har part ki zimmedari bata sakte ho.`]},

{ i:2, slug:'express-config-env-validation', icon:'sliders', title:'Config aur env validation — galat setting par shuru hi mat karo',
  hook:`Udaan se pehle pilot checklist padhta hai; hawa me jaakar pata chalna ki fuel nahi, bahut der hai.`,
  points:[
    `**Config env se**, code me secret nahi.`,
    `**[[node --env-file=.env]]** ya [[dotenv]].`,
    `**Startup par jaanch** (zod); galat ho to process band.`,
    `**Sab env values string**; number me badlo ([[z.coerce]]).`,
    `**Ek [[config.js]]**; baaki code [[process.env]] na chhede.`,
    `**[[.env.example]]** commit karo, asli [[.env]] nahi.`,
    `**[[NODE_ENV=production]]** deploy par set karo.`,
    `**Secrets log mat karo.**`],
  code:{demo:false, src:`// config.mjs   (npm install zod)
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  JWT_SECRET: z.string().min(32),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  for (const i of parsed.error.issues) console.error(i.path.join('.') + ': ' + i.message);
  process.exit(1);
}

export const config = parsed.data;
console.log('config theek, port', config.PORT);`, note:`JWT_SECRET ke bina chalao: program turant saaf wajah batakar band hoga.`},
  mistakes:[
    `Secret ke liye code me default value dena.`,
    `[[process.env.PORT]] ko number maan lena.`],
  quiz:[
    {q:`Startup par validate kyun?`, a:`Galti **turant** dikhe, request ke beech me nahi.`},
    {q:`[[.env.example]] kis liye?`, a:`Team ko pata ho **kaunsi keys** chahiye.`}],
  recap:`env se config, ek jagah, startup par jaanch.`,
  can:[`Type-safe config bana sakte ho.`, `Secrets ko surakshit rakh sakte ho.`]},

{ i:3, slug:'express-database-connection', icon:'columns', title:'Express ko database se jodna — pool aur parameterized query',
  hook:`Har grahak ke liye naya gas connection nahi lagate; kuch chulhe hamesha chalu rakhte hain. Connection pool wahi hai.`,
  points:[
    `**Pool** connections dobara use karta hai; har request par naya mat banao.`,
    `**Query me [[$1]]** jaise placeholders; string jodna nahi (SQL injection).`,
    `**URL** [[DATABASE_URL]] env me.`,
    `**Query ko repository file** me rakho.`,
    `**Shutdown par [[pool.end()]].**`,
    `**ORM** (Prisma, Drizzle) ya MongoDB me Mongoose: soch wahi, ek connection layer.`,
    `**Migration** se schema badlo, haath se nahi.`,
    `**DB error** user ko kachcha mat dikhao.`],
  code:{demo:false, src:`// npm install express pg
// CREATE TABLE todos (id SERIAL PRIMARY KEY, title TEXT NOT NULL);
import express from 'express';
import pg from 'pg';

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 10 });
const app = express();
app.use(express.json());

app.get('/todos/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM todos WHERE id = $1', [Number(req.params.id) || 0]);
  if (!rows[0]) return res.status(404).json({ error: 'Nahi mila' });
  res.json(rows[0]);
});

app.post('/todos', async (req, res) => {
  const title = req.body?.title;
  if (typeof title !== 'string' || !title) return res.status(400).json({ error: 'title chahiye' });
  const { rows } = await pool.query('INSERT INTO todos (title) VALUES ($1) RETURNING *', [title]);
  res.status(201).json(rows[0]);
});

const server = app.listen(3000);
process.once('SIGTERM', () => server.close(() => pool.end()));`, note:`Chalane ke liye PostgreSQL aur [[DATABASE_URL]] chahiye. SQL aur ORM Unit 3 me gehraai se hain.`},
  mistakes:[
    `Har request par naya connection.`,
    `User input ko SQL string me jodna.`],
  quiz:[
    {q:`Placeholder se kya bachta hai?`, a:`**SQL injection**.`},
    {q:`Pool kyun?`, a:`Connection banana **mehenga** hai.`}],
  recap:`Ek pool, parameterized queries, repository, shutdown par band.`,
  can:[`Express API ko PostgreSQL se jod sakte ho.`, `Surakshit query likh sakte ho.`]},

{ i:4, slug:'express-sessions-cookie-auth', icon:'lock', title:'Session based login — express-session aur cookies',
  hook:`Cloakroom me bag dekar token lete ho: saaman unke paas, tumhare paas sirf number. Session me bhi browser ke paas sirf ID hota hai.`,
  points:[
    `**Server session data rakhta hai**, cookie me sirf session ID.`,
    `**JWT se fark:** session turant cancel ho sakta hai.`,
    `**Cookie flags:** [[httpOnly]], [[secure]], [[sameSite]].`,
    `**Default MemoryStore production ke liye nahi**; Redis ya DB store lo.`,
    `**Login par [[session.regenerate]]** (fixation se bachav).`,
    `**Logout par [[destroy]].**`,
    `**Proxy ke peeche** [[app.set("trust proxy", 1)]], warna secure cookie set nahi hogi.`,
    `**Cookie auth me CSRF** ka dhyan.`],
  code:{demo:false, src:`// npm install express express-session
import express from 'express';
import session from 'express-session';

const app = express();
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'sirf-local-demo-ke-liye',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', maxAge: 60 * 60 * 1000 },
}));

app.post('/login', (req, res, next) => {
  // asli app me: DB se user, bcrypt.compare
  if (req.body?.password !== 'demo123') return res.status(401).json({ error: 'Galat' });
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.userId = 1;
    res.json({ ok: true });
  });
});

app.get('/me', (req, res) =>
  req.session.userId ? res.json({ userId: req.session.userId }) : res.sendStatus(401));

app.post('/logout', (req, res) => req.session.destroy(() => res.sendStatus(204)));

app.listen(3000);`, note:`Demo password sirf samjhane ke liye. Production me secret env se hi aaye aur store Redis/DB ho.`},
  mistakes:[
    `MemoryStore ko production me chalana.`,
    `Session me poora user object aur secrets bharna.`],
  quiz:[
    {q:`Cookie me kya hota hai?`, a:`Sign kiya hua **session ID**.`},
    {q:`[[httpOnly]] kyun?`, a:`Browser ke JavaScript se cookie **padhi na ja sake**.`}],
  recap:`ID cookie me, data server par, flags sahi, store asli.`,
  can:[`Session login bana sakte ho.`, `Session aur JWT me chunav kar sakte ho.`]},

{ i:5, slug:'express-logging-pino-request-id', icon:'activity', title:'Logging — pino, request ID aur sensitive data',
  hook:`CCTV me time na ho to footage bekaar. Log me bhi kab, kaunsi request, kya hua: teeno chahiye.`,
  points:[
    `**Structured (JSON) log** search karna aasaan.`,
    `**[[pino]] / [[pino-http]]** tez aur saaf.`,
    `**Level:** debug, info, warn, error.`,
    `**Har request ka ID**; response header me bhi bhejo.`,
    `**Password, token, cookie** ko [[redact]] karo.`,
    `**stdout par likho**; jama karna platform ka kaam.`,
    `**Error ke saath stack** log karo, user ko nahi.`,
    `Gehraai: Stage 2.5 ka Observability chapter.`],
  code:{demo:false, src:`// npm install express pino pino-http
import express from 'express';
import pino from 'pino';
import { pinoHttp } from 'pino-http';
import { randomUUID } from 'node:crypto';

const logger = pino({ redact: ['req.headers.authorization', 'req.headers.cookie'] });
const app = express();

app.use(pinoHttp({
  logger,
  genReqId: (req, res) => {
    const id = randomUUID();
    res.setHeader('X-Request-Id', id);
    return id;
  },
}));

app.get('/', (req, res) => {
  req.log.info({ step: 'home' }, 'home khula');
  res.send('ok');
});

app.listen(3000);`, note:`[[curl -i localhost:3000 -H "Authorization: secret"]] chalao: log me authorization [[[Redacted]]] dikhega.`},
  mistakes:[
    `Poora [[req.body]] log karna.`,
    `Sab kuch [[console.log]] se, bina level.`],
  quiz:[
    {q:`Request ID ka faayda?`, a:`Ek request ki **saari lines** jod sakte ho.`},
    {q:`[[redact]] kya karta hai?`, a:`Sensitive field **chhupata** hai.`}],
  recap:`JSON logs, level, request ID, redact.`,
  can:[`Request logging laga sakte ho.`, `Log se sensitive data bahar rakh sakte ho.`]},

{ i:6, slug:'express-typescript-setup', icon:'code', title:'Express + TypeScript — setup aur typed handlers',
  hook:`Order slip par saaf likha ho "do roti, ek dal" to galti rasoi tak nahi pahunchti. Types wahi saaf slip hain.`,
  points:[
    `**Install:** [[typescript]], [[@types/express]], [[@types/node]], [[tsx]].`,
    `**Dev:** [[tsx watch src/server.ts]].`,
    `**Jaanch:** [[tsc --noEmit]] alag se; tsx types check nahi karta.`,
    `**[[Request<Params, ResBody, ReqBody>]]** se types.`,
    `**Types run-time par gayab:** body ko zod se phir bhi jaancho.`,
    `**[[req.user]] jodne** ko declaration merging.`,
    `**[[types: ["node"]]]** tsconfig me (TS 6+ me khud nahi judta).`,
    `TypeScript seekhne ko TypeScript Course.`],
  code:{demo:false, src:`// npm install express zod
// npm install -D typescript tsx @types/express @types/node
// src/server.ts
import express, { type Request, type Response } from 'express';
import { z } from 'zod';

const NewTodo = z.object({ title: z.string().min(1) });
type NewTodo = z.infer<typeof NewTodo>;
interface Todo extends NewTodo { id: number }

const todos: Todo[] = [];
const app = express();
app.use(express.json());

app.post('/todos', (req: Request, res: Response) => {
  const parsed = NewTodo.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'title chahiye' });
    return;
  }
  const todo: Todo = { id: todos.length + 1, ...parsed.data };
  todos.push(todo);
  res.status(201).json(todo);
});

app.listen(3000);

// tsconfig.json: { "compilerOptions": { "target": "es2022", "module": "nodenext",
//   "strict": true, "noEmit": true, "types": ["node"], "skipLibCheck": true } }
// package.json: "type": "module"`, note:`[[npx tsx watch src/server.ts]] chalao aur [[npx tsc --noEmit]] se types jaancho.`},
  mistakes:[
    `[[as NewTodo]] likh kar body ko bina jaanche maan lena.`,
    `Sirf tsx par bharosa, type check kabhi na chalana.`],
  quiz:[
    {q:`TypeScript request body jaanchta hai run-time par?`, a:`**Nahi**; zod jaisa validation chahiye.`},
    {q:`[[@types/express]] kyun?`, a:`Express ke **type definitions**.`}],
  recap:`tsx se chalao, tsc se jaancho, zod se validate.`,
  can:[`Typed Express API shuru kar sakte ho.`, `Run-time aur compile-time jaanch ka fark bata sakte ho.`]},

{ i:7, slug:'express-production-checklist', icon:'clipboard', title:'Production checklist — security, health check, process',
  hook:`Shaadi se ek din pehle list milate hain: gas, paani, bijli. Deploy se pehle bhi list milao.`,
  points:[
    `**[[NODE_ENV=production]]**.`,
    `**[[helmet]], CORS** sirf apne origin, **rate limit**.`,
    `**Body size limit** [[express.json({ limit })]].`,
    `**[[trust proxy]]** sahi set karo.`,
    `**Health:** [[/healthz]] (zinda) aur [[/readyz]] (DB tak theek).`,
    `**HTTPS** aur compression aksar reverse proxy par.`,
    `**Restart:** container, systemd ya PM2.`,
    `**Graceful shutdown**, logs, aur error tracking.`],
  code:{demo:false, src:`// npm install express helmet cors express-rate-limit
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { rateLimit } from 'express-rate-limit';

const app = express();
app.set('trust proxy', 1);          // sirf jab ek proxy aage ho
app.use(helmet());
app.use(cors({ origin: 'https://example.com' }));
app.use(express.json({ limit: '100kb' }));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));

let ready = true;
app.get('/healthz', (req, res) => res.send('ok'));
app.get('/readyz', (req, res) => res.sendStatus(ready ? 200 : 503));

app.use((req, res) => res.status(404).json({ error: 'Nahi mila' }));
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: 'Kuch galat hua' });
});

const server = app.listen(process.env.PORT || 3000);
process.once('SIGTERM', () => {
  ready = false;
  server.close(() => process.exit(0));
});`, note:`Kai servers ho to rate limit ka shared store (Redis) chahiye.`},
  mistakes:[
    `[[cors()]] sabke liye khula aur credentials ke saath laaparwahi.`,
    `Error ka stack user ko bhejna.`],
  quiz:[
    {q:`healthz aur readyz me fark?`, a:`Zinda hona vs **traffic lene layak** hona.`},
    {q:`[[trust proxy]] kyun?`, a:`Sahi **client IP** aur secure cookie ke liye.`}],
  recap:`Security headers, limits, health, shutdown, restart.`,
  can:[`Deploy se pehle API jaanch sakte ho.`, `Health endpoints bana sakte ho.`]},

{ i:8, slug:'express-capstone-project', icon:'target', title:'Project: Task Manager API — auth, database, tests aur deploy',
  hook:`Alag-alag shot ki practice ke baad poora match. Is project me Node aur Express ka sab ek saath lagta hai.`,
  points:[
    `**Features:** register, login, apne tasks ka CRUD.`,
    `**Structure:** routes, controllers, services, repository.`,
    `**Validation** har input par (zod).`,
    `**Auth** (JWT ya session) aur **ownership check**: doosre ka task na dikhe.`,
    `**PostgreSQL** ya MongoDB; pagination aur filter.`,
    `**Tests:** supertest se 401, 400, 404 wale case bhi.`,
    `**Logging, health check, rate limit.**`,
    `**Deploy** karke README me API likho.`],
  code:{demo:false, src:`// test/tasks.test.mjs   (npm install -D supertest)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import express from 'express';

// apne project me: import { app } from '../src/app.js';
const app = express();
app.use(express.json());
const tasks = [{ id: 1, owner: 'asha', title: 'Bill bharna' }];
const auth = (req, res, next) => {
  req.user = req.get('x-demo-user');            // demo; asli app me JWT/session
  return req.user ? next() : res.sendStatus(401);
};
app.get('/tasks/:id', auth, (req, res) => {
  const task = tasks.find((t) => t.id === Number(req.params.id) && t.owner === req.user);
  return task ? res.json(task) : res.sendStatus(404);
});

test('bina login 401', async () => {
  await request(app).get('/tasks/1').expect(401);
});
test('apna task milta hai', async () => {
  const res = await request(app).get('/tasks/1').set('x-demo-user', 'asha').expect(200);
  assert.equal(res.body.title, 'Bill bharna');
});
test('doosre ka task nahi milta', async () => {
  await request(app).get('/tasks/1').set('x-demo-user', 'ravi').expect(404);
});`, note:`[[node --test]] se chalao. Demo header auth sirf test samjhane ko hai, production me kabhi nahi.`},
  mistakes:[
    `Login check karna par **ownership** check bhoolna.`,
    `Sirf safal case test karna.`],
  quiz:[
    {q:`Doosre user ka task maangne par 404 kyun?`, a:`Uske **hone ka pata** bhi na chale.`},
    {q:`supertest ko port chahiye?`, a:`**Nahi**, app seedha deta hai.`}],
  recap:`Ek poora API: structure, auth, DB, tests, deploy.`,
  can:[`Portfolio layak backend bana sakte ho.`, `Har faisle ki wajah interview me bata sakte ho.`]},
];

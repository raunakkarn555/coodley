// Stage 2.5 · Chapter c2-5-1 · topics 8-12
module.exports = [
{ i:8, slug:'trpc-error-handling-trpcerror-codes', icon:'warn', title:'Error handling — TRPCError codes and client error formatting',
  hook:`Hospital ke **reception** par bataya jaata: **"Doctor chhutti par hain (404)"**, **"Aapka card nahi chala (401)"**, **"Is wing me jaana mana hai (403)"**. **Sahi shabd** se mareez **samajh jaata.** tRPC me **TRPCError ke codes** wahi **sahi shabd** hain: **kaun si galti**, **client ko kya dikhana**, aur **andar ki baat (password galat, stack) bahar nahi.**`,
  points:[
    `**TRPCError:** [[throw new TRPCError({ code: 'NOT_FOUND', message: 'todo nahi mila' })]]. **code** (galti ki kism), **message** (client ko dikhne laayak), **cause** (andar ki asli galti, bahar nahi jaati). tRPC **HTTP status** apne aap tay karta.`,
    `**Mukhya codes aur HTTP:** [[BAD_REQUEST]] **400** (galat input; zod fail par apne aap), [[UNAUTHORIZED]] **401**, [[FORBIDDEN]] **403**, [[NOT_FOUND]] **404**, [[CONFLICT]] **409** (duplicate), [[TOO_MANY_REQUESTS]] **429**, [[INTERNAL_SERVER_ERROR]] **500**; aur [[TIMEOUT]], [[PAYLOAD_TOO_LARGE]], [[PRECONDITION_FAILED]] jaise. (Asli test me **400, 403, 429, 500** dekhe; **poori list verify karo** docs me.)`,
    `**Kaun sa code kab:** **input galat** -> BAD_REQUEST. **Login nahi** -> UNAUTHORIZED. **Login hai par haq nahi** -> FORBIDDEN. **Nahi mila (ya chhupana ho)** -> NOT_FOUND. **Duplicate email** -> CONFLICT. **Bahut tezi** -> TOO_MANY_REQUESTS. **Baaki andar ki gadbad** -> INTERNAL_SERVER_ERROR. Pichhle chapter ke **HTTP status codes** wahi soch.`,
    `**Client par error:** [[TRPCClientError]]: [[e.data?.code]] (jaise [['BAD_REQUEST']]), [[e.data?.httpStatus]] ([[400]]), [[e.message]]. [[e instanceof TRPCClientError]] se pehchano. React Query me [[query.error]] / [[mutation.error]] me **wahi.** **Code par UI ka faisla** (401 -> login par bhejo).`,
    `**Zod error ka roop:** default me [[BAD_REQUEST]] aur [[message]] me **issues ka JSON array**. **Form ke liye** [[errorFormatter]] me [[zodError: error.cause instanceof ZodError ? z.flattenError(error.cause) : null]] jodo; client par [[e.data.zodError.fieldErrors]] se **field ke neeche** dikhao. (Asli test: [[{"email":["email sahi do"],"age":["18+ chahiye"]}]].)`,
    `**Andar ki baat leak mat karo (sabse zaroori):** agar handler me **seedha [[throw new Error('db password galat: secret123')]]** ho, to tRPC **INTERNAL_SERVER_ERROR** banata, **par message waisa ka waisa client ko chala jaata**, aur **stack bhi** (production me nahi). **Asli test me mila.** Isliye: **expected galtiyan TRPCError** (saaf message), **anjaan galti** ko **log karo** aur client ko **generic** message.`,
    `**errorFormatter se safai:** [[initTRPC.create({ errorFormatter({ shape, error }) { ... } })]]. **Production me** [[stack: undefined]]; **INTERNAL_SERVER_ERROR** ka **message badal** ke "kuch gadbad hui" karo (asli galti log me). **NODE_ENV=production** me tRPC **stack** hata deta (**isServer/isDev** settings; **verify karo**).`,
    `**Error middleware (logging):** ek middleware me [[try { return await next() } catch (e) { log(e); throw e }]] ya [[onError]] option adapter me ([[createExpressMiddleware({ onError({ error, path }) { ... } })]]): **har 500 ek jagah log + Sentry.** **Expected (4xx)** ko **error alert** na banao (shor).`,
    `**Galtiyan:** (1) **Raw Error throw** (message leak). (2) **Sab kuch INTERNAL_SERVER_ERROR/BAD_REQUEST.** (3) **401/403 ulta.** (4) **Stack production me.** (5) **Client par e.message ko seedha user ko** (JSON ya andar ki baat). (6) **500 ko log na karna.** (7) **Zod error ko field me na todna.**`
  ],
  code:{demo:false, src:`import { initTRPC, TRPCError } from '@trpc/server';
import { z, ZodError } from 'zod';

const t = initTRPC.create({
  errorFormatter({ shape, error }) {
    return {
      ...shape,
      data: {
        ...shape.data,
        stack: undefined,                                    // production me stack nahi
        zodError: error.cause instanceof ZodError ? z.flattenError(error.cause) : null,
      },
    };
  },
});
const appRouter = t.router({
  signup: t.procedure
    .input(z.object({ email: z.email('email sahi do'), age: z.number().min(18, '18+ chahiye') }))
    .mutation(() => ({ ok: true })),
  boom: t.procedure.query(() => { throw new Error('db password galat: secret123'); }),   // KHATARNAAK
  slow: t.procedure.query(() => { throw new TRPCError({ code: 'TOO_MANY_REQUESTS', message: 'dheere' }); }),
});

// Asli me chalaya (createCaller / HTTP):
//   signup({ email:'x', age:10 }) -> BAD_REQUEST, fieldErrors: {"email":["email sahi do"],"age":["18+ chahiye"]}
//   boom()  -> INTERNAL_SERVER_ERROR, message: "db password galat: secret123"   <- LEAK! (HTTP par bhi)
//   slow()  -> TOO_MANY_REQUESTS (429), message "dheere"
//
// Client:
//   catch (e) { if (e instanceof TRPCClientError) console.log(e.data?.code, e.data?.httpStatus); }
//   -> BAD_REQUEST 400   |   FORBIDDEN 403`, note:`TRPCError se saaf code aur message. Raw Error ka message client tak chala jaata (asli me dekha), isliye anjaan galti ko log karo aur generic message do.`},
  mistakes:[
    `**Handler me seedha raw Error throw karna.** Uska message (aur dev me stack) client tak chala jaata; expected galti TRPCError se do, anjaan ko log karke generic message.`,
    `**Sab galtiyon ko ek hi code dena.** Client sahi behave nahi kar paata; 400/401/403/404/409/429 ka sahi use karo.`],
  quiz:[
    {q:`tRPC me 401 aur 403 ke liye kaun se codes?`, a:`**UNAUTHORIZED (401):** pehchaan nahi/galat token. **FORBIDDEN (403):** pehchaan hai par ijazat nahi. Dono alag sawal hain, client inpar alag behave karta.`},
    {q:`Raw Error throw karna kyun khatarnaak hai?`, a:`tRPC use INTERNAL_SERVER_ERROR banata par **message client tak chala jaata** (asli me mila: "db password galat..."), dev me stack bhi. **Expected galtiyan TRPCError**, anjaan ko **log** karke **generic message** do.`}],
  recap:`TRPCError(code, message, cause): BAD_REQUEST 400, UNAUTHORIZED 401, FORBIDDEN 403, NOT_FOUND 404, CONFLICT 409, TOO_MANY_REQUESTS 429, INTERNAL_SERVER_ERROR 500. Client par TRPCClientError (e.data.code/httpStatus). Zod error errorFormatter se fieldErrors. Raw Error ka message leak hota: generic message, stack production me nahi, 500 ek jagah log/Sentry.`,
  can:[`TRPCError se sahi codes aur messages de sakte ho aur client par pakad sakte ho.`, `errorFormatter se zod errors field-wise aur sensitive info chhupa sakte ho.`]},

{ i:9, slug:'trpc-batching-subscriptions-file-upload-caveats', icon:'activity', title:'Batching, subscriptions and file upload caveats',
  hook:`Courier wala **ek chakkar me kai parcel** uthaye to **petrol bache** (batching). Kabhi **radio ki tarah** server **khud bolta rahe** (subscription). Aur **bhaari saman (file)** courier ke thele me nahi, **alag truck (storage)** me. tRPC me teeno ke **khaas niyam aur jaal.**`,
  points:[
    `**Batching:** **kai procedure calls ek HTTP request** me. [[httpBatchLink]] ye **default** karta: component ne [[hello]] aur [[todo.list]] **ek saath** manga to **ek hi request** gayi ([[/trpc/hello,todo.list?batch=1]]). **Fayda:** **kam network round-trips.** Asli test me [[Promise.all]] ke do calls ek batch me gaye.`,
    `**Batching ke jaal:** (1) **URL lamba** ho sakta (GET me input URL me) — [[maxURLLength]] option. (2) **Ek dheema call poore batch ko rok** sakta (**saath me aaye jawab**). Tab **[[httpBatchStreamLink]]** (jawab **tukdon me stream**) ya **dheeme call ko alag** link se ([[splitLink]]). (3) **Debug** me ek request me kai procedures. (**Naam aur options verify karo.**)`,
    `**splitLink:** **kaam ke hisaab se alag link**: [[splitLink({ condition: (op) => op.type === 'subscription', true: httpSubscriptionLink(...), false: httpBatchLink(...) })]]. **Queries/mutations batch**, **subscription alag** (SSE). Asli test me yahi lagaya.`,
    `**Subscriptions (live data):** **server client ko khud data bhejta**: chat, live score, progress. **tRPC 11:** **async generator** ([[async function* ]]) + **SSE** ([[httpSubscriptionLink]], **Server-Sent Events**, pehle dekha). **Purana tareeka:** [[wsLink]] (**WebSocket**). Asli test: countdown [[tick 3, tick 2, tick 1, khatam]].`,
    `**Subscription ka code:** [[t.procedure.subscription(async function* () { for (...) { yield value; await sleep } })]]. Client [[client.countdown.subscribe(undefined, { onData, onComplete, onError })]]. **Browser me [[EventSource]]** built-in; **Node me ponyfill** ([[eventsource]] package) chahiye. **Auto-reconnect** SSE ka hissa.`,
    `**Subscription ke jaal:** (1) **Auth** — SSE me **custom headers** mushkil (EventSource limit): **cookie** ya **token URL/connectionParams** (**verify karo** aur token URL me logs me aata!). (2) **Connection ki ginti** (har client ek khula connection; **scale** par dhyan, **proxy/nginx timeouts** badhao). (3) **Serverless** (Vercel) me **lamba connection** nahi chalta. (4) **Cleanup** (client gaya to server loop ruke).`,
    `**File upload ka jaal:** tRPC **JSON** ke liye bana. **File (binary)** ke liye: tRPC 11 me **FormData/File input** ka samarthan hai (**experimental/naya**, **verify karo**), par **bhaari file ko API server se guzarna** acha nahi (memory, timeout). **Behtar:** **presigned URL** (pichhle chapter ka S3 topic): **tRPC se URL maango, client seedha S3 par upload kare**, phir **tRPC se key save.** Ya **alag REST/multer route.**`,
    `**Kab kya:** **chhoti file (avatar)**: FormData/multer route chal sakta. **Badi/kai file**: **presigned URL**. **File upload tRPC se hi ho zaroori nahi**; **alag REST route** (Express me **sath-sath mount**) theek hai. **Seekha:** **ek tool har kaam ke liye nahi.**`,
    `**Galtiyan:** (1) **Batch ke andar dheema call** poore batch ko atkaye. (2) **URL lamba** (bahut bada input GET me). (3) **Subscription me auth bhoolna.** (4) **Serverless par subscription.** (5) **Badi file JSON/tRPC se.** (6) **Subscription cleanup** na karna. (7) **Node me EventSource** bina ponyfill.`
  ],
  code:{demo:false, src:`// sub.ts  (asli me chalaya: tRPC 11 + eventsource)
import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import { createTRPCClient, httpSubscriptionLink, splitLink, httpBatchLink } from '@trpc/client';
import { EventSource } from 'eventsource';                    // Node me ponyfill

const t = initTRPC.create();
const appRouter = t.router({
  ping: t.procedure.query(() => 'pong'),
  countdown: t.procedure.subscription(async function* () {
    for (let i = 3; i > 0; i--) {
      yield i;                                                // har yield ek server-sent event
      await new Promise((r) => setTimeout(r, 100));
    }
  }),
});
type AppRouter = typeof appRouter;

const port = 3411;
createHTTPServer({ router: appRouter }).listen(port);

const client = createTRPCClient<AppRouter>({
  links: [splitLink({
    condition: (op) => op.type === 'subscription',
    true: httpSubscriptionLink({ url: 'http://localhost:' + port, EventSource: EventSource as any }),
    false: httpBatchLink({ url: 'http://localhost:' + port }),   // queries/mutations batch me
  })],
});

console.log(await client.ping.query());                        // pong
client.countdown.subscribe(undefined, {
  onData: (n) => console.log('tick', n),                       // tick 3, tick 2, tick 1
  onComplete: () => console.log('khatam'),
});

// Batching: Promise.all([client.hello.query(), client.todo.list.query()])  -> ek HTTP request
//   GET /trpc/hello,todo.list?batch=1&input=...
// Badi file: tRPC se presigned URL maango, client seedha S3 par upload kare.`, note:`Queries batch me, subscription SSE par (splitLink). Natija: pong, tick 3, 2, 1, khatam. Badi file ke liye presigned URL; API server se guzaro mat.`},
  mistakes:[
    `**Badi file ko tRPC/JSON se guzarna.** Server memory aur timeout par bojh; presigned URL se seedha storage par upload karao.`,
    `**Subscription me auth bhoolna ya serverless par chalana.** Koi bhi sun sakta; aur serverless me lamba connection nahi tikta.`],
  quiz:[
    {q:`Batching kya hai aur uska jaal kya?`, a:`**Kai procedure calls ek HTTP request** me ([[httpBatchLink]]): round-trips kam. **Jaal:** URL lamba ho sakta, aur **ek dheema call poore batch ko rok** sakta; tab stream link ya [[splitLink]].`},
    {q:`tRPC me badi file upload kaise karein?`, a:`API server se guzarne ki jagah **presigned URL**: tRPC se URL maango, **client seedha S3 par** upload kare, phir tRPC se **key save.** Chhoti file ke liye FormData ya alag multer route.`}],
  recap:`Batching kai calls ek request me (round-trips kam) par URL lamba aur dheema call ka jaal; splitLink/stream link. Subscriptions tRPC 11 me async generator + SSE (httpSubscriptionLink), purana wsLink; auth, connection ginti, serverless ka dhyan. File upload JSON ka kaam nahi: presigned URL ya alag REST route.`,
  can:[`splitLink se queries batch aur subscription alag kar sakte ho aur ek subscription chala sakte ho.`, `Badi file upload ka sahi tareeka (presigned URL) samjha sakte ho.`]},

{ i:10, slug:'testing-trpc-procedures-createcaller', icon:'check', title:'Testing tRPC procedures with createCaller',
  hook:`Rasoiya ka khana **grahak ko parosne se pehle** tum **seedha rasoi me chakh** lete ho. Beech me **waiter, table, menu** ki zaroorat nahi. tRPC me **createCaller** wahi hai: **HTTP, server, port ke bina** procedure **seedha function ki tarah** bulao, **context khud do**, **natija jaancho.** **Tez, saaf, aur bharosemand.**`,
  points:[
    `**createCaller kya hai:** **router ke procedures ko seedha server-side function ki tarah** bulana: [[const caller = createCaller(ctx); await caller.todo.create({ title })]]. **HTTP nahi, network nahi**, par **input validation, middleware, context sab chalte** (asli me chalaya). Isliye **integration jaisa asli** aur **unit jaisa tez.**`,
    `**Setup:** [[const createCaller = t.createCallerFactory(appRouter)]] (initTRPC ke [[t]] se). **Context khud do**: [[createCaller({ user: { id: 1, role: 'user' } })]]. **Alag users ke alag callers** ([[anon]], [[asha]], [[admin]]). **Test me token verify ki zaroorat nahi**, **seedha user** de do.`,
    `**Kya jaanchein:** (1) **Sahi input** par sahi natija. (2) **Galat input** par [[BAD_REQUEST]] (**zod fail**). (3) **Bina login** [[UNAUTHORIZED]]. (4) **Galat role** [[FORBIDDEN]]. (5) **Doosre ka data** [[NOT_FOUND]] (ownership). (6) **Side-effects** (DB me row bani). Asli test me **anon/user/admin** teeno raste jaanche.`,
    `**Error jaanchna:** [[await expect(caller.admin.stats()).rejects.toMatchObject({ code: 'FORBIDDEN' })]] (**Jest/Vitest**). Ya [[try/catch]] me [[e.code]]. [[TRPCError]] ka **[[code]]** dekho, message nahi (message badal sakta). **Zod error** par [[BAD_REQUEST]] aur [[cause]] ZodError.`,
    `**Database ke saath:** **test DB** (pichhle chapter ka **in-memory SQLite / testcontainers**) context me **[[db]]** ke roop me do. **Har test ko naya DB** ([[beforeEach]]). Asli test me **node:sqlite memory DB** use kiya aur **ravi ne asha ka note nahi hataya** jaanch li.`,
    `**Mocks:** **bahari seva** (mail, payment) ko **context me inject** karo ([[ctx.mailer]]) aur **test me nakli** do (**dependency injection**) — [[jest.mock]] se aasaan. **Procedure ko mock mat karo**, **uski bahari cheezein** karo.`,
    `**Caller vs HTTP test:** **caller:** tez, **zyadatar logic** ke liye. **HTTP (supertest + adapter)** thoda: **adapter, headers, CORS, cookies, batching** asli me jaanchne ke **kuch** tests. **Pyramid:** **bahut caller tests**, **kuch HTTP**, **kam e2e.** (Pichhle chapter ka pyramid.)`,
    `**Client component tests:** **React component** ka test **MSW** se (network nakli) ya **asli test server** par; **tRPC ke 'msw' helpers** bhi hain (**verify karo**). Asli test me **component ko asli tRPC server** par chalaya (list aayi, naya jodne par badhi). Ya **QueryClient** me **data pehle se bhar** do.`,
    `**Galtiyan:** (1) **Sirf happy path.** (2) **Context me asli token/DB** (dheema, jhanjhat). (3) **Tests ke beech DB ka data** bacha. (4) **Message par assert** (code par karo). (5) **Procedure ko hi mock** kar dena (kuch nahi jaancha). (6) **Auth ke teeno case** (anon/user/admin) na jaanchna. (7) **Sab HTTP se** (dheema).`
  ],
  code:{demo:false, src:`// caller.test.ts   (asli me chalaya; Jest/Vitest me expect(...).rejects.toMatchObject bhi chalega)
import { createCallerFactory } from './trpc';
import { appRouter } from './router';

const createCaller = createCallerFactory(appRouter);

async function run() {
  const anon = createCaller({ user: null });
  console.log(await anon.hello({ name: 'Asha' }));                       // { message: 'Namaste, Asha' }
  try { await anon.todo.list(); } catch (e: any) { console.log('anon list ->', e.code, '-', e.message); }

  const asha = createCaller({ user: { id: 1, role: 'user' } });
  console.log('create ->', await asha.todo.create({ title: '  Zod padho ' }));
  try { await asha.todo.create({ title: '' }); } catch (e: any) { console.log('khaali title ->', e.code); }
  try { await asha.admin.stats(); } catch (e: any) { console.log('user admin ->', e.code, '-', e.message); }

  const root = createCaller({ user: { id: 2, role: 'admin' } });
  console.log('admin stats ->', await root.admin.stats());
}
run();

// Natija:
//  { message: 'Namaste, Asha' }
//  anon list -> UNAUTHORIZED - login karo
//  create -> { id: 2, title: 'Zod padho', done: false, ownerId: 1 }     (trim hua)
//  khaali title -> BAD_REQUEST
//  user admin -> FORBIDDEN - sirf admin
//  admin stats -> { total: 2 }`, note:`HTTP ke bina procedures seedha bulaye. Input validation, middleware, auth sab chale. Anon, user aur admin teeno raste jaanche.`},
  mistakes:[
    `**Sirf happy path test karna.** Auth, validation aur ownership ke galat raste hi asli bug chhupate; anon, user aur admin teeno jaancho.`,
    `**Error ke message par assert karna.** Message badal sakta; TRPCError ke code par assert karo.`],
  quiz:[
    {q:`createCaller se test ka fayda kya hai?`, a:`Procedure ko **HTTP/port ke bina** seedha bulate, par **input validation, middleware, context sab chalte.** Isliye **tez** aur **asli jaisa**; alag-alag users ka context seedha de sakte.`},
    {q:`tRPC tests me kaun kaun se raste jaanchne chahiye?`, a:`**Sahi input**, **galat input (BAD_REQUEST)**, **bina login (UNAUTHORIZED)**, **galat role (FORBIDDEN)**, **doosre ka data (NOT_FOUND)**, aur side-effects (DB me row).`}],
  recap:`createCaller procedures ko seedha function ki tarah bulata (validation, middleware, context ke saath, HTTP ke bina). Context khud do (anon/user/admin), test DB inject, bahari seva DI se nakli. Code par assert. Pyramid: bahut caller tests, kuch HTTP (adapter, headers, batching), kam e2e. Auth ke teeno case aur ownership zaroor.`,
  can:[`createCaller se tRPC procedures ke sahi aur galat dono raste test kar sakte ho.`, `Caller test aur HTTP test ka baatwara samjha sakte ho.`]},

{ i:11, slug:'build-notes-app-trpc-prisma-zod', icon:'book', title:'Build: a todo or notes app with Next.js/Express + tRPC + Prisma and Zod validation',
  hook:`Ab tak tRPC ke **purze** padhe: procedure, zod, context, auth, client. Ab **poori gaadi** banate hain: **Notes app.** Jaise **ghar banana**: pehle **naksha**, phir **neev (DB)**, **deewar (procedures)**, **darwaza (auth)**, phir **bijli (client)**, aur aakhir me **jaanch**. Tumhare paas **ek kaam karti, type-safe, surakshit** app hogi.`,
  points:[
    `**Kya banana hai:** **Notes app**: login wala user **apne notes** banaye, dekhe, khoje, hataye. **Express + tRPC** server, **React** client, **Prisma** (DB), **zod** (jaanch). **Zaroori suraksha:** **sirf apne notes** (ownership), **input seema**, **error me leak nahi.**`,
    `**Step 1 — Naksha:** **data:** [[Note { id, ownerId, title, body, createdAt }]]. **Procedures:** [[notes.list({ q? })]], [[notes.create({ title, body })]], [[notes.remove({ id })]]. **Auth:** har procedure **login ke baad** ([[protectedProcedure]]). Pehle **kagaz par**, phir code.`,
    `**Step 2 — DB (Prisma):** [[schema.prisma]] me [[model Note { id Int @id @default(autoincrement()); ownerId Int; title String; body String @default(""); createdAt DateTime @default(now()) }]], [[npx prisma migrate dev]]. **Context me [[db]] (PrismaClient) ek baar** (har request naya nahi). **Asli test me [[node:sqlite]]** (Prisma ke engine ke bina) use kiya; **Prisma ka code comment me**, **verify karo.** (**Unit 3** me DB ka poora.)`,
    `**Step 3 — Router:** [[list]] me [[WHERE ownerId = ctx.userId AND title LIKE ?]], [[ORDER BY id DESC]]; [[create]] me **zod input** ([[title]] trim, 1-80; [[body]] max 2000, default ''), **ownerId ctx se**; [[remove]] me **[[DELETE ... WHERE id = ? AND ownerId = ?]]** aur [[changes === 0]] to [[NOT_FOUND]]. Sab **ek file** ([[notes.ts]]).`,
    `**Step 4 — Auth (context):** [[createContext]] me **JWT/session** se [[userId]]; [[authed = t.procedure.use(...)]] jo [[ctx.userId]] **non-null** kare. (Pichhle chapter ka **auth** yahan **jodo.**) **Login/signup** alag **REST route ya tRPC procedure** ho sakta.`,
    `**Step 5 — Express par mount:** [[app.use('/trpc', createExpressMiddleware({ router: appRouter, createContext, onError }))]], saath me **cors, helmet, rate limit** (Security chapter). **[[export type AppRouter]].**`,
    `**Step 6 — Client (React):** [[TRPCProvider + QueryClientProvider]]; [[useQuery(trpc.notes.list.queryOptions({ q }))]], [[useMutation(...create...)]] ke baad [[invalidateQueries]]. **Form** me zod ka **wahi schema** ya field errors ([[errorFormatter]]). **Loading/error/empty** haalat sambhalo.`,
    `**Step 7 — Test:** **createCaller** se: (1) create ke baad list me. (2) **search** ([[q]]). (3) **doosre user ko nahi dikhta.** (4) **ravi ne asha ka note hataya -> NOT_FOUND.** (5) **anon -> UNAUTHORIZED.** (6) **khaali title -> BAD_REQUEST.** Asli me **sab pass**, neeche natija. **Component test** React Query ke saath.`,
    `**Interview me kaise bologe:** "Maine **Express + tRPC + Prisma + zod** ka notes app banaya: **router ka type** frontend ne import kiya (**end-to-end type safety, bina codegen**); **zod se input**, **context me user**, **protectedProcedure**, **ownership SQL me**; **createCaller** se tests; **errorFormatter** se leak roka." **Agle kadam:** pagination, optimistic updates, deploy (Docker + CI), Sentry.`
  ],
  code:{demo:false, src:`// notes.ts  (asli me chalaya; Prisma ki jagah node:sqlite, Prisma ka roop comment me)
import { initTRPC, TRPCError } from '@trpc/server';
import { z } from 'zod';
import { DatabaseSync } from 'node:sqlite';

export function createDb() {
  const db = new DatabaseSync(':memory:');
  db.exec('CREATE TABLE notes (id INTEGER PRIMARY KEY, ownerId INTEGER NOT NULL, title TEXT NOT NULL, body TEXT NOT NULL DEFAULT "", createdAt TEXT NOT NULL)');
  return db;
}
// Prisma me: model Note { id Int @id @default(autoincrement()) ownerId Int title String body String @default("") createdAt DateTime @default(now()) }

type Ctx = { db: DatabaseSync; userId: number | null };
const t = initTRPC.context<Ctx>().create();
const authed = t.procedure.use(({ ctx, next }) => {
  if (ctx.userId == null) throw new TRPCError({ code: 'UNAUTHORIZED' });
  return next({ ctx: { ...ctx, userId: ctx.userId } });
});

const noteInput = z.object({ title: z.string().trim().min(1).max(80), body: z.string().max(2000).default('') });

export const appRouter = t.router({
  notes: t.router({
    list: authed.input(z.object({ q: z.string().optional() }).optional()).query(({ ctx, input }) => {
      const like = '%' + (input?.q ?? '') + '%';
      return ctx.db.prepare('SELECT id, title, body, createdAt FROM notes WHERE ownerId = ? AND title LIKE ? ORDER BY id DESC').all(ctx.userId, like);
    }),
    create: authed.input(noteInput).mutation(({ ctx, input }) => {
      const r = ctx.db.prepare('INSERT INTO notes (ownerId, title, body, createdAt) VALUES (?, ?, ?, ?)')
        .run(ctx.userId, input.title, input.body, new Date().toISOString());
      return { id: Number(r.lastInsertRowid), ...input };
    }),
    remove: authed.input(z.object({ id: z.number().int() })).mutation(({ ctx, input }) => {
      const r = ctx.db.prepare('DELETE FROM notes WHERE id = ? AND ownerId = ?').run(input.id, ctx.userId);   // ownership SQL me
      if (r.changes === 0) throw new TRPCError({ code: 'NOT_FOUND' });
      return { id: input.id };
    }),
  }),
});
export type AppRouter = typeof appRouter;
export const createCaller = t.createCallerFactory(appRouter);

// Test (createCaller) ka natija (asli me chalaya):
//  create: { id: 1, title: 'Pehla note', body: '' }
//  asha list: [ 'Zod notes', 'Pehla note' ]        search("Zod"): [ 'Zod notes' ]
//  ravi list: 0                                    ravi ne asha ka note hataya -> NOT_FOUND
//  asha delete -> { id: 1 }   anon -> UNAUTHORIZED   khaali title -> BAD_REQUEST`, note:`Poora server-side router ek file me, ownership SQL me. Prisma ka model comment me, asli test node:sqlite par. Express mount aur React client pichhle topics wale hi.`},
  mistakes:[
    `**Ownership sirf list me lagana, remove me nahi.** Koi bhi login wala doosre ka note hata sakta; DELETE me ownerId zaroor.`,
    `**Poora app ek saath likhna.** Pehle ek procedure (create), test, phir baaki; galti dhundhna aasaan rehta hai.`],
  quiz:[
    {q:`Notes app me ownership kaise surakshit ki gayi?`, a:`**ownerId ctx se** (client se nahi), **list me [[WHERE ownerId]]**, aur **remove me [[DELETE ... WHERE id AND ownerId]]** ke saath [[changes === 0]] par [[NOT_FOUND]]. Doosre ka data na dikhta na hat-ta.`},
    {q:`Is app me end-to-end type safety kahan se aati hai?`, a:`Server ka [[export type AppRouter = typeof appRouter]] client [[import type]] se leta; **zod input** aur **return** ka type client ko apne aap milta, **bina codegen**.`}],
  recap:`Notes app: Express + tRPC + Prisma + zod. Naksha pehle, DB model, router (list/create/remove) me zod input, ctx se ownerId, DELETE me ownership. Auth context + protectedProcedure, Express par mount (cors/helmet/rate limit), React Query client. createCaller tests (ownership, anon, validation). Interview ke liye type safety, validation, ownership aur tests ki kahani.`,
  can:[`Ek chhota full-stack notes app tRPC + zod + DB ke saath surakshit tarah se bana sakte ho.`, `Is project ko interview me type safety, ownership aur tests ke saath samjha sakte ho.`]},

{ i:12, slug:'interview-trpc-tradeoffs-vs-rest', icon:'help', title:'Interview: What are the trade-offs of tRPC compared to REST?',
  hook:`Interviewer ne poocha: **"tRPC REST se kaise alag? Kab use karoge, kab nahi?"** Ye **"naye tool" wala** sawal hai: wo dekhta hai ki tum **sirf hype** ke peeche ho ya **trade-off samajhte** ho. Jawab **ek taraf ka nahi**, **dono ke fayde-nuksan** aur **kab kaun** ho.`,
  points:[
    `**Pehle ek line me bolo:** "**tRPC TypeScript apps ke liye end-to-end type safety** deta hai: server ke procedures ka **type client seedha import** karta, **bina schema/codegen.** **REST ek open, language-independent standard** hai jo **public API aur kai clients** ke liye behtar. **Dono ka kaam alag**, **kaun kab** ye **grahak aur team** par."`,
    `**tRPC ke fayde:** (1) **Type safety bina codegen**: rename/refactor **safe**, galti **compile me.** (2) **Tez development**: schema/docs alag nahi, **autocomplete.** (3) **Zod se runtime validation** ek jagah. (4) **React Query** ke saath bahut achha. (5) **Chhota boilerplate.**`,
    `**tRPC ke nuksan:** (1) **Sirf TypeScript** (dono taraf), **ek repo/shared type.** (2) **Bahar ke clients ke liye mushkil**: **mobile (non-TS), partners, curl** — tRPC ka wire format **standard REST nahi.** (3) **HTTP semantics kam**: **cache (CDN/HTTP)**, **status codes**, **URLs** REST jaisa nahi. (4) **Tooling**: API gateways, OpenAPI docs, monitoring **REST ke liye zyada.** (5) **Coupling**: frontend-backend **tight**, **versioning** mushkil.`,
    `**REST ke fayde:** **universal** (har language/tool/browser), **HTTP cache aur CDN**, **public API ka maanak**, **OpenAPI** se docs/SDK, **loosely coupled**, **seekhna aasaan.** **Nuksan:** **contract alag** (OpenAPI maintain), **over/under-fetching**, **type safety codegen par** nirbhar.`,
    `**Kab tRPC chunoge:** **ek hi team full-stack TypeScript**, **ek web app (Next.js/React)**, **internal API** (bahar koi nahi), **tez iteration.** **Kab REST:** **public/partner API**, **mobile + web (non-TS)**, **alag teams/repos**, **webhooks/OAuth callbacks**, **caching** zaroori. **Mila-jula**: tRPC apne frontend ke liye, REST bahar ke liye.`,
    `**GraphQL se tulna (agar poochhe):** GraphQL **client ko field chunne** deta (**kai clients**), **schema contract**, par **N+1/complexity/cache** ka kharcha. tRPC **simple, TS-only**, **field chunna nahi** (procedure jo return kare wahi). **Alag sawal ke alag hal.**`,
    `**Suraksha ka mudda (bonus):** tRPC me bhi **auth, ownership (IDOR), input validation, rate limit, error leak** wahi zaroori. **Type safety = suraksha nahi.** **Raw Error ka message leak** ho sakta (**asli me dekha**); isliye **TRPCError + errorFormatter.** Ye batane se **gehrai** dikhti hai.`,
    `**Galtiyan (jo mat bolna):** "tRPC REST ko replace kar deta" ya "tRPC me validation ki zaroorat nahi, types hain" ya "tRPC sabse tez hai." Aur **sirf fayde** mat gino: **nuksan batana** paripakvata dikhata. **Anubhav jodo:** "Maine notes app me tRPC + zod + createCaller tests use kiye."`
  ],
  code:{demo:false, src:`// Zubani dhaancha (30-40 second): "kya, kyun, kab"

// 1) tRPC kya: TypeScript functions ko remote bulana; router ka TYPE client import karta
//    -> end-to-end type safety bina codegen.
type AppRouter = typeof appRouter;                    // client sirf ye type leta

// 2) Fayde: rename-safe, tez development, zod se runtime jaanch, React Query ke saath.
// 3) Nuksan: sirf TypeScript, bahar ke clients ke liye mushkil, HTTP cache/semantics kam, tight coupling.
// 4) Kab: ek full-stack TS team, ek web app, internal API   ->  tRPC
//    Kab nahi: public/partner API, non-TS clients, webhooks, caching zaroori  ->  REST (ya GraphQL)
// 5) Mila-jula: apne frontend ke liye tRPC, bahar ke liye REST (Express par alag mount)
// 6) Suraksha: type safety != suraksha. Auth, ownership, validation, rate limit, error leak phir bhi zaroori.

// Yaad rakhne ka sutra:  "Apni TS team ke andar tRPC, bahar ki duniya ke liye REST."`, note:`Jawab ka dhaancha: kya, fayde, nuksan, kab kaun, mila-jula, suraksha. Aakhir me ek anubhav ki line.`},
  mistakes:[
    `**Sirf fayde ginna.** Interviewer trade-off sunna chahta hai; nuksan (sirf TS, public API, cache, coupling) bhi batao.`,
    `**Type safety ko suraksha samajhna.** tRPC me bhi auth, ownership, validation aur error leak ka dhyan zaroori hai.`],
  quiz:[
    {q:`tRPC ke bade fayde aur nuksan 30 second me batao.`, a:`**Fayde:** end-to-end type safety bina codegen, rename-safe, tez development, zod validation. **Nuksan:** sirf TypeScript, bahar ke clients ko mushkil, HTTP cache/semantics kam, frontend-backend tight coupling.`},
    {q:`Kab tRPC aur kab REST chunoge?`, a:`**tRPC:** ek full-stack TypeScript team, internal web app. **REST:** public/partner API, non-TS/mobile clients, webhooks, caching zaroori. Mila-jula bhi: apne frontend ke liye tRPC, bahar ke liye REST.`}],
  recap:`tRPC: TS-only end-to-end type safety, rename-safe, tez, zod, React Query; par bahar ke clients, HTTP cache/semantics, coupling kamzor. REST: universal, cache, OpenAPI, public API; contract alag. Apni TS team me tRPC, bahar ke liye REST, mila-jula theek. Type safety suraksha nahi. Jawab me nuksan aur anubhav jodo.`,
  can:[`Interview me tRPC aur REST ke trade-offs saaf dhaanche me bata sakte ho.`, `Kab kaun chunna hai, ek jhatke me samjha sakte ho.`]},
];

// Stage 2.5 · Chapter c2-5-1 (tRPC & End-to-End Type Safety) · topics 0-3
module.exports = [
{ i:0, slug:'trpc-problem-shared-types-no-codegen', icon:'swap', title:'Problem tRPC solves — shared types between frontend and backend without codegen',
  hook:`Maa ne tumhe **bazaar bheja**: **"2 kilo aloo laana."** Tum **1 kilo** laaye, ya **pyaaz** le aaye. Kyunki **parchi me likha aur tumne samjha** alag. Frontend aur backend ka bhi yahi: backend **user ka naam [[name]]** bhejta, frontend **[[fullName]]** padhta. **Bina chalaye pata nahi chalta.** **tRPC** me **parchi ek hi**: backend badla to frontend ka code **likhte hi laal** ho jaata.`,
  points:[
    `**Purani takleef:** frontend [[fetch('/api/todos')]] karta aur **maan leta** ki jawab [[{ id, title }]] hoga. Backend ne **field ka naam badla** ([[title]] -> [[name]]) to **frontend chupchaap toot** gaya: **undefined dikha**, **runtime** par pata chala, **kabhi user ne** dekha. **API ka "contract"** sirf **dimaag/docs** me tha, **code me nahi.**`,
    `**Purane hal:** (1) **Haath se types** dono taraf likho (duplicate, **alag ho jaate**). (2) **OpenAPI + codegen**: spec se client banao (**ek extra kadam**, aur **purana ho sakta**). (3) **GraphQL codegen**: schema se types. **Sab me ek beech ka generator/file** hai jo **sync se baahar** ho sakti.`,
    `**tRPC ka idea:** **frontend aur backend dono TypeScript** me, aur **ek hi repo (ya shared type)**. Backend ke **router ka TYPE** ([[typeof appRouter]]) frontend **import** karta (sirf **type**, code nahi). Phir [[client.todo.create.mutate({ title })]] me **TypeScript khud jaanta** ki input kya, output kya. **Koi generator nahi, koi schema file nahi.**`,
    `**"End-to-end type safety" ka matlab:** **input ki jaanch (zod)** se **types nikalte**, **procedure ka output** ka type apne aap, aur **client ko wahi** milta. **Galat input/galat naam** likhte hi **editor me laal**, **build me error**, **chalane se pehle.** Neeche asli [[tsc]] ke error dikhaye hain.`,
    `**Autocomplete ka maza:** [[client.]] likho to editor **saare procedures** suggest karta ([[todo.list]], [[todo.create]]); [[.mutate({ ]] par **kaun si fields chahiye**; jawab par [[.]] likho to **fields ki list.** **API docs padhne ki zaroorat kam**, kyunki **code hi docs.** **Rename** karo to **sab jagah** badal jaata (**refactor safe**).`,
    `**Asli me chalaya (tsc ke error):** [[c.todo.create.mutate({ title: 123 })]] par **Type 'number' is not assignable to type 'string'.** [[c.todo.make.mutate(...)]] par **Property 'make' does not exist**. [[const n: number = r.message]] par **Type 'string' is not assignable to type 'number'.** **Teeno galtiyan production se pehle** pakdi gayin.`,
    `**Kya "magic" nahi:** **runtime** par bhi **jaanch zaroori**: type sirf **compile time** me. Isliye **input ko zod se runtime par** bhi jaancho (agle topics). **Bahar ke log** (mobile app, partner, curl) **TypeScript nahi** use karte, unko **tRPC se bachna** (REST/OpenAPI behtar). tRPC **apni hi team ke full-stack TypeScript app** ke liye.`,
    `**Shart (kab chalega):** (1) **Dono TypeScript.** (2) **Monorepo ya ek repo** (type import ke liye; ya **package**). (3) **Strict TypeScript** ([[strict: true]], warna type safety adhoori). **Next.js + tRPC**, **T3 stack** me aam. **Alag-alag repos/teams/languages** me **mushkil.**`,
    `**Galtiyan:** (1) **Sochna ki tRPC runtime validation hai** (zod chahiye). (2) **Public API** ke liye tRPC (clients TS nahi). (3) **TypeScript strict off.** (4) **Router ka code frontend me import** (sirf type import karo: [[import type]]). (5) **Types ko upar-upar maanna** (data DB se alag aaya to). (6) **Har project me** tRPC.`
  ],
  code:{demo:false, src:`// router.ts  (server)
import { z } from 'zod';
import { initTRPC } from '@trpc/server';
const t = initTRPC.create();

export const appRouter = t.router({
  hello: t.procedure
    .input(z.object({ name: z.string().optional() }).optional())
    .query(({ input }) => ({ message: 'Namaste, ' + (input?.name ?? 'duniya') })),
  todo: t.router({
    create: t.procedure
      .input(z.object({ title: z.string().min(1) }))
      .mutation(({ input }) => ({ id: 1, title: input.title })),
  }),
});
export type AppRouter = typeof appRouter;      // client ko sirf ye TYPE chahiye

// badclient.ts  (client: sirf type import, server ka code nahi)
import { createTRPCClient, httpBatchLink } from '@trpc/client';
import type { AppRouter } from './router';
const c = createTRPCClient<AppRouter>({ links: [httpBatchLink({ url: 'http://x/trpc' })] });
c.todo.create.mutate({ title: 123 });          // galat type
c.todo.make.mutate({ title: 'x' });            // aisa procedure nahi
const r = await c.hello.query();
const n: number = r.message;                   // message string hai

// npx tsc --noEmit  (asli me chalaya):
//  error TS2322: Type 'number' is not assignable to type 'string'.
//  error TS2339: Property 'make' does not exist on type '...'.
//  error TS2322: Type 'string' is not assignable to type 'number'.`, note:`Teeno galtiyan chalane se pehle compile me pakdi gayin. Client ne sirf router ka type import kiya. Versions (tRPC 11) verify karo.`},
  mistakes:[
    `**tRPC ko runtime validation samajhna.** Type sirf compile time par kaam karta; bahar se aane wale data ko zod se runtime par bhi jaancho.`,
    `**Public API ke liye tRPC chunna.** Bahar ke clients TypeScript nahi use karte; unke liye REST/OpenAPI behtar hai.`],
  quiz:[
    {q:`tRPC kaun si samasya hal karta hai?`, a:`Frontend aur backend ke beech **API contract** ka **sync se bahar** hona. Backend router ka **type** frontend import karta, to **galat naam/type** likhte hi **compile me laal**, bina codegen ke.`},
    {q:`tRPC kab nahi chunna chahiye?`, a:`Jab **public API** ho (clients TypeScript nahi), ya **alag repos/teams/languages** hon. Tab **REST/OpenAPI ya GraphQL** behtar. tRPC full-stack TypeScript ke liye.`}],
  recap:`Purani takleef: API contract dimaag me, field badla to runtime par toota. Hal: tRPC me router ka type (typeof appRouter) client import karta; autocomplete, rename-safe, galti compile me. Bina codegen. Shart: dono TypeScript, ek repo, strict. Runtime jaanch (zod) phir bhi chahiye, public API ke liye nahi.`,
  can:[`Samjha sakte ho ki tRPC end-to-end type safety kaise deta aur kisse alag hai.`, `tsc ke error se dikha sakte ho ki galti chalane se pehle pakdi gayi.`]},

{ i:1, slug:'rest-vs-graphql-vs-trpc', icon:'toggle', title:'REST vs GraphQL vs tRPC — when to choose which',
  hook:`Khana mangwane ke teen tareeke: **thali (REST)**: fixed, sabko samajh aati. **A-la-carte (GraphQL)**: jo chahiye wahi maango. **Ghar ka rasoiya (tRPC)**: tumhari bhasha, tumhara ghar, **bina menu padhe** sab pata. **Koi ek sabse achha nahi**, **kaun kab**: ye **tumhare grahak aur team** par.`,
  points:[
    `**REST:** **URL = resource**, **HTTP method = kaam**, JSON. **Sabko samajh**: **har language, har tool, browser, curl, cache.** **Fayda:** simple, **public API** ka maanak, **HTTP cache**, bahut tooling. **Nuksan:** **over/under-fetching**, **contract** alag (OpenAPI), **versioning.**`,
    `**GraphQL:** **ek endpoint**, client **query me** fields maangta. **Fayda:** **kai alag clients** (web, mobile) ko **alag data**, **gehre judey data** ek request me, **typed schema.** **Nuksan:** **seekhna zyada**, **N+1** aur **query-complexity** khatre, **HTTP cache mushkil**, **file upload** alag. (Pehle dekha.)`,
    `**tRPC:** **TypeScript functions ko remote bulana** (procedures), **type automatic.** **Fayda:** **bina schema/codegen** **end-to-end types**, **tez development**, **refactor safe.** **Nuksan:** **sirf TypeScript**, **bahar ke clients ko mushkil**, **HTTP caching/semantic REST nahi**, **ek repo** ke paas.`,
    `**Kaun grahak:** **Public/third-party developers** (kai languages): **REST** (ya GraphQL). **Apni web + mobile apps, alag teams, kai data shapes**: **GraphQL.** **Ek full-stack TypeScript team, ek web app (Next.js)**: **tRPC.** **Pehle apne users aur team** dekho, **trend nahi.**`,
    `**Type safety ki tulna:** REST me **OpenAPI + codegen** se mil sakti (extra kadam). GraphQL me **schema + codegen** (extra kadam). tRPC me **seedhi, bina kadam.** **Par tRPC ki type safety sirf TS ke andar**; **doosri language** ke client ko kuch nahi milta.`,
    `**Caching aur tools:** **REST/GET** par **browser aur CDN cache** seedha. GraphQL me **POST** hone se **mushkil** (persisted queries). tRPC **query = GET** (cacheable) par **batching** ke saath URL alag-alag; **React Query** client-side cache deta. **Monitoring/gateway/rate-limit** tools **REST ke liye zyada taiyaar.**`,
    `**Seekhne aur team ka kharcha:** **REST** ek din me. **GraphQL** me **schema, resolvers, N+1, tooling** (hafte). **tRPC** **chhota** (agar TypeScript aur React Query aate), par **team ko TS strictness** chahiye. **Naye logon ke liye REST ka onboarding sabse aasaan.**`,
    `**Mila-jula bhi chalta:** ek app me **tRPC apne frontend ke liye**, aur **REST endpoints partner/webhooks** ke liye. **Webhook/file upload/OAuth callback** ko **REST route** hi chahiye (bahari service tRPC nahi samjhegi). **Ek hi server par dono** (Express me **alag mount**).`,
    `**Galtiyan:** (1) **Trend dekh kar chunna.** (2) **Public API tRPC me.** (3) **Chhote CRUD ke liye GraphQL** (bhaari). (4) **Sab ek hi style maanna** (webhook ko tRPC). (5) **tRPC me non-TypeScript client** jodna. (6) **REST ko "purana" samajhna** (aaj bhi sabse aam).`
  ],
  code:{demo:false, src:`// Wahi kaam ("ek todo banao") teen tareeke se (conceptual, ek jagah tulna ke liye)

// 1) REST: URL + method; type tumhe khud likhne padte (ya OpenAPI se)
type Todo = { id: number; title: string };
const rest: Todo = await fetch('/api/todos', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({ title: 'Doodh laana' }),
}).then((r) => r.json());                      // maan liya ki Todo hi aayega

// 2) GraphQL: query string; types codegen se
const gql = await fetch('/graphql', {
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify({
    query: 'mutation($t: String!) { createTodo(title: $t) { id title } }',
    variables: { t: 'Doodh laana' },
  }),
}).then((r) => r.json());

// 3) tRPC: seedha function jaisa; type apne aap (asli me chalaya, pichhle topic)
const todo = await client.todo.create.mutate({ title: 'Doodh laana' });
//    todo ka type: { id: number; title: string }  (sync, bina codegen)`, note:`Teen style ek jagah. REST/GraphQL me type haath se ya codegen se; tRPC me apne aap. Chunav grahak aur team par.`},
  mistakes:[
    `**Trend dekh kar tool chunna.** Apne users (public ya apni app) aur team (TypeScript, size) ke hisaab se chuno.`,
    `**Webhook ya public endpoint ko tRPC me banana.** Bahari service tRPC nahi samajhti; wahan REST route rakho.`],
  quiz:[
    {q:`REST, GraphQL aur tRPC me se public API ke liye kaun?`, a:`**REST** (ya GraphQL): kai languages ke clients samajh sakte, tooling aur HTTP cache. **tRPC** sirf apni TypeScript team/app ke liye.`},
    {q:`Kab tRPC aur REST dono ek saath rakhte?`, a:`App ka **apna frontend tRPC** se baat kare, par **webhooks, OAuth callback, file upload, partner endpoints** REST route par, kyunki bahari services tRPC nahi samajhtin.`}],
  recap:`REST: sabko samajh, public API, HTTP cache; over/under-fetching. GraphQL: client fields maangta, kai clients, par N+1/complexity/caching mushkil. tRPC: TypeScript functions, bina codegen types, par sirf TS aur ek repo. Chunav grahak aur team se; mila-jula (tRPC + REST webhooks) bhi theek.`,
  can:[`Teeno ka farak aur kab kaun, ek tulna se bata sakte ho.`, `Ek app me tRPC aur REST dono ka sahi baatwara samjha sakte ho.`]},

{ i:2, slug:'trpc-setup-express-nextjs', icon:'wrench', title:'Setting up tRPC with Express or Next.js',
  hook:`Naya chulha lagana hai: pehle **gas pipe jodo (server adapter)**, phir **burner (router)**, phir **tawa (client).** tRPC ka setup bhi **teen cheez**: **server par router + adapter** (Express/Next.js), **client me link (HTTP se baat)**, aur **beech me ek type**. Ek baar judne par **roz ka kaam wahi purana function likhna.**`,
  points:[
    `**Packages:** server: [[@trpc/server]], [[zod]]. client: [[@trpc/client]]. React ke liye: [[@trpc/tanstack-react-query]] + [[@tanstack/react-query]] (ya purana [[@trpc/react-query]], **kaun sa naya hai, verify karo**). Express: [[express]] aur [[@types/express]]. **TypeScript strict** zaroori. (Asli test **tRPC 11** par.)`,
    `**Step 1 — tRPC shuru:** [[const t = initTRPC.create()]] (ya [[.context<Ctx>().create()]]). Isse: [[t.router]], [[t.procedure]], [[t.createCallerFactory]]. **Ek file ([[trpc.ts]])** me rakho aur **baaki log yahin se import** karein (ek hi [[initTRPC]]).`,
    `**Step 2 — Router:** [[t.router({ hello: t.procedure.query(() => 'namaste') })]]. Phir **[[export type AppRouter = typeof appRouter]]**: **client ko yahi type chahiye.** **Router ka runtime code client ko nahi jaata**, sirf type.`,
    `**Step 3 — Express adapter:** [[app.use('/trpc', trpcExpress.createExpressMiddleware({ router: appRouter, createContext }))]]. **Alag jagah** ([[/trpc]]) mount; baaki Express routes (webhooks, health) **waise hi.** Asli test me [[http://localhost:PORT/trpc]] par chalaya. **[[express.json()]] ki zaroorat nahi** (adapter body khud padhta; baaki routes ko ho to alag).`,
    `**Step 4 — Client (Node ya browser):** [[createTRPCClient<AppRouter>({ links: [httpBatchLink({ url, headers })] })]]. **[[import type { AppRouter }]]** (sirf type!). [[await client.hello.query()]]. **[[headers]]** me token (auth). **Link** = **kaise baat** (HTTP batch, subscription, logging, retry).`,
    `**Next.js (App Router) — fetch adapter:** [[app/api/trpc/[trpc]/route.ts]] me [[fetchRequestHandler({ endpoint: '/api/trpc', req, router: appRouter, createContext })]] aur [[export { handler as GET, handler as POST }]]. **Server components** me [[createCaller]] se **seedha** (HTTP ke bina). (**Next.js ka setup version se badalta; docs verify karo.** Yahan chalaya nahi.)`,
    `**Folder structure (ek repo):** [[server/trpc.ts]] (init, context, procedures), [[server/routers/todo.ts]] (har domain ka router), [[server/routers/_app.ts]] (milakar [[appRouter]]), [[client/trpc.ts]] (client). **Router chhote aur domain-wise**, ek bada file nahi. **Monorepo** me router [[packages/api]] me aur frontend usko import kare.`,
    `**Dev tips:** [[tsx]] ya [[ts-node]] se server chalao; **CORS** agar frontend alag origin par ([[cors]] middleware **tRPC se pehle**); **error aur logs** ke liye link me logging. **[[createExpressMiddleware]] ke baad** koi route **same path** par mat rakho. **Local port** env se.`,
    `**Galtiyan:** (1) **Router ka code client me import** (sirf type!). (2) **strict TypeScript off.** (3) **Ek se zyada initTRPC** (types alag ho jaate). (4) **Bada ek router file.** (5) **CORS bhoolna** (alag origin). (6) **tRPC ko /api ke baaki REST ke saath ulajhana** (alag mount). (7) **Client me galat URL/path** (/trpc).`
  ],
  code:{demo:false, src:`// trpc.ts : ek hi jagah init
import { initTRPC } from '@trpc/server';
export const t = initTRPC.create();
export const router = t.router;
export const publicProcedure = t.procedure;

// router.ts
import { z } from 'zod';
import { router, publicProcedure } from './trpc';
export const appRouter = router({
  hello: publicProcedure
    .input(z.object({ name: z.string().optional() }).optional())
    .query(({ input }) => ({ message: 'Namaste, ' + (input?.name ?? 'duniya') })),
});
export type AppRouter = typeof appRouter;

// server.ts : Express par mount (asli me chalaya)
import express from 'express';
import * as trpcExpress from '@trpc/server/adapters/express';
const app = express();
app.use('/trpc', trpcExpress.createExpressMiddleware({ router: appRouter }));
app.listen(3000);

// client.ts : sirf type import
import { createTRPCClient, httpBatchLink } from '@trpc/client';
import type { AppRouter } from './router';
const client = createTRPCClient<AppRouter>({ links: [httpBatchLink({ url: 'http://localhost:3000/trpc' })] });
console.log(await client.hello.query({ name: 'Ravi' }));   // { message: 'Namaste, Ravi' }

// Next.js App Router (chalaya nahi, docs verify karo): app/api/trpc/[trpc]/route.ts
//   const handler = (req: Request) => fetchRequestHandler({ endpoint: '/api/trpc', req, router: appRouter, createContext });
//   export { handler as GET, handler as POST };`, note:`Express par mount aur Node client asli me chalaya. Next.js ka fetch adapter version ke hisaab se badalta, docs se verify karo.`},
  mistakes:[
    `**Client me router ka code import karna.** Server ka code bundle me chala jaata; sirf type import karo: import type { AppRouter }.`,
    `**Alag-alag initTRPC banana.** Types aur context alag ho jaate; ek file me init karke sab wahin se import karo.`],
  quiz:[
    {q:`tRPC setup ke teen hisse kya hain?`, a:`**Server:** router (+ adapter jaise Express/Next). **Client:** [[createTRPCClient]] + link ([[httpBatchLink]]). **Beech me:** [[export type AppRouter]] jo client sirf type ke roop me import karta.`},
    {q:`Express me tRPC kaise lagate hain?`, a:`[[app.use('/trpc', createExpressMiddleware({ router, createContext }))]]. Alag path par mount, baaki Express routes (webhooks, health) waise hi rehte.`}],
  recap:`Setup: initTRPC ek jagah, router + export type AppRouter, server par adapter (Express middleware ya Next.js fetch adapter), client me createTRPCClient + httpBatchLink aur import type. Router domain-wise chhote, strict TypeScript, CORS agar alag origin. Next.js setup version se badalta, docs verify karo.`,
  can:[`Express par tRPC server aur Node client chala sakte ho.`, `Router ka type client me kaise jaata (import type) samjha sakte ho.`]},

{ i:3, slug:'trpc-procedures-queries-mutations', icon:'code', title:'Procedures — queries and mutations',
  hook:`Dukaan me **do tarah ke kaam**: **dekhna** (rate list dekhi, kuch badla nahi) aur **karna** (saman becha, stock badla). **Query** = dekhna, **Mutation** = karna. tRPC me **har endpoint ek "procedure"**, aur **do hi mukhya tarah**: query aur mutation. **Naam aur type** tumhare, URL tumhe **yaad nahi** rakhne.`,
  points:[
    `**Procedure kya hai:** router me **ek naam wala function** jo **client se bulaya** ja sake: [[t.procedure.input(...).query(fn)]] ya [[.mutation(fn)]]. REST ke **endpoint (route)** jaisa, par **URL/method soch ke** nahi, **sirf function ka naam.**`,
    `**Query (padhna):** **data lao, kuch na badlo.** Client [[client.todo.list.query()]]. HTTP par **GET** (batch me). **Cache** ho sakta (React Query). **Side-effect nahi** hona chahiye (DB me likhna nahi). Eg: list, get by id, search.`,
    `**Mutation (badalna):** **data banao/badlo/hatao.** Client [[client.todo.create.mutate({...})]]. HTTP par **POST.** **Cache nahi.** **Side-effect** (DB me likhna, mail bhejna). Eg: create, update, delete, login.`,
    `**Subscription (teesri):** **server se live data** (agle topics). **Mukhya do:** query aur mutation. **Naam ka niyam:** **query = kya hai** ([[list]], [[byId]]), **mutation = kaam** ([[create]], [[toggle]], [[remove]]).`,
    `**Router (samuh):** [[router({ todo: router({ list, create }) })]]. **Nested**: client par [[client.todo.list]]. **Domain-wise** baanto ([[user]], [[todo]], [[admin]]). **URL** apne aap banta ([[/trpc/todo.list]]). **Naam badla to** type check **sab jagah** pakad leta.`,
    `**Handler ke arguments:** [[({ input, ctx }) => ...]]. **[[input]]** (zod se jaancha, type pakka), **[[ctx]]** (user, db; agle topics). **Return** kuch bhi JSON-layak; **uska type client ko** apne aap milta. **Date** JSON me **string** ban jaata ([[superjson]] se asli Date wapas, **verify karo**).`,
    `**HTTP par kaisa dikhta (asli):** [[GET /trpc/hello,todo.list?batch=1&input=...]] ka jawab [[[{"result":{"data":{"message":"..."}}},{"result":{"data":[...]}}]]]. **Do procedure ek request me** (batching). **Tumhe URL nahi bulana**; client sambhalta. **Debug** ke liye curl se bhi.`,
    `**Query vs mutation galat jagah:** **data badalne wali kaam ko query** bana diya to **GET par chale**, **cache ho**, **crawlers/prefetch se chal** sakta (khatarnaak). **Hamesha badlav = mutation.** Aur **mutation par retry** sambhal ke (**idempotent** ho to hi).`,
    `**Galtiyan:** (1) **Query me side-effect.** (2) **Mutation ko cache karna.** (3) **Bada ek procedure** sab kuch karta (chhote, ek kaam). (4) **Naam REST jaise URL** ([[getTodoById]] ki jagah [[todo.byId]]). (5) **Output me zyada data** (password hash, internal fields): **sirf zaroori field** lautao. (6) **Date ka JSON hona** bhoolna.`
  ],
  code:{demo:false, src:`// router.ts  (asli me chalaya, Express 5.3 + tRPC 11)
import { z } from 'zod';
import { TRPCError } from '@trpc/server';
import { router, protectedProcedure, publicProcedure } from './trpc';

type Todo = { id: number; title: string; done: boolean; ownerId: number };
const todos: Todo[] = [{ id: 1, title: 'tRPC seekho', done: false, ownerId: 1 }];

export const appRouter = router({
  hello: publicProcedure
    .input(z.object({ name: z.string().min(1).optional() }).optional())
    .query(({ input }) => ({ message: 'Namaste, ' + (input?.name ?? 'duniya') })),     // QUERY: padhna

  todo: router({
    list: protectedProcedure.query(({ ctx }) => todos.filter((t) => t.ownerId === ctx.user.id)),

    create: protectedProcedure                                                         // MUTATION: banana
      .input(z.object({ title: z.string().trim().min(1).max(100) }))
      .mutation(({ ctx, input }) => {
        const todo: Todo = { id: todos.length + 1, title: input.title, done: false, ownerId: ctx.user.id };
        todos.push(todo);
        return todo;                                                                   // return type client ko milega
      }),

    toggle: protectedProcedure
      .input(z.object({ id: z.number().int() }))
      .mutation(({ ctx, input }) => {
        const todo = todos.find((t) => t.id === input.id && t.ownerId === ctx.user.id);
        if (!todo) throw new TRPCError({ code: 'NOT_FOUND', message: 'todo nahi mila' });
        todo.done = !todo.done;
        return todo;
      }),
  }),
});

// HTTP par (curl): GET /trpc/hello,todo.list?batch=1&input=...
//  -> [{"result":{"data":{"message":"Namaste, duniya"}}},{"result":{"data":[{"id":1,...}]}}]`, note:`Query padhne ke liye, mutation badalne ke liye. Router nested hone se client par todo.list jaisa naam. Do procedure ek HTTP request me gaye (batch).`},
  mistakes:[
    `**Data badalne wala kaam query me likhna.** Query GET par chalti aur cache/prefetch ho sakti; badlav hamesha mutation me rakho.`,
    `**Output me internal fields lautana (password hash waghera).** Client ko sirf zaroori field do; return type wahi client ko milta hai.`],
  quiz:[
    {q:`tRPC me query aur mutation me kya fark hai?`, a:`**Query:** data **padhna**, side-effect nahi, HTTP GET, cache ho sakta. **Mutation:** data **badalna** (create/update/delete), HTTP POST, cache nahi.`},
    {q:`Procedure ka return type client ko kaise milta hai?`, a:`Handler ka **return** TypeScript infer karta aur [[typeof appRouter]] me aa jaata; client [[import type { AppRouter }]] se wahi type paata, **bina alag schema** ke.`}],
  recap:`Procedure router me naam wala function: query (padhna, GET, cacheable) aur mutation (badalna, POST). Router nested/domain-wise (client.todo.list). Handler me input (zod se) aur ctx; return ka type client ko apne aap. HTTP par batch me jaata. Badlav hamesha mutation, output me sirf zaroori field.`,
  can:[`Router me query aur mutation procedures likh kar client se bula sakte ho.`, `Query aur mutation ka sahi baatwara aur HTTP par unka roop samjha sakte ho.`]},
];

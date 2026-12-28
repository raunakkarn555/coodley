// Extra depth for Stage 2.5 · tRPC · topics 0-6
module.exports = {
'trpc-problem-shared-types-no-codegen': {
  deep:[
    ['Type sirf import type se aata', `Client [[import type { AppRouter }]] karta: **sirf type**, server ka **code bundle me nahi** jaata. Isliye **secrets ya DB code browser me leak nahi.** Agar galti se [[import { appRouter }]] (type nahi) kiya to **poora server code bundle** ho sakta; **[[import type]]** hi likho.`],
    ['Runtime par type nahi hota', `TypeScript ke **types compile ke baad mit** jaate hain. Client ko type safety **compile time** par milti; **runtime par** server ko **zod** se input jaanchna hi padta. Type safety **galti jaldi pakadti**, par **galat data se bachati nahi.**`]],
  compare:{title:'Type sync ke tareeke', head:['Tareeka','Kaise','Kharcha'], rows:[
    ['Haath se types','Dono taraf likho','Bhatakne ka dar'],
    ['OpenAPI + codegen','Schema se types banao','Extra step'],
    ['GraphQL codegen','Schema se types','Tooling'],
    ['tRPC','typeof router import','Sirf TS']]},
  before:[['http-status-codes','REST me status aur contract.'],['restful-resource-naming-versioning','REST ka tareeka.']],
  after:[['rest-vs-graphql-vs-trpc','Teeno ki tulna.'],['trpc-setup-express-nextjs','Setup.']] },

'rest-vs-graphql-vs-trpc': {
  deep:[
    ['Caching ka farak', `**REST** GET par **HTTP cache aur CDN** seedha chalta. **GraphQL** aam taur par ek **POST** endpoint: cache **client library** (Apollo normalized cache) ya persisted queries se. **tRPC queries GET** hoti hain (cache-friendly) par **batch URL** alag-alag; asli cache ka kaam aam taur par **React Query** karta.`],
    ['Versioning', `REST me [[/v1, /v2]]. GraphQL me **fields deprecate** karo. tRPC me **frontend aur backend saath deploy** hone par versioning ki zaroorat kam, par **purane mobile app** ko tootne ka dar; isliye **public clients ke liye REST.**`]],
  compare:{title:'REST vs GraphQL vs tRPC', head:['Baat','REST','GraphQL','tRPC'], rows:[
    ['Type safety','Codegen se','Codegen se','Seedha'],
    ['Clients','Sab','Sab','TS'],
    ['HTTP cache','Aasaan','Mushkil','Theek'],
    ['Seekhna','Aasaan','Medium','TS aaye to aasaan']]},
  before:[['trpc-problem-shared-types-no-codegen','Problem kya thi.'],['graphql-basics-apollo-server','GraphQL ki buniyaad.']],
  after:[['trpc-setup-express-nextjs','Hands-on setup.'],['interview-trpc-tradeoffs-vs-rest','Interview jawab.']] },

'trpc-setup-express-nextjs': {
  deep:[
    ['Adapters ka idea', `tRPC ka **core framework-independent** hai; **adapter** use **Express/Fastify/Next.js/standalone/fetch** se jodta. Isliye **router ek baar likho**, adapter badlo. **Next.js** me pages ya app router ke **fetch adapter** ka tareeka alag; **verify karo** docs me.`],
    ['Folder ka dhancha', `[[server/trpc.ts]] (initTRPC, procedures), [[server/router.ts]] (appRouter + **export type**), [[server/index.ts]] (adapter). Client me [[client/trpc.ts]]. **Monorepo** me router ek **shared package** me, jise frontend aur backend dono import karein (agla chapter).`]],
  compare:{title:'Adapters', head:['Adapter','Kab','Import'], rows:[
    ['standalone','Chhota server','@trpc/server/adapters/standalone'],
    ['express','Express app','@trpc/server/adapters/express'],
    ['fetch','Next.js/Workers','@trpc/server/adapters/fetch'],
    ['fastify','Fastify','@trpc/server/adapters/fastify']]},
  before:[['express-middleware-pipeline','Express me middleware.'],['rest-vs-graphql-vs-trpc','Kyun tRPC.']],
  after:[['trpc-procedures-queries-mutations','Procedures.'],['trpc-input-validation-zod','Input jaanch.']] },

'trpc-procedures-queries-mutations': {
  deep:[
    ['Query GET, mutation POST', `HTTP par **query GET** (input URL me, cache-friendly) aur **mutation POST** (body me). Isliye **data badalne wala kaam kabhi query me nahi**: GET ke saath **crawler/prefetch** use chala sakte. Ye pichhle REST ka **safe/unsafe methods** wala niyam.`],
    ['Nested routers', `[[t.router({ todo: todoRouter, admin: adminRouter })]] se **namespaces**: client par [[trpc.todo.list.query()]]. **Chhote routers alag file** me, phir **merge**. Bada appRouter ek file me hone par **TypeScript dheema** ho sakta.`]],
  compare:{title:'Procedure ke prakaar', head:['Prakaar','HTTP','Kab'], rows:[
    ['query','GET','Padhna'],
    ['mutation','POST','Badalna'],
    ['subscription','SSE/WS','Live data']]},
  before:[['trpc-setup-express-nextjs','Setup.'],['http-status-codes','HTTP methods ka matlab.']],
  after:[['trpc-input-validation-zod','Input zod se.'],['trpc-context-authentication-middleware','Context.']] },

'trpc-input-validation-zod': {
  deep:[
    ['Input aur output dono', `[[.input(schema)]] **andar aane wala** data jaanchta. [[.output(schema)]] **bahar jaane wale** data ko **chhaanta**: jaise [[password]] field **galti se bhi** nahi jaayegi. **Output validator** safai ka acha tareeka (thoda kharcha).`],
    ['Zod 3 vs 4 ke naam', `**Zod 4** me [[z.email()]] jaise **top-level** helpers aur [[z.flattenError]] hain; **Zod 3** me [[z.string().email()]] aur [[error.flatten()]]. **Apne version ka naam** use karo (**verify karo**). tRPC dono ke saath chalta.`]],
  compare:{title:'Validation libraries', head:['Library','Khaas','tRPC'], rows:[
    ['Zod','Sabse aam','Haan'],
    ['Valibot','Chhota bundle','Haan'],
    ['ArkType','Tez','Haan'],
    ['Yup','Purana','Haan']]},
  before:[['zod-validation','Zod ki buniyaad.'],['input-validation-zod-joi-express-validator','Express me validation.']],
  after:[['trpc-context-authentication-middleware','Context aur auth.'],['trpc-error-handling-trpcerror-codes','Zod error ka roop.']] },

'trpc-context-authentication-middleware': {
  deep:[
    ['Context har request ka naya', `[[createContext]] **har request par** chalta, isliye **user, db, logger** yahin se jaate. **DB client ek baar** bahar banao aur context me **reference** do (har request naya connection nahi). Context me **zyada bhaari kaam** mat karo, **sabko lagega.**`],
    ['Middleware ka type badhna', `Middleware [[next({ ctx: { ...ctx, user } })]] se **context ka type badal** deta: [[user: User | null]] se [[user: User]] (non-null). Isi se **protected procedure me null check nahi** karna padta. **TypeScript** khud samajhta.`]],
  compare:{title:'Context me kya', head:['Cheez','Kab banao','Kyun'], rows:[
    ['db','Ek baar','Connection'],
    ['user','Har request','Token se'],
    ['req id/logger','Har request','Tracing'],
    ['mailer/services','Ek baar','Testing me nakli']]},
  before:[['auth-middleware-bearer-token','Auth middleware.'],['jwt-sign-verify-decode','Token jaanch.']],
  after:[['trpc-protected-procedures-role-checks','Protected procedures.'],['testing-trpc-procedures-createcaller','Context test me.']] },

'trpc-protected-procedures-role-checks': {
  deep:[
    ['Ownership alag cheez hai', `Role check ([[admin]]) **kaun** ho ye jaanchta; **ownership** ([[WHERE ownerId = ctx.user.id]]) **kiska data** ye. **Dono chahiye.** Sirf login jaanchne se **koi bhi user doosre ka id** bhej kar data dekh sakta (**IDOR**). Ownership **SQL ki shart** me daalo.`],
    ['Chhote reusable middlewares', `[[requireRole('admin')]] jaisa **factory middleware** likho aur [[t.procedure.use(requireRole('admin'))]]. **Rules ek jagah**, procedures me **dohrav nahi.** Rules ke liye **test** (anon/user/admin) zaroor.`]],
  compare:{title:'Jaanch ke star', head:['Star','Sawal','Galat par'], rows:[
    ['Login','Tum kaun','UNAUTHORIZED'],
    ['Role','Kya kar sakte ho','FORBIDDEN'],
    ['Ownership','Kiska data','NOT_FOUND/FORBIDDEN'],
    ['Input','Data sahi','BAD_REQUEST']]},
  before:[['authentication-vs-authorization','Authn aur authz.'],['rbac-role-based-access-control','RBAC.']],
  after:[['trpc-react-query-integration','Client taraf.'],['testing-trpc-procedures-createcaller','Rules ka test.']] },
};

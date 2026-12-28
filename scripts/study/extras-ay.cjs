// Extra depth for Stage 2.5 · tRPC · topics 7-12
module.exports = {
'trpc-react-query-integration': {
  deep:[
    ['Query keys apne aap', `tRPC integration **query keys khud banata** ([[trpc.todo.list.queryKey()]]), isliye [[invalidateQueries(trpc.todo.pathFilter())]] se **ek router ka poora cache** purana kar sakte. **Keys haath se likhne ki galti** khatam. Pichhle React Query ke **cache aur stale** niyam wahi lagte.`],
    ['Package ka naam badalta rehta', `tRPC 11 me **do raaste** hain: purana [[@trpc/react-query]] (hooks jaise [[trpc.x.useQuery]]) aur naya [[@trpc/tanstack-react-query]] ([[useQuery(trpc.x.queryOptions())]]). **Tutorial ka package** apne version se milao (**verify karo**).`]],
  compare:{title:'Client ke tareeke', head:['Tareeka','Style','Kab'], rows:[
    ['Vanilla client','await client.x.query()','Script/test'],
    ['@trpc/react-query','trpc.x.useQuery()','Purane projects'],
    ['tanstack-react-query','useQuery(trpc.x.queryOptions())','Naya tareeka'],
    ['Server caller','createCaller','Server components']]},
  before:[['tanstack-query','React Query ki buniyaad.'],['trpc-protected-procedures-role-checks','Server taraf.']],
  after:[['trpc-error-handling-trpcerror-codes','Error handling.'],['build-notes-app-trpc-prisma-zod','Project.']] },

'trpc-error-handling-trpcerror-codes': {
  deep:[
    ['Cause ka kaam', `[[new TRPCError({ code, cause: err })]] me **asli galti** [[cause]] me jaati: **log me dikhe**, par **client ko nahi** (formatter chhaan de). Isse **debug aur suraksha** dono. Zod error bhi isi tarah [[cause]] me hota.`],
    ['Client ka retry', `React Query **by default 3 baar retry** karta, **4xx par bhi.** **Galat input ya 401/403** par retry **bekaar.** [[retry: (n, e) => e.data?.httpStatus >= 500 && n < 3]] jaisa niyam do. Warna **server par bekaar bojh.**`]],
  compare:{title:'Code se client ka kaam', head:['Code','HTTP','Client'], rows:[
    ['BAD_REQUEST','400','Field errors dikhao'],
    ['UNAUTHORIZED','401','Login par bhejo'],
    ['FORBIDDEN','403','Ijazat nahi'],
    ['NOT_FOUND','404','Nahi mila'],
    ['INTERNAL_SERVER_ERROR','500','Dobara koshish/generic']]},
  before:[['express-error-handling-middleware','Express me errors.'],['http-status-codes','Status codes.']],
  after:[['trpc-batching-subscriptions-file-upload-caveats','Batching aur subscriptions.'],['testing-trpc-procedures-createcaller','Errors ka test.']] },

'trpc-batching-subscriptions-file-upload-caveats': {
  deep:[
    ['SSE vs WebSocket', `**SSE** ek-tarfa (server -> client), **HTTP par**, **auto-reconnect**, proxy ke saath **aasaan.** **WebSocket** do-tarfa, alag protocol. tRPC 11 ka **default subscription SSE** par; **do-tarfa** zaroorat ho to [[wsLink]]. Socket.io pehle dekha: **tRPC se alag**, usse milao mat.`],
    ['Presigned upload ka flow', `1) client **tRPC se URL maange** (login jaanch ke baad), 2) server **chhota URL banaye** (file type/size seema), 3) client **seedha S3 par PUT**, 4) client **tRPC se key save** kare. **API server par file ka bojh nahi**, aur **seema server tay** karta.`]],
  compare:{title:'Kya kahan', head:['Kaam','Raasta','Kyun'], rows:[
    ['Chhota JSON','httpBatchLink','Round-trips kam'],
    ['Live data','httpSubscriptionLink (SSE)','Server push'],
    ['Do-tarfa live','wsLink','Chat'],
    ['Badi file','Presigned URL','Server par bojh nahi']]},
  before:[['file-storage-s3-cloudinary-presigned-urls','Presigned URL ki buniyaad.'],['websockets-ws-socket-io','WebSocket.']],
  after:[['testing-trpc-procedures-createcaller','Test.'],['build-notes-app-trpc-prisma-zod','Project.']] },

'testing-trpc-procedures-createcaller': {
  deep:[
    ['Context ka factory', `Test me [[makeCtx({ user })]] jaisa **chhota helper** likho jo **naya in-memory DB** aur user de: **har test saaf shuruaat**, **dohrav kam.** [[beforeEach]] me naya DB, taaki **tests ek-doosre par nirbhar** na hon.`],
    ['Coverage ka sahi matlab', `Caller tests se **line coverage** tez badhti, par **100% = bug-mukt nahi.** **Asli kasauti**: auth ke teeno raste, ownership, validation ke **kinare** (khaali, bahut lamba). Pichhle chapter ka **coverage** wala sabak yahan bhi.`]],
  compare:{title:'Test ke star', head:['Star','Kya chalta','Speed'], rows:[
    ['createCaller','Router + middleware + zod','Bahut tez'],
    ['HTTP + adapter','Upar ka sab + headers/CORS','Medium'],
    ['Component + server','React + tRPC + cache','Medium'],
    ['E2E','Browser se poora','Dheema']]},
  before:[['backend-testing-pyramid-unit-integration-e2e','Pyramid.'],['supertest-express-integration-tests','HTTP tests.']],
  after:[['build-notes-app-trpc-prisma-zod','Project me use.'],['test-database-sqlite-testcontainers','Test database.']] },

'build-notes-app-trpc-prisma-zod': {
  deep:[
    ['Prisma me wahi query', `Prisma me [[prisma.note.findMany({ where: { ownerId: ctx.userId, title: { contains: q } }, orderBy: { id: 'desc' } })]] aur [[prisma.note.deleteMany({ where: { id, ownerId } })]] ([[count === 0]] to NOT_FOUND). **deleteMany** isliye ki **ownerId ki shart** saath laga sake. **Verify karo** apne Prisma version me.`],
    ['Agle kadam', `**Pagination** (cursor), **optimistic update** (turant UI badlo, galti par wapas), **rate limit**, **Docker + CI** se deploy, **Sentry** se errors. Har ek ke liye **alag topic** pichhle ya aage ke chapters me hai.`]],
  compare:{title:'Project ke hisse', head:['Hissa','Tool','Kaam'], rows:[
    ['DB','Prisma/SQL','Data'],
    ['API','tRPC + zod','Procedures'],
    ['Auth','Context + middleware','Pehchaan'],
    ['UI','React Query','Dikhana'],
    ['Test','createCaller','Bharosa']]},
  before:[['build-blog-rest-api','REST wala project.'],['trpc-protected-procedures-role-checks','Ownership.']],
  after:[['interview-trpc-tradeoffs-vs-rest','Interview.'],['build-turborepo-nextjs-express-shared-ui-types','Router ko shared package me.']] },

'interview-trpc-tradeoffs-vs-rest': {
  deep:[
    ['Follow-up sawal', `"**Mobile app ho to?**" tRPC ka wire format standard nahi, isliye **REST/OpenAPI** (ya tRPC-openapi jaise add-ons, **verify karo**). "**Public API?**" REST. "**Bada schema, kai teams?**" GraphQL ya OpenAPI. Jawab **sthiti** se do.`],
    ['Anubhav ki kahani', `**STAR** dhaancha: **Situation** (chhota TS team), **Task** (tez, surakshit API), **Action** (tRPC + zod + createCaller tests), **Result** (rename par compile errors ne bug pakde). **Ek asli ghatna** sabse zyada vishwas deti.`]],
  compare:{title:'Jawab ka dhaancha', head:['Bhaag','Kya bolo','Samay'], rows:[
    ['Kya','Ek line','5 sec'],
    ['Fayde','2-3 mudde','10 sec'],
    ['Nuksan','2-3 mudde','10 sec'],
    ['Kab kaun','Sthiti se','10 sec']]},
  before:[['rest-vs-graphql-vs-trpc','Tulna.'],['build-notes-app-trpc-prisma-zod','Project anubhav.']],
  after:[['what-is-monorepo-benefits-drawbacks','Agla chapter: monorepo.']] },
};

// Stage 3.1 · Chapter c3-1-4 · topics 3-5
module.exports = [
{ i:3, slug:'prisma-queries-where-select-include-orderby-take-skip', icon:'search', title:'Prisma queries — where, select, include (eager loading), orderBy, take, skip',
  hook:`Padhna sabse zyada hota: **kaunsi rows (where), kaunse columns (select), saath me bachche (include), kram (orderBy), kitni (take/skip).** Prisma me ye sab **ek object** me likhte. Aur sabse bada jaal: **N+1 query**: 100 users ke posts nikalne ke liye **101 queries!** Asli me **peeche ki SQL dekhkar** ginti ki: **N+1 = 3 queries, include = 2 (ya 1).**`,
  points:[
    `**where:** [[where: { published: true, author: { email: { contains: 'x.com' } } }]]. **Shartein AND hoti**; **OR/NOT:** [[OR: [{...},{...}]]]. **Operators:** [[equals, not, in, notIn, lt, lte, gt, gte, contains, startsWith, endsWith]], [[mode:'insensitive']] (**ILIKE**). **Relation par shart (asli me):** author ki email par filter -> **SQL me LEFT JOIN "User" AS j0 ... WHERE ... j0.email::text LIKE ('%' || $2 || '%')**: **Prisma khud JOIN banata.** **Value hamesha parameter ($1, $2)** = SQL injection se surakshit.`,
    `**select (sirf zaroori columns):** [[select: { id:true, title:true }]]. **Asli SQL: [[SELECT "t0"."id", "t0"."name" FROM "public"."User" AS "t0"]]** (sirf do column). **Bina select ke saare columns** ([[SELECT *]] jaisa). **Fayda:** **kam data, tez, password jaise column galti se na jaye.** **Dhyan:** **select aur include saath nahi** (ek hi level par; select ke andar nested include/select chalta).`,
    `**include (bachche saath me):** [[include: { posts: true }]] ya [[include: { posts: { where:{published:true}, select:{title:true} } }]]. **Asli me:** user -> **[{... "posts":[{"title":"P1"}]}, {... "posts":[{"title":"R1"}]}]**. **Eager loading** = **saath hi load**, **baad me ek-ek karke nahi.** **Asli SQL (Prisma 7.10.1, default):** **2 query**: (1) **saare users**, (2) **unke posts ek IN list se** ([[WHERE published = $1 AND "authorId" IN ($2,$3)]]) aur **jodna Prisma ke andar (JS me)**.`,
    `**N+1 ka jaal (asli me ginti):** [[for (const u of users) { await prisma.post.findMany({ where:{ authorId:u.id } }) }]] -> **1 (users) + N (har user ke liye 1) = 3 queries** (2 users par). **100 users = 101 queries.** **Hal:** [[include]] -> **asli me 2 query**, chahe 2 users ho ya 2000. **Loop me await-query dikhe = N+1 ki ghanti.** **Dhyan:** **GraphQL/tRPC resolver me bhi aksar chhupa N+1.**`,
    `**relationJoins (preview, asli me):** [[generator ... previewFeatures = ["relationJoins"]]] lagakar aur [[relationLoadStrategy: 'join']] se **include ek hi SQL (database ke JOIN/LATERAL) me**: **asli me include query ginti 2 se 1.** **Bina preview flag ke [[relationLoadStrategy]] likha to asli me error: "Unknown argument relationLoadStrategy."** **Kab join/kab alag query:** **chhoti relation -> join theek**; **bahut bachche wali relation** me join **data dohrata** (**pichhle chapter ka fan-out**), **alag query behtar ho sakti** (verify karo apne data par; **preview naam/default version ke saath badal sakte**).`,
    `**orderBy:** [[orderBy: { id:'desc' }]], **kai:** [[orderBy: [{ createdAt:'desc' }, { id:'asc' }]]] (**tie-breaker id, pichhla chapter wali baat**). **Relation ki ginti se:** [[orderBy:{ posts:{ _count:'desc' } }]] (verify karo).`,
    `**take / skip (pagination):** [[take: 10, skip: 20]] -> **SQL: LIMIT 10 OFFSET 20.** **Asli me** [[take:1, skip:1, orderBy:{id:'desc'}]] ne **sirf ek (doosra) row** di. **OFFSET bade page par dheema** (pichhle chapter me **OFFSET 400000 ~71.5 ms vs keyset ~0.46 ms**).`,
    `**Cursor pagination (tez):** [[findMany({ take:2, cursor:{ id:1 }, orderBy:{ id:'asc' } })]] -> **asli me [{id:1},{id:2}]**: **cursor wali row khud bhi aati**, **ise chhodne ko [[skip:1]]** lagao. **Agla page:** **aakhri row ka id cursor.** **Keyset jaisa**, **bade data par tez**; **seedha page 50 par kudna nahi.**`,
    `**Ginti aur summary:** [[count({ where })]] (**asli me published = 2**), [[aggregate({ _count:true, _max:{ id:true } })]] (**asli me _count 3, _max id 3**), [[groupBy({ by:['authorId'], _count:{ _all:true }, orderBy:{ authorId:'asc' } })]] (**asli me author 1: 2 posts, author 2: 1 post**). **Jatil report (window, CTE)** Prisma ke typed API me nahi, **raw SQL** (aakhri topic).`,
    `**Return type (TypeScript ka fayda):** **select/include ke hisaab se type badalta**: [[select:{ name:true }]] ka natija **{ name: string | null }[]**, [[include:{ posts:true }]] ka **User & { posts: Post[] }.** **Galat field likhi** to **editor/compile error.** **Yahi Prisma ki asli taqat.**`,
    `**Seedha niyam:** (1) **select se sirf zaroori.** (2) **Relation chahiye to include (loop me query nahi).** (3) **Pagination me orderBy zaroor + tie-breaker.** (4) **Bade page par cursor.** (5) **Filter wale column par index** ([[@@index]]). (6) **Query log chalu rakho dev me**, **SQL ginti dekho.**`,
    `**Galtiyan:** (1) **Loop me await query (N+1).** (2) **select na karke poora table-row bhejna (password hash bhi).** (3) **take bina orderBy.** (4) **Bade OFFSET.** (5) **include me bahut gehra nesting** (SQL bhaari). (6) **Relation filter par FK index na hona.** (7) **Jatil report ko typed API me kheench-tankar likhna.** (8) **cursor ka khud wali row dikhna na samajhna.**`
  ],
  code:{demo:false, src:`// Asli me chala: Prisma 7.10.1 + PostgreSQL 16.15 (query log event se SQL dekhi)
await prisma.post.findMany({
  where:   { published: true, author: { email: { contains: 'x.com' } } },
  select:  { id: true, title: true },
  orderBy: { id: 'desc' }, take: 1, skip: 1 });
// SELECT "Post"."id","Post"."title" FROM "Post" LEFT JOIN "User" AS "j0" ON "j0"."id" = "Post"."authorId"
//  WHERE ("Post"."published" = $1 AND ("j0"."email"::text LIKE ('%' || $2 || '%') ...)) ORDER BY "Post"."id" DESC LIMIT $3 OFFSET $4

await prisma.user.findMany({ include: { posts: { select: { title: true }, where: { published: true } } }, orderBy: { id: 'asc' } });
// 2 SQL: SELECT ... FROM "User" ... ; SELECT "id","title","authorId" FROM "Post" WHERE ("published" = $1 AND "authorId" IN ($2,$3))

// N+1 (2 users par): 1 + 2 = 3 queries
for (const u of await prisma.user.findMany()) { await prisma.post.findMany({ where: { authorId: u.id } }) }
// include se: 2 queries ; previewFeatures = ["relationJoins"] ke saath: 1 query

await prisma.user.findMany({ select: { name: true } });
// SELECT "t0"."id", "t0"."name" FROM "User" AS "t0"   <- (id bhi aaya: Prisma 7 me select me bhi id ka dhyan, verify karo)

await prisma.post.findMany({ take: 2, cursor: { id: 1 }, orderBy: { id: 'asc' }, select: { id: true } });   // [{id:1},{id:2}]  (cursor row khud aayi)
await prisma.post.count({ where: { published: true } });                                                    // 2
await prisma.post.groupBy({ by: ['authorId'], _count: { _all: true }, orderBy: { authorId: 'asc' } });      // [{authorId:1,_count:{_all:2}},{authorId:2,_count:{_all:1}}]`, note:`Saari SQL aur counts asli Prisma 7.10.1 par query-log se dekhe. relationJoins preview aur join strategy ka default/naam version ke saath badal sakta hai; join vs alag query ka speed apne data par verify karo.`},
  mistakes:[
    `**Loop ke andar await prisma query chalana (N+1).** 100 users par 101 queries lagti hain (asli me 2 users par 3); include se ek hi baar me bachche mango.`,
    `**select na lagakar poori row (password hash samet) bhej dena.** Sirf zaroori columns select karo, khaaskar API response me.`],
  quiz:[
    {q:`N+1 problem kya aur hal?`, a:`**Ek query parent ke liye + har parent ke liye ek query bachchon ke liye.** Asli me 2 users par 3 queries. **include** (asli me 2 query, ya relationJoins ke saath 1) ya batch IN query se hal.`},
    {q:`Cursor pagination OFFSET se behtar kyu?`, a:`**OFFSET bade page par dheema** (pehle N rows chhodna), **cursor aakhri row ke aage se seedha** (keyset). Asli me cursor ke saath cursor wali row khud aati, skip:1 se hatao.`}],
  recap:`where (AND, OR, relation filter -> JOIN, parameterized). select (sirf zaroori). include (eager; asli me 2 query). N+1 (loop me await query). relationJoins preview. orderBy + tie-breaker. take/skip (OFFSET) vs cursor. count/aggregate/groupBy. Types select/include se. Query log.`,
  can:[`where, select, include aur pagination se saaf, tez Prisma queries likh sakte ho.`, `N+1 ko query log se pakad kar include se theek kar sakte ho.`]},

{ i:4, slug:'prisma-transactions-transaction-array-interactive-transactions', icon:'rotate', title:'Prisma transactions — $transaction([...]), interactive transactions',
  hook:`Pichhle chapter me transactions SQL me dekhe: **sab ya kuch nahi.** Prisma me do roop: **[[$transaction([...])]]** (kaam ki list, ek saath) aur **interactive transaction** (**ek function ke andar jitne chaho kaam, beech me soch-vichar bhi**). Asli me **lost update ka bug banakar** dekha: **20 requests ek saath, ginti 20 ki jagah sirf 4**, aur **sahi hal** bhi.`,
  points:[
    `**Khud ke transaction ki zarurat kab:** **kai write jo "ya to sab ya koi nahi"** (order + payment + stock). **Prisma ke nested writes (nested create) khud transaction** me chalte (pichhle topic ke ~14 statements). **Alag-alag calls ko jodna ho** to **$transaction.**`,
    `**$transaction([...]) (batch):** [[await prisma.$transaction([ prisma.user.create({ data:{ email:'t1@x.com' } }), prisma.user.create({ data:{ email:'t2@x.com' } }) ])]]. **Asli me SQL:** **INSERT, INSERT, COMMIT**, **dono ids (6, 7)** mile. **Beech me ek fail to sab roll back:** **asli me doosra create P2002 (duplicate email) se fail hua, aur pehle wala (t3@x.com) bhi nahi bacha** ("t3 exists?" -> **false**). **Seema:** **ek kaam ka natija doosre me use nahi kar sakte** (sab pehle se tay).`,
    `**Interactive transaction:** [[await prisma.$transaction(async (tx) => { const a = await tx.user.findUniqueOrThrow({ where:{ email } }); const p = await tx.post.create({ data:{ title:'in tx', authorId:a.id } }); return { a:a.id, p:p.id } })]]. **tx = us transaction ka client** (**andar sirf tx se query**, prisma se nahi). **Pehle kaam ka natija agle me**, **if/else bhi.** **Asli me** SELECT, INSERT, COMMIT **ek connection par.** **Function me error/throw to poora ROLLBACK:** **asli me [[throw new Error('boom')]] ke baad t4@x.com row nahi bachi.**`,
    `**Timeout (asli me):** **interactive transaction ke andar bahut der lagi to Prisma use maar deta:** [[{ timeout: 300 }]] ke saath andar [[pg_sleep(1)]] kiya -> **asli me P2028: "Transaction API error: A query cannot be executed on an expired transaction. The timeout for this transaction was 300 ms, however 1008 ms passed since the start"**. **Defaults: maxWait ~2 sec (connection milne ka intezaar), timeout ~5 sec** (docs; **verify karo**). **Seekh:** **transaction chhoti; andar network call (payment API, email) mat.**`,
    `**Isolation level:** [[{ isolationLevel: Prisma.TransactionIsolationLevel.Serializable }]] (**asli me chala**). **Default** database ka (PostgreSQL: **READ COMMITTED**). **Serializable/RepeatableRead par conflict par error (40001-jaisa) aata, retry** (pichhle chapter ka write skew; **Prisma me [[P2034]]** "write conflict or deadlock", **verify karo**).`,
    `**Lost update (asli me bug):** **counter table me n = 0.** **20 requests ek saath:** har ek **transaction me n padhe, app me +1, wapas likhe** (read-modify-write). **Asli me final n = 4 (20 chahiye the)!** **Kyun:** **READ COMMITTED me sab ne wahi purani value padhi**, **aakhri jeet gaya.** **Do sahi hal (asli me dono 20):** (1) **atomic update:** [[update counter set n = n + 1]] (Prisma me [[data:{ n:{ increment:1 } }]]; **asli me 20 parallel increment -> sahi**). (2) **[[select ... for update]]** (lock leke padhna) transaction ke andar -> **20.** **Seekh:** **transaction ka naam akela bachata nahi, sochna padta ki padhna aur likhna kaise jude.**`,
    `**Kab kaun:** **do-teen independent write, ek saath** -> **$transaction([...])** (**ek round-trip, tez**). **Beech me padhna/soch/if** -> **interactive.** **Simple counter** -> **atomic ops (increment)**, transaction nahi. **Kai statement + lock** -> **interactive + FOR UPDATE (raw)**. **Optimistic:** [[version]] column ([[updateMany where version]], count 0 to retry).`,
    `**Connection ka khyal:** **interactive transaction ek connection pakadta pura waqt.** **Pool chhota ho aur transactions lambi** to **baaki requests intezaar** (pichhla pooling topic). **PgBouncer transaction mode** me **interactive Prisma transaction theek** (ek transaction = ek server connection), par **verify karo adapter ke saath.**`,
    `**Retry pattern:** **serialization/deadlock error par poora transaction naye sire se** (do-teen baar, chhoti der ke saath). **Side-effect (email, payment) transaction ke andar mat**, **commit ke baad** (ya outbox, background jobs chapter).`,
    `**Galtiyan:** (1) **Read-modify-write bina lock/atomic (lost update, asli me 4/20).** (2) **Interactive transaction me tx ki jagah prisma use karna** (alag connection, transaction ke bahar). (3) **Transaction me network call.** (4) **Lambi transaction (timeout P2028).** (5) **Retry na likhna.** (6) **Batch me ek ka natija doosre me chahiye** (interactive chahiye). (7) **Bina zarurat transaction.** (8) **Isolation level ke error ko 500 banana.**`
  ],
  code:{demo:false, src:`// Asli me chala: Prisma 7.10.1 + PostgreSQL 16.15
// batch : INSERT, INSERT, COMMIT ; doosra fail -> pehla bhi roll back (P2002)
await prisma.$transaction([
  prisma.user.create({ data: { email: 't1@x.com', name: 'T1' } }),
  prisma.user.create({ data: { email: 't2@x.com', name: 'T2' } }),
]);

// interactive : tx se hi query ; throw -> ROLLBACK
const out = await prisma.$transaction(async (tx) => {
  const a = await tx.user.findUniqueOrThrow({ where: { email: 't1@x.com' } });
  const p = await tx.post.create({ data: { title: 'in tx', authorId: a.id } });
  return { a: a.id, p: p.id };
});

// timeout
await prisma.$transaction(async (tx) => { await tx.$executeRaw\`select pg_sleep(1)\`; await tx.user.count() }, { timeout: 300 });
//  P2028: ... The timeout for this transaction was 300 ms, however 1008 ms passed since the start

await prisma.$transaction(async (tx) => { await tx.user.count() }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable });

// lost update: counter(id=1, n=0), 20 parallel
// (a) read-modify-write  -> n = 4   (GALAT)
await Promise.all(Array.from({ length: 20 }, () => prisma.$transaction(async (tx) => {
  const [{ n }] = await tx.$queryRaw\`select n from counter where id = 1\`;
  await tx.$executeRaw\`update counter set n = \${n + 1} where id = 1\`;
})));
// (b) atomic            -> n = 20   : update counter set n = n + 1 where id = 1   (Prisma: data: { n: { increment: 1 } })
// (c) FOR UPDATE        -> n = 20   : select n from counter where id = 1 for update   (transaction ke andar)`, note:`Sab output asli Prisma 7.10.1 + PostgreSQL 16.15 par chale (lost update: read-modify-write 4, atomic 20, FOR UPDATE 20, ek local run). Default maxWait/timeout values, P2034 aur PgBouncer ke saath interactive transaction maine nahi parkhe: verify karo.`},
  mistakes:[
    `**Transaction ke andar padhkar app me +1 karke wapas likhna.** READ COMMITTED me parallel requests wahi purani value padhti hain (asli me 20 me se sirf 4 gine gaye); atomic increment ya SELECT ... FOR UPDATE use karo.`,
    `**Interactive transaction ke andar tx ki jagah seedha prisma use karna.** Wo query alag connection par transaction ke bahar chalti hai aur rollback me nahi aati.`],
  quiz:[
    {q:`$transaction([...]) aur interactive transaction me fark?`, a:`**Array:** kaam pehle se tay, ek saath (ek fail to sab roll back; asli me t3 nahi bacha). **Interactive:** function ke andar **pichhle ka natija agle me**, if/else, **tx** client se; throw par rollback.`},
    {q:`Lost update kaise hota aur hal?`, a:`**Padh -> app me +1 -> likh:** parallel me sab purani value padhte (asli me 20 par n = 4). **Hal:** **atomic update (increment)** ya **FOR UPDATE** (dono 20).`}],
  recap:`Nested writes khud transaction. $transaction([...]) batch (sab ya kuch nahi). Interactive (tx, throw -> rollback, timeout P2028). Isolation level. Lost update (4/20) -> atomic increment / FOR UPDATE. Transaction chhoti, network call nahi, retry. Connection pakadta.`,
  can:[`Batch aur interactive transaction ka sahi chunav kar sakte ho.`, `Lost update bug pehchaan kar atomic update ya FOR UPDATE se theek kar sakte ho.`]},

{ i:5, slug:'prisma-middleware-and-extensions', icon:'sliders', title:'Prisma middleware and extensions',
  hook:`Har query ke aas-paas **kuch common kaam**: **waqt naapna, log likhna, soft delete (row hatayi nahi, sirf "hata hua" chinh), computed field (naam + email jod kar dikhana).** Har jagah dohrane ke bajaye **ek jagah "beech me baithne wala" code** (**middleware / extension**). **Dhyan (asli me dekha):** **Prisma 7 me purana [[$use]] middleware hai hi nahi** ([[typeof prisma.$use]] = **undefined**), **uski jagah [[$extends]] (Client Extensions).**`,
  points:[
    `**Purana middleware ($use) -> ab extensions:** purane Prisma me [[prisma.$use(async (params, next) => ...)]] **har query ke beech**. **Asli me Prisma 7.10.1 par [[typeof prisma.$use]] = "undefined" aur [[typeof prisma.$extends]] = "function".** **Isliye purane tutorials ka $use wala code naye version me nahi chalega**; **version dekho** (verify karo apne version me).`,
    `**$extends ke 4 hisse:** (1) **[[query]]** (**har query ke aas-paas kaam**), (2) **[[result]]** (**computed fields**), (3) **[[model]]** (**custom methods**), (4) **[[client]]** (**client par naye methods**). **$extends ek naya client lautata** (purana jaisa ka taisa): [[const xprisma = prisma.$extends({...})]].`,
    `**query extension (timing/log):** [[prisma.$extends({ query: { $allModels: { async $allOperations({ model, operation, args, query }) { const t = performance.now(); const r = await query(args); log(model + '.' + operation + ' ' + ms); return r } } } })]]. **Asli me log:** **"User.findMany 88.2ms", "Post.count 13.7ms"** (**pehli query garam-hone ki wajah se dheemi**). **Kaam:** **slow query pakadna, tracing, audit.**`,
    `**result extension (computed field):** [[result: { user: { display: { needs: { name:true, email:true }, compute(u) { return u.name + ' <' + u.email + '>' } } } }]]. **Asli me** [[findMany]] ke natije me **display = "Asha <asha@x.com>"**. **Database me column nahi**, **code me bana**. **needs** batata ki ye **kaunse columns par nirbhar** (**select me na ho tab bhi khud mangwa leta**).`,
    `**model extension (custom method):** [[model: { user: { async signUp(email, name) { return prisma.user.upsert({ where:{ email }, create:{ email, name }, update:{} }) } } }]] -> [[xprisma.user.signUp('ext@x.com','Ext')]] (**asli me chala**). **Business logic ek jagah** (**"repository" jaisa**).`,
    `**Soft delete (asli me banaya):** **Post me [[deletedAt DateTime?]] column.** **Query extension:** [[findMany]] me [[where.deletedAt = null]] jod do aur [[delete]] ko [[update({ deletedAt: new Date() })]] bana do. **Asli me:** **4 posts me se ek "delete" kiya -> findMany 3 dikhaye (4 -> 3)**, par **row table me ab bhi (1 row mili)**. **Fayda:** **galti se hataya to wapas**, **audit/itihaas.** **Keemat:** **har query me deletedAt filter** (index: partial index [[where deletedAt is null]], pichhla chapter).`,
    `**Soft delete ka bada jaal (asli me pakda):** **posts ko user ke [[include]] se mangwaya to "hataya hua" post bhi aa gaya** (**asli me visible = true**): **extension sirf seedhe [[post.findMany]] par laga**, **nested include par nahi.** **Kaam ke niyam:** **nested/relations, count, aggregate, raw SQL** me bhi **filter alag se**, ya **database me hi (view / RLS)**; **soft delete ka "ek jagah" hamesha poora nahi hota.** **Tests likho.**`,
    `**Doosre kaam ke extension:** (1) **Audit:** kisne kab badla. (2) **Multi-tenant:** har query me [[tenantId]] jodna (**galti se doosre ka data na dikhe**; **verify karo poori coverage**). (3) **Validation (Zod) create/update par.** (4) **Cache** (read-through). (5) **Retry** (deadlock par). **Tools:** **@prisma/extension-accelerate** (cache/pool; **verify karo**).`,
    `**Seema aur sambhal:** (1) **Extension ka order** (kai $extends chain) **mayne rakhta.** (2) **Types:** **extended client ka type alag** ([[ReturnType]] / [[Prisma.defineExtension]], verify karo). (3) **Extension ke andar bhaari kaam mat** (har query par chalega). (4) **Raw queries par** [[query]] extension ka asar (kuch me, verify karo). (5) **Sirf ek hi PrismaClient, ek hi extended client export.**`,
    `**Database-level vs ORM-level:** **soft delete/tenant/audit** ko **database me (trigger, RLS, view)** rakhne se **koi bhi raasta (raw SQL, doosra app) bypass nahi** kar paata. **Extension me rakhna app code ke andar tak hi surakshit.** **Surakshit chahiye to dono.** (Pichhle chapter: **trigger/constraints.**)`,
    `**Galtiyan:** (1) **Purana $use wala code naye version me.** (2) **Soft delete sirf top-level findMany par (include/count/raw bypass).** (3) **Extension me bhaari kaam.** (4) **Bina test ke tenant/soft-delete filter par bharosa.** (5) **Kai PrismaClient/extended client banana.** (6) **Computed field me needs bhoolna.** (7) **Business logic extension me chhupa kar documentation na likhna.** (8) **Security ko sirf ORM par chhodna.**`
  ],
  code:{demo:false, src:`// Asli me chala: Prisma 7.10.1
typeof prisma.$use;       // "undefined"   (purana middleware hata)
typeof prisma.$extends;   // "function"

// 1) query extension: har operation ka waqt
const timed = prisma.$extends({ query: { $allModels: { async $allOperations({ model, operation, args, query }) {
  const t = performance.now(); const r = await query(args);
  console.log(model + '.' + operation + ' ' + (performance.now() - t).toFixed(1) + 'ms'); return r; } } } });
await timed.user.findMany();   // User.findMany 88.2ms (pehli baar, garam hone ka waqt)
await timed.post.count();      // Post.count 13.7ms

// 2) result extension: computed field
const withDisplay = prisma.$extends({ result: { user: { display: {
  needs: { name: true, email: true }, compute(u) { return (u.name ?? 'NoName') + ' <' + u.email + '>'; } } } } });
// findMany -> display: "Asha <asha@x.com>"

// 3) model extension
const withModel = prisma.$extends({ model: { user: { async signUp(email, name) {
  return prisma.user.upsert({ where: { email }, create: { email, name }, update: {} }); } } } });

// 4) soft delete (Post.deletedAt)
const soft = prisma.$extends({ query: { post: {
  async findMany({ args, query }) { args.where = { deletedAt: null, ...args.where }; return query(args); },
  async delete({ args }) { return prisma.post.update({ where: args.where, data: { deletedAt: new Date() } }); },
} } });
// delete ke baad: soft.post.findMany() 4 -> 3 ; table me row ab bhi
// JAAL: soft.user.findMany({ include: { posts: true } }) me "hataya" post phir bhi dikha (extension nested include par nahi laga)`, note:`Sab output asli Prisma 7.10.1 + PostgreSQL 16.15 par chale (88.2 ms pehli call ka warm-up waqt hai). Extension ka nested relations/aggregate/raw par poora coverage aur extended client ke types apne version me verify karo; @prisma/extension-accelerate maine nahi chalaya.`},
  mistakes:[
    `**Soft delete ko sirf top-level findMany par laga dena.** Asli me nested include se "hataya hua" post bhi aa gaya; relations, count, aggregate, raw SQL ke liye alag se filter ya database-level (view/RLS) rakho.`,
    `**Purane tutorials ka prisma.$use middleware naye version me likhna.** Prisma 7.10.1 me $use undefined hai; $extends use karo.`],
  quiz:[
    {q:`Prisma 7 me middleware ki jagah kya?`, a:`**Client Extensions ($extends):** query (aas-paas kaam), result (computed field), model (custom method), client. Asli me typeof prisma.$use = "undefined", $extends = "function".`},
    {q:`Soft delete extension ka jaal kya?`, a:`Wo **sirf us model ki seedhi queries** par lagta; **nested include, count, raw** me hataya hua row aa sakta (asli me include se dikha). Test likho ya database me hi (view/RLS) rakho.`}],
  recap:`$use gaya, $extends aaya. query / result / model / client extensions. Timing, computed field, custom method, soft delete. Soft delete ka nested-include bypass. Tenant/audit. DB-level (trigger/RLS) vs ORM-level. Bhaari kaam extension me mat.`,
  can:[`$extends se timing, computed field aur custom method bana sakte ho.`, `Soft delete extension ke bypass jaal pehchaan kar uska bachav soch sakte ho.`]},
];

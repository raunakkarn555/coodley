// Stage 3.1 · Chapter c3-1-4 · topics 6-7
module.exports = [
{ i:6, slug:'drizzle-orm-schema-as-typescript-type-safe-sql-builder-migrations', icon:'braces', title:'Drizzle ORM — schema as TypeScript, type-safe SQL builder, migrations',
  hook:`Prisma ka alag [[schema.prisma]] file aur alag generate step hai. **Drizzle ka falsafa:** **schema bhi TypeScript me**, aur query **SQL jaisi dikhti** ([[select().from().where()]]). Koi alag code-generation nahi; **jo SQL jaanta hai uske liye seedha.** Asli me Drizzle 0.45.4 + drizzle-kit 0.31.11 par **insert, join, group by, relational query, transaction, savepoint, migration** sab chalaya aur **peeche ki SQL dekhi.**`,
  points:[
    `**Schema TypeScript me:** [[export const users = pgTable('users', { id: serial('id').primaryKey(), email: text('email').notNull().unique(), name: text('name') })]]. **Alag file/generate nahi**; **wahi file types bhi deti.** **Type nikalna:** [[typeof users.$inferSelect]] (padhne ka), [[typeof users.$inferInsert]] (likhne ka; **default wale columns optional**; asli me [[{ email: 'a@b.c' }]] chala).`,
    `**Table ki cheezein:** [[.notNull()]], [[.default(...)]], [[.defaultNow()]], [[.unique()]], [[.references(() => users.id, { onDelete:'cascade' })]], **index/composite key** teesre argument me: [[(t) => [index('posts_author_idx').on(t.authorId), primaryKey({ columns:[t.postId, t.tagId] })]]]. **Pichhle chapters ki saari SQL baatein (FK, index, composite PK) yahin.**`,
    `**Connection:** [[drizzle(pool)]] jahan **pool = pg ka Pool** (pichhla pooling topic). **Driver tumhara** (node-postgres, postgres.js, neon, ...). **Prisma 7 jaisa adapter ki bhi baat nahi.**`,
    `**Query builder (SQL jaisa):** [[db.select({ id: users.id }).from(users).where(eq(users.name,'Asha'))]]. **Asli SQL:** **select "id", "email" from "users" where "users"."name" = $1.** **Operators function me:** [[eq, ne, gt, lt, like, ilike, inArray, isNull, and, or, not]]. **Asli me:** [[where(and(eq(published,true), or(like(title,'P%'), inArray(authorId,[2]))))]] ki SQL: **where (published = $1 and (title like $2 or author_id in ($3))) order by id desc limit $4.** **Value hamesha $ parameter** (SQL injection se surakshit).`,
    `**Join seedha:** [[.innerJoin(users, eq(posts.authorId, users.id))]], [[.leftJoin(...)]]. **Asli me** natija **[{author:'Asha', title:'P1'}, ...]** (**sirf wahi columns jo select kiye**). **LEFT JOIN me shart ON me ya WHERE me**: **pichhle chapter wali baat wahi** (asli me [[leftJoin(posts, and(..., eq(published,true)))]] se Ravi/Asha ke sirf published posts aaye).`,
    `**Group by / aggregate:** [[count()]], [[sum(sql\`case when \${posts.published} then 1 else 0 end\`)]], [[.groupBy(users.name)]]. **Asli me** natija **[{author:'Asha', n:2, pub:'1'}, ...]**: **sum() ka natija string ("1") aaya** (**bigint/numeric ke liye pg driver string deta**, jaise Prisma me BigInt: **number chahiye to [[::int]] cast / [[mapWith(Number)]]**, verify karo).`,
    `**Relational query API:** [[db.query.users.findMany({ with:{ posts:{ where:eq(posts.published,true), columns:{ title:true } } } })]] (**schema me [[relations()]] likhne ke baad**). **Asli me ek hi SQL: [[left join lateral (select coalesce(json_agg(json_build_array(title)),'[]') ...)]]**: **Prisma ke include (2 query) se alag, ek hi query me database nested JSON banata.** **N+1 se bachav.** [[findFirst]] **row na mile to undefined** (asli me).`,
    `**Insert/update/delete:** [[insert(users).values([...]).returning()]] (**asli me id sahit row lauti**, **ek INSERT multi-row**). **Upsert:** [[.onConflictDoUpdate({ target: users.email, set:{ name:'Asha K' } })]] -> **asli SQL: on conflict ("email") do update set "name" = $3 returning ...** (**pichhle chapter ka upsert**); [[.onConflictDoNothing()]] **mojood par [] lauta.** **Bada jaal (asli me):** **[[update(users).set({ bio:'x' })]] bina where ke chal gaya, 2 rows (saari) badal gayi!** **Drizzle rok nahi lagata**: **hamesha where likho.** (Prisma me update ko unique where chahiye.)`,
    `**Transaction (asli me):** [[db.transaction(async (tx) => {...})]]: **throw par sab rollback** (**t1 exists? 0**). **Isolation:** [[{ isolationLevel:'serializable' }]] -> **asli SQL: begin isolation level serializable ... commit.** **Andar ka transaction = savepoint:** **asli me inner throw par SAVEPOINT sp1 ... ROLLBACK TO SAVEPOINT sp1**, baahar wala (t4) bacha, andar wala (t5) nahi ([1,0]). **Pichhle chapter ka savepoint, seedha.**`,
    `**Errors (asli me):** **duplicate email** par error ka **message "Failed query: insert into ... params: ..." aur asli code [[e.cause.code]] = "23505"** (**FK toote to "23503"**). **Dhyan:** **Drizzle ke naye version me PostgreSQL error [[cause]] me chhupa**, upar ke message me nahi (**version ke saath badal sakta, verify karo**). **Pichhle chapter ke constraint codes yahin kaam aate.**`,
    `**Migrations (drizzle-kit):** **config:** [[defineConfig({ dialect:'postgresql', schema:'./src/schema.ts', out:'./drizzle', dbCredentials:{...} })]]. **[[npx drizzle-kit generate]]** (**asli me chala**) -> **drizzle/0000_init.sql** (CREATE TABLE ... FOREIGN KEY ... ON DELETE cascade) **aur meta folder**. **Schema badla (bio column jodi)** -> **dobara generate -> 0001_add_bio.sql: [[ALTER TABLE "users" ADD COLUMN "bio" text;]]** (asli me). **[[npx drizzle-kit migrate]]** (**asli me chala, tables ban gaye**). **Dusra raasta:** [[drizzle-kit push]] (**seedha database par, SQL file bina**: **sirf dev/prototype**; **production me nahi**, verify karo). **SQL file code ke saath git me**, **review karke** (Prisma migrate jaisa).`,
    `**Prepared statements:** [[db.select().from(users).where(eq(users.id, sql.placeholder('id'))).prepare('get_user')]] -> [[prep.execute({ id:1 })]] (**asli me chala**; **pichhle chapter ke prepared + PgBouncer transaction mode ka jaal yahan bhi**).`,
    `**Debug:** [[.toSQL()]] (**asli me:** { sql:"select ... where users.email = $1", params:["x' or '1'='1"] }: **evil input parameter me gaya, SQL me nahi mila**), **logger:** [[drizzle(pool, { logger:true })]] ya **custom logQuery.** **Query chalaye bina SQL dekho.**`,
    `**Prisma vs Drizzle (seedha):** **Prisma:** alag schema DSL, **bahut aasan typed API**, relations aasan, **bahut features (migrate, studio)**, **thoda bhaari/generate step.** **Drizzle:** **TypeScript hi schema**, **SQL jaisa builder (SQL aati ho to seedha)**, **halka**, **serverless/edge ke liye achha**, **jatil SQL (window, CTE) natural**; **par bahut kuch khud** (where bhoolna, error cause). **Dono ke andar tumhari SQL/index/transaction samajh hi kaam aati.** (**Zod:** drizzle-zod se schema se validation, verify karo.)`,
    `**Galtiyan:** (1) **update/delete bina where (asli me saari rows).** (2) **sum()/count() ko number maan lena (string/bigint).** (3) **Error code [[e.code]] dekhna jabki [[e.cause.code]] me.** (4) **Production me drizzle-kit push.** (5) **Generated migration SQL bina padhe chalana.** (6) **relations() likhna bhool kar db.query use.** (7) **Pool end na karna script me.** (8) **Prisma jaisa soch kar include ki umeed (yahan with/join alag).**`
  ],
  code:{demo:false, src:`// Asli me chala: drizzle-orm 0.45.4 + drizzle-kit 0.31.11 + pg + PostgreSQL 16.15
export const users = pgTable('users', {
  id: serial('id').primaryKey(), email: text('email').notNull().unique(), name: text('name'), bio: text('bio') });
export const posts = pgTable('posts', {
  id: serial('id').primaryKey(), title: text('title').notNull(), published: boolean('published').notNull().default(false),
  authorId: integer('author_id').notNull().references(() => users.id),
}, (t) => [index('posts_author_idx').on(t.authorId)]);

const db = drizzle(new Pool({ host: '/tmp', port: 5440, user: 'postgres', database: 'drzdb' }), { schema });

await db.select({ id: users.id, email: users.email }).from(users).where(eq(users.name, 'Asha'));
// select "id", "email" from "users" where "users"."name" = $1

await db.select({ author: users.name, title: posts.title }).from(posts).innerJoin(users, eq(posts.authorId, users.id)).orderBy(asc(posts.id));

await db.query.users.findMany({ with: { posts: { where: eq(posts.published, true), columns: { title: true } } } });
// EK SQL: ... left join lateral (select coalesce(json_agg(json_build_array(title)),'[]') ... ) on true

await db.insert(users).values({ email: 'asha@x.com', name: 'Asha K' })
  .onConflictDoUpdate({ target: users.email, set: { name: 'Asha K' } }).returning();
// insert ... on conflict ("email") do update set "name" = $3 returning ...

await db.update(users).set({ bio: 'x' });        // BINA where: asli me SAARI 2 rows badal gayi

await db.transaction(async (tx) => {              // begin ... commit
  await tx.insert(users).values({ email: 't4@x.com' });
  try { await tx.transaction(async (t2) => { await t2.insert(users).values({ email: 't5@x.com' }); throw new Error('inner') }) } catch {}
});                                               // savepoint sp1 ... rollback to savepoint sp1 ; t4 bacha, t5 nahi

try { await db.insert(users).values({ email: 'asha@x.com' }) } catch (e) { console.log(e.cause.code) }   // 23505

// npx drizzle-kit generate  -> drizzle/0000_init.sql ; (bio jodi) -> 0001_add_bio.sql : ALTER TABLE "users" ADD COLUMN "bio" text;
// npx drizzle-kit migrate   -> database par lagayi`, note:`Sab output asli Drizzle 0.45.4 / kit 0.31.11 + PostgreSQL 16.15 par chale. Naye versions me API (jaise index ka array form, error cause), drizzle-kit push ka behaviour aur drizzle-zod maine nahi parkhe: verify karo.`},
  mistakes:[
    `**update ya delete me where bhool jana.** Drizzle rokta nahi: asli me bina where ke set(...) ne saari rows badal di; hamesha where likho (aur dev me pehle select se ginti dekho).`,
    `**Error code e.code me dhoondhna.** Asli me Drizzle ke is version me PostgreSQL ka code e.cause.code me (23505, 23503) tha; apne version me print karke dekho.`],
  quiz:[
    {q:`Drizzle aur Prisma ka bada fark?`, a:`**Drizzle:** schema TypeScript me, **SQL jaisa builder**, halka, alag generate nahi. **Prisma:** alag schema file + generate, bahut aasan typed API, bhaari. Dono me SQL/index/transaction ki samajh hi kaam aati.`},
    {q:`drizzle-kit generate, migrate aur push?`, a:`**generate:** schema badlav se SQL file (0000_init.sql) banata. **migrate:** wo files database par lagata. **push:** seedha database badalta, **sirf dev/prototype** (production me nahi).`}],
  recap:`Schema TypeScript me ($inferSelect/$inferInsert). Builder (select/where/join/groupBy). Relational query: ek SQL (lateral + json_agg). Upsert, returning. update bina where jaal. Transaction + savepoint. Error cause. drizzle-kit generate/migrate/push. Prepared. toSQL. Prisma se tulna.`,
  can:[`Drizzle me schema, query, join, upsert aur transaction likh sakte ho.`, `drizzle-kit se migration SQL banakar padh-kar lagane ka tareeka samajhte ho.`]},

{ i:7, slug:'raw-sql-with-prisma-queryraw-executeraw-sql-template-literal', icon:'code', title:'Raw SQL with Prisma — $queryRaw, $executeRaw, Prisma.sql template literal',
  hook:`ORM ki typed API **jatil SQL** (window function, CTE, FOR UPDATE, report) nahi sambhalti. Tab **raw SQL**. Khatra: **string jodkar likha to SQL injection.** Prisma ka tareeka: **tagged template** ([[$queryRaw\`...\`]]): **\${value} apne aap parameter ($1) ban jaata.** Asli me **injection wali string bheji, 0 rows aayi**, aur **galat tareeke par Prisma khud error deta.**`,
  points:[
    `**Kab raw:** (1) **window function, CTE, recursive** (pichhle chapter). (2) **FOR UPDATE / SKIP LOCKED** (locking). (3) **Bhaari report/aggregation.** (4) **Database ke khaas feature (FTS, JSONB operators, pg_sleep).** (5) **Performance ke liye hand-tuned SQL** (EXPLAIN ANALYZE se). **Baaki sab typed API**; **raw sirf jahan zaroori.**`,
    `**$queryRaw (SELECT, rows wapas):** [[const email='asha@x.com'; await prisma.$queryRaw\`select id, email from "User" where email = \${email}\`]]. **Asli SQL (log me): [[select id, email from "User" where email = $1]] aur params ["asha@x.com"]**: **\${email} parameter ban gaya, SQL string me nahi mila.** **Natija: [{id:1, email:'asha@x.com'}]** (**objects ka array**).`,
    `**$executeRaw (INSERT/UPDATE/DELETE, kitni rows badli = number):** [[await prisma.$executeRaw\`update "Post" set views = views where id = \${1}\`]] -> **asli me 1.** **SELECT $executeRaw se nahi** (**rows nahi aati**, sirf ginti).`,
    `**SQL injection se bachav (asli me):** [[const evil = "x' or '1'='1"; await prisma.$queryRaw\`select id from "User" where email = \${evil}\`]] -> **asli me [] (0 rows)**: **string ek value ki tarah gayi, SQL ka hissa nahi.** (**Pichhle chapter wala sql-injection-parameterized-queries yahi.**)`,
    `**Tagged template ke bina string (asli me):** [[prisma.$queryRaw('select 1')]] (**normal string**) -> **asli me Prisma ne error diya: "$queryRaw is a tag function, please use it like the following..."**: **Prisma jaan-bujh kar rokta** (**$queryRaw("..." + user) jaisi galti**). **Backtick wali tagged form hi.**`,
    `**$queryRawUnsafe / $executeRawUnsafe:** [[prisma.$queryRawUnsafe('select id from "User" where email = $1', email)]] (**asli me chala: [{id:1}]**). **Yahan string aur $1 tum khud jodte**: **parameter $1 ke saath safe**, par **string me user ka input jodna = injection.** **Naam me "Unsafe" isi liye.** **Seedha niyam:** **Unsafe tabhi jab SQL sthayi ho, aur sirf $1/$2 se value do.**`,
    `**Value hi parameter ban sakti, naam nahi (asli me):** [[select \${col} as v from "User"]] ([[col='email']]) -> **asli me v = "email" (text), column ka naam nahi**: **\${} table/column ka naam nahi ban sakta.** **Dynamic naam** (sorting column) ke liye **allow-list** (**["name","id"] me se hi**) ya [[Prisma.raw(...)]] (**sirf bharose ki hardcoded cheez**, verify karo).`,
    `**IN list:** [[where id in (\${Prisma.join([1,2])})]] (**asli me [{id:1},{id:2}]**). **Shartein jodna (dynamic):** [[Prisma.sql\`select id from "User" \${email ? Prisma.sql\\\`where email = \\\${email}\\\` : Prisma.empty}\`]] (**asli me [{id:1}]**) -> **[[Prisma.sql]] tukde jodta, [[Prisma.empty]] khaali**, **sab parameterized rehta.** [[$queryRaw(Prisma.sql\`...\`)]] **ek variable ke roop me pass.**`,
    `**Return types ke jaal (asli me):** (1) **[[count(*)]] bigint -> JS me BigInt**: **asli me "5n"** (**JSON.stringify error deta, response bhejte waqt ruk jaata**): **SQL me [[count(*)::int]]** (**asli me 5**) ya BigInt ko Number. (2) **Natija ka type tumhe batana**: [[$queryRaw<{ id:number }[]>\`...\`]] (**Prisma sirf maan leta, galat ho to runtime me**). **Column ka naam jo SQL me, wahi object key** (**camelCase nahi, jab tak alias na do**: [[select "authorId" ...]]). **Date/Decimal ke type** bhi dekho (verify karo).`,
    `**Raw ka transaction:** [[tx.$queryRaw\`...for update\`]] **interactive transaction ke andar** (pichhle topic ka lost-update hal; asli me n = 20). **Typed API aur raw ek hi transaction me mil sakte.**`,
    `**Typed vs raw ka sambhal:** **raw me schema badla (column rename) to compile error nahi**, **runtime me toote.** **Test likho**, **raw queries ek jagah (file) rakho**, **TypedSQL** (Prisma ka .sql files se typed raw, **verify karo, naya feature**). **Prisma "SQL ki jagah nahi leta"**, **SQL aani zaroori** (**pichhle poore chapters**).`,
    `**Drizzle me raw:** [[db.execute(sql\`select count(*)::int c from users where email like \${'%x.com'}\`)]] (**asli me [{c:5}]**): **wahi tagged-template, wahi parameter ($1).** **Evil string wahan bhi 0 rows.** **Dono ORM me asool ek:** **value hamesha parameter.**`,
    `**Galtiyan:** (1) **$queryRawUnsafe me user ka input string me jodna.** (2) **Template ke bajaye normal string + variable jodna.** (3) **\${} se table/column ka naam bhejna.** (4) **count(*) BigInt ko seedha JSON me.** (5) **Natije ke type par andha bharosa.** (6) **Raw query kai jagah bikhri (rename par toot).** (7) **Typed API chal sakti thi par raw likhna.** (8) **Raw me bhi transaction/lock ka khyal na rakhna.**`
  ],
  code:{demo:false, src:`// Asli me chala: Prisma 7.10.1 + PostgreSQL 16.15 (query log se SQL dekhi)
const email = 'asha@x.com';
await prisma.$queryRaw\`select id, email from "User" where email = \${email}\`;
// SQL: select id, email from "User" where email = $1   params: ["asha@x.com"]   -> [{ id: 1, email: 'asha@x.com' }]

await prisma.$queryRaw\`select count(*) c from "User"\`;        // [{ c: 5n }]  <- BigInt (JSON.stringify error deta)
await prisma.$queryRaw\`select count(*)::int c from "User"\`;   // [{ c: 5 }]

const evil = "x' or '1'='1";
await prisma.$queryRaw\`select id from "User" where email = \${evil}\`;   // []  (injection nahi chala)

await prisma.$executeRaw\`update "Post" set views = views where id = \${1}\`;   // 1 (badli hui rows)

await prisma.$queryRaw\`select id from "User" where id in (\${Prisma.join([1, 2])}) order by id\`;   // [{id:1},{id:2}]
await prisma.$queryRaw(Prisma.sql\`select id from "User" \${email ? Prisma.sql\`where email = \${email}\` : Prisma.empty}\`);

await prisma.$queryRawUnsafe('select id from "User" where email = $1', email);    // [{id:1}]  ($1 ke saath safe)

const col = 'email';
await prisma.$queryRaw\`select \${col} as v from "User" limit 1\`;   // [{ v: 'email' }]  <- naam nahi, text value

await prisma.$queryRaw('select 1');   // error: $queryRaw is a tag function, please use it like the following ...`, note:`Sab output asli Prisma 7.10.1 + PostgreSQL 16.15 par chale. TypedSQL, Prisma.raw ka safe use aur Decimal/Date ke raw return types maine nahi parkhe: verify karo.`},
  mistakes:[
    `**$queryRawUnsafe me user ka input string me jod dena.** Asli me $1 ke saath value dene par safe, par string jodi to SQL injection; sthayi SQL rakho aur value $1 se do.`,
    `**count(*) ka BigInt seedha JSON me bhejna.** Asli me 5n mila aur JSON.stringify fail hota; SQL me ::int cast karo.`],
  quiz:[
    {q:`$queryRaw aur $queryRawUnsafe me fark?`, a:`**$queryRaw:** tagged template, **\${value} apne aap $1 parameter** (injection se safe; asli me evil string par 0 rows). **Unsafe:** normal string + khud $1; **string me input jodna khatarnaak.**`},
    {q:`\${} me column ka naam bhej sakte ho?`, a:`**Nahi.** Asli me \${col} ne column nahi balki text value "email" di. Dynamic naam ke liye **allow-list** (ya bharose ki hardcoded Prisma.raw).`}],
  recap:`Raw kab (window, CTE, FOR UPDATE, report). $queryRaw (SELECT), $executeRaw (ginti). Tagged template = parameter. Injection 0 rows. Normal string par Prisma error. Unsafe + $1. Naam parameter nahi. Prisma.join/sql/empty. BigInt, type ka jaal. Transaction me raw. Drizzle sql\`\`.`,
  can:[`Jatil query ke liye surakshit raw SQL likh sakte ho.`, `Raw ke BigInt, naam-parameter aur Unsafe ke jaal pehchaan sakte ho.`]},
];

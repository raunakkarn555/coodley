// Stage 3.1 · Chapter c3-1-4 · topics 0-2
module.exports = [
{ i:0, slug:'prisma-schema-prisma-data-model-relations-1-to-1-1-to-many-many-to-many', icon:'cube', title:'Prisma — schema.prisma, data model, relations (1-to-1, 1-to-many, many-to-many)',
  hook:`Ab tak SQL haath se likhi. **ORM (Object-Relational Mapper)** database ki tables ko **code ke objects** jaisa dikhata: [[user.posts]] likho aur peeche se JOIN khud bane. **Prisma** sabse lokpriya TypeScript ORM. Iska dil ek file hai: **schema.prisma**: usme tum **models (tables)** aur **relations** likhte ho, aur Prisma **type-safe client** banata. Jaise **ghar ka naksha ek jagah**, baaki sab (migration, types) usi se. Asli me **Prisma 7.10.1** par asli PostgreSQL ke saath chalaya.`,
  points:[
    `**ORM kyu (aur kab nahi):** **fayda:** SQL ke string ki jagah **type-checked code** (galat column likha to editor/compile time par pakda), **migrations**, **relations aasan.** **Keemat:** **peeche kaunsi SQL ban rahi pata na ho to dheema/bhaari query** (N+1, aage), **jatil reports me SQL behtar.** **Seedha niyam:** **roz ka CRUD ORM se**, **jatil report/analytics ya tuning raw SQL se** (aakhri topic). **SQL aani zaroori** (pichhle chapters), ORM uski jagah nahi leta.`,
    `**schema.prisma ke teen hisse:** (1) **generator** (kaunsa client banana, kahan), (2) **datasource** (kaunsa database), (3) **model** (har table). **Asli me (Prisma 7):** [[generator client { provider = "prisma-client"  output = "../generated/prisma" }]] (**output zaroori**, client **generated/prisma** me TypeScript files bankar aata) aur [[datasource db { provider = "postgresql" }]]. **Database ka URL Prisma 7 me schema me nahi**, **[[prisma.config.ts]]** ki [[datasource.url]] me (**asli me yahi chala**; purane version me schema me [[url = env("DATABASE_URL")]], **verify karo apne version me**).`,
    `**Model = table:** [[model User { id Int @id @default(autoincrement())  email String @unique  name String? }]]. **Type ke baad [[?]] = optional (NULL ho sakta)**, [[@id]] = primary key, [[@default(...)]] = default, [[@unique]] = UNIQUE. **Naam badalna:** [[@map("email_addr")]] (column) aur [[@@map("accounts")]] (table), [[enum Role { USER ADMIN }]]. **Asli me ye sab valid nikla** ([[prisma validate]]). **Index:** [[@@index([authorId])]] (**FK par index khud nahi banta**, pichhle chapter wali baat; **Prisma me bhi khud likho**).`,
    `**1-to-many (sabse aam):** **ek User ke kai Posts.** [[model User { ... posts Post[] }]] aur [[model Post { ... author User @relation(fields: [authorId], references: [id])  authorId Int }]]. **Asli SQL me farak sirf ek:** **Post table me [[authorId]] column + FK.** **[[posts Post[]]] database me koi column nahi**, **sirf code me "peeche ki taraf" ka raasta.** **Do taraf likhna padta** (ek taraf [[@relation]] aur FK column, doosri taraf list).`,
    `**1-to-1:** **User ka ek Profile.** [[Profile { user User @relation(fields: [userId], references: [id])  userId Int @unique }]], [[User { profile Profile? }]]. **[[@unique]] zaroori:** **asli me bina @unique ke validate ne error diya:** "**A one-to-one relation must use unique fields on the defining side. Either add an @unique attribute to the field userId, or change the relation to one-to-many.**" (**P1012**). **Samajh:** **UNIQUE FK hi ek-se-ek banata.**`,
    `**many-to-many (implicit):** **Post aur Tag: ek post ke kai tag, ek tag kai posts par.** [[Post { tags Tag[] }]], [[Tag { posts Post[] }]] (**dono taraf list, @relation nahi**). **Prisma peeche jodne wali table khud banata:** **[[_PostToTag]]** (**columns A, B**, composite primary key, B par index, dono FK ON DELETE CASCADE). **Mainne wahi table haath se SQL me banakar chalayi** (migrate engine yahan nahi chali, agla topic): **client ne seedha kaam kiya.** **Zyada control** (extra column jaise "kab tag kiya") chahiye to **explicit bridge model** ([[PostTag]] jisme [[postId]], [[tagId]], [[createdAt]]), jaisa pichhle chapter ka **bridge table.**`,
    `**Galtiyan jo validator pakadta (asli me):** **ek taraf ki relation likhi, doosri taraf nahi:** "**The relation field user on model Profile is missing an opposite relation field on the model User. Either run prisma format or add it manually.**" **[[prisma format]] kai baar khud opposite field jod deta.** **Relation field ka naam alag, FK column ka alag** ([[author]] vs [[authorId]]) rakho.`,
    `**onDelete / onUpdate:** [[@relation(fields: [authorId], references: [id], onDelete: Cascade)]]. **Default (required relation par):** **Restrict-jaisa**, **maine DDL me ON DELETE RESTRICT ON UPDATE CASCADE** likha (**Prisma ka aam default; verify karo**). **Pichhle chapter wale RESTRICT/CASCADE/SET NULL wahi.** **Cascade khatarnak**, soch kar.`,
    `**Client banana (generate) aur chalana:** [[npx prisma generate]] -> **asli me "Generated Prisma Client (7.10.1) to ./generated/prisma"**. **Chalane ke liye Prisma 7 me driver adapter:** [[import { PrismaPg } from '@prisma/adapter-pg']]; [[const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) })]]. **Mainne har jagah adapter ke saath hi chalaya** (**Prisma 7 me adapter zaroori, verify karo**). **Schema badla to dobara generate** (**types naye ho jaaye**).`,
    `**Seekha hua nichod:** **schema.prisma = ek sach ka srot**: **types, migration, client sab isse.** **Database me haath se column joda** (maine ek baar [[deletedAt]] raw SQL se joda) to **client use nahi dekhta jab tak schema.prisma me na likho aur generate na karo.** **Ek jagah badlo, baaki se (migrate) jodo.**`,
    `**Galtiyan:** (1) **1-to-1 me @unique bhoolna.** (2) **Relation ek taraf hi likhna.** (3) **FK par @@index na lagana.** (4) **Database ko haath se badalkar schema.prisma purana rehne dena (drift).** (5) **Schema badal kar generate na chalana.** (6) **Cascade bina soche.** (7) **Prisma ke purane (6.x) aur naye (7.x) setup ko milana** (generator provider, url kahan, adapter). (8) **ORM ke bharose SQL na seekhna.**`
  ],
  code:{demo:false, src:`// Asli me chala: Prisma 7.10.1 + PostgreSQL 16.15   (prisma/schema.prisma)
generator client {
  provider = "prisma-client"
  output   = "../generated/prisma"
}

datasource db {
  provider = "postgresql"
}

model User {
  id      Int      @id @default(autoincrement())
  email   String   @unique
  name    String?
  posts   Post[]            // 1-to-many (peeche ka raasta, column nahi)
  profile Profile?          // 1-to-1
}

model Profile {
  id     Int    @id @default(autoincrement())
  bio    String
  user   User   @relation(fields: [userId], references: [id])
  userId Int    @unique     // @unique = 1-to-1
}

model Post {
  id        Int      @id @default(autoincrement())
  title     String
  published Boolean  @default(false)
  author    User     @relation(fields: [authorId], references: [id])
  authorId  Int
  tags      Tag[]            // many-to-many (implicit) -> _PostToTag
  createdAt DateTime @default(now())
}

model Tag {
  id    Int    @id @default(autoincrement())
  name  String @unique
  posts Post[]
}

// prisma.config.ts  (Prisma 7: URL yahan)
// export default defineConfig({ schema: "prisma/schema.prisma", datasource: { url: process.env.DATABASE_URL } })

// npx prisma validate   -> "The schema at prisma/schema.prisma is valid"
// npx prisma generate   -> "Generated Prisma Client (7.10.1) to ./generated/prisma"
// bina @unique wale 1-to-1 par:  Error code: P1012  "A one-to-one relation must use unique fields on the defining side."`, note:`validate aur generate asli Prisma 7.10.1 par chale. migrate dev/deploy/reset yahan nahi chale (migration engine ka binary download 403), isliye is chapter ki tables maine Prisma jaisi SQL haath se likhkar banayi; implicit many-to-many ki _PostToTag table ka exact DDL aur onDelete defaults apne version par verify karo.`},
  mistakes:[
    `**1-to-1 relation me FK par @unique na lagana.** Prisma validate asli me error deta (P1012: one-to-one relation must use unique fields); bina unique wo asal me 1-to-many hoti.`,
    `**Database me haath se badlav karke schema.prisma ko purana chhod dena.** Client naye column ko jaanta hi nahi; schema.prisma me likho aur generate chalao, ya migration se badlo.`],
  quiz:[
    {q:`1-to-many aur many-to-many relation schema.prisma me kaise dikhte?`, a:`**1-to-many:** ek taraf [[posts Post[]]], doosri taraf [[author User @relation(fields:[authorId], references:[id])]] + [[authorId Int]] (FK). **many-to-many (implicit):** dono taraf list ([[tags Tag[]]], [[posts Post[]]]); Prisma peeche **_PostToTag** jodne wali table banata.`},
    {q:`Prisma 7 me database ka URL kahan?`, a:`**prisma.config.ts** ke datasource.url me (asli me yahi chala); schema.prisma ke datasource me sirf provider. Purane version alag, verify karo.`}],
  recap:`ORM = table ko code object. schema.prisma: generator, datasource, model. @id, @default, @unique, @map, enum, @@index. 1-to-many, 1-to-1 (@unique), many-to-many (implicit _PostToTag / explicit bridge). onDelete. validate, format, generate. Prisma 7: output, adapter, config me url. Drift se bacho.`,
  can:[`schema.prisma me models aur teen tarah ki relations likh sakte ho.`, `validate ke errors padh kar relation galtiyan theek kar sakte ho.`]},

{ i:1, slug:'prisma-migrations-migrate-dev-migrate-deploy-migrate-reset', icon:'rotate', title:'Prisma migrations — migrate dev, migrate deploy, migrate reset',
  hook:`Schema badalna **ek baar ka kaam nahi**: aaj [[phone]] column joda, kal naya table. **Migration** = har badlav ki **SQL file, tarikh ke saath, git me**, jise **dev, staging, production sab me wahi kram se** chalaya jaata. **Git ka version-control, par database ke structure ka.** Dhyan se padhna: **is session me Prisma ka migration engine download nahi ho saka (sandbox ne rok diya, 403)**, isliye **Prisma ke migrate commands maine khud nahi chalaye.** Neeche jo Prisma-migrate ki baat hai wo **Prisma ke docs/seekh se hai, "verify karo"**; **jo maine asli me chalaya (validate, generate, aur Drizzle ka migration) wo alag likha hai.**`,
  points:[
    `**Migration kya aur kyu:** **har schema badlav ek file** ([[prisma/migrations/2026..._add_phone/migration.sql]]). **Fayda:** (1) **history git me**, (2) **team ke sab ke database ek jaise**, (3) **production me wahi SQL jo test hui**, (4) **wapas dekhna aasan.** **Galat tareeka:** **production database me haath se ALTER** (drift, kisi ko pata nahi).`,
    `**prisma migrate dev (sirf development):** schema.prisma badla -> [[npx prisma migrate dev --name add_phone]] **(docs ke hisaab se)**: (1) **schema ka purana migrations se tulna** (**shadow database** par, ek **temporary khaali database**), (2) **naya migration.sql banata**, (3) **apne dev database par lagata**, (4) **Prisma Client dobara generate** karta. **Interactive** (data-loss warning par poochhta). **Production par kabhi nahi** (**verify karo**).`,
    `**prisma migrate deploy (production/CI):** [[npx prisma migrate deploy]] **sirf pehle se bani, abhi tak na lagi migrations lagata**, **shadow database nahi**, **kuch poochhta nahi**, **kuch nayi nahi banata.** **CI/CD me deploy ke time ek baar** (verify karo). **Yaad:** **dev = banao+lagao, deploy = sirf lagao.**`,
    `**prisma migrate reset (sirf development, khatarnak):** [[npx prisma migrate reset]] **database ko poora mita**kar **saari migrations dobara lagata** (aur **seed**). **Sab data jaata.** **Production par kabhi mat** (verify karo guard).`,
    `**Doosre commands:** [[migrate status]] (**kaunsi lagi, kaunsi baaki**), [[migrate resolve]] (**fail hui migration ko "lagi/rolled back" mark karna**, hotfix/baseline), [[migrate diff]] (**do schema/sources ka SQL fark**), [[db push]] (**bina migration file ke seedha schema lagao**: **prototype ke liye**, history nahi; verify karo). **Prisma khud ek table rakhta** ([[_prisma_migrations]]) **jisme lagi migrations ka hisaab** (verify karo).`,
    `**Sunehre niyam (docs ke hisaab se):** (1) **lagi hui migration file KABHI mat badlo** (checksum mismatch). **Galti thi to nayi migration.** (2) **migration.sql git me.** (3) **Data-loss wale badlav** (column hatana, type badalna, NOT NULL jodna) **sochkar**: **pehle nullable jodo, data bharo, phir NOT NULL** (pichhle chapter ki baat). (4) **Bade table par ALTER ka lock** (locking topic). (5) **Production par pehle staging.** (6) **migrate deploy ko app start se alag** karo, **kai instances ek saath chalayein to ek hi baar** (advisory lock yahin kaam).`,
    `**Jo maine asli me chalaya (Prisma):** [[prisma validate]] aur [[prisma generate]] **Prisma 7.10.1 par chale** (schema valid, client banaya). **migrate commands:** schema-engine binary download par **403 Forbidden** aaya, **isliye nahi chale.** **Isliye** is chapter ki tables **maine Prisma jaisi SQL haath se likhkar psql se lagayi.** **Tum apne computer par migrate dev chalake dekhna** (**verify karo**).`,
    `**Jo maine asli me chalaya (Drizzle ka migration, tulna ke liye):** [[drizzle-kit generate]] ne schema.ts se **SQL file** banayi, [[drizzle-kit migrate]] ne lagayi aur **[[drizzle.__drizzle_migrations]] table me hisaab** rakha. **Naya column jodne par agli generate ne sirf [[ALTER TABLE "users" ADD COLUMN "bio" text;]] banaya.** **Seekh:** **migrations ka dhancha sab ORM me ek jaisa** (file + hisaab ki table), **commands ke naam alag.** (Detail Drizzle topic me.)`,
    `**Drift (asli me Drizzle ke saath dekha):** **database me haath se column joda, schema.ts nahi badla:** [[drizzle-kit generate]] ne **"No schema changes, nothing to migrate"** kaha (**wo schema.ts ko apne snapshot se milata, live database se nahi**). **Matlab: drift ko tools khud nahi pakadte**; **Prisma me [[migrate dev]]/[[migrate diff]]/[[db pull]] se pata chalta** (verify karo).`,
    `**Team workflow (seedha):** (1) **branch par schema badlo.** (2) **migrate dev**, migration file banegi. (3) **PR me schema.prisma + migration.sql dono.** (4) **merge ke baad CI me migrate deploy.** (5) **Do log ek saath migration banayein** to **merge conflict** (timestamp naam), **baad wali dobara banao** (verify karo).`,
    `**Seed (shuruaati data):** [[prisma db seed]] / **migrations.seed command** (prisma.config.ts me; **verify karo apne version me**). **Production me seed bahut soch kar** (idempotent, upsert).`,
    `**Galtiyan:** (1) **Production par migrate dev ya reset.** (2) **Lagi migration ko badalna.** (3) **Production database me haath se ALTER (drift).** (4) **migrations folder git me na daalna.** (5) **Data-loss wala badlav bina warning ke.** (6) **Kai instances ek saath migrate deploy.** (7) **db push production me.** (8) **Migration bina staging test ke.**`
  ],
  code:{demo:false, src:`# Prisma migrate (DOCS ke hisaab se; maine yahan nahi chalaye: migration engine ka download 403)
npx prisma migrate dev --name add_phone     # dev: migration banao + lagao + client generate (shadow DB use karta)
npx prisma migrate deploy                   # prod/CI: sirf pehle se bani migrations lagao
npx prisma migrate reset                    # dev: database mita ke sab dobara (data jaata)
npx prisma migrate status                   # kaunsi lagi, kaunsi baaki
npx prisma migrate resolve --applied <name> # fail/hotfix ke baad mark karna
npx prisma db push                          # prototype: bina migration file ke seedha schema

# Asli me chala (Prisma 7.10.1):
npx prisma validate        # The schema at prisma/schema.prisma is valid
npx prisma generate        # Generated Prisma Client (7.10.1) to ./generated/prisma

# Tulna ke liye Drizzle (ASLI me chala): drizzle-orm 0.45.4, drizzle-kit 0.31.11
npx drizzle-kit generate --name add_bio     # drizzle/0001_add_bio.sql  ->  ALTER TABLE "users" ADD COLUMN "bio" text;
npx drizzle-kit migrate                     # migrations applied successfully  (hisaab: drizzle.__drizzle_migrations)
# database me haath se column joda -> drizzle-kit generate: "No schema changes, nothing to migrate"  (drift nahi pakda)`, note:`Prisma migrate dev/deploy/reset/status/resolve/db push ke behaviour maine nahi chalaye (sandbox me schema-engine binary download 403 tha): ye sab docs ke yaad ke hisaab se hai, apne computer par verify karo. Prisma validate/generate aur Drizzle generate/migrate asli me chale.`},
  mistakes:[
    `**Production par migrate dev ya migrate reset chalana.** Ye development ke liye hain (shadow database, interactive, reset sab mita deta); production me sirf migrate deploy (verify karo apne version me).`,
    `**Lagi hui migration file ko badal dena.** History aur checksum mismatch ho jaata hai; galti ho to nayi migration banao.`],
  quiz:[
    {q:`migrate dev aur migrate deploy me fark?`, a:`**dev (development):** migration **banata + lagata + client generate** (interactive, shadow DB). **deploy (production/CI):** **sirf pehle se bani migrations lagata**, kuch nayi nahi banata, kuch poochhta nahi (docs ke hisaab se, verify karo).`},
    {q:`Drift kya aur tool use pakadta?`, a:`**Database me haath se badlav, schema/migrations me nahi.** Asli me Drizzle ke generate ne "No schema changes" kaha (wo snapshot se milata, live database se nahi). Isliye production me haath se ALTER mat.`}],
  recap:`Migration = har schema badlav ki SQL file (git me). migrate dev (banao+lagao, dev), migrate deploy (sirf lagao, prod), migrate reset (sab mitao, dev). status/resolve/diff/db push. Lagi file mat badlo, data-loss soch kar, drift. Seed. Maine Prisma migrate nahi chalaya (403): verify karo; Drizzle ka migration asli me chala.`,
  can:[`migrate dev, deploy aur reset ka fark aur kahan kaun sa chalta ye bata sakte ho.`, `Migration ke sunehre niyam (file mat badlo, drift, data-loss) laagu kar sakte ho.`]},

{ i:2, slug:'prisma-client-crud-create-findunique-findmany-update-delete-upsert', icon:'tool', title:'Prisma Client CRUD — create, findUnique, findMany, update, delete, upsert',
  hook:`Ab client ka asli kaam: **Create, Read, Update, Delete.** Har kaam ek method: [[prisma.user.create(...)]], [[findUnique]], [[findMany]], [[update]], [[delete]], [[upsert]]. Mazedar baat: **Prisma ne peeche kaunsi SQL banayi** wo bhi dekh sakte ho, aur **kaunsa error code kab aata (P2002, P2025...)** wo asli me pakda. Sab asli PostgreSQL par.`,
  points:[
    `**Client banana (ek baar, poore app me):** [[const prisma = new PrismaClient({ adapter })]]. **Har request par naya mat banao** (connection pool badhta; pichhla pooling topic). **Ek hi instance export karo.** **Query ki SQL dekhna:** [[new PrismaClient({ adapter, log: [{ emit:'event', level:'query' }] })]] aur [[prisma.$on('query', e => console.log(e.query))]] (**asli me yahi se saari SQL dekhi**).`,
    `**create:** [[prisma.user.create({ data: { email:'asha@x.com', name:'Asha' } })]] **bani hui row (naye id ke saath) lautata.** **Nested create (ek saath parent+bachche):** [[data: { ..., profile: { create:{ bio:'dev' } }, posts: { create:[{title:'P1'},{title:'P2'}] } }, include:{ profile:true, posts:true }]]. **Asli me ek hi call se user + profile + 2 posts + (connectOrCreate) 2 tags bane**, **peeche ~14 SQL statements** (transaction me; **dhyan:** nested kaam ke liye **SQL zyada**). **connectOrCreate:** **hai to jodo, nahi to banao** (tags).`,
    `**findUnique:** **sirf unique field (id ya @unique)** se: [[findUnique({ where:{ email:'asha@x.com' } })]]. **Asli SQL:** [[SELECT ... FROM "User" WHERE ("User"."email" = $1 AND 1=1) LIMIT $2 OFFSET $3]] (**parameterized**, injection nahi). **Na mila to [[null]]** (asli me id 999 par null). **[[findUniqueOrThrow]]** na mile to **error: P2025** ("**No record was found for a query**"). **findFirst:** **koi bhi shart**, pehli row (unique zaroori nahi). **API me:** [[findUnique]] ke baad **null check karke 404** (http-status-codes).`,
    `**findMany:** [[findMany({ where, orderBy, take, skip })]] **list lautata** (khaali ho to khaali array, null nahi). **Detail agle topic.**`,
    `**update / updateMany:** [[update({ where:{ id:1 }, data:{ name:'X' } })]] **updated row lautata.** **Row nahi mili:** **asli me P2025** ("An operation failed because it depends on one or more records that were required but not found"; **meta: operation "an update"**). **updateMany({ where, data })** **{ count } lautata** (**asli me count: 1**), **nahi mila to error nahi, count 0.** **Atomic number badlav:** [[data:{ views:{ increment:1 } }]] -> **asli SQL: [[UPDATE "Post" SET "views" = ("Post"."views" + $1) WHERE ...]]**; **20 parallel increment ke baad views = 21** (1 + 20, **koi update nahi khoya**; pichhle chapter ka **atomic update**).`,
    `**delete / deleteMany:** [[delete({ where:{ email } })]] **hataayi hui row lautata**; **nahi mili to P2025.** **deleteMany({ where })** -> **{ count }** (**asli me count: 0** jab koi match nahi). **FK wali row hataane par** (**bachche maujood**) **P2003** (agla point). **Soft delete:** [[update({ data:{ deletedAt: new Date() } })]] (**extensions topic me**).`,
    `**upsert:** [[upsert({ where:{ email:'new@x.com' }, create:{ email:'new@x.com', name:'New' }, update:{ name:'Changed' } })]]. **Asli me (Prisma 7.10.1) ek hi SQL me ban gayi:** [[INSERT INTO "User" ("email","name") VALUES ($1,$2) ON CONFLICT ("email") DO UPDATE SET "name" = $3 ... RETURNING ...]] (**native upsert, race se surakshit**; **sab halat me nahi hota** (jaise **where me sirf unique field**) **verify karo**). **Do baar chalane par:** **pehli baar naya (id 4), doosri baar name "Changed"**, **row wahi.** **Pichhle chapter ka UPSERT topic yahin se jud gaya.**`,
    `**Error codes (asli me pakde):** **P2002** (**unique violation**; **meta me constraint "User_email_key", driver ka originalCode 23505**), **P2003** (**FK violation**, 23503: authorId=999), **P2025** (**record nahi mila**: findUniqueOrThrow/update/delete). **Sambhalna:** [[catch (e) { if (e.code === 'P2002') ... }]] -> **409 Conflict ("email pehle se hai")**, **P2025 -> 404**, **P2003 -> 400/409.** **Prisma ke [[Prisma.PrismaClientKnownRequestError]]** se **instanceof** check bhi (verify karo). **User ko database ka error text mat dikhao.**`,
    `**Validation pehle (Zod):** **Prisma sirf type/constraint dekhta**, **"email sahi format?"** nahi. **Pehle Zod** (zod-validation topic), phir Prisma. **User input se [[data]] seedha mat do** (**mass assignment**: user ne [[role:'ADMIN']] bhej diya): **sirf chuni fields** ([[data:{ email, name }]]).`,
    `**Seedhi aadat:** (1) **select se sirf zaroori column** (agle topic). (2) **Ek Prisma client.** (3) **P2002/P2025 sambhalo.** (4) **update me atomic ops** ([[increment]]). (5) **Bade nested create ki SQL ginti dekho** (log). (6) **Seed/sync me upsert.**`,
    `**Galtiyan:** (1) **Har request par new PrismaClient.** (2) **findUnique ke baad null check nahi.** (3) **P2002/P2025 ko 500 error banana.** (4) **User ka body seedha data me.** (5) **Padhkar app me +1 karke update** (lost update; transactions topic me asli aankde). (6) **updateMany/deleteMany bina where** (saari rows!). (7) **findFirst ko unique maan lena.** (8) **Nested create ki SQL ka andaza nahi.**`
  ],
  code:{demo:false, src:`// Asli me chala: Prisma 7.10.1 + PostgreSQL 16.15
import { PrismaClient } from './generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

// create (nested) : user + profile + 2 posts + tags ek call me
const u = await prisma.user.create({
  data: { email: 'asha@x.com', name: 'Asha',
    profile: { create: { bio: 'dev' } },
    posts: { create: [{ title: 'P1', published: true, tags: { connectOrCreate: [
      { where: { name: 'sql' }, create: { name: 'sql' } }, { where: { name: 'js' }, create: { name: 'js' } }] } }, { title: 'P2' }] } },
  include: { profile: true, posts: true },
});                                                            // peeche ~14 SQL statements

await prisma.user.findUnique({ where: { email: 'asha@x.com' } });   // SELECT ... WHERE email = $1 LIMIT $2 OFFSET $3
await prisma.user.findUnique({ where: { id: 999 } });               // null
await prisma.user.findUniqueOrThrow({ where: { id: 999 } });        // P2025

try { await prisma.user.create({ data: { email: 'asha@x.com' } }) } catch (e) { e.code }        // 'P2002' (23505, User_email_key)
try { await prisma.post.create({ data: { title: 'x', authorId: 999 } }) } catch (e) { e.code }   // 'P2003' (23503)
try { await prisma.user.update({ where: { id: 999 }, data: { name: 'z' } }) } catch (e) { e.code } // 'P2025'

await prisma.post.update({ where: { id: 1 }, data: { views: { increment: 1 } } });
// UPDATE "Post" SET "views" = ("Post"."views" + $1) WHERE ... RETURNING ...   (20 parallel increment -> views 21)

await prisma.user.upsert({ where: { email: 'new@x.com' }, create: { email: 'new@x.com', name: 'New' }, update: { name: 'Changed' } });
// INSERT INTO "User" (...) VALUES ($1,$2) ON CONFLICT ("email") DO UPDATE SET "name" = $3 ... RETURNING ...
await prisma.post.updateMany({ where: { published: false }, data: { published: true } });   // { count: 1 }
await prisma.user.deleteMany({ where: { id: 12345 } });                                      // { count: 0 }`, note:`Sab output asli Prisma 7.10.1 + PostgreSQL 16.15 par chale (adapter-pg ke saath). Upsert ka native ON CONFLICT har shart me nahi hota; Prisma ke instanceof/error-class ka naam apne version me verify karo.`},
  mistakes:[
    `**P2002/P2025 jaise Prisma errors ko seedha 500 error bana dena.** Unique violation 409, record-nahi-mila 404 hona chahiye; e.code dekhkar sambhalo aur database ka text user ko mat dikhao.`,
    `**User ka poora request body seedha data me dena.** User role:'ADMIN' jaisa field bhej sakta hai (mass assignment); sirf chuni fields lo aur pehle Zod se validate karo.`],
  quiz:[
    {q:`findUnique aur findFirst me fark?`, a:`**findUnique sirf unique field (id/@unique)** se, na mile to null. **findFirst koi bhi shart**, pehli row. Asli me findUnique ki SQL: WHERE email = $1 LIMIT.`},
    {q:`Prisma ke P2002, P2003, P2025 ka matlab?`, a:`**P2002** unique violation (23505), **P2003** foreign key violation (23503), **P2025** record nahi mila (update/delete/findUniqueOrThrow). Asli me teeno pakde.`}],
  recap:`Ek hi PrismaClient. create (nested, connectOrCreate), findUnique (null), findUniqueOrThrow (P2025), findFirst, findMany, update (increment atomic), updateMany/deleteMany ({count}), delete, upsert (native ON CONFLICT). Error codes P2002/P2003/P2025. Zod pehle, mass assignment se bacho. Query log.`,
  can:[`Prisma Client se CRUD aur upsert likh kar peeche ki SQL dekh sakte ho.`, `P2002, P2003, P2025 ko sahi HTTP status me badal sakte ho.`]},
];

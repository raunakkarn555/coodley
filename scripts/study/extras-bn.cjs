// Extra depth for Stage 3.1 · ORMs — Prisma & Drizzle · 8 topics
const S='prisma-schema-prisma-data-model-relations-1-to-1-1-to-many-many-to-many', M='prisma-migrations-migrate-dev-migrate-deploy-migrate-reset', C='prisma-client-crud-create-findunique-findmany-update-delete-upsert', Q='prisma-queries-where-select-include-orderby-take-skip', T='prisma-transactions-transaction-array-interactive-transactions', X='prisma-middleware-and-extensions', D='drizzle-orm-schema-as-typescript-type-safe-sql-builder-migrations', R='raw-sql-with-prisma-queryraw-executeraw-sql-template-literal';
module.exports = {
[S]: {
  deep:[
    ['Relation ka asli matlab', `Relation database me sirf foreign key column hai (authorId). Prisma ka @relation use code me post.author jaisa banata; SQL wahi pichhle chapter wali FK aur JOIN.`],
    ['Many-to-many ka chhupa table', `Implicit many-to-many me Prisma khud _PostToTag jaisa jod-table banata. Us par apna extra column chahiye to explicit model banao.`]],
  compare:{title:'Relation ke roop', head:['Roop','SQL me'], rows:[
    ['1-to-1','FK + unique'],
    ['1-to-many','FK bachche ki table me'],
    ['many-to-many (implicit)','Prisma ka jod-table'],
    ['many-to-many (explicit)','Apna jod-model, extra column']]},
  before:[['relational-model-tables-rows-columns-primary-foreign-keys','Primary aur foreign key.']],
  after:[[M,'Schema badle to database kaise badle.']] },
[M]: {
  deep:[
    ['Dev vs deploy', `migrate dev local par SQL file banata aur lagata; migrate deploy sirf bani hui files production par lagata. Ye maine nahi chalaya (engine download 403), isliye verify karo.`],
    ['Migration SQL padho', `Generated SQL ko lagane se pehle padho: rename kabhi drop plus add ban jaata, data ud sakta hai.`]],
  compare:{title:'Command', head:['Command','Kab'], rows:[
    ['migrate dev','Local, nayi migration banana'],
    ['migrate deploy','Production/CI'],
    ['migrate reset','Local, sab mita kar dobara'],
    ['db push','Prototype, bina file']]},
  before:[[S,'Schema jisse migration bani.']],
  after:[[C,'Ab data padhna-likhna.']] },
[C]: {
  deep:[
    ['findUnique vs findFirst', `findUnique sirf unique field se; findFirst koi bhi shart se pehli row. Row na mile to findUnique null deta, findUniqueOrThrow error.`],
    ['Upsert ka SQL', `upsert ko Prisma kai baar ek INSERT ON CONFLICT me badalta; condition poori na ho to select-phir-write bhi kar sakta, SQL log me dekho.`]],
  compare:{title:'Padhne ke methods', head:['Method','Natija'], rows:[
    ['findUnique','Ek row ya null'],
    ['findUniqueOrThrow','Ek row ya error'],
    ['findFirst','Pehli matching row'],
    ['findMany','Array (khaali bhi ho sakta)']]},
  before:[[M,'Tables ban chuke.']],
  after:[[Q,'Behtar queries.']] },
[Q]: {
  deep:[
    ['N+1 ginti', `2 users par loop me query = 3 SQL; include = 2 SQL. 2000 users par 2001 bana 2.`],
    ['Cursor aur skip:1', `Cursor wali row khud result me aati, isliye agla page nikalne ko skip:1 lagao.`]],
  compare:{title:'Pagination', head:['Tareeka','Kab'], rows:[
    ['take/skip','Chhota data, seedha page jump'],
    ['cursor','Bada data, agla/pichhla page'],
    ['Dono me orderBy','Hamesha, tie-breaker id']]},
  before:[[C,'Buniyadi CRUD.'],['explain-analyze-read-query-plans-seq-index-bitmap-scan','Query plan dekhna.']],
  after:[[T,'Kai write ek saath.']] },
[T]: {
  deep:[
    ['Lost update', `Padh-app me +1-likh se 20 parallel me sirf 4 gine gaye; atomic increment aur FOR UPDATE dono me 20.`],
    ['Timeout', `Interactive transaction lambi hui to Prisma P2028 deta; andar network call mat rakho.`]],
  compare:{title:'Kaun sa', head:['Zarurat','Tareeka'], rows:[
    ['Kuch independent write','$transaction([...])'],
    ['Beech me padhna/soch','Interactive'],
    ['Simple counter','increment (atomic)'],
    ['Padh ke badalna','FOR UPDATE']]},
  before:[['transactions-begin-commit-rollback-savepoint-isolation-levels','SQL ke transactions.'],['locking-row-table-advisory-deadlocks-for-update-skip-locked','Locking.']],
  after:[[X,'Har query ke aas-paas kaam.']] },
[X]: {
  deep:[
    ['$use nahi, $extends', `Prisma 7.10.1 me prisma.$use undefined mila; $extends use hota. Purane tutorial ka code chalega nahi.`],
    ['Soft delete ka jaal', `Extension sirf seedhi post.findMany par laga; user ke include se hataya hua post phir bhi dikha. DB-level (view/RLS) behtar.`]],
  compare:{title:'Extension ke hisse', head:['Hissa','Kaam'], rows:[
    ['query','Har query ke aas-paas'],
    ['result','Computed field'],
    ['model','Custom method'],
    ['client','Client par naya method']]},
  before:[[T,'Transactions.']],
  after:[[D,'Doosra ORM: Drizzle.']] },
[D]: {
  deep:[
    ['Relational query ek SQL me', `db.query ... with ne ek SQL banayi (left join lateral + json_agg), Prisma ke 2 query wale include se alag.`],
    ['Bina where ka update', `Drizzle me update(...).set(...) bina where saari rows badal deta (asli me 2/2). Hamesha where likho.`]],
  compare:{title:'Prisma vs Drizzle', head:['Baat','Prisma / Drizzle'], rows:[
    ['Schema','Alag file / TypeScript'],
    ['Query','Object API / SQL jaisa builder'],
    ['Generate step','Haan / Nahi'],
    ['Safety rails','Zyada / Kam (where khud)']]},
  before:[[M,'Prisma migrations.'],['upsert-insert-on-conflict-do-update-merge','Upsert SQL.']],
  after:[[R,'Jatil SQL raw me.']] },
[R]: {
  deep:[
    ['Value parameter, naam nahi', `\${col} ne column nahi, text value "email" di. Dynamic naam ke liye allow-list.`],
    ['BigInt jaal', `count(*) Prisma raw me 5n aata; JSON.stringify fail. SQL me ::int lagao.`]],
  compare:{title:'Raw ke roop', head:['Roop','Safe?'], rows:[
    ['$queryRaw tagged template','Haan, value parameter'],
    ['$queryRawUnsafe + $1','Haan, agar SQL sthayi'],
    ['String jodna','Nahi, injection'],
    ['Prisma.raw','Sirf bharose ki hardcoded cheez']]},
  before:[['sql-injection-parameterized-queries','Injection se bachav.']],
  after:[['document-model-collections-documents-bson-flexible-schema','Agla: NoSQL.']] },
};

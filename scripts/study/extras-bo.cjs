// Extra depth for Stage 3.2 · MongoDB · 11 topics
const A='document-model-collections-documents-bson-flexible-schema', B='crud-insertone-many-findone-find-updateone-many-set-push-pull-inc-deleteone-many', C='query-operators-eq-ne-gt-lt-gte-lte-in-nin-exists-type-regex', D='update-operators-set-unset-push-pull-addtoset-pop-inc-mul-rename', E='aggregation-pipeline-match-project-group-sort-limit-skip-lookup-unwind-addfields', F='indexes-createindex-compound-text-geospatial-ttl-sparse-partial-explain', G='mongoose-schema-model-crud-populate-virtual-join-hooks-virtuals-methods-statics', H='transactions-in-mongodb-replica-set-required-sessions-withtransaction', I='change-streams-watch-real-time-notifications-on-collection-changes', J='atlas-search-full-text-search-built-on-lucene-inside-mongodb', K='when-to-use-mongodb-vs-postgresql';
module.exports = {
[A]: {
  deep:[
    ['BSON ka size', `Asli bson library par wahi document BSON me 120 byte, JSON text me 85 byte aaya; field naam aur type bhi bharte hain.`],
    ['Float ka jaal', `0.1 + 0.2 = 0.30000000000000004 aaya. Paise ke liye Decimal128 ya integer paisa.`]],
  compare:{title:'SQL vs Mongo shabd', head:['SQL','MongoDB'], rows:[
    ['table','collection'],['row','document'],['column','field'],['JOIN','$lookup ya embed']]},
  before:[['relational-model-tables-rows-columns-primary-foreign-keys','Relational soch.']],
  after:[[B,'Documents par CRUD.']] },
[B]: {
  deep:[
    ['Bina operator update', `Emulator par updateOne(filter, { age:50 }) error aaya: update only works with $ operators. Poora badalna ho to replaceOne.`],
    ['Khaali filter', `updateMany/deleteMany me {} saare documents par lagta; pehle wahi filter find se chalao.`]],
  compare:{title:'Kaam ke methods', head:['Kaam','Method'], rows:[
    ['Ek jodo','insertOne'],['Kai jodo','insertMany'],['Ek padho','findOne'],['Kai padho','find'],['Badlo','updateOne/Many'],['Hatao','deleteOne/Many']]},
  before:[[A,'Document ka roop.']],
  after:[[C,'Filter ke operators.']] },
[C]: {
  deep:[
    ['$ne ka jaal', `$ne:'Pune' me jinme field hi nahi wo bhi aate; sirf wahi chahiye to $exists saath lagao.`],
    ['null vs gayab', `$type:'null' sirf null pakadta, $exists:false sirf gayab. Seedhi { f:null } asli server par dono pakadti (verify karo).`]],
  compare:{title:'Operators', head:['Operator','Kya'], rows:[
    ['$in','Inme se koi'],['$exists','Field hai ya nahi'],['$type','BSON type'],['$regex','Pattern'],['$elemMatch','Array ke ek element par sab shart']]},
  before:[[B,'find ke filter.']],
  after:[[D,'Update ke operators.']] },
[D]: {
  deep:[
    ['$push vs $addToSet', `$push dohra bhi jodta; $addToSet tabhi jab na ho (asli me c dobara nahi juda).`],
    ['Atomic', `Ek document par update atomic; updateMany nahi. Sabka sab chahiye to transaction.`]],
  compare:{title:'Array operators', head:['Operator','Kaam'], rows:[
    ['$push','Ant me jodo'],['$addToSet','Na ho to jodo'],['$pull','Value/shart se hatao'],['$pop','Ant/shuru se ek hatao']]},
  before:[[C,'Filter ke operators.']],
  after:[[E,'Hisaab ke liye pipeline.']] },
[E]: {
  deep:[
    ['Order ka asar', `$match shuru me lagao: kam documents aage jaate aur index mil sakta.`],
    ['$lookup', `Left join jaisa; match na ho to khaali array. foreignField par index rakho.`]],
  compare:{title:'SQL se tulna', head:['SQL','Pipeline'], rows:[
    ['WHERE','$match'],['GROUP BY','$group'],['JOIN','$lookup'],['SELECT','$project/$addFields'],['ORDER BY / LIMIT','$sort/$limit']]},
  before:[['group-by-and-having','SQL ka group by.']],
  after:[[F,'Query tez karne ke indexes.']] },
[F]: {
  deep:[
    ['ESR', `Compound index me Equality, Sort, Range ka kram. Apni query par explain se verify karo.`],
    ['TTL', `Field BSON Date ho, warna document kabhi expire nahi hota; hatana turant nahi, background me.`]],
  compare:{title:'Index ke prakaar', head:['Prakaar','Kab'], rows:[
    ['Single/compound','Aam filter/sort'],['Text','Basic shabd search'],['2dsphere','Paas wali jagah'],['TTL','Khud expire'],['Partial','Shart wale documents']]},
  before:[['indexes-btree-gin-gist-hash-brin','PostgreSQL ke indexes.'],[E,'Pipeline ke $match/$sort.']],
  after:[[G,'Node me Mongoose.']] },
[G]: {
  deep:[
    ['Validation kahan', `Mongoose ki validation app me hai, database me nahi; pakke niyam ke liye $jsonSchema.`],
    ['Arrow function', `Methods, statics, hooks me normal function likho; arrow me this nahi milta.`]],
  compare:{title:'Mongoose ke hisse', head:['Hissa','Kaam'], rows:[
    ['Schema','Fields, types, validation'],['Model','Collection se baat'],['virtual','Computed, DB me nahi'],['methods','Ek document par'],['statics','Poore Model par']]},
  before:[[F,'Indexes.'],['prisma-schema-prisma-data-model-relations-1-to-1-1-to-many-many-to-many','Prisma ka schema.']],
  after:[[H,'Kai documents ek saath.']] },
[H]: {
  deep:[
    ['Replica set', `Multi-document transaction ke liye replica set (ya sharded cluster) chahiye; local dev me ek-node replica set.`],
    ['Retry', `withTransaction takraav par callback dobara chalata; andar email/payment mat rakho.`]],
  compare:{title:'Kaun sa tareeka', head:['Zarurat','Tareeka'], rows:[
    ['Ek document','Atomic update'],['Alag documents sach me','withTransaction'],['Takraav pakadna','version field']]},
  before:[['transactions-begin-commit-rollback-savepoint-isolation-levels','SQL transactions.']],
  after:[[I,'Badlav ki live stream.']] },
[I]: {
  deep:[
    ['Resume token', `Har event ka _id resume token; restart par resumeAfter se wahin se. Token store karo.`],
    ['Idempotent', `Resume ke baad ek event dohra aa sakta; handler dohra chalne par bhi safe ho.`]],
  compare:{title:'Badlav sunne ke tareeke', head:['Tareeka','Baat'], rows:[
    ['Polling','Bar-bar puchho, dheema'],['Change stream','Database khud batata (replica set)'],['PostgreSQL LISTEN/NOTIFY','Halka, payload chhota']]},
  before:[[H,'Replica set ki shart.']],
  after:[[J,'Search.']] },
[J]: {
  deep:[
    ['Alag index', `Atlas Search ka Lucene index Atlas me alag banta; normal createIndex se nahi.`],
    ['Fuzzy', `maxEdits 1 = ek akshar ki galti; zyada rakhne se bekaar natije.`]],
  compare:{title:'Search ke vikalp', head:['Vikalp','Kab'], rows:[
    ['Mongo text index','Basic'],['Atlas Search','Mongo par, relevance/typo/facets'],['PostgreSQL FTS','Data PG me'],['Elasticsearch','Bahut bada, poora control']]},
  before:[[F,'Text index.'],['full-text-search-tsvector-tsquery-to-tsvector-gin-index','PostgreSQL FTS.']],
  after:[[K,'Mongo ya PostgreSQL.']] },
[K]: {
  deep:[
    ['JSONB', `PostgreSQL me bhi document jaisa data: 300k documents par containment bina index ~38.8 ms, GIN ke baad ~2.3 ms (pichhle chapter me napa).`],
    ['Mithak', `Mongo tez hai ya SQL scale nahi karta jaise kathan kaam par nirbhar hain; design aur index ke bina dono dheema.`]],
  compare:{title:'Kab kaun', head:['Zarurat','Jhukao'], rows:[
    ['Rishte, paisa, jatil report','PostgreSQL'],['Flexible document, catalog, logs','MongoDB'],['Shak','PostgreSQL se shuru (JSONB)']]},
  before:[['postgresql-specific-types-uuid-array-jsonb-enum-range-tsvector','JSONB.'],[A,'Document model.']],
  after:[['redis-data-structures-string-list-set-sorted-set-hash-stream-hyperloglog-bitmap','Agla: Redis.']] },
};

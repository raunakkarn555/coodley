// Stage 3.2 · Chapter c3-2-1 MongoDB · topics 9-10
module.exports = [
{ i:9, slug:'atlas-search-full-text-search-built-on-lucene-inside-mongodb', icon:'search', title:'Atlas Search — full-text search built on Lucene inside MongoDB',
  hook:`Amazon par "red shoes" likhne par **typo (shoos), aage-peeche ke shabd, relevance ranking** sab chahiye. Mongo ka text index (pichhla topic) **basic**; **Atlas Search** me **Lucene** (wahi engine jo Elasticsearch ke peeche) **MongoDB Atlas ke andar**. **Asli server/Atlas yahan nahi chala**, isliye **sab docs ke hisaab se, verify karo.** Pichhle chapter me PostgreSQL FTS asli me napa tha (**~22 ms se ~0.5 ms, GIN index**): vichar wahi, ab Mongo ka tareeka.`,
  points:[
    `**Kya hai:** **MongoDB Atlas (cloud service) ka built-in search**: **Lucene index** tumhare collection ke upar, **alag Elasticsearch server ke bina.** **Aggregation pipeline ka stage [[$search]]** se. **Data sync apne aap** (change stream jaisa vichar, tumhe nahi sambhalna). **Sirf Atlas par** (self-hosted community par alag/naya vikalp aaya ho sakta: **verify karo**).`,
    `**Search index banana:** **Atlas UI/CLI/API se** JSON definition: [[{ mappings:{ dynamic:false, fields:{ title:{ type:'string', analyzer:'lucene.standard' }, tags:{ type:'string' } } } }]]. **dynamic:true = sab fields** (aasan, bhaari), **false = sirf bataye hue** (kam jagah). **Index "regular index" se alag** (topic 6 wale createIndex nahi).`,
    `**$search query:** [[db.products.aggregate([ { $search:{ index:'default', text:{ query:'red shoes', path:'title' } } }, { $limit:10 }, { $project:{ title:1, score:{ $meta:'searchScore' } } } ])]]. **Natija relevance ke hisaab se sorted** (**[[searchScore]]**). **$search pipeline me sabse pehle.**`,
    `**Typo aur fuzzy:** [[text:{ query:'shoos', path:'title', fuzzy:{ maxEdits:1 } }]] -> **ek akshar ki galti maaf** ("shoes" mil jaata). **[[maxEdits]] 1 ya 2 (zyada = bekaar natije)**. **Hinglish/Hindi me typo (kitab/kitaab) ka fuzzy** aise kaam aa sakta, par **language analyzer jaanch lo** (verify karo).`,
    `**Autocomplete:** [[autocomplete:{ query:'ni', path:'title' }]] (**search-as-you-type**: "ni" likhte hi "nike") ke liye index me [[type:'autocomplete']] field. **Kaam: search box ke suggestions.**`,
    `**Operators:** [[text]], [[phrase]] (**poora vaakya, kram se**), [[wildcard]], [[regex]], [[range]] (number/date), [[near]] (paas/naya pehle), [[geoWithin]], [[exists]], [[equals]]. **Kai ko jodna:** [[compound:{ must:[...], should:[...], mustNot:[...], filter:[...] }]]. **filter relevance badla nahi karta (sirf chhanta)**, **should relevance badhata.** (docs; verify karo.)`,
    `**Highlight aur facets:** [[highlight:{ path:'body' }]] **match hue shabd chamkane ko** (search results page par). **Facets ([[$searchMeta]]):** "Brand (Nike 40, Adidas 25)", "Price range" ke **counts ek saath** (e-commerce ke filters). **Ye Mongo ke text index me nahi.**`,
    `**Analyzers (text ko tukdo me todna):** **standard, language wale (english, hindi?), keyword, whitespace, ngram (beech ka tukda)**, **custom** (synonyms: "mobile" = "phone"). **Hindi ka analyzer verify karo** (pichhle chapter me PostgreSQL ka english config Hindi shabd ko token banata par stem nahi karta: **wahi chunauti**).`,
    `**Vector search (AI wala, docs; verify karo):** **[[$vectorSearch]]** embeddings ke upar "matlab se milta" (semantic) search; **RAG** ke liye (AI unit me aayega). **Atlas Search se alag feature par usi platform me.**`,
    `**Kab chuno (tulna):** **Mongo text index:** **chhota/basic, ek shabd.** **Atlas Search:** **Mongo par hi ho, relevance/typo/autocomplete/facets chahiye, alag server nahi sambhalna.** **PostgreSQL FTS + pg_trgm:** **data PostgreSQL me ho, chhoti-darmiyani zarurat** (pichhla chapter). **Elasticsearch/OpenSearch:** **bahut bada, har tarah ki control/ecosystem**, par **alag server + sync khud.** **Aisa mat kaho "Atlas Search sabse behtar": zarurat aur platform dekho.**`,
    `**Seemayein / kharcha:** **Atlas (paid cluster) par**, **free M0 par seemit** (verify karo), **search ke liye alag node/jagah ka kharcha**, **index banne me waqt (bade data par)**, **likhne ke baad search me thodi der se dikhna (eventual)**, **$search ke baad $lookup/$match bhaari.** **Vendor lock-in:** **Atlas se bahar jaana kathin.** **Sab kharcha/limits official pricing se verify karo.**`,
    `**Galtiyan:** (1) **Regular createIndex(text) aur Atlas Search ko ek maan lena.** (2) **dynamic:true se bahut bada index.** (3) **maxEdits bada rakhna.** (4) **$search ko pipeline me pehle na rakhna.** (5) **Search ke turant dikhne ki umeed (index me der).** (6) **Hindi/Hinglish ke liye analyzer na jaanchna.** (7) **Sab kuch Atlas par bina kharche ka hisaab.** (8) **Sirf search ke liye poora Mongo apnana.**`
  ],
  code:{demo:false, src:`// SAB docs ke hisaab se; Atlas/Mongo server sandbox me nahi chala (download 403): verify karo
// 1) Atlas me search index (JSON definition)
{ "mappings": { "dynamic": false, "fields": {
    "title": { "type": "string", "analyzer": "lucene.standard" },
    "brand": { "type": "stringFacet" } } } }

// 2) Query: typo maaf (fuzzy), relevance score
db.products.aggregate([
  { $search: { index: 'default',
      text: { query: 'shoos', path: 'title', fuzzy: { maxEdits: 1 } } } },
  { $limit: 10 },
  { $project: { title: 1, score: { $meta: 'searchScore' } } } ])

// 3) Kai shart: must + filter
{ $search: { compound: {
    must:   [ { text: { query: 'red shoes', path: 'title' } } ],
    filter: [ { range: { path: 'price', lte: 3000 } } ] } } }

// PostgreSQL ka asli napa (pichhle chapter): 200k rows FTS, GIN ke baad ~22 ms se ~0.5 ms`, note:'Atlas Search ka koi output maine nahi chalaya (Atlas/Mongo server nahi). Sab syntax aur seemayein docs ke hisaab se: verify karo. Sirf aakhri line ka PostgreSQL timing pichhle chapter me asli napa hua hai.'},
  mistakes:[
    `**Mongo ke normal text index aur Atlas Search ko ek hi cheez maan lena.** Dono alag hain: Atlas Search ka Lucene index alag se Atlas me banta hai aur $search stage se chalta hai.`,
    `**Search index me dynamic:true laga kar sab fields index karna.** Index bada aur dheema banta hai; sirf wahi fields rakho jo search me lagti hain.`],
  quiz:[
    {q:`Atlas Search kis par bana hai aur kahan chalta?`, a:`**Lucene** par, **MongoDB Atlas (cloud) ke andar**, $search aggregation stage se. Alag Elasticsearch server nahi (verify karo community option).`},
    {q:`fuzzy aur maxEdits kya?`, a:`**Typo maaf**: maxEdits 1 = ek akshar ki galti ("shoos" se "shoes"). Zyada maxEdits se bekaar natije aate.`}],
  recap:`Atlas Search = Lucene, Atlas ke andar, $search. Alag search index (dynamic). text, fuzzy/maxEdits, autocomplete, compound (must/should/filter). Highlight, facets. Analyzers (Hindi verify). Vector search. Kab chuno (text index/Atlas/PG FTS/Elasticsearch). Kharcha aur lock-in.`,
  can:[`Atlas Search kab chuna jaye aur text index/PostgreSQL FTS se farq ye bata sakte ho.`, `Ek simple $search (fuzzy) ka structure padh sakte ho.`]},

{ i:10, slug:'when-to-use-mongodb-vs-postgresql', icon:'swap', title:'When to use MongoDB vs PostgreSQL',
  hook:`Sabse zaroori sawal: **"mera project kis database par?"** Jawab **"hamesha ye"** nahi. Pichhle poore chapters me **PostgreSQL asli me napa** (JSONB me GIN index se **38.8 ms se 2.3 ms**, transactions, locks, joins); is chapter me **MongoDB ka vichar** (asli server nahi chala, isliye uski baatein docs ke hisaab se). Ab **seedhe fark aur faisle ka tareeka.**`,
  points:[
    `**Buniyadi soch:** **PostgreSQL:** **rishton wala (relational), schema pehle, JOIN, ACID har jagah, SQL.** **MongoDB:** **document wala, schema-flexible, data saath embed, ek document atomic, scale-out ke liye bana.** **Dono aaj bahut kuch karte (PostgreSQL ka JSONB document bhi rakhta; Mongo me bhi transactions/joins)**, isliye **fark "kya-kya sambhal sakte" ka nahi, "kya aasan/natural aur sasta".**`,
    `**Table ke roop me tulna:** **Data ka shape:** PG tables+FK / Mongo nested documents. **Schema:** PG strict (migration) / Mongo flexible (app ya $jsonSchema). **Join:** PG ka aasan aur tez / Mongo $lookup (kam, embed pasand). **Transaction:** PG har jagah, tooling poori / Mongo multi-document replica set par, ek document atomic. **Query:** SQL (window, CTE, jatil report aasan) / aggregation pipeline (lamba). **Scale-out:** PG me mushkil (replica/partition/Citus) / Mongo me sharding built-in. **Search:** PG FTS+trgm / Atlas Search. **(Sab docs/tulna; verify karo apne version par.)**`,
    `**MongoDB kab natural:** (1) **Data document jaisa, saath padha jaata** (product catalog jisme har category ke alag attributes; CMS/blog content). (2) **Schema tezi se badalta ya alag-alag shape** (shuruaati startup, IoT/event logs). (3) **Bahut bada likhai load, aasan horizontal scale** (logging/analytics events). (4) **Ek hi document me poori cheez padhni** ("user profile page"). (5) **Developer JSON/JavaScript me sochte.** **Case:** **product catalog, content, user profiles, event/log data, mobile app ka flexible data.**`,
    `**PostgreSQL kab natural:** (1) **Rishte saaf aur zaroori** (users-orders-payments-inventory). (2) **Paisa, accounting, inventory (sahi sankhya zaroori):** **constraints, FK, transactions** (pichhla chapter). (3) **Jatil query/report** (joins, window, CTE). (4) **Data integrity database me hi chahiye** (CHECK, UNIQUE, FK). (5) **Ek hi database me sab** (JSONB + FTS + geo (PostGIS)). **Case:** **e-commerce orders/payments, banking/fintech, ERP, SaaS ka core data.** **Shak ho to PostgreSQL se shuru karna aksar surakshit (JSONB flexibility bhi deta).**`,
    `**PostgreSQL ka JSONB (asli me napa, pichhle chapter):** **document jaisa data PG me bhi.** **Asli me 300k documents par** [[data @> '{"uid":42}']] **bina index ~38.8 ms, GIN ke baad ~2.3 ms**; **[[data->>'uid'='42']] par GIN nahi chalta (expression index ~0.7 ms)**. **Yani "flexible schema ke liye Mongo hi chahiye" zaroori nahi**; **par JSONB me bhi design aur index sochna padta.** **Seema:** bahut bade JSONB me poora document update dheema (verify karo).`,
    `**Mongo ke "mushkil" hisse (design ke jaal):** (1) **Data dohra (denormalize): ek jagah badla to doosri jagah purana** (consistency khud). (2) **Unbounded array / 16 MB seema.** (3) **Join-heavy kaam bhaari.** (4) **Typo wale field (schema nahi rokta)** -> Mongoose/jsonSchema. (5) **Multi-document transaction ka kharcha/seema.** **Ye sab "NoSQL = aasaan" ke bhram ko todte.**`,
    `**PostgreSQL ke "mushkil" hisse:** (1) **Migration (schema badalna) planning.** (2) **Bahut bade scale par sharding khud (ya Citus/managed).** (3) **Beech me flexible, bahut alag-alag shape ka data (JSONB se theek, par strictness chhoot).** (4) **Connection limits (pichhla pooling topic).** **Par aajkal managed PostgreSQL (Neon, Supabase, RDS) ne bahut aasan kiya.**`,
    `**Faisla kaise lo (sawal):** (1) **Mera data rishton wala hai ya document?** (2) **Integrity/paisa ka mamla hai?** (3) **Kaunsi queries sabse zyada (joins/reports ya ek-document padhna)?** (4) **Schema kitna badlega?** (5) **Kitna scale (1 server bahut hai ya sharding)?** (6) **Team ko kya aata?** (7) **Hosting/kharcha (Atlas vs managed PG)?** **Teen-chaar "haan" kisi ek taraf hon to wahi.** **Prototype me dono ki chhoti jaanch (spike).**`,
    `**Ek hi app me dono (polyglot):** **core (users, orders, payments) PostgreSQL**, **catalog/logs/activity feed MongoDB**, **cache/session Redis (agla chapter)**, **search Elasticsearch/Atlas.** **Keemat: kai system sambhalna, data sync, ek jagah ki galti.** **Chhoti team ke liye aksar ek hi + Redis kaafi** (Occam).`,
    `**Mithak jo todne hain:** (1) **"MongoDB tez hai"**: **kaam par nirbhar; sahi index/design ke bina dono dheema.** (2) **"NoSQL = bina schema ke aasaan"**: **schema app me aa jaata.** (3) **"SQL scale nahi karta"**: **bahut bade kaam bhi PostgreSQL/MySQL par chalte; sharding alag cheez.** (4) **"Mongo me transaction nahi"**: **hai (4.0+), shartein alag.** (5) **"Mongo = MEAN stack isliye"**: **tech ka fashion se mat chuno.**`,
    `**Galtiyan:** (1) **Trend dekh kar chunna.** (2) **Rishton wale data ko Mongo me zabardasti (aur $lookup ke jaal).** (3) **Paisa/inventory Mongo me bina transaction soch.** (4) **Flexible schema ko "koi design nahi" samajhna.** (5) **Shuruat se kai databases.** (6) **Benchmark blog padh kar faisla.** (7) **Migration ki laagat na sochna.** (8) **Team ke anubhav ko andekha karna.**`
  ],
  code:{demo:false, src:`-- Ek hi cheez (order + items) do tareeke se
-- PostgreSQL (rishton wala): orders + order_items, FK, JOIN
SELECT o.id, i.sku, i.qty
FROM orders o JOIN order_items i ON i.order_id = o.id
WHERE o.id = 1;

// MongoDB (document, embed): ek hi document me items
db.orders.findOne({ _id: 1 })
// { _id:1, user:'Asha', items:[ { sku:'S1', qty:2 }, { sku:'S2', qty:1 } ] }

-- PostgreSQL me bhi document jaisa (JSONB) -- asli napa hua (pichhla chapter, 300k documents):
--   data @> '{"uid":42}'   bina index ~38.8 ms  ->  GIN ke baad ~2.3 ms
--   data->>'uid' = '42'    GIN kaam nahi karta; expression index ~0.7 ms

// Faisla: rishte + paisa + jatil report  -> PostgreSQL
//         document jaisa, flexible, bada write -> MongoDB
//         dono ki zarurat -> core PostgreSQL + catalog/logs MongoDB (par kharcha: do systems)`, note:'PostgreSQL ke JSONB timing pichhle chapter me asli napey. MongoDB ki saari baatein (transactions, sharding, $lookup, Atlas) docs/aam jaankari ke hisaab se, maine asli server nahi chalaya: verify karo.'},
  mistakes:[
    `**Database trend ya "kaun tez hai" wale blog dekh kar chunna.** Kaam (queries, rishte, integrity, scale) aur team ka anubhav dekho; dono sahi index/design ke bina dheema ho jaate hain.`,
    `**Rishton wale data (orders, payments) ko Mongo me zabardasti, bina transaction/integrity ke soche, rakhna.** Rishte aur paisa ke liye PostgreSQL ke constraints/transactions aksar zyada natural.`],
  quiz:[
    {q:`Product catalog (alag category ke alag attributes) kis par natural?`, a:`**MongoDB** (flexible, document me saath), ya PostgreSQL ka JSONB bhi. Par orders/payments ka core aksar PostgreSQL (integrity + transactions).`},
    {q:`Faisla kaise lo?`, a:`Sawal: data rishton wala ya document? integrity/paisa? zyada queries kaunsi? schema kitna badlega? scale? team ko kya aata? Shak ho to PostgreSQL se shuru (JSONB flexibility bhi deta).`}],
  recap:`PG = relational, ACID, SQL, joins; Mongo = document, flexible, scale-out. Kab Mongo (catalog, content, logs, flexible), kab PG (orders, paisa, reports, integrity). JSONB (38.8 ms se 2.3 ms). Dono ke jaal. Faisle ke sawal. Polyglot, uski keemat. Mithak.`,
  can:[`Ek project ke liye MongoDB ya PostgreSQL ka tark ke saath chunav kar sakte ho.`, `Aam mithak (Mongo tez, SQL scale nahi karta) ko pehchaan kar sudhaar sakte ho.`]},
];

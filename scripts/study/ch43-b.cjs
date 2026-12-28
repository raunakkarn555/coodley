// Stage 3.2 · Chapter c3-2-1 MongoDB · topics 3-5
const NOTE = 'Ye output mongomock (Python emulator) par chale; asli MongoDB server sandbox me download nahi hua (403), isliye server-specific baat par verify karo.';
module.exports = [
{ i:3, slug:'update-operators-set-unset-push-pull-addtoset-pop-inc-mul-rename', icon:'sliders', title:'Update operators — $set, $unset, $push, $pull, $addToSet, $pop, $inc, $mul, $rename',
  hook:`Update me **poora document nahi, sirf zaroori badlav**: "age 26 karo", "ek tag jodo", "ek tag hatao", "ginti +1". Har kaam ka ek **$ operator**; **kai operators ek hi update me** chal sakte. Asli me (emulator par) **$set, $inc, $push, $addToSet, $pull, $pop, $rename, $unset** chalaye, aur dekha ki **$mul emulator me hi nahi tha** (isliye wo docs se, verify karo).`,
  points:[
    `**$set / $unset:** [[$set:{ age:26, 'addr.city':'Mumbai' }]] (**field badlo ya naya jodo**, **nested ko dot se**). [[$unset:{ city:'' }]] **field hata do** (value kuch bhi, mayne nahi). **Asli me** Asha ka city $unset hone ke baad document se field **gayab** (null nahi).`,
    `**$inc / $mul:** [[$inc:{ logins:1 }]] **jodo/ghatao** (**field na ho to bana ke 1**: asli me logins 1 bana), [[$inc:{ stock:-2 }]] ghatane ko. [[$mul:{ price:1.1 }]] **guna** (**field na ho to 0 se bana**, docs; **emulator me $mul nahi, isliye maine nahi chalaya: verify karo**). **$inc atomic**: do log ek saath badhaye to dono gine jaate (pichhle chapter ka lost update yahan nahi hota).`,
    `**$push:** [[$push:{ tags:'c' }]] **array ke ant me jodo** (**asli me tags [a,b,c]**). **Field na ho to array banata.** **Dohra bhi jud sakta** (isliye $addToSet). **Modifiers:** [[$push:{ scores:{ $each:[5,6], $slice:-10, $sort:-1 } }]] (**kai ek saath, sirf aakhri 10 rakho, sort**): **"aakhri N" list ka pakka tareeka** (verify karo).`,
    `**$addToSet:** [[$addToSet:{ tags:'c' }]] **tabhi jodta jab pehle se na ho** (**asli me 'c' pehle se tha, dobara nahi juda**). **Set jaisa (dohrav nahi).** **Kai ek saath:** [[$addToSet:{ tags:{ $each:['x','y'] } }]]. **Objects ke array me poora object barabar hona chahiye** (field-order tak) tabhi dohrav maana.`,
    `**$pull / $pop:** [[$pull:{ tags:'a' }]] **value se hatao** (**asli me 'a' gaya**); **shart se:** [[$pull:{ items:{ qty:{ $lt:1 } } }]]. [[$pop:{ tags:1 }]] **ant se ek hatao** (**-1 shuru se**): **asli me 'c' gaya, tags ['b']** bacha. **$pull "kya" hatana, $pop "kahan se".**`,
    `**$rename:** [[$rename:{ logins:'visits' }]] (**asli me logins -> visits, value same**). **Bade collection me har document me chalana padta**, isliye migration ki tarah soch.`,
    `**Kai operators ek saath (asli me):** [[updateOne(f, { $rename:{...}, $unset:{...} })]] -> **ek hi atomic update** (ek document par). **Ek hi field par do operator nahi** ([[$set]] aur [[$inc]] same field par error/conflict, verify karo).`,
    `**Positional / array ke andar badlav (docs, maine nahi chalaya):** [[$set:{ 'items.$.qty':5 }]] (**pehla matching element**), [[$set:{ 'items.$[e].qty':5 }]] + [[arrayFilters:[{ 'e.sku':'S1' }]]] (**shart wale sab elements**), [[$[]]] (**sab elements**). **Verify karo exact syntax.**`,
    `**Aggregation pipeline update:** [[updateOne(f, [ { $set:{ total:{ $add:['$a','$b'] } } } ])]] (**doosre field se hisaab karke**; **array me pipeline**; Mongo 4.2+; verify karo). **Operator-update se bahar ki zarurat tab.**`,
    `**Atomicity:** **ek document par poora update atomic** (beech ka halat kisi ko nahi dikhta). **Kai documents par updateMany atomic nahi** (beech me fail ho to kuch badle kuch nahi); **sabka sab chahiye to transaction** (topic 9). **Isi liye design: jo saath badalta use ek document me.**`,
    `**Galtiyan:** (1) **Operator ke bina {age:50} (poora badalna sochna).** (2) **$push se dohrav aur $addToSet ki jagah.** (3) **$pop ko "value hatao" samajhna.** (4) **Ek field par do operator.** (5) **Positional $ me galat element.** (6) **updateMany ko atomic maan lena.** (7) **$inc ki jagah padh-badal-likh (race).** (8) **$unset ko null set karna samajhna.**`
  ],
  code:{demo:false, src:`// natije mongomock emulator par (Asha: age 25, city Pune, tags ['a','b'])
db.users.updateOne({ name:'Asha' }, { $set:{ age:26 }, $inc:{ logins:1 }, $push:{ tags:'c' } })
// -> { age:26, logins:1, tags:['a','b','c'] }
db.users.updateOne({ name:'Asha' }, { $addToSet:{ tags:'c' } })   // 'c' pehle se hai: nahi juda
db.users.updateOne({ name:'Asha' }, { $pull:{ tags:'a' } })       // ['b','c']
db.users.updateOne({ name:'Asha' }, { $pop:{ tags:1 } })          // ant se: ['b']
db.users.updateOne({ name:'Asha' }, { $rename:{ logins:'visits' }, $unset:{ city:'' } })
// -> { name:'Asha', age:26, tags:['b'], visits:1 }   (city gayab)

// neeche ke sirf docs ke hisaab se (emulator me $mul nahi / maine nahi chalaya): verify karo
db.products.updateOne({ sku:'S1' }, { $mul:{ price:1.1 } })
db.scores.updateOne({ u:1 }, { $push:{ s:{ $each:[5,6], $slice:-10 } } })
db.orders.updateOne({ _id:1 }, { $set:{ 'items.$[e].qty':5 } }, { arrayFilters:[ { 'e.sku':'S1' } ] })`, note:NOTE},
  mistakes:[
    `**Array me dohrav rokne ke liye $push use karna.** $push dohra bhi jod deta hai; unique chahiye to $addToSet (asli me 'c' dobara nahi juda).`,
    `**$pop ko "ek value hatao" samajhna.** $pop sirf ant (1) ya shuru (-1) ka element hatata hai; kisi khaas value ke liye $pull.`],
  quiz:[
    {q:`$push aur $addToSet me fark?`, a:`**$push** hamesha jodta (dohrav ho sakta); **$addToSet** tabhi jodta jab pehle se na ho (set jaisa). Asli me 'c' pehle se tha to $addToSet ne nahi joda.`},
    {q:`$pull aur $pop?`, a:`**$pull:** value/shart se hatao. **$pop:** ant (1) ya shuru (-1) se ek hatao.`}],
  recap:`$set/$unset. $inc/$mul (atomic). $push (+ $each/$slice), $addToSet, $pull, $pop. $rename. Kai operators ek saath. Positional $ aur arrayFilters. Pipeline update. Ek document atomic, updateMany nahi.`,
  can:[`Sahi operator se field aur array me badlav kar sakte ho.`, `$push/$addToSet aur $pull/$pop ka farq bata sakte ho.`]},

{ i:4, slug:'aggregation-pipeline-match-project-group-sort-limit-skip-lookup-unwind-addfields', icon:'layers', title:'Aggregation pipeline — $match, $project, $group, $sort, $limit, $skip, $lookup, $unwind, $addFields',
  hook:`find sirf "kaunse documents"; **hisaab-kitaab** (customer wise total, top 5) ke liye **aggregation pipeline**: **stages ki line**, har stage ka output agle ka input, jaise **factory ki assembly line**. SQL ka **GROUP BY + JOIN + window** jaisa kaam. Asli me (emulator par) **group (total/avg), lookup (join), unwind, addFields** chalaye.`,
  points:[
    `**Pipeline ka vichar:** [[db.orders.aggregate([ stage1, stage2, ... ])]]. **Documents stage dar stage chhalte/badalte.** **Pehle chhota karo (match), phir bhaari kaam (group)**: **early $match + $project se tez.** **Pehle $match/$sort ko index mil sakta** (topic 6).`,
    `**$match:** **filter** (find jaisa, wahi operators). [[{ $match:{ st:'paid' } }]]. **Hamesha shuru me.**`,
    `**$group:** **SQL GROUP BY.** [[{ $group:{ _id:'$u', total:{ $sum:'$amt' }, n:{ $sum:1 }, avg:{ $avg:'$amt' } } }]]. **_id = kis cheez se group** (field ke aage [[$]]). **Accumulators:** [[$sum, $avg, $min, $max, $first, $last, $push, $addToSet, $count]]. **Asli me paid orders par:** Asha **total 150, n 2, avg 75**, Ravi total 30. [[_id:null]] = **sabka ek group** (kul yog).`,
    `**$sort / $limit / $skip:** [[{ $sort:{ total:-1 } }, { $limit:2 }]] (**top-2 customer**). **Asli me** Asha (150), Ravi (30). **Group ke natije me _id hi group-key**, isliye natije ka order group ke baad **sort se hi tay** (group ka apna order pakka nahi). **$sort + $limit saath ho to optimizer top-N sambhalta** (verify karo).`,
    `**$project:** **kaunsi fields** (aur nayi). [[{ $project:{ _id:0, name:1, 'orders.amt':1 } }]]. **Naya field:** [[{ $project:{ gst:{ $multiply:['$amt', 0.18] } } }]]. **1/0 mix wahi niyam.**`,
    `**$addFields / $set:** **maujooda fields rakh kar naya jodo.** **Asli me** [[{ $addFields:{ gst:{ $multiply:['$amt', 0.18] } } }]] se **100 ka gst 18.0, 50 ka 9.0.** ($project me baaki fields ko khud 1 karna padta; $addFields me sab bacha rehta.) **Float ke paise ka jaal yahan bhi** (Decimal128).`,
    `**$lookup (JOIN):** [[{ $lookup:{ from:'orders', localField:'name', foreignField:'u', as:'orders' } }]] -> **asli me Ravi ke document me orders ki array [{amt:70},{amt:30}].** **LEFT OUTER JOIN jaisa:** **match na ho to khaali array.** **Mongo me join kam kiya jaata** (data embed); **zarurat par $lookup, par sharded/bade data par bhaari** (verify karo). **foreignField par index** zaroori.`,
    `**$unwind:** **array ko kholkar har element ka alag document.** **Asli me** Asha ($unwind tags) -> har tag par ek document. **Khaali/gayab array wale documents gayab** ([[preserveNullAndEmptyArrays:true]] se bacha lo, verify karo). **Kaam:** array ke elements par $group (tag wise ginti).`,
    `**Aur kaam ke stages (docs, maine nahi chalaya):** [[$count]], [[$facet]] (**ek hi data par kai pipeline ek saath**: filter ke counts), [[$bucket]], [[$out]] / [[$merge]] (**natija collection me likho**), [[$unionWith]], [[$replaceRoot]], [[$sortByCount]], [[$setWindowFields]] (**window function**, pichhla chapter jaisa). **Verify karo version/syntax.**`,
    `**Seema:** **memory (har stage ~100 MB, [[allowDiskUse:true]] se disk)**, **$group bade data par bhaari**, **$lookup bhaari.** **Kai baar ye SQL se zyada lamba lagta**; **jatil report SQL me aasan**, isliye aakhri topic. **Pipeline ko chhoti stages me todo aur har ek ka natija dekho.**`,
    `**Galtiyan:** (1) **$match ko last me rakhna (poora scan, sab group).** (2) **$group ke _id me [[$]] bhoolna ('u' ki jagah '$u').** (3) **$lookup ka foreignField bina index.** (4) **$unwind se documents gayab hona (khaali array).** (5) **Bahut bade $group par disk/memory na sochna.** (6) **Pipeline ki order ka asar na dekhna.** (7) **Paise float me sum.** (8) **Join-heavy kaam ko Mongo me zabardasti.**`
  ],
  code:{demo:false, src:`// natije mongomock emulator par
// orders: Asha 100 paid, Asha 50 paid, Ravi 70 new, Ravi 30 paid, Meera 10 paid
db.orders.aggregate([
  { $match:{ st:'paid' } },
  { $group:{ _id:'$u', total:{ $sum:'$amt' }, n:{ $sum:1 }, avg:{ $avg:'$amt' } } },
  { $sort:{ total:-1 } },
  { $limit:2 } ])
// [ { _id:'Asha', total:150, n:2, avg:75 }, { _id:'Ravi', total:30, n:1, avg:30 } ]

db.users.aggregate([ { $match:{ name:'Ravi' } },
  { $lookup:{ from:'orders', localField:'name', foreignField:'u', as:'orders' } },
  { $project:{ _id:0, name:1, 'orders.amt':1 } } ])
// [ { name:'Ravi', orders:[ { amt:70 }, { amt:30 } ] } ]

db.users.aggregate([ { $match:{ name:'Asha' } }, { $unwind:'$tags' }, { $project:{ _id:0, name:1, tags:1 } } ])
db.orders.aggregate([ { $addFields:{ gst:{ $multiply:['$amt', 0.18] } } }, { $project:{ _id:0, u:1, gst:1 } }, { $limit:2 } ])
// [ { u:'Asha', gst:18.0 }, { u:'Asha', gst:9.0 } ]

// docs ke hisaab se (maine nahi chalaya): kul yog aur memory
db.orders.aggregate([ { $group:{ _id:null, total:{ $sum:'$amt' } } } ], { allowDiskUse:true })`, note:NOTE},
  mistakes:[
    `**$match ko pipeline ke ant me rakhna.** Pehle sab documents group/sort hote hain; $match shuru me lagao taaki kam documents aage jayen aur index mil sake.`,
    `**$group ke _id me field ke aage $ bhoolna.** _id:'u' ek sthayi text hai (sab ek group); field ke liye _id:'$u'.`],
  quiz:[
    {q:`$lookup SQL ke kis join jaisa?`, a:`**LEFT OUTER JOIN:** match na ho to khaali array. Asli me Ravi ke document me orders ki array aayi; foreignField par index rakho.`},
    {q:`$project aur $addFields me fark?`, a:`**$project** me jo likha wahi bachta (baaki fields 1 se rakhne padte); **$addFields** maujooda sab fields rakhta aur naya jodta (asli me gst jodi).`}],
  recap:`Pipeline = stages ki line. $match pehle. $group + accumulators ($sum/$avg). $sort/$limit/$skip. $project/$addFields. $lookup (left join), $unwind. $facet/$merge/$setWindowFields. Memory seema. Jatil joins SQL me aasan.`,
  can:[`Match, group, sort, limit se report-type pipeline likh sakte ho.`, `$lookup aur $unwind ka sahi upyog aur seema samjhte ho.`]},

{ i:5, slug:'indexes-createindex-compound-text-geospatial-ttl-sparse-partial-explain', icon:'zap', title:'Indexes — createIndex, compound, text, geospatial, TTL, sparse, partial, explain()',
  hook:`Index = **kitaab ka pichhla index**: poori kitaab nahi palatni. Mongo me bhi bina index ke **COLLSCAN** (poora collection padho) aur index ke saath **IXSCAN**. Pichhle chapter me PostgreSQL me indexes asli me napey (**38.8 ms se 2.3 ms** waale). Mongo ka **asli server sandbox me nahi chala**, isliye yahan **sab server-specific baatein docs ke hisaab se** hain, aur **"verify karo"** ke saath. Soch wahi: **kya filter/sort karte ho, wahi index.**`,
  points:[
    `**Default aur banana:** **_id par apne aap unique index.** [[db.users.createIndex({ email:1 }, { unique:true })]] (**1 badhta, -1 ghatta**; **single field me kram mayne nahi rakhta**, compound/sort me rakhta). **Dekho:** [[getIndexes()]]. **Hatao:** [[dropIndex()]]. **Bada collection par index banana waqt leta**; version me background/online build hota (verify karo).`,
    `**Compound index aur ESR niyam:** [[createIndex({ city:1, age:-1 })]]. **Pehle field ka prefix chalta** ([[city]] akela chalega, [[age]] akela nahi: PostgreSQL ke composite index jaisa, pichhla chapter). **Field ka kram (docs ka ESR):** **E**quality (barabari wale) pehle, **S**ort wale beech me, **R**ange ($gt/$lt) aakhir me. **Verify karo apni query par explain se.**`,
    `**explain():** [[db.users.find({ city:'Pune' }).explain('executionStats')]]. **Dekho:** **winning plan me [[COLLSCAN]] (poora) ya [[IXSCAN]] (index)**, [[totalDocsExamined]] vs [[nReturned]] (**examined bahut zyada = index theek nahi**), [[executionTimeMillis]]. **Pichhle chapter ke EXPLAIN ANALYZE jaisa**, yahan **docs examined ka ratio** dekho.`,
    `**Covered query:** **sirf index se jawab** (projection me wahi fields jo index me, [[_id:0]]) -> **documents padhne hi nahi** ([[totalDocsExamined: 0]], docs). **Tez.**`,
    `**Text index:** [[createIndex({ title:'text', body:'text' })]], [[find({ $text:{ $search:'mongo index' } })]] (**kisi shabd/stem par**, [[score]] se ranking). **Ek collection par ek hi text index** (docs). **Seema:** **bhasha ka stemming limited, Hinglish/Hindi me kamzor** (pichhle chapter ke PostgreSQL FTS jaisa). **Behtar search ke liye Atlas Search** (topic 10).`,
    `**Geospatial:** [[createIndex({ loc:'2dsphere' })]], [[find({ loc:{ $near:{ $geometry:{ type:'Point', coordinates:[73.85, 18.52] }, $maxDistance:2000 } } })]] (**GeoJSON, [longitude, latitude] ka kram: pehle longitude!**). **Kaam:** "2 km ke andar dukaan", Swiggy jaisa. **Latitude-longitude ulta dene ki aam galti.**`,
    `**TTL index (apne aap expire):** [[createIndex({ createdAt:1 }, { expireAfterSeconds:3600 })]] -> **1 ghante baad document khud hat jaata.** **Kaam:** session, OTP, temporary logs. **Dhyan:** **field BSON Date ho** (string nahi), **hatana turant nahi, background thread ~har 60 sec** (docs; **verify karo**), **sirf single-field.**`,
    `**Partial vs sparse:** **sparse:** **sirf unme index jinme field maujood** ([[sparse:true]]). **Partial (naya, behtar):** **kisi bhi shart wale documents ka index:** [[createIndex({ email:1 }, { unique:true, partialFilterExpression:{ email:{ $exists:true } } })]], [[{ status:'active' }]] wale hi. **Chhota index, kam likhai ka kharcha** (pichhle chapter ka partial index). **Unique + optional field** (email na ho to bhi chale) ka hal.`,
    `**Multikey (array par):** **array field par index = har element par entry** (tags array). **Ek compound me ek hi array field** (docs). **Kaam:** [[find({ tags:'b' })]] tez.`,
    `**Kitne index:** **har index se likhna (insert/update) dheema + jagah.** **Sirf wahi jo query me aate.** [[$indexStats]] se **kaun use nahi hota** dekho (verify karo). **Pichhle chapter ka niyam wahi: padhai tezi vs likhai kharcha.** **RAM me index fit hona chahiye** tez chalne ko.`,
    `**Sort aur index:** **sort bina index ke bade data par memory me (limit ~100 MB, docs)**, **index se sorted order milta.** **find + sort ka compound index** (ESR). **Aggregation ke pehle $match/$sort index use karte.**`,
    `**Galtiyan:** (1) **Bina index ke bade collection par filter/sort.** (2) **Compound me galat kram (range pehle).** (3) **Har field par index.** (4) **TTL field string me.** (5) **2dsphere me latitude/longitude ulta.** (6) **explain me docsExamined ko na dekhna.** (7) **Text index se Hinglish search ki umeed.** (8) **Production me index banane ka waqt/lock na sochna.**`
  ],
  code:{demo:false, src:`// SAB mongosh me; maine asli MongoDB server par NAHI chalaya (sandbox me download 403): verify karo
db.users.createIndex({ email:1 }, { unique:true })
db.users.createIndex({ city:1, age:-1 })                 // compound: pehle city, phir age
db.users.find({ city:'Pune', age:{ $gt:20 } }).sort({ age:-1 }).explain('executionStats')
// dekho: winningPlan IXSCAN (COLLSCAN nahi), totalDocsExamined ~ nReturned

db.posts.createIndex({ title:'text', body:'text' })
db.posts.find({ $text:{ $search:'mongo index' } }, { score:{ $meta:'textScore' } })

db.shops.createIndex({ loc:'2dsphere' })
db.shops.find({ loc:{ $near:{ $geometry:{ type:'Point', coordinates:[73.85, 18.52] }, $maxDistance:2000 } } })   // [longitude, latitude]

db.sessions.createIndex({ createdAt:1 }, { expireAfterSeconds:3600 })   // 1 ghante baad khud hata (field Date ho)

db.users.createIndex({ email:1 }, { unique:true, partialFilterExpression:{ email:{ $exists:true } } })   // optional unique email

// PostgreSQL me asli napa (pichhle chapter): 300k documents, data @> '{"uid":42}'  bina index ~38.8 ms, GIN ke baad ~2.3 ms`, note:'Is page ka koi Mongo output maine asli server par nahi chalaya (download 403); sab baatein docs ke hisaab se, verify karo. Sirf aakhri line ka PostgreSQL timing asli napa hua hai.'},
  mistakes:[
    `**Compound index me range wale field ko pehle rakhna.** ESR (Equality, Sort, Range) ka kram rakho aur explain me totalDocsExamined dekho.`,
    `**TTL index ki field ko string ya number me rakhna.** TTL sirf BSON Date par chalta hai, warna document kabhi expire nahi hoga.`],
  quiz:[
    {q:`COLLSCAN aur IXSCAN?`, a:`**COLLSCAN:** poora collection padhna. **IXSCAN:** index se seedha. explain('executionStats') me winning plan aur totalDocsExamined vs nReturned dekho.`},
    {q:`ESR niyam?`, a:`Compound index me kram: **E**quality, **S**ort, **R**ange (verify karo apni query par explain se).`}],
  recap:`_id index default. createIndex, compound + ESR. explain (COLLSCAN/IXSCAN, docsExamined). Covered query. Text, 2dsphere ([lng, lat]). TTL (Date field, ~60s). Partial vs sparse. Multikey. Index ka likhai kharcha. Sab server-specific verify karo.`,
  can:[`Query ke hisaab se single/compound/TTL/partial index chun sakte ho.`, `explain ke COLLSCAN/IXSCAN aur docsExamined se index ki zarurat samajh sakte ho.`]},
];

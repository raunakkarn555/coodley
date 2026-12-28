// Stage 3.2 · Chapter c3-2-1 MongoDB · topics 0-2
const NOTE = 'Ye output mongomock (Python emulator) aur asli bson library par chale; asli MongoDB server sandbox me download nahi hua (403), isliye server-specific baat par verify karo.';
module.exports = [
{ i:0, slug:'document-model-collections-documents-bson-flexible-schema', icon:'cube', title:'Document model — collections, documents (BSON), flexible schema',
  hook:`SQL me data **table ki fixed columns** me; MongoDB me data **document** (JSON jaisa object) me, aur documents ka dher = **collection**. Socho **Indian shaadi ka card**: har card par naam, tareekh, jagah, par kisi me **extra "RSVP number"**, kisi me **"parking info"**. MongoDB me bhi **har document ki shakal alag** ho sakti. Asli **BSON library** se document ka size naapa: **120 byte (BSON) vs 85 byte (JSON)**.`,
  points:[
    `**Terms (SQL se mila ke):** **database -> database**, **table -> collection**, **row -> document**, **column -> field**, **JOIN -> $lookup ya document ke andar hi data (embed)**. **Collection pehli insert par apne aap ban jaati**, [[CREATE TABLE]] nahi.`,
    `**Document kaisa dikhta:** [[{ _id: ObjectId('...'), name:'Asha', age:25, tags:['a','b'], addr:{ city:'Pune' }, ok:true }]]. **Field me array aur doosra document (nested) ho sakta.** SQL me iske liye alag table + JOIN lagta (pichhle chapter), yahan **ek jagah saath**.`,
    `**BSON kya:** **Binary JSON**: MongoDB data **BSON** me rakhta/bhejta. **JSON se zyada types:** [[ObjectId, Date, Int32, Int64, Double, Decimal128, Binary, Boolean, null, Array, Object]]. **Fayda:** tarikh asli **Date** (text nahi), **paisa Decimal128**. **Asli me (bson library, 4.19.0 pymongo):** [[age]] **int**, [[when]] **datetime**, [[_id]] **ObjectId** wapas aaye. **Size:** wahi document **BSON = 120 byte**, JSON text (bina ObjectId/date) **85 byte**: BSON me **field naam aur type-byte** bhi bharte, isliye chhote document **bhaari** ho sakte.`,
    `**_id aur ObjectId:** **har document me [[_id]] zaroori**, **collection me unique** (apne aap unique index). **Na do to MongoDB/driver ObjectId bana deta**: **12 byte = 24 hex akshar** (asli me len 24). **Banawat (docs):** **4 byte time + 5 byte random + 3 byte counter** -> **kaafi had tak time ke hisaab se badhta**, aur **time nikala ja sakta** (asli me [[generation_time]]). **Khud ka _id** (email, number, UUID) bhi de sakte. **Dobara wahi _id insert = DuplicateKeyError** (asli me).`,
    `**Flexible schema (schemaless nahi, schema-flexible):** **ek hi collection me alag fields wale document** (asli me 4 users me kisi me tags nahi, kisi me city null). **Fayda:** **tezi se badalti zarurat, alag-alag type ka data (product: kitaab vs phone ke alag fields).** **Keemat:** **galat/typo field (name vs nmae) koi nahi rokta**; **application ko hi sambhalna.** **Rokne ke liye:** [[$jsonSchema]] validation (collection par) ya **Mongoose** (topic 7).`,
    `**Embed vs reference (sabse zaroori design):** **Embed:** bachche data ko **document ke andar** (order ke andar items). **Fayda:** **ek read me sab**, transaction ki zarurat kam. **Reference:** doosre document ka [[_id]] rakhna (order me [[userId]]). **Embed kab:** **data saath padha jaata, "ek ka hissa", bahut bada nahi badhta.** **Reference kab:** **bahut jagah share, alag badalta, ya bahut bada.** **Ek document ki seema: 16 MB** (docs; **verify karo**): **comments ki array hamesha badhti rahe to phat sakta.** **Anti-pattern: unbounded array.**`,
    `**Naming/rules:** field naam **string**; **_id array nahi**; **field naam me [[.]] aur shuru me [[$]] se bacho** (operators ke liye). **Field ka order mayne rakhta** (same field alag order = alag document ki tarah, equality me). **Case-sensitive: [[Name]] aur [[name]] alag.**`,
    `**Paisa aur number ka jaal (asli me):** **[[0.1 + 0.2]] = 0.30000000000000004** (float, SQL ke numeric jaisa nahi). **Paise ke liye Decimal128** (asli me [[Decimal128('0.30')]]) **ya paise integer me (paisa/cent).** **Bade integer:** Int32 (4 byte) vs Int64 (8 byte): asli me **{a:1} = 12 byte**, **{a:2**40} = 16 byte**; **2**70 jaisa bahut bada to asli me error** ("MongoDB can only handle up to 8-byte ints"). **JavaScript me number double hota**, bade id ke liye BigInt/Long ka dhyan.`,
    `**Date:** BSON Date = **UTC me milliseconds** ek tarikh se. **Hamesha UTC me rakho, dikhate waqt IST** (pichhla chapter ka timestamptz jaisa soch). **Date ko string "2026-10-01" bana ke mat rakho** (sort/range kharab, TTL index nahi chalega).`,
    `**SQL se seedha tulna:** SQL: **strict schema, JOIN, ACID har jagah, normalized.** Mongo: **flexible, document me nested, join kam**, **ek document par atomic**, **denormalized (data dohra)**. **Kaun behtar** ka jawab aakhri topic me; **tulna ka niyam: jo data hamesha saath padha jaata use saath rakho.**`,
    `**Setup (verify karo):** **MongoDB Atlas (free cloud, M0)** ya **local install**, **mongosh** shell ya **Compass** GUI, **Node driver [[mongodb]]**. **Connection string:** [[mongodb://localhost:27017/shop]] ya [[mongodb+srv://user:pass@cluster/shop]] (Atlas). **Password code me mat; .env me.** **Maine sandbox me asli server nahi chalaya**, isliye install ke exact steps apne OS ke hisaab se docs se dekho.`,
    `**Galtiyan:** (1) **"Schema hi nahi chahiye" soch kar bina plan ke documents.** (2) **Unbounded array (comments/logs) ek document me.** (3) **Paise float me.** (4) **Date string me.** (5) **Sab kuch embed ya sab kuch reference.** (6) **Typo wale field par bharosa (koi error nahi).** (7) **ObjectId ko string se seedha compare (type alag).** (8) **16 MB seema bhoolna.**`
  ],
  code:{demo:false, src:`// Asli bson library par chala (pymongo 4.19.0):
doc = { '_id': ObjectId('650000000000000000000001'), 'name': 'Asha', 'age': 25,
        'tags': ['a','b'], 'addr': {'city': 'Pune'}, 'ok': True, 'when': datetime(2026,10,1) }
len(bson.encode(doc))                                   # 120 byte (BSON)
len(json.dumps({'name':'Asha','age':25,'tags':['a','b'],'addr':{'city':'Pune'},'ok':True}))   # 85 byte (JSON text)
len(str(ObjectId()))                                    # 24 hex akshar (12 byte)
[len(bson.encode({'a':1})), len(bson.encode({'a':2**40}))]   # [12, 16]   (int32 vs int64)
bson.encode({'a': 2**70})                               # OverflowError: MongoDB can only handle up to 8-byte ints
0.1 + 0.2                                               # 0.30000000000000004  -> paise ke liye Decimal128
// mongosh me (server par; maine nahi chalaya):
db.users.insertOne({ name:'Asha', age:25, tags:['a','b'], addr:{ city:'Pune' } })   // collection khud ban gayi
// Embed vs reference
{ _id:1, user:'Asha', items:[{ sku:'S1', qty:2 }] }          // embed: order ke andar items
{ _id:1, userId: ObjectId('...'), itemIds:[ 11, 12 ] }       // reference: alag collection ke _id`, note:NOTE},
  mistakes:[
    `**Comments ya logs ki array ek hi document me badhne dena.** Document 16 MB par phat sakta aur har update bhaari hota; bachche ko alag collection me rakho (reference).`,
    `**Paisa float/double me rakhna.** Asli me 0.1 + 0.2 = 0.30000000000000004; Decimal128 ya paise ko integer me rakho.`],
  quiz:[
    {q:`BSON JSON se kaise alag?`, a:`**Binary format** aur **zyada types** (ObjectId, Date, Int64, Decimal128, Binary). Asli me wahi document BSON me 120 byte vs JSON 85 byte (naam/type bhi bharte).`},
    {q:`Embed ya reference kab?`, a:`**Embed:** data hamesha saath padha, "ek ka hissa", bada nahi badhta. **Reference:** bahut jagah share, alag badalta ya bahut bada (16 MB seema).`}],
  recap:`Collection/document/field. BSON types (Date, Decimal128, ObjectId). _id + ObjectId (12 byte). Flexible schema ka fayda-keemat. Embed vs reference, 16 MB. Float ka jaal. Date UTC. SQL se tulna.`,
  can:[`Document aur BSON ke fark ko samjha sakte ho.`, `Ek simple data ke liye embed ya reference ka chunav soch sakte ho.`]},

{ i:1, slug:'crud-insertone-many-findone-find-updateone-many-set-push-pull-inc-deleteone-many', icon:'tool', title:'CRUD — insertOne/Many, findOne/find, updateOne/Many ($set, $push, $pull, $inc), deleteOne/Many',
  hook:`CRUD = **Create, Read, Update, Delete.** MongoDB me har kaam ka ek method: **insertOne/insertMany, findOne/find, updateOne/updateMany, deleteOne/deleteMany.** **Filter bhi ek document** hota ({ age: { $gte: 25 } }). Asli me (emulator par) 4 users banaye, filter lagaye, update/delete kiye, aur **update bina operator ke chalaya to error** dekha.`,
  points:[
    `**insertOne / insertMany:** [[db.users.insertOne({ name:'Asha', age:25 })]] -> **insertedId** lautata. [[insertMany([ {...}, {...} ])]] -> **insertedIds ki list** (asli me 4 ids, har ek ObjectId). **Collection khud bani.** **Dobara wahi _id -> duplicate key error** (asli me DuplicateKeyError). **insertMany me ek fail ho to** default **ordered:true -> wahi pe ruk jaata** (pehle wale ghus chuke), [[ordered:false]] se baaki chalte (verify karo).`,
    `**find / findOne:** [[db.users.find({ age:{ $gte:25 } })]] -> **cursor** (kai documents), [[findOne({ name:'Asha' })]] -> **ek document ya null.** **Asli me** [[age >= 25]] par **Asha, Ravi, Kabir** mile. **find ka cursor lazy** hota (batch me aata); [[toArray()]] se sab ek saath (bade data par sambhal ke).`,
    `**Projection (kaunse field):** [[find({ name:'Asha' }, { _id:0, name:1 })]] -> **asli me [{name:'Asha'}]**. **1 = chahiye, 0 = nahi**; **_id default aata**, **0 se hatao**. **Ek hi find me 1 aur 0 mix nahi** (sirf _id apwaad). **Fayda:** kam data, password jaise field na jaye.`,
    `**sort / limit / skip:** [[find().sort({ age:-1 }).limit(2)]] -> **asli me Kabir, Ravi** (age ghatte kram). **1 = badhta, -1 = ghatta.** **skip bade page par dheema** (SQL OFFSET jaisa); **bade data par "last _id ke aage" (range) se pagination.** **Sort bina index ke bada data par memory me** (topic 6).`,
    `**updateOne / updateMany + operators:** [[updateOne({ name:'Asha' }, { $set:{ age:26 }, $inc:{ logins:1 }, $push:{ tags:'c' } })]] (**asli me modified 1**, age 26, logins 1, tags [a,b,c]). **Operators ka poora topic agla**; yahan yaad: **$set (badlo/jodo), $inc (ginti), $push (array me jodo), $pull (array se hatao).** **Result me [[matchedCount]] aur [[modifiedCount]]** (match hua par badla nahi to modified 0).`,
    `**Bina operator ke update (asli me error):** [[updateOne({ name:'Ravi' }, { age:50 })]] -> **asli me error: "update only works with $ operators"** (emulator ka message; **asli server bhi isse mana karta**, verify karo). **Poora document badalna ho to [[replaceOne]]** (_id chhod kar sab badal deta). **Purane shell ke [[update()]] me galti se poora document badal jaata tha**, naye me alag methods.`,
    `**Upsert:** [[updateOne({ name:'Zoya' }, { $set:{ age:22 } }, { upsert:true })]] -> **na mile to naya banao** (asli me upserted id mila, count 4 se 5). **Pichhle chapter ke INSERT ON CONFLICT jaisa.** **Race se bachne ko filter wale field par unique index** (verify karo).`,
    `**updateMany bina match ke:** asli me [[matchedCount]] = **0**, **error nahi.** **Dhyan: filter [[{}]] (khaali) = saare documents** (updateMany/deleteMany me khatarnaak, SQL ke bina WHERE jaisa).`,
    `**deleteOne / deleteMany:** [[deleteOne({ name:'Zoya' })]] -> **deletedCount** (asli me 1), [[deleteMany({ age:{ $gt:100 } })]] -> **0** (koi match nahi). [[deleteMany({})]] **saare documents** (collection rehta). [[drop()]] **collection hi gayi.** **Hamesha pehle wahi filter [[find]] se dekho**, phir delete.`,
    `**findOneAndUpdate / findOneAndDelete:** **ek hi atomic kaam me badlo aur document wapas pao** ([[returnDocument:'after']]). **Counter, queue se kaam uthana** jaise kaamo ke liye (lost update ka bachav, pichhle chapter jaisa). **Ek document par update atomic** hota (docs; **verify karo**).`,
    `**Write concern (safalta ki pushti):** [[w:1]] (ek node), [[w:'majority']] (zyadatar nodes; **zaroori data ke liye behtar**). **Default version ke hisaab se badalta**, verify karo.`,
    `**Galtiyan:** (1) **updateMany/deleteMany me khaali filter.** (2) **Update me $set bhool kar poora document badalne ki soch.** (3) **find ke cursor ko bade data par seedha toArray.** (4) **insertMany ordered ka asar na samajhna.** (5) **modifiedCount ko matchedCount maan lena.** (6) **Projection me 1 aur 0 mix.** (7) **Bade skip par pagination.** (8) **Race wale upsert bina unique index.**`
  ],
  code:{demo:false, src:`// mongosh / Node driver ka roop; neeche ke natije mongomock emulator par chale (asli server par nahi)
db.users.insertMany([
  { name:'Asha',  age:25, city:'Pune',  tags:['a','b'] },
  { name:'Ravi',  age:31, city:'Delhi', tags:['b'] },
  { name:'Meera', age:19, city:'Pune' },
  { name:'Kabir', age:40, city:null } ])                          // 4 ids (ObjectId)

db.users.find({ age:{ $gte:25 } })                                // Asha, Ravi, Kabir
db.users.find({ name:'Asha' }, { _id:0, name:1 })                 // [{ name:'Asha' }]
db.users.find().sort({ age:-1 }).limit(2)                         // Kabir, Ravi

db.users.updateOne({ name:'Asha' }, { $set:{ age:26 }, $inc:{ logins:1 }, $push:{ tags:'c' } })
// Asha -> age 26, logins 1, tags ['a','b','c']  (modifiedCount 1)

db.users.updateOne({ name:'Ravi' }, { age:50 })                   // ERROR: update only works with $ operators
db.users.updateOne({ name:'Zoya' }, { $set:{ age:22 } }, { upsert:true })   // naya document (count 4 -> 5)
db.users.updateMany({ name:'Nobody' }, { $set:{ x:1 } })          // matchedCount 0, error nahi
db.users.deleteOne({ name:'Zoya' })                               // deletedCount 1
db.users.deleteMany({ age:{ $gt:100 } })                          // deletedCount 0
db.users.insertOne({ _id:1 }); db.users.insertOne({ _id:1 })      // DuplicateKeyError`, note:NOTE},
  mistakes:[
    `**updateMany ya deleteMany me khaali filter {} dena.** Saare documents badal/ud jaate hain (SQL ke bina WHERE jaisa); pehle wahi filter find se chalakar ginti dekho.`,
    `**Update me $set likhe bina sirf naya field-value dena.** Asli me "update only works with $ operators" error aaya; poora document badalna ho to replaceOne alag se.`],
  quiz:[
    {q:`matchedCount aur modifiedCount me fark?`, a:`**matchedCount:** filter se kitne documents mile. **modifiedCount:** kitne asli me badle. Wahi value set ki to matched 1, modified 0.`},
    {q:`Upsert kya?`, a:`Filter se document mile to **update**, na mile to **naya banao** (asli me Zoya upsert se bani, count 4 se 5). Race se bachne ko unique index.`}],
  recap:`insertOne/Many (ids, duplicate error). find/findOne, projection, sort/limit/skip. updateOne/Many with $ operators, operator ke bina error. Upsert. deleteOne/Many, khaali filter jaal. findOneAndUpdate atomic. Write concern.`,
  can:[`Mongo me Create/Read/Update/Delete ke methods sahi filter ke saath likh sakte ho.`, `Khaali filter aur bina operator update ke jaal pehchaan sakte ho.`]},

{ i:2, slug:'query-operators-eq-ne-gt-lt-gte-lte-in-nin-exists-type-regex', icon:'filter', title:'Query operators — $eq, $ne, $gt, $lt, $gte, $lte, $in, $nin, $exists, $type, $regex',
  hook:`Filter me sirf barabari nahi, **shart** bhi: "umr 25 se zyada", "city inme se koi", "field hai ya nahi". Mongo me ye **$ wale operators** se. SQL ka **WHERE** yahi. Asli me (emulator par) **$gte, $in, $ne, $exists, $regex, $or** chalaye, aur **null ka ajeeb jaal** dekha: **{ city: null } wahi document pakadta jiska city null ho, aur $ne wale me bhi shaamil.**`,
    points:[
    `**Barabari:** [[{ city:'Pune' }]] (seedha) = [[{ city:{ $eq:'Pune' } }]]. **Bahut field = AND:** [[{ city:'Pune', age:{ $gte:20 } }]]. **Ek field par kai shart:** [[{ age:{ $gte:20, $lt:30 } }]] (**ek hi object me**; do baar [[age]] likhi to doosri pehli ko mita deti: JS object ka niyam).`,
    `**Tulna:** [[$gt, $gte, $lt, $lte, $ne]]. **Asli me [[age:{$gte:25}]] -> Asha, Ravi, Kabir.** [[$ne:'Pune']] -> **asli me Ravi, Kabir** (**jahan city hi na ho wo bhi shaamil**, aur null wala bhi). **$ne ka jaal:** "Pune nahi" me **bina-field wale bhi** aate.`,
    `**$in / $nin:** [[{ city:{ $in:['Pune','Mumbai'] } }]] -> **asli me Asha, Meera.** [[$nin]] ulta (**bina-field wale bhi shaamil**, $ne jaisa). **Array field par $in:** array ka **koi ek** element match to document match.`,
    `**$exists:** [[{ tags:{ $exists:true } }]] -> **asli me Asha, Ravi** (jinme tags field hai). [[$exists:false]] -> **jinme field hi nahi.** **null aur "field nahi" alag cheez:** Kabir me **city: null (field hai)**, isliye [[city:{ $exists:false }]] **asli me khaali (0)** aaya.`,
    `**null ka jaal (asli me):** [[find({ city:null })]] -> **asli me sirf Kabir**; **par asli MongoDB me [[{ field:null }]] "null ya field hai hi nahi" dono pakadta** (docs; **emulator me yahan alag ho sakta, verify karo asli server par**). **Pakka tareeka:** [[{ field:{ $type:'null' } }]] (sirf null) aur [[{ field:{ $exists:false } }]] (sirf gayab) alag-alag likho.`,
    `**$type:** **BSON type se filter:** [[{ age:{ $type:'int' } }]] ya [[$type:'string']]. **Kab kaam:** **kharab data (kuch age string me "25")** dhoondhna. **Flexible schema ki keemat yahi.**`,
    `**$regex:** [[{ name:{ $regex:'^a', $options:'i' } }]] -> **asli me Asha** ([[i]] = case-insensitive). [[/^a/i]] ka JS roop bhi. **Dhyan:** **shuru se (^) wala regex index use kar sakta**, **beech/ant ka ([[/ha$/]]) poora scan** (bade data par dheema). **Text search ke liye text index/Atlas Search** (aage).`,
    `**Logical:** [[$or]], [[$and]], [[$nor]], [[$not]]. **Asli me** [[{ $or:[ { age:{ $lt:20 } }, { city:'Delhi' } ] }]] -> **Ravi, Meera.** **$and ki zarurat tab jab ek hi field par do alag operator-groups ya ek hi key do baar**: [[{ $and:[ { tags:'a' }, { tags:'b' } ] }]].`,
    `**Array par query (asli me):** [[{ tags:'b' }]] -> **jis document ke tags array me 'b' ho: Asha, Ravi.** **Sab chahiye:** [[$all:['a','b']]]. **Size:** [[$size:2]]. **Array ke object par shart ek hi element par:** [[$elemMatch:{ qty:{ $gt:1 }, sku:'S1' }]] (bina elemMatch shartein **alag-alag elements** par lag sakti, jaal; verify karo).`,
    `**Nested field:** **dot notation** [[{ 'addr.city':'Pune' }]] (**quotes zaroori**). **Poora sub-document equality ({ addr:{ city:'Pune' } }) field-order tak match karti**, isliye dot notation behtar.`,
    `**Galtiyan:** (1) **$ne/$nin ko "sirf wahi jinme field hai" maan lena** (bina-field wale aate). (2) **null vs gayab ka farq na samajhna.** (3) **Ek field ko dict me do baar likhna.** (4) **Beech wale regex par bade data me.** (5) **Sub-document ki seedhi equality.** (6) **$elemMatch ke bina array ke object par do shart.** (7) **Number "25" aur 25 ka type farq.** (8) **Operator naam me $ bhoolna.**`
  ],
  code:{demo:false, src:`// natije mongomock emulator par (4 users: Asha 25 Pune, Ravi 31 Delhi, Meera 19 Pune, Kabir 40 city=null)
db.users.find({ age:{ $gte:25 } })                         // Asha, Ravi, Kabir
db.users.find({ city:{ $in:['Pune','Mumbai'] } })          // Asha, Meera
db.users.find({ city:{ $ne:'Pune' } })                     // Ravi, Kabir
db.users.find({ city:null })                               // Kabir (emulator); asli server par null + gayab dono: verify karo
db.users.find({ tags:{ $exists:true } })                   // Asha, Ravi
db.users.find({ city:{ $exists:false } })                  // [] (Kabir me city field hai, value null)
db.users.find({ name:{ $regex:'^a', $options:'i' } })      // Asha
db.users.find({ $or:[ { age:{ $lt:20 } }, { city:'Delhi' } ] })   // Ravi, Meera
db.users.find({ tags:'b' })                                // Asha, Ravi  (array me 'b')
db.users.find({ 'addr.city':'Pune' })                      // nested field, dot notation
db.users.find({ age:{ $type:'string' } })                  // kharab data dhoondho (server par; maine nahi chalaya)
db.shop.find({ items:{ $elemMatch:{ sku:'S1', qty:{ $gt:1 } } } })   // ek hi element par dono shart`, note:NOTE},
  mistakes:[
    `**$ne ya $nin se "sirf wahi jinme field hai" ki umeed.** Jinme field hi nahi wo bhi aate hain (asli me $ne Pune me Kabir aaya); saath me $exists lagao.`,
    `**Array ke object par $elemMatch ke bina do shart lagana.** Shartein alag-alag elements par poori ho sakti hain aur galat document aa sakta hai.`],
  quiz:[
    {q:`null aur field gayab me fark kaise pakdoge?`, a:`**{ f:{ $type:'null' } }** sirf null; **{ f:{ $exists:false } }** sirf gayab. Seedhi { f:null } asli MongoDB me dono pakadti (emulator par alag dikha: verify karo).`},
    {q:`Regex kab dheema?`, a:`**Shuru se (^abc)** wala index use kar sakta; **beech/ant wala** bade data par poora scan. Text search ke liye text index ya Atlas Search.`}],
  recap:`Barabari = AND, ek field ke kai shart ek object me. $gt/$lt/$ne/$in/$nin. $exists, null vs gayab, $type. $regex (^ index). $or/$and. Array query, $all/$elemMatch. Dot notation. $ne ka jaal.`,
  can:[`Alag-alag operators se saaf filter likh sakte ho.`, `null aur field gayab ka farq pehchaan sakte ho.`]},
];

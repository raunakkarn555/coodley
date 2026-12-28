// Stage 3.2 · Chapter c3-2-1 MongoDB · topics 6-8
module.exports = [
{ i:6, slug:'mongoose-schema-model-crud-populate-virtual-join-hooks-virtuals-methods-statics', icon:'braces', title:'Mongoose — Schema, Model, CRUD, populate (virtual join), hooks, virtuals, methods, statics',
  hook:`Mongo khud **schema nahi** rakhta; Node me iska **dhaancha** deta hai **Mongoose**: **Schema** (kaun si field, kaunsa type, kya zaroori), **Model** (collection se baat karne ka object). **Validation, default, hooks, populate** sab saath. Asli me **Mongoose 9.11.4** par **bina database ke** schema, validation, cast, virtual, method, hooks chalaye; **populate aur save ke liye asli server chahiye**, wo maine nahi chalaya.`,
  points:[
    `**Schema aur Model:** [[const s = new Schema({ name:{ type:String, required:true, trim:true, minlength:2 }, email:{ type:String, required:true, lowercase:true, match:/^\\S+@\\S+$/ }, age:{ type:Number, min:0, max:120 }, role:{ type:String, enum:['user','admin'], default:'user' }, tags:[String] })]]; [[const User = mongoose.model('User', s)]]. **Model ka naam "User" -> collection "users"** (**asli me users**: chhote akshar + bahuvachan). **Connection:** [[await mongoose.connect(process.env.MONGO_URL)]] (**server chahiye, maine nahi chalaya**).`,
    `**Cast, trim, lowercase, default (asli me):** [[new User({ name:' Asha ', email:'ASHA@X.com', age:'25', extra:'ignored' })]] -> **name "Asha" (trim), email "asha@x.com" (lowercase), age 25 (string "25" se number), role "user" (default), tags [] (khaali array), _id bana (24 akshar), [[extra]] gayab (schema me nahi = strict).** **Yani Mongoose data saaf karke rakhta.**`,
    `**Validation (asli me):** galat data par [[await doc.validate()]] -> **errors: name, email, age, role sab ek saath.** **Messages (asli me):** role='god' -> **"\`god\` is not a valid enum value for path \`role\`."**; name 'A' -> **"Path \`name\` (\`A\`, length 1) is shorter than the minimum allowed length (2)."** **Cast fail:** age 'abc' -> **CastError: Cast to Number failed for value "abc"**. **save() bhi pehle validate karta.** **Ye validation sirf Mongoose me (app me); database me nahi** (doosra app/mongosh se bypass), isliye pakka niyam chahiye to **[[$jsonSchema]]**.`,
    `**CRUD:** [[await User.create({...})]] ya [[new User(...).save()]], [[User.find({ age:{ $gte:18 } })]], [[findById(id)]], [[findOne]], [[User.updateOne(filter, { $set:{...} })]], [[findByIdAndUpdate(id, update, { new:true, runValidators:true })]], [[deleteOne]]. **Dhyan:** **update queries par validators/hooks default nahi chalte** ([[runValidators:true]] do), **[[new:true]] ke bina purana document lautta** (verify karo). **[[.lean()]]** se **sada JS object (tez, bina methods)**, sirf padhne ke liye.`,
    `**Virtuals (asli me):** [[s.virtual('label').get(function(){ return this.name + ' <' + this.email + '>' })]] -> **asli me "Asha <asha@x.com>"**; **par database me nahi, aur [[JSON.stringify(doc)]] me bhi nahi** (asli me false); **[[toJSON({ virtuals:true })]] se aata (true).** **Kaam:** fullName, formatted price.`,
    `**Methods (ek document par) aur statics (poore Model par):** [[s.methods.isAdult = function(){ return this.age >= 18 }]] -> **[[u.isAdult()]] = true** (asli me). [[s.statics.byEmail = function(e){ return this.findOne({ email:e.toLowerCase() }) }]] -> [[User.byEmail('A@X.com')]]. **Normal function likho, arrow nahi** (arrow me [[this]] nahi milta: sabse aam galti).`,
    `**Hooks (middleware):** [[s.pre('save', async function(){ ... })]] (password hash karna), [[s.pre('validate', ...)]], [[s.post('save', ...)]]. **Asli me [[validate()]] par hooks ka kram: pre-validate, post-validate.** **Kaam:** password hash, updatedAt, audit. **Dhyan:** **[[updateOne]]/[[findOneAndUpdate]] par document hooks nahi, query hooks alag** ([[pre('updateOne')]]); **insertMany par save hook nahi** (verify karo).`,
    `**populate (virtual join):** order me [[user:{ type:Schema.Types.ObjectId, ref:'User' }]] rakho, [[Order.find().populate('user')]] -> **user ka poora document andar.** **Peeche Mongoose ek aur query chalata ($in list se), database ka JOIN nahi** (**N+1 nahi, par 2 queries**; verify karo). **Chunnindaa:** [[populate({ path:'user', select:'name' })]]. **Seema:** **bahut populate = bhaari; sharded me dikkat.** **Virtual populate:** [[ref + localField + foreignField]] se **ulta (user ke orders)** bina array rakhe. **populate asli server chahiye, maine nahi chalaya.**`,
    `**Timestamps, indexes:** [[new Schema({...}, { timestamps:true })]] -> **createdAt/updatedAt apne aap.** **Schema me index:** [[email:{ type:String, unique:true }]], [[s.index({ city:1, age:-1 })]] (**Mongoose [[autoIndex]] se banata; production me band karke khud banao**, verify karo). **Unique validator nahi, index hai: error E11000 aata** (pichhle topic me duplicate key).`,
    `**Connection ke bina (asli me):** [[mongoose.connect]] se pehle [[User.find()]] chalayi -> **Mongoose kuch der buffer karta, phir asli me error: "Operation \`users.find()\` buffering timed out after 500ms"** (maine bufferTimeoutMS 500 kiya; **default ~10 sec**, verify karo). **Seekh:** connect hone ka intezaar/error pakdo.`,
    `**Kab Mongoose, kab seedha driver:** **Mongoose:** validation, populate, hooks, model ka structure (aam app). **Seedha driver:** **sabse tez, kam bojh, aggregation heavy.** **TypeScript me:** schema se type ([[InferSchemaType]], verify karo). **Prisma Mongo bhi sambhalta** (pichhla chapter, verify karo).`,
    `**Galtiyan:** (1) **Methods/hooks me arrow function.** (2) **App-validation ko database ka niyam maan lena.** (3) **updateOne par hooks/validators ki umeed.** (4) **[[lean()]] ke baad methods/virtuals dhoondhna.** (5) **Har jagah populate (bhaari).** (6) **autoIndex production me.** (7) **Password/hash ko toJSON me bhejna** ([[select:false]] ya [[toJSON transform]]). (8) **connect se pehle query.**`
  ],
  code:{demo:false, src:`// Asli me chala: Mongoose 9.11.4, Node, BINA database ke (schema/validate/virtual/method/hooks ke liye server nahi chahiye)
const s = new Schema({
  name:  { type: String, required: true, trim: true, minlength: 2 },
  email: { type: String, required: true, lowercase: true, match: /^\\S+@\\S+$/ },
  age:   { type: Number, min: 0, max: 120 },
  role:  { type: String, enum: ['user', 'admin'], default: 'user' },
  tags:  [String] });
s.virtual('label').get(function () { return this.name + ' <' + this.email + '>' });
s.methods.isAdult = function () { return this.age >= 18 };
s.statics.byEmail = function (e) { return this.findOne({ email: e.toLowerCase() }) };
s.pre('validate', function () { hooked.push('pre-validate') });  s.post('validate', function () { hooked.push('post-validate') });
const User = mongoose.model('User', s);

const u = new User({ name: ' Asha ', email: 'ASHA@X.com', age: '25', extra: 'ignored' });
u.toObject();   // { name:'Asha', email:'asha@x.com', age:25, role:'user', tags:[], _id:..., (extra gayab) }
u.label;        // 'Asha <asha@x.com>'    JSON.stringify(u) me label nahi; toJSON({virtuals:true}) me hai
u.isAdult();    // true
await new User({ name:'A', email:'nope', age:200, role:'god' }).validate();
// errors: name, email, age, role  ->  '\`god\` is not a valid enum value for path \`role\`.'
await new User({ age:'abc' }).validate();   // CastError: Cast to Number failed for value "abc" ...
User.collection.name;                       // 'users'
// connect ke bina: await User.find() -> error: Operation \`users.find()\` buffering timed out ...
// populate / save asli server par: maine nahi chalaya, verify karo
// Order.find().populate('user')`, note:'Ye saare output asli Mongoose 9.11.4 (Node) par bina database ke chale. populate, save, unique index, autoIndex aur server wali baatein maine nahi chalayi: verify karo.'},
  mistakes:[
    `**Schema methods, statics ya hooks me arrow function likhna.** Arrow me this document nahi milta; normal function likho.`,
    `**Mongoose validation ko database ka niyam maan lena.** Wo sirf app me chalta hai; mongosh ya doosra app bypass kar sakta hai, pakke niyam ke liye $jsonSchema.`],
  quiz:[
    {q:`Mongoose me virtual kya aur JSON me kyu nahi dikhta?`, a:`**Virtual** database me na rakha jaane wala computed field (jaise label). Asli me JSON.stringify me nahi aaya; toJSON({ virtuals:true }) se aata.`},
    {q:`populate kaise kaam karta?`, a:`Field me ObjectId + ref; populate **doosri query** chala kar document andar jodta (JOIN nahi). Bahut populate bhaari. Maine asli server par nahi chalaya: verify karo.`}],
  recap:`Schema/Model (users collection). Cast/trim/lowercase/default/strict. Validation (app me, database me nahi). CRUD, lean, runValidators. Virtuals, methods, statics (arrow nahi). Hooks. populate = alag query. Timestamps, indexes. Buffering error. Mongoose vs driver.`,
  can:[`Mongoose schema me validation, virtual, method aur hook likh sakte ho.`, `Mongoose validation aur database-level niyam ka farq samajhte ho.`]},

{ i:7, slug:'transactions-in-mongodb-replica-set-required-sessions-withtransaction', icon:'rotate', title:'Transactions in MongoDB — replica set required, sessions, withTransaction()',
  hook:`Pichhle chapter me SQL transactions dekhe: **sab ya kuch nahi.** Mongo me **ek document par update hamesha atomic**, isliye aksar transaction ki zarurat nahi (isiliye data ek document me). Par **kai documents/collections ek saath** (paisa ek account se doosre me) ke liye **multi-document transaction**, jo **replica set (ya sharded cluster) maangta**. **Asli server nahi chala**, isliye yahan sab **docs ke hisaab se, verify karo.**`,
  points:[
    `**Pehle sochna: transaction chahiye bhi?** **Ek document ke andar kitne bhi fields/array ka update atomic.** Isliye **jo saath badalna ho use ek document me rakho** (embed). **Multi-document transaction tabhi jab sach me alag documents** (do accounts ke balance). **Ye SQL ke jaisa har jagah ka default nahi.**`,
    `**Replica set kyu zaroori:** **transactions standalone single server par nahi** (docs; **verify karo**), **replica set ya sharded cluster par.** **Replica set = kai copies (primary + secondaries), failover** (pichhle chapter ki replication ka vichar). **Local dev me bhi ek-node replica set** ([[mongod --replSet rs0]] + [[rs.initiate()]]) ya **Atlas free cluster (replica set pehle se)**. **Yahi change streams ki bhi shart** (agla topic).`,
    `**Session aur withTransaction (Node driver):** [[const session = client.startSession(); try { await session.withTransaction(async () => { await accounts.updateOne({ _id:'A' }, { $inc:{ bal:-100 } }, { session }); await accounts.updateOne({ _id:'B' }, { $inc:{ bal:100 } }, { session }) }) } finally { await session.endSession() }]]. **Har operation me [[{ session }]] dena zaroori** (bhoolne par wo transaction ke bahar chalta: Prisma ke tx wali galti jaisa). **withTransaction commit/abort aur retry khud sambhalta.**`,
    `**Retry (zaroori samajh):** **TransientTransactionError** (kisi aur ke saath takraav/failover) par **poora transaction dobara**; **UnknownTransactionCommitResult** par commit dobara. **[[withTransaction]] ye apne aap karta** (isliye callback me **side-effect (email/payment API) mat**, wo **kai baar chal sakta**). **Manual:** [[startTransaction() / commitTransaction() / abortTransaction()]], retry khud likhna.`,
    `**Seemayein (docs; verify karo):** **time limit (default ~60 sec, [[transactionLifetimeLimitSeconds]])**, **chhoti rakho.** **Zyada write = zyada oplog/memory**; **bahut documents ek transaction me mat.** **Write conflict:** do transactions ek hi document badlen to ek fail (WriteConflict), retry. **Collection transaction ke andar pehli baar banana** purane versions me mana (verify karo).`,
    `**Read/write concern:** [[readConcern:'snapshot']] ek **snapshot dikhata** (transaction ke andar stable padhai), [[writeConcern:{ w:'majority' }]] **commit tabhi safe maane jab zyadatar nodes me**. **Docs ka default combos; verify karo.** **PostgreSQL ke isolation levels (pichhla chapter) ka Mongo roop** (snapshot isolation).`,
    `**Mongoose me:** [[const session = await mongoose.startSession(); await session.withTransaction(async () => { await A.create([{...}], { session }) })]] (**create me array aur session**). **Document ke liye [[doc.$session(session)]]** (verify karo). **Query me [[.session(session)]].**`,
    `**Vikalp (transaction se bachne ke tareeke):** (1) **Embed** (ek document). (2) **Atomic operators** ($inc, findOneAndUpdate). (3) **Do-phase / saga** (kaam steps me, har step idempotent: background jobs/idempotent jobs ka pichhla chapter). (4) **Version field (optimistic)**: [[updateOne({ _id, version:3 }, { $set, $inc:{ version:1 } })]], matched 0 = takraav, retry.`,
    `**Mongo vs PostgreSQL transactions:** **PostgreSQL me har statement transaction ka hissa ban sakta, tooling poori, lambi transactions ka tajurba**; **Mongo me multi-document transaction baad me aaya (4.0+), replica set zaroori, aur design se bachne ki salah.** **Bahut transaction wala (paisa, inventory) kaam hai to PostgreSQL ki taraf jhukao** (aakhri topic).`,
    `**Galtiyan:** (1) **Standalone server par transaction ki koshish.** (2) **Operation me {session} bhoolna.** (3) **Callback me email/payment (retry me dohra).** (4) **Lambi/bahut badi transaction.** (5) **Har kaam ko transaction me daalna (ek document atomic hai).** (6) **Retry na likhna (manual me).** (7) **Transaction ke andar blocking network call.** (8) **Write conflict par error ko seedha user ko dena.**`
  ],
  code:{demo:false, src:`// SAB docs ke hisaab se; maine asli MongoDB server par NAHI chalaya (download 403): verify karo
const session = client.startSession();
try {
  await session.withTransaction(async () => {
    await accounts.updateOne({ _id:'A' }, { $inc:{ bal:-100 } }, { session });   // { session } zaroori
    await accounts.updateOne({ _id:'B' }, { $inc:{ bal: 100 } }, { session });
  }, { readConcern:{ level:'snapshot' }, writeConcern:{ w:'majority' } });
  // fail ho to poora abort; TransientTransactionError par driver khud dobara chalata
} finally {
  await session.endSession();
}

// Optimistic (version field) -- transaction ke bina
const r = await db.collection('docs').updateOne({ _id:1, version:3 }, { $set:{ text:'new' }, $inc:{ version:1 } });
if (r.matchedCount === 0) { /* kisi aur ne badla: dobara padho aur retry */ }

// Local replica set (dev): mongod --replSet rs0   phir mongosh me  rs.initiate()`, note:'Is page ka koi output maine chalaya nahi (asli MongoDB server sandbox me download nahi hua, 403). Sab baatein docs ke hisaab se: replica set ki shart, time limit, concerns, API ke naam verify karo.'},
  mistakes:[
    `**Transaction ke andar kisi operation me { session } dena bhool jana.** Wo operation transaction ke bahar chalta hai aur rollback me nahi aata.`,
    `**withTransaction ke callback me email ya payment API call karna.** Takraav par driver callback dobara chalata hai, to side-effect kai baar ho sakta hai.`],
  quiz:[
    {q:`Mongo me transaction ki zarurat kam kyu?`, a:`**Ek document par update atomic** hota, isliye jo saath badalna ho use ek document me rakho (embed). Multi-document transaction tabhi jab sach me alag documents (do accounts).`},
    {q:`Transactions ke liye kya chahiye?`, a:`**Replica set (ya sharded cluster)**, standalone server par nahi (verify karo). Local dev me ek-node replica set ya Atlas.`}],
  recap:`Ek document atomic, isliye embed. Multi-document transaction = replica set + session. withTransaction (retry khud). { session } har operation me. Seemayein (time, conflict). Vikalp: embed, atomic operator, saga, version field. PostgreSQL se tulna. Sab verify karo.`,
  can:[`Pehchan sakte ho ki transaction sach me chahiye ya embed/atomic operator se kaam chalega.`, `withTransaction ka sahi structure aur uske jaal samjhte ho.`]},

{ i:8, slug:'change-streams-watch-real-time-notifications-on-collection-changes', icon:'activity', title:'Change streams — watch() — real-time notifications on collection changes',
  hook:`Soch: Swiggy me **order ka status badla (accepted -> picked)** aur **usi pal customer ki screen** par update. Har second database se puchhna (polling) bekaar; **change stream** me **database khud batata** "ye document badla". **[[collection.watch()]]** se. **Replica set zaroori**, aur **asli server nahi chala**, isliye sab **docs ke hisaab se, verify karo.**`,
  points:[
    `**Kya hai:** **collection/database/poore cluster ke badlav (insert, update, replace, delete) ki live stream.** [[const stream = db.collection('orders').watch(); stream.on('change', (e) => ...)]] ya [[for await (const e of stream) {...}]]. **Peeche oplog (replica set ka badlav-log)** padhta. **Isliye replica set ya sharded cluster zaroori** (standalone par nahi, verify karo).`,
    `**Event kaisa (docs; verify karo):** [[{ _id:<resume token>, operationType:'update', ns:{ db, coll }, documentKey:{ _id }, updateDescription:{ updatedFields:{ status:'picked' }, removedFields:[] } }]]. **[[operationType]]:** insert / update / replace / delete (aur drop, invalidate). **[[fullDocument]] insert me aata**, **update me default nahi**: [[watch([], { fullDocument:'updateLookup' })]] se **badla hua poora document** (ek extra read).`,
    `**Filter (pipeline):** [[watch([ { $match:{ 'fullDocument.status':'paid' } } ])]] ya [[$match:{ operationType:'insert' }]]. **Server par hi chhantna**, bekaar events network par nahi. **Allowed stages: $match, $project, $addFields, $replaceRoot, $redact** (docs; verify karo).`,
    `**Resume token (tootne par wahin se):** **har event ke saath [[_id]] = resume token.** **Connection tootne par** [[watch([], { resumeAfter:token })]] se **jahan chhoda wahin se.** **Token kahin rakho (database/Redis)** apne **consumer ki progress** ki tarah. **Seema: oplog me wo waqt maujood hona chahiye** (oplog size/purani entries hatne par resume fail, verify karo).`,
    `**Real-time use-cases:** (1) **Live notifications** (order/payment status). (2) **Cache invalidation** (database badle to Redis ka cache hatao; cache invalidation ka agla chapter). (3) **Search/analytics me sync** (database -> Elasticsearch/Atlas). (4) **Audit log.** (5) **Microservices ko event** (outbox jaisa soch). **Polling ke mukable: kam load, turant, par thoda infra.**`,
    `**Browser tak kaise pahunche:** **change stream ko seedha browser par nahi.** **Server (Node) change stream sunta -> WebSocket/Server-Sent Events/Socket.io se clients ko** (backend ke real-time chapters). **Authorization:** **har user ko sirf apna dikhao** (server par filter).`,
    `**Mongoose me:** [[Order.watch().on('change', ...)]] (verify karo). **Connection ek, listener kai**: **har client ke liye alag change stream mat** (cluster par bojh); **ek stream sunkar aage baantna.**`,
    `**Reliability ke sawal:** **at-least-once soch:** **resume ke baad ek event dohra aa sakta**, isliye **handler idempotent** ho (idempotent jobs ka pichhla chapter). **Order:** **ek document ke events ka kram theek** (docs; verify karo). **Bahut tezi se badlav** wali collection par consumer peeche reh sakta.`,
    `**PostgreSQL ka tulna:** **LISTEN/NOTIFY** (halka, payload chhota, miss ho sakta), **logical replication/CDC** (**pichhle chapter me wal_level=logical dekha**, Debezium jaise tool). **Mongo me ye built-in aur aasan** (change streams).`,
    `**Galtiyan:** (1) **Standalone server par chalane ki koshish.** (2) **Resume token na sambhalna (restart par events kho jaate).** (3) **Handler idempotent na hona.** (4) **Har client ke liye alag stream.** (5) **fullDocument update me maan lena.** (6) **Poori collection ke bekaar events bina $match.** (7) **Sab kuch browser tak seedha.** (8) **Bhaari kaam handler me (stream peeche).**`
  ],
  code:{demo:false, src:`// SAB docs ke hisaab se; maine asli MongoDB server par NAHI chalaya (download 403, replica set bhi chahiye): verify karo
const orders = client.db('shop').collection('orders');

const stream = orders.watch(
  [ { $match:{ operationType:{ $in:['insert','update'] } } } ],     // server par chhanto
  { fullDocument:'updateLookup' }                                    // update me poora document
);

let token = await loadTokenFromStore();                              // pichhli progress (database/Redis se)
const resumable = orders.watch([], token ? { resumeAfter: token } : {});
for await (const e of resumable) {
  await handle(e);                      // idempotent hona chahiye (event dohra aa sakta)
  await saveToken(e._id);               // resume token yaad rakho
}
// e = { _id:<token>, operationType:'update', documentKey:{ _id }, updateDescription:{ updatedFields:{ status:'picked' } } }`, note:'Is page ka koi output maine chalaya nahi (asli server aur replica set sandbox me nahi). Event ka shape, options aur seemayein docs ke hisaab se: verify karo.'},
  mistakes:[
    `**Resume token ko kahin save na karna.** App restart ya connection toote to beech ke events kho jaate hain; har event ke baad token store karo.`,
    `**Handler ko idempotent na banana.** Resume ke baad ek event dobara aa sakta hai; usse dohra kaam (do baar email) ho jata hai.`],
  quiz:[
    {q:`Change stream polling se behtar kyu?`, a:`Database **khud turant batata** (oplog se), bar-bar puchhna nahi. Replica set zaroori; resume token se tootne par wahin se.`},
    {q:`update event me poora document kaise milta?`, a:`**fullDocument:'updateLookup'** option se (ek extra read). Default me update me sirf updatedFields aata.`}],
  recap:`watch() = badlav ki live stream (oplog, replica set). Event shape (operationType, documentKey, updateDescription), fullDocument updateLookup. $match filter. Resume token. Use-cases (notification, cache, sync). Server se WebSocket tak. At-least-once, idempotent handler. PostgreSQL LISTEN/NOTIFY, CDC.`,
  can:[`Change streams kab aur kyu (polling ke bajaye) ye bata sakte ho.`, `Resume token aur idempotent handler ki zarurat samajhte ho.`]},
];

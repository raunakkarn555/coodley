// Stage 3.2 · Chapter c3-2-4 (MongoDB Advanced & Production) · topics 0-6
module.exports = [
{ i:0, slug:'mongodb-data-modeling-embed-vs-reference', icon:'blocks', title:'Data modeling — embed ya reference',
  hook:`Tiffin me roti-sabzi saath (embed); par poora ration ghar par alag rakhte ho (reference).`,
  points:[
    `**Query ke hisaab se** design karo.`,
    `**Embed:** saath padha jaata, thoda aur seemit.`,
    `**Reference:** bada, badhta, ya alag se chahiye.`,
    `**Document seema 16 MB.**`,
    `**Duplicate** rakhoge to update ki zimmedari.`,
    `**[[$lookup]]** se jodna mumkin, par baar-baar mehenga.`,
    `**One-to-few** embed; **one-to-squillions** reference.`,
    `**Snapshot:** order me us waqt ka daam rakho.`],
  code:{demo:false, src:`// embed: order ke items saath hi padhe jaate hain
db.orders.insertOne({
  _id: 101,
  customerId: 7,                                   // reference
  items: [ { naam: "chai", daam: 20, qty: 2 } ]    // embed + daam ka snapshot
})
db.customers.insertOne({ _id: 7, naam: "Asha" })

db.orders.aggregate([
  { $match: { _id: 101 } },
  { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "customer" } },
  { $unwind: "$customer" }
])`, note:`Chai ka daam kal badle to purane order me purana hi rehna chahiye.`},
  mistakes:[
    `SQL jaisa har cheez alag karke har jagah [[$lookup]].`,
    `Anant badhta array embed karna.`],
  quiz:[
    {q:`Post ke lakhon likes?`, a:`Alag collection (**reference**).`},
    {q:`Document ki seema?`, a:`**16 MB**.`}],
  recap:`Access pattern se embed ya reference.`,
  can:[`Schema ka faisla samjha sakte ho.`, `$lookup use kar sakte ho.`]},

{ i:1, slug:'mongodb-schema-validation-jsonschema', icon:'shield', title:'Schema validation — database par niyam ($jsonSchema)',
  hook:`Gate par guard: bina ID ke andar nahi. Validation galat document ko darwaze par rokta hai.`,
  points:[
    `**Collection par validator** lagta hai.`,
    `**[[$jsonSchema]]:** required, bsonType, min.`,
    `**Galat insert** error deta hai.`,
    `**[[collMod]]** se baad me jodo.`,
    `**[[validationLevel]]** purane data ke liye.`,
    `**App validation** bhi rakho; dono.`,
    `**Unique** ke liye index, schema nahi.`,
    `**Mongoose schema** sirf us app tak; database validator sab par.`],
  code:{demo:false, src:`db.createCollection("students", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["naam", "umar"],
      properties: {
        naam: { bsonType: "string", minLength: 1 },
        umar: { bsonType: "number", minimum: 5, maximum: 100 }
      }
    }
  }
})

db.students.insertOne({ naam: "Asha", umar: 20 })    // ok
db.students.insertOne({ naam: "Ravi", umar: "20" })  // error: document failed validation`, note:`Error ke details me likha hota hai kaunsa niyam toota.`},
  mistakes:[
    `Sirf app par bharosa.`,
    `Purane data ko jaanche bina sakht niyam lagana.`],
  quiz:[
    {q:`Required fields kis se?`, a:`[[required]] list.`},
    {q:`[["20"]] number maana jaayega?`, a:`**Nahi**.`}],
  recap:`$jsonSchema se database par niyam.`,
  can:[`Validator likh sakte ho.`, `Validation error padh sakte ho.`]},

{ i:2, slug:'mongodb-aggregation-advanced-facet-window', icon:'trend', title:'Aggregation aage — $facet, $bucket, window functions',
  hook:`Ek hi jaanch ke khoon se kai report. [[$facet]] ek data par kai raaste ek saath chalata hai.`,
  points:[
    `**[[$facet]]:** ek input, kai pipelines.`,
    `**Dashboard:** ginti aur page ek query me.`,
    `**[[$bucket]]:** range me baantna.`,
    `**[[$setWindowFields]]:** rank, running total.`,
    `**[[$match]] sabse pehle** taaki index lage.`,
    `**[[$merge]] / [[$out]]** nateeja collection me.`,
    `**Memory seema** ka dhyan; [[allowDiskUse]].`,
    `**Ek-ek stage** jodkar jaancho.`],
  code:{demo:false, src:`db.sales.insertMany([
  { city: "Pune", day: 1, amount: 100 }, { city: "Pune", day: 2, amount: 50 },
  { city: "Delhi", day: 1, amount: 700 }
])

db.sales.aggregate([
  { $facet: {
      total: [ { $group: { _id: null, sum: { $sum: "$amount" } } } ],
      slabs: [ { $bucket: { groupBy: "$amount", boundaries: [0, 100, 500, 1000], output: { n: { $sum: 1 } } } } ]
  } }
])

db.sales.aggregate([
  { $setWindowFields: {
      partitionBy: "$city",
      sortBy: { day: 1 },
      output: { chaltaJod: { $sum: "$amount", window: { documents: ["unbounded", "current"] } } }
  } }
])`, note:`[[$bucket]] me neeche ki seema shaamil, upar ki nahi: 100 doosre khaane me jaata hai.`},
  mistakes:[
    `[[$match]] ko pipeline ke aakhir me rakhna.`,
    `[[$facet]] ke andar index ki ummeed.`],
  quiz:[
    {q:`Running total kis se?`, a:`[[$setWindowFields]].`},
    {q:`[[$facet]] ka faayda?`, a:`Ek query me **kai summaries**.`}],
  recap:`facet, bucket, window; match pehle.`,
  can:[`Dashboard query likh sakte ho.`, `Running total nikaal sakte ho.`]},

{ i:3, slug:'mongodb-replica-sets', icon:'repeat', title:'Replica set — copies, failover aur write concern',
  hook:`Zaroori kaagaz ki teen copy teen jagah; ek jal jaaye to kaam nahi rukta.`,
  points:[
    `**Replica set:** wahi data kai server par.`,
    `**Primary** writes leta hai; **secondaries** copy.`,
    `**Primary gire** to chunav se naya.`,
    `**Aam taur par teen** members.`,
    `**[[writeConcern: majority]]** bahumat tak pahunche.`,
    `**Secondary se padha** data thoda purana ho sakta hai.`,
    `**Transactions** ko replica set chahiye.`,
    `**Replica backup nahi**: galat delete bhi copy hota hai.`],
  code:{demo:false, src:`// teen members wale set ki jhalak (mongosh)
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo1:27017" },
    { _id: 1, host: "mongo2:27017" },
    { _id: 2, host: "mongo3:27017" }
  ]
})
rs.status()

db.orders.insertOne({ amount: 100 }, { writeConcern: { w: "majority" } })

// connection string
// mongodb://mongo1,mongo2,mongo3/school?replicaSet=rs0`, note:`Atlas me replica set pehle se hota hai.`},
  mistakes:[
    `Replica ko backup samajhna.`,
    `Secondary se padhkar turant wahi data milne ki ummeed.`],
  quiz:[
    {q:`Writes kaun leta hai?`, a:`**Primary**.`},
    {q:`Galti se sab delete ho jaaye to replica bachayega?`, a:`**Nahi**; backup chahiye.`}],
  recap:`Primary, secondary, failover, majority.`,
  can:[`Replica set samjha sakte ho.`, `Write concern chun sakte ho.`]},

{ i:4, slug:'mongodb-sharding-shard-key', icon:'columns', title:'Sharding — data ko kai server par baantna',
  hook:`Ek almari bhar gayi to naam ke akshar se kai almariyan. Galat baantoge to ek hi thasa-thas.`,
  points:[
    `**Sharding:** data ke tukde alag servers par.`,
    `**[[mongos]]** sahi shard tak bhejta hai.`,
    `**Shard key** tay karti hai kaun kahan.`,
    `**Achhi key:** kai alag values, barabar bikhar.`,
    `**Query me key** ho to ek shard; warna sab.`,
    `**Badhti key** (time) ek shard par bojh; hashed socho.`,
    `**Har shard** khud replica set.`,
    `**Zaroorat se pehle mat karo**; index aur bade server pehle.`],
  code:{demo:false, src:`// sharded cluster me (mongos se juda mongosh)
sh.enableSharding("shop")
sh.shardCollection("shop.orders", { customerId: "hashed" })
sh.status()

db.orders.find({ customerId: 7 })      // ek shard
db.orders.find({ amount: { $gt: 500 } })  // saare shards`, note:`Ye commands akele local server par nahi chalte; sharded cluster chahiye.`},
  mistakes:[
    `[[boolean]] ya [[status]] jaisi kam values wali shard key.`,
    `Chhote data par sharding.`],
  quiz:[
    {q:`Query me shard key na ho to?`, a:`**Saare shards** se poochhna padta hai.`},
    {q:`Sharding aur replication?`, a:`Pehla **baantna**, doosra **copy**.`}],
  recap:`Shard key soch kar; pehle aasaan ilaaj.`,
  can:[`Sharding kab, bata sakte ho.`, `Shard key parakh sakte ho.`]},

{ i:5, slug:'mongodb-security-injection-auth', icon:'lock', title:'Security — auth, least privilege aur NoSQL injection',
  hook:`Ghar ka darwaza khula chhodna aur phir chori par hairaan hona: khula database wahi hai.`,
  points:[
    `**Authentication chalu** rakho.`,
    `**App ko sirf zaroori role.**`,
    `**Network:** sirf bharose wale IP.`,
    `**TLS** se judo.`,
    `**Injection:** body me [[{ "$ne": null }]] password ki jagah.`,
    `**Input ka type jaancho** (zod).`,
    `**Password hash** karo.`,
    `**[[$where]]** aur user ka diya JavaScript mat chalao.`],
  code:{demo:false, src:`// mongosh: seemit user
use school
db.createUser({ user: "app", pwd: passwordPrompt(), roles: [ { role: "readWrite", db: "school" } ] })

// Express me
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== "string" || typeof password !== "string") {
    return res.sendStatus(400);           // { "$ne": null } yahin ruk gaya
  }
  const user = await users.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.sendStatus(401);
  }
  res.json({ ok: true });
});`, note:`[[req.body]] ki har value object bhi ho sakti hai.`},
  mistakes:[
    `[[findOne({ email, password: req.body.password })]].`,
    `App ko admin user se jodna.`],
  quiz:[
    {q:`NoSQL injection kaise rukta hai?`, a:`Input ka **type jaanch** kar.`},
    {q:`App ko kaunsa role?`, a:`Sirf zaroorat bhar, jaise [[readWrite]] ek database par.`}],
  recap:`Auth, kam role, type check, hash.`,
  can:[`Injection pehchan sakte ho.`, `Seemit user bana sakte ho.`]},

{ i:6, slug:'mongodb-backup-monitoring-performance', icon:'activity', title:'Backup, monitoring aur dheemi query pakadna',
  hook:`Gaadi ki service: tel badalte ho, meter dekhte ho. Database bhi nazar maangta hai.`,
  points:[
    `**[[mongodump]] / [[mongorestore]]** ya Atlas backup.`,
    `**Restore test** karo.`,
    `**Profiler** dheemi queries likhta hai.`,
    `**[[explain("executionStats")]]** se jaancho.`,
    `**COLLSCAN** matlab index nahi laga.`,
    `**Dekhe gaye / lautaye documents** ka anupaat.`,
    `**Faltu index** writes dheema karte hain.`,
    `**Disk, memory, connections** par alert.`],
  code:{demo:false, src:`# backup aur wapas
mongodump --uri="mongodb://localhost:27017/school" --out=backup/
mongorestore --uri="mongodb://localhost:27017" backup/

// mongosh
db.setProfilingLevel(1, { slowms: 100 })
db.system.profile.find().sort({ ts: -1 }).limit(3)

db.students.find({ shehar: "Pune" }).explain("executionStats")
db.students.createIndex({ shehar: 1 })
db.students.find({ shehar: "Pune" }).explain("executionStats")
db.students.aggregate([ { $indexStats: {} } ])`, note:`Pehle explain me COLLSCAN, index ke baad IXSCAN dikhega.`},
  mistakes:[
    `Backup ka restore kabhi na aazmana.`,
    `Har field par index.`],
  quiz:[
    {q:`COLLSCAN ka matlab?`, a:`Poori collection **padhi** gayi.`},
    {q:`Profiler kisliye?`, a:`**Dheemi queries** dhoondhne.`}],
  recap:`Backup, restore test, profiler, explain.`,
  can:[`Dheemi query pakad kar sudhaar sakte ho.`, `Backup plan bana sakte ho.`]},
];

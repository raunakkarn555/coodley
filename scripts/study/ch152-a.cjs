// Stage 3.2 · Chapter c3-2-3 (MongoDB Bilkul Shuru Se) · topics 0-5
module.exports = [
{ i:0, slug:'mongodb-kya-hai-nosql-intro', icon:'box', title:'MongoDB aur NoSQL kya hai — document, collection',
  hook:`SQL register me har panne par tay khaane hain; MongoDB ek **file folder** jaisa hai jisme har mareez ka parcha apni zaroorat ke hisaab se hota hai.`,
  points:[
    `**NoSQL:** table ke alawa doosre dhanche.`,
    `**MongoDB** document database hai.`,
    `**Document** JSON jaisa object.`,
    `**Collection** documents ka group (SQL ki table jaisa).`,
    `**Database** me kai collections.`,
    `**[[_id]]** har document ki pehchaan; apne aap banta hai.`,
    `**Flexible schema**, par bina niyam ke gadbad.`,
    `**BSON:** andar ka binary roop, Date jaise types ke saath.`],
  code:{demo:false, src:`// ek document
{
  _id: ObjectId("..."),
  naam: "Asha",
  umar: 20,
  shehar: "Pune",
  skills: ["HTML", "CSS"],
  pata: { gali: "MG Road", pin: "411001" }
}

// SQL        -> MongoDB
// database   -> database
// table      -> collection
// row        -> document
// column     -> field`, note:`Array aur andar ka object ek hi document me reh sakte hain.`},
  mistakes:[
    `"Schema nahi" ka matlab "soch nahi" samajhna.`,
    `MongoDB ko har project ka jawab maan lena.`],
  quiz:[
    {q:`SQL ki row yahan?`, a:`**Document**.`},
    {q:`[[_id]] kisliye?`, a:`Document ki **anokhi pehchaan**.`}],
  recap:`Database, collection, document, field.`,
  can:[`MongoDB ka dhancha bata sakte ho.`, `SQL se tulna kar sakte ho.`]},

{ i:1, slug:'mongodb-setup-atlas-mongosh', icon:'monitor', title:'Setup — Atlas, local install, mongosh aur Compass',
  hook:`Ghar me chulha ho ya bahar ki rasoi kiraye par: database bhi apne computer par ya cloud par.`,
  points:[
    `**Atlas:** MongoDB ka cloud; free tier se shuru.`,
    `**Local:** Community Server ya Docker.`,
    `**[[mongosh]]** terminal shell.`,
    `**Compass** GUI.`,
    `**Connection string:** [[mongodb://]] ya [[mongodb+srv://]].`,
    `**Atlas me** user banao aur apna IP allow karo.`,
    `**Password** env me.`,
    `**[[use school]]**; pehla data daalne par database banta hai.`],
  code:{demo:false, src:`# Docker se local
docker run --name mongo -p 27017:27017 -d mongo

# judo
mongosh "mongodb://localhost:27017"

// mongosh ke andar
show dbs
use school
db.students.insertOne({ naam: "Asha" })
show collections
db.students.find()`, note:`[[show dbs]] me khaali database nahi dikhta.`},
  mistakes:[
    `Bina password wala database internet par khula chhodna.`,
    `[[0.0.0.0/0]] allow karke bhool jaana.`],
  quiz:[
    {q:`Terminal shell ka naam?`, a:`[[mongosh]].`},
    {q:`Database kab banta hai?`, a:`Jab usme **pehla data** jaaye.`}],
  recap:`Atlas ya local, mongosh, Compass, connection string.`,
  can:[`MongoDB se jud sakte ho.`, `Pehla document daal sakte ho.`]},

{ i:2, slug:'mongodb-find-projection-sort-limit', icon:'search', title:'Padhna — find, filter, projection, sort, skip, limit',
  hook:`Shaadi album me se "sirf Pune wali photos, nayi pehle, das hi". Yahi query hai.`,
  points:[
    `**[[find(filter)]]** matching documents.`,
    `**Khaali filter** [[{}]] sab.`,
    `**Projection:** kaunse fields chahiye.`,
    `**[[sort]]:** 1 badhta, -1 ghatta.`,
    `**[[limit]]** aur [[skip]] se pages.`,
    `**[[countDocuments]]** ginti.`,
    `**[[findOne]]** ek ya [[null]].`,
    `**Bade data me [[skip]] dheema**; aakhri id se aage badho.`],
  code:{demo:false, src:`db.students.insertMany([
  { naam: "Asha", umar: 20, shehar: "Pune" },
  { naam: "Ravi", umar: 22, shehar: "Jaipur" },
  { naam: "Meena", umar: 19, shehar: "Pune" }
])

db.students.find({ shehar: "Pune" })
db.students.find({ umar: { $gte: 20 } }, { naam: 1, _id: 0 })
db.students.find().sort({ umar: -1 }).limit(2)
db.students.find().sort({ _id: 1 }).skip(2).limit(2)
db.students.countDocuments({ shehar: "Pune" })
db.students.findOne({ naam: "Kabir" })   // null`, note:`Projection me [[_id]] apne aap aata hai; hatana ho to [[_id: 0]].`},
  mistakes:[
    `Bina [[sort]] ke order par bharosa.`,
    `Projection me 1 aur 0 milana ([[_id]] ke alawa).`],
  quiz:[
    {q:`Umar ke ulte kram me?`, a:`[[sort({ umar: -1 })]].`},
    {q:`Sirf naam chahiye?`, a:`[[{ naam: 1, _id: 0 }]].`}],
  recap:`find, projection, sort, skip, limit, count.`,
  can:[`Zaroorat ka data nikaal sakte ho.`, `Pagination laga sakte ho.`]},

{ i:3, slug:'mongodb-nested-documents-arrays-query', icon:'braces', title:'Andar ke document aur arrays par query — dot notation, $elemMatch',
  hook:`Dabbe ke andar dabba: "rasoi ke dabbe me masale wale dabbe ki haldi". Dot notation yahi raasta hai.`,
  points:[
    `**Dot notation:** [["pata.pin"]] (quotes me).`,
    `**Array me ek value:** [[{ skills: "CSS" }]].`,
    `**[[$all]]** sab values.`,
    `**[[$size]]** array ki lambai.`,
    `**[[$elemMatch]]:** ek hi element par saari shartein.`,
    `**[[$]] positional** se match hua element update.`,
    `**[[arrayFilters]]** kai elements ke liye.`,
    `**Array ko anant mat badhne do.**`],
  code:{demo:false, src:`db.orders.insertMany([
  { _id: 1, pata: { city: "Pune" }, items: [ { naam: "chai", qty: 1 }, { naam: "samosa", qty: 5 } ] },
  { _id: 2, pata: { city: "Delhi" }, items: [ { naam: "chai", qty: 6 } ] }
])

db.orders.find({ "pata.city": "Pune" })

// alag-alag elements shart poori kar sakte hain: _id 1 aur 2 dono
db.orders.find({ "items.naam": "chai", "items.qty": { $gt: 4 } })

// ek hi item chai ho AUR qty > 4: sirf _id 2
db.orders.find({ items: { $elemMatch: { naam: "chai", qty: { $gt: 4 } } } })

db.orders.updateOne({ _id: 1, "items.naam": "chai" }, { $inc: { "items.$.qty": 1 } })`, note:`Beech ki do queries ka fark interview me aksar poochha jaata hai.`},
  mistakes:[
    `[[$elemMatch]] ke bina ek element ki ummeed karna.`,
    `Dot wala naam quotes me na likhna.`],
  quiz:[
    {q:`[[$elemMatch]] kya pakka karta hai?`, a:`Shartein **ek hi element** par poori hon.`},
    {q:`Nested field kaise?`, a:`[["pata.city"]].`}],
  recap:`Dot, array match, $elemMatch, $.`,
  can:[`Nested data query kar sakte ho.`, `Array ka element update kar sakte ho.`]},

{ i:4, slug:'mongodb-node-driver-connect', icon:'link', title:'Node.js se MongoDB jodna — official driver',
  hook:`Database godown hai, tumhara app dukaan. Driver wo gaadi hai jo saaman laati-le jaati hai.`,
  points:[
    `**[[npm install mongodb]]**.`,
    `**Ek hi [[MongoClient]]** poore app me; wo pool rakhta hai.`,
    `**URI** env variable me.`,
    `**Sab calls async** hain.`,
    `**[[find]]** cursor deta hai; [[toArray]] ya loop.`,
    `**[[ObjectId]]:** URL ki string ko badlo, pehle jaancho.`,
    `**User input** seedha filter me mat daalo.`,
    `**Mongoose** iske upar schema deta hai.`],
  code:{demo:false, src:`// npm install mongodb      file: app.mjs
import { MongoClient, ObjectId } from 'mongodb';

const client = new MongoClient(process.env.MONGO_URL || 'mongodb://localhost:27017');

try {
  await client.connect();
  const students = client.db('school').collection('students');

  const { insertedId } = await students.insertOne({ naam: 'Asha', umar: 20 });
  console.log(await students.findOne({ _id: insertedId }));

  const id = insertedId.toString();             // URL se aisi string aati hai
  if (ObjectId.isValid(id)) {
    await students.updateOne({ _id: new ObjectId(id) }, { $set: { umar: 21 } });
  }

  for await (const s of students.find().limit(5)) console.log(s.naam, s.umar);
} finally {
  await client.close();
}`, note:`Server me har request par [[connect]] aur [[close]] mat karo.`},
  mistakes:[
    `String id se seedha [[_id]] match karna.`,
    `Har request par naya client.`],
  quiz:[
    {q:`[[find]] kya lautata hai?`, a:`**Cursor**.`},
    {q:`URL ki id ka kya?`, a:`[[new ObjectId(id)]], jaanch ke baad.`}],
  recap:`Ek client, async, ObjectId, cursor.`,
  can:[`Node se CRUD kar sakte ho.`, `ObjectId sahi sambhal sakte ho.`]},

{ i:5, slug:'mongodb-project-blog-database', icon:'target', title:'Project: Blog database — posts, comments aur reports',
  hook:`Ab apni chhoti library: likho, dhoondho, gino.`,
  points:[
    `**Collections:** users, posts.`,
    `**Comments** thode hon to post ke andar.`,
    `**Tags** array.`,
    `**Unique index** email par.`,
    `**CRUD** poora.`,
    `**Aggregation** se tag ki ginti.`,
    `**Sort ke liye index.**`,
    `**Baad me** API (Express) se jodo.`],
  code:{demo:false, src:`db.users.createIndex({ email: 1 }, { unique: true })
db.users.insertOne({ _id: 1, naam: "Asha", email: "asha@example.com" })

db.posts.insertMany([
  { author: 1, title: "Mongo seekha", tags: ["mongodb", "db"], comments: [], createdAt: new Date() },
  { author: 1, title: "SQL bhi", tags: ["sql", "db"], comments: [], createdAt: new Date() }
])

db.posts.updateOne(
  { title: "Mongo seekha" },
  { $push: { comments: { by: "Ravi", text: "Badhiya", at: new Date() } } }
)

db.posts.createIndex({ createdAt: -1 })
db.posts.find().sort({ createdAt: -1 }).limit(10)

db.posts.aggregate([
  { $unwind: "$tags" },
  { $group: { _id: "$tags", ginti: { $sum: 1 } } },
  { $sort: { ginti: -1, _id: 1 } }
])`, note:`Comments hazaaron ho sakte hon to unki alag collection rakho.`},
  mistakes:[
    `Har cheez ek hi document me.`,
    `Email par unique index na lagana.`],
  quiz:[
    {q:`[[$unwind]] kya karta hai?`, a:`Array ke har element ka **alag document**.`},
    {q:`Comments alag kab?`, a:`Jab unki **seema na ho**.`}],
  recap:`Design, CRUD, index, aggregation.`,
  can:[`Chhota MongoDB database bana sakte ho.`, `Aggregation se report nikaal sakte ho.`]},
];

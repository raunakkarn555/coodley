// Stage 2.2 · Chapter c2-2-3 · topics 4-7
module.exports = [
{ i:4, slug:'openapi-swagger-docs', icon:'book', title:'OpenAPI/Swagger — spec, swagger-ui-express, swagger-jsdoc',
  hook:`Naya gadget kharidte ho to saath me **manual** aata hai: kaun sa button kya karta hai. API ka bhi ek manual chahiye, warna frontend wala **andaza** lagata rehta. **OpenAPI** us manual ka **mashin-padhne laayak format** hai, aur **Swagger UI** use **khoobsurat page** bana deta jaha se **seedha try** bhi kar sakte.`,
  points:[
    `**OpenAPI kya hai:** API ko **describe** karne ka **standard format** (JSON ya YAML). Isme likhte: kaun se **paths**, kaun sa **method**, kya **parameters**, kya **request body**, kya **responses** (200, 404...). Pehle ise **Swagger spec** kehte the; ab **OpenAPI** naam (**verify karo** latest version, aam taur par 3.0/3.1).`,
    `**Swagger UI:** spec ko **browser page** me badalta: har endpoint ki list, **"Try it out"** button, **sample response.** Frontend wale, tester, partner **bina code padhe** API samajh lete. Docs **kabhi purane** nahi hote **agar spec code ke saath** update ho.`,
    `**Spec ka dhaancha:** [[openapi: 3.0.3]], [[info]] (title, version), [[paths]] (har route), [[components.schemas]] (dobara use hone wale models, jaise [[User]]). **Reuse** ke liye [[$ref: '#/components/schemas/User']].`,
    `**swagger-ui-express:** Express me **ek line** me docs page: [[app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec))]]. Spec ek **JS object ya JSON/YAML file** ho sakti. [[/docs]] kholte hi UI.`,
    `**swagger-jsdoc:** spec **alag file** me likhne ki jagah **route ke upar comment** (JSDoc, [[@openapi]] tag) me likho; library comments se **spec jodti.** **Fayda:** spec **code ke paas**, bhoolna kam. **Nuksan:** comments **lambe aur YAML ki indentation** nazuk.`,
    `**Do tareeke (design):** **Code-first** (code/comments se spec banao) ya **Spec-first/design-first** (pehle spec likho, phir uske hisab se code; spec se **client SDK aur mock server** bhi ban sakte). Bade team me **spec-first** achha, chhote me code-first.`,
    `**Sirf docs nahi, jaanch bhi:** spec se **request validate**, **client code generate**, **contract test** kar sakte. Pichhle chapter ke zod se bhi spec nikal sakte (tools hain, **verify karo**). **Spec ko source of truth** banao.`,
    `**Suraksha ka dhyan:** **production me docs public** karna sochkar karo. **Andar ke endpoints** na dikhao; **login ke peeche** ya sirf **dev/staging** me. Aur spec me **secret/asli token** kabhi mat likho; [[securitySchemes]] ([[bearerAuth]]) me sirf **tareeka** batao.`,
    `**Galtiyan:** (1) **Spec likh kar bhool jaana** (code badla, spec purani). (2) **Error responses (400/401/404) na likhna**, sirf 200. (3) **Docs production me khula** chhod dena. (4) **Har jagah schema copy** ([[$ref]] ka use na karna).`
  ],
  code:{demo:false, src:`const express = require('express');
const swaggerUi = require('swagger-ui-express');
const app = express();
app.use(express.json());

// OpenAPI spec (chhota sa)
const spec = {
  openapi: '3.0.3',
  info: { title: 'Coodley Demo API', version: '1.0.0' },
  paths: {
    '/users/{id}': {
      get: {
        summary: 'Ek user lao',
        parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'integer' } }],
        responses: {
          200: { description: 'Mil gaya', content: { 'application/json': { schema: { $ref: '#/components/schemas/User' } } } },
          404: { description: 'User nahi mila' },
        },
      },
    },
  },
  components: {
    schemas: {
      User: { type: 'object', properties: { id: { type: 'integer' }, name: { type: 'string' } } },
    },
  },
};

app.get('/users/:id', (req, res) => {
  const id = Number(req.params.id);
  if (id !== 1) return res.status(404).json({ error: 'nahi mila' });
  res.json({ id, name: 'Asha' });
});

app.get('/openapi.json', (req, res) => res.json(spec));            // raw spec
app.use('/docs', swaggerUi.serve, swaggerUi.setup(spec));          // khoobsurat page: /docs
app.listen(3000);`, note:`Spec ek object hai. swagger-ui-express use /docs par page bana deta. Same spec /openapi.json par bhi do taaki tools use padh sakein.`},
  mistakes:[
    `**Spec likh kar bhool jaana.** Code badla par spec purani, docs jhoothe; spec ko code ke paas ya build/test se jodo.`,
    `**Sirf 200 response likhna.** 400, 401, 404 bhi likho, warna client ko error ka shape pata nahi.`],
  quiz:[
    {q:`OpenAPI aur Swagger UI me kya fark hai?`, a:`**OpenAPI** API ko describe karne ka **standard format (spec)** hai. **Swagger UI** us spec ko **browser page** me dikhata aur "Try it out" deta hai.`},
    {q:`swagger-jsdoc ka fayda aur nuksan kya hai?`, a:`**Fayda:** spec **route ke upar comments** me, code ke paas, to purani hone ka khatra kam. **Nuksan:** comments lambe aur **YAML indentation** nazuk.`}],
  recap:`OpenAPI API ka standard manual (paths, params, responses, schemas). Swagger UI use browser page banata, swagger-ui-express se /docs. swagger-jsdoc comments se spec banata. Code-first ya spec-first. Production me docs sambhal kar kholo, error responses bhi likho, spec ko source of truth rakho.`,
  can:[`Ek Express API par swagger-ui-express se /docs page laga sakte ho.`, `Code-first aur spec-first ka farak samjha sakte ho.`]},

{ i:5, slug:'webhooks-receive-verify-signature', icon:'zap', title:'Webhooks — receive HTTP POST from external services, verify signature',
  hook:`Courier wala **bar-bar poochhta** nahi ki "parcel aaya?"; **parcel aate hi tumhe call** karta hai. **Webhook** wahi hai: bahar ki service (payment, GitHub) **jab kuch hota** hai to **tumhare URL par khud POST** bhejti. Tum **baar-baar poochhte (polling)** nahi. Par **koi bhi tumhare URL par jhoothi POST** bhej sakta, isliye **signature jaanchna** zaroori.`,
  points:[
    `**Webhook kya hai:** **ulti API.** Normal API me **tum** unse mangte. Webhook me **wo tumhe** bhejte: tumhara diya **URL** par **HTTP POST** (jaise [[/webhooks/payment]]). **Eg:** payment ho gaya, GitHub par push hua, email bounce hui.`,
    `**Polling vs webhook:** polling me **har minute poochho** (bekaar calls, deri). Webhook **turant** aur **sasta.** Par tumhara server **bahar se pahunchne laayak** (public URL) hona chahiye; local par **tunnel** (ngrok jaise) lagta.`,
    `**Turant 2xx lautao:** provider **jaldi jawab** chahta. Bhaari kaam (email, DB) **turant mat karo**: **event ko queue** me daalo (aage BullMQ), aur **200 turant** do. **Der** hui to provider **dobara bhejta** (retry).`,
    `**Retry aur idempotency:** provider **fail par kai baar** bhejta, to **same event dobara** aa sakta. Har event ka **id** hota; use **save** karke **dohra kaam roko** (idempotent). Nahi to **customer ko do baar** paisa/mail ja sakta.`,
    `**Signature kyun:** tumhara URL **koi bhi jaan** sakta. **Jhoothi POST** ("payment ho gaya!") se koi **free me cheez** le sakta. Isliye provider **signature header** bhejta: **secret + body** ka **HMAC**. Tum **wahi nikaal kar milate.**`,
    `**HMAC verify ka tareeka:** [[crypto.createHmac('sha256', secret).update(rawBody).digest('hex')]] nikalo aur header se **milao.** **Compare** ke liye [[crypto.timingSafeEqual]] (simple [[===]] **timing attack** ka darr). Kuch providers **timestamp** bhi jodte ki **purana event** na chale (replay roko).`,
    `**Raw body zaroori (bada jaal):** signature **bilkul wahi bytes** par bana jo bheje gaye. Agar [[express.json()]] ne **parse kar diya**, to **dobara stringify** karne par **spacing badal** sakti aur **match nahi hota.** Isliye webhook route par **[[express.raw({ type: 'application/json' })]]** lagao aur [[req.body]] **Buffer** lo.`,
    `**Provider ke apne rules:** Stripe, GitHub, Razorpay sabka **header naam aur tareeka alag** (kuch **apni library** deti, jaise [[stripe.webhooks.constructEvent]]). Jo provider use karo **uske docs dekho**, **verify karo.** Neeche **common HMAC** ka namuna.`,
    `**Galtiyan:** (1) **Signature jaanchna hi nahi.** (2) **JSON parse ke baad verify** (raw body kho gayi). (3) **Seedha [[===]] se compare.** (4) **Bhaari kaam jawab se pehle** (timeout, retry). (5) **Idempotency na rakhna** (double processing).`
  ],
  code:{demo:false, src:`const express = require('express');
const crypto = require('crypto');
const app = express();

const SECRET = process.env.WEBHOOK_SECRET || 'demo-secret';
const seen = new Set();                                    // dekhe hue event id (demo; asal me DB)

// Raw body chahiye, isliye express.json() yahan nahi
app.post('/webhooks/payment', express.raw({ type: 'application/json' }), (req, res) => {
  const sent = req.get('x-signature') || '';
  const expected = crypto.createHmac('sha256', SECRET).update(req.body).digest('hex');

  const a = Buffer.from(sent);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ error: 'signature galat' });
  }

  const event = JSON.parse(req.body.toString());           // ab bharosa kar ke parse
  if (seen.has(event.id)) return res.json({ ok: true, duplicate: true });   // idempotent
  seen.add(event.id);

  // Bhaari kaam queue me daalo (aage BullMQ), turant 200 do
  console.log('event aaya:', event.type);
  res.json({ ok: true });
});
app.listen(3000);
// Bhejne wala: sig = HMAC-SHA256(secret, body) hex me, header x-signature me`, note:`Raw body par HMAC nikala, timingSafeEqual se mila, event id se duplicate roka, turant 200.`},
  mistakes:[
    `**Signature jaanchna hi nahi.** URL jaan ke koi jhoothi "payment ho gaya" bhej sakta; hamesha HMAC verify karo.`,
    `**express.json() ke baad verify.** Raw bytes kho jaate, signature match nahi hota; webhook route par express.raw() lagao.`],
  quiz:[
    {q:`Webhook me raw body kyun chahiye?`, a:`Signature **bilkul usi bytes** par bana hota. [[express.json()]] ke parse/stringify se **spacing badal** sakti aur HMAC **match nahi** karega. Isliye [[express.raw()]] se Buffer lo.`},
    {q:`Webhook handler idempotent kyun hona chahiye?`, a:`Provider **fail par kai baar retry** karta, to **same event dobara** aa sakta. **Event id save** karke dohra kaam roko, warna paisa/mail **do baar** jaa sakta.`}],
  recap:`Webhook me bahar ki service tumhare URL par POST bhejti (polling ki jagah). Turant 2xx do, bhaari kaam queue me. Signature (secret + raw body ka HMAC) timingSafeEqual se jaancho, raw body ke liye express.raw. Retry ke liye event id se idempotency. Provider ke docs verify karo.`,
  can:[`Ek Express webhook route par HMAC signature surakshit tarike se jaanch sakte ho.`, `Raw body, retry aur idempotency ki zaroorat samjha sakte ho.`]},

{ i:6, slug:'file-uploads-multer', icon:'package', title:'File uploads — multer middleware, diskStorage, memoryStorage, fileFilter, limits',
  hook:`Dak ghar me **parcel** aata hai: **tool (tarazu)** se **wazan**, **dibba check** ki andar kya, aur **bahut bhaari** ho to **wapas.** File upload bhi aisa hi: **multer** wo **dak-wala** hai jo **aate hue file ko sambhalta**, jaanchta (type, size), aur **rakhta** (disk ya memory). Bina jaanch ke upload **sabse khatarnaak** dwaar hai.`,
  points:[
    `**File kaise aati hai:** normal JSON me file nahi jaati; browser **[[multipart/form-data]]** me bhejta (text fields + file ke tukde). [[express.json()]] ise **nahi padhta.** Isliye **multer** (multipart parser middleware).`,
    `**Basic upload:** [[const upload = multer({ dest: 'uploads/' })]]; [[app.post('/avatar', upload.single('avatar'), handler)]]. [[req.file]] me **file ki jaankari**, [[req.body]] me **baaki text fields.** Form field ka **naam** ([[avatar]]) route se **milna** chahiye.`,
    `**Ek ya kai file:** [[upload.single('f')]] (ek), [[upload.array('photos', 5)]] (kai, max 5, [[req.files]]), [[upload.fields([...])]] (alag naam ki). Sirf text fields chahiye to [[upload.none()]].`,
    `**diskStorage:** file **disk par** save, **naam/jagah tum tay** karo: [[destination]] aur [[filename]] functions. **Kabhi user ka diya naam seedha mat use karo** (path traversal, overwrite). **Random naam** (UUID) + **safe extension.**`,
    `**memoryStorage:** file **RAM me Buffer** ([[req.file.buffer]]). **Fayda:** seedha **S3/Cloudinary** par bhej sakte (disk nahi). **Nuksan:** **badi file RAM bhar** de, isliye **size limit zaroori.** Chhoti files (images) ke liye theek.`,
    `**limits (zaroori):** [[limits: { fileSize: 2 * 1024 * 1024, files: 3 }]]. Isse **badi file** par multer **error** deta ([[LIMIT_FILE_SIZE]]) aur **server bachta.** Ye **seema hamesha** lagao; nahi to koi **GB ki file** bhej kar server bhar de.`,
    `**fileFilter (jaanch):** [[fileFilter(req, file, cb)]] me **type** dekho: [[file.mimetype]] ([[image/png]]). **Par mimetype aur extension jhoothe** ho sakte (user bhejta). **Asli jaanch** file ke **pehle bytes (magic numbers)** padh kar ([[file-type]] jaisi library, **verify karo**). **.exe ko .png** naam dene se **bachao.**`,
    `**Error sambhalna:** multer ke error **alag type** ke hote ([[MulterError]]). Unhe **error middleware** me pakdo aur **400/413** do, **500 nahi.** Aur **uploaded file ko seedha public** mat serve karo (**script/HTML** chal sakta); **alag domain/storage** behtar.`,
    `**Galtiyan:** (1) **limits na lagana.** (2) **Sirf mimetype par bharosa.** (3) **User ka filename seedha disk par.** (4) **Upload folder ko seedha static serve** karna. (5) **Bade file memoryStorage me.** (6) **Error ko 500** banane dena.`
  ],
  code:{demo:false, src:`const express = require('express');
const multer = require('multer');
const crypto = require('crypto');
const path = require('path');
const fs = require('fs');

const app = express();
fs.mkdirSync('uploads', { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    // user ka naam nahi, random naam; extension bhi safe list se
    const ext = { 'image/png': '.png', 'image/jpeg': '.jpg' }[file.mimetype];
    cb(null, crypto.randomUUID() + ext);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 1024 * 1024, files: 1 },               // 1 MB, ek file
  fileFilter: (req, file, cb) => {
    const ok = ['image/png', 'image/jpeg'].includes(file.mimetype);
    cb(ok ? null : new Error('sirf png ya jpg'), ok);
  },
});

app.post('/avatar', upload.single('avatar'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'file do (field: avatar)' });
  res.status(201).json({ saved: req.file.filename, size: req.file.size, title: req.body.title });
});

// multer ke errors yahan
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) return res.status(413).json({ error: err.code });
  res.status(400).json({ error: err.message });
});
app.listen(3000);
// curl -F "avatar=@photo.png;type=image/png" -F "title=Meri photo" localhost:3000/avatar`, note:`Random naam, size limit 1MB, sirf png/jpg. Multer ke errors alag pakde. Mimetype ke saath asli jaanch (magic bytes) bhi karna behtar.`},
  mistakes:[
    `**limits na lagana.** Koi GB ki file bhej kar disk/RAM bhar de sakta; fileSize aur files ki seema hamesha rakho.`,
    `**Sirf mimetype par bharosa.** Wo user bhejta hai, jhootha ho sakta; pehle bytes (magic numbers) bhi jaancho aur naam khud tay karo.`],
  quiz:[
    {q:`diskStorage aur memoryStorage me kab kaun?`, a:`**diskStorage:** file seedha disk par, badi files ke liye theek. **memoryStorage:** file RAM me [[Buffer]], seedha S3/Cloudinary bhejne ke liye achha, par **size limit** zaroori warna RAM bhar jaaye.`},
    {q:`Upload me user ka diya filename seedha kyun nahi use karte?`, a:`**Path traversal** ([[../../x]]), **purani file overwrite**, ya galat extension ka khatra. **Random (UUID) naam** aur **safe extension** khud tay karo.`}],
  recap:`File multipart/form-data me aati, multer parse karta (single/array/fields). diskStorage disk par (naam khud tay), memoryStorage RAM Buffer. limits (fileSize, files) hamesha, fileFilter me type jaanch par mimetype jhootha ho sakta, magic bytes dekho. MulterError ko 400/413 do, upload folder seedha serve mat karo.`,
  can:[`Multer se surakshit single-file upload route bana sakte ho (limits, filter, random naam).`, `Disk aur memory storage ka farak aur khatre samjha sakte ho.`]},

{ i:7, slug:'file-storage-s3-cloudinary-presigned-urls', icon:'box', title:'File storage — AWS S3, Cloudinary, presigned URLs for direct upload',
  hook:`Dukaan me **saara maal gaadi me** rakhoge to gaadi **bhar** jayegi. Isliye **godown** (S3) kiraye par lete. Tumhare **server ki disk** bhi chhoti aur **mit sakti** (deploy par naya server = purani files gayab). Isliye **files bahar ke godown** me. Aur **customer seedha godown me** maal rakhe (presigned URL), tumhare server se **guzre bina**, to **tumhara kaam aur kharcha** dono kam.`,
  points:[
    `**Server disk par file kyun nahi:** (1) **deploy/restart** par disk **saaf** ho sakti (cloud me aam). (2) **Kai servers** ho to **file ek hi par.** (3) Disk **chhoti aur mehngi.** Isliye **object storage**: file ek **bahar ki jagah**, **URL se** milti, **kitne bhi server** use karein.`,
    `**AWS S3:** sabse aam **object storage.** **Bucket** (dabba) me **objects** (file + [[key]] jaise [[avatars/42.png]]). Bahut sasta, bharosemand. Doosre (Cloudflare R2, Backblaze, MinIO) **S3-jaise API** dete, to code kaafi **chalta** (**verify karo** apna provider).`,
    `**Cloudinary:** **image/video ke liye** khaas: upload ke saath **resize, crop, format badalna (webp), CDN** sab **URL se** ([[w_300,c_fill]]). **Faayda:** image kaam kam code me. **Nuksan:** **vendor par nirbhar**, bade scale par kharcha. S3 **general**, Cloudinary **media-focused.**`,
    `**Server se upload (seedha tareeka):** user -> **tumhara server (multer)** -> **S3.** **Nuksan:** file **tumhare server se guzarti**: bandwidth, memory, dhima. **Chhote files** ke liye theek.`,
    `**Presigned URL (direct upload):** server **ek khaas, thode samay ka URL** banata, jisme **permission signature me jadi** hoti ("is key par, 5 min ke liye, PUT"). **Client wo URL** par **seedha S3 me file** daalta. **Fayda:** file **tumhare server se nahi guzarti**; kharcha aur load **kam.**`,
    `**Presigned flow:** (1) client **server se** URL maangta ([[POST /uploads/sign]], file ka naam/type batata). (2) **Server jaanchta** (login, type, size seema) aur **URL banata** (chhota expiry, tay [[key]]). (3) Client **S3 par PUT** karta. (4) Client **server ko batata** "ho gaya" aur **key DB me save.** (**Key server tay kare**, client ka diya nahi.)`,
    `**Suraksha:** **bucket private** rakho (public nahi); download ke liye bhi **presigned GET** ya **CDN**. **Expiry chhota** (kuch minute). **Content-Type aur size** signature me bandho. **Access keys code/GitHub me kabhi nahi**; env me ya **IAM role** se. **CORS** bucket par client ki site ke liye.`,
    `**Offline sign (SDK ka kaam):** presigned URL **bina network** ke bhi **local par nikalta** (secret se hash); bas **S3 par PUT** par asli jaanch hoti. Neeche ka code **bina AWS account** URL banata. Asli code me [[region]], [[bucket]] aur **keys** sahi do (**verify karo** SDK version ke options).`,
    `**Galtiyan:** (1) **Server disk par files** rakhna. (2) **Bucket public** karna. (3) **Presigned me lamba expiry** ya **koi bhi key**. (4) **Keys code me** daalna. (5) **Upload ke baad key save na karna.** (6) **Size/type seema na lagana** (presigned par bhi).`
  ],
  code:{demo:false, src:`// npm i @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const crypto = require('crypto');

const s3 = new S3Client({
  region: 'ap-south-1',
  credentials: { accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'demo', secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'demo' },
});

// Server tay karta hai key aur seema; client sirf URL leta hai
async function makeUploadUrl(userId, contentType) {
  const allowed = { 'image/png': '.png', 'image/jpeg': '.jpg' };
  if (!allowed[contentType]) throw new Error('type allowed nahi');
  const key = 'avatars/' + userId + '/' + crypto.randomUUID() + allowed[contentType];

  const command = new PutObjectCommand({ Bucket: 'my-bucket', Key: key, ContentType: contentType });
  const url = await getSignedUrl(s3, command, { expiresIn: 300 });     // 5 minute
  return { url, key };
}

makeUploadUrl(42, 'image/png').then(({ url, key }) => {
  console.log('key:', key);
  console.log('url shuru:', url.slice(0, 70) + '...');
  // Client: fetch(url, { method: 'PUT', headers: { 'Content-Type': 'image/png' }, body: file })
  // Phir client server ko key bataye aur server use DB me save kare
});`, note:`Presigned URL local par bana (network nahi laga). Key server ne tay ki, expiry 5 minute, type allow-list se. Asli upload client S3 par PUT karke karta hai.`},
  mistakes:[
    `**Bucket ko public kar dena.** Koi bhi files padh/badal sakta; bucket private rakho aur presigned URL ya CDN se do.`,
    `**Presigned URL me lamba expiry ya client ki diya key.** Key aur seema server tay kare, expiry kuch minute ki ho.`],
  quiz:[
    {q:`Server disk par files kyun nahi rakhte?`, a:`Cloud me **deploy/restart par disk saaf** ho sakti, **kai servers me file ek par hi** hoti, aur disk chhoti/mehngi. **Object storage (S3)** me file bahar, URL se sab servers ko milti.`},
    {q:`Presigned URL se direct upload ka fayda kya hai?`, a:`Client **seedha S3 par** file bhejta, **tumhare server se guzarti nahi**: bandwidth, memory aur load kam. Server sirf **jaanch kar ke chhota expiry wala URL** banata.`}],
  recap:`Files server disk par nahi, object storage (S3, R2) me; Cloudinary image/video me resize/CDN ke saath. Server se upload simple par load badhta; presigned URL se client seedha upload karta, server jaanch kar thode samay ka URL deta aur key khud tay karta. Bucket private, keys env me, type/size seema, CORS.`,
  can:[`Samajha sakte ho ki files bahar storage me kyun aur S3 vs Cloudinary kab.`, `Presigned URL ka flow aur suraksha ke niyam bata sakte ho.`]},
];

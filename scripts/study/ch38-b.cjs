// Stage 2.5 · Chapter c2-5-6 · topics 4-7
module.exports = [
{ i:4, slug:'presigned-urls-for-upload-and-download', icon:'link', title:'Presigned URLs for upload and download',
  hook:`Hotel ke **cloakroom ki parchi** socho: **parchi dikhao, apna saaman lo**, par **sirf aaj raat tak, sirf apna saaman.** **Presigned URL wahi parchi** hai: **tumhara server "mohar" lagata**, aur **client us URL se seedha storage se** kaam karta. Yahan **asli me chala kar** dekha URL ke andar kya hota, kya bandhta aur **kya nahi bandhta.**`,
  points:[
    `**Kya hai:** storage ka normal URL + **query me signature** jo **"is key par, is kaam (PUT/GET), itne samay ke liye"** ki **ijazat saabit** karta. **Signature server ke secret key se** bana, **client ke paas secret nahi.** **Server tay kare kya allowed**, **client use kare.** Pichhla parichay [[file-storage-s3-cloudinary-presigned-urls]].`,
    `**Asli URL ke andar (chalaya):** [[X-Amz-Algorithm, X-Amz-Credential, X-Amz-Date, X-Amz-Expires, X-Amz-Signature, X-Amz-SignedHeaders]] (+ SDK ke checksum params). [[X-Amz-Expires=300]] = **300 s.** **Host** [[bkt.s3.ap-south-1.amazonaws.com]], **path** [[/a.png]] (key). **Signature me bandhta:** **method, bucket, key, expiry, signed headers.** **Key badlo to signature alag** (asli me [[a.png]] aur [[b.png]] ke signature **0dfef615... vs 19a0cb98...**). Isliye **key badal kar chalane par** S3 **403 SignatureDoesNotMatch** deta (SigV4 ka niyam; **verify**).`,
    `**Upload (PUT) banana:** [[getSignedUrl(s3, new PutObjectCommand({ Bucket, Key, ContentType: 'image/png' }), { expiresIn: 300 })]]. **Client:** [[fetch(url, { method: 'PUT', headers: { 'Content-Type': 'image/png' }, body: file })]]. **Server ke saath 3 niyam:** **key khud tay**, **chhota expiry**, **login jaanch** ke baad hi sign. **Browser se cross-origin PUT** ke liye **bucket par CORS** ([[AllowedMethods PUT]], [[AllowedOrigins]], [[AllowedHeaders]]; pichhla [[cors]]).`,
    `**Sabse zaroori chhupi baat (asli me dikhi):** **default SDK URL me [[X-Amz-SignedHeaders = host]] sirf.** Matlab [[ContentType]] **command me dene par bhi signature me NAHI bandha.** **Bandhne ke liye** [[signableHeaders: new Set(['content-type'])]] ([[SignedHeaders = content-type;host]]) aur [[content-length]] ke liye bhi (asli: [[content-length;content-type;host]]). **Warna client "image/png" ki ijazat par HTML bhej** sakta (S3 [[Content-Type]] wahi rakhta jo bheja). **Isliye upload ke baad bhi jaanch** (pichhla [[validation-mime-type-extension-magic-bytes-size-limits]]).`,
    `**Presigned PUT size nahi rokta:** asli me **5 MB file presigned PUT se chali gayi** (kisi seema ke bina; emulator par, **S3 docs me bhi PUT me seema nahi**, **verify karo**). **Seema chahiye to presigned POST:** @@createPresignedPost(s3, { Bucket, Key, Conditions: [['content-length-range', 1, 2097152], ['starts-with', '$Content-Type', 'image/']], Expires: 300 })@@. **Asli policy** me ye conditions dikhi, saath me [[key starts-with uploads/]], bucket, credential, date. **Client form-data** me [[fields]] + **file aakhir me** ([[file]] field last) bhejta; **S3 galat size/type par 403/400** deta (**verify**).`,
    `**Download (GET):** [[getSignedUrl(s3, new GetObjectCommand({ Bucket, Key, ResponseContentDisposition: 'attachment; filename="bill.pdf"' }), { expiresIn: 60 })]]. **Asli me** URL me [[response-content-disposition=attachment; filename="bill.pdf"]] bana (download ka naam/"attachment" server tay). **Private file** ke liye: **pehle DB me jaancho ki ye file is user ki hai (authorization), phir 60 s ka URL de.** **Asli test:** presigned GET ne file di (200).`,
    `**Expiry ka asli asar:** emulator me [[expiresIn: 2]] wali URL se PUT **2.5 s baad [[403 AccessDenied]]**; pehle **200.** **Kitna rakhein:** upload **5-15 min**, download **1-5 min** (**link share** hone ka jokhim kam). **S3 ki seema:** SigV4 presigned **zyada se zyada 7 din**, aur **temporary role credentials** se **us credential ke khatam hone tak** (**verify karo**). **Lamba expiry = link leak ka lamba khatra.**`,
    `**Presigned URL = bearer token:** **jiske paas URL, wahi kaam kar sakta.** **Logs me poora URL mat likho** (signature leak), **referrer se bachao**, **share hone par expiry hi bachav.** **Ek-baar-use** ka asli guarantee **nahi**; chahiye to **server ke apne token** ya **proxy download.** **Upload par overwrite:** **uuid key** (pichhla [[object-storage-basics-s3-buckets-keys-regions-storage-classes]]) taaki **kisi aur ki file na badle.**`,
    `**Galtiyan:** (1) **Client se key lena** (kisi ki bhi file overwrite). (2) **Lamba expiry.** (3) **ContentType bandha samajhna** (signableHeaders nahi). (4) **PUT se size rokne ka bharosa.** (5) **Authorization ke bina GET sign** (kisi bhi key ka link). (6) **URL logs me.** (7) **CORS bhoolna** (browser fail). (8) **Upload ke baad jaanch/confirm nahi.** (9) **Long-lived keys se sign** (IAM role se karo). (10) **URL ko hamesha ke liye DB me** (expiry par bekaar; key rakho, URL har baar naya).`
  ],
  code:{demo:false, src:`import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { createPresignedPost } from '@aws-sdk/s3-presigned-post';

// 1) Upload (PUT): content-type signature me BANDHO (default me nahi bandhta - asli test)
const putUrl = await getSignedUrl(s3,
  new PutObjectCommand({ Bucket, Key: key, ContentType: 'image/png' }),
  { expiresIn: 300, signableHeaders: new Set(['content-type']) });          // SignedHeaders = content-type;host

// 2) Size seema chahiye -> presigned POST (conditions policy me)
const post = await createPresignedPost(s3, { Bucket, Key: key, Expires: 300,
  Conditions: [['content-length-range', 1, 2 * 1024 * 1024], ['starts-with', '$Content-Type', 'image/']] });
// client: FormData me post.fields ke saath file AAKHIR me, post.url par POST

// 3) Download (GET): pehle authorization, phir chhota expiry + attachment
const file = await db.files.findOne({ key, userId: req.user.id });          // ye file isi user ki?
if (!file) return res.sendStatus(404);
const getUrl = await getSignedUrl(s3,
  new GetObjectCommand({ Bucket, Key: key, ResponseContentDisposition: 'attachment; filename="bill.pdf"' }), { expiresIn: 60 });

// Asli natije (SDK 3.1158, offline + s3rver emulator):
//  default SignedHeaders = host ; signableHeaders content-type -> content-type;host ; + content-length -> content-length;content-type;host
//  a.png vs b.png ka signature alag ; expiresIn 2 -> 2.5s baad 403 AccessDenied ; presigned PUT 5MB chali (seema nahi)
//  POST policy: content-length-range [1, 2097152], starts-with Content-Type image/, key starts-with uploads/
//  (emulator signature/content-type poori tarah check nahi karta; asli S3 ka behavior docs se verify karo)`, note:`URL ke andar kya bandha, kya nahi, asli me dekha. Emulator signature mismatch aur content-type par sakht nahi tha, isliye wo hissa docs se verify karo.`},
  mistakes:[
    `**Maan lena ki ContentType dene se wo signature me bandh gaya.** Default SDK URL me sirf host signed hota; signableHeaders me content-type do aur upload ke baad bhi type jaancho.`,
    `**Client se key le kar presigned URL banana.** Koi doosre ki file ka key bhej kar usse overwrite ya download kar sakta; key server uuid se tay kare aur authorization jaanche.`],
  quiz:[
    {q:`Presigned URL ke andar kya hota aur kya bandha?`, a:`Query me **algorithm, credential, date, expires, signed headers, signature.** **Method, bucket, key, expiry** signature me bandhte; key badlo to signature alag. **Default me sirf host signed**, content-type tabhi jab signableHeaders me do.`},
    {q:`Upload ka size kaise rokein?`, a:`**Presigned PUT size nahi rokta** (asli me 5 MB chali). **Presigned POST** ka [[content-length-range]] condition use karo, ya **upload ke baad jaanch aur hatana.**`}],
  recap:`Presigned URL = server ki mohar (method+key+expiry). Query params, key badle to signature alag. PUT: key server tay, expiry chhota, signableHeaders content-type. PUT size nahi rokta; POST content-length-range. GET: authorization phir 60s URL, attachment. Bearer token: logs/share. CORS. Confirm + jaanch.`,
  can:[`Upload aur download ke liye surakshit presigned URL ya POST bana sakte ho.`, `Presigned URL me kya bandhta aur kya nahi, ye samjha sakte ho.`]},

{ i:5, slug:'public-vs-private-files-access-control', icon:'lock', title:'Public vs private files and access control',
  hook:`Society me **notice board** sab ke liye khula hai, par **flat ki chaabi** sirf maalik ke paas. **Files ke saath bhi:** kuch **sab dekh sakein** (blog image), kuch **sirf maalik** (aadhaar ki photo, bill). **Galat bucket public karne** se bade-bade data leak hue. Yahan **faisla kaise karein** aur **access kaun tay kare.**`,
  points:[
    `**Do kism ki files:** **Public:** logo, blog images, product photos, **avatar (aksar)**: **jo sab dekh sakte.** **Private:** invoices, KYC/ID, medical reports, user documents, **kisi ek ya kuch logon ke liye.** **Pehla sawal har file par:** "**kya ise koi bhi anjaan dekh le to nuksan?**" **Haan** = private.`,
    `**Default private, jaanboojhkar public:** bucket **private** rakho; **public ke liye alag bucket ya alag prefix** ([[public/]]) jisko **CDN ke raaste** serve karo (agle [[cdn-in-front-of-storage-cloudfront-cloudflare]]). **Ek hi bucket me "kuch public kuch private" ka galat policy** data leak ka sabse aam karan. **AWS me [[Block Public Access]]** (account/bucket par) **chalu rakho**; public wala **bucket alag**, **soch-samajh** kar (**setting ke naam verify karo**).`,
    `**Private file ka download (teen tareeke):** (1) **Presigned GET** (60 s) — **pehle authorization, phir URL** ([[presigned-urls-for-upload-and-download]]). (2) **Server proxy:** server **jaanch kar storage se padhe aur stream kare** ([[streams-pipe-pipeline]]); **poora control** (audit, watermark) par **bandwidth tumhari.** (3) **CDN signed URL/cookie** (CloudFront; **verify**) bade traffic ke liye. **Raasta kaam ke hisaab se.**`,
    `**Authorization (kaun dekh sakta):** **storage ko nahi pata tumhare users ka**; **tumhari DB batati.** **Tarika:** [[files(key, ownerId, visibility, sharedWith)]]; download request par [[SELECT ... WHERE key = ? AND (ownerId = ? OR sharedWith @> ?)]] **sahi to hi sign.** **Role/permission** ([[rbac-role-based-access-control]], [[authentication-vs-authorization]]): **admin, support, owner, shared.** **Sirf login kaafi nahi** (login wala **kisi ki bhi file** na khole = **IDOR** bug).`,
    `**Unguessable key koi suraksha nahi:** **uuid key** ([[9f1c...]]) **guess mushkil** par **link share/log/referrer** se **leak** ho sakta. **"Security through obscurity"** nahi. **Private = access check**, uuid sirf **overwrite/guess** rokta. **Public file ka URL permanent** (badal nahi sakte, **cache** bhi) — **galti se public gayi file** hatane par bhi **CDN/cache me** rah sakti (**purge**).`,
    `**Download ke headers:** **user-uploaded file** ko **[[Content-Disposition: attachment]]** se do (browser **kholne ki jagah download**), **[[X-Content-Type-Options: nosniff]]**, sahi [[Content-Type]] (pichhla [[helmet-security-headers]]). **Private invoices ko** [[Cache-Control: private, no-store]] (CDN/browser me jama na ho). **Asli me** presigned GET me [[response-content-disposition=attachment; filename="bill.pdf"]] laga ke dekha. **HTML/SVG** user files **alag domain** se (cookie na chhuyen; pichhla [[xss-csp-output-sanitize]]).`,
    `**Upload ke samay access:** **pending/quarantine** file **kisi ko nahi dikhti** jab tak **jaanch pass**. **Delete par:** **DB + storage dono** (aur CDN purge). **Right to be forgotten** (data hatane ke niyam; **kanoon verify karo**). **Audit log:** **kisne kaun si private file kab dekhi** (support/admin ke liye). **Share link:** **expiring token, ek file, revoke hone laayak** (DB me token) — **seedha storage URL nahi.**`,
    `**Galtiyan:** (1) **Poora bucket public** (leak). (2) **Public aur private ek bucket/prefix me, policy galat.** (3) **Login ko authorization maan lena (IDOR).** (4) **uuid ko suraksha samajhna.** (5) **Private file par lamba presigned URL.** (6) **Private ko CDN cache me.** (7) **User HTML/SVG ko apne domain se serve.** (8) **Delete par storage ya CDN bhool.** (9) **Audit nahi.** (10) **Block Public Access band** karke "ek file ke liye".`
  ],
  code:{demo:false, src:`// Data model: kaun si file kiski aur kaisi
// files(key, ownerId, visibility: 'public'|'private', status: 'pending'|'ready')

// Private download: authorization PEHLE, phir chhota-sa URL
app.get('/files/:id/download', requireAuth, async (req, res) => {
  const f = await db.files.findById(req.params.id);
  if (!f || f.status !== 'ready') return res.sendStatus(404);
  const allowed = f.ownerId === req.user.id || req.user.role === 'admin' || await db.shares.exists(f.id, req.user.id);
  if (!allowed) return res.sendStatus(404);                                   // 403 se bhi file ka hona leak ho sakta
  audit.log('file.download', { fileId: f.id, by: req.user.id });
  const url = await getSignedUrl(s3, new GetObjectCommand({
    Bucket: PRIVATE_BUCKET, Key: f.key,
    ResponseContentDisposition: 'attachment; filename="' + safe(f.originalName) + '"',
    ResponseCacheControl: 'private, no-store',
  }), { expiresIn: 60 });
  res.redirect(302, url);                                                      // ya json me url
});

// Public files: alag bucket/prefix, CDN se, Block Public Access ka dhyan (setting naam verify karo)
const publicUrl = (key) => process.env.CDN_BASE + '/public/' + key;
// Asli presigned GET me response-content-disposition=attachment; filename="bill.pdf" bana (SDK 3.1158)`, note:`Authorization pehle, phir 60 s ka presigned GET. Private aur public alag bucket/prefix. 404 dena file ke hone ka leak bhi rokta hai.`},
  mistakes:[
    `**Login hone ko hi file dekhne ka haq maan lena.** Koi bhi login wala doosre ka key ya id daal kar uski private file khol leta (IDOR); DB me ownerId ya share jaanch kar hi sign karo.`,
    `**Ek hi bucket ya prefix me public aur private milana.** Galat policy se private data leak hota; public alag bucket ya prefix me, CDN ke peeche, aur Block Public Access dhyan se.`],
  quiz:[
    {q:`Private file ka download surakshit kaise?`, a:`**DB me authorization** (owner/share/role) pehle, phir **chhota presigned GET** (60 s) ya server proxy. Attachment + no-store headers, audit log, aur link ko share hone par bachne ke liye chhota expiry.`},
    {q:`Uuid key ko suraksha kyun nahi maante?`, a:`Uuid sirf **guess/overwrite** rokta; **link share, log, referrer** se leak ho sakta. Asli suraksha **access check** hai. Private file ka URL signed aur expiring hona chahiye.`}],
  recap:`Public vs private: sawal "anjaan dekhe to nuksan?". Default private, public alag bucket/prefix + CDN, Block Public Access. Private: DB authorization -> presigned GET 60s / proxy / CDN signed. IDOR se bacho. uuid != suraksha. attachment, nosniff, no-store, user HTML alag domain. Pending ko koi nahi. Delete: DB+storage+CDN. Audit.`,
  can:[`File ko public ya private tay karke sahi access control laga sakte ho.`, `IDOR jaise galtiyon se bachne wala download endpoint likh sakte ho.`]},

{ i:6, slug:'cloudinary-upload-api-transformations-delivery-urls', icon:'palette', title:'Cloudinary — upload API, transformations, delivery URLs',
  hook:`S3 me **file rakhna** aasaan, par **resize, crop, webp, face-detect, CDN** sab **tumhe** banana padta. **Cloudinary** ye sab **URL ke andar** kar deta: [[w_300,c_fill,f_auto]] likho aur **thumbnail** taiyar. Maine **SDK 2.11.0** se **asli URLs aur signature offline** banakar dekhe (live upload nahi, **internet par account chahiye**).`,
  points:[
    `**Cloudinary kya:** **media (image/video) ke liye khaas service**: **upload + store + transform + CDN delivery** ek jagah. **Fayda:** **kam code**, **on-the-fly transformations**, **auto format/quality**, **CDN.** **Nuksan:** **vendor par nirbhar** (URL format unka), **bade scale par kharcha**, **free plan ki seema** (**verify karo**). **S3 + sharp + CDN** ka saath wala vikalp bhi (pichhla [[file-storage-s3-cloudinary-presigned-urls]]).`,
    `**Setup:** [[npm i cloudinary]] (maine **2.11.0**). [[cloudinary.config({ cloud_name, api_key, api_secret, secure: true })]] **env se** (**api_secret frontend me kabhi nahi**; pichhla [[environment-variables-env-secrets-never-hardcode]]). **Teen cheez:** **cloud_name** (public, URL me), **api_key** (public jaisa), **api_secret** (gupt, signature ke liye).`,
    `**Delivery URL ka dhaancha (asli me bana):** [[https://res.cloudinary.com/democloud/image/upload/c_fill,f_auto,g_face,h_300,q_auto,w_300/v1/samples/avatar.jpg]]. **Hisse:** [[res.cloudinary.com/<cloud>]] / [[image]] (resource type) / [[upload]] (delivery type) / **transformations** / [[v1]] (version) / **public_id.** **SDK:** [[cloudinary.url('samples/avatar.jpg', { width: 300, height: 300, crop: 'fill', gravity: 'face', fetch_format: 'auto', quality: 'auto' })]].`,
    `**Transformations ka matlab:** [[w_300,h_300]] = **300x300**, [[c_fill]] = **crop kar ke bhar do**, [[g_face]] = **chehre par dhyan** (gravity), [[f_auto]] = **browser ke hisaab se best format (webp/avif)**, [[q_auto]] = **auto quality.** **Ek hi original se kai size** sirf **URL badal kar.** **Pehli request par banta aur CDN me cache**; **baad me tez.** **PDF ka pehla page image me:** [[pg_1]] aur [[.jpg]] (asli URL bana; **plan/feature verify**).`,
    `**Upload API (server se):** [[await cloudinary.uploader.upload(filePath, { folder: 'avatars', public_id: 'u42', overwrite: true })]]. Jawab me [[public_id]], [[secure_url]], [[width]], [[height]], [[bytes]], [[format]]. **DB me [[public_id]] rakho** (poora URL nahi), URL tum [[cloudinary.url]] se banate. **Live upload maine nahi chalaya** (account/internet; **verify karo**). **Server se upload** = file tumhare server se (pichhla [[upload-approaches-multipart-through-server-vs-direct-to-storage]]).`,
    `**Direct (browser se) upload, signed (surakshit):** server **signature** banata: **sorted params + api_secret ka SHA-1.** **Asli test:** [[cloudinary.utils.api_sign_request({ timestamp, folder: 'avatars', public_id: 'u42' }, secret)]] = **manual** [[sha1('folder=avatars&public_id=u42&timestamp=...' + secret)]] (**dono ek hi: true**), aur [[folder]] badla to **signature alag.** **Client** [[api_key, timestamp, signature, folder, public_id]] aur file [[https://api.cloudinary.com/v1_1/<cloud>/image/upload]] ko bhejta. **Isse client folder/public_id badal nahi sakta.**`,
    `**Unsigned upload preset (jokhim):** **bina signature**, preset ke naam se upload; **koi bhi apne account me bhar** sakta (kharcha, abuse). **Sirf tab** jab preset par **sakht limits** (type, size, folder, moderation) aur **kam jokhim.** **Behtar: signed.** **Private/authenticated delivery:** [[type: 'authenticated']] + [[sign_url: true]]: **asli URL me** [[s--UjxlRY5W--]] signature aaya; **bina signature URL band.** (**Plan/feature verify.**)`,
    `**Eager vs on-the-fly:** **on-the-fly** = pehli request par bana; **eager** = **upload ke samay hi** banao ([[eager: [...]]]) taaki **pehla user dheema na ho.** **Bahut zyada alag transformations** = **kharcha/limit** (**strict transformations** se sirf allowed combos; **verify**). **Delete:** [[uploader.destroy(public_id)]] **+ CDN cache** ka dhyan. **Webhook/notification** upload/transform hone par (verify).`,
    `**Galtiyan:** (1) **api_secret frontend/GitHub me.** (2) **Unsigned preset bina limits.** (3) **Poora URL DB me** (public_id rakho). (4) **Bahut zyada nayi transformation combos** (kharcha). (5) **Vendor lock-in na sochna** (URL format). (6) **Validation (type/size) na lagana** (preset/limits bhi). (7) **Private file ko public delivery type.** (8) **f_auto/q_auto bhoolna** (bhaari images). (9) **Free plan ki seema na dekhna.** (10) **Live API chalaye bina bharosa** (test account se jaanch).`
  ],
  code:{demo:false, src:`import { v2 as cloudinary } from 'cloudinary';          // cloudinary 2.11.0 (URL + signature asli me offline chale)
cloudinary.config({ cloud_name: process.env.CLD_NAME, api_key: process.env.CLD_KEY, api_secret: process.env.CLD_SECRET, secure: true });

// Delivery URL: transformations URL me (public_id DB se)
const avatar = cloudinary.url(publicId, { width: 300, height: 300, crop: 'fill', gravity: 'face', fetch_format: 'auto', quality: 'auto' });
// -> https://res.cloudinary.com/<cloud>/image/upload/c_fill,f_auto,g_face,h_300,q_auto,w_300/v1/<public_id>

// Surakshit direct upload: server signature banata (client folder/public_id badal nahi sakta)
app.post('/uploads/cloudinary-sign', requireAuth, (req, res) => {
  const params = { timestamp: Math.round(Date.now() / 1000), folder: 'avatars', public_id: 'u' + req.user.id };
  const signature = cloudinary.utils.api_sign_request(params, process.env.CLD_SECRET);
  res.json({ ...params, signature, api_key: process.env.CLD_KEY, url: 'https://api.cloudinary.com/v1_1/' + process.env.CLD_NAME + '/image/upload' });
});

// Asli natije (offline): signature = sha1("folder=avatars&public_id=u42&timestamp=..." + secret) (SDK == manual: true)
//   folder badla -> signature alag | authenticated URL me s--XXXX-- signature aaya
// Live upload / plan limits / strict transformations: maine nahi chalaya, verify karo`, note:`Delivery URL aur upload signature asli me banaye aur manual SHA-1 se milaye. Live upload aur plan ki seemayen verify karo.`},
  mistakes:[
    `**Unsigned upload preset bina limits ke chhodna.** Koi bhi tumhare account me file bhar kar kharcha ya abuse kar sakta; signed upload do ya preset par type, size, folder ki sakht seema lagao.`,
    `**DB me poora delivery URL rakhna.** Transformation ya domain badalne par sab purane record tootte; public_id rakho aur URL har baar cloudinary.url se banao.`],
  quiz:[
    {q:`Cloudinary URL me transformations kaise kaam karte?`, a:`URL ke beech me [[c_fill,f_auto,g_face,h_300,q_auto,w_300]] jaise tukde: **crop, format, quality, size** original se hi. Pehli request par bante aur CDN me cache hote. DB me **public_id**, URL SDK se.`},
    {q:`Browser se surakshit upload kaise?`, a:`Server **signature** banata (sorted params + api_secret ka SHA-1; asli me manual SHA-1 se mila). Client folder/public_id badle to signature alag. Unsigned preset sirf sakht limits ke saath; api_secret client me nahi.`}],
  recap:`Cloudinary: upload+transform+CDN. cloud_name/api_key public, api_secret gupt. URL: res.cloudinary.com/<cloud>/image/upload/<transform>/v1/<public_id>. c_fill, g_face, f_auto, q_auto. Signed upload (sha1 sorted params+secret), unsigned preset jokhim, authenticated delivery. public_id DB me. Eager vs on-the-fly. Kharcha/limits verify.`,
  can:[`Cloudinary ke delivery URL aur transformations samajh kar use kar sakte ho.`, `Signed upload ka signature server se banakar client ko de sakte ho.`]},

{ i:7, slug:'s3-alternatives-cloudflare-r2-backblaze-b2-supabase-storage', icon:'swap', title:'S3 alternatives — Cloudflare R2, Backblaze B2, Supabase Storage',
  hook:`S3 **sabse mashhoor** par **sabse sasta nahi** (khaas kar **bahar nikalne ka kharcha**). Doosre log ne **"S3-jaisi API"** par apna godown banaya: **R2, B2, MinIO**, aur **Supabase Storage.** Achhi baat: **S3 ka hi SDK** chalta, bas **endpoint badalna.** Asli me R2 aur B2 ka **presigned URL banakar** dekha. **Daam aur features badalte rehte, sab verify karo.**`,
  points:[
    `**Kyun alternative:** (1) **Egress kharcha** (bahar jaata data) ghatana. (2) **Simple pricing.** (3) **Ek vendor se alag** hona. (4) **Self-host** (MinIO). (5) **Poore stack ka hissa** (Supabase). **Kuch bhi chuno, pehle** socho: **S3-compatibility, region, durability, support, lock-in**, aur **data nikalne/migrate** ka tareeka. **Daam/limits yahan nahi likhe; official pages verify karo.**`,
    `**Cloudflare R2:** **S3-compatible**, **egress free** hone ka daava (**verify**), **Cloudflare CDN/Workers** ke saath jodta. **Endpoint:** [[https://<ACCOUNT_ID>.r2.cloudflarestorage.com]], **region** [[auto]]. **Asli me:** [[new S3Client({ region: 'auto', endpoint, credentials })]] se presigned GET ka host [[media.<account>.r2.cloudflarestorage.com]] bana. **Kuch S3 features alag/kam** ho sakte (lifecycle, ACL, event notifications; **compatibility list verify**).`,
    `**Backblaze B2:** **sasta storage**, **S3-compatible API.** **Endpoint:** [[https://s3.<region>.backblazeb2.com]] (jaise [[us-west-004]]). **Asli me** presigned host [[media.s3.us-west-004.backblazeb2.com]] bana. **Egress** par **kuch free + CDN partners** (Cloudflare) ki neeti (**verify**). **Backup/bade media** ke liye pasand. **Application keys ko bucket/prefix tak simit** kar sakte (least privilege).`,
    `**Supabase Storage:** **Postgres + auth** wale **Supabase stack ka hissa**: **buckets**, **public/private**, **RLS policies** (SQL se tay: "sirf owner dekhe"), **signed URLs**, aur **apna JS client** ([[supabase.storage.from('avatars').upload(...)]]); **S3-compatible endpoint** bhi (**verify**). **Fayda:** **auth ke saath ek hi jagah**. **Nuksan:** **Supabase se bandha**; **bade scale/features** me alag se dekhna. **Maine live nahi chalaya.**`,
    `**MinIO / self-host:** **apna S3-jaisa server** (apni machine/Kubernetes par). **Fayda:** **poora control, local dev** (docker me, test me bahut kaam ka), **data apne paas.** **Nuksan:** **tumhe chalana, backup, scale, security.** **Local testing** ke liye aam; **production me** managed behtar jab tak team badi na ho. **Is chapter me** maine **s3rver emulator** se test kiya (**asli S3 jaisa poora nahi**).`,
    `**Code kitna badalta (asli me dekha):** **ek hi SDK**, bas [[endpoint]], [[region]], [[credentials]] aur kabhi [[forcePathStyle: true]] (MinIO/emulator). **Presigned URL logic wahi** ([[getSignedUrl]]). **Isliye** storage ko **ek chhote module** ([[storage.js]]: [[putUrl, getUrl, delete]]) me **lapet do**; **provider env se.** **Ek-do features** (ACL, lifecycle, events, CORS ka format) **alag** ho sakte, **tests me** doosre provider par bhi chalao.`,
    `**Kaise chuno (chhota table):** **Bahut sa egress/media delivery:** R2 ya CDN + B2. **AWS ke baaki services** (Lambda, events) ke saath: S3. **Supabase stack par app:** Supabase Storage. **Local dev/test:** MinIO/emulator. **Image-video transform service:** Cloudinary (pichhla [[cloudinary-upload-api-transformations-delivery-urls]]). **Kharcha ka hisaab:** **storage + requests + egress** ka **apne usage se andaza** (pichhla [[object-storage-basics-s3-buckets-keys-regions-storage-classes]]).`,
    `**Migrate karna:** **dual-write** (nayi files naye par, purani dheere copy) ya **read-through** (naye me na mile to purane se). **Tool:** [[rclone]]/provider ke migration tools (**verify**). **Keys wahi rakho** (DB me key, URL nahi) to **migration aasaan.** **Egress fee** purane provider ki, migrate ka kharcha. **Backup**: kisi ek provider par akele data mat chhodo.`,
    `**Galtiyan:** (1) **Compatibility ko 100% maan lena.** (2) **Egress ka hisaab bina** provider chunna. (3) **Poore code me S3 ke seedhe calls bikhre** (badalna mushkil). (4) **Poora URL DB me** (migrate ruke). (5) **Dev me alag, prod me alag behavior** (test nahi). (6) **Keys/policies broad.** (7) **Backup nahi.** (8) **Self-host bina ops.** (9) **Daam ek baar dekh kar hamesha maan lena.** (10) **Emulator ko asli S3 samajhna** (signature/policy sakhti alag).`
  ],
  code:{demo:false, src:`// storage.js - provider env se, baaki app ko farak nahi (SDK wahi, endpoint badalta)
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const PROVIDERS = {
  aws: { region: 'ap-south-1' },
  r2:  { region: 'auto', endpoint: 'https://' + process.env.R2_ACCOUNT_ID + '.r2.cloudflarestorage.com' },
  b2:  { region: 'us-west-004', endpoint: 'https://s3.us-west-004.backblazeb2.com' },
  minio: { region: 'us-east-1', endpoint: 'http://127.0.0.1:9000', forcePathStyle: true },      // local dev/test
};
const s3 = new S3Client({ ...PROVIDERS[process.env.STORAGE_PROVIDER || 'aws'],
  credentials: { accessKeyId: process.env.STORAGE_KEY, secretAccessKey: process.env.STORAGE_SECRET } });

export const putUrl = (key, type) => getSignedUrl(s3, new PutObjectCommand({ Bucket: process.env.BUCKET, Key: key, ContentType: type }), { expiresIn: 300, signableHeaders: new Set(['content-type']) });
export const getUrl = (key) => getSignedUrl(s3, new GetObjectCommand({ Bucket: process.env.BUCKET, Key: key }), { expiresIn: 60 });

// Asli me (offline): R2 presigned host media.accountid.r2.cloudflarestorage.com ; B2 host media.s3.us-west-004.backblazeb2.com
// Daam, egress, compatibility, lifecycle/ACL support: sab provider ke docs se verify karo (maine live nahi chalaya)`, note:`Ek chhoti storage.js me provider env se. R2 aur B2 ke presigned host asli me bane; live calls aur daam verify karo.`},
  mistakes:[
    `**S3-compatible ko poori tarah same maan lena.** Lifecycle, ACL, events jaise features alag ya kam ho sakte; compatibility list dekho aur doosre provider par bhi test chalao.`,
    `**Provider ke seedhe calls poore code me bikherna.** Badalna aur migrate karna mushkil; storage.js me lapet kar provider env se rakho aur DB me key rakho.`],
  quiz:[
    {q:`S3 ke alternatives me code kitna badalta?`, a:`**Ek hi S3 SDK**, bas **endpoint, region, credentials** (aur kabhi forcePathStyle). Asli me R2 (region auto, r2.cloudflarestorage.com) aur B2 (s3.us-west-004.backblazeb2.com) ke presigned URL bane. Features ka farak verify karo.`},
    {q:`Provider kaise chunein?`, a:`**Egress/media zyada:** R2 ya CDN+B2. **AWS ecosystem:** S3. **Supabase app:** Supabase Storage. **Local dev:** MinIO/emulator. **Transform service:** Cloudinary. Storage+requests+egress ka hisaab, aur migrate/backup ka plan.`}],
  recap:`R2 (egress free daava, region auto), B2 (sasta, s3.<region>.backblazeb2.com), Supabase Storage (RLS+signed URLs), MinIO (self-host/dev). S3 SDK + endpoint badalna; storage.js me lapeto. Compatibility 100% nahi. Migrate: dual-write/read-through, DB me key. Daam/features verify. Emulator asli nahi.`,
  can:[`S3-compatible provider par bhi wahi presigned code endpoint badal kar chala sakte ho.`, `Kharcha, features aur lock-in dekh kar provider chun sakte ho.`]},
];

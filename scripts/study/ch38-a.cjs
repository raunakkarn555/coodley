// Stage 2.5 · Chapter c2-5-6 · topics 0-3
module.exports = [
{ i:0, slug:'upload-approaches-multipart-through-server-vs-direct-to-storage', icon:'move', title:'Upload approaches — multipart through server vs direct-to-storage',
  hook:`Courier se **parcel bhejne** ke do tareeke: (1) **courier waale ke ghar** de aao, wo aage pahunchaye; (2) **seedha godown** par chhod aao, bas **godown ki parchi** (permission) pehle le lo. **File upload ke bhi yahi do raaste** hain: **tumhare server se hokar** ya **seedha storage me.** Kaun sa kab, ye **sabse pehla design faisla** hai.`,
  points:[
    `**Raasta 1: server se hokar (proxy upload).** Client **multipart/form-data** me file **tumhare Express** ko bhejta ([[multer]]), server use **padhta, jaanchta**, phir **storage (S3/disk)** me daalta. **Fayda:** **saral**, **poora control** (jaanch, resize, virus scan **file ke saath** hi). **Nuksan:** file **tumhare server se guzarti**: **bandwidth, memory, CPU, connections** sab tumhare. Pehle ka parichay: [[file-uploads-multer]].`,
    `**Raasta 2: seedha storage me (direct upload).** Server **sirf ijazat** deta ([[presigned URL]] ya signed params), **client khud storage ko** file bhejta. **Fayda:** **bhaari bytes tumhare server se nahi guzarti**, **scale aasaan**, **bade file** theek. **Nuksan:** **file tumhare server ne dekhi hi nahi** (jaanch **baad me**: webhook/queue), **thoda zyada flow** (sign -> upload -> confirm). Pichhla [[file-storage-s3-cloudinary-presigned-urls]].`,
    `**Sidha jod-ghatav:** server se hokar: file ka **size x concurrent users** tumhari memory/bandwidth me. **100 MB x 50 log ek saath = 5 GB** ka bojh (agar **memory me** buffer kiya). **Direct** me wahi bojh **S3 par**, tumhara server sirf **kuch KB ka "sign" request** sambhalta. **Bada fark** jab files badi ya users zyada.`,
    `**Hybrid (aksar sabse achha):** **chhoti files** (avatar 2 MB tak) **server se** (resize/jaanch seedhi), **badi files** (video, PDF, zip) **direct.** Ya **sab direct**, aur **upload ke baad background job** jaanch/resize kare (pichhla [[build-image-resize-job-pipeline-after-upload]], [[background-jobs-bullmq]]). **Fed-up mat banao:** **ek hi raasta** shuru karo, zaroorat par doosra.`,
    `**Direct upload ka poora flow (4 kadam):** (1) client **server se** URL maange ([[POST /uploads/sign]] me **naam, type, size**). (2) server **login/limit jaanche**, **key khud tay kare**, **URL banaye.** (3) client **seedha storage ko** PUT/POST kare. (4) client server ko **"ho gaya"** bataye ya **storage ka event** server tak aaye, server **DB me key save** kare aur **jaanch (type/size/scan)** chalaye. **Kadam 4 ke bina file "anaath"** (kisi se jodi nahi) ho jaati.`,
    `**Server se hokar me memory ka khatra:** [[multer.memoryStorage()]] me **poori file RAM me** aati (bade file par server gira dega). **Disk storage** ya **stream** (seedha S3 ko pipe, pichhla [[streams-pipe-pipeline]]) behtar. **Hamesha size limit** (agle [[multer-multipart-uploads-express]]). **Asli me:** multer ne **100 KB seema** par **300 KB file ko 413** ([[LIMIT_FILE_SIZE]]) se roka.`,
    `**Direct upload me size/type kaun rokta:** **sirf presigned PUT URL** **size seema nahi lagata** (asli me **5 MB file presigned PUT se chali gayi**, emulator par; **S3 ke apne PUT me seema nahi**, **verify karo**). **Seema chahiye** to **presigned POST** ke [[content-length-range]] **conditions** (asli me policy me dikha) ya **upload ke baad jaanch + hatana.** Pichhla/agla [[presigned-urls-for-upload-and-download]].`,
    `**Kaun sa kab chuno (chhota table):** **Avatar/chhoti image:** server ya direct+job. **Documents (PDF 10 MB):** direct. **Video/bade zip:** direct + **multipart/resumable** ([[large-files-multipart-resumable-uploads-progress-ui]]). **Bahut sakht jaanch pehle zaroori** (jaise KYC): server se hokar ya **quarantine bucket** (agle [[virus-scanning-and-abuse-prevention]]). **Cloudinary jaisa** service ho to **unsigned/signed direct upload.**`,
    `**Galtiyan:** (1) **Sab kuch server se** (bade files par gir jaana). (2) **memoryStorage bade file par.** (3) **Direct me confirm kadam nahi** (anaath files). (4) **Direct me jaanch bhool jaana** (file dekhi hi nahi). (5) **Client ko key tay karne dena** (kisi aur ki file overwrite). (6) **Presigned PUT se size rokne ka bharosa.** (7) **Dono raaste ek saath bina karan.** (8) **Upload ke baad hi record banana** (file gayi, record nahi). (9) **Server se hokar me timeout/limit na lagana.**`
  ],
  code:{demo:false, src:`// Raasta 1: server se hokar (chhoti files) - control zyada, bojh tumhara
app.post('/avatar', upload.single('file'), async (req, res) => {          // multer: limits zaroor (agla topic)
  await validate(req.file);                                              // jaanch yahin
  await s3.send(new PutObjectCommand({ Bucket, Key: 'avatars/' + req.user.id + '.webp', Body: await toWebp(req.file.buffer) }));
  res.json({ ok: true });
});

// Raasta 2: seedha storage me (badi files) - server sirf ijazat deta
app.post('/uploads/sign', requireAuth, async (req, res) => {
  const key = 'docs/' + req.user.id + '/' + crypto.randomUUID() + '.pdf';       // key SERVER tay karta
  const url = await getSignedUrl(s3, new PutObjectCommand({ Bucket, Key: key, ContentType: 'application/pdf' }), { expiresIn: 300 });
  await db.uploads.insert({ key, userId: req.user.id, status: 'pending' });      // pehle record (anaath na ho)
  res.json({ url, key });
});
app.post('/uploads/confirm', requireAuth, async (req, res) => {
  await queue.add('inspect', { key: req.body.key });                             // baad me jaanch (type/size/scan)
  res.status(202).json({ ok: true });
});
// Asli natije: multer 100KB seema par 300KB file -> 413 LIMIT_FILE_SIZE ; presigned PUT par 5MB seema nahi lagi (emulator, S3 docs verify)`, note:`Do raaste ka chhota code. Presigned PUT par size seema nahi lagti, ye emulator par dikha; seema chahiye to presigned POST ki condition ya baad ki jaanch.`},
  mistakes:[
    `**Bade files ko bhi server se guzarna.** Bandwidth aur memory tumhari, concurrent users par server gir sakta; badi files direct upload me do aur jaanch baad me job se karo.`,
    `**Direct upload me confirm kadam aur record na rakhna.** File storage me pad jaati par kisi se jodi nahi hoti (anaath); sign par pending record banao aur confirm par pakka karo.`],
  quiz:[
    {q:`Server se hokar vs direct upload me kya fark?`, a:`**Server se hokar:** saral, poora control, par bytes tumhare server se (bandwidth/memory). **Direct:** server sirf URL/ijazat deta, bytes seedha storage me, scale aasaan, par jaanch baad me aur confirm kadam zaroori.`},
    {q:`Presigned PUT se size kyun nahi rokta aur kya upay?`, a:`PUT URL **size seema nahi lagata** (asli me 5 MB chali gayi). Seema ke liye **presigned POST ka content-length-range** condition, ya **upload ke baad jaanch aur hatana**; docs me verify karo.`}],
  recap:`Raasta 1: multipart server se (saral, control, bojh tumhara; memoryStorage khatra). Raasta 2: direct (presigned; scale; jaanch baad me; confirm). Hybrid. Direct flow: sign -> upload -> confirm -> jaanch. PUT size nahi rokta; POST condition. Key server tay kare, pending record.`,
  can:[`Upload ke dono raaste aur unka bojh/jaanch ka fark samjha sakte ho.`, `Files ke size aur jaanch ki zaroorat dekh kar sahi raasta chun sakte ho.`]},

{ i:1, slug:'multer-multipart-uploads-express', icon:'package', title:'Multer for multipart uploads in Express',
  hook:`Browser file bhejta to **multipart/form-data** me, jahan **text fields aur file ke tukde** ek **lifaafe** me bandh hote. Express ka [[express.json()]] ise **padh nahi sakta**; **Multer** wo **lifaafa kholne wala** hai. Par **galat se khologe to server gir sakta**, isliye **limits** pehle. Asli me chala kar **kya hota** dekha.`,
  points:[
    `**Install aur sabse chhota use:** [[npm i multer]] (maine **multer 2.5.0**, Express 5.3 par chalaya; **tumhare version ke docs dekho**). [[const upload = multer({ dest: 'uploads/' })]]; [[app.post('/u', upload.single('file'), (req, res) => ...)]]. **Form ka field naam** ([[file]]) **wahi** hona chahiye jo [[upload.single('file')]] me. Pichhla parichay: [[file-uploads-multer]]. **Frontend:** [[FormData]] me [[append('file', file)]]; **Content-Type header haath se mat do** (browser boundary ke saath lagata).`,
    `**Do storage:** **[[memoryStorage()]]**: file **[[req.file.buffer]]** me RAM par (chhoti files, seedha S3/sharp ko dene ke liye). **[[diskStorage()]]**: file **disk par**, [[req.file.path]]. **Bade file par memoryStorage khatarnak** (RAM bhar jaayegi, pichhla [[upload-approaches-multipart-through-server-vs-direct-to-storage]]). **Production me aksar:** disk/temp ya **stream seedha storage** (verify aapke use ke hisaab se).`,
    `**limits (zaroori):** [[multer({ limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 10, parts: 20 } })]]. **Asli test:** seema **100 KB**, **300 KB file** bheji -> [[413]] aur [[LIMIT_FILE_SIZE ("File too large")]]. **Bina limits ke** koi bhi **GB bhej** kar server dabaa sakta. **Reverse proxy par bhi** body size seema (nginx [[client_max_body_size]], pichhla [[nginx-reverse-proxy-static-ssl-rate-limit]]).`,
    `**Multer ke errors pakadna (asli me ek chhoti baat):** multer galti par **[[MulterError]]** (code: [[LIMIT_FILE_SIZE]], [[LIMIT_UNEXPECTED_FILE]], ...) next(err) se bhejta. **Handler na ho to Express 5 ka default 500** de deta: **asli me galat field naam par 500** mila (jo 400 hona chahiye tha). **Isliye:** [[upload.single('file')(req, res, (err) => ...)]] ya **error middleware** me [[err instanceof multer.MulterError]] par **413/400** do (pichhla [[express-error-handling-middleware]]).`,
    `**Filename par bharosa nahi:** [[file.originalname]] **client ka bheja naam** hai. **Asli me** [[../../etc/passwd.PNG]] bheja: multer ne **sirf [[passwd.PNG]]** (path hata kar) diya; **par naam par bharosa** phir bhi nahi. **Disk par apna naam banao:** [[crypto.randomUUID() + safeExt]] (asli me [[91a65112-...png]]), **extension ko jaanch ke baad** (agle [[validation-mime-type-extension-magic-bytes-size-limits]]). **Original naam sirf DB me** (dikhane ko, saaf karke).`,
    `**fileFilter (jaldi rokna):** [[fileFilter: (req, file, cb) => cb(null, ['image/png','image/jpeg'].includes(file.mimetype))]]. **Par [[file.mimetype]] client ka bheja** hai (asli me nakli text file ne **image/png** bol kar bhi pass kiya). **fileFilter pehla chhanna**, **asli jaanch (magic bytes)** baad me. **Rok ne par** [[cb(new Error(...))]] se saaf error do.`,
    `**Kai file/field:** [[upload.array('photos', 5)]] (ek field, 5 tak), [[upload.fields([{ name: 'avatar', maxCount: 1 }, { name: 'docs', maxCount: 3 }])]], [[upload.none()]] (sirf text fields). **Text fields** [[req.body]] me, **file** [[req.file]]/[[req.files]]. **Order:** multer **auth ke baad** lagao (pehle login jaancho, nahi to **anjaan log bhi bhaari upload** chala dein; pichhla [[authentication-vs-authorization]]). **Rate limit** ([[rate-limiting-express-rate-limit]]).`,
    `**Safaayi:** multer **disk par temp file** banata; **error ya kaam ke baad hatana tumhara kaam** ([[fs.unlink]]), nahi to **disk bharti jaati.** **Temp directory alag** aur **purani files ki saaf-safai** (cron/queue; agle [[lifecycle-rules-orphan-file-cleanup-cost-control]]). **Container me disk chhoti/ephemeral**, isliye **S3 par daal kar local file hata do.**`,
    `**Galtiyan:** (1) **limits nahi.** (2) **memoryStorage bade file par.** (3) **MulterError ka handler nahi** (500). (4) **originalname se disk par save** karna. (5) **mimetype par bharosa.** (6) **Auth se pehle multer.** (7) **Temp files ki saaf-safai nahi.** (8) **Frontend me Content-Type haath se multipart** likhna (boundary gayab). (9) **Field naam mismatch** (LIMIT_UNEXPECTED_FILE). (10) **Proxy ki body limit bhoolna** (413 alag jagah se).`
  ],
  code:{demo:false, src:`import multer from 'multer';
import crypto from 'node:crypto';
import path from 'node:path';

const storage = multer.diskStorage({
  destination: 'tmp/uploads',
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().replace(/[^.a-z0-9]/g, '');   // saaf extension
    cb(null, crypto.randomUUID() + ext);                                                     // apna naam, client ka nahi
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1, fields: 10 },                // zaroori
  fileFilter: (req, file, cb) => cb(null, ['image/png', 'image/jpeg'].includes(file.mimetype)),   // pehla chhanna (client ka mime!)
});

// auth PEHLE, phir multer; MulterError ko saaf jawab
app.post('/avatar', requireAuth, (req, res, next) => {
  upload.single('file')(req, res, (err) => {
    if (err instanceof multer.MulterError) return res.status(err.code === 'LIMIT_FILE_SIZE' ? 413 : 400).json({ code: err.code });
    if (err) return next(err);
    next();
  });
}, async (req, res) => { /* req.file.path par magic-bytes jaanch, phir S3, phir fs.unlink */ res.json({ ok: true }); });

// Asli natije (multer 2.5.0, Express 5.3): 300KB par seema 100KB -> 413 LIMIT_FILE_SIZE ;
//   "../../etc/passwd.PNG" -> originalname "passwd.PNG", saved "<uuid>.png" ; galat field naam -> (handler bina) 500`, note:`Limits, MulterError ka handler aur apna filename asli me chale. Galat field naam par handler ke bina 500 mila, isliye error handle karna zaroori hai.`},
  mistakes:[
    `**Multer ko bina limits ke lagana.** Koi bhi bahut bada file bhej kar server ya disk bhar sakta; fileSize, files aur fields ki seema aur proxy ki body limit lagao.`,
    `**Client ke bheje originalname ya mimetype par bharosa karna.** Dono badle ja sakte; disk par apna naam rakho aur asli type magic bytes se jaancho.`],
  quiz:[
    {q:`Multer me kaun si setting zaroori aur kyun?`, a:`**limits** (fileSize, files, fields): bina iske bada upload server dabaa sakta. Asli me 100 KB seema par 300 KB file **413 LIMIT_FILE_SIZE** se ruki. Saath me MulterError handler (warna 500).`},
    {q:`originalname aur mimetype par bharosa kyun nahi?`, a:`Dono **client bhejta** hai. Asli me nakli text file ne image/png bol kar fileFilter paar kiya. Disk par apna uuid naam, asli type **magic bytes** se jaancho.`}],
  recap:`multer: single/array/fields, memory vs disk. limits zaroori (413 LIMIT_FILE_SIZE). MulterError handler (galat field par 500). originalname/mimetype client ke; apna uuid naam; fileFilter pehla chhanna. Auth pehle, rate limit, temp files saaf, proxy body limit.`,
  can:[`Multer ko limits, apne filename aur error handler ke saath surakshit tarah laga sakte ho.`, `memoryStorage aur diskStorage ka sahi chunav kar sakte ho.`]},

{ i:2, slug:'validation-mime-type-extension-magic-bytes-size-limits', icon:'shield', title:'Validation — MIME type, extension, magic bytes, size limits',
  hook:`Dukaan par koi **"ye sone ka gehna hai"** bolkar peetal de de, to **sirf label dekhna kaafi nahi**, **kasauti par ghisna** padta. File upload me **naam (.png)** aur **MIME type** sirf **label** hain jo **client likhta.** **Asli pehchan** file ke **shuru ke bytes (magic bytes)** se. Asli me chala kar dekha: **nakli file label se paar, magic bytes se pakdi gayi.**`,
  points:[
    `**Teen label, teen alag cheez:** (1) **Extension** ([[.png]]) **file ke naam me**, client ka likha. (2) **MIME type** ([[image/png]]) **Content-Type header me**, client ka likha ([[file.mimetype]]). (3) **Magic bytes**: **file ke shuru ke kuch bytes** jo **asli format batate** (PNG [[89 50 4E 47]], JPEG [[FF D8 FF]], PDF [[%PDF]]). **Pehle do jhoothe ho sakte, teesra file ki asli shakl.**`,
    `**Asli test (chalaya):** [[file-type 22.2.0]] se [[fileTypeFromBuffer(buf)]]. **(1) Sahi png:** claimed image/png, **real image/png**, sharp ne bhi padhi. **(2) Nakli:** naam [[evil.png]], mime [[image/png]], andar **text** -> **real: unknown**, sharp ne **error** ([[unsupported image format]]). **(3) Double extension** [[shell.php.png]]: asli png thi, **to type theek**, par **naam par kabhi bharosa nahi** (apna naam). **(4) PDF** magic wali file: **real application/pdf.**`,
    `**Seema (sirf ye jaanch kafi nahi):** magic bytes **"ye image jaisi dikhti"** batate, **andar kya hai ye nahi.** Image me **bada pixel size** (decompression bomb), **galat tarah bani file**, **polyglot** (ek file jo do format ki). Isliye **image ko dobara process karo** ([[sharp]] se **decode karke naya webp**; pichhla [[build-image-resize-job-pipeline-after-upload]]): **sirf wahi bacha jo asli image ho**, aur **metadata/EXIF hat gaya** (agle [[image-processing-sharp-thumbnails-webp]]).`,
    `**Size limits (kai jagah):** (1) **Proxy/nginx** ([[client_max_body_size]]). (2) **multer [[limits.fileSize]]** (asli 413). (3) **Presigned POST [[content-length-range]]** (asli policy me dikha; PUT seema nahi lagata). (4) **Storage/bucket policy** ya **upload ke baad jaanch.** (5) **Image ke pixel limit** ([[sharp limitInputPixels]], **verify karo**). **Alag file-type ke alag size** (avatar 2 MB, PDF 10 MB, video 500 MB).`,
    `**Allowlist, blocklist nahi:** **"ye type allowed hain"** ({png, jpeg, webp, pdf}) likho, **"ye type banned"** nahi (naya khatarnak type chhoot jaata). **Extension, mime aur real type teeno ek hi family** ke hone chahiye; **mel na khaye to reject** ya **real type ko sach maano** aur **apna extension** lagao ([[real.mime -> .png]]). **Server se tay** karo, client se nahi.`,
    `**SVG ki khaas baat (asli me dikhi):** SVG **text-based XML**, isliye **magic bytes se pehchana nahi** ([[file-type]] ne **unknown** diya) aur **andar [[<script>]] ho sakta** (asli test file me tha). **XSS** ka raasta: SVG ko **seedha serve karoge** to **script chalegi.** **Upay:** **SVG allow hi mat karo**, ya **sanitize** (DOMPurify jaisa; **verify**) aur **alag domain/Content-Disposition: attachment/CSP** se serve (pichhla [[xss-csp-output-sanitize]], [[helmet-security-headers]]). **Aam me: avatar ke liye SVG band.**`,
    `**Doosre khatarnak types:** **HTML** (script chalegi), **executables** (.exe, .sh), **Office macros**, **archive bomb** (chhota zip jo kholne par GBs). **Rule:** **jo type tum khud na khol sako/dikhao, use allow mat karo.** **Download par** [[Content-Disposition: attachment]] aur [[X-Content-Type-Options: nosniff]] (browser type guess na kare; pichhla [[security-headers-cors-referrer-permissions]]). **Virus scan** (agle [[virus-scanning-and-abuse-prevention]]).`,
    `**Kahan karein (flow):** server se hokar upload me **seedha buffer par**. **Direct upload me** file **storage me chali gayi**, to **baad me job**: storage se **pehle kuch KB padho** (S3 [[Range: bytes=0-4095]]; **verify**) -> magic bytes -> size/pixels -> **fail par file hatao + record failed.** **Quarantine prefix** ([[incoming/]]) me rakh kar **pass hone par hi [[public/]] me** le jao (agle topics).`,
    `**Galtiyan:** (1) **Sirf extension ya sirf mimetype** par bharosa. (2) **Blocklist.** (3) **Magic bytes ko poori suraksha** maan lena (polyglot, bomb). (4) **SVG allow karke seedha serve.** (5) **Jaanch ke baad bhi client ka naam** use. (6) **Size seema sirf ek jagah** (proxy/presigned PUT bhool). (7) **Jaanch client side** (bypass hota; sirf UX). (8) **Direct upload me jaanch hi nahi.** (9) **Fail file storage me chhod dena.** (10) **Image ko dobara encode nahi.**`
  ],
  code:{demo:false, src:`import { fileTypeFromBuffer } from 'file-type';          // file-type 22.2.0 (asli me chalaya)
import sharp from 'sharp';

const ALLOWED = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };    // allowlist

export async function validateImage(buffer, { maxBytes = 2 * 1024 * 1024 } = {}) {
  if (buffer.length > maxBytes) throw httpError(413, 'file bahut badi');
  const real = await fileTypeFromBuffer(buffer);                       // magic bytes (client ke label se nahi)
  if (!real || !ALLOWED[real.mime]) throw httpError(415, 'type allowed nahi');
  // dobara encode: sirf asli image bachegi, EXIF/GPS hat jaata
  const clean = await sharp(buffer, { limitInputPixels: 24_000_000 }).rotate().webp({ quality: 80 }).toBuffer();   // pixel seema verify karo
  return { buffer: clean, ext: 'webp' };                               // extension hum lagate, client ka nahi
}

// Asli natije:
//  sahi png            -> real image/png, sharp png
//  evil.png (text)     -> real unknown, sharp error "unsupported image format"
//  300KB, seema 100KB  -> 413 LIMIT_FILE_SIZE
//  x.svg (<script>)    -> real unknown (text based) -> SVG allow nahi karna / sanitize + attachment
//  doc.pdf magic       -> real application/pdf`, note:`Allowlist, magic bytes, size seema aur dobara encode asli me chale. SVG ko magic bytes se nahi pakda ja sakta, isliye use alag niyam chahiye.`},
  mistakes:[
    `**Sirf extension ya mimetype dekhkar file maan lena.** Dono client likhta hai; nakli text file image/png bol kar nikal gayi, magic bytes se pakdi gayi.`,
    `**SVG ko image samajh kar seedha serve karna.** Andar script ho sakti aur magic bytes se pakad nahi aati; SVG band rakho ya sanitize karke attachment ya alag domain se do.`],
  quiz:[
    {q:`Extension, MIME aur magic bytes me fark?`, a:`Extension aur MIME **client ke likhe label** (jhoothe ho sakte); **magic bytes** file ke shuru ke bytes jo asli format batate. Asli me nakli text file label se paar, magic bytes se **unknown** nikli.`},
    {q:`Magic bytes ke baad bhi kya jaanch?`, a:`Allowlist, **size/pixel seema**, image ko **sharp se dobara encode** (sirf asli image + EXIF hata), apna extension/naam, SVG/HTML/archive par alag niyam, nosniff + attachment, aur virus scan.`}],
  recap:`Extension/MIME client ke; magic bytes asli (file-type). Allowlist; teeno mel khaye. Seema kai jagah (proxy, multer, POST condition, pixels). Dobara encode. SVG: magic bytes se nahi, script ho sakti -> band/sanitize. Direct upload me baad me job, quarantine. nosniff, attachment, virus scan.`,
  can:[`Upload ki asli type magic bytes se jaanch sakte ho aur allowlist laga sakte ho.`, `SVG, bomb aur polyglot jaise jokhim pehchan kar sahi niyam laga sakte ho.`]},

{ i:3, slug:'object-storage-basics-s3-buckets-keys-regions-storage-classes', icon:'box', title:'Object storage basics — S3 buckets, keys, regions, storage classes',
  hook:`Computer me file **folder ke andar folder** me hoti. **Object storage** alag: ek **bahut bada godown**, jahan har cheez ka bas **ek lamba naam (key)** hota aur **koi asli folder nahi.** **"Folder" sirf naam ki lakeer ([[/]])** hai. Ye ek chhoti baat samajh li to **S3, R2, B2** sab ek jaise lagte.`,
    points:[
    `**Mool shabd:** **Bucket** = **dabba/godown** (globally unique naam, ek **region** me). **Object** = **file + metadata.** **Key** = **object ka poora naam** ([[avatars/42/9f1c.webp]]). **Folder jaisa kuch nahi:** [[/]] **sirf key ka hissa**; console me "folder" dikhta kyunki **prefix** se group karta. **Prefix** ([[avatars/42/]]) se **list/rule** lagte.`,
    `**Object ki baatein:** **bytes + metadata** ([[Content-Type]], [[Cache-Control]], custom [[x-amz-meta-*]]) + **ETag/version.** **Badla nahi, replace hota:** object ka **ek hissa edit nahi**, **poora naya upload** (overwrite) ya **versioning** me naya version. **Size** ek object **bahut bada** (S3 me TB ke star par; **seema docs me verify**), par **ek PUT ki seema alag** (badi ke liye multipart, agle [[large-files-multipart-resumable-uploads-progress-ui]]).`,
    `**Key design (zaroori):** **user-diye naam par nahi**, **tay structure**: [[avatars/<userId>/<uuid>.webp]] ya [[docs/<tenant>/<yyyy>/<mm>/<uuid>.pdf]]. **Fayde:** (1) **naam takrane se overwrite nahi** (uuid). (2) **user ki saari files ek prefix** me (delete/list/rule aasaan). (3) **Original naam sirf DB me.** (4) **Key me PII (email, naam) nahi** (URL me dikhta). **Key ko DB me save karo** (poora URL nahi; domain badal sakta).`,
    `**Region:** bucket ek region me ([[ap-south-1]] = Mumbai). **Paas ka region** = **kam latency**, **data-niyam (residency)** (India data India me), **kharcha** alag. **Region SDK me dena zaroori** ([[new S3Client({ region: 'ap-south-1' })]]; asli presigned URL ka host [[bkt.s3.ap-south-1.amazonaws.com]] bana). **Bucket ka region baad me badal nahi**, naya bucket + copy. **CDN** (agle [[cdn-in-front-of-storage-cloudfront-cloudflare]]) door ke users ko tez deta.`,
    `**Storage class (kharcha vs raftar, naam verify karo):** **Standard** (roz ka kaam, mehnga), **Infrequent Access** (kam use, sasta par **nikalne par fee**), **Glacier** jaisi (archive, **bahut sasta, nikalne me der/fee**), **Intelligent-Tiering** (khud badalta). **Avatar/live files = Standard**; **purane backup/log = thandi class.** **Lifecycle rule** se **khud** badalna (agle [[lifecycle-rules-orphan-file-cleanup-cost-control]]). **Daam/naam badalte, AWS pricing page verify karo.**`,
    `**Kharcha kin cheezon par (andaza lagana):** (1) **Storage** (GB-mahina). (2) **Requests** (PUT/GET ki ginti). (3) **Data nikalna (egress)**, aksar **sabse bhaari** (internet par bahar jaata data). **Isliye** CDN (egress sasta/cache), **R2 jaise** jahan egress free (agle [[s3-alternatives-cloudflare-r2-backblaze-b2-supabase-storage]]; **verify**). **Chhote objects ki bahut ginti** me request kharcha.`,
    `**Access (jhalak):** **default me bucket private.** **IAM user/role** ko **sirf zaroori permission** ([[s3:PutObject]] us prefix par), **root key kabhi nahi**, **keys code/GitHub me nahi** (pichhla [[environment-variables-env-secrets-never-hardcode]]); **server par role** (EC2/ECS IAM role) behtar. **Bucket policy**, **Block Public Access** (agle [[public-vs-private-files-access-control]]). **Pichhla AWS parichay:** [[aws-basics-ec2-s3-rds-lambda-cloudfront-iam-vpc]].`,
    `**Galtiyan:** (1) **Folder samajh kar** rename/move ko sasta maanna (object storage me copy+delete). (2) **User ke diye naam se key.** (3) **Key me PII.** (4) **Poora URL DB me.** (5) **Galat region** (door/niyam). (6) **Sab Standard me** (kharcha). (7) **Egress ka hisaab nahi.** (8) **Root keys.** (9) **Versioning/lifecycle na sochna** (purani files jama). (10) **Bucket naam andaaza** (global unique, public ho sakta).`
  ],
  code:{demo:false, src:`// Key design: tay structure, uuid, original naam DB me
const key = 'avatars/' + userId + '/' + crypto.randomUUID() + '.webp';       // folder nahi, sirf prefix
await db.files.insert({ key, userId, originalName: safe(file.originalname), size, mime: 'image/webp' });

// S3 client: region zaroori (asli me presigned host bkt.s3.ap-south-1.amazonaws.com bana)
const s3 = new S3Client({ region: 'ap-south-1' });        // keys env/IAM role se, code me nahi

// Prefix se list (folder jaisa): ek user ki saari files
const out = await s3.send(new ListObjectsV2Command({ Bucket, Prefix: 'avatars/' + userId + '/' }));

// "Rename" asal me copy + delete (object storage me rename nahi hota)
await s3.send(new CopyObjectCommand({ Bucket, CopySource: Bucket + '/' + oldKey, Key: newKey }));
await s3.send(new DeleteObjectCommand({ Bucket, Key: oldKey }));

// Storage class: Standard (roz) / Infrequent Access / Glacier (archive) - naam aur daam verify karo
// Kharcha: storage + requests + egress (aksar sabse bhaari)`, note:`Bucket, key, prefix aur region ka chhota code. Folder asal me prefix hai, rename copy plus delete hota hai. Storage class aur daam AWS pricing page par verify karo.`},
  mistakes:[
    `**User ke diye filename ko hi key banana.** Do users ke same naam se overwrite hota aur naam me PII ya ../ jaisi cheezen aati; uuid wala tay structure rakho aur original naam DB me.`,
    `**Object storage ko folder wali filesystem samajhna.** Rename aur move asal me copy plus delete hote aur folder sirf prefix hai; isi hisaab se design aur kharcha socho.`],
  quiz:[
    {q:`Bucket, object, key aur prefix kya hain?`, a:`**Bucket** godown (global unique naam, ek region me), **object** file+metadata, **key** poora naam (avatars/42/x.webp), **prefix** key ka shuruaati hissa jisse group/list/rule lagte. **Asli folder nahi.**`},
    {q:`S3 ka kharcha kin cheezon par?`, a:`**Storage** (GB-mahina, class ke hisaab se), **requests** (PUT/GET ginti), aur **egress** (bahar jaane wala data), aksar sabse bhaari. Isliye CDN, thandi storage class, lifecycle; daam verify karo.`}],
  recap:`Bucket (region, unique naam), object, key, prefix; folder nahi (rename = copy+delete). Key: tay structure, uuid, PII nahi, DB me key. Region (latency, niyam, kharcha). Storage class: Standard/IA/Glacier (verify). Kharcha: storage+requests+egress. Private default, IAM least privilege, keys env.`,
  can:[`Bucket, key aur prefix ka sahi istemaal karke file keys design kar sakte ho.`, `Region, storage class aur kharche ke hisaab se sensible chunav kar sakte ho.`]},
];

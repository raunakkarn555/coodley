// Stage 2.5 · Chapter c2-5-6 · topics 8-11
module.exports = [
{ i:8, slug:'cdn-in-front-of-storage-cloudfront-cloudflare', icon:'globe', title:'CDN in front of storage — CloudFront or Cloudflare',
  hook:`Mumbai ke godown se **Delhi ya Dubai ke grahak** ko maal bhejna **dheema aur mehnga.** **CDN** har shehar me **chhoti dukaan** kholta jahan **popular maal pehle se rakha**: **paas se tez, aur godown par bojh kam.** Storage ke aage CDN lagana **raftar aur kharcha dono** sudharta, par **cache ke niyam galat to purani ya galat file dikhti.** Yahan **headers asli me save karke** dekhe; **CloudFront/Cloudflare ki live setting maine nahi chalayi.**`,
  points:[
    `**CDN kya karta:** **edge servers** duniya bhar me. **Pehli request:** edge **origin (S3/R2) se laata** aur **cache** karta. **Aage ki requests:** **edge se hi** (tez, origin ko chhuye bina). **Fayde:** (1) **kam latency.** (2) **origin par kam bojh/requests.** (3) **egress sasta** (aksar; **verify**). (4) **HTTPS, DDoS bachav, compression.** **Naam:** CloudFront (AWS), Cloudflare, Fastly, Bunny. Pichhla [[aws-basics-ec2-s3-rds-lambda-cloudfront-iam-vpc]], [[caching-and-delivery]].`,
    `**Cache ka dil: [[Cache-Control]] header (asli me save karke dekha):** upload ke samay [[PutObjectCommand({ ..., ContentType: 'image/webp', CacheControl: 'public, max-age=31536000, immutable' })]]. **HEAD par wahi laut ke aaya:** [[image/webp | public, max-age=31536000, immutable | inline | {userid: 1}]] (emulator par; **S3 me bhi metadata object ke saath rehti, verify**). **CDN/browser ye header padhta.** **[[immutable]] aur lamba max-age** (1 saal) **tab** jab **file badalti hi nahi.**`,
    `**Sabse sunehri chaal: content-addressed / uuid keys:** **key me hi version** ([[avatars/42/9f1c....webp]], ya hash). **File badli to naya key** (naya uuid) aur **DB me naya key** -> **purani cache ka masla hi nahi** (purana URL purani file, naya URL nayi). **Isliye lamba cache bina darr.** **Ek hi key par overwrite** (jaise [[avatars/42.webp]]) to **cache purani dikhegi**, **invalidation** chahiye (agla bindu). Pichhla [[object-storage-basics-s3-buckets-keys-regions-storage-classes]] ke uuid niyam.`,
    `**Invalidation/purge:** **cache se zabardasti hatana** ([[CloudFront invalidation]], Cloudflare purge). **Dhyan:** **kharcha/seema** (CloudFront me kuch free, phir per-path; **verify**), **dheema (minutes)**, aur **sab edges tak** pahunchne ka samay. **Isliye** invalidation **aakhri upay**; **naya key** pehle. **Jab zaroori:** galti se **galat/private file public** gayi, ya **legal hatana.**`,
    `**Origin ko surakshit rakhna (private bucket + CDN):** **bucket private**, **sirf CDN ko ijazat.** **CloudFront me OAC/OAI** (Origin Access Control) jisse **CDN hi bucket padhe**, internet seedha nahi (**setting naam verify karo**). **Cloudflare + R2:** **custom domain** R2 par ya **Worker** se. **Private files ke liye CDN signed URL/cookie** (CloudFront; **verify**). **Galat:** bucket public + CDN (log **seedha bucket** URL se bypass kar dein). Pichhla [[public-vs-private-files-access-control]].`,
    `**Custom domain aur HTTPS:** [[cdn.example.com]] -> CDN ([[CNAME]]). **Fayda:** **provider badla to URL nahi tootta**, **cookie/CSP me ek domain.** **Certificate** CDN sambhalta (ACM/Cloudflare; pichhla [[ssl-tls-lets-encrypt-certbot-https-hsts]]). **User ke upload ki HTML/SVG** ko **alag domain** par rakho ([[usercontent.example.com]]) taaki **tumhari main site ki cookies par asar na ho** (pichhla [[xss-csp-output-sanitize]]).`,
    `**Kya cache ho, kya nahi:** **public images/video/static: haan, lamba.** **Private downloads: [[Cache-Control: private, no-store]]** ya **CDN par cache band/signed.** **Query string:** **signature wale URL (X-Amz-Signature)** har baar alag => **CDN par cache nahi** (aur chahiye bhi nahi). **Presigned GET ko CDN cache me mat daalo**; **CloudFront signed URL** alag cheez (**verify**). **CORS headers** bhi cache me (Vary: Origin; **verify**).`,
    `**Image optimization ke saath:** CDN/service resize kare (Cloudflare Images, CloudFront+Lambda@Edge, Cloudinary: pichhla [[cloudinary-upload-api-transformations-delivery-urls]]) **ya** tum **upload par hi alag size banao** ([[image-processing-sharp-thumbnails-webp]]) aur **CDN bas serve kare** (saral, sasta, tay kharcha). **Frontend me** [[srcset]]/[[nextjs-image-component]] se **sahi size** maango (pichhla [[images-alt-srcset]]). **Range requests** video ke liye CDN support (**verify**).`,
    `**Galtiyan:** (1) **Overwrite karke lamba cache** (purani file). (2) **Bina cache header** upload (CDN ka default andaza). (3) **Bucket public + CDN** (bypass). (4) **Private file CDN me cache.** (5) **Presigned URL ko cache karna** (ya bekaar cache miss). (6) **Invalidation par nirbhar** (kharcha/der). (7) **User HTML apne domain par.** (8) **CDN ke peeche origin ka IP/URL leak.** (9) **CORS/Vary bhoolna.** (10) **Live setting bina test** (staging me headers dekho: [[curl -I]] se [[x-cache]], [[age]]).`
  ],
  code:{demo:false, src:`// 1) Upload ke samay cache header (asli me save+HEAD se wapas aaya - emulator)
await s3.send(new PutObjectCommand({
  Bucket, Key: 'avatars/' + userId + '/' + crypto.randomUUID() + '.webp',      // uuid key: badli to naya key
  Body: webpBuffer, ContentType: 'image/webp',
  CacheControl: 'public, max-age=31536000, immutable',                          // 1 saal, kabhi badalta nahi
}));
// HEAD par: image/webp | public, max-age=31536000, immutable

// 2) URL har jagah CDN domain se (key DB me, domain env me)
const url = (key) => process.env.CDN_BASE + '/' + key;       // https://cdn.example.com/avatars/42/9f1c....webp

// 3) Private file: CDN cache me nahi (presigned GET alag, no-store)
await s3.send(new PutObjectCommand({ Bucket: PRIVATE_BUCKET, Key: key, Body, CacheControl: 'private, no-store' }));

// 4) Jaanch (staging): curl -I https://cdn.example.com/avatars/42/9f1c.webp   -> cache-control, x-cache (Hit/Miss), age
// CloudFront OAC/signed URL/invalidation aur Cloudflare+R2 ki live setting: maine nahi chalayi, verify karo`, note:`Cache-Control upload ke saath save ho kar wapas aaya (emulator). Uuid key + lamba cache sabse saaf tareeka. CDN ki live settings verify karo.`},
  mistakes:[
    `**Ek hi key par overwrite karke lamba cache lagana.** CDN aur browser purani file dikhate rehte; uuid ya hash wala naya key rakho, invalidation sirf aakhri upay.`,
    `**Bucket public rakhkar CDN lagana.** Log seedha bucket URL se CDN ke niyam bypass kar dete; bucket private rakho aur sirf CDN ko origin access do.`],
  quiz:[
    {q:`CDN me lamba cache bina darr kaise?`, a:`**Uuid/hash wale key** (file badli to naya key, DB me naya key) aur **Cache-Control: public, max-age=31536000, immutable.** Purane URL ki file kabhi badalti nahi; invalidation ki zaroorat nahi.`},
    {q:`Private files aur CDN ka rishta?`, a:`**Bucket private**, CDN ko hi origin-access (OAC), private downloads par **no-store/signed URL** (CloudFront signed URL/cookie, verify). Presigned URL ko cache me mat daalo; bucket public karke bypass mat hone do.`}],
  recap:`CDN edge cache: tez, origin par kam bojh. Cache-Control upload ke saath (asli: immutable wapas aaya). uuid/hash key + lamba cache; overwrite par invalidation (aakhri upay). Private bucket + OAC, signed URL. Custom domain, user HTML alag domain. Presigned URL cache nahi. curl -I se jaanch.`,
  can:[`Storage ke aage CDN lagakar sahi Cache-Control aur key niyam rakh sakte ho.`, `Private aur public files ka CDN par alag sulook tay kar sakte ho.`]},

{ i:9, slug:'large-files-multipart-resumable-uploads-progress-ui', icon:'scroll', title:'Large files — multipart and resumable uploads, progress UI',
  hook:`500 MB video upload karte waqt **net 80% par tut gaya**, aur **dobara shuru se**? Bura anubhav. Badi files ko **tukdon (chunks/parts)** me bhejna chahiye taaki **tute to wahin se aage badhein**, aur **user ko progress bar dikhe.** Maine **22 MB ka multipart, chunk-resume aur browser ka progress asli me chala kar** dekha.`,
  points:[
    `**Dikkat badi file ki:** (1) **ek hi request** me poori file: **tutne par sab gaya.** (2) **Timeout/seema** (proxy, server). (3) **Memory** (poori file RAM me na laao). (4) **Progress dikhana.** **Hal:** **tukde karo**, har tukda **alag bhejo**, **jo ho chuka uska hisaab rakho.**`,
    `**S3 Multipart Upload (3 kadam):** (1) [[CreateMultipartUpload]] -> **UploadId.** (2) har **part** [[UploadPart]] (**partNumber 1..N**), **parts parallel** ja sakte. (3) [[CompleteMultipartUpload]] (parts ki list ETag ke saath). **Beech me chhodna** ho to [[AbortMultipartUpload]], warna **adhoore parts par kharcha** lagta rehta (agle [[lifecycle-rules-orphan-file-cleanup-cost-control]] me rule). **Seema (verify karo):** part kam se kam **5 MB** (aakhri chhod kar), **zyada se zyada 10,000 parts**.`,
    `**SDK ka Upload helper (asli me chalaya):** [[new Upload({ client: s3, params: { Bucket, Key, Body }, partSize: 5 * 1024 * 1024, queueSize: 3 })]] ([[@aws-sdk/lib-storage]]). **22 MB** ki file **5 MB parts** me (4 pure + 1 chhota) **386 ms** me (local emulator), [[httpUploadProgress]] **5 events**, aakhri [[loaded = 23068672]] (= 22 MB). **[[queueSize]]** = kitne parts ek saath. **[[up.abort()]]** par asli me [[AbortError]] aaya. **Ye server/Node side** ke liye.`,
    `**Browser se direct multipart (presigned parts):** server [[CreateMultipartUpload]] kare aur **har part ke liye presigned URL** de ([[UploadPartCommand]] ko [[getSignedUrl]], [[PartNumber]], [[UploadId]]); client **parts PUT** kare aur **har response ka [[ETag]] jama** kare (**CORS me [[ExposeHeaders: ETag]]** zaroori, nahi to browser ETag padh nahi sakta; **verify**); phir server [[Complete]] kare. **Uppy/AWS-SDK browser build** ye sab sambhalte. **Auth: har part-URL ke saath user jaanch.**`,
    `**Resumable (tutne par wahin se):** **tarika:** client **file ko chunks** me baante, server **kitne bytes mile ye yaad rakhe.** **Asli test (chunk protocol, 2 MB file, 256 KB chunk):** 3 chunks ke baad **"network gaya @786432"**, client ne [[HEAD]] se **offset poocha** (**786432**), **wahin se baaki** bheje aur **[[done @2097152]]**, server par **poore 2097152 bytes** (sahi). **Galat offset par [[409]]**; server batata sahi offset. **Ye hi [[tus]] protocol ka vichaar** hai (**tus-js-client/tusd; maine nahi chalaya, verify**). **S3 multipart me bhi** [[ListParts]] se bataya jaa sakta kaun se parts ho gaye.`,
    `**Progress UI (asli me browser me):** **[[XMLHttpRequest]]** me [[xhr.upload.onprogress = (e) => pct = e.loaded / e.total * 100]]. **Fetch me upload progress API nahi** (asli me fetch se sirf aakhir pata: [[fetchMs]]), isliye **XHR ya library** (axios [[onUploadProgress]], Uppy). **Asli me 30 MB local par sirf 2 progress events** (loopback bahut tez; **asli network par bahut zyada**), **to UI ko "kam events" me bhi theek** rakho. **Multipart me** progress = **jama hue parts ke bytes / kul.**`,
    `**UX baatein:** **progress bar + bacha samay + cancel + retry.** **Parallel parts** (3-5) raftar badhate par **memory/connection** (queueSize). **Part retry** (ek part fail to wahi dobara, poori nahi; pichhla [[build-retry-exponential-backoff]]). **Tab band ho to** "**upload adhura**" (resume ke liye **uploadId/offset localStorage me**, par **sensitive nahi**). **Wake lock/offline** soch. **Accessible:** [[role="progressbar"]], [[aria-valuenow]] (pichhla Frontend accessibility).`,
    `**Server ki taraf:** **confirm** kadam (pichhla [[upload-approaches-multipart-through-server-vs-direct-to-storage]]): upload ke baad **[[Complete]]**, **size/ETag/checksum milao**, **jaanch job** (type, virus), **DB status ready.** **Checksum** (MD5/SHA-256) se **corruption** pakdo (S3 additional checksums; **verify**). **Adhoore uploads ka hisaab** DB me (pending, uploadId, expiry) aur **saaf-safai.** **Bahut badi file** me **processing job** (video transcode) alag (pichhla [[background-jobs-bullmq]]).`,
    `**Galtiyan:** (1) **Badi file ek PUT me.** (2) **Memory me poori file.** (3) **Abort/lifecycle na rakhna** (adhoore parts ka kharcha). (4) **ETag expose nahi** (browser multipart fail). (5) **Fetch se progress chahna.** (6) **Parts ke liye auth nahi.** (7) **Chunk offset ka server-side hisaab nahi.** (8) **Retry me poori file dobara.** (9) **Complete ke baad jaanch nahi.** (10) **Progress bina error/cancel UI.**`
  ],
  code:{demo:false, src:`// 1) Node/server side: SDK ka multipart helper (asli me chalaya: 22MB, 5 progress events, abort -> AbortError)
import { Upload } from '@aws-sdk/lib-storage';
const up = new Upload({ client: s3, params: { Bucket, Key, Body: stream }, partSize: 5 * 1024 * 1024, queueSize: 3 });
up.on('httpUploadProgress', (p) => console.log(p.loaded, '/', p.total));
await up.done();            // up.abort() -> AbortError ; adhoore parts ke liye lifecycle rule bhi rakho

// 2) Browser: XHR se progress (fetch me upload progress nahi)
function upload(url, file, onPct) {
  return new Promise((resolve, reject) => {
    const x = new XMLHttpRequest(); x.open('PUT', url);
    x.upload.onprogress = (e) => e.lengthComputable && onPct(Math.round((e.loaded / e.total) * 100));
    x.onload = () => (x.status < 300 ? resolve() : reject(new Error('upload fail ' + x.status)));
    x.onerror = () => reject(new Error('network'));
    x.send(file);
  });
}

// 3) Resume (asli me chala): offset poocho (HEAD), wahin se chunks bhejo
async function resume(id, data, chunk = 256 * 1024) {
  let off = Number((await fetch('/r/' + id, { method: 'HEAD' })).headers.get('Upload-Offset'));
  while (off < data.length) {
    const r = await fetch('/r/' + id, { method: 'PATCH', headers: { 'Upload-Offset': String(off), 'Content-Type': 'application/octet-stream' }, body: data.slice(off, off + chunk) });
    off = Number(r.headers.get('Upload-Offset'));                  // galat offset par server 409
  }
}
// Asli natije: 22MB multipart 5 parts ; chunk test: network gaya @786432 -> resume offset 786432 -> done @2097152 (sab bytes sahi)
//   browser XHR: 30MB loopback par sirf 2 progress events (asli network par zyada) ; S3 part seemayen (5MB min, 10000 parts) verify`, note:`SDK multipart, XHR progress aur offset-based resume asli me chale. Progress events loopback par kam aaye; asli network par zyada honge.`},
  mistakes:[
    `**Badi file ko ek hi PUT me bhejna.** Net tutne par sab dobara; multipart ya resumable chunks se sirf bachi hui hissa bhejo.`,
    `**Adhoore multipart uploads ka khayal na rakhna.** Parts storage me padke kharcha karte rehte; abort karo aur lifecycle rule me incomplete uploads ka cleanup lagao.`],
  quiz:[
    {q:`S3 multipart upload ke kadam aur seemayen?`, a:`**Create (UploadId) -> UploadPart (parts, parallel) -> Complete (ETag list)**; beech me **Abort**. Part min 5 MB (aakhri chhod), max 10,000 parts (verify). Asli me 22 MB, 5 MB parts, 5 progress events.`},
    {q:`Resumable upload aur progress kaise?`, a:`**Chunks + server offset** (HEAD se poocho, wahin se bhejo, galat offset 409); asli test me 786432 par tut kar wahin se 2097152 tak. **Progress XHR upload.onprogress** se (fetch me nahi).`}],
  recap:`Badi file: chunks/parts. S3 multipart Create/UploadPart/Complete/Abort (5MB min, 10000 parts verify). lib-storage Upload (partSize, queueSize, progress). Browser: presigned parts + ETag expose. Resumable offset (HEAD, 409, tus). XHR progress. Retry per part, confirm+checksum, abort+lifecycle.`,
  can:[`Badi file ke liye multipart ya resumable upload ka design kar sakte ho.`, `XHR se progress bar aur retry/cancel wala upload UI bana sakte ho.`]},

{ i:10, slug:'image-processing-sharp-thumbnails-webp', icon:'image', title:'Image processing — sharp, thumbnails, WebP conversion',
  hook:`Phone se aayi photo **4-8 MB**, par page par **200 px ki chhoti tasveer** chahiye. **Original seedha dikhane** se page dheema, data mehnga. **sharp** (libvips par bani library) **resize, crop, format badalna, metadata hatana** tez karti. Is topic me **asli numbers**: **jpeg vs webp vs avif ka size**, **fit ke modes**, aur **pixel-bomb se bachav.** Pichhla Build topic ([[build-image-resize-job-pipeline-after-upload]]) **job ka dhaancha** batata; yahan **sharp ke andar ka kaam.**`,
  points:[
    `**sharp kya:** Node ki **tez image library** ([[npm i sharp]]; maine **0.35.5**). **Pipeline style:** [[sharp(input).resize(...).webp(...).toFile(...)]] ya [[.toBuffer()]]. **Input:** file path, **Buffer**, ya **stream.** **libvips** ke karan **kam memory, tez.** **Native binary** hai: **Docker/Alpine/Lambda** me platform ke hisaab se install (**verify**; pichhla [[docker-layers-caching-package-json-first]]).`,
    `**Asli size tulna (maine banayi 2400x1600 photo-jaisi test image par):** original **jpeg q92 = 1243 KB.** **800 px width:** **jpeg q80 = 34.4 KB (56 ms)**, **webp q80 = 12.3 KB (109 ms)**, **avif q50 = 3.1 KB (1161 ms).** **Thumbnail 200 px webp = 1.0 KB (31 ms).** **Seekh:** webp jpeg se **kaafi chhota**, avif aur chhota par **encode dheema (10x)**. **Ye banawati (gradient+noise) image thi, asli photo par natije alag; apni photo par naapo.**`,
    `**Format ka chunav:** **WebP** aaj ka **safe default** (sab browser). **AVIF** aur chhota par **dheema encode**, kuch purane device (**browser support verify**). **JPEG** sabse saath-chalne wala. **PNG** transparent/graphics/screenshots (photo ke liye bhaari). **Quality 75-85** aksar theek, par **aankh se dekho.** **Dono banao** (webp + avif) aur [[<picture>]] se do (pichhla [[images-alt-srcset]]). **Animated GIF** ke liye alag soch (sharp [[animated: true]]; **verify**).`,
    `**resize ke [[fit]] modes (asli me 300x300 maanga):** [[cover]] -> **300x300** (crop karke bhar de), [[contain]] -> **300x300** (poori dikhe, [[background]] se bhare), [[inside]] -> **300x200** (**aspect ratio bacha**, chhota bhi ho sakta), [[fill]] -> **300x300** (**kheech kar bigaad** deta). **Avatar:** [[cover]] (+ [[position: 'attention']] ya [[entropy]] jo **dilchasp hissa** rakhe). **Product image:** [[contain]]/[[inside]]. **Width hi do** to **height apne aap** (ratio). **[[withoutEnlargement: true]]** chhoti ko bada nahi karta (pichhla Build topic).`,
    `**Metadata/EXIF:** phone photo me **GPS location, device, time** ho sakta (**privacy!**). **Asli test:** original me **264 bytes EXIF**; **sharp se [[.webp()]] ke baad EXIF nahi** (default me hat jaata); [[.keepExif()]] lagane par **rahi.** **Kya karein:** **public images me hata do** (default theek) par **[[.rotate()]] pehle** (EXIF ki orientation lagakar seedha karo, phir metadata hatna). **Color profile** ka dhyan ([[.toColorspace]]/ICC; **verify**).`,
    `**Pixel-bomb se bachav (asli test):** **6000x6000 png = sirf 103 KB file par 36 megapixel** (khulne par ~100 MB RAM). [[sharp(buf, { limitInputPixels: 24_000_000 })]] ne **error diya: "Input image exceeds pixel limit"**; limit **40 MP** karne par **chal gayi.** **Isliye** limit **kaam ke hisaab se** (avatar ~25 MP, phone photos ke liye ~50-100 MP; sharp ka default alag, **docs verify**). **File size limit akela kaafi nahi.** (Pichhla [[validation-mime-type-extension-magic-bytes-size-limits]].)`,
    `**Safe pipeline (order):** (1) **size/magic bytes** jaancho. (2) [[sharp(buf, { limitInputPixels, failOn: 'error' })]] (**corrupt par rok**; option naam **verify**). (3) [[.rotate()]]. (4) [[.resize({ width, height, fit, withoutEnlargement: true })]]. (5) [[.webp({ quality: 80 })]]. (6) **naye uuid key** par save, [[Cache-Control: immutable]] ke saath (pichhla [[cdn-in-front-of-storage-cloudfront-cloudflare]]). **Kai size** [[sharp(input).clone()]] se ek input se ya **alag-alag** pipeline.`,
    `**Raftar aur sansaadhan:** **CPU-bhaari** (avif **1.1 s** ek image par asli me!) isliye **background job** me, concurrency chhoti (pichhla [[concurrency-rate-limiting-workers]]). [[sharp.concurrency(n)]] aur [[sharp.cache(false)]] jaise **global settings** (**memory/threads; verify**). **Stream** se bade input ([[streams-pipe-pipeline]]): [[readStream.pipe(sharp().resize(200)).pipe(writeStream)]]. **On-the-fly (har request par resize)** mehnga: **ek baar banao, CDN se serve** ya image service.`,
    `**Galtiyan:** (1) **Original hi dikhana** (4 MB avatar). (2) **limitInputPixels nahi** (bomb). (3) **.rotate() nahi** (ulti photo). (4) **EXIF/GPS public file me.** (5) **fit: fill** se bigaadna. (6) **Sirf JPEG/PNG** (webp ka fayda gaya). (7) **Avif request par on-the-fly** (dheema). (8) **Resize request ke andar.** (9) **Banawati test par quality tay karna** (asli photo par dekho). (10) **Native binary Docker me gayab/galat platform.**`
  ],
  code:{demo:false, src:`import sharp from 'sharp';     // sharp 0.35.5 (asli me chalaya)

export async function makeVariants(buffer) {
  const base = sharp(buffer, { limitInputPixels: 50_000_000 }).rotate();     // bomb seema; EXIF orientation lagao
  const make = (w, h, fit) => base.clone().resize({ width: w, height: h, fit, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
  return {
    thumb:  await make(200, 200, 'cover'),        // avatar: crop karke bhar de (position: 'attention' bhi)
    medium: await make(800, undefined, 'inside'), // ratio bacha
  };                                              // .webp() ke baad EXIF/GPS hat jaata (keepExif() se rakh sakte)
}

// Asli natije (2400x1600 test image, jpeg q92 = 1243 KB):
//   800w: jpeg q80 34.4 KB (56ms) | webp q80 12.3 KB (109ms) | avif q50 3.1 KB (1161ms) ; thumb 200w webp 1.0 KB
//   fit 300x300: cover 300x300, contain 300x300, inside 300x200, fill 300x300(kheecha)
//   EXIF 264 bytes -> webp ke baad nahi ; keepExif() me rahi
//   6000x6000 png (103 KB file, 36 MP): limitInputPixels 24MP -> "Input image exceeds pixel limit" ; 40MP -> chali
// Dhyan: banawati image hai, asli photo par size alag; native binary Docker me platform ke hisaab se`, note:`Format, fit, EXIF aur pixel-limit ke asli numbers sharp 0.35.5 se. Test image banawati thi, asli photo par size alag honge.`},
  mistakes:[
    `**limitInputPixels na lagana.** Chhoti file par bahut bade pixel khulte hi memory kha jaate; kaam ke hisaab se pixel seema lagao, sirf file size par bharosa mat karo.`,
    `**Public images me EXIF/GPS chhod dena.** Phone ki location aur device jaankari leak ho sakti; rotate ke baad re-encode karke metadata hatao (webp default me hatata).`],
  quiz:[
    {q:`WebP, JPEG aur AVIF me kya chunein?`, a:`Asli test (800w): **jpeg 34.4 KB, webp 12.3 KB, avif 3.1 KB** par **avif encode 1.1 s** (dheema). **WebP safe default**, avif extra bachat par background me; jpeg sabse compatible. Apni photo par naapo.`},
    {q:`fit cover, contain, inside, fill me fark?`, a:`300x300 maanga: **cover** 300x300 (crop), **contain** 300x300 (poori + background), **inside** 300x200 (ratio bacha), **fill** 300x300 (kheech kar bigaad). Avatar ke liye cover (+attention), product ke liye contain/inside.`}],
  recap:`sharp: pipeline, buffer/stream, libvips. Size: jpeg 34 KB / webp 12 KB / avif 3 KB (800w), avif dheema. fit cover/contain/inside/fill. EXIF hat jaata, keepExif. limitInputPixels (36MP png 103KB bomb). Order: validate, limit, rotate, resize, webp, uuid key, immutable. CPU job, concurrency, ek baar banao CDN serve.`,
  can:[`sharp se sahi format, fit aur pixel-limit ke saath thumbnails bana sakte ho.`, `EXIF privacy aur pixel-bomb ke jokhim samajh kar surakshit pipeline rakh sakte ho.`]},

{ i:11, slug:'virus-scanning-and-abuse-prevention', icon:'ban', title:'Virus scanning and abuse prevention',
  hook:`User ki di hui file **anjaan ka saaman** hai. Usme **virus**, **phishing HTML**, **nakli adult/illegal content** ya bas **terabytes ka kachra** ho sakta. **Sab rokna mushkil**, par **kuch parat** laga kar **jokhim bahut ghata** sakte ho. Maine **ClamAV** ko sandbox me chala kar **scan ka flow** dekha (official signatures download nahi hue, to **EICAR test file ka apna signature** banaya).`,
  points:[
    `**Kin khatron ka dar:** (1) **Malware** (exe, macro wali Office file, PDF me exploit) jo **doosre users ya tumhare staff** par chale. (2) **Phishing/script wali HTML/SVG** (XSS). (3) **Illegal/abusive content** (CSAM jaisa: kanooni zimmedari; **platform/kanoon ke niyam verify karo, alag se dekho**). (4) **Storage/bandwidth abuse** (free storage ko dump bana dena, **hot-link**). (5) **Spam/zip bomb** se kharcha/DoS. **Har ek ka alag upay.**`,
    `**Defence in depth (parat-dar-parat):** **(1) Pehchaan:** login ke bina upload nahi, **rate limit**. **(2) Seema:** size, type allowlist, magic bytes (pichhla [[validation-mime-type-extension-magic-bytes-size-limits]]). **(3) Scan:** virus scanner. **(4) Quarantine:** pass hone tak koi na dekhe. **(5) Serve safe:** attachment, nosniff, alag domain, CSP. **(6) Nigrani/report:** abuse report, logs, takedown. **Ek parat par bharosa nahi.**`,
    `**ClamAV kya:** **open-source antivirus engine.** **[[clamscan]]** (har baar DB load, dheema) ya **[[clamd]]** (daemon, DB memory me, **tez**; network socket par [[INSTREAM]]). **Signature DB** [[freshclam]] se **roz update** (**sandbox me DB download nahi hua: HTTP GET failed**, to **maine asli signatures nahi, EICAR ka apna hash-signature banakar flow test kiya**). **Version** [[ClamAV 1.5.4]]. **Production me DB update zaroori** warna naye virus nahi pakdega.`,
    `**Asli test (EICAR + custom signature):** **EICAR** ek **sarvajanik, bekhatar test string** jo har antivirus virus maan leta. [[sigtool --md5 eicar.txt > eicar.hdb]] se signature banaya. **Natije:** [[clean.txt: OK]] **exit 0**; [[eicar.txt: ... FOUND]] **exit 1**; **stdin se** ([[cat f | clamscan -]]) bhi **FOUND**; **file ka naam badalkar [[renamed.png]]** karne par bhi **FOUND** (**scanner naam nahi, bytes dekhta**). **Exit codes:** [[0]] saaf, [[1]] virus, [[2]] error (**error ko "saaf" mat maanna**).`,
    `**Scan kab/kahan:** **Server se hokar upload me:** buffer/temp file ko scan, phir storage. **Direct upload me:** file storage me **quarantine prefix** ([[incoming/]]) me jaati, **queue job** ([[inspect]]) **storage se padhe, scan kare**, **saaf to [[ready/]] (ya status ready), virus to hatao + record [[rejected]] + alert** (pichhla [[background-jobs-bullmq]], [[build-image-resize-job-pipeline-after-upload]]). **Scan fail/timeout** par **file ko "pending" hi rakho**, **retry**, **kabhi bina scan ready nahi.** **AWS/managed:** S3 event + Lambda + ClamAV ya **managed malware scan** (**verify**).`,
    `**Scan ki seemayen (sachchai):** **signature par adharit**, **naye/anjaan (zero-day) virus chhoot sakte.** **Encrypted/password zip** andar se scan nahi. **Bahut badi/nested archive** par samay/seema (zip bomb): **archive ki max depth/size**, ya **archive allow hi mat karo.** **Isliye scan sirf ek parat**; **dangerous types allow hi na karo** (exe/script), aur **serve safe** rakho. **False positive** ka hisaab (user ko saaf sandesh).`,
    `**Serve safe (scan par poora bharosa nahi):** **[[Content-Disposition: attachment]]**, **[[X-Content-Type-Options: nosniff]]**, sahi **Content-Type**, **user content alag domain** ([[usercontent.example.com]]), **CSP** (pichhla [[xss-csp-output-sanitize]], [[helmet-security-headers]]). **HTML/SVG** user se **mat serve karo** (ya sanitize). **Office/PDF** download hi, inline preview nahi (ya sandbox preview).`,
    `**Abuse rokna (kharcha/spam):** **Per-user quota** (kul GB, files ki ginti), **rate limit** upload par ([[rate-limiting-express-rate-limit]]), **naye account par sakht seema**, **captcha/email verify**, **size/type ke hisaab se alag limit**, **hot-link rokna** (CDN referrer rule/signed URL), **egress alert** (achanak bahut download), **tay samay baad hatana** (agle [[lifecycle-rules-orphan-file-cleanup-cost-control]]). **Billing alarms.**`,
    `**Content moderation/report:** **Report button**, **admin queue**, **takedown (storage + CDN purge + DB)**, **audit log**, **repeat offenders ban.** **Image moderation APIs** (managed, **verify**) aur **hash-matching** services (**platform niyam/kanoon, alag se dekho**). **Privacy:** moderation ke liye files dekhne wale **staff ka access log + minimum**. **Galtiyan:** (1) **Scan nahi, sirf extension.** (2) **Scan fail ko saaf maan lena.** (3) **Bina quarantine ke sabko dikhana.** (4) **Signature update nahi.** (5) **Archive/bomb seema nahi.** (6) **Scan hi kaafi maan lena.** (7) **Quota/rate limit nahi.** (8) **User HTML apne domain par.** (9) **Takedown me CDN bhoolna.** (10) **Report/audit nahi.**`
  ],
  code:{demo:false, src:`// Scan flow (queue job): quarantine -> scan -> ready / rejected   (clamscan ka exit code 0 saaf, 1 virus, 2 error)
import { spawn } from 'node:child_process';

function scan(stream) {                                   // clamscan - : stdin se (production me clamd INSTREAM tez)
  return new Promise((resolve, reject) => {
    const p = spawn('clamscan', ['--no-summary', '-']);
    let out = ''; p.stdout.on('data', (d) => (out += d));
    p.on('close', (code) => (code === 0 ? resolve({ clean: true }) : code === 1 ? resolve({ clean: false, out }) : reject(new Error('scan error ' + code))));
    stream.pipe(p.stdin);
  });
}

new Worker('inspect', async (job) => {
  const { key } = job.data;                               // incoming/... (quarantine)
  const obj = await s3.send(new GetObjectCommand({ Bucket, Key: key }));
  const r = await scan(obj.Body);                         // error -> throw -> retry; bina scan ready nahi
  if (!r.clean) { await s3.send(new DeleteObjectCommand({ Bucket, Key: key })); await db.files.update(job.data.id, { status: 'rejected' }); return alertAdmin(job.data, r.out); }
  await moveTo(key, 'ready/' + key.slice('incoming/'.length));   // copy + delete
  await db.files.update(job.data.id, { status: 'ready' });
}, { connection });

// Asli test (ClamAV 1.5.4, EICAR + custom signature, official DB download blocked):
//   clean.txt -> OK exit 0 ; eicar.txt -> FOUND exit 1 ; stdin pipe -> FOUND ; renamed.png (EICAR bytes) -> FOUND
// Official signatures + freshclam roz update + clamd INSTREAM + managed scan: maine nahi chalaye, verify karo`, note:`Scan ka exit-code flow asli me chala (EICAR + custom hash signature). Official signature DB download nahi hua, isliye asli virus detection ka daava nahi.`},
  mistakes:[
    `**Scan error ko saaf maan lena.** clamscan exit 2 error hota; error par retry karo aur file ko pending rakho, bina scan ke ready mat karo.`,
    `**Virus scan ko akeli suraksha maan lena.** Naye virus aur encrypted archive chhoot sakte; allowlist, quarantine, safe serving, alag domain aur quota bhi lagao.`],
  quiz:[
    {q:`Upload ki file par virus scan ka flow?`, a:`File **quarantine (incoming/)** me, queue job scan kare (clamd/clamscan), **saaf to ready**, **virus to hatao + rejected + alert**, **scan error par retry aur pending**. Asli test: clean exit 0, EICAR exit 1, file ka naam badalne par bhi pakda.`},
    {q:`Scan ke alawa abuse kaise rokte?`, a:`**Login+rate limit+quota**, type allowlist+size seema, **safe serving** (attachment, nosniff, alag domain, CSP), report/takedown/audit, hot-link aur egress alert, aur purani files ka lifecycle cleanup.`}],
  recap:`Khatre: malware, phishing HTML/SVG, illegal content, storage/bandwidth abuse, zip bomb. Parat: pehchaan, seema, scan, quarantine, safe serve, nigrani. ClamAV clamscan/clamd, freshclam (DB), exit 0/1/2. Asli EICAR flow. Scan seema (zero-day, encrypted). Quota, rate limit, takedown+CDN purge, audit.`,
  can:[`Quarantine -> scan -> ready ka job flow design kar sakte ho.`, `Scan ke saath quota, safe serving aur takedown jaisi parat lagakar abuse ghata sakte ho.`]},
];

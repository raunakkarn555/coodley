// Stage 2.5 · Chapter c2-5-6 · topics 12-15
module.exports = [
{ i:12, slug:'lifecycle-rules-orphan-file-cleanup-cost-control', icon:'rotate', title:'Lifecycle rules, cleanup of orphan files and cost control',
  hook:`Ghar me **purani cheezen** jama hoti jaati hain; **saaf-safai na ho to jagah aur kiraya** dono badhte. **Storage me bhi:** adhoore uploads, hatai gayi user ki files jo storage me rah gayi (**orphans**), purane logs. **Bill chupchaap badhta rehta.** **Lifecycle rules** (storage khud saaf kare) aur **apna orphan sweeper** (DB se milakar) dono chahiye. Maine **sweeper asli me emulator par chalaya**; lifecycle JSON **docs ke hisaab**, live nahi.`,
  points:[
    `**Orphan file kya:** **storage me hai par DB me kisi record se juda nahi.** **Kaise bante:** (1) **direct upload hua par confirm nahi aaya** (tab band, net gaya). (2) **Upload fail/reject** ke baad file hatai nahi. (3) **User/record delete hua** par storage ki file nahi. (4) **Code bug/race** (DB insert fail, file upload ho gayi). (5) **Test/dev data.** **Ulta bhi:** DB me record hai par **file storage me nahi** ("dangling"), jo **404** deta; dono jaanchna.`,
    `**Roka-tham pehle (sabse sasta):** **pending record + key pehle DB me**, **confirm par hi ready** (pichhla [[upload-approaches-multipart-through-server-vs-direct-to-storage]]). **Delete par DB + storage dono** (aur CDN purge), ek **job** me (retry ke saath; pichhla [[background-jobs-bullmq]]). **Reject par file turant hatao** (asli me confirm ne reject par [[DeleteObject]] kiya). **Soft delete** (kuch din baad asli hatao) agar **galti se delete** ka dar.`,
    `**S3 Lifecycle rules (storage khud karta):** **prefix/tag/age** par rule: [[incoming/]] ke objects **1 din baad delete**; **purane logs 30 din baad thandi class** me aur **365 din baad delete**; **purane versions** hatana; **adhoore multipart uploads 7 din baad abort** ([[AbortIncompleteMultipartUpload]]). **API:** [[PutBucketLifecycleConfiguration]]. **Naam/format S3 docs se verify karo**; **R2/B2 me lifecycle ka support alag** ho sakta (pichhla [[s3-alternatives-cloudflare-r2-backblaze-b2-supabase-storage]]).`,
    `**Rule ka chhota namuna (verify karo):** [[{ Rules: [ { ID: 'incoming-1d', Status: 'Enabled', Filter: { Prefix: 'incoming/' }, Expiration: { Days: 1 } }, { ID: 'abort-multipart', Status: 'Enabled', Filter: { Prefix: '' }, AbortIncompleteMultipartUpload: { DaysAfterInitiation: 7 } } ] }]]. **Fayda:** **quarantine me atke aur adhoore uploads** apne aap saaf, **bina code ke.** **Dhyan:** **expiration ka asar permanent**, isliye **prefix sahi** (galat prefix = **galat jagah ka data gaya**); **staging me test.** (**Maine lifecycle live nahi chalaya.**)`,
    `**Orphan sweeper (apna job, asli me chalaya):** **storage ki list** ([[ListObjectsV2]]) banao, **DB ke keys ka set** se milao, **jo DB me nahi aur [[minAge]] (jaise 24 ghante) se purani** use hatao. **Asli test:** upload flow ke baad storage me **4 objects**, DB me 2 **sahi** + 2 **orphan** ([[incoming/u1/orphan-1.png]], [[ready/u1/orphan-2.png]]) dali; sweeper ne **dono orphan pakde** aur [[DeleteObjects]] se **2 hataye.** **Pehle dry-run** (sirf list, hatao mat) phir hatao.`,
    `**Sweeper ke niyam (zaroori):** (1) **minAge** (abhi-abhi upload hui file jiska DB record **abhi ban raha**, use mat hatao; **race**). (2) **Batch** me ([[DeleteObjects]] **ek baar me 1000 tak**; **verify**). (3) **Pagination** ([[ContinuationToken]]; **SDK ka [[paginateListObjectsV2]]**; **emulator me MaxKeys ke saath pagination chala nahi, isliye maine pagination asli me nahi parkha; verify karo**). (4) **Dry-run + ginti log + safety cap** ("**aaj 1000 se zyada hatana ho to ruk jao aur alert**"). (5) **Versioning** ho to **delete marker** ka dhyan. (6) **Sirf apne prefix** par.`,
    `**Ulta sweeper (dangling):** DB ke ready records ko **[[HeadObject]]** se jaanch ke **storage me hai ya nahi**; **nahi to alert/mark broken** (kisi ne manually hata di, bug). **Bahut bade bucket** par **poori list mehngi** (requests ka kharcha) isliye **S3 Inventory** (roz ki report; **verify**) ya **rozana chhote hisso** me. **Scheduler** ([[scheduled-repeatable-jobs-cron-style]]) se raat ko chalao, **idempotent**.`,
    `**Cost control (kya naapein, kya ghatayein):** **storage (GB-mahina)**, **requests**, **egress** (pichhla [[object-storage-basics-s3-buckets-keys-regions-storage-classes]]). **Upay:** (1) **lifecycle se thandi class/delete.** (2) **Original ko compress/webp** (pichhla [[image-processing-sharp-thumbnails-webp]]), **size limits.** (3) **CDN** se egress ghata. (4) **Per-user quota.** (5) **Versions/multipart ka saaf.** (6) **Request ki ginti** (chhote objects ko jodna). (7) **Billing alarm/budget** (**AWS Budgets; verify**), **Cost Explorer** se dekho **kaun sa bucket/prefix** bhaari. **Hamesha dekho: bill roz nahi to hafte me.**`,
    `**Galtiyan:** (1) **Delete par sirf DB se hatana.** (2) **Orphan sweeper bina minAge** (nayi file hat gayi). (3) **Seedha delete, dry-run nahi.** (4) **Lifecycle ka galat prefix** (asli data gaya). (5) **Multipart abort rule nahi** (chhupa kharcha). (6) **Poori list har ghante** (request kharcha). (7) **Dangling check nahi.** (8) **Billing alarm nahi.** (9) **Staging me test nahi.** (10) **Versioning/backup ke bina aggressive delete.**`
  ],
  code:{demo:false, src:`// Orphan sweeper (asli me emulator par chalaya: 2 orphan pakde aur hataye; pagination emulator me nahi parkhi)
async function sweepOrphans({ dryRun = true, minAgeMs = 24 * 3600 * 1000, cap = 1000 } = {}) {
  const known = new Set((await db.files.allKeys()));                        // DB me jitni keys (ready/pending)
  const orphans = [];
  for await (const page of paginateListObjectsV2({ client: s3 }, { Bucket })) {     // pagination SDK se (verify)
    for (const o of page.Contents ?? []) {
      const old = Date.now() - o.LastModified.getTime() > minAgeMs;           // abhi-abhi ki file mat chhuo (race)
      if (!known.has(o.Key) && old) orphans.push(o.Key);
    }
  }
  if (orphans.length > cap) { alertAdmin('orphans bahut: ' + orphans.length); return { aborted: true }; }   // safety cap
  console.log('orphans', orphans.length, dryRun ? '(dry-run)' : '(hata raha)');
  if (!dryRun) for (let i = 0; i < orphans.length; i += 1000)
    await s3.send(new DeleteObjectsCommand({ Bucket, Delete: { Objects: orphans.slice(i, i + 1000).map((Key) => ({ Key })) } }));
  return { orphans };
}

// Lifecycle (docs se, verify karo): incoming/ 1 din baad delete + adhoore multipart 7 din baad abort
const lifecycle = { Rules: [
  { ID: 'incoming-1d', Status: 'Enabled', Filter: { Prefix: 'incoming/' }, Expiration: { Days: 1 } },
  { ID: 'abort-multipart', Status: 'Enabled', Filter: { Prefix: '' }, AbortIncompleteMultipartUpload: { DaysAfterInitiation: 7 } },
] };
// await s3.send(new PutBucketLifecycleConfigurationCommand({ Bucket, LifecycleConfiguration: lifecycle }));   // staging me pehle`, note:`Sweeper ne asli me do orphan pakde aur hataye; minAge, dry-run aur cap safety ke liye. Lifecycle JSON aur S3 Inventory docs se verify karo, live nahi chalaye.`},
  mistakes:[
    `**Orphan sweeper me minAge na rakhna.** Abhi-abhi upload hui file jiska DB record ban raha ho use hat deta hai; kam se kam kuch ghante purani files hi hatao aur pehle dry-run chalao.`,
    `**Lifecycle rule ka prefix galat rakhna.** Expiration permanent hota aur asli data bhi ud sakta; rule pehle staging me jaancho aur sirf incoming jaise saaf prefix par lagao.`],
  quiz:[
    {q:`Orphan files kaise banti aur kaise saaf karein?`, a:`**Confirm na aana, reject ke baad na hatana, record delete par storage chhodna, bug.** **Roko:** pending record, delete job, reject par turant hatao. **Saaf:** lifecycle rules + sweeper (storage list vs DB keys, minAge, dry-run, batch delete).`},
    {q:`Storage ka kharcha kaise control?`, a:`Storage+requests+egress dekho. **Lifecycle (thandi class/delete/abort multipart), webp compress, CDN, quota, versions saaf, billing alarm**, aur Cost Explorer se prefix-wise bhaari hissa pehchano.`}],
  recap:`Orphan (storage me, DB me nahi) aur dangling (DB me, storage me nahi). Roko: pending+confirm, delete job, reject par hatao. Lifecycle: prefix/age rules, abort multipart (verify). Sweeper: list vs DB, minAge, dry-run, batch 1000, cap. Cost: storage/requests/egress, compress, CDN, quota, budget alarm.`,
  can:[`Orphan sweeper job aur lifecycle rules ka surakshit design kar sakte ho.`, `Storage ke kharche ko naap kar ghatane ke upay laga sakte ho.`]},

{ i:13, slug:'build-avatar-document-upload-presigned-s3-progress-bar-validation', icon:'book', title:'Build: avatar and document upload with presigned S3 URLs, client progress bar and server-side validation',
  hook:`Ab **chapter ke saare tukde jodte** hain: **avatar (image) aur document (PDF)** ka **presigned S3 upload**, **client par progress bar**, aur **server par kadi jaanch.** Poora flow **local S3 emulator** par chalaya: **sahi file paas, nakli file reject, size ka jhooth reject, doosre user ka confirm 404, dobara confirm safe.** **Asli AWS par chalane se pehle** kuch baatein **verify karo** (neeche).`,
  points:[
    `**Kya banana hai:** **do tarah ke upload** ([[avatar]]: png/jpeg/webp, **2 MB tak**; [[document]]: pdf, **10 MB tak**). **Flow:** [[POST /uploads/sign]] -> client **S3 par PUT (progress bar)** -> [[POST /uploads/:id/confirm]] -> server **jaanch** -> **ready.** **Storage:** pehle [[incoming/]] (quarantine), pass hone par [[ready/]]. **DB:** [[uploads(id, userId, key, kind, contentType, declared, status)]] (**pending / ready / rejected**). Pichhle sab topic isi me.`,
    `**Step 1: sign (server ki pehli jaanch):** [[kind]] allowed? **declared type allowlist me?** **declared size seema me?** **Asli:** [[exe]] ka type maanga to **415**, galat kind **400**, badi size **413.** Phir **key server banaye:** [[incoming/<userId>/<uuid>.<ext>]] (ext **type se**, client ke naam se nahi), **pending record**, aur **presigned PUT** ([[expiresIn: 300]], [[signableHeaders: content-type]]; pichhla [[presigned-urls-for-upload-and-download]]). **Jawab:** [[{ id, url }]].`,
    `**Step 2: client (progress bar):** file chuno -> **sign maango** -> **XHR PUT** ([[x.upload.onprogress]] se **%**, pichhla [[large-files-multipart-resumable-uploads-progress-ui]]) -> **100% par confirm** call -> **status dikhao** (ready/rejected). **Avatar preview** [[URL.createObjectURL(file)]]. **Client-side jaanch (type/size) sirf UX** (asli jaanch server). **Content-Type header** wahi jo sign me ([[file.type]]). **Cancel** ([[x.abort()]]), **retry**, **error message** saaf.`,
    `**Step 3: confirm (asli jaanch, server par):** (a) **record usi user ka?** (**doosre user par 404**, asli me). (b) **pehle se ready? to wahi jawab** (**dobara confirm safe**, asli me [[again: true]]). (c) [[HeadObject]]: **file storage me hai? size seema ke andar?** (asli me **declared 1 KB par asli 3 MB** -> **reject: "size seema se bahar"**). (d) [[GetObject Range bytes=0-4095]] se **shuru ke bytes** padho, **magic bytes** se **asli type** ([[file-type]]) **aur declared se milao** (asli me **text ko png bata kar** -> **reject: "asli type unknown != image/png"**). (e) pass to **[[ready/]] me copy + [[incoming/]] se delete**, [[Cache-Control: immutable]], status **ready**.`,
    `**Asli natije (emulator par, sab chalaya):** **sahi png avatar:** PUT 200, confirm **200 ready.** **Text ko png bata kar:** PUT 200, confirm **422 rejected.** **Declared 1 KB / asli 3 MB:** confirm **422 rejected.** **Exe type:** sign **415.** **Pdf document** (magic bytes sahi): **ready.** **Dobara confirm:** **200 ready (again).** **Doosre user ka confirm: 404.** **Orphan sweeper:** 2 orphan pakde aur hataye (pichhla [[lifecycle-rules-orphan-file-cleanup-cost-control]]).`,
    `**Avatar ke liye aage ka kadam:** ready hone par **job** se **webp me dobara encode + thumbnail** ([[image-processing-sharp-thumbnails-webp]], [[build-image-resize-job-pipeline-after-upload]]), **EXIF hatao**, [[users.avatarKey]] **DB me badlo**, **purana avatar hatao** (uuid key: **naya key, purana delete**). **Dikhane me CDN URL** ([[cdn-in-front-of-storage-cloudfront-cloudflare]]). **Document:** **private**, download par **authorization + presigned GET** (pichhla [[public-vs-private-files-access-control]]), **virus scan job** ([[virus-scanning-and-abuse-prevention]]) ready se pehle.`,
    `**Suraksha ki list:** **login zaroori**, **rate limit sign par**, **quota**, **key server tay**, **content-type bandha**, **confirm me jaanch**, **bucket private**, **CORS sirf apne origin** ([[AllowedOrigins]], [[PUT]]; pichhla [[cors]]), **expiry chhota**, **IAM user sirf [[incoming/*]] par [[PutObject]]** (least privilege; **verify**), **logs me URL nahi**, **audit.** **Emulator ki seema:** **usne presigned signature/content-type ko sakhti se nahi jaancha**, isliye **asli S3 par** wahi flow **staging me phir se chalao** (galat content-type/badli key par **403** aana chahiye; **verify**).`,
    `**Testing:** **unit:** sign ke niyam (type/size/kind). **Integration (supertest + emulator/MinIO):** upar ke saare raaste. **Race:** **do confirm ek saath** -> **ek hi ready** (conditional update; pichhla [[idempotent-jobs-duplicate-handling]]). **Aage ka kaam:** **multipart badi file**, **resumable**, **malware scan ka asli DB (freshclam)**, **dashboard/metrics** (upload fail ratio, pending ki umr).`,
    `**Galtiyan (is project me):** (1) **Client ke type/size par bharosa.** (2) **Confirm me jaanch nahi.** (3) **Key client se.** (4) **Public bucket.** (5) **Content-type signature me nahi.** (6) **Doosre user ka confirm/download.** (7) **Confirm idempotent nahi.** (8) **Quarantine nahi.** (9) **Orphan saaf-safai nahi.** (10) **Emulator ke bharose asli S3 ki suraksha maan lena.** (11) **CORS me sab origin (star).**`
  ],
  code:{demo:false, src:`// SERVER (asli me emulator par chalaya)
const RULES = { avatar: { types: { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }, max: 2 * 1024 * 1024 },
                document: { types: { 'application/pdf': 'pdf' }, max: 10 * 1024 * 1024 } };

app.post('/uploads/sign', requireAuth, async (req, res) => {
  const { kind, contentType, size } = req.body; const r = RULES[kind];
  if (!r) return res.status(400).json({ e: 'kind' });
  if (!r.types[contentType]) return res.status(415).json({ e: 'type allowed nahi' });
  if (!(size > 0 && size <= r.max)) return res.status(413).json({ e: 'size' });
  const id = crypto.randomUUID(), key = 'incoming/' + req.user.id + '/' + id + '.' + r.types[contentType];   // key server tay
  db.uploads.set(id, { id, key, userId: req.user.id, kind, contentType, declared: size, status: 'pending' });
  const url = await getSignedUrl(s3, new PutObjectCommand({ Bucket, Key: key, ContentType: contentType }), { expiresIn: 300, signableHeaders: new Set(['content-type']) });
  res.json({ id, url });
});

app.post('/uploads/:id/confirm', requireAuth, async (req, res) => {
  const u = db.uploads.get(req.params.id);
  if (!u || u.userId !== req.user.id) return res.sendStatus(404);              // doosre user: 404
  if (u.status === 'ready') return res.json({ status: 'ready', again: true });   // idempotent
  const head = await s3.send(new HeadObjectCommand({ Bucket, Key: u.key }));
  if (head.ContentLength > RULES[u.kind].max) return reject(u, 'size seema se bahar');     // reject = DeleteObject + status rejected
  const part = await s3.send(new GetObjectCommand({ Bucket, Key: u.key, Range: 'bytes=0-4095' }));
  const real = await fileTypeFromBuffer(Buffer.from(await part.Body.transformToByteArray()));
  if (!real || real.mime !== u.contentType) return reject(u, 'asli type ' + (real?.mime || 'unknown'));
  await moveToReady(u);                                                         // copy ready/ + delete incoming/
  res.json({ status: 'ready' });
});

// CLIENT: sign -> XHR PUT (progress) -> confirm
// const { id, url } = await (await fetch('/uploads/sign', {...})).json();
// await putWithProgress(url, file, setPct);  await fetch('/uploads/' + id + '/confirm', { method: 'POST' });
// Asli: sahi png ready | text-as-png 422 | declared 1KB/asli 3MB 422 | exe sign 415 | pdf ready | dobara confirm 200 again | doosra user 404`, note:`Poora sign, upload, confirm flow emulator par chala. Emulator presigned signature/content-type ko poori tarah nahi jaanchta, isliye asli S3 par staging me dobara chalao.`},
  mistakes:[
    `**Sirf client ki jaanch ya declared type par bharosa karna.** Server sign me allowlist aur confirm me size aur magic bytes jaancho, nakli file ko reject karke storage se hatao.`,
    `**Emulator par chalte flow ko asli S3 ki suraksha maan lena.** Emulator signature aur content-type ko poori tarah nahi jaanchta; asli S3 par staging me galat content-type aur badli key ka test karo.`],
  quiz:[
    {q:`Is project me confirm kadam kya jaanchta?`, a:`**Record usi user ka** (warna 404), **pehle se ready to wahi jawab**, **HeadObject se size**, **Range GET + magic bytes se asli type = declared**, phir **ready/ me copy + incoming delete.** Fail par **file delete + rejected (422).**`},
    {q:`Presigned upload me kaun si parat kaun rokti?`, a:`**Sign:** auth, kind/type/size allowlist, server key. **Presigned:** expiry, content-type (signableHeaders), CORS. **Confirm:** size, magic bytes, ownership, idempotency. **Baad me:** scan, reprocess, lifecycle sweeper.`}],
  recap:`Avatar(png/jpg/webp, 2MB) + document(pdf, 10MB). Sign: auth+allowlist, server key incoming/, pending, presigned PUT (content-type). Client XHR progress, confirm. Confirm: owner, idempotent, Head size, Range magic bytes, ready/ copy. Asli: png ready, text-as-png/size jhooth reject, exe 415, doosra user 404. Aage: reprocess, scan, sweeper. Emulator seema: staging me asli S3.`,
  can:[`Presigned S3 upload ka poora sign, progress aur confirm flow validation ke saath bana sakte ho.`, `Har raaste (nakli, bada, doosra user, dobara confirm) ko test se dikha sakte ho.`]},

{ i:14, slug:'interview-why-presigned-urls-instead-of-uploading-through-your-server', icon:'help', title:'Interview: Why use presigned URLs instead of uploading through your server?',
  hook:`Sawal seedha lagta: **"presigned URL kyun, server se kyun nahi?"** Par achha jawab **dono taraf ke fayde-nuksan** batata, na ki **"presigned behtar hai"** ka ek tarafa naara. **Bhaari bytes ka bojh kisne uthaya, jaanch kab hui, aur kaun si naye jokhim aaye** — ye teen baatein bolo.`,
  points:[
    `**Ek line ka jawab:** "**File ke bytes tumhare server se guzarne se bandwidth, memory, CPU aur connection ka bojh tumhare par aata; presigned URL me server sirf ijazat (chhota signed URL) deta aur bytes seedha storage me jaate, isliye scale sasta aur aasaan; badle me jaanch baad me (confirm kadam) karni padti.**"`,
    `**Fayda 1: scale aur kharcha.** **100 MB x 50 log ek saath** server se hokar = **5 GB** ka bojh (agar buffer); direct me **S3 sambhalta**, server par **kuch KB ke sign requests.** **Kam servers**, **kam egress/ingress tumhare taraf**, **bhaari upload se API dhima nahi.** (Pichhla [[upload-approaches-multipart-through-server-vs-direct-to-storage]].)`,
    `**Fayda 2: seemayen hatti.** **Serverless/proxy ki body-size aur timeout seema** (Lambda/kuch platforms par chhoti, **verify karo**) **bade upload ko rokti**; **direct** me wo seema nahi lagti. **Badi/lambi upload** (multipart/resumable) **seedha storage ke saath** (pichhla [[large-files-multipart-resumable-uploads-progress-ui]]). **Storage ki durability aur raftar** seedha milti.`,
    `**Fayda 3: kam gupt data ka bojh.** **Presigned URL me sirf ek key, ek kaam, thode samay ke liye** (asli me **method, bucket, key, expiry signature me bandhe**; key badlo to signature alag). **Access keys client ko nahi** jaati. **Server se hokar** me bhi keys server par hi, par **server hi bottleneck.**`,
    `**Nuksan/keemat (zaroor bolo):** (1) **Server ne file dekhi hi nahi**, jaanch **baad me** (confirm + magic bytes + scan + reprocess); **anaath/adhoora** upload (pending record + sweeper). (2) **Presigned PUT size nahi rokta** (asli me 5 MB chali gayi); **POST policy** ya baad ki jaanch. (3) **Default me content-type signature me nahi bandhta** (signableHeaders). (4) **Bearer token** jaisa: URL leak = us samay tak access. (5) **CORS setup**, **zyada flow** (sign, upload, confirm), **debug mushkil.** (6) **Emulator/test me asli S3 ki sakhti nahi.**`,
    `**Kab server se hokar hi behtar:** **chhoti files** (avatar 1-2 MB) jahan **seedhi jaanch/resize** chahiye; **sakht pehle-jaanch** (KYC) jo **file store hone se pehle** zaroori; **simple app, kam traffic.** **Hybrid:** chhoti server se, badi direct. **"Dono ka sahi use" jawab me jeet** hai.`,
    `**Presigned URL surakshit kaise banate (follow-up):** **login + authorization**, **key server tay (uuid)**, **chhota expiry (5 min)**, **content-type signableHeaders**, **size ke liye POST policy ya confirm me check**, **bucket private**, **CORS sirf apne origin**, **IAM least privilege**, **confirm par magic bytes + scan**, **quarantine/incoming prefix**, **orphan lifecycle.** (Pichhla [[presigned-urls-for-upload-and-download]], [[build-avatar-document-upload-presigned-s3-progress-bar-validation]].)`,
    `**Interview follow-ups:** "**Koi doosre ki file overwrite kare to?**" -> **key server tay, uuid.** "**URL leak ho to?**" -> **chhota expiry, ek key.** "**Size kaise rokein?**" -> **POST content-length-range / confirm.** "**Virus?**" -> **quarantine + scan job.** "**Upload poora hua ye server ko kaise pata?**" -> **client confirm + (S3 event notification; verify).** "**Serverless limit?**" -> **direct upload.** **Galtiyan jawab me:** "**presigned hamesha behtar**", jaanch ka zikr nahi, bearer jokhim chhodna.`
  ],
  code:{demo:false, src:`// Jawab ka dhaancha: bojh kisne uthaya + jaanch kab + naye jokhim

// SERVER SE HOKAR:   client --(poori file)--> API server --(poori file)--> S3
//   + saral, seedhi jaanch/resize     - bandwidth/memory/CPU tumhare, scale mehnga, platform body-size seema

// PRESIGNED (DIRECT): client --(sign request, KB)--> API ; client --(poori file)--> S3 seedha ; client --(confirm)--> API
//   + bhaari bytes S3 par, scale sasta, badi files   - jaanch baad me, anaath uploads, bearer URL, CORS, size seema alag

// Nuksan ke upay (jo bolne se jawab pakka hota):
//   sign:    auth + kind/type/size allowlist, key server tay (uuid), expiry 5 min, signableHeaders content-type
//   storage: bucket private, incoming/ quarantine, CORS sirf apna origin, IAM least privilege
//   confirm: ownership, HeadObject size, Range GET + magic bytes, idempotent, scan job, ready/ me le jao
//   safai:   pending record + orphan sweeper + lifecycle (incoming/ 1 din, multipart abort)
// Asli nateeje (emulator): presigned PUT par 5MB seema nahi lagi ; default SignedHeaders = host (content-type bandha nahi);
//   confirm ne text-as-png aur size ka jhooth reject kiya ; doosre user ka confirm 404`, note:`Jawab ka dhaancha aur nuksan ke upay. Asli nateeje emulator par ke hain; Lambda/proxy ki body limit aur S3 event notifications docs se verify karo.`},
  mistakes:[
    `**Presigned URL ko bina nuksan wala bata dena.** Jaanch baad me hoti, size nahi rukta, content-type default me bandha nahi hota aur URL bearer jaisa hai; fayde ke saath ye bhi bolo aur upay batao.`,
    `**Kehna ki server se upload hamesha galat hai.** Chhoti files aur sakht pehle-jaanch me server se hokar saral aur surakshit hai; hybrid chunna sahi jawab hai.`],
  quiz:[
    {q:`Presigned URL ke mukhya fayde aur keemat?`, a:`**Fayde:** bytes seedha storage me (scale/kharcha), platform body-size seema se mukti, badi/resumable files, keys client ko nahi. **Keemat:** jaanch baad me (confirm, magic bytes, scan), PUT size nahi rokta, content-type default me bandha nahi, bearer URL, CORS aur extra flow.`},
    {q:`Presigned upload ko surakshit kaise karein?`, a:`Auth + allowlist, **server-tay uuid key**, chhota expiry, signableHeaders content-type, size ke liye POST policy/confirm, private bucket + quarantine, confirm me magic bytes + scan, CORS/IAM sakht, lifecycle se orphan saaf.`}],
  recap:`Presigned = bytes seedha storage, server sirf ijazat: scale/kharcha/seema ke fayde. Keemat: baad ki jaanch, size (PUT), content-type, bearer URL, CORS, flow. Chhoti/sakht-jaanch files server se; hybrid. Surakshit: auth, uuid key, expiry, signable headers, private bucket, confirm+scan, lifecycle.`,
  can:[`Presigned vs server upload ka santulit jawab 60 second me de sakte ho.`, `Presigned URL ke naye jokhim aur unke upay samjha sakte ho.`]},

{ i:15, slug:'interview-how-do-you-secure-user-uploaded-files', icon:'help', title:'Interview: How do you secure user-uploaded files?',
  hook:`"**User ki files kaise surakshit karoge?**" me **ek upay bolna** (jaise "virus scan") kaafi nahi. Asli jawab **parat-dar-parat (defence in depth)**: **upload se pehle, upload ke dauran, upload ke baad, aur dikhate waqt.** Is chapter ne jo **asli me chala kar** dekha, wahi yahan **ek checklist** me.`,
  points:[
    `**Seedha jawab (30 s):** "**Ek upay par bharosa nahi. Pehle pehchaan (auth, rate limit, quota); phir allowlist, size aur magic bytes se jaanch; phir quarantine me scan aur re-encode; bucket private rakhna aur access check ke saath signed URL; aur serve karte waqt attachment, nosniff, alag domain aur CDN; aur lifecycle/audit se saaf-safai.**"`,
    `**Parat 1: pehchaan aur seema:** **login zaroori**, **rate limit**, **per-user quota** (GB/ginti), **naye account par sakht seema**, **captcha/email verify.** (Pichhla [[rate-limiting-express-rate-limit]], [[virus-scanning-and-abuse-prevention]].) **Asli jaanch bina auth ke upload nahi**; **auth se pehle multer nahi** (anjaan ko bhaari upload ka mauka na do).`,
    `**Parat 2: validation (client par nahi, server par):** **allowlist type**, **size seema** (proxy, multer, POST condition, confirm), **magic bytes** (asli me **text ko png bata kar bheji file pakdi gayi**, [[file-type]] ne unknown diya), **extension/mime par bharosa nahi**, **apna uuid naam** (asli me [[../../etc/passwd.PNG]] ka naam hata aur uuid mila), **pixel limit** (asli me 36 MP wali 103 KB png ko limit ne roka), **SVG/HTML allow nahi ya sanitize.** (Pichhla [[validation-mime-type-extension-magic-bytes-size-limits]], [[multer-multipart-uploads-express]].)`,
    `**Parat 3: process aur scan:** **quarantine ([[incoming/]]) me rakho**, **virus scan** (asli me EICAR **FOUND exit 1**, naam badalne par bhi pakda; **error par bina scan ready nahi**), **images ko dobara encode** ([[sharp]]: **EXIF/GPS hatta**, sirf asli image bachi). **Pass hone par hi [[ready/]]**, fail par **delete + rejected + alert.** (Pichhla [[image-processing-sharp-thumbnails-webp]].)`,
    `**Parat 4: storage aur access control:** **bucket private**, **Block Public Access**, **IAM least privilege** (sirf zaroori prefix/action), **keys code me nahi, role se**, **key server tay uuid** (overwrite/guess se bachav), **access check (owner/role/share) phir chhota presigned GET** (**IDOR** se bacho; doosre user par **404**, asli me), **encryption at rest** (SSE; **verify**) aur **HTTPS** (pichhla [[public-vs-private-files-access-control]], [[object-storage-basics-s3-buckets-keys-regions-storage-classes]]).`,
    `**Parat 5: serve safe:** [[Content-Disposition: attachment]], [[X-Content-Type-Options: nosniff]], sahi [[Content-Type]], **user content alag domain** (cookies na chhuyen), **CSP**, **private ko no-store**, **public ko CDN ke peeche (uuid + immutable)**, **presigned URL ko cache/log me nahi.** (Pichhla [[cdn-in-front-of-storage-cloudfront-cloudflare]], [[xss-csp-output-sanitize]], [[helmet-security-headers]].)`,
    `**Parat 6: nigrani aur saaf-safai:** **audit log** (kisne kaun si private file dekhi), **abuse report/takedown (storage + CDN purge + DB)**, **orphan sweeper + lifecycle** (asli me 2 orphan pakde), **billing/egress alarm**, **metrics** (reject ratio, pending ki umr, scan fail), **retention/delete niyam** (privacy kanoon **verify karo**). (Pichhla [[lifecycle-rules-orphan-file-cleanup-cost-control]].)`,
    `**Presigned ke khaas jokhim:** **PUT size nahi rokta** (asli me 5 MB chali), **content-type default me bandha nahi** (SignedHeaders = host) -> **signableHeaders**, **bearer URL** (chhota expiry), **emulator ne signature poora nahi jaancha** isliye **staging me asli S3 par test.** **Follow-ups:** "**SVG?**" -> allow nahi/sanitize + alag domain. "**Zip bomb?**" -> archive allow nahi/depth-size seema. "**Zero-day virus?**" -> scan ek parat, baaki parat bhi. **Galtiyan jawab me:** sirf "virus scan", "extension check", "bucket public + CDN", client-side jaanch.`
  ],
  code:{demo:false, src:`// Checklist (har line is chapter me asli me dekhi gayi ya docs-verify ke saath likhi)

// 1 PEHCHAAN   login zaroori, rate limit, quota, auth pehle phir multer
// 2 JAANCH     allowlist + size + magic bytes (file-type) + apna uuid naam + limitInputPixels ; SVG/HTML allow nahi
//                asli: text-as-png reject | 36MP png bomb reject | ../../etc/passwd.PNG -> uuid
// 3 PROCESS    incoming/ quarantine -> scan (clamav exit 0/1/2) -> sharp re-encode (EXIF hatta) -> ready/
//                asli: EICAR FOUND (naam badalne par bhi) | error par bina scan ready nahi
// 4 ACCESS     private bucket, Block Public Access, IAM least privilege, key uuid, owner check -> 60s presigned GET
//                asli: doosre user 404 | presigned me response-content-disposition attachment
// 5 SERVE      attachment + nosniff + alag domain + CSP ; private no-store ; public CDN + immutable
// 6 NIGRANI    audit, takedown (storage+CDN+DB), orphan sweeper + lifecycle, billing alarm, metrics
//                asli: sweeper ne 2 orphan pakde

// Presigned jokhim: PUT size nahi rokta | content-type bandha nahi (signableHeaders) | bearer URL | emulator sakht nahi
// Verify karo: SSE encryption, lifecycle JSON, OAC/signed URL, official ClamAV signatures, privacy/retention kanoon`, note:`Chapter ke saare asli nateeje ek checklist me. Official virus signatures, SSE, CDN signed URL aur kanooni retention niyam verify karo.`},
  mistakes:[
    `**Ek hi upay (jaise sirf virus scan ya extension check) ko suraksha maan lena.** Har parat alag khatra rokti hai; pehchaan, jaanch, scan, private storage, safe serving aur nigrani sab batao.`,
    `**Bucket public rakhkar CDN aur "uuid" par bharosa karna.** Uuid secret nahi hai aur public bucket seedha khula; bucket private, access check aur signed URL rakho.`],
  quiz:[
    {q:`User files ki suraksha ke mukhya layers?`, a:`**Pehchaan/quota, validation (allowlist, size, magic bytes, naam), quarantine+scan+re-encode, private bucket + access check + signed URL, safe serving (attachment, nosniff, alag domain, CSP), audit/lifecycle/takedown.** Ek par bharosa nahi.`},
    {q:`Presigned upload me khaas jokhim aur upay?`, a:`**PUT size nahi rokta** (POST policy/confirm), **content-type default me bandha nahi** (signableHeaders), **URL bearer** (chhota expiry, logs me nahi), emulator ne sakhti nahi dikhayi (staging me asli S3 test). Confirm me magic bytes + scan.`}],
  recap:`Defence in depth: pehchaan/quota, validation (allowlist, size, magic bytes, uuid naam, pixels, SVG), quarantine+scan+re-encode, private bucket + owner check + presigned GET, safe serving, audit+takedown+lifecycle. Presigned: size, content-type, bearer, staging test. Ek upay kaafi nahi.`,
  can:[`Upload ki files ki suraksha ka parat-dar-parat jawab de sakte ho.`, `Har parat ke peeche asli khatra aur uska upay bata sakte ho.`]},
];

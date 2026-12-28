// Extra depth for Stage 2.5 · File Uploads · topics 8-15
module.exports = {
'cdn-in-front-of-storage-cloudfront-cloudflare': {
  deep:[
    ['uuid key + immutable', `File badli to **naya key**, isliye **Cache-Control: public, max-age=31536000, immutable** bina darr. Asli me save ke baad HEAD par wahi header laut aaya (emulator). Overwrite par invalidation aakhri upay.`],
    ['Private bucket + CDN', `Bucket private, sirf CDN ko origin access (OAC; verify). Presigned URL cache me nahi. User HTML alag domain. Staging me [[curl -I]] se x-cache/age dekho.`]],
  compare:{title:'Cache', head:['File','Cache-Control'], rows:[
    ['Public uuid image','public, max-age=31536000, immutable'],
    ['Private download','private, no-store'],
    ['Overwrite wali key','Chhota max-age ya invalidation']]},
  before:[['caching-and-delivery','Caching.'],['public-vs-private-files-access-control','Public vs private.']],
  after:[['large-files-multipart-resumable-uploads-progress-ui','Badi files.']] },

'large-files-multipart-resumable-uploads-progress-ui': {
  deep:[
    ['Asli nateeje', `lib-storage Upload: **22 MB, 5 MB parts, 5 progress events, last loaded 23068672**; abort par AbortError. Resume: **786432 par tuta, HEAD se offset, 2097152 tak poora**. Browser XHR: 30 MB loopback par sirf 2 progress events (asli network par zyada).`],
    ['Seemayen', `S3 part min 5 MB, max 10,000 parts (verify). Browser multipart me ETag expose karna zaroori (CORS). Adhoore parts ke liye abort + lifecycle.`]],
  compare:{title:'Tareeka', head:['Tareeka','Kab'], rows:[
    ['Single PUT','Chhoti file'],
    ['Multipart','Badi file, parallel parts'],
    ['Resumable (tus/offset)','Kharab network']]},
  before:[['streams-pipe-pipeline','Streams.'],['build-retry-exponential-backoff','Retry.']],
  after:[['image-processing-sharp-thumbnails-webp','Image processing.']] },

'image-processing-sharp-thumbnails-webp': {
  deep:[
    ['Asli size (2400x1600 test image)', `Original jpeg q92 **1243 KB**. 800w: **jpeg 34.4 KB, webp 12.3 KB, avif 3.1 KB (avif 1161 ms)**; thumb 200w webp 1.0 KB. Banawati image, asli photo par alag.`],
    ['fit aur EXIF', `300x300 par cover/contain/fill = 300x300, **inside = 300x200**. EXIF 264 bytes webp ke baad nahi; keepExif() me rahi. **36 MP png (103 KB) ko limitInputPixels 24 MP ne roka.**`]],
  compare:{title:'Format', head:['Format','Size (800w)','Dhyan'], rows:[
    ['JPEG','34.4 KB','Sabse compatible'],
    ['WebP','12.3 KB','Safe default'],
    ['AVIF','3.1 KB','Encode dheema']]},
  before:[['images-alt-srcset','srcset.'],['build-image-resize-job-pipeline-after-upload','Resize pipeline.']],
  after:[['virus-scanning-and-abuse-prevention','Virus aur abuse.']] },

'virus-scanning-and-abuse-prevention': {
  deep:[
    ['Asli ClamAV 1.5.4 test', `Official DB download nahi hua (freshclam HTTP fail), isliye **EICAR ka custom hash-signature**: clean **exit 0**, EICAR **FOUND exit 1**, stdin se bhi, **naam badalne par bhi**. Exit 2 = error, saaf mat maano. Asli virus detection ka daava nahi.`],
    ['Parat', `Pehchaan/quota, allowlist, quarantine+scan, safe serve (attachment, nosniff, alag domain), takedown+CDN purge, audit. Scan zero-day aur encrypted archive nahi pakadta.`]],
  compare:{title:'Scanner', head:['Tool','Kab'], rows:[
    ['clamscan','Chhota/test, har baar DB load'],
    ['clamd (INSTREAM)','Production, tez'],
    ['Managed scan','Cloud events (verify)']]},
  before:[['validation-mime-type-extension-magic-bytes-size-limits','Validation.'],['background-jobs-bullmq','Queue.']],
  after:[['lifecycle-rules-orphan-file-cleanup-cost-control','Cleanup.']] },

'lifecycle-rules-orphan-file-cleanup-cost-control': {
  deep:[
    ['Sweeper (asli, emulator)', `Storage list vs DB keys: **2 orphan pakde aur DeleteObjects se hataye**. minAge, dry-run, cap, batch 1000. **Emulator me MaxKeys pagination chala nahi**, isliye paginateListObjectsV2 verify karo.`],
    ['Lifecycle', `incoming/ 1 din baad delete, adhoore multipart 7 din baad abort, thandi class/purane versions. Format docs se verify; prefix galat to asli data jaata; staging me test.`]],
  compare:{title:'Saaf karne ke tareeke', head:['Tareeka','Kaun'], rows:[
    ['Lifecycle rule','Storage khud'],
    ['Orphan sweeper','Tumhara job (DB se milan)'],
    ['Delete job','Record hatne par']]},
  before:[['scheduled-repeatable-jobs-cron-style','Scheduler.'],['object-storage-basics-s3-buckets-keys-regions-storage-classes','Kharcha.']],
  after:[['build-avatar-document-upload-presigned-s3-progress-bar-validation','Project.']] },

'build-avatar-document-upload-presigned-s3-progress-bar-validation': {
  deep:[
    ['Asli natije (emulator)', `Sahi png **ready**; text-as-png **422 rejected**; declared 1 KB/asli 3 MB **422**; exe type **sign 415**; pdf **ready**; dobara confirm **200 again**; **doosre user 404**; sweeper ne 2 orphan hataye.`],
    ['Emulator ki seema', `s3rver ne presigned signature/content-type sakhti se nahi jaanchi (galat content-type/badli key par 200 diya). **Asli S3 par staging me phir test**; wahan 403 aana chahiye (verify).`]],
  compare:{title:'Kaun jaanchta', head:['Kadam','Jaanch'], rows:[
    ['Sign','Auth, type/size allowlist, server key'],
    ['Presigned','Expiry, content-type, CORS'],
    ['Confirm','Owner, size, magic bytes, idempotent']]},
  before:[['virus-scanning-and-abuse-prevention','Scan.'],['supertest-express-integration-tests','Supertest.']],
  after:[['interview-why-presigned-urls-instead-of-uploading-through-your-server','Interview.']] },

'interview-why-presigned-urls-instead-of-uploading-through-your-server': {
  deep:[
    ['Santulit jawab', `Fayda: bytes storage me (scale, kharcha, platform seema, badi files). Keemat: jaanch baad me, PUT size nahi rokta, content-type default me bandha nahi, bearer URL, CORS. Chhoti/sakht jaanch ke liye server se hokar; hybrid.`],
    ['Follow-up', `Overwrite? uuid key. Leak? chhota expiry. Size? POST policy/confirm. Virus? quarantine+scan. Upload poora hua? confirm (ya S3 event, verify).`]],
  compare:{title:'Kab kaun', head:['Sthiti','Raasta'], rows:[
    ['Avatar 2 MB, seedhi resize','Server se'],
    ['Video/PDF badi','Direct'],
    ['Sakht pehle-jaanch (KYC)','Server ya quarantine']]},
  before:[['build-avatar-document-upload-presigned-s3-progress-bar-validation','Project.'],['presigned-urls-for-upload-and-download','Presigned.']],
  after:[['interview-how-do-you-secure-user-uploaded-files','Security interview.']] },

'interview-how-do-you-secure-user-uploaded-files': {
  deep:[
    ['Chhe parat', `Pehchaan/quota -> validation (allowlist, size, magic bytes, uuid naam, pixels, SVG) -> quarantine+scan+re-encode -> private bucket + owner check + presigned GET -> safe serve (attachment, nosniff, alag domain) -> audit/takedown/lifecycle.`],
    ['Asli saboot', `text-as-png reject, 36 MP bomb reject, uuid naam, EICAR FOUND (naam badalne par bhi), doosre user 404, 2 orphan saaf. Presigned ke jokhim: PUT size, content-type, bearer.`]],
  compare:{title:'Parat aur khatra', head:['Parat','Khatra'], rows:[
    ['Validation','Nakli type, bomb'],
    ['Scan','Malware'],
    ['Private+authz','IDOR, leak'],
    ['Safe serve','XSS/SVG/HTML'],
    ['Lifecycle/audit','Kharcha, abuse']]},
  before:[['interview-why-presigned-urls-instead-of-uploading-through-your-server','Presigned interview.']],
  after:[['relational-model-tables-rows-columns-primary-foreign-keys','Agla: databases.']] },
};

// Extra depth for Stage 2.5 · File Uploads · topics 0-7
module.exports = {
'upload-approaches-multipart-through-server-vs-direct-to-storage': {
  deep:[
    ['Bojh kisne uthaya', `Server se hokar: **100 MB x 50 log ek saath = 5 GB** ka bojh (agar buffer). Direct: bytes S3 par, server par sirf KB ke sign requests. Asli me multer ne **100 KB seema par 300 KB file ko 413 LIMIT_FILE_SIZE** se roka.`],
    ['Direct ka confirm kadam', `Sign -> upload -> **confirm** -> jaanch. Bina confirm ke file "anaath" (kisi se judi nahi). **Presigned PUT size nahi rokta** (asli me 5 MB chali gayi); seema ke liye POST policy ya baad ki jaanch.`]],
  compare:{title:'Do raaste', head:['Pehlu','Server se hokar','Direct (presigned)'], rows:[
    ['Bojh','Tumhara','Storage ka'],
    ['Jaanch','Seedhi, turant','Baad me (confirm)'],
    ['Badi file','Mushkil','Aasaan'],
    ['Flow','Saral','Sign + upload + confirm']]},
  before:[['file-uploads-multer','Multer parichay.'],['file-storage-s3-cloudinary-presigned-urls','Presigned parichay.']],
  after:[['multer-multipart-uploads-express','Multer.']] },

'multer-multipart-uploads-express': {
  deep:[
    ['Asli nateeje (multer 2.5.0)', `300 KB par seema 100 KB -> **413 LIMIT_FILE_SIZE**. **"../../etc/passwd.PNG"** ka naam **passwd.PNG** hua; disk par uuid naam. **Galat field naam par handler ke bina 500** (400 hona chahiye tha), isliye MulterError handler.`],
    ['Client ka mime', `fileFilter ka file.mimetype client ka bheja: nakli text file ne image/png bol kar paar kiya. Pehla chhanna hi, asli jaanch magic bytes se.`]],
  compare:{title:'Storage', head:['Storage','Kahan','Kab'], rows:[
    ['memoryStorage','RAM (req.file.buffer)','Chhoti files, seedha S3/sharp'],
    ['diskStorage','Disk (req.file.path)','Badi files, temp']]},
  before:[['upload-approaches-multipart-through-server-vs-direct-to-storage','Raaste.'],['express-error-handling-middleware','Error middleware.']],
  after:[['validation-mime-type-extension-magic-bytes-size-limits','Validation.']] },

'validation-mime-type-extension-magic-bytes-size-limits': {
  deep:[
    ['Asli test (file-type 22.2.0)', `Sahi png: real image/png. **Text ko .png + image/png bata kar: real unknown**, sharp error. PDF magic: application/pdf. **SVG (text, script ke saath): unknown** -> allow nahi/sanitize + alag domain.`],
    ['Magic bytes ke baad', `Allowlist, size/pixel seema, sharp se dobara encode (EXIF hatta), apna extension, nosniff + attachment, virus scan. **6000x6000 png = 103 KB file, 36 MP**: limitInputPixels 24 MP ne roka.`]],
  compare:{title:'Teen label', head:['Label','Kaun likhta','Bharosa'], rows:[
    ['Extension','Client','Nahi'],
    ['MIME (Content-Type)','Client','Nahi'],
    ['Magic bytes','File ki asli shakl','Haan, par poori nahi']]},
  before:[['multer-multipart-uploads-express','Multer.'],['xss-csp-output-sanitize','XSS.']],
  after:[['object-storage-basics-s3-buckets-keys-regions-storage-classes','Object storage.']] },

'object-storage-basics-s3-buckets-keys-regions-storage-classes': {
  deep:[
    ['Folder nahi, prefix', `Key [[avatars/42/9f1c.webp]] ek hi naam; "/" sirf prefix. **Rename = copy + delete.** Key tay structure + uuid, original naam DB me, DB me key (URL nahi).`],
    ['Kharcha', `**Storage + requests + egress** (aksar sabse bhaari). Storage class (Standard/IA/Glacier) aur daam badalte rehte; AWS pricing page verify karo.`]],
  compare:{title:'Shabd', head:['Shabd','Matlab'], rows:[
    ['Bucket','Godown (global unique, ek region)'],
    ['Object','File + metadata'],
    ['Key','Poora naam'],
    ['Prefix','Key ka shuruaati hissa']]},
  before:[['aws-basics-ec2-s3-rds-lambda-cloudfront-iam-vpc','AWS basics.'],['environment-variables-env-secrets-never-hardcode','Keys env me.']],
  after:[['presigned-urls-for-upload-and-download','Presigned URL.']] },

'presigned-urls-for-upload-and-download': {
  deep:[
    ['URL ke andar (asli)', `Params: X-Amz-Algorithm, Credential, Date, **Expires**, **Signature**, **SignedHeaders**. **Key badlo to signature alag.** **Default SignedHeaders = host sirf**; signableHeaders se content-type;host, aur content-length bhi.`],
    ['PUT vs POST', `**PUT size nahi rokta** (5 MB chali). **Presigned POST** policy me [[content-length-range]], starts-with Content-Type, key prefix (asli policy dikhi). Emulator ne signature poori tarah nahi jaancha; asli S3 behavior docs se verify.`]],
  compare:{title:'PUT vs POST', head:['Pehlu','Presigned PUT','Presigned POST'], rows:[
    ['Size seema','Nahi','content-length-range'],
    ['Type seema','signableHeaders','starts-with condition'],
    ['Client','Seedha PUT','Form-data + fields']]},
  before:[['cors','CORS.'],['object-storage-basics-s3-buckets-keys-regions-storage-classes','Keys.']],
  after:[['public-vs-private-files-access-control','Public vs private.']] },

'public-vs-private-files-access-control': {
  deep:[
    ['IDOR', `Login ka matlab har file ka haq nahi. DB me owner/share/role jaancho phir 60 s presigned GET. Asli flow me **doosre user ka confirm 404**. uuid key suraksha nahi, sirf guess/overwrite rokta.`],
    ['Headers', `**attachment + nosniff + no-store** (private), user HTML alag domain. Asli presigned GET me response-content-disposition=attachment bana.`]],
  compare:{title:'Download ke tareeke', head:['Tareeka','Control','Bojh'], rows:[
    ['Presigned GET','Chhota expiry','Storage ka'],
    ['Server proxy','Poora (audit)','Tumhara'],
    ['CDN signed URL','Bade traffic ke liye','CDN ka']]},
  before:[['rbac-role-based-access-control','RBAC.'],['authentication-vs-authorization','Authz.']],
  after:[['cloudinary-upload-api-transformations-delivery-urls','Cloudinary.']] },

'cloudinary-upload-api-transformations-delivery-urls': {
  deep:[
    ['Asli URL', `[[c_fill,f_auto,g_face,h_300,q_auto,w_300]] wala delivery URL bana; PDF pehla page [[pg_1]]. DB me **public_id**, URL SDK se.`],
    ['Signed upload', `Signature = sha1(sorted params + secret): SDK == manual (true); **folder badla to signature alag**. Authenticated delivery URL me **s--XXXX--** aaya. Unsigned preset bina limits jokhim. Live upload/plan limits verify.`]],
  compare:{title:'Upload ke raaste', head:['Raasta','Suraksha'], rows:[
    ['Server se upload','Secret server par'],
    ['Signed direct','Client params badal nahi sakta'],
    ['Unsigned preset','Sirf sakht limits ke saath']]},
  before:[['file-storage-s3-cloudinary-presigned-urls','Parichay.'],['images-alt-srcset','Images.']],
  after:[['s3-alternatives-cloudflare-r2-backblaze-b2-supabase-storage','Alternatives.']] },

's3-alternatives-cloudflare-r2-backblaze-b2-supabase-storage': {
  deep:[
    ['Endpoint badlo, SDK wahi', `R2: region auto, [[ACCOUNT.r2.cloudflarestorage.com]]; B2: [[s3.us-west-004.backblazeb2.com]]; MinIO: forcePathStyle (asli me presigned host bane). Features (lifecycle, ACL, events) alag ho sakte; daam verify.`],
    ['storage.js me lapeto', `putUrl/getUrl ek module me, provider env se; DB me key rakho taaki migrate aasaan (dual-write ya read-through).`]],
  compare:{title:'Provider', head:['Provider','Khaasiyat'], rows:[
    ['S3','AWS ecosystem'],
    ['R2','Egress free daava (verify)'],
    ['B2','Sasta storage'],
    ['Supabase','Auth+RLS ke saath'],
    ['MinIO','Self-host, local dev']]},
  before:[['object-storage-basics-s3-buckets-keys-regions-storage-classes','Basics.']],
  after:[['cdn-in-front-of-storage-cloudfront-cloudflare','CDN.']] },
};

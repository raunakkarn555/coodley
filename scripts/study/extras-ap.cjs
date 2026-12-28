// Extra depth for Stage 2.2 · Chapter 3 (Advanced API Patterns) · topics 0-6
module.exports = {
'restful-resource-naming-versioning': {
  deep:[
    ['Richardson ki seedhiyan (Maturity)', `REST ko log **seedhiyon** me naapte: (0) **ek URL, sab POST**, (1) **alag resource URLs**, (2) **sahi HTTP methods aur status codes**, (3) **links (HATEOAS)**. **Zyadatar achhi API level 2** par hoti. Level 3 kam dikhta. Tumhara lakshya: **level 2 saaf-suthra.**`],
    ['Singular vs plural ki behas', `Kuch log [[/user/42]] pasand karte, kuch [[/users/42]]. **Sahi ya galat nahi**, par **ek jaisa** hona zaroori. Aam rivaaj **plural** ka hai. Team me **ek niyam likh lo** (API style guide) aur sab usi par chalo.`]],
  compare:{title:'URL: achha vs kharab', head:['Kharab','Achha','Kyun'], rows:[
    ['GET /getUsers','GET /users','Verb method me'],
    ['POST /deleteOrder/5','DELETE /orders/5','Method kaam batata'],
    ['GET /user_list','GET /users','Ek style, plural'],
    ['GET /a/1/b/2/c/3/d','GET /d/9','Gehra nesting mushkil']]},
  before:[['http-methods-crud','Methods ka matlab.'],['express-routes-params-query','URL me params aur query.']],
  after:[['pagination-offset-cursor-keyset','Badi list ko tukdon me.'],['api-versioning-strategies','Version ke teen tareeke.']] },

'pagination-offset-cursor-keyset': {
  deep:[
    ['Offset itna dhima kyun', `[[OFFSET 100000]] ka matlab database ko **pehle 1 lakh rows padhni aur phenkni** padti, phir aage ki 20 deti. **Gehra page = zyada phenkna.** Keyset index se **seedha** wahin pahunchta, isliye tez. Chhote table par farak dikhta nahi, **bade par bahut.**`],
    ['Page number vs infinite scroll', `**Page numbers** ([[1 2 3 ...]]) offset se aasaan. **Infinite scroll / "aur dikhao"** cursor se behtar, kyunki user **aage-aage** hi jaata aur **naye items** aate rehte. UI ka **style** dekh kar pagination chuno.`]],
  compare:{title:'Offset vs cursor', head:['Baat','Offset/limit','Cursor/keyset'], rows:[
    ['Seedha page 7','Haan','Nahi'],
    ['Gehre page par','Dhima','Tez'],
    ['Naye rows aane par','Duplicate/chhoot','Stable'],
    ['Kab','Chhota/admin data','Feed, bada data']]},
  before:[['express-routes-params-query','Query params padhna.'],['api-response-envelope','Meta ka dhaancha.']],
  after:[['filtering-sorting-search-query-params','Filter aur sort ke saath milana.'],['caching-with-redis','Page ke jawab cache karna.']] },

'filtering-sorting-search-query-params': {
  deep:[
    ['Query string me array aur nested', `[[?status=a&status=b]] Express me **array** ban jaata, [[?price[gte]=10]] **nested object** (query parser ki setting par; Express 5 me default **simple** hai, **verify karo**). Isliye **type** hamesha **jaancho**: kabhi string, kabhi array aa sakta. **zod** se query validate karo.`],
    ['Search kab engine maange', `[[LIKE '%red%']] **index nahi** use karta, bade table par **dhima.** Phir **full-text** (PostgreSQL) ya **Meilisearch/Elasticsearch**: **typo-tolerance, ranking** bhi. Chhote app me **LIKE** kaafi; **jab dhima ho tab** badlo.`]],
  compare:{title:'Teen kaam', head:['Kaam','Query','Dhyan'], rows:[
    ['Filter','?brand=nike','Allow-list, type jaanch'],
    ['Sort','?sort=-price','Allow-list, default sort'],
    ['Search','?q=red','Index/engine, pagination']]},
  before:[['express-routes-params-query','Query ka basic.'],['zod-validation','Query ko schema se jaanchna.']],
  after:[['api-versioning-strategies','API ko badalte hue chalate rehna.'],['sql-injection-parameterized-queries','Naam seedha query me kyun nahi.']] },

'api-versioning-strategies': {
  deep:[
    ['Backward compatible badlav', `Kai badlav **tode bina** ho sakte: **naya optional field**, **naya endpoint**, **naya enum value (dhyan: purane clients ko anjaan value se dikkat ho sakti)**. Client ko **"anjaan field ignore karo"** sikhao (**tolerant reader**). Isse **versions kam** banane padte.`],
    ['Versions ka bojh', `Har chalu version ka **code, test, docs, bug fix** alag. **5 versions** matlab **5 guna kaam.** Isliye **purani ko samay par band** karo, aur **naya version dhire** tabhi jab **zaroori.**`]],
  compare:{title:'Versioning ke teen raaste', head:['Tareeka','Namuna','Fayda','Nuksan'], rows:[
    ['URL path','/v2/users','Saaf, aasaan','URL me version'],
    ['Header','Accept: ...v2','URL saaf','Dikhta nahi, Vary'],
    ['Query','?v=2','Aasaan','Bhaddi, cache dikkat']]},
  before:[['restful-resource-naming-versioning','URL ke naam ke niyam.'],['express-router','Alag routers.']],
  after:[['openapi-swagger-docs','Har version ke docs.'],['webhooks-receive-verify-signature','Bahar se aane wale events.']] },

'openapi-swagger-docs': {
  deep:[
    ['Spec se kya-kya ban sakta', `Ek **achhi spec** se: **docs page**, **client SDK** (TypeScript/Python me), **mock server**, **request validation**, aur **contract tests.** Isliye spec likhna sirf docs nahi, **kaam ka khazana.** Tools (openapi-generator, Prism, Redoc) **verify karo.**`],
    ['Code-first me sach ka srot', `Code-first me **code hi sach** hai, spec uska **parchhaai**. Spec **badalna bhool** gaye to **jhoothi.** Isliye **CI me spec check** (code se banayi spec ko purani se milao) lagao ya **spec-first** chalo jahan **spec hi sach.**`]],
  compare:{title:'Code-first vs spec-first', head:['Baat','Code-first','Spec-first'], rows:[
    ['Pehle kya','Code/comments','Spec likho'],
    ['Fayda','Tez shuru, code ke paas','Team contract, SDK/mock pehle'],
    ['Khatra','Spec purani','Spec aur code alag chal sakte'],
    ['Kab','Chhota team','Bada/kai clients']]},
  before:[['api-versioning-strategies','Versions ke docs.'],['express-router','Routes ka dhaancha.']],
  after:[['webhooks-receive-verify-signature','Events jo tum receive karte.'],['file-uploads-multer','Upload endpoints ke docs me multipart.']] },

'webhooks-receive-verify-signature': {
  deep:[
    ['Replay hamla aur timestamp', `Kisi ne **sahi signature wala purana event** pakad kar **dobara bheja**, to signature **sahi** dikhega. Isliye provider **timestamp** bhi signature me jodta; tum **purana (jaise 5 min se zyada)** event **reject** karo. Stripe jaisi libraries ye **khud** karti (**verify karo** apne provider ka).`],
    ['Local par webhook test', `Tumhara laptop **public nahi.** **ngrok/Cloudflare Tunnel** jaisa tunnel **bahar ka URL** deta jo tumhare local port par aata. **Provider ke dashboard** me wahi URL do. **Test mode** ke events se **asli paisa/kaam nahi** hota.`]],
  compare:{title:'Polling vs webhook', head:['Baat','Polling','Webhook'], rows:[
    ['Kaun shuru karta','Tum','Wo'],
    ['Deri','Poll gap tak','Turant'],
    ['Kharcha','Bekaar calls','Sirf event par'],
    ['Zaroorat','Kuch nahi','Public URL, signature']]},
  before:[['express-builtin-middleware','express.raw aur express.json.'],['crypto-module','HMAC aur timingSafeEqual.']],
  after:[['background-jobs-bullmq','Event ko queue me daalna.'],['rate-limiting-express-rate-limit','Webhook URL par bhi seema.']] },

'file-uploads-multer': {
  deep:[
    ['Magic bytes kya hote', `Har file type ke **shuru ke kuch bytes** pakke hote: PNG [[89 50 4E 47]], PDF [[%PDF]]. **Naam ya mimetype badalna aasaan**, par **bytes badalna** nahi (agar file sahi kaam kare). Isliye **pehle bytes padh kar** type jaancho (**file-type** library, verify karo).`],
    ['Virus aur bhaari files', `Public upload par **virus scan** (ClamAV jaisa), **image ko dobara encode** (sharp se, jisse chhupa code hat jaata), aur **bade/lambe processing** ko **background job** me karo. Upload **seedha** bhaari kaam na ho.`]],
  compare:{title:'diskStorage vs memoryStorage', head:['Baat','diskStorage','memoryStorage'], rows:[
    ['File kahan','Disk','RAM (Buffer)'],
    ['Badi file','Theek','Khatarnaak'],
    ['S3 ko bhejna','Pehle padho','Seedha buffer'],
    ['Zaroori','Naam tay karo','Size limit']]},
  before:[['express-builtin-middleware','Body parsers ki seema.'],['webhooks-receive-verify-signature','Raw body ki seekh.']],
  after:[['file-storage-s3-cloudinary-presigned-urls','Files bahar ke godown me.'],['background-jobs-bullmq','Upload ke baad bhaari processing.']] },
};

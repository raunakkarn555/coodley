// Extra depth for Stage 2.2 · Chapter 1 (Express.js Fundamentals) · topics 8-14 (keyed by slug)
module.exports = {
'express-third-party-middleware': {
  deep:[
    ['Package par bharosa kaise', `Har npm package tumhare server par **chalta code** hai. Dekho: **kitne log use karte**, **kab update hua**, **issues khule hain kya**, aur **chhota hai ya bhari**. [[npm audit]] chalao aur **sirf zaroori** packages lo. Ye **supply chain** ki suraksha ka pehla kadam hai.`],
    ['CORS ki asli kahani', `Browser **alag site** se aaye JavaScript ko tumhari API ka **jawab padhne nahi deta**, jab tak server **allow** na kare. Request **server tak jaati** hai, par **browser jawab chhupa deta**. Isliye CORS **server ko nahi bachata**: wo **user ke browser** ko doosri site ke chhal se bachata.`]],
  compare:{title:'Kaun sa middleware kya karta', head:['Package','Kaam','Kab zaroori'], rows:[
    ['morgan','Request log','Hamesha (dev/prod)'],
    ['cors','Alag site ko allow','Frontend alag domain par ho'],
    ['helmet','Suraksha headers','Production me hamesha'],
    ['compression','Gzip jawab','Bade text jawab, agar proxy na kare'],
    ['cookie-parser','req.cookies','Cookie se kaam ho']]},
  before:[['express-builtin-middleware','Pehle built-in wale.'],['cors','Browser ki taraf se CORS ka mool vichaar.']],
  after:[['express-custom-middleware','Apna middleware banana.'],['helmet-security-headers','Helmet, CORS aur cookies ka gehra kaam.']] },

'express-custom-middleware': {
  deep:[
    ['Cross-cutting kaam', `Kuch kaam **har route** ko chahiye par **route ka asli kaam nahi**: log, auth, request id, rate limit. Inhe **cross-cutting** kehte. Inko middleware me daalne se **route handler chhota aur saaf** rehta: usme sirf **business logic.**`],
    ['Request ID ka faayda', `Production me hazaron requests ek saath chalti. Ek user ne bola "mere order me error aaya". **Request ID** se tum **sirf us ek request ke saare log** nikaal sakte (kaun sa route, kitna time, kaunsi error). Bina ID ke **bhoosa me sui** dhoondhna padta.`]],
  compare:{title:'Built-in/third-party vs custom middleware', head:['Pehlu','Built-in/third-party','Custom'], rows:[
    ['Kisne banaya','Express/community','Tumne'],
    ['Kab','Aam, jaana-pahchana kaam','Apni khaas zaroorat'],
    ['Test','Library ki zimmedari','Tumhari'],
    ['Jodna','app.use(pkg())','app.use(myFn)']]},
  before:[['express-middleware-pipeline','(req, res, next) ka mool.'],['crypto-module','randomUUID se request id.']],
  after:[['express-error-handling-middleware','Error ke liye khaas middleware.'],['auth-middleware-bearer-token','Asli JWT auth guard.']] },

'express-error-handling-middleware': {
  deep:[
    ['Operational vs programmer error', `**Operational error:** jo **hone hi wale** hain: user nahi mila (404), galat input (400), database band. Inhe **sahi status ke saath sambhalo.** **Programmer error:** bug, jaise [[undefined.x]]. Inhe **500** do, **log karo**, aur ho sake to **process restart.** Dono ko **alag soch** se dekhna.`],
    ['Error handler ke baad kya', `Handler **jawab bhej deta**, par **error ko dabana nahi** chahiye: **log me poora stack** likho, aur production me **alert** (jaise Sentry) bhejo. Warna **bug kisi ko dikhta nahi**, aur user ko bas "kuch gadbad" milta rehta.`]],
  compare:{title:'Aam middleware vs error middleware', head:['Pehlu','Aam middleware','Error middleware'], rows:[
    ['Parameters','(req, res, next)','(err, req, res, next)'],
    ['Kab chalta','Har request par','Jab error aaye'],
    ['Kahan likhein','Routes ke pehle/beech','Sabse aakhir me'],
    ['Kaam','Request sambhalna','Error ko jawab banana']]},
  before:[['http-status-codes','Errors ke liye sahi code.'],['custom-error-classes','JS me apne error class banana.']],
  after:[['express-router','Routes ko baant kar error handler ek hi rakhna.'],['~Stage 2.5 — Production Backend Engineering','Error tracking aur alerts.']] },

'express-router': {
  deep:[
    ['Mini-app ka vichaar', `Router ek **chhota Express app** jaisa hai: usme **routes aur middleware** hote par wo **akela** server nahi chalata. Jab tum use [[app.use('/prefix', router)]] se **jodte**, wo badi app ka hissa ban jaata. Isse **ek bada kaam chhote tukdon** me bantta.`],
    ['Layers ki shuruaat', `Pehle sab **route file** me. Phir handlers **controllers** me, asli logic **services** me, database **repository** me. Abhi **routes ko alag files** me karna **pehla kadam.** Zarurat se pehle layers mat banao; **jab file bhaari lage** tab todo.`]],
  compare:{title:'app vs Router', head:['Pehlu','app','Router'], rows:[
    ['Banata','express()','express.Router()'],
    ['listen()','Haan','Nahi'],
    ['Kaam','Poora server','Routes ka ek group'],
    ['Jodna','Seedha chalta','app.use se mount']]},
  before:[['express-error-handling-middleware','Errors ek jagah, routes kai files me.'],['commonjs-require-module-exports','Files ko export/require se jodna.']],
  after:[['express-router-level-middleware','Router par middleware.'],['build-blog-rest-api','Router se poori API.']] },

'express-router-level-middleware': {
  deep:[
    ['Fail-safe design', `Agar suraksha **har route me haath se** likhni hai, to **bhool kabhi bhi** ho sakti. Agar **router par ek baar** lagayi, to **naya route khud surakshit.** Aise design ko **fail-safe** kehte: galti ho to **band** ho, khule nahi. Bahut kaam ka vichaar.`],
    ['Authentication aur authorization alag', `**Auth (kaun ho tum)** aur **role check (kya kar sakte ho)** alag middleware rakho: [[auth]] pehle, [[isAdmin]] baad me. Dono alag hone se **kai combinations** banti (login jaroori, par admin nahi). Aur [[401]] vs [[403]] bhi saaf rehta.`]],
  compare:{title:'Middleware kahan lagaya', head:['Jagah','Asar','Kab'], rows:[
    ['app.use(fn)','Poori app','Sab par chalne wala (log, parser)'],
    ['router.use(fn)','Us router ke routes','Group par rule (auth)'],
    ['router.get(path, fn, handler)','Sirf ek route','Ek-do khaas routes'],
    ['app.use(path, fn)','Us path ke neeche sab','Path prefix wala rule']]},
  before:[['express-router','Router ka mool.'],['express-custom-middleware','Guard jaise middleware.']],
  after:[['api-response-envelope','Jawab ka ek jaisa dhaancha.'],['rbac-role-based-access-control','Role-based access control (RBAC).']] },

'api-response-envelope': {
  deep:[
    ['Contract ka vichaar', `API ek **contract** hai frontend aur backend ke beech. **Shape tay** hai to dono **alag-alag kaam** kar sakte hain. Shape **badla** to purane clients **toot** sakte. Isliye **naye field jodo, purane mat hatao**, aur badi badlav ke liye **version** (Advanced chapter me).`],
    ['Envelope ke virodh me bhi tark', `Kuch log kehte: status code kaafi hai, **extra [[success]]** field **faltu.** Aur kuch API **seedha data** bhejti (Stripe jaisi). Sahi jawab: **team ke hisaab se ek niyam**, aur **consistent.** Envelope **meta** (pagination) aur **error code** ke liye aasaan jagah deta; isliye **zyadatar teams** use karti.`]],
  compare:{title:'Envelope ke saath aur bina', head:['Pehlu','Envelope','Seedha data'], rows:[
    ['Shape','{ success, data, meta }','Seedha object/array'],
    ['Extra info (page, total)','meta me aasaan','Headers ya alag jugaad'],
    ['Error ka shape','Tay (code, message)','Alag se tay karna'],
    ['Chhota jawab','Thoda bada','Sabse chhota']]},
  before:[['http-status-codes','Status code ke saath envelope.'],['express-response-methods','res.json ka asli use.']],
  after:[['build-blog-rest-api','Poori API me ek jaisa shape.'],['api-versioning-strategies','Pagination meta aur versioning.']] },

'build-blog-rest-api': {
  deep:[
    ['Memory se database tak ka safar', `Abhi data **array** me hai, to server band hote hi **sab ud jaata.** Isliye ye sirf **seekhne ka paaya** hai. Database jodte waqt **sirf data nikalne/daalne wali jagah** badlegi, routes aur error handler **wahi** rahenge, **agar** tumne structure aisa rakha ho. Isi liye **layers** ka vichaar kaam aata.`],
    ['Project ko portfolio layak banana', `Sirf code nahi, **README** likho: kaun se endpoints, kaise chalaye, example **curl/Postman**. **Error cases** dikhao. Aage **auth, pagination, tests aur database** jodte jao. Dikhta hai ki tumne **sirf copy nahi**, **soch kar banaya.**`]],
  compare:{title:'Memory store vs Database', head:['Pehlu','Memory (array)','Database'], rows:[
    ['Data server band par','Chala jaata','Bacha rehta'],
    ['Kai servers','Alag-alag data','Ek hi data'],
    ['Search/relations','Haath se code','Query se'],
    ['Kab','Seekhna, prototype','Asli app']]},
  before:[['express-router','Routes ko router se baanta.'],['api-response-envelope','Response ka shape.']],
  after:[['authentication-vs-authorization','Ab login aur ownership jodo.'],['relational-model-tables-rows-columns-primary-foreign-keys','Memory ki jagah asli database.']] },
};

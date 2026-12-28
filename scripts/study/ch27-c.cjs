// Stage 2.2 · Chapter c2-2-1 (Express.js Fundamentals) · topics 8-11
module.exports = [
{ i:8, slug:'express-third-party-middleware', icon:'wrench', title:'Third-party middleware — morgan (logging), cors, helmet, compression, cookie-parser',
  hook:`Ghar banate waqt **har cheez khud nahi banate**: **bijli ka meter** bijli wala deta, **taala** dukaan se aata. Express me bhi **kuch kaam roz ke** hain jo **dusron ne pehle se achhe se bana rakhe** hain: **log likhna** (morgan), **dusri site ko allow karna** (cors), **suraksha ke headers** (helmet), **jawab chhota karna** (compression), **cookie padhna** (cookie-parser). Tum bas **npm se lao aur lagao.**`,
  points:[
    `**Third-party middleware kya hai:** jo **Express team ne nahi**, community ne **npm par** banaya aur sab use karte. [[npm install morgan cors helmet compression cookie-parser]]. Har ek ek **chhota kaam** karta. **Dhyan:** package **bharosemand, chalu (maintained)** ho; har package tumhare server par code chalata.`,
    `**morgan — request log:** har request ka **ek line ka hisaab** chhapta: kaun sa method, path, status, kitna time. [[app.use(morgan('dev'))]] development ke liye (rangeen, chhota). Production me [[morgan('combined')]]. **Pehle lagao** taaki har request dikhe.`,
    `**cors — dusri website ko allow karna:** browser **alag website (origin)** se aaye JavaScript ko tumhari API tak **jaane se rokta** (same-origin policy). [[cors()]] server ki taraf se **"haan, ye allowed hai"** wale headers lagata. CORS ka mool vichaar pehle Stage 1.3 ke [[cors]] topic me samjha; yahan **server wali taraf** hai.`,
    `**cors ko theek se set karo:** [[cors()]] **default me sab origins** ko allow karta. Production me [[cors({ origin: 'https://meri-site.com' })]] se **sirf apni site.** Cookie/credentials bhejne ho to [[credentials: true]] aur origin **seedha naam** (sab nahi). **CORS server ki suraksha nahi**, ye sirf **browser** ko roakta; curl/Postman ko nahi.`,
    `**helmet — suraksha ke headers:** [[app.use(helmet())]] kai **response headers** lagata jo browser ko **galat kaam se rokte** (jaise tumhari site ko **frame** me daalna, content-type guess karna). Detail Security chapter ke Helmet topic me.`,
    `**compression — jawab chhota:** [[app.use(compression())]] bade **text jawabon** (JSON/HTML) ko **gzip** karke bhejta. **Bandwidth bachta, speed badhti.** Par **pehle se compressed** cheezein (jpeg, mp4) par kuch farak nahi. Bade production me aksar **Nginx/CDN** ye kaam karta.`,
    `**cookie-parser:** [[app.use(cookieParser())]] ke baad [[req.cookies]] me **cookies ka object** milta. Secret do to **signed cookies** ([[req.signedCookies]]). Cookie **set** karna [[res.cookie]] se hota. **Auth ke liye cookie** ka poora kissa Security chapter me aayega.`,
    `**Kitna aur kaise lagao (order):** aam taur par: **helmet, cors, morgan, compression, cookie-parser, body parsers, routes, 404, error handler.** Order **sakht niyam nahi**, par **suraksha aur logging** routes se **pehle** honi chahiye.`,
    `**Galtiyan:** (1) **cors() bina origin** ke production me sab ko khol dena. (2) **CORS ko authentication** samajhna. (3) **Anjaan/purane package** lagana. (4) **Order galat** (morgan routes ke baad, to log nahi dikhta).`
  ],
  code:{demo:false, src:`const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const cookieParser = require('cookie-parser');

const app = express();
app.use(helmet());                                         // suraksha ke headers
app.use(cors({ origin: 'https://meri-site.com' }));         // sirf apni site
app.use(morgan('dev'));                                     // GET /api 200 3.2 ms
app.use(compression());                                     // jawab gzip
app.use(cookieParser());                                    // req.cookies
app.use(express.json());

app.get('/api', (req, res) => {
  res.json({ cookies: req.cookies, msg: 'Namaste' });
});
app.listen(3000);
// Terminal me har request par ek log line aayegi (morgan)`, note:`Pehle suraksha aur logging, phir parsers, phir routes. cors me origin batao, sab ko khula mat chhodo.`},
  mistakes:[
    `**cors() bina origin** production me chalana. Default me sab websites ko allow karta; apni site ka origin batao.`,
    `**CORS ko server ki suraksha** samajhna. Ye sirf browser rokta; curl/Postman/koi bhi script seedha API chala sakta. Asli suraksha auth + validation hai.`],
  quiz:[
    {q:`cors middleware kya karta hai, aur ye server ko bachata kyun nahi?`, a:`Ye response me **CORS headers** lagata jo browser ko batate ki kaun si site API use kar sakti. Par rokta **sirf browser** hai; curl/Postman jaise client **seedha** API chala sakte, isliye ye suraksha nahi.`},
    {q:`Production me cors ko kaise set karna chahiye?`, a:`**Origin batakar**: [[cors({ origin: 'https://meri-site.com' })]]. Credentials chahiye to [[credentials: true]] aur origin seedha naam, sab nahi.`}],
  recap:`morgan log, cors alag site ko allow, helmet suraksha headers, compression jawab chhota, cookie-parser req.cookies. Package bharosemand lo. cors me origin batao. CORS browser ko rokta, server ko nahi bachata. Suraksha aur logging routes se pehle.`,
  can:[`morgan, cors, helmet, compression aur cookie-parser ko sahi order me laga sakte ho.`, `cors ka production setup aur uski seema samjha sakte ho.`]},

{ i:9, slug:'express-custom-middleware', icon:'code', title:'Custom middleware — logger, auth guard, request timer, request ID',
  hook:`Ghar ke **darwaze par chowkidaar** socho. Wo **kaun aaya** register me likhta (logger), **pehchaan dekhta** (auth guard), **kitni der ruke** ye gin'ta (timer), aur har aane wale ko **ek token number** deta (request ID) taaki baad me **dhoondna aasaan** ho. Ye sab **apne bane hue sipahi** hain: **custom middleware.** Ek chhota function, ek hi kaam.`,
  points:[
    `**Custom middleware kyun:** jab **kai routes par ek hi kaam** dohrana ho (log, auth, validate), to **ek baar function** likho aur **jodo.** Isse code **saaf aur kam dohrava** rehta. Middleware ka mool vichaar pichhle topic me ([[(req, res, next)]]).`,
    `**Logger:** [[console.log(req.method, req.originalUrl)]] se shuru, phir **status aur time** bhi. Kaam khatam hone par status chahiye to [[res.on('finish', () => { ... })]] me [[res.statusCode]] padho. Ye **debugging ke liye sona** hai.`,
    `**Request timer:** [[const start = Date.now()]] rakho, aur [[res.on('finish')]] me [[Date.now() - start]] chhapo. Isse **dhime routes** pakad me aate. Aur [[process.hrtime.bigint()]] zyada **sahi** naapta (**verify karo** zarurat par).`,
    `**Request ID:** har request ko **ek unique number** do: [[req.id = crypto.randomUUID()]]. Use **response header** [[X-Request-Id]] me bhi bhejo aur **har log line me** likho. Production me user ek ID bataye to **uski poori kahani log me dhoondh** sakte. ([[crypto]] module Node chapter me.)`,
    `**Auth guard (shuruaati roop):** token/key check karo; galat ho to [[res.status(401).json(...)]] aur [[return]]; sahi ho to [[req.user = ...]] jodo aur [[next()]]. **Asli JWT wala** guard Security chapter me banega; yahan **dhaancha** samjho.`,
    `**Settings lene wala middleware (factory):** kabhi middleware ko **option** dena ho to function ko **function lautane** do: [[function allowRoles(...roles) { return (req, res, next) => { ... } }]]. Use [[app.get('/admin', allowRoles('admin'), handler)]]. Ye **bahut aam** pattern hai (RBAC me).`,
    `**Rakhna kahan:** chhote project me ek [[middleware/]] folder me **ek file ek middleware**: [[logger.js]], [[auth.js]], [[requestId.js]]. [[module.exports]] se do, [[app.js]] me [[app.use]] se jodo.`,
    `**Sahi kaam, sahi jagah:** middleware me **bahut bhari business logic** mat daalo. Wo **sirf cross-cutting kaam** (log, auth, id) ke liye. Asli kaam **route handler ya service** me. Aur **har middleware ek hi kaam** kare.`,
    `**Galtiyan:** (1) [[next()]] bhoolna. (2) **Guard me [[return]] na likhna** (res.json ke baad bhi neeche chalta). (3) **Timer ko [[finish]] ke bajaye turant** naapna (jawab ka time nahi, sirf shuruaat). (4) **Request ID log me na daalna** (phir fayda kya).`
  ],
  code:{demo:false, src:`const express = require('express');
const crypto = require('crypto');
const app = express();

// 1) Request ID + timer + logger ek saath
app.use((req, res, next) => {
  req.id = crypto.randomUUID();
  res.setHeader('X-Request-Id', req.id);
  const start = Date.now();
  res.on('finish', () => {                                  // jawab jaane ke baad
    console.log(req.id, req.method, req.originalUrl, res.statusCode, Date.now() - start + 'ms');
  });
  next();
});

// 2) Factory: option lene wala guard
function requireKey(key) {
  return (req, res, next) => {
    if (req.headers['x-api-key'] !== key) return res.status(401).json({ error: 'key galat' });
    req.user = { name: 'partner' };                          // aage ke liye
    next();
  };
}

app.get('/public', (req, res) => res.json({ ok: true }));
app.get('/private', requireKey('abc123'), (req, res) => res.json({ hi: req.user.name }));
app.listen(3000);`, note:`Ek middleware me id, timer aur log. Factory function se option wala guard. Guard me return zaroor lagaya.`},
  mistakes:[
    `**Guard me [[return]] na likhna.** [[res.status(401).json(...)]] ke baad bhi neeche [[next()]] chal jata aur route bhi chal jata.`,
    `**Request ID banakar log me na likhna.** ID ka faayda tabhi jab har log line aur response header me ho.`],
  quiz:[
    {q:`Request ID kyun banate hain?`, a:`Har request ko **ek unique pehchaan** dene ke liye. **Log me aur response header me** daalne par user ek ID bataye to uski **poori request ki kahani** log me dhoondh sakte.`},
    {q:`Option lene wala middleware kaise banate hain?`, a:`**Factory**: ek function jo **middleware function lautaye**: [[function allowRoles(...r) { return (req, res, next) => {...} }]]. Phir [[app.get('/x', allowRoles('admin'), handler)]].`}],
  recap:`Custom middleware = ek chhota (req, res, next) function jo ek hi kaam kare: logger, timer, request ID, auth guard. Option chahiye to factory (function jo middleware lautaye). Guard me return aur next() ka dhyan rakho. Bhari business logic route/service me.`,
  can:[`Logger, timer aur request ID wala middleware likh sakte ho.`, `Factory pattern se option wala guard bana sakte ho.`]},

{ i:10, slug:'express-error-handling-middleware', icon:'warn', title:'Error handling middleware — 4-parameter (err,req,res,next), centralized error handling',
  hook:`Hospital me **koi bhi wing** me emergency ho, sab **ek hi emergency desk** par jaati, jo **sahi tareeke se sambhalti.** Har dawai-wale ko khud sambhalna na pade. Express me wahi **error handling middleware** hai: [[(err, req, res, next)]] chaar parameters wala **ek hi desk.** Kahin bhi error aaye, **yahan pahunche**, aur yahin se **ek jaisa, saaf jawab** jaaye. Server **gir** nahi jata.`,
  points:[
    `**Error handler kaise pehchana jata hai:** Express **function ke parameters ginta** hai. **Chaar parameters** [[(err, req, res, next)]] ho to wo **error handler.** Chaar hi chahiye, [[next]] use na bhi karo tab bhi likho. **Teen** likhe to wo **aam middleware** ban jayega.`,
    `**Kahan rakhein:** **sabse aakhir me**, saare routes aur middleware ke **baad.** Kyunki error handler ko **pichhle sab se aaye errors** pakadne hain. Usse pehle ek [[404]] wala middleware (koi route match na ho to).`,
    `**Error kaise pahunchta hai:** (1) route me **[[throw new Error()]]** (sync). (2) [[next(err)]] bula do. (3) **Express 5 me async function** ka **throw/rejected promise** khud handler tak jata. Express 4 me async ke liye haath se [[try { } catch (e) { next(e) }]] chahiye tha.`,
    `**Default handler:** tumne apna nahi diya to Express ka **built-in handler** chalta: **500 aur stack trace** (development me). Production me stack trace **user ko mat dikhao**; apna handler likho jo **safe message** de.`,
    `**Apna error class:** [[class AppError extends Error { constructor(message, status) { super(message); this.status = status; } }]]. Route me [[throw new AppError('User nahi mila', 404)]]. Handler [[err.status || 500]] se **sahi code** deta. Ye **centralized** tareeka hai: **status aur message ek jagah se.**`,
    `**Centralized handler ka dhaancha:** (1) **status** nikalo (nahi to 500). (2) **log** karo (poora error, stack ke saath, **server ke log me**). (3) **client ko** sirf **safe message** bhejo; 500 par "Kuch gadbad hui" aur **request ID.** [[NODE_ENV === 'production']] hone par stack mat bhejo.`,
    `**Kuch aam errors:** kharab JSON body ([[err.type === 'entity.parse.failed']]) par **400**; database ki **duplicate key** par **409**; validation fail par **400/422.** Inhe **handler me ek jagah** tay karo, har route me nahi.`,
    `**Headers pehle hi chale gaye to:** agar **jawab aadha bhej diya** (streaming) aur phir error aaya, to **naya jawab nahi bhej sakte.** Aise me handler [[if (res.headersSent) return next(err)]] likhta (Express ko sambhalne do).`,
    `**Galtiyan:** (1) Handler me **3 hi parameters** likhna (ye error handler nahi banega). (2) Handler ko **routes se pehle** rakhna. (3) **Stack trace user ko** bhej dena. (4) Error ko **log kiye bina** nigal jana (baad me bug dhoondna naamumkin).`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();

class AppError extends Error {
  constructor(message, status = 500) { super(message); this.status = status; }
}

app.get('/users/:id', async (req, res) => {
  if (req.params.id !== '1') throw new AppError('User nahi mila', 404);   // sync/async dono
  res.json({ id: 1, name: 'Asha' });
});
app.get('/boom', async () => { throw new Error('andar ka raaz'); });       // Express 5: khud handler tak

app.use((req, res) => res.status(404).json({ error: 'Raasta nahi mila' })); // koi route nahi mila

// Chaar parameters = error handler, sabse aakhir me
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  console.error(err);                                                      // asli error log me
  res.status(status).json({
    error: status === 500 ? 'Server me gadbad hui' : err.message,          // 500 ka raaz mat kholo
  });
});
app.listen(3000);`, note:`Teen cheezein: AppError se status, 404 middleware, aur sabse aakhir me chaar parameters wala handler. 500 par andar ki baat bahar nahi.`},
  mistakes:[
    `**Handler me 3 hi parameters** likhna. Express usse error handler nahi maanta; [[(err, req, res, next)]] chaar hi chahiye.`,
    `**Stack trace ya andar ka error user ko bhejna.** Server ke raaz khulte hain. 500 par saaf message do, asli error log me.`],
  quiz:[
    {q:`Express kaise jaanta hai ki ek function error handler hai?`, a:`Uske **chaar parameters** [[(err, req, res, next)]] dekh kar. Teen likhne par wo aam middleware ban jata. Isse **sabse aakhir me** rakhte.`},
    {q:`Express 5 me async route ke error ka kya hota hai?`, a:`Async function ka **throw ya rejected promise** Express 5 **khud error handler tak** bhej deta. Express 4 me iske liye haath se [[next(err)]] ya wrapper chahiye tha.`}],
  recap:`Chaar parameters (err, req, res, next) wala function error handler hai, sabse aakhir me. Errors throw, next(err) ya Express 5 ke async rejection se wahan pahunchte. AppError se status, handler me log + safe message, 500 par andar ki details nahi. 404 middleware handler se pehle.`,
  can:[`Centralized error handler likh kar sahi status aur safe message de sakte ho.`, `AppError class se kisi bhi route se sahi status ka error utha sakte ho.`]},

{ i:11, slug:'express-router', icon:'branch', title:'Express Router — router.get/post/put/delete, mounting with app.use("/api/users", router)',
  hook:`Bade **shopping mall** me **ek hi counter** sab kuch nahi bechta. **Kapde ka floor**, **khane ka floor**, **gadget ka floor**: har floor ka **apna manager**. Mall ka **gate** sirf batata ki "kapde chahiye to doosre floor". Express me **Router** wahi **alag floor** hai: users ke routes **ek file** me, posts ke **dusri me**, aur [[app.js]] unhe **sahi raaste par jod** deta (mount). Isse **ek lambi file** nahi banti.`,
  points:[
    `**Router kya hai:** ek **chhota alag app** jisme **sirf routes aur middleware** hote. [[const router = express.Router()]]. Isme [[router.get]], [[router.post]], [[router.patch]], [[router.delete]] likhte, bilkul [[app]] ki tarah. Phir poori file **ek router export** karti.`,
    `**Mount karna:** main file me [[app.use('/api/users', usersRouter)]]. Matlab: **[[/api/users]] se shuru** hone wali har request **us router** ko jaaye. Router ke andar paths **chhote** rakhte ([[/]], [[/:id]]), prefix **mount** par lagta.`,
    `**Path ka khel:** router me [[router.get('/:id', ...)]] aur mount [[/api/users]] ka matlab final raasta [[GET /api/users/:id]]. **Prefix badalna ho** to sirf **ek jagah** ([[app.use]]) badlo, andar kuch nahi.`,
    `**Folder structure (aam):** [[routes/users.js]], [[routes/posts.js]], aur [[app.js]] me sab mount. Aage badh kar [[controllers/]] (handler functions) aur [[services/]] (asli logic) bhi alag, par abhi **routes ko alag karna** pehla kadam.`,
    `**router.route(path):** ek hi path par **kai methods** jodne ka shortcut: [[router.route('/:id').get(getOne).patch(update).delete(remove)]]. **Dohrate path** nahi likhne padte.`,
    `**Nested resources (mergeParams):** [[/posts/:postId/comments]] jaisa **andar ka raasta.** Comments router me [[req.params.postId]] chahiye to router banate waqt [[express.Router({ mergeParams: true })]] likho, warna **parent ke params nahi** milte.`,
    `**Router ke andar middleware:** [[router.use(fn)]] **sirf us router ke routes** par chalta. Aur router ke baad bhi **aap ka error handler** (app level) sab jagah ke errors pakadta.`,
    `**Versioning me kaam aata:** [[app.use('/api/v1', v1Router)]] aur baad me [[app.use('/api/v2', v2Router)]]. Naya version **alag router** me banta, purana waise ka waisa (Advanced chapter me detail).`,
    `**Galtiyan:** (1) Router me **poora path** likhna aur mount par bhi prefix (double: [[/api/users/api/users]]). (2) **Router ko export** karna bhool jana. (3) **Mount karna bhool** jana. (4) **mergeParams ke bina** parent param padhna.`
  ],
  code:{demo:false, src:`// routes/users.js
const express = require('express');
const router = express.Router();
let users = [{ id: 1, name: 'Asha' }];

router.get('/', (req, res) => res.json(users));                  // GET /api/users
router.get('/:id', (req, res) => {                               // GET /api/users/1
  const u = users.find((x) => x.id === Number(req.params.id));
  if (!u) return res.status(404).json({ error: 'nahi mila' });
  res.json(u);
});
router.post('/', express.json(), (req, res) => {                 // POST /api/users
  const u = { id: Date.now(), name: req.body.name };
  users.push(u);
  res.status(201).json(u);
});
module.exports = router;

// app.js
// const express = require('express');
// const usersRouter = require('./routes/users');
// const app = express();
// app.use('/api/users', usersRouter);       // mount: prefix yahin lagta
// app.listen(3000);`, note:`Router me chhote paths, mount par prefix. Do alag files: routes/users.js aur app.js (comment me).`},
  mistakes:[
    `**Prefix do baar** likhna: router me [[/api/users]] aur mount par bhi [[/api/users]]. Router me chhote paths ([[/]], [[/:id]]) rakho.`,
    `**Router export ya mount karna bhool jana.** Fir routes banenge hi nahi aur sab 404 dega.`],
  quiz:[
    {q:`app.use('/api/users', usersRouter) ka kya matlab hai?`, a:`[[/api/users]] se shuru hone wali **sab requests usersRouter** ko jaati. Router ke andar ke paths us prefix ke **baad** wale hisse ke hisaab se match hote ([[/]] = [[/api/users]], [[/:id]] = [[/api/users/5]]).`},
    {q:`Nested router me parent ka param kaise milta hai?`, a:`Router ko [[express.Router({ mergeParams: true })]] se banao. Tab [[/posts/:postId/comments]] ke comments router me [[req.params.postId]] bhi milta.`}],
  recap:`Router ek chhota app hai jisme routes hote; express.Router() se banta, app.use('/prefix', router) se mount hota. Router me chhote paths, prefix mount par. router.route() se kai methods ek path par. Nested params ke liye mergeParams. Routes ko files me alag karna code saaf rakhta.`,
  can:[`Routes ko alag files me router se baant kar mount kar sakte ho.`, `Nested resources ke liye mergeParams sahi tarah se use kar sakte ho.`]},
];

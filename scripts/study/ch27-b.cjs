// Stage 2.2 · Chapter c2-2-1 (Express.js Fundamentals) · topics 4-7
module.exports = [
{ i:4, slug:'express-response-methods', icon:'scroll', title:'Response methods — res.json(), res.status(404).json(), res.send(), res.redirect(), res.download(), res.sendFile()',
  hook:`Kirana dukaan par grahak ka **parchi** (request) aaya. Ab dukaandaar **jawab** deta: kabhi **saaman ka thaila** (data), kabhi **"ye cheez nahi hai"** (404), kabhi **"dusri dukaan jao"** (redirect), kabhi **bill ki photocopy** (file download). Express me ye sab **res object ke methods** hain. **Ek request ka ek hi jawab** jaata hai, aur jawab bheje bina request atki rehti.`,
  points:[
    `**res kya hai:** route function ka **doosra argument**, **jawab bhejne ka object.** Aam rule: **har request par ek hi baar** jawab bhejo. Dobara bhejne par [[ERR_HTTP_HEADERS_SENT]] error aata.`,
    `**res.send(x):** **text, HTML, ya Buffer** bhejta; object do to **JSON** bana deta. Chhote kaam ke liye theek. API me [[res.json]] zyada **saaf** rehta.`,
    `**res.json(obj):** object ko **JSON** banakar bhejta aur header [[Content-Type: application/json]] lagata. **API ka sabse aam method.** [[undefined]] values JSON me **chhoot** jaati, aur [[Date]] **string** ban jaati (JSON ka niyam).`,
    `**res.status(code):** **status code** set karta par **bhejta nahi.** Isliye [[res.status(404).json({ error: 'Nahi mila' })]] (chain). Bina status ke default **200.** Status codes agle topic me detail me.`,
    `**res.sendStatus(code):** status set karke **status ka text** body me bhej deta: [[res.sendStatus(404)]] -> body **"Not Found"**. Chhote kaam ke liye, API me JSON error behtar.`,
    `**res.redirect(url):** client ko **doosre address par bhejta**, default **302** (temporary). Pakka badlav ho to [[res.redirect(301, '/naya')]]. Kab: login ke baad dashboard, **purana URL naye par.** **User se aaya url** seedha mat do (open redirect khatra).`,
    `**res.sendFile(path):** **file ko seedha bhejta** (HTML/image). Path **absolute** hona chahiye, ya [[{ root: __dirname }]] do. User ke naam se file mat banao, warna **path traversal**. Aur **res.download(path, name)** file ko **download** ke roop me bhejta (browser "save as" dikhata).`,
    `**res.end() aur res.set/header/cookie:** [[res.end()]] **bina body** jawab khatam karta (204 ke saath). [[res.set('X-Naam', 'val')]] header lagata. [[res.cookie('k', 'v', { httpOnly: true })]] cookie set karta (security chapter me detail).`,
    `**Galtiyan:** (1) **Do baar jawab** bhejna (jaise [[res.send]] ke baad phir [[res.json]]); [[return res.json(...)]] likho. (2) **Jawab hi na bhejna.** (3) **res.status(404)** likh kar **bhejna bhool** jana. (4) **User ka url seedha redirect** me.`
  ],
  code:{demo:false, src:`const express = require('express');
const path = require('path');
const app = express();

app.get('/text', (req, res) => res.send('Seedha text'));
app.get('/user', (req, res) => res.json({ name: 'Asha', age: 21 }));      // JSON
app.get('/missing', (req, res) => res.status(404).json({ error: 'Nahi mila' }));
app.get('/old', (req, res) => res.redirect(301, '/user'));              // pakka redirect

app.get('/report', (req, res) => {
  res.sendFile(path.join(__dirname, 'report.html'));                     // absolute path
});
app.get('/bill', (req, res) => {
  res.download(path.join(__dirname, 'bill.pdf'), 'meri-bill.pdf');       // download
});

app.get('/check', (req, res) => {
  if (!req.query.id) return res.status(400).json({ error: 'id chahiye' }); // return zaroori
  res.json({ ok: true });
});
app.listen(3000);`, note:`Ek request ka ek hi jawab: error wale raaste me return lagao taaki neeche wala res.json dobara na chale.`},
  mistakes:[
    `**Do baar jawab bhejna.** [[return]] bhoolne par if ke baad bhi neeche wala [[res.json]] chalta aur [[ERR_HTTP_HEADERS_SENT]] aata.`,
    `**[[res.status(404)]] likh kar bhejna bhool jana.** Status sirf set hota; saath me [[.json()]] ya [[.send()]]/[[.end()]] chahiye.`],
  quiz:[
    {q:`res.send aur res.json me kya fark hai?`, a:`**send** text/HTML/Buffer bhejta (object ho to JSON bana deta), **json** hamesha **JSON** bhejta aur sahi Content-Type lagata. API me [[res.json]] saaf rehta.`},
    {q:`ERR_HTTP_HEADERS_SENT kab aata hai?`, a:`Jab **ek hi request par do baar jawab** bheja jaye, aksar [[return]] bhool jane se. Error ke raaste me [[return res.status(...).json(...)]] likho.`}],
  recap:`res se jawab jaata. send text/HTML, json API ke liye, status code set karta par bhejta nahi, redirect aur sendFile/download bhi hain. Ek request ka ek hi jawab; error ke raaste me return lagao.`,
  can:[`Sahi response method (json, status, redirect, sendFile, download) chun sakte ho.`, `Double response ki galti pehchan kar return se theek kar sakte ho.`]},

{ i:5, slug:'http-status-codes', icon:'check', title:'HTTP status codes — 200 OK, 201 Created, 204 No Content, 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 422 Unprocessable, 429 Too Many Requests, 500 Internal Error',
  hook:`Bank ka **counter** socho. Kaam ho gaya to **"ho gaya"** (200). Naya account khul gaya to **"khul gaya"** (201). Form galat bhara to **"form theek karo"** (400). **Pehchaan nahi dikhai** to **"pehle ID dikhao"** (401). ID hai par **ye counter tumhare liye nahi** (403). **Aisa koi khata nahi** (404). Aur bank ka **system hi kharab** ho to **"hamari taraf se gadbad"** (500). Status code ek **chhota number** hai jo **jawab ka haal** batata.`,
  points:[
    `**Status code kya hai:** **3 ankon ka number** jo server **har jawab** ke saath bhejta. **Pehla ank** family batata: **2xx** safal, **3xx** raasta badla, **4xx** **client ki galti**, **5xx** **server ki galti.** Client (app/browser) isi se dhoondta ki aage kya karna.`,
    `**200 OK:** sab theek, jawab me data hai. **GET** ka aam jawab. Default status bhi yahi.`,
    `**201 Created:** **naya resource ban gaya** (POST ke baad). Saath me naya data lautate, aur chaho to [[Location]] header me naye ka address.`,
    `**204 No Content:** safal, par **bhejne ko kuch nahi.** **DELETE** ya kuch update ke baad. [[res.status(204).end()]]. Is me **body nahi** hoti.`,
    `**400 Bad Request:** request **hi galat** hai: **bhaasha/format** tooti (jaise kharab JSON), zaroori cheez gayab. **401 Unauthorized:** asal me matlab **"pehchaan nahi hui"** (login nahi/token galat). **403 Forbidden:** **pehchaan ho gayi par ijazat nahi.** Dono ko mat milao.`,
    `**404 Not Found:** **aisa resource nahi.** Aur dhyan: kabhi **sach me chhupana** ho (user ko ye na bataana ki resource hai) to **403 ki jagah 404** bhi dete. **409 Conflict:** **maujooda state se takrao**, jaise **email pehle se register hai.**`,
    `**422 Unprocessable Content:** format theek par **maayne galat**, jaise **age = -5**, validation fail. Kai teams validation ke liye **400** ya **422** dono me se ek tay karke **sab jagah wahi** use karti. **Ek rakho.** (**Verify karo** apni team ka niyam.)`,
    `**429 Too Many Requests:** **bahut zyada requests**, rate limit laga. Saath me [[Retry-After]] header dena achha. **500 Internal Server Error:** **server me gadbad**, **tumhari galti.** User ko **andar ki details mat dikhao**, sirf saaf message; asli error **log me.**`,
    `**Galtiyan:** (1) **Error par bhi 200** bhejna aur body me "error: true". (2) **401 aur 403** ko ulta/ek jaisa. (3) **Sab galti par 500.** (4) **500 me stack trace** user ko dikhana.`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();
app.use(express.json());

const users = [];

app.post('/users', (req, res) => {
  const { email, age } = req.body ?? {};
  if (!email) return res.status(400).json({ error: 'email chahiye' });       // request adhuri
  if (!Number.isInteger(age) || age < 0) {
    return res.status(422).json({ error: 'age sahi number ho' });             // maayne galat
  }
  if (users.find((u) => u.email === email)) {
    return res.status(409).json({ error: 'email pehle se hai' });             // takrao
  }
  const user = { id: users.length + 1, email, age };
  users.push(user);
  res.status(201).json(user);                                                  // bana diya
});

app.delete('/users/:id', (req, res) => {
  const i = users.findIndex((u) => u.id === Number(req.params.id));
  if (i === -1) return res.status(404).json({ error: 'user nahi mila' });
  users.splice(i, 1);
  res.status(204).end();                                                       // body nahi
});
app.listen(3000);`, note:`Har situation ka apna code: 400/422 client ki galti, 409 takrao, 404 nahi mila, 201 ban gaya, 204 hat gaya.`},
  mistakes:[
    `**Galti par bhi 200** bhejna aur body me "success: false" likhna. Client, cache aur monitoring status code dekhte hain; sahi 4xx/5xx do.`,
    `**401 aur 403 ko ek jaisa** samajhna. 401 = pehchaan nahi hui (login karo), 403 = pehchaan hai par ijazat nahi.`],
  quiz:[
    {q:`401 aur 403 me kya fark hai?`, a:`**401** = pehchaan nahi hui (login nahi ya token galat). **403** = pehchaan ho gayi par **ijazat nahi.** Naam "Unauthorized" bhale hai, matlab authentication ka hai.`},
    {q:`Email pehle se register ho to kaun sa status code?`, a:`Aam taur par **409 Conflict** (maujooda state se takrao). Kuch teams **400/422** bhi use karti; zaroori ye ki **poori API me ek jaisa** niyam ho.`}],
  recap:`2xx safal (200 OK, 201 banaya, 204 bina body), 4xx client ki galti (400, 401 pehchaan, 403 ijazat, 404 nahi mila, 409 takrao, 422 maayne galat, 429 zyada requests), 5xx server ki galti (500). Sahi code do aur 500 me andar ki details mat dikhao.`,
  can:[`Har situation ke liye sahi status code chun sakte ho.`, `401 aur 403, 400 aur 422 ka farak samjha sakte ho.`]},

{ i:6, slug:'express-middleware-pipeline', icon:'layers', title:'Middleware — (req,res,next) — pipeline, order matters, calling next()',
  hook:`**Metro station** me ghusne se pehle: **ticket check**, phir **bag scan**, phir **security**, tab **platform.** Har jagah ek **sipahi** dekhta: sab theek to **aage jane do**, nahi to **wahin roko.** Express me **middleware** wahi sipahi hain. Request **ek ke baad ek** middleware se guzarti, aur **aakhir me** asli route tak pahunchti. **Order** badla to **kaam** badla.`,
  points:[
    `**Middleware kya hai:** ek **function** [[(req, res, next) => { ... }]]. Wo [[req]] padh/badal sakta, [[res]] se jawab bhej sakta, ya [[next()]] bula kar **agle ko mauka** de sakta. Express ka **aadha kaam** middleware se hi hota.`,
    `**Pipeline:** request **upar se neeche** middleware aur routes ki ek **lambi line** se jaati. [[app.use(fn)]] se jodte. Har ek ke paas **teen vikalp:** (1) [[next()]] bulao aur aage badho, (2) **jawab bhej do** aur ruk jao, (3) [[next(err)]] se **error** wale raaste par jao.`,
    `**next() zaroori hai:** agar tumne na jawab bheja, na [[next()]] bulaya, to request **atki** rehti (timeout). Ye middleware ki **sabse aam galti.** Aur **jawab bhejne ke baad** [[next()]] mat bulao (double response).`,
    `**Order ka matlab:** middleware **jis kram me likhe**, usi me chalte. Jaise **body parser** [[app.use(express.json())]] **routes se pehle** chahiye, warna routes ko [[req.body]] nahi milega. **Auth** wala middleware **us route se pehle**, jise bachana hai.`,
    `**Sab par ya khaas path par:** [[app.use(fn)]] **har request** par. [[app.use('/api', fn)]] sirf [[/api...]] par. Aur route ke **andar** bhi de sakte: [[app.get('/admin', auth, handler)]] (sirf us route par).`,
    `**req me kuch jodna:** middleware [[req.user = ...]] ya [[req.startTime = Date.now()]] jaisa jod sakta jo **aage ke middleware/route** padh sakte. Yahi tareeka auth aur logging me kaam aata.`,
    `**Async middleware (Express 5):** [[async (req, res, next) => { await ... }]] me jo bhi **error throw ya promise reject** ho, Express 5 use **khud error handler tak** bhej deta. Express 4 me iske liye haath se [[try/catch]] + [[next(err)]] ya wrapper chahiye tha. (**Verify karo** apna version.)`,
    `**Do tarah ke middleware ka farak:** [[app.use]] **har method** par chalta. [[app.get/post]] **us method** par. Aur **end me** ek **404 wala** middleware rakho (koi route match na hua to), uske baad error handler (agle topics).`,
    `**Galtiyan:** (1) [[next()]] **bhoolna** (request atkegi). (2) **Order galat** (parser routes ke baad). (3) **Jawab ke baad** [[next()]]. (4) **Async me error** ko Express 4 me pakadna bhoolna.`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();

// 1) Har request ka time naapne wala middleware
app.use((req, res, next) => {
  req.startTime = Date.now();
  console.log('Aaya:', req.method, req.path);
  next();                                   // aage badho
});

// 2) Sirf /admin ke liye guard
function guard(req, res, next) {
  if (req.query.key !== 'secret') return res.status(401).json({ error: 'pehle login' });
  next();                                   // ijazat hai, aage jao
}

app.get('/', (req, res) => res.send('Home'));
app.get('/admin', guard, (req, res) => {    // guard pehle, phir handler
  res.json({ msg: 'Admin panel', ms: Date.now() - req.startTime });
});

// 3) Aakhir me: koi route match nahi hua
app.use((req, res) => res.status(404).json({ error: 'Raasta nahi mila' }));
app.listen(3000);`, note:`Teen middleware: sab par chalne wala logger, sirf /admin par guard, aur end me 404. Order wahi hai jo likha gaya.`},
  mistakes:[
    `**next() bhool jana.** Na jawab bheja na next() bulaya to request atki rehti aur timeout hota.`,
    `**Order galat rakhna**, jaise [[express.json()]] routes ke **baad**. Routes ko [[req.body]] undefined milega.`],
  quiz:[
    {q:`Middleware me teen cheezein kya ho sakti hain?`, a:`(1) [[next()]] bulakar **aage badhna**, (2) **jawab bhej kar ruk jana**, (3) [[next(err)]] se **error handler** par jana. Teeno me se kuch nahi kiya to request atkegi.`},
    {q:`express.json() ko routes se pehle kyun lagate hain?`, a:`Middleware **likhe hue kram** me chalte. Parser pehle chalke body padhta aur [[req.body]] banata; routes baad me chalte to unhe body mil jati. Baad me lagaya to **undefined**.`}],
  recap:`Middleware ek (req, res, next) function hai. Request upar se neeche pipeline me guzarti. Har middleware next() se aage badhata, jawab bhej kar rukta, ya next(err) se error par jata. Order matter karta. Express 5 async errors khud sambhalta.`,
  can:[`Ek simple middleware likh kar sahi order me laga sakte ho.`, `next() bhoolne aur galat order ki galtiyan pehchan sakte ho.`]},

{ i:7, slug:'express-builtin-middleware', icon:'package', title:'Built-in middleware — express.json(), express.urlencoded(), express.static()',
  hook:`Dukaan par **thaila** aaya jisme **saaman ki parchi band** hai. Pehle **thaila kholna** padega, tabhi parchi **padh** paoge. **express.json()** wahi **thaila kholne wala** sahayak hai: request ki **JSON body** ko khol kar [[req.body]] me object bana deta. Aur **express.static()** wo **bahar rakhi hui almari** hai jisme se log **seedha apni file** utha lete (image, CSS).`,
  points:[
    `**Built-in middleware kya hai:** jo **Express ke saath hi** aate ([[express.json]], [[urlencoded]], [[static]], aur [[text]], [[raw]]). Alag install nahi. Ye wahi cheezein hain jo **har API** ko chahiye.`,
    `**express.json():** jab client **[[Content-Type: application/json]]** bhejta, ye **body padh kar** [[req.body]] me **object** daalta. Bina isse [[req.body]] **undefined** (Express 5). [[app.use(express.json())]] sab routes se **pehle.**`,
    `**Size limit:** [[express.json()]] default me **~100kb** tak body leta. Zyada ho to **413 error** aata. [[express.json({ limit: '1mb' })]] se badha sakte, par **zaroorat se zyada mat badhao**: bada body **attack** ka raasta hai.`,
    `**Kharab JSON par:** client ne **tuta hua JSON** bheja to parser **error** deta (400). Ye error **tumhare error handler** tak aata (agle topics), isliye user ko **saaf message** bhej sakte.`,
    `**express.urlencoded({ extended: false }):** **HTML form** ke data ([[name=Asha&age=21]]) ko padhta. **Express 5 me [[extended]] ka default [[false]]** hai (**verify karo**); [[true]] se **nested** keys jaise [[user[name]=x]] bhi chalte. Abhi saada rakho.`,
    `**express.static(folder):** ek folder ki **files seedha** serve karta: [[app.use(express.static('public'))]] se [[public/logo.png]] -> [[/logo.png]]. **Kab:** simple site, uploads dikhana, frontend build file. Bade production me aksar **CDN/Nginx** ye karta.`,
    `**static ke saath dhyan:** sirf **wahi folder** do jisme **public files** hon. [[.env]] ya source code **us folder ke andar** na ho. Prefix bhi de sakte: [[app.use('/assets', express.static('public'))]]. [[dotfiles]] default me **chhupi** rehti (verify karo).`,
    `**express.text() aur express.raw():** [[text]] **plain text** body, [[raw]] **binary (Buffer)** body padhta. **Webhook signature** jaanch ke liye aksar **raw body** chahiye hoti (aage Advanced chapter me).`,
    `**Galtiyan:** (1) **Parser lagana hi bhool** jana. (2) **Parser routes ke baad.** (3) **Limit bahut badi** karna. (4) **Poora project folder** static me de dena (source/.env khul jaata).`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();

app.use(express.json({ limit: '100kb' }));            // JSON body -> req.body
app.use(express.urlencoded({ extended: false }));      // HTML form body -> req.body
app.use(express.static('public'));                     // public/ ki files seedha

app.post('/login', (req, res) => {
  console.log(req.body);                               // { email: 'a@b.com', pass: '123' }
  res.json({ got: Object.keys(req.body) });
});

// Kharab JSON par parser khud error deta; use pakadne ke liye error middleware (aage topic)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON kharab hai' });
  next(err);
});
app.listen(3000);
// JSON:  curl -X POST localhost:3000/login -H "content-type: application/json" -d '{"email":"a@b.com"}'
// Form:  curl -X POST localhost:3000/login -d "email=a@b.com&pass=123"`, note:`json aur urlencoded body ko req.body me badalte; static public/ ki files serve karta. Sab routes se pehle lagaye.`},
  mistakes:[
    `**Parser lagana bhool jana** ya routes ke baad lagana. [[req.body]] undefined rehta.`,
    `**Poora project folder static** me dena. Source code aur [[.env]] bhi download ho sakta; sirf public files wala folder do.`],
  quiz:[
    {q:`express.json() kya karta hai aur na lagaya to kya hoga?`, a:`Request ki **JSON body** padh kar [[req.body]] me object banata. Na lagaya to Express 5 me [[req.body]] **undefined**, aur [[req.body.x]] par crash.`},
    {q:`express.static me kaun sa folder dena chahiye?`, a:`Sirf wo folder jisme **public files** (images, CSS, JS) hon. Project root ya [[.env]]/source wala folder dene par wo files **internet par khul** jaati.`}],
  recap:`express.json() JSON body, urlencoded() HTML form body, static() public files, text()/raw() text aur binary body. Parser routes se pehle lagao. json ki limit default ~100kb. Static me sirf public folder do.`,
  can:[`json, urlencoded aur static ko sahi order me lagakar body aur files serve kar sakte ho.`, `Body limit aur static folder ke khatre samajh kar surakshit setup rakh sakte ho.`]},
];

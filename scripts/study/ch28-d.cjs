// Stage 2.2 · Chapter c2-2-2 (Authentication & Security) · topics 12-15
module.exports = [
{ i:12, slug:'csrf-samesite-cookies', icon:'swap', title:'CSRF — SameSite=Strict/Lax cookies, csurf for session-based apps',
  hook:`Tumhare **bank ki chequebook** ghar me hai. Ek **dhokebaaz** tumhe **ek dilchasp parcha** bhejta, jisme chhupa **cheque ka form** hai jo **tumhare hi naam se** tumhare **account se paisa** bhejta. Tum **bina jaane** bhar dete ho, aur **bank maan leta** kyunki **dastakhat tumhare** hain. **CSRF** me bhi: dusri site browser se **tumhari site ko request** bhejti, aur **browser tumhari cookie khud** laga deta. Server ko lagta **user ne khud kiya.**`,
  points:[
    `**CSRF kya hai:** **Cross-Site Request Forgery.** User **tumhari site par login** hai (cookie browser me). Wo **hacker ki site** kholta. Wahan chhupa form/image **tumhari site ko request** bhejta (jaise [[POST /transfer]]). Browser **tumhari cookie khud** saath bhej deta. Tumhara server **asli user samajh** kar kaam kar deta.`,
    `**Kab hota hai, kab nahi:** tab jab auth **cookie se** ho (browser khud bhejta). **Authorization header me token** (JavaScript se daalte) ho to CSRF **nahi**, kyunki dusri site header nahi laga sakti. Isliye pichhle topic me cookie ke saath **CSRF bachav** zaroori kaha tha.`,
    `**SameSite cookie (pehli deewar):** [[SameSite=Lax]]: **dusri site se aayi POST/fetch requests** par cookie **nahi** bhejta (sirf **link click jaise safe GET** par). [[SameSite=Strict]]: **dusri site se kisi bhi tarah** bhejta hi nahi. Aaj ke browsers me **Lax default** hai (par **purane browsers** aur edge cases ke liye **saaf likho**; **verify karo**).`,
    `**Lax vs Strict:** **Strict** sabse surakshit par **dusri site se link kholne par bhi** tum logged-out dikhoge (UX kharab). **Lax** ek achha santulan: **POST/PUT/DELETE** dusri site se **band**, link click par chalta. Zyadatar apps ke liye **Lax** theek.`,
    `**"Same-site" ka matlab:** **site** (domain ka registrable hissa, jaise [[coodley.in]]) ke hisaab se, **origin** se alag. [[app.coodley.in]] aur [[api.coodley.in]] **same-site** hain. **Alag domain** ho to **cross-site.** Isliye frontend aur API alag domain par ho to cookie aur SameSite ka khel **sochke** set karo.`,
    `**CSRF token (doosri deewar):** server **ek random token** deta jo **form/JS me** rakha jaata aur **har state-badalne wali request** ke saath wapas aata. Hacker ki site **wo token jaan nahi sakti** (same-origin policy). Server **match** na ho to **403.** Do tareeke: **synchronizer token** (session me rakho) aur **double-submit cookie.**`,
    `**csurf ka halat:** [[csurf]] package **purana aur ab maintain nahi** (**deprecated**; **verify karo**). Naye projects me [[csrf-csrf]] jaisi **maintained** library ya **khud ka chhota double-submit** pattern (**sochke**) lo. **Express ke saath** abhi bhi csurf ke bahut tutorial milte; **dhyan se.**`,
    `**Aur kuch bachav:** **Origin/Referer header jaanch** (request tumhari site se hai?), **state badalne ke liye sirf POST/PUT/DELETE** (GET se kabhi nahi), aur **custom header** ([[X-Requested-With]]) maangna (simple form attacks me nahi lag sakta). **Ek ke bharose nahi**, milake.`,
    `**Galtiyan:** (1) **GET se data badalna** (CSRF aasaan). (2) **Cookie bina SameSite.** (3) **Sirf SameSite par bharosa** (purane browsers/cross-site setups me kamzor). (4) **CSRF token ko URL me** bhejna. (5) **CORS ko CSRF ka bachav** samajhna (CORS sirf **jawab padhne** se rokta, **request bhejne** se nahi).`
  ],
  code:{demo:false, src:`const express = require('express');
const crypto = require('crypto');
const cookieParser = require('cookie-parser');
const app = express();
app.use(express.json());
app.use(cookieParser());

// Double-submit cookie: token cookie me bhi, aur header me bhi aana chahiye
app.get('/csrf', (req, res) => {
  const token = crypto.randomBytes(24).toString('hex');
  res.cookie('csrf', token, { sameSite: 'lax' });   // JS padh sake (header me bhejne ko)
  res.json({ token });
});

function csrfCheck(req, res, next) {
  const fromCookie = req.cookies.csrf;
  const fromHeader = req.headers['x-csrf-token'];
  if (!fromCookie || fromCookie !== fromHeader) {
    return res.status(403).json({ error: 'CSRF token galat/missing' });
  }
  next();
}

app.post('/transfer', csrfCheck, (req, res) => res.json({ ok: true }));
app.listen(3000);
// Dusri site ke form se cookie jaati, par header 'x-csrf-token' wo laga nahi sakti -> 403.
// (Production me library, SameSite, aur Origin jaanch bhi lagao.)`, note:`Token cookie me aur header me, dono match hone chahiye. Dusri site header nahi laga sakti, isliye uski request 403 pati hai.`},
  mistakes:[
    `**State badalne ka kaam GET se** karna. GET par CSRF sabse aasaan (ek image tag bhi bhej deta); badlav ke liye POST/PUT/DELETE.`,
    `**CORS ko CSRF ka bachav** samajhna. CORS jawab padhne se rokta, request bhejne se nahi; request tab bhi server tak pahunch jaati.`],
  quiz:[
    {q:`CSRF kab hota hai aur Authorization header wale token me kyun nahi?`, a:`Jab auth **cookie** se ho kyunki browser **khud** cookie bhejta. **Header** me token **JavaScript** se jaata aur dusri site tumhare token wala header laga nahi sakti, isliye CSRF nahi.`},
    {q:`SameSite=Lax aur Strict me kya fark hai?`, a:`**Lax** dusri site se aayi **POST/fetch** par cookie nahi bhejta, par **link click (GET)** par bhejta. **Strict** dusri site se **kisi bhi** tarah nahi bhejta (sabse surakshit, par UX kharab ho sakti).`}],
  recap:`CSRF me dusri site browser se tumhari site ko request bhejti aur browser cookie khud laga deta. Bachav: SameSite=Lax/Strict cookie, CSRF token (synchronizer ya double-submit), Origin jaanch, state badalne ke liye GET nahi. csurf ab deprecated, maintained library lo. Header-token wale auth me CSRF nahi. CORS is se nahi bachata.`,
  can:[`CSRF ka attack-flow aur SameSite ka kaam samjha sakte ho.`, `Double-submit CSRF token wala chhota check likh sakte ho.`]},

{ i:13, slug:'helmet-security-headers', icon:'shield', title:'Helmet.js — 11 security headers — X-Frame-Options, HSTS, CSP, noSniff',
  hook:`Ghar ke **darwaze** par **taala**, **chain**, **peephole**, **alarm**, sab lagta. Ek-ek chhoti cheez, par **milke ghar surakshit.** **Helmet** Express ke **jawabon par kai suraksha ke headers** ek line me laga deta: ek **sipahi ki tarah kai chhote kavach.** Har header browser ko batata **"is is tarah ka khatarnaak kaam mat karna."**`,
  points:[
    `**Helmet kya hai:** ek Express middleware: [[app.use(helmet())]]. Ye **kai HTTP response headers** set karta jo **browser ko surakshit tareeke** se chalne ko kehte. **Ek line, bahut faayda**, isliye production me lagbhag **hamesha.** (Tracker me "11 headers" likha hai; **aaj ke version me thodi alag ginti** ho sakti, **verify karo**.)`,
    `**Content-Security-Policy (CSP):** **kahan se scripts/images load** ho sakti. XSS ki **doosri deewar** (pichhle chapter ka XSS topic). Helmet ka **default CSP** kaafi sakht hai; **apni site ke hisaab se** [[helmet.contentSecurityPolicy({ directives })]] se badlo (CDN, fonts, images).`,
    `**Strict-Transport-Security (HSTS):** browser ko batata **"is site par ab se sirf HTTPS."** Pehli baar HTTPS se aane ke baad browser **kuch samay tak HTTP try hi nahi** karta. **Dhyan:** HTTPS **pehle theek se chalu** ho, tabhi laao; galat laga to **site HTTP par khulna band.**`,
    `**X-Content-Type-Options: nosniff:** browser ko rokta ki wo **file ka type apni marzi se guess** kare (jaise text ko script samajh lena). Server jo [[Content-Type]] bataye wahi maane.`,
    `**X-Frame-Options / frame-ancestors:** tumhari site ko **kisi aur site ke iframe** me dikhana rokta (**clickjacking:** hacker tumhari site ko **chhupe iframe** me dikha kar user se **click** karwa leta). Naya tareeka CSP ka [[frame-ancestors]]. Helmet **dono** deta.`,
    `**Referrer-Policy aur COOP/CORP:** [[Referrer-Policy]] batata **dusri site ko kitna "kahan se aaye"** URL jaaye. [[Cross-Origin-Opener-Policy]] aur [[Cross-Origin-Resource-Policy]] **cross-origin** jhaank-taank rokte. Chhote par kaam ke headers.`,
    `**X-Powered-By hatana:** Express default me [[X-Powered-By: Express]] bhejta, jo **hacker ko technology** batata. Helmet isse **hata deta** (ya [[app.disable('x-powered-by')]]). Chhoti baat, par **bina wajah jaankari** kyun do.`,
    `**Kuch purane headers:** [[X-XSS-Protection]] ko Helmet ab **0 (band)** rakhta kyunki purana filter **khud khatra** tha; **CSP** hi asli bachav. [[X-Download-Options]], [[X-DNS-Prefetch-Control]] jaise bhi default me. Naye version me list badalti; **docs dekho.**`,
    `**Galtiyan:** (1) **Helmet na lagana.** (2) **CSP ko tod kar** [[unsafe-inline]] se kaam chalana. (3) **HSTS bina HTTPS** pakka kiye. (4) **Helmet ko poori suraksha** samajhna (ye **sirf headers** hain; auth, validation alag). (5) **CSP lagane ke baad site na jaanchna** (images/fonts toot sakte).`
  ],
  code:{demo:false, src:`const express = require('express');
const helmet = require('helmet');
const app = express();

app.use(helmet());                            // sab default headers

// Apni site ke hisaab se CSP badalna (jaise Google Fonts + images)
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    styleSrc: ["'self'", 'https://fonts.googleapis.com'],
    fontSrc: ["'self'", 'https://fonts.gstatic.com'],
    imgSrc: ["'self'", 'data:'],
    objectSrc: ["'none'"],
    frameAncestors: ["'none'"],               // koi iframe me na daale
  },
}));

app.get('/', (req, res) => res.send('Surakshit'));
app.listen(3000);
// Response me ye headers dikhenge (curl -i localhost:3000):
// content-security-policy, strict-transport-security, x-content-type-options: nosniff,
// x-frame-options, referrer-policy, cross-origin-opener-policy, ... (X-Powered-By hat gaya)`, note:`Helmet ek line me kai suraksha headers lagata. CSP ko apni zarurat se badla. Lagane ke baad site ek baar zaroor jaancho.`},
  mistakes:[
    `**CSP me [[unsafe-inline]]** daalkar kaam chalana. Isse XSS se bachav ka bada hissa chala jaata; scripts ko alag file me rakho.`,
    `**HSTS bina HTTPS pakka kiye** laga dena. Browser HTTP par jaana hi band kar deta aur site khulna band ho sakta.`],
  quiz:[
    {q:`Helmet kya karta hai aur kya nahi?`, a:`Helmet response par kai **suraksha headers** lagata (CSP, HSTS, nosniff, frame protection...). Par ye **sirf headers** hain; **auth, validation, SQL injection ka bachav** alag se karna padta.`},
    {q:`HSTS lagane se pehle kya dhyan rakhna chahiye?`, a:`**HTTPS pehle poori tarah theek** chalu ho, kyunki HSTS browser ko sirf HTTPS par jaane ko kehta. Galat setup me site **khulna band** ho sakti.`}],
  recap:`Helmet ek line me CSP, HSTS, nosniff, frame protection, referrer policy jaise kai suraksha headers lagata aur X-Powered-By hatata. CSP ko apni site ke hisaab se badlo, unsafe-inline se bacho. HSTS HTTPS pakka hone par. Helmet sirf headers hain, poori suraksha nahi.`,
  can:[`Helmet laga kar CSP ko apni site ke hisaab se set kar sakte ho.`, `Har suraksha header ka kaam saral shabdon me bata sakte ho.`]},

{ i:14, slug:'rate-limiting-express-rate-limit', icon:'clock', title:'Rate limiting — express-rate-limit — per IP, per user, sliding window',
  hook:`Ration ki dukaan par **ek insaan ko ek mahine me itna hi anaaj.** Isliye ki **koi sab le jaaye** aur doosre bhookhe na rahein. API par bhi: koi **ek hi second me hazaar baar** login try kare (password todne ko) ya **server ko bhar** de. **Rate limit** kehta: **itne samay me itni hi requests.** Zyada ho to **429 Too Many Requests.**`,
  points:[
    `**Rate limiting kya hai:** **ek client se ek tay samay me kitni requests** allowed, ye seema. Zyada hone par **429** aur "baad me aao" ([[Retry-After]]). **Kyun:** (1) **brute-force** (password/OTP todna) rokna, (2) **DoS** se bachav, (3) **mehnge kaam** (email, AI call) ka kharcha rokna, (4) **sabko barabar** mauka.`,
    `**express-rate-limit:** [[npm install express-rate-limit]]. [[app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }))]] = **15 minute me 100 requests** har client (IP) ko. **Naye version me [[limit]]** naam (purane me [[max]]); **verify karo.**`,
    `**Headers aur message:** [[standardHeaders: 'draft-7']] se **RateLimit headers** (kitni bachi, kab reset). [[legacyHeaders: false]] purane [[X-RateLimit-*]] band. [[message]] me **saaf jawab** ([[{ error: '...' }]]). **Client** in headers se **khud ruk** sakta.`,
    `**Alag routes par alag seema:** **login/OTP** par **bahut sakht** (jaise 5 per 15 min), **aam API** par **dheela**, **static** par shayad nahi. Do alag limiters banao: [[app.use('/api', apiLimiter)]], [[app.use('/auth/login', loginLimiter)]]. **Sabse zaroori jagah login.**`,
    `**Per IP vs per user:** default **IP** se. **Ek ghar/office ek hi IP** (NAT) ke peeche **kai log**, to **ek ke kaaran sab band** ho sakte. **Login ke baad** [[keyGenerator: (req) => req.user?.id || req.ip]] se **user id** par limit (zyada nyaayik). **Login se pehle** IP hi kaafi.`,
    `**Proxy ke peeche (bahut zaroori):** Render/Nginx/Cloudflare ke peeche **sab requests ek hi proxy IP** se aati dikhti. To **sab ek hi counter** me gine jaate. [[app.set('trust proxy', ...)]] **sahi** set karo (kitne proxy), warna ya to sab band, ya **koi IP jhooth** bol ke bach jaaye. **Verify karo** apne hosting ke hisaab se.`,
    `**Fixed window vs sliding window:** **Fixed window**: har 15 min ka naya dabba; **dabbe ke ant aur shuru me** milake **dugni requests** chal sakti. **Sliding window**: **pichhle 15 minute** ka rolling hisaab; zyada nyaayik par mehnga. express-rate-limit **fixed-window** hai (**verify karo**); sliding ke liye [[rate-limiter-flexible]] jaisi library.`,
    `**Store (kai server hon to):** default **memory store** har process ka alag counter. **Cluster/kai servers** me har ek alag ginta (limit **kai guna** ho jaati). Tab **Redis store** chahiye taaki **counter shared** ho. Pichhle chapter (cluster) ka "memory share nahi hoti" yahan lauta.`,
    `**Galtiyan:** (1) **Login par limit na lagana.** (2) **Proxy ke peeche trust proxy na set karna.** (3) **Kai servers me memory store.** (4) **Sab ek seema** (login aur aam API ek jaisi). (5) **429 par bina Retry-After.**`
  ],
  code:{demo:false, src:`const express = require('express');
const { rateLimit } = require('express-rate-limit');
const app = express();
app.use(express.json());

// Aam API: dheela
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,          // 15 minute
  limit: 100,                        // har client ko 100 requests
  standardHeaders: 'draft-7',        // RateLimit headers
  legacyHeaders: false,
  message: { error: 'Bahut zyada requests, thodi der baad try karo' },
});

// Login: bahut sakht (brute-force rokne ko)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Bahut saari login koshishein' },
});

app.use('/api', apiLimiter);
app.post('/auth/login', loginLimiter, (req, res) => res.json({ ok: true }));
app.get('/api/hello', (req, res) => res.json({ msg: 'Namaste' }));
app.listen(3000);
// Production: app.set('trust proxy', 1) (apne proxy ke hisaab se) aur kai servers me Redis store`, note:`Login par sakht limiter (5), aam API par dheela (100). 6th login par 429 aur Retry-After. Proxy aur kai servers ka dhyan.`},
  mistakes:[
    `**Login/OTP par rate limit na lagana.** Brute-force se password todna aasaan ho jaata; yahan sabse sakht seema lagao.`,
    `**Proxy ke peeche [[trust proxy]] na set karna.** Sab users ek hi IP gine jaate aur ek saath band ho sakte; ya IP jhootha bhi ho sakta.`],
  quiz:[
    {q:`Rate limiting kyun lagate hain?`, a:`**Brute-force** (password/OTP todna), **DoS**, **mehnge kaam ka kharcha** rokne aur **sabko barabar** mauka dene ke liye. Seema paar hone par **429** aur [[Retry-After]].`},
    {q:`Kai servers par memory store kyun theek nahi?`, a:`Har server/process ka **alag counter**, to ek client ko **kai guna** requests mil jaati. **Redis jaisa shared store** chahiye taaki counter sab ke beech ek ho.`}],
  recap:`Rate limit ek tay samay me seema lagata, zyada par 429. express-rate-limit (windowMs, limit). Login par sakht, aam API par dheela. Per IP ya per user (keyGenerator). Proxy ke peeche trust proxy sahi set karo. Fixed vs sliding window. Kai servers me Redis store.`,
  can:[`Login aur aam API ke liye alag rate limiter laga sakte ho.`, `Proxy, per-user key aur shared store ke mudde samjha sakte ho.`]},

{ i:15, slug:'security-headers-cors-referrer-permissions', icon:'globe', title:'Security headers — CORS, Referrer-Policy, Permissions-Policy',
  hook:`Ek **gated society** me **chowkidaar** ko **tin hidayat** hain: (1) **kaun si society ke log** andar aa sakte (CORS). (2) **kisi ko jaate waqt** apna **pata kitna batana** (Referrer-Policy). (3) **kaun si suvidha** (camera, mic, location) **kiske liye khuli** (Permissions-Policy). Ye teeno **response headers** hain jo **browser ko batate** kya karna aur kya nahi.`,
  points:[
    `**CORS (phir se, gehra):** browser **alag origin** se aaye JavaScript ko **jawab padhne nahi deta**, jab tak server **[[Access-Control-Allow-Origin]]** na de. **Origin = scheme + host + port.** [[https://a.com]] aur [[https://api.a.com]] **alag origin.** Pehle ke chapter ka CORS topic aur [[cors()]] middleware yaad karo.`,
    `**Preflight (OPTIONS):** **simple nahi** request (jaise [[PUT]], [[DELETE]], ya [[application/json]] ke saath custom header) se pehle browser **ek OPTIONS request** bhej kar poochta **"kya ye allowed hai?"** Server [[Access-Control-Allow-Methods]], [[Access-Control-Allow-Headers]] se jawab deta. **Ye jawab fail** ho to **asli request bhejta hi nahi.**`,
    `**Credentials (cookie):** cookie ke saath cross-origin request ke liye client [[credentials: 'include']] aur server [[Access-Control-Allow-Credentials: true]] **aur origin seedha naam** (**[[*]] nahi**) de. **[[*]] + credentials** browser **block** karta. Isliye **allowed origins ki list** rakhna sahi.`,
    `**CORS galat set karne ka khatra:** [[origin: '*']] **sab sites** ko allow. **Request ka [[Origin]] header seedha wapas** [[Allow-Origin]] me daal dena **sab ko allow** jaisa hi (aur credentials ke saath **khatarnaak**). Isliye **fixed list** se **match** karke hi do; aur **[[Vary: Origin]]** lagao. CORS **server ko nahi bachata**, ye **browser ki** suraksha hai.`,
    `**Referrer-Policy:** jab user tumhari site se **dusri site** par link click kare, browser **dusri site ko batata ki "kahan se aaya"** ([[Referer]] header). URL me **private jaankari** (token, id) ho to **leak.** [[Referrer-Policy: strict-origin-when-cross-origin]] aam achha: dusri site ko **sirf origin**, same-site ko poora. Helmet bhi dheere se lagata.`,
    `**Permissions-Policy:** browser ke **features** (camera, microphone, geolocation, payment) **kaun use kar sake** ye tay. [[Permissions-Policy: camera=(), microphone=(), geolocation=()]] = **tumhare page aur uske iframes ke liye band.** Jab zaroori nahi, **band rakho**; kharab third-party script bhi use nahi kar paati.`,
    `**Aur kuch jo yaad rakhein:** [[Cross-Origin-Opener-Policy]]/[[Cross-Origin-Resource-Policy]] (helmet me), [[Cache-Control: no-store]] **sensitive** jawabon par (banking jaisi cheezein browser cache me na baithein), aur [[Set-Cookie]] flags. Sab milke **defence in depth** (kai parat ki suraksha).`,
    `**Kaise jaancho:** browser DevTools ke **Network** tab me response headers; **securityheaders.com** jaisi online jaanch (verify karo); aur **curl -I**. Har naye header ke baad **site ek baar chala kar** dekho (CSP/Permissions kuch tod sakte).`,
    `**Galtiyan:** (1) **CORS [[*]]** production me credentials ke saath. (2) **Origin reflect** kar dena bina list ke. (3) **Preflight (OPTIONS)** ko handle na karna. (4) **Referrer me secret** wale URL. (5) **Permissions-Policy** na lagana jab features chahiye hi nahi.`
  ],
  code:{demo:false, src:`const express = require('express');
const cors = require('cors');
const app = express();

const allowed = ['https://meri-site.com', 'https://www.meri-site.com'];

app.use(cors({
  origin(origin, cb) {
    if (!origin || allowed.includes(origin)) return cb(null, true);   // list se match
    cb(null, false);                                                  // allow nahi: CORS headers hi nahi lagenge
  },
  credentials: true,                      // cookie ke saath, origin seedha naam hona chahiye
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  maxAge: 600,                            // preflight ka jawab 10 minute cache
}));

app.use((req, res, next) => {
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

app.get('/api/me', (req, res) => res.json({ ok: true }));
app.listen(3000);
// curl -i -H "Origin: https://meri-site.com" localhost:3000/api/me
//   -> access-control-allow-origin: https://meri-site.com, access-control-allow-credentials: true`, note:`Origin ko fixed list se match karke hi allow kiya, credentials ke saath. Referrer-Policy aur Permissions-Policy bhi header se laga diye.`},
  mistakes:[
    `**Production me [[origin: '*']]** (ya request ka Origin seedha wapas) credentials ke saath. Sab site ko khol deta; fixed allowed list se match karo.`,
    `**Preflight ko ignore karna.** PUT/DELETE ya custom header par browser pehle OPTIONS bhejta; uska jawab na mile to asli request jaati hi nahi.`],
  quiz:[
    {q:`CORS preflight kya hai?`, a:`**Simple nahi** requests (PUT/DELETE, custom headers) se pehle browser **OPTIONS** bhejta poochta "kya allowed hai?". Server ke [[Allow-Methods]]/[[Allow-Headers]] jawab theek na ho to **asli request bheji hi nahi jaati**.`},
    {q:`Credentials ke saath CORS me origin [[*]] kyun nahi chalta?`, a:`Browser **[[*]] + credentials** ko **block** karta kyunki wo sab sites ko cookie ke saath access de dega. **Origin seedha naam** (allowed list se) dena padta.`}],
  recap:`CORS browser ki suraksha hai: allowed origins ki fixed list rakho, credentials ke saath [[*]] nahi, preflight (OPTIONS) sambhalo, Vary: Origin. Referrer-Policy dusri site ko kitna URL batana ye tay karta. Permissions-Policy camera/mic/location jaise features band karta. Sab headers milke defence in depth.`,
  can:[`CORS ko fixed allowed origins aur credentials ke saath sahi set kar sakte ho.`, `Referrer-Policy aur Permissions-Policy ka kaam bata kar header se laga sakte ho.`]},
];

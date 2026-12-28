// Stage 2.2 · Chapter c2-2-2 (Authentication & Security) · topics 4-7
module.exports = [
{ i:4, slug:'refresh-token-rotation', icon:'rotate', title:'Refresh token rotation — store in httpOnly cookie, rotate on use',
  hook:`**Metro ka daily pass** socho: wo **sirf 15 minute** ka hai, par **ek lamba card** (smart card) tumhare paas hai. Pass khatam hone par **card dikha kar naya 15 minute ka pass** le lete ho. Card **jeb me surakshit** rehta, aur har baar naya pass lene par **card bhi naya** ban jata (purana band). Agar koi **purana card dikhaye**, to metro samajh jaati ki **card chori hua**, aur **sab band.** Ye hai **refresh token rotation.**`,
  points:[
    `**Problem:** access JWT **chhota** rakhna padta (jaldi expire), warna **chori hone par bahut der** chalta. Par har 15 minute me **user se password** maangna bura. Hal: **do token.** **Access** (chhota, API ke liye) aur **refresh** (lamba, sirf naya access lene ke liye).`,
    `**Access token:** **15 minute ke aaspaas**, **har API request** ke saath ([[Authorization: Bearer]]). Chori hua to **kuch minute ka khatra.** **Refresh token:** **kuch din**, **sirf ek khaas route** ([[/auth/refresh]]) par jaata. Aur **kam jagah** dikhta, isliye kam chori hota.`,
    `**Refresh token kahan rakhein (browser):** **[[httpOnly]] cookie** me. [[httpOnly]] matlab **JavaScript use padh nahi sakta**, to **XSS** se chori mushkil. Saath me [[Secure]] (sirf HTTPS), [[SameSite]] (CSRF se bachav), aur [[path: '/auth']] (sirf us route par jaaye).`,
    `**Rotation kya hai:** **har baar refresh use** hone par **naya refresh token** do aur **purana bekaar** kar do. Isse ek token **sirf ek baar** chalta. Agar chor ne chura kar **pehle** use kar liya, to **asli user ka token fail** hoga aur **pata chalega** ki kuch gadbad hai.`,
    `**Server par kya rakhein:** refresh token ko **database me hash karke** (password ki tarah, par [[sha256]] kaafi, kyunki token **lamba random** hai). Saath me [[userId]], [[expiresAt]], [[revoked]]. **Plain token kabhi store nahi**; leak hone par sab user ke token na khulein.`,
    `**Reuse detection (zaroori):** agar **ek purana (rotate ho chuka)** refresh token dobara aaye, to ye **chori ka sanket.** Us user ki **poori family/session ke saare refresh token revoke** karo aur **dobara login** karwao. Isi se rotation **asli suraksha** deta.`,
    `**Logout:** refresh token ko **database me revoke** karo aur **cookie hatao.** Sirf client se hatana **kaafi nahi**, kyunki chori hua token **chalta rehta.** Access token **expire hone tak** valid rahega (isliye chhota); ye **JWT ki seema** hai.`,
    `**Refresh token opaque ho ya JWT:** aam sahi tareeka **random opaque string** ([[crypto.randomBytes(48)]]) hai jise database se check karte. JWT refresh bhi ho sakta par **tab bhi database me record** chahiye revoke/reuse ke liye. Sochke chuno.`,
    `**Galtiyan:** (1) **Refresh token localStorage me.** (2) **Rotation ke bina** lamba refresh (chori hua to mahino). (3) **Plain refresh token** database me. (4) **Reuse detection na karna.** (5) **Refresh route par rate limit na lagana.**`
  ],
  code:{demo:false, src:`const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'demo-secret-bahut-lamba-random-banao';

const sha = (t) => crypto.createHash('sha256').update(t).digest('hex');
const store = new Map();                       // hash -> { userId, used }  (asli me database)

const accessFor = (userId) => jwt.sign({ sub: userId }, SECRET, { expiresIn: '15m' });
function newRefresh(userId) {
  const token = crypto.randomBytes(32).toString('hex');   // opaque, random
  store.set(sha(token), { userId, used: false });          // sirf HASH rakho
  return token;
}

function refresh(oldToken) {
  const rec = store.get(sha(oldToken));
  if (!rec) throw new Error('invalid');
  if (rec.used) {                                          // purana token dobara = chori ka sanket
    for (const [k, v] of store) if (v.userId === rec.userId) store.delete(k);   // sab revoke
    throw new Error('reuse detected: dobara login karo');
  }
  rec.used = true;                                         // purana band
  return { access: accessFor(rec.userId), refresh: newRefresh(rec.userId) };
}

const first = newRefresh('42');
const second = refresh(first);                             // ok: naya pair
console.log(Boolean(second.access), second.refresh !== first);   // true true
try { refresh(first); } catch (e) { console.log(e.message); }     // reuse detected...
try { refresh(second.refresh); } catch (e) { console.log(e.message); } // invalid (family revoke)`, note:`Har refresh par naya token aur purana band. Purana dobara aaya to us user ke saare refresh token revoke. Database me sirf hash.`},
  mistakes:[
    `**Refresh token localStorage me** rakhna. XSS se chori ho jata; [[httpOnly]] cookie me rakho.`,
    `**Rotation aur reuse detection ke bina** lamba refresh token dena. Chori hone par mahino tak chalta aur pata bhi nahi chalta.`],
  quiz:[
    {q:`Refresh token rotation kya hai aur kyun?`, a:`Har refresh par **naya refresh token** dete aur **purana band.** Isse ek token **ek hi baar** chalta; chori hua purana token dobara aaye to **reuse detect** hoke us user ke saare token revoke kiye ja sakte.`},
    {q:`Refresh token ko database me hash karke kyun rakhte hain?`, a:`Database leak hone par **asli tokens** na milein, jaise password ke saath. Token lamba random hota, isliye sirf [[sha256]] jaisa tez hash bhi kaafi.`}],
  recap:`Do token: chhota access (15 min, har API call) aur lamba refresh (sirf naya access lene). Refresh httpOnly+Secure+SameSite cookie me. Har use par rotate, purana band, reuse detect hone par family revoke. Server par sirf hash. Logout me server par revoke, rate limit refresh route par.`,
  can:[`Access aur refresh token ka design aur rotation ka flow samjha sakte ho.`, `Refresh token ko surakshit (hashed, httpOnly cookie, reuse detection) rakhne ka tareeka bata sakte ho.`]},

{ i:5, slug:'auth-middleware-bearer-token', icon:'filter', title:'Auth middleware — extract Bearer token, verify, attach req.user',
  hook:`**Office building** ke gate par **ek guard** har aane wale ka **ID card** dekhta. Har floor par alag guard nahi; **ek hi gate-keeper** ka rule. Sahi card ho to **"aage jao"** aur uspar **naam ka tag** laga deta (kaun hai). **Auth middleware** wahi gate-keeper hai: request ka **Bearer token** nikalta, **verify** karta, aur [[req.user]] me **kaun hai** rakh deta. Aage ke routes ko bas [[req.user]] padhna.`,
  points:[
    `**Bearer token kya hai:** client **Authorization header** me bhejta: [[Authorization: Bearer eyJhbGci...]]. **"Bearer"** matlab **jiske paas ye token hai** (use wahi maana jaayega). Isliye token **sambhal ke** rakho; **chori = chor ban gaya tum.**`,
    `**Header se token nikalna:** [[const h = req.headers.authorization]] (naam **chhote akshar**, pichhle chapter ka nuskha). [[h?.startsWith('Bearer ')]] check karo, phir [[h.slice(7)]] (7 = "Bearer " ki length). **Header na ho ya format galat** ho to **401.**`,
    `**Verify karo:** [[jwt.verify(token, SECRET, { algorithms: ['HS256'] })]]. **Expire/galat** par error: use [[try/catch]] me pakdo aur **401** do. **Expire** hone par client ko **refresh** karne ka mauka dene ke liye alag **code** ([[TOKEN_EXPIRED]]) bhej sakte ho.`,
    `**req.user me rakhna:** verify ke baad [[req.user = { id: payload.sub, role: payload.role }]]. Phir **next()**. Aage ke routes **dobara token nahi** padhte; seedha [[req.user.id]]. Ye pichhle chapter ke **custom middleware** ka asli use hai.`,
    `**Sirf token ke payload par bharosa ya database dekho:** payload me [[role]] ho to **token banne ke baad** role badla hua pata nahi chalta (user ko admin se hata diya, token abhi bhi "admin" kahega, expire tak). **Bahut zaroori** kaam ke liye **database se user dobara padho**; chhote kaam ke liye payload kaafi.`,
    `**Required aur optional auth:** [[requireAuth]] bina token **401** deta. [[optionalAuth]] token ho to [[req.user]] banata, na ho to bina error **aage jaata** (public + login wale ko alag dikhane ke liye). Dono chhote middleware.`,
    `**Router par lagao:** [[router.use(requireAuth)]] ya [[app.use('/api', requireAuth)]] (pichhle chapter ka router-level middleware). **Login/signup route usse bahar** rakho, warna **login hi band.** Public aur private routers alag rakho.`,
    `**Error messages:** token na ho, kharab ho, expire ho: **client ko saaf par kam jaankari** do ([[Invalid or expired token]]). **Kaunsi cheez galat thi** (signature ya expiry) **detail me mat batao**, hacker ko ishara milta. Aur **log me** poori jaankari rakho.`,
    `**Galtiyan:** (1) **[[return]] bhoolna** 401 ke baad. (2) **Token ko query string me** lena (URL history/logs me chala jata). (3) **Login route par bhi auth** laga dena. (4) **Sirf payload ka role** har sensitive kaam me maan lena.`
  ],
  code:{demo:false, src:`const express = require('express');
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'demo-secret-bahut-lamba-random-banao';
const app = express();
app.use(express.json());

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token chahiye' });
  }
  try {
    const payload = jwt.verify(header.slice(7), SECRET, { algorithms: ['HS256'] });
    req.user = { id: payload.sub, role: payload.role };      // aage ke routes ke liye
    next();
  } catch (err) {
    const code = err.name === 'TokenExpiredError' ? 'TOKEN_EXPIRED' : 'TOKEN_INVALID';
    res.status(401).json({ error: 'Invalid or expired token', code });
  }
}

app.post('/login', (req, res) => {                           // login auth ke bahar
  const token = jwt.sign({ sub: '42', role: 'user' }, SECRET, { expiresIn: '15m' });
  res.json({ token });
});
app.get('/me', requireAuth, (req, res) => res.json({ user: req.user }));
app.listen(3000);
// curl -H "Authorization: Bearer <token>" localhost:3000/me`, note:`Header se Bearer token, verify, req.user me rakho. Login route auth ke bahar. Expire ke liye alag code taaki client refresh kare.`},
  mistakes:[
    `**Token query string me** lena ([[?token=...]]). URL history, server logs aur referrer me leak ho jata; header me lo.`,
    `**Login/signup par bhi auth** laga dena. User login hi nahi kar paata; public aur private routes alag rakho.`],
  quiz:[
    {q:`Auth middleware kaun-kaun se kaam karta hai?`, a:`(1) **Authorization header** se Bearer token nikalta, (2) **jwt.verify** se jaanchta (galat/expire par 401), (3) [[req.user]] me user jaankari rakh kar **next()** bulata. Aage ke routes seedha [[req.user]] padhte.`},
    {q:`Sirf token ke payload ke role par bharosa kab nahi karna chahiye?`, a:`Token banne ke baad **role badal** sakta (admin hata diya), par token expire tak purana role kahega. **Bahut sensitive** kaam me **database se user dobara** padho.`}],
  recap:`Auth middleware Authorization: Bearer <token> se token nikalta, jwt.verify karta, galat/expire par 401 deta aur req.user me id aur role rakh kar next() bulata. Login/signup bahar rakho, router par laga do. Token header me, query me nahi. Zaruri kaam me database se user dobara padho.`,
  can:[`Ek auth middleware likh kar routes ko token se surakshit kar sakte ho.`, `Required aur optional auth ka farak aur payload par bharosa ki seema samjha sakte ho.`]},

{ i:6, slug:'httponly-cookie-vs-localstorage-jwt', icon:'swap', title:'httpOnly cookie vs localStorage JWT — security tradeoffs',
  hook:`Tumhare paas **ghar ki chaabi** hai. Ek tareeka: chaabi **jeb me** rakho jise **sirf tum** (browser) nikaalte ho aur **dukaandaar (JavaScript) chhoo nahi sakta.** Doosra: chaabi **darwaze ke bahar rakhe** gamle me chhod do **jise koi bhi** dekh le. Pehla **httpOnly cookie**, doosra **localStorage.** Par pehle me **ek aur khatra** hai (CSRF). Dono ke **faayde aur nuksan** samjho.`,
  points:[
    `**Sawal kya hai:** login ke baad **token browser me kahan** rakhein? Dono raaste bahut chalte: [[localStorage]] (JavaScript se padha jaata) aur **cookie** (browser **khud** har request ke saath bhejta). Dono ke alag **khatre** hain; **koi bhi 100% safe nahi.**`,
    `**localStorage me JWT:** JavaScript se [[localStorage.getItem('token')]]. **Faayda:** simple, **CSRF ka khatra nahi** (browser khud nahi bhejta; tum header me daalte). **Nuksan:** **XSS** (kisi bhi chhoti script ghusne) se **token seedha chori.** Page par ek bhi **tisre party ka script** kharab ho to **sab token ud gaye.**`,
    `**httpOnly cookie:** server [[Set-Cookie: token=...; HttpOnly; Secure; SameSite=Lax]] bhejta. **JavaScript use padh nahi sakta** ([[document.cookie]] me nahi dikhta), to **XSS se token chura** nahi sakta (par XSS **user ke naam se request** to bhej sakta). Browser use **khud** har request ke saath bhejta.`,
    `**Cookie ka naya khatra: CSRF.** Browser **cookie khud bhejta**, to koi **dusri site** se **chhupa form** tumhari site ko request bhej kar **user ke naam par kaam** karwa sakta. Bachav: [[SameSite=Lax/Strict]] cookie, aur zaroorat par CSRF token (agla-agle topic me detail).`,
    `**Cookie flags:** [[HttpOnly]] (JS se nahi), [[Secure]] (sirf HTTPS), [[SameSite]] ([[Lax]] aam taur par theek, [[Strict]] zyada sakht, [[None]] sirf cross-site ke liye aur [[Secure]] ke saath), [[Max-Age]]/[[Expires]], [[Path]], [[Domain]]. Inhe **jaan-boojh** kar chuno.`,
    `**Kab kya:** **Browser app (apna frontend aur backend)** ho to **httpOnly cookie** aam taur par behtar (XSS se token chori mushkil). **Mobile app ya doosre servers** ke liye **Authorization header** me token. **Alag domains** par frontend/API ho to **cookie + CORS credentials** ya header, **sochke.**`,
    `**Beech ka raasta:** **access token memory me** (JavaScript variable, page refresh par jaata) aur **refresh token httpOnly cookie** me. Page khulne par **refresh se naya access.** Isse **localStorage ka XSS chori** bhi nahi, aur **CSRF ka khatra** sirf refresh route par (jise **SameSite** se bacha sakte).`,
    `**XSS sab ko kamzor karta hai:** agar **XSS ghus gaya** to **cookie ho ya localStorage**, hacker **tumhare user ke naam se request** bhej sakta. **Asli bachav XSS roknaa** hai (CSP, output escape; aage ke topics). **Token ki jagah** sirf ek hi sahara mat banao.`,
    `**Galtiyan:** (1) **Cookie ko httpOnly, Secure, SameSite ke bina** set karna. (2) **localStorage me lamba refresh token.** (3) **"Cookie me hai to safe" maan lena** (CSRF). (4) **SameSite=None bina Secure.**`
  ],
  code:{demo:false, src:`const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
app.use(express.json());
app.use(cookieParser());

app.post('/login', (req, res) => {
  const token = 'abc.def.ghi';                   // yahan asli JWT/refresh token aayega
  res.cookie('refresh', token, {
    httpOnly: true,                              // JavaScript nahi padh sakta
    secure: process.env.NODE_ENV === 'production', // sirf HTTPS (production me)
    sameSite: 'lax',                             // CSRF se bachav
    path: '/auth',                               // sirf is raaste par jaaye
    maxAge: 7 * 24 * 60 * 60 * 1000,             // 7 din (millisecond me)
  });
  res.json({ access: 'chhota-access-token-memory-me-rakho' });
});

app.post('/auth/refresh', (req, res) => {
  const token = req.cookies.refresh;             // browser ne khud bheja
  if (!token) return res.status(401).json({ error: 'login karo' });
  res.json({ ok: true });
});
app.listen(3000);
// Browser JS me: document.cookie  ->  'refresh' dikhega hi nahi (httpOnly)`, note:`Refresh token httpOnly cookie me, access token JavaScript memory me. Flags: httpOnly, secure, sameSite, path. Browser cookie khud har request ke saath bhejta.`},
  mistakes:[
    `**Cookie ko flags ke bina** set karna. [[HttpOnly]], [[Secure]] aur [[SameSite]] teeno sochke lagao.`,
    `**"Cookie me hai to pura safe"** maan lena. Cookie CSRF ka khatra laati; SameSite aur zaroorat par CSRF token chahiye.`],
  quiz:[
    {q:`localStorage JWT ka sabse bada khatra kya hai?`, a:`**XSS.** Koi bhi script page me ghusi to [[localStorage]] se **token seedha chura** sakti. httpOnly cookie ko JavaScript padh hi nahi sakti.`},
    {q:`httpOnly cookie ka sabse bada khatra kya hai aur bachav?`, a:`**CSRF**: browser cookie **khud** bhejta, to dusri site se request ban sakti. Bachav: [[SameSite=Lax/Strict]] aur zaroorat par CSRF token.`}],
  recap:`localStorage me token XSS se chori ho sakta, par CSRF ka khatra nahi. httpOnly cookie JS se nahi padhi jaati, par CSRF ka khatra hai (SameSite se bachav). Aam sahi design: access token memory me, refresh token httpOnly+Secure+SameSite cookie me. XSS roknaa sabse zaroori. Koi tareeka 100% safe nahi.`,
  can:[`localStorage aur httpOnly cookie ke faayde-nuksan samjha sakte ho.`, `Cookie ke flags (httpOnly, Secure, SameSite) sochke set kar sakte ho.`]},

{ i:7, slug:'rbac-role-based-access-control', icon:'users', title:'Role-based access control (RBAC) — roles array, permission middleware',
  hook:`School me **principal, teacher, student, peon** ke **alag role** hain. Har role ke **alag adhikaar**: result **teacher badal** sakta, **student sirf dekh** sakta, **principal sab.** Har insaan ko **alag-alag adhikaar** dene ki jagah **role** de dete: role ko adhikaar milte, insaan ko role. **RBAC** wahi hai: **role ke hisaab se kaun kya kar sakta.**`,
  points:[
    `**RBAC kya hai:** **Role-Based Access Control.** User ko **ek ya kai role** milte ([[admin]], [[editor]], [[user]]). Har route par ya action par likha hota **kaun se role** ye kar sakte. Naya user aaye to **role de do**, har adhikaar nahi.`,
    `**Roles kahan rakhein:** database me user ke saath [[roles: ['user']]] (array). Token ke payload me bhi chhota [[role]] ya [[roles]] aa sakta (pichhle topic ki seema yaad rakho: **badla hua role token me der se** dikhta). Naya user ka **default sabse kam adhikaar** wala role.`,
    `**Role check middleware (factory):** [[function allowRoles(...roles) { return (req, res, next) => { if (!roles.some(r => req.user.roles.includes(r))) return res.status(403)...; next(); } }]]. Use: [[app.delete('/posts/:id', requireAuth, allowRoles('admin','editor'), handler)]]. **Auth pehle**, role baad me.`,
    `**Permission-based (aur gehra):** role ke andar **chhote adhikaar**: [[post:create]], [[post:delete]], [[user:ban]]. Role = **adhikaaron ka set.** Route par [[requirePermission('post:delete')]]. **Bade apps** me ye behtar, kyunki role badalna **aasaan**, code **na badle.**`,
    `**Ownership alag cheez hai:** RBAC batata **editor post edit kar sakta**; par **kya wo SIRF apna post ya sab?** Ye **ownership** check hai. Dono milte: [[admin ho ya post.ownerId === req.user.id]]. Sirf role check **IDOR** nahi rokta.`,
    `**Principle of least privilege:** **sirf utna adhikaar** jitna kaam ke liye zaroori. Naya user **user**, sabko admin mat banao. **Admin ke kaam par bhi log** (kisne kya kiya).`,
    `**Server par jaanch, frontend par nahi:** frontend me button chhupana **sirf UI sudhaar** hai. **Asli roak** server ke middleware me. Koi bhi API seedha chalakar **jhootha role** bheje to server ko **apne** record se role dekhna chahiye, **client ke bheje se nahi.**`,
    `**Role badalne par kya:** user ka role badla to **purane token** me purana role. **Chhota expiry** rakho, ya **sensitive route par database se role** padho, ya **token version** rakh kar purane tokens bekaar karo (**sochke chuno**).`,
    `**Galtiyan:** (1) **Role client ke bheje se** lena. (2) **Sirf frontend me check.** (3) **Ownership bhoolna.** (4) **Sab ko admin** de dena. (5) **Role check pehle, auth baad me** (req.user hi nahi hota).`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();

// Maan lo requireAuth ne req.user = { id, roles: [...] } laga diya hai
const requireAuth = (req, res, next) => {
  req.user = { id: Number(req.headers['x-user']) || 1, roles: (req.headers['x-roles'] || 'user').split(',') };
  next();
};

const allowRoles = (...allowed) => (req, res, next) => {
  const ok = allowed.some((r) => req.user.roles.includes(r));
  if (!ok) return res.status(403).json({ error: 'ye kaam tumhare role ka nahi' });
  next();
};

const posts = [{ id: 1, ownerId: 1 }, { id: 2, ownerId: 9 }];

// Sirf admin
app.get('/admin/stats', requireAuth, allowRoles('admin'), (req, res) => res.json({ users: 42 }));

// Role + ownership: editor/admin kuch bhi, user sirf apna
app.delete('/posts/:id', requireAuth, (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'nahi mila' });
  const staff = req.user.roles.some((r) => ['admin', 'editor'].includes(r));
  if (!staff && post.ownerId !== req.user.id) return res.status(403).json({ error: 'dusre ka post' });
  res.status(204).end();
});
app.listen(3000);`, note:`allowRoles factory role dekhta (403). Delete route me role aur ownership dono. Auth pehle, role baad me.`},
  mistakes:[
    `**Role client ke bheje data se** lena. Role hamesha server ke record (token/database) se; client kuch bhi bhej sakta.`,
    `**Ownership bhoolna.** RBAC me "user" role ko apna post edit karne diya, par dusre ka bhi ho gaya. Role aur ownership dono jaanchte.`],
  quiz:[
    {q:`RBAC me role aur permission ka kya rishta hai?`, a:`**Permission** chhota adhikaar ([[post:delete]]). **Role** adhikaaron ka **set** ([[editor]] = kuch permissions). User ko role milta, role ko permissions. Role badalna aasaan, code nahi badalna padta.`},
    {q:`Role check ke baad bhi IDOR kaise ho sakta hai?`, a:`Role batata **"editor edit kar sakta"**, par **kiska** post? Agar sab ke post khulein to dusre ka data badla ja sakta. **Ownership check** (post.ownerId === user.id) alag se zaroori.`}],
  recap:`RBAC me user ko role, role ko adhikaar. allowRoles(...) factory middleware auth ke baad lagta, galat role par 403. Bade apps me permission-based. Ownership alag jaanch hai (IDOR se bachav). Least privilege, server par jaanch, role badalne par purane token ka dhyan.`,
  can:[`allowRoles jaisa role-check middleware likh sakte ho.`, `Role aur ownership dono jaanch kar sahi 403 de sakte ho.`]},
];

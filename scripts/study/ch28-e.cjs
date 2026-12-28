// Stage 2.2 · Chapter c2-2-2 (Authentication & Security) · topics 16-18
module.exports = [
{ i:16, slug:'oauth2-oidc-pkce', icon:'users', title:'OAuth 2.0 / OIDC — authorization code flow, tokens, scopes, PKCE',
  hook:`Hotel me **room ki chaabi** reception se milti, par **tum apna Aadhaar** reception ko dikhate ho, **har kamre ke darwaze ko nahi.** Aur agar **tumhara dost tumhare hotel ka room dekhna** chahe, tum use **apni chaabi nahi** dete; reception **ek alag pass** (sirf ek kamra, sirf kuch ghante) deta. **OAuth** wahi hai: **bina password diye** kisi app ko **thoda sa adhikaar** dena. Aur **OIDC** us ke upar **"ye insaan kaun hai"** ka saboot jodta hai. **"Google se login karo"** isi par chalta.`,
  points:[
    `**OAuth 2.0 kya hai:** **authorization ka standard** (permission dena). Maan lo ek photo-print app tumhari **Google Photos** dekhna chahta. Tum use **Google ka password nahi** dete; **Google se allow** karte, aur Google app ko **ek access token** deta jisse **sirf photos padh** sakti. Password kabhi third-party ko nahi jaata.`,
    `**Char kirdaar:** **Resource Owner** (tum, user), **Client** (wo app), **Authorization Server** (Google, jo permission deta), **Resource Server** (API jisme data hai, jaise Photos API). Aksar auth aur resource server ek hi company ke hote.`,
    `**OIDC kya hai:** **OpenID Connect** = OAuth 2.0 **ke upar ek parat** jo **authentication** (kaun ho tum) jodti. OAuth sirf **adhikaar** dena batata tha, **pehchaan nahi.** OIDC **ID token** (ek JWT, jisme [[sub]], [[email]], [[name]]) deta. **"Login with Google/GitHub"** asal me **OIDC** hai.`,
    `**Authorization Code flow (sabse surakshit):** (1) Client user ko **Google ke page** par bhejta ([[/authorize?client_id=...&redirect_uri=...&scope=...&state=...]]). (2) User **login + allow** karta. (3) Google user ko **wapas client** par bhejta ek **chhote code** ke saath. (4) Client **backend se** wo code Google ko dekar **tokens** ([[access]], [[id]], kabhi [[refresh]]) leta. **Token browser URL me kabhi nahi aata**, sirf code.`,
    `**Scopes:** **kitna adhikaar** maanga ja raha: [[openid]] (OIDC), [[email]], [[profile]], ya khaas ([[photos.readonly]]). **Sirf utna maango jitna zaroori** (least privilege). User **consent screen** par dekhta kya de raha.`,
    `**PKCE (pix-ee):** **Proof Key for Code Exchange.** Problem: agar kisi ne **code chura** liya (mobile app/SPA me client secret nahi chhupa sakte), wo token le sakta. PKCE me client **random [[code_verifier]]** banata, uska **hash ([[code_challenge]])** pehle bhejta, aur code badalte waqt **asli verifier** dikhata. **Chor ke paas verifier nahi** hota. Aaj **sab clients ke liye** recommended.`,
    `**state parameter:** client **ek random [[state]]** bhejta aur wapas aane par **wahi match** karta. **CSRF jaisa hamla** (kisi aur ka code tumhare session me daalna) rokta. **Hamesha lagao aur check karo.**`,
    `**Redirect URI ka dhyan:** **exact match** register karo; kabhi **wildcard/khula** nahi. Warna hacker **code apne server par** bhej sakta. Aur **implicit flow** (token seedha URL me) **purana aur asurakshit**, ab **mat use karo**; **code + PKCE** use karo (**verify karo** apna provider).`,
    `**Khud mat banao:** OAuth/OIDC **galtiyon se bhara** hai. **Library** use karo: Node me [[passport]], [[openid-client]], [[arctic]]; frameworks me [[Auth.js]] (Stage 1.5 ke Next.js chapter me dekha). Naam badalte rehte; **verify karo.** **ID token ko verify** karna ([[iss]], [[aud]], signature, [[exp]]) library karti hai; tum **bina verify** use mat karo.`
  ],
  code:{demo:false, src:`// PKCE ka dil: verifier banao, uska hash (challenge) bhejo — local demo
const crypto = require('crypto');

const b64url = (buf) => buf.toString('base64url');

// 1) Client: random verifier (43-128 akshar) aur uska SHA-256 challenge
const codeVerifier = b64url(crypto.randomBytes(32));
const codeChallenge = b64url(crypto.createHash('sha256').update(codeVerifier).digest());
const state = b64url(crypto.randomBytes(16));          // CSRF se bachav

// 2) User ko is URL par bhejo (provider ka authorize page)
const url = new URL('https://accounts.example.com/authorize');
url.searchParams.set('response_type', 'code');
url.searchParams.set('client_id', 'MERA_CLIENT_ID');
url.searchParams.set('redirect_uri', 'https://meri-site.com/auth/callback');
url.searchParams.set('scope', 'openid email profile');
url.searchParams.set('state', state);
url.searchParams.set('code_challenge', codeChallenge);
url.searchParams.set('code_challenge_method', 'S256');
console.log(url.searchParams.get('code_challenge_method'), codeChallenge.length);   // S256 43

// 3) Callback par: state match karo, phir code + codeVerifier se token maango
//    (verifier chor ke paas nahi, isliye chura hua code bekaar)
console.log(codeVerifier.length >= 43);                 // true`, note:`Verifier random, challenge uska SHA-256 hash. Provider ko challenge pehle jaata, asli verifier token badalte waqt. state CSRF rokta. Asli flow library se.`},
  mistakes:[
    `**OAuth ko authentication** samajhna aur OIDC ke bina "login" banana. OAuth sirf adhikaar deta; pehchaan ke liye OIDC ID token (aur uski jaanch) chahiye.`,
    `**Redirect URI khula/wildcard** rakhna ya **state check na karna.** Code galat jagah ya galat session me ja sakta; exact URI aur state match zaroori.`],
  quiz:[
    {q:`OAuth 2.0 aur OIDC me kya fark hai?`, a:`**OAuth 2.0** = **adhikaar dena** (access token, bina password diye). **OIDC** = OAuth ke upar **pehchaan** (ID token: kaun hai user). "Login with Google" OIDC hai.`},
    {q:`PKCE kya rokta hai?`, a:`Chura hua **authorization code** kaam na aaye. Client **random verifier** rakhta, uska **hash (challenge)** pehle bhejta, aur token lete waqt **asli verifier** dikhata. Chor ke paas verifier nahi hota.`}],
  recap:`OAuth 2.0 adhikaar dene ka standard (bina password), OIDC uske upar pehchaan (ID token). Authorization Code flow me code browser se aata, token backend se. Scopes least privilege, PKCE (verifier + SHA-256 challenge) sab clients ke liye, state CSRF se bachata. Redirect URI exact. Library use karo, ID token verify karo.`,
  can:[`OAuth, OIDC aur Authorization Code flow ke steps saral shabdon me samjha sakte ho.`, `PKCE aur state ka kaam aur kyun zaroori hai bata sakte ho.`]},

{ i:17, slug:'argon2-password-hashing', icon:'lock', title:'Argon2 — modern alternative to bcrypt for password hashing',
  hook:`bcrypt ek **mazboot taala** hai jo **hacker ko dhima** karta. Par hacker ke paas ab **hazaron chhote GPU** hain jo **lakhon taale ek saath** tod sakte. **Argon2** ek **naya taala** hai jo **kaam me bahut zyada memory** bhi maangta. GPU ke paas har core ko **kam memory** milti, to **taala todna mehnga** hota. Isliye naye systems me **Argon2** ko pasand kiya jaata.`,
  points:[
    `**Argon2 kya hai:** ek **password hashing algorithm**, **Password Hashing Competition (2015)** ka **vijeta.** bcrypt ki tarah **dhima aur salted**, par **memory-hard**: ek hash banane me **kaafi RAM** lagti. Isse **GPU/ASIC** se mass-guessing **bahut mehnga** hota.`,
    `**Teen variants:** **argon2d** (GPU attack ke liye mazboot, side-channel kamzor), **argon2i** (side-channel se surakshit), **argon2id** (**dono ka mel**). Password ke liye **argon2id** chuno; Node ka [[argon2]] package default me yahi deta.`,
    `**Teen dials (parameters):** **memoryCost** (kitni memory, KiB me), **timeCost** (kitni baar chakkar), **parallelism** (kitne threads). **Zyada memory/time = hacker ke liye dhima, tumhare server par bhi load.** Default me [[argon2]] package **64 MiB, time 3, parallel 4** ke aaspaas (**verify karo** apna version).`,
    `**Node me use:** [[npm install argon2]] (native, install me compile/prebuilt chahiye). [[await argon2.hash(password)]] -> [[$argon2id$v=19$m=65536,p=4,t=3$...]] jisme **salt aur parameters** sab. [[await argon2.verify(hash, password)]] -> **true/false.** bcrypt jaisa hi simple.`,
    `**Parameters kaise chuno:** **OWASP** ki **suchi** me kuch **minimum combinations** hain (jaise kam memory + zyada time, ya zyada memory + kam time) (**verify karo** aaj ki list). **Apne server par naap kar** (login ~ aadha second se kam) tay karo; **sasti machine par bahut zyada** memory = **kai logon ke ek saath login par** server ki RAM bhar sakti.`,
    `**bcrypt se Argon2 par badalna:** purane users ke **bcrypt hash** database me. **Ek jhatke me nahi** badalte (password plain nahi hai). **Login par**: purana bcrypt se **verify** karo, **sahi to wahi password se naya argon2 hash** banakar save. Dheere-dheere **sab** badal jaate. [[argon2.needsRehash(hash)]] se bhi dekh sakte.`,
    `**Argon2 vs bcrypt vs scrypt:** **bcrypt** purana, **bahut jaanchi-parakhi**, 72-byte limit, **kam memory.** **scrypt** memory-hard (Node me built-in [[crypto.scrypt]]). **Argon2id** naya, **OWASP me pasandida.** **bcrypt bhi chalta hai** agar sahi cost ho; **naye project me argon2id** behtar.`,
    `**Install ki dikkat:** native module hone se **Docker alpine** ya kuch hosting par **install me dikkat** ho sakti (**verify karo**). Aise me **bcrypt/bcryptjs** ya **built-in [[crypto.scrypt]]** vikalp. **Chalne wala surakshit tareeka** chuno, **sabse naya** nahi.`,
    `**Galtiyan:** (1) **Parameters bahut kam** (tez, kamzor). (2) **Parameters itne zyada** ki server **login par thak** jaaye. (3) **Salt khud banana** (library khud karti). (4) **bcrypt se ek saath badalne** ki koshish. (5) **Hash ko [[===]] se milana.**`
  ],
  code:{demo:false, src:`const argon2 = require('argon2');

(async () => {
  // Default: argon2id (memory-hard)
  const hash = await argon2.hash('Meri#Pass123');
  console.log(hash.startsWith('$argon2id$'));            // true
  console.log(hash.includes('m=65536,p=4,t=3'));         // true  (default; verify karo version)
  console.log(await argon2.verify(hash, 'Meri#Pass123')); // true
  console.log(await argon2.verify(hash, 'galat'));        // false

  // Apne parameters (server par naap kar chuno)
  const custom = await argon2.hash('Meri#Pass123', {
    type: argon2.argon2id,
    memoryCost: 19 * 1024,      // KiB (19 MiB)
    timeCost: 2,
    parallelism: 1,
  });
  console.log(custom.includes('m=19456,p=1,t=2'));        // true

  // Purane (kamzor) parameters wale hash ko naye se badalna
  console.log(argon2.needsRehash(custom));                // true  (default se kam hai)
})();`, note:`argon2.hash salt aur parameters hash me hi rakhta. verify se jaanch. needsRehash batata ki hash purane/kamzor parameters ka hai, to login par naya bana do.`},
  mistakes:[
    `**Parameters bahut kam** rakhna. Hash tez ho jaata aur hacker ke liye aasaan; apne server par naap kar OWASP ke hisaab se chuno.`,
    `**Sab users ko ek saath bcrypt se argon2 par** badalne ki koshish. Plain password nahi hai; login par verify karke naya hash banao.`],
  quiz:[
    {q:`Argon2 bcrypt se alag kyun mana jaata hai?`, a:`Argon2 **memory-hard** hai: ek hash me **kaafi RAM** lagti, to GPU/ASIC se mass-guessing mehnga. bcrypt me memory kam lagti. Password ke liye variant **argon2id** (side-channel aur GPU dono ka mel) chunte.`},
    {q:`Purane bcrypt hash wale users ko argon2 par kaise le jaayein?`, a:`**Login par**: bcrypt se password **verify**, sahi hone par usi password se **naya argon2 hash** bana kar save. Dheere-dheere sab badal jaate. Ek jhatke me nahi, kyunki plain password hamare paas nahi.`}],
  recap:`Argon2 (khaas kar argon2id) memory-hard password hash hai, GPU attacks ke khilaf bcrypt se behtar. Teen dial: memoryCost, timeCost, parallelism, server par naap kar chuno. Node me argon2.hash/verify, hash me salt aur params. bcrypt se login par rehash karke badlo. Install dikkat ho to bcrypt/scrypt vikalp.`,
  can:[`argon2id se password hash aur verify kar sakte ho aur parameters samajh sakte ho.`, `bcrypt se argon2 par surakshit migration ka tareeka bata sakte ho.`]},

{ i:18, slug:'interview-jwt-authentication-access-refresh-flow', icon:'help', title:'Interview: How does JWT authentication work? Access + refresh token flow?',
  hook:`Interviewer ne poocha: **"JWT authentication kaise kaam karta hai? Access aur refresh token ka flow batao."** Ye **backend interview ka sabse aam** sawal hai. Jawab me **ek-ek line me tareeka**, **kyun**, aur **khatre** batane se tum **sirf rattu** nahi, **samajhdaar** dikhte ho. Jaise **metro ka pass aur smart card:** pass chhota, card lamba, aur har baar naya.`,
  points:[
    `**Pehle ek line me bolo:** "Server **login ke baad do token** deta: ek **chhota access token (JWT)** jo **har API request** ke saath jaata, aur ek **lamba refresh token** jo **sirf naya access token** lene ke kaam aata. Server JWT ka **signature verify** karke bina database dekhe user pehchanta."`,
    `**Step 1 — Login:** user **email/password** bhejta. Server **password hash se compare** karta ([[bcrypt/argon2]]). Sahi hone par **access JWT** ([[sub]], [[role]], [[exp]] **~15 min**) banata aur **refresh token** (random, **hash karke database me**) banata.`,
    `**Step 2 — Token bhejna:** **access token** response body me (client **memory me** rakhta), **refresh token [[httpOnly, Secure, SameSite]] cookie** me. (Pichhle topics: localStorage me **XSS** se chori ka khatra, cookie me **CSRF**.)`,
    `**Step 3 — Protected request:** client [[Authorization: Bearer <access>]] bhejta. **Auth middleware** token **verify** karta ([[algorithms]] batakar), [[req.user]] banata, aage route ko jaata. **Galat/expire** to **401.**`,
    `**Step 4 — Access expire:** client ko **401 + TOKEN_EXPIRED** milta. Wo **[[/auth/refresh]]** ko bulata (cookie khud jaati). Server **refresh token ka hash database me dhoondhta**, **valid aur use na hua** ho to **naya access + naya refresh** deta aur **purana band** (**rotation**).`,
    `**Step 5 — Reuse detection aur logout:** **purana refresh token dobara** aaye to **chori ka sanket**: us user ke **saare refresh token revoke**, dobara login. **Logout:** refresh token **database me revoke** + cookie hatao. **Access token** expire tak chalega (isliye **chhota**).`,
    `**Kyun do token:** **ek lamba token** chori hua to **bahut der** khatra; **sirf chhota token** to **baar-baar login.** Do token = **suvidha + suraksha.** **JWT stateless** hai: har request par database nahi; par **revoke mushkil**, isliye refresh ke liye **database/state** rakhte.`,
    `**Khatre aur bachav (interviewer ye sunna chahta):** JWT **encrypted nahi** (payload me secret nahi); **secret leak** ya **alg confusion** (algorithms batao); **XSS** (httpOnly cookie, CSP); **CSRF** (SameSite, token); **brute-force** (rate limit login/refresh); **expiry chhota.** Aur [[decode]] par **bharosa nahi**, sirf [[verify]].`,
    `**Galtiyan (jo mat bolna):** "JWT me password rakh sakte" ya "JWT encrypted hai" ya "localStorage hi best hai" ya "decode kar ke user pehchan lete." Aur **jawab lamba ho** to **5 step** me baant do, **ek seedhi kahani.**`
  ],
  code:{demo:false, src:`// Poora flow ek jagah (chhota, in-memory) — interview me "dhaancha" dikhane layak
const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const SECRET = process.env.JWT_SECRET || 'demo-secret-bahut-lamba-random-banao';
const app = express();
app.use(express.json());
app.use(cookieParser());

const sha = (t) => crypto.createHash('sha256').update(t).digest('hex');
const refreshStore = new Map();                                   // hash -> { userId, used }
const makeAccess = (id) => jwt.sign({ sub: id, role: 'user' }, SECRET, { expiresIn: '15m' });
const makeRefresh = (id) => { const t = crypto.randomBytes(32).toString('hex'); refreshStore.set(sha(t), { userId: id, used: false }); return t; };
const cookieOpts = { httpOnly: true, sameSite: 'lax', path: '/auth' };

app.post('/auth/login', (req, res) => {                           // (password check yahan: argon2/bcrypt)
  res.cookie('refresh', makeRefresh('42'), cookieOpts);
  res.json({ access: makeAccess('42') });
});

app.post('/auth/refresh', (req, res) => {
  const rec = refreshStore.get(sha(req.cookies.refresh || ''));
  if (!rec) return res.status(401).json({ error: 'invalid refresh' });
  if (rec.used) { for (const [k, v] of refreshStore) if (v.userId === rec.userId) refreshStore.delete(k); return res.status(401).json({ error: 'reuse detected' }); }
  rec.used = true;                                                // rotation
  res.cookie('refresh', makeRefresh(rec.userId), cookieOpts);
  res.json({ access: makeAccess(rec.userId) });
});

const auth = (req, res, next) => {
  try { req.user = jwt.verify((req.headers.authorization || '').slice(7), SECRET, { algorithms: ['HS256'] }); next(); }
  catch { res.status(401).json({ error: 'Invalid or expired token' }); }
};
app.get('/me', auth, (req, res) => res.json({ id: req.user.sub }));
app.listen(3000);`, note:`Login se access + refresh cookie, /me par Bearer verify, /auth/refresh par rotation aur reuse detection. Production me password check, rate limit, DB aur Secure cookie jodo.`},
  mistakes:[
    `**"JWT encrypted hai"** ya **"payload me kuch bhi rakh sakte"** bolna. JWT sirf signed hota; payload koi bhi padh sakta.`,
    `**Sirf flow batana, khatre aur bachav nahi.** Interviewer XSS/CSRF, rotation aur revoke ki samajh dekhna chahta; unka zikr zaroor karo.`],
  quiz:[
    {q:`JWT authentication ka flow ek-ek step me batao.`, a:`**Login** (password hash se compare) -> **access JWT (~15 min) + refresh token (httpOnly cookie, DB me hash)** -> har request **Bearer access** (middleware verify) -> **expire** hone par **/refresh** se naya pair (**rotation**) -> **reuse** par revoke; **logout** par refresh revoke.`},
    {q:`Do token kyun, ek kyun nahi?`, a:`Ek lamba token chori ho to **bahut der** khatra; sirf chhota token to **baar-baar login.** Chhota access (suraksha) + lamba refresh (suvidha), aur refresh ko **rotate/revoke** kar sakte.`}],
  recap:`Login par hash se password check, phir chhota access JWT aur lamba refresh token (httpOnly cookie, DB me hash). Har request Bearer access, middleware verify. Expire par refresh se naya pair, purana band (rotation), reuse par revoke. JWT encrypted nahi. Khatre: XSS, CSRF, brute-force; bachav: httpOnly, SameSite, rate limit, chhota expiry.`,
  can:[`JWT access aur refresh flow zubani 5 step me saaf bol sakte ho.`, `Flow ke khatre (XSS, CSRF, reuse, secret leak) aur unke bachav bata sakte ho.`]},
];

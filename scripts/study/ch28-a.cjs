// Stage 2.2 · Chapter c2-2-2 (Authentication & Security) · topics 0-3
module.exports = [
{ i:0, slug:'authentication-vs-authorization', icon:'shield', title:'Authentication vs Authorization — identity vs permission',
  hook:`Shaadi me **gate par guard** tumhara **invitation card** dekhta aur **ID** maangta: **"aap kaun ho?"** Ye hai **authentication.** Andar jaakar **VIP lounge** ke darwaze par dusra guard bolta: **"aap family ke ho, par ye lounge sirf dulhe-dulhan ke parivaar ke liye."** Ye hai **authorization.** Pehla sawal **tum kaun ho**, doosra **tum kya kar sakte ho.** Dono **alag**, aur **ek ke bina doosra bekaar.**`,
  points:[
    `**Authentication (AuthN):** system ko **yakeen dilana ki tum wohi ho jo kehte ho.** Password, OTP, fingerprint, Google login. Natija: **"ye user #42 hai."** Ye **pehle** hota hai.`,
    `**Authorization (AuthZ):** **pehchaan ke baad**, ye tay karna ki **ye user kya kar sakta hai.** "Kya #42 ye post edit kar sakta?" "Kya wo admin panel dekh sakta?" Natija: **haan ya na.**`,
    `**Teen alag jawab (401, 403, 404):** pehchaan nahi hui to **401** (login karo). Pehchaan hai par ijazat nahi to **403.** Aur kabhi-kabhi **resource ke hone ka bhi pata na chale** isliye **404.** Pichhle chapter ke status codes topic me ye dekha tha; ab asli kaam karenge.`,
    `**Authentication ke tareeke:** **jo tum jaante ho** (password), **jo tumhare paas hai** (phone par OTP, hardware key), **jo tum ho** (fingerprint). **Do ya zyada** milao to **2FA/MFA** (zyada surakshit). Ek bhi kamzor ho to poora chain kamzor.`,
    `**Authorization ke tareeke:** **Role-based** (admin/user), **ownership** (sirf apna post), **permission-based** (post:edit, user:delete). Aage ke topics me RBAC banayenge. **Ownership ki jaanch** sabse zyada bhooli jaati.`,
    `**Web me sessions ya tokens:** login ke baad server **ek nishaan** (session id ya JWT) deta jise client **har request** ke saath bhejta. Server **us nishaan se pehchanta** ki ye wahi user hai. Bina isse **har request par password** maangna padta.`,
    `**Stateful vs stateless:** **Session** me server **yaad rakhta** (memory/database me). **JWT** me **nishaan khud jaankari** rakhta, server ko **yaad nahi** rakhna. Dono ke **faayde-nuksan** hain; aage dono topics me.`,
    `**Sabse badi galti (IDOR):** user #42 ne [[/orders/7]] khola aur **order 7 kisi aur ka** tha, par server ne **sirf login dekha**, **ownership nahi.** Isse **dusre ka data** dikh gaya. Har route par poochho: **kya ye user is cheez ka malik/ijazat wala hai?**`,
    `**Galtiyan:** (1) **Sirf login dekhna**, ijazat nahi. (2) **Frontend me button chhupa dena** aur server par jaanch na karna. (3) **401/403 ko mila dena.** (4) **Apna login system** bina soche banana (ready, tested tools better).`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();

const posts = [{ id: 7, ownerId: 42, title: 'Mera post' }];

// AuthN: "tum kaun ho?"  (asli token check aage ke topics me)
function authenticate(req, res, next) {
  const id = Number(req.headers['x-user-id']);
  if (!id) return res.status(401).json({ error: 'pehle login karo' });   // pehchaan nahi
  req.user = { id, role: req.headers['x-role'] || 'user' };
  next();
}

// AuthZ: "tum kya kar sakte ho?"  -> ownership + role
app.delete('/posts/:id', authenticate, (req, res) => {
  const post = posts.find((p) => p.id === Number(req.params.id));
  if (!post) return res.status(404).json({ error: 'nahi mila' });
  const allowed = post.ownerId === req.user.id || req.user.role === 'admin';
  if (!allowed) return res.status(403).json({ error: 'ye tumhara nahi hai' });   // pehchaan hai, ijazat nahi
  res.status(204).end();
});
app.listen(3000);`, note:`authenticate pehchan karta (401), delete route ownership/role dekhta (403). Dono alag kaam. Header se id sirf seekhne ke liye; asli token aage.`},
  mistakes:[
    `**Sirf login dekhna, ownership nahi** (IDOR). Login wala user dusre ka order bhi khol leta. Har resource par owner/role jaanch karo.`,
    `**Button frontend me chhupa kar** suraksha maan lena. Koi seedha API chala sakta; asli jaanch **server par** honi chahiye.`],
  quiz:[
    {q:`Authentication aur authorization me kya fark hai?`, a:`**Authentication** = tum **kaun** ho (pehchaan). **Authorization** = tum **kya kar sakte ho** (ijazat). Pehle pehchaan, phir ijazat.`},
    {q:`401 aur 403 kab dete hain?`, a:`**401** jab **pehchaan nahi hui** (login nahi/token galat). **403** jab pehchaan ho gayi par **ijazat nahi** (jaise dusre ka post delete karna).`}],
  recap:`Authentication = tum kaun ho, authorization = tum kya kar sakte ho. Pehchaan nahi to 401, ijazat nahi to 403. Login ke baad session ya token har request ke saath jaata. Har route par owner/role jaanch karo (IDOR se bachne ke liye). Asli jaanch hamesha server par.`,
  can:[`Authentication aur authorization ka farak udaharan ke saath samjha sakte ho.`, `Ek route me ownership aur role ki jaanch laga sakte ho.`]},

{ i:1, slug:'password-hashing-bcrypt', icon:'lock', title:'Password hashing — bcrypt, bcryptjs — salt rounds (10), hash(), compare()',
  hook:`Dukaan ka **udhaar register** socho. Agar **chor** register chura le aur usme **sabke asli password** likhe hon, to **sab ghar khul gaye.** Isliye **password asli roop me kabhi** nahi rakhte. Uski jagah ek **mixi (grinder)** me peesa hua **churn** rakhte: **hash.** Churn se **wapas gehu nahi** bante, par agla baar jab user password dale, hum **wahi grinder se pees kar** match kar lete. bcrypt wo **dhima, mazboot grinder** hai.`,
  points:[
    `**Password kabhi plain text me nahi:** database me **asli password** mat rakho. Database leak hota hai (galti, hacker, nikala hua employee). Plain text hua to **user ke dusre sites** (jahan wahi password) bhi **khul** jaate. Isliye **hash** rakhte.`,
    `**Hash kya hai:** ek function jo input se **fixed-size ulta-seedha na ho sakne wala** nishaan banata. Wahi input = wahi hash. Par **hash se password wapas nahi** nikalta. Login par **naye password ka hash** banao aur **saved hash se milao.**`,
    `**Sirf sha256 kaafi kyun nahi:** [[sha256]] **bahut tez** hai: hacker **arabon guesses/second** laga sakta (GPU se). Password ke liye **dhima, tunable** hash chahiye. Pichhle chapter (crypto) me ye dekha tha. **bcrypt, scrypt, argon2** isi kaam ke liye bane.`,
    `**Salt kya hai:** **har password ke saath ek random hissa** jodna **hash se pehle.** Isse **do users ka same password** bhi **alag hash** deta, aur **rainbow table** (pehle se bane hash ki list) **bekaar.** bcrypt **salt khud banata** aur **hash ke andar hi rakhta**, tumhe alag se store nahi karna.`,
    `**Salt rounds (cost factor):** bcrypt me [[10]], [[12]] jaisi **cost.** Har +1 par kaam **dugna** (2^cost). Zyada = **hacker ke liye dhima**, par **tumhare login me bhi der.** Aam taur par **10-12** (**verify karo** aaj ki hardware ke hisaab se). **Itna ki login ~100-300 ms**; ye jaanch ke chalao.`,
    `**hash() aur compare():** [[await bcrypt.hash(password, 10)]] -> **60 akshar ka string** ([[$2b$10$...]]), jisme version, cost, salt aur hash sab. [[await bcrypt.compare(password, savedHash)]] -> **true/false.** [[===]] se **kabhi** compare mat karo; [[compare]] **sahi aur surakshit** tareeke se karta.`,
    `**bcrypt vs bcryptjs:** [[bcrypt]] **native** (C++), **tez**, par install me kabhi dikkat. [[bcryptjs]] **pure JavaScript**, **kahin bhi chalta**, thoda dhima. Dono ek hi hash banate/padhte. **Async** version ([[hash]], [[compare]]) use karo; [[hashSync]] **event loop rokta** hai.`,
    `**bcrypt ki seema:** sirf **pehle 72 bytes** hi dekhta (bahut lamba password kat jaata). Aur **bahut lambe input** par server par load. Isliye password ki **max length (jaise 64-72)** tay karo. Naye systems me **argon2** bhi chuna jaata (aage ek alag topic).`,
    `**Galtiyan:** (1) **Plain text ya sirf sha256/md5.** (2) **Hash ko [[===]] se milana.** (3) **hashSync server me.** (4) **Salt khud rakhne ki koshish** (bcrypt khud karta). (5) **Login error me batana ki "email galat" ya "password galat"** (alag-alag nahi; ek hi message).`
  ],
  code:{demo:false, src:`const bcrypt = require('bcryptjs');          // ya 'bcrypt' (native)

async function register(plainPassword) {
  const hash = await bcrypt.hash(plainPassword, 10);   // salt khud banta, cost = 10
  return hash;                                         // yehi database me rakho
}

async function login(plainPassword, savedHash) {
  return bcrypt.compare(plainPassword, savedHash);      // true / false
}

(async () => {
  const hash = await register('Meri#Pass123');
  console.log(hash);                                    // $2b$10$.... (60 akshar)
  console.log(hash.length);                             // 60
  console.log(await login('Meri#Pass123', hash));       // true
  console.log(await login('galat', hash));              // false

  const hash2 = await register('Meri#Pass123');         // wahi password, nayi salt
  console.log(hash === hash2);                          // false  (salt alag)
})();`, note:`Wahi password do baar hash karne par alag hash aata (salt alag), phir bhi compare dono se true deta. Plain password database me kabhi nahi.`},
  mistakes:[
    `**Plain text ya sirf sha256/md5** se password rakhna. Leak hone par sab khul jaate; bcrypt/argon2 jaisa dhima, salted hash use karo.`,
    `**Hash ko [[===]] se milana.** Salt ki wajah se wahi password ka hash alag hota; [[bcrypt.compare]] hi sahi tareeka.`],
  quiz:[
    {q:`Salt kya hai aur kyun zaroori?`, a:`Har password ke saath **random hissa** jo hash se pehle judta. Isse **same password ka hash alag** banta aur pehle se bani hash-list (rainbow table) **bekaar** ho jati. bcrypt salt khud banata aur hash me hi rakhta.`},
    {q:`Salt rounds (cost) badhane se kya hota hai?`, a:`Har +1 par kaam **dugna.** Hacker ke liye guess karna **dhima**, par tumhare login me bhi der lagti. Aam taur par 10-12 (hardware ke hisaab se jaanch/verify karo).`}],
  recap:`Password hamesha hash karke rakho, plain nahi. sha256 jaisa tez hash kaafi nahi; bcrypt (ya argon2) dhima aur salted hota. bcrypt.hash(pw, 10) se hash, bcrypt.compare se jaanch. Salt hash me hi hota. 72 byte limit aur async version ka dhyan rakho. Login error me ek hi message.`,
  can:[`bcrypt se password hash karke compare kar sakte ho.`, `Samjha sakte ho ki salt aur cost kyun zaroori aur plain/sha256 kyun galat.`]},

{ i:2, slug:'jwt-structure', icon:'tag', title:'JWT structure — header.payload.signature — base64url, NOT encrypted',
  hook:`Cinema ka **ticket** socho. Uspar **likha** hota: film, seat, time (sab padh sakte). Aur ek **hologram/muhar** hoti jo **asli** hone ka saboot hai. Agar koi **seat badal** de to muhar **match nahi** karti. **JWT** wahi ticket hai: andar ki baatein **padhi ja sakti** (**chhupi nahi**), par **muhar (signature)** se pata chal jaata ki **kisi ne chhedchhad** ki ya nahi.`,
  points:[
    `**JWT kya hai:** **JSON Web Token.** Ek **chhota string** jisme **kuch jaankari (claims)** aur uska **digital signature** hota. Login ke baad server ye **client ko deta**, aur client **har request** me wapas bhejta. Server **signature jaanch** kar ke maan leta ki **token usi ne banaya.**`,
    `**Teen hisse, dot se jude:** [[header.payload.signature]]. Jaise [[eyJhbGci...]] . [[eyJzdWIi...]] . [[SflKxwRJ...]]. Har hissa **base64url** me likha hota. Teeno **alag kaam** karte, neeche dekho.`,
    `**Header:** batata ki **kaun sa algorithm** use hua: [[{ "alg": "HS256", "typ": "JWT" }]]. [[HS256]] = **ek hi secret** se sign aur verify (HMAC). [[RS256]] = **private key se sign**, **public key se verify** (asymmetric).`,
    `**Payload:** asli jaankari, **claims**: [[sub]] (kis ka: user id), [[iat]] (kab bana), [[exp]] (kab khatam), [[role]] jaisi apni cheezein. Ye **JSON** hai jo base64url me badla gaya.`,
    `**Signature:** [[HMAC(secret, header + '.' + payload)]]. Agar **koi header ya payload badle**, to **signature galat** aayega aur verify **fail.** Signature **secret ke bina** nahi ban sakta; isliye secret **kabhi leak na ho.**`,
    `**base64url ENCRYPTION NAHI hai:** ye sirf **roop badalna** (encoding) hai. **Koi bhi payload decode** karke **padh** sakta ([[jwt.io]] par daal kar bhi). Isliye **payload me password, card number, secret kuch nahi.** JWT ka kaam **chhupana nahi, sachchai ki muhar** lagana hai.`,
    `**JWT ka faayda (stateless):** server ko **session yaad nahi** rakhna padta. Token khud **jaankari aur saboot** hai. **Kai servers** par bhi chalta, kyunki sabke paas **wahi secret.** Nuksan: **jaldi se wapas (revoke) nahi** kar sakte; **expiry chhoti** rakhni padti (refresh topic me).`,
    `**Token chhota rakho:** JWT **har request** ke saath jaata (header me). Isliye **bahut data** mat daalo; **user id aur role** jaisa kaafi. Aur **exp zaroor** rakho; **bina expiry** ka token **kabhi mar nahi** hota.`,
    `**Galtiyan:** (1) **Payload ko encrypted** maanna aur secret rakhna. (2) **exp na rakhna.** (3) **Signature ke bina** payload par bharosa (**decode ≠ verify**). (4) **Kamzor ya hard-coded secret.**`
  ],
  code:{demo:false, src:`// JWT ke teen hisse haath se dekhte hain (sirf samajhne ke liye)
const token =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.' +                    // header
  'eyJzdWIiOiI0MiIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzAwMDAwMDAwfQ.' + // payload
  'c2lnbmF0dXJlLWRlbW8';                                       // signature (yahan nakli)

const [h, p, s] = token.split('.');
const decode = (part) => JSON.parse(Buffer.from(part, 'base64url').toString('utf8'));

console.log(decode(h));   // { alg: 'HS256', typ: 'JWT' }
console.log(decode(p));   // { sub: '42', role: 'user', iat: 1700000000 }
// Koi bhi payload padh sakta: ye ENCRYPTED nahi hai.
// Par signature galat ho to verify fail; isliye payload badal kar chal nahi sakta.`, note:`Header aur payload ko koi bhi decode karke padh sakta hai. Ye encryption nahi, sirf encoding hai. Suraksha signature se aati hai.`},
  mistakes:[
    `**Payload me secret rakhna** (password, card). JWT sirf encoded hai, koi bhi padh leta; ise sachchai ki muhar samjho, tijori nahi.`,
    `**exp na rakhna.** Bina expiry ka token kabhi expire nahi hota; chori hone par hamesha chalta.`],
  quiz:[
    {q:`JWT ke teen hisse kaun se hain?`, a:`[[header.payload.signature]]. **Header** = algorithm, **payload** = claims (sub, iat, exp, role), **signature** = secret se bana saboot ki kisi ne chhedchhad nahi ki.`},
    {q:`Kya JWT ke andar ka data chhupa rehta hai?`, a:`**Nahi.** base64url sirf encoding hai, koi bhi decode karke padh sakta. Isliye payload me secret nahi rakhte; signature sirf **chhedchhad** pakadta, **chhupata** nahi.`}],
  recap:`JWT = header.payload.signature, teeno base64url. Header algorithm batata, payload me claims (sub, iat, exp, role), signature secret se banta aur chhedchhad pakadta. JWT encrypted nahi: payload koi bhi padh sakta, isliye secret mat rakho. exp zaroor rakho, token chhota rakho.`,
  can:[`JWT ke teen hisse aur har ka kaam samjha sakte ho.`, `Samajh sakte ho ki JWT me kya rakhna aur kya nahi.`]},

{ i:3, slug:'jwt-sign-verify-decode', icon:'check', title:'JWT — sign(payload, secret, options), verify(token, secret), decode()',
  hook:`Cinema ke ticket ka **chhapne wala** aur **gate par jaanchne wala** do alag log hain. **Sign** wo **mashin** hai jo **muhar lagakar ticket chhapti.** **Verify** wo **guard** hai jo **muhar asli hai ya nahi** dekhta aur **tarikh nikal gayi** ya nahi bhi. Aur **decode** sirf **ticket padhna** hai bina muhar jaanche: **sirf dekhne ke liye, bharosa karne ke liye nahi.**`,
  points:[
    `**Package:** [[npm install jsonwebtoken]]. Teen kaam: [[jwt.sign]] (token banao), [[jwt.verify]] (jaanch kar payload do), [[jwt.decode]] (bina jaanche padho). **Server par** [[verify]] hi use karo.`,
    `**sign(payload, secret, options):** [[jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '15m' })]]. [[expiresIn]] ya to **seconds** (number) ya string ([[15m]], [[7d]]). **Access token chhota** (kuch minute), isliye **expire jaldi.**`,
    `**verify(token, secret):** sahi ho to **payload (object)** lautata. **Galat signature, badla hua, ya expire** ho to **error throw** karta: [[TokenExpiredError]] (time khatam) ya [[JsonWebTokenError]] (kharab/galat). Isliye [[try/catch]] me lagao.`,
    `**algorithms zaroor batao:** [[jwt.verify(token, secret, { algorithms: ['HS256'] })]]. Isse **header me algorithm badal kar** chaalbaazi (jaise [[alg: none]]) **nahi chalti.** Naye version khud bahut kuch rokte, par **saaf likhna achha** (**verify karo** apna version).`,
    `**decode() par bharosa mat karo:** [[jwt.decode(token)]] **signature jaanchta hi nahi.** Koi bhi **jhootha token** bana kar bhej de, decode usse **padh** lega. Decode **sirf debugging ya** (UI me) **bina bharose ke** jaankari ke liye. **Server ka faisla** sirf [[verify]] ke baad.`,
    `**Secret kaisa ho:** **lamba, random** (kam se kam 32 bytes), **env variable** me, **code me nahi.** [[crypto.randomBytes(32).toString('hex')]] se banao. Alag environments ka **alag secret.** **Secret leak hua** to **koi bhi jaali token** bana sakta, sabko badalna padega.`,
    `**Claims me kya:** [[sub]] me **user id**, [[role]] chhota, [[exp]] zaroor. Jahan [[iss]] (kisne diya) aur [[aud]] (kiske liye) bhi **verify** me check ho sakte: [[{ issuer: 'coodley', audience: 'web' }]]. Bade systems me ye **galat token alag app** par chalne se rokta.`,
    `**HS256 vs RS256 (jhalak):** **HS256** me **ek hi secret** sign/verify; chhote ek-server apps ke liye theek. **RS256** me **private key se sign**, **public key se verify**: jab **kai services** ko sirf verify karna ho par sign na (**private key** sirf auth service ke paas).`,
    `**Galtiyan:** (1) **decode ko verify** samajhna. (2) **verify ko try/catch me na lagana** (server crash). (3) **expiresIn na dena.** (4) **algorithms na batana.** (5) **Secret [['secret']]** jaisa kamzor ya code me.`
  ],
  code:{demo:false, src:`const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'sirf-demo-ke-liye-lamba-random-secret-banao';

// 1) sign: token banao (login ke baad)
const token = jwt.sign({ sub: '42', role: 'user' }, SECRET, { expiresIn: '15m' });
console.log(token.split('.').length);                      // 3  (header.payload.signature)

// 2) verify: server par jaanch, galat/expire par error
try {
  const payload = jwt.verify(token, SECRET, { algorithms: ['HS256'] });
  console.log(payload.sub, payload.role);                  // 42 user
} catch (err) {
  console.log(err.name);                                   // TokenExpiredError / JsonWebTokenError
}

// 3) badla hua token: verify fail
const tampered = token.slice(0, -2) + 'xx';
try { jwt.verify(tampered, SECRET); } catch (e) { console.log(e.name); }   // JsonWebTokenError

// 4) decode: SIRF padhta hai, jaanchta nahi
console.log(jwt.decode(tampered).sub);                     // 42  <- bharosa mat karo!`, note:`verify sahi token par payload deta aur galat/expire par error. decode badle hue token ko bhi padh leta, isliye server ka faisla verify se.`},
  mistakes:[
    `**[[jwt.decode]] ko verify** samajhna. Decode signature jaanchta hi nahi; jhootha token bhi padh leta. Server par [[jwt.verify]] use karo.`,
    `**[[verify]] ko try/catch me na lagana.** Expire ya kharab token par error throw hota; bina pakde request ya server dikkat me.`],
  quiz:[
    {q:`jwt.verify aur jwt.decode me kya fark hai?`, a:`**verify** signature aur expiry **jaanchta** hai, galat par error. **decode** sirf **padhta** hai, jaanchta nahi. Server ke faisle ke liye hamesha verify.`},
    {q:`Verify me algorithms kyun batate hain?`, a:`Taaki **token ke header me algorithm badal** kar (jaise none) chaalbaazi na chale. [[{ algorithms: ['HS256'] }]] se sirf tay algorithm hi maana jaata.`}],
  recap:`jsonwebtoken me sign (token banao, expiresIn ke saath), verify (signature + expiry jaanch, algorithms batao, try/catch) aur decode (bina jaanche, bharosa nahi). Secret lamba, random, env me. HS256 ek secret se, RS256 private/public key se. Server ka faisla sirf verify ke baad.`,
  can:[`jsonwebtoken se token sign aur verify kar sakte ho aur errors sambhal sakte ho.`, `decode aur verify ka farak aur sahi secret/algorithms ka mahatva samjha sakte ho.`]},
];

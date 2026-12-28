// Extra depth for Stage 2.2 · Chapter 2 (Authentication & Security) · topics 10-18 (keyed by slug)
module.exports = {
'csrf-samesite-cookies': {
  deep:[
    ['SameSite ne kitna badla', `Pehle browsers cookie **sab cross-site requests** par bhejte the, to CSRF **bahut aam** tha. Ab **Lax default** hone se bahut kam. Par **purane browsers**, **same-site subdomains**, aur **GET se badlav** jaise cases me khatra **abhi bhi**. Isliye **SameSite + CSRF token + sahi methods** milake.`],
    ['Clickjacking aur CSRF alag', `**CSRF** me request **bheji** jaati. **Clickjacking** me user **khud click** karta (chhupe iframe me). Bachav alag: CSRF ke liye **token/SameSite**, clickjacking ke liye **frame-ancestors / X-Frame-Options.** Helmet dono me madad karta.`]],
  compare:{title:'CSRF bachav ek nazar me', head:['Tareeka','Kaise','Kab'], rows:[
    ['SameSite=Lax/Strict','Cross-site par cookie nahi','Hamesha lagao'],
    ['CSRF token','Header/form me match','Cookie-based auth'],
    ['Origin/Referer check','Request kahan se aayi','Extra parat'],
    ['Header-token auth','Browser khud nahi bhejta','API/SPA']]},
  before:[['httponly-cookie-vs-localstorage-jwt','Cookie ka khatra yahin se.'],['cors','CORS aur CSRF ka farak.']],
  after:[['helmet-security-headers','Suraksha headers.'],['rate-limiting-express-rate-limit','Hamlon ki dar rokna.']] },

'helmet-security-headers': {
  deep:[
    ['Defence in depth', `Koi ek upay **poora** nahi. Helmet ke headers **browser ki taraf** ki deewarein hain: agar tumhare code me **XSS ghus bhi gaya**, to **CSP** use rok sakta. **Parat par parat** — validation, escape, headers, rate limit, **kam adhikaar.** Ek tooti to doosri bachaye.`],
    ['Headers ki list badalti rehti', `Helmet ke version ke saath **kuch headers jodte, kuch hatate** (jaise X-XSS-Protection ab band). Isliye **ginti yaad mat karo**, **kaam samjho.** Aur apne server par **[[curl -I]]** se dekho kaun se header **asal me** ja rahe.`]],
  compare:{title:'Zaroori headers aur kaam', head:['Header','Kaam'], rows:[
    ['Content-Security-Policy','Scripts/images kahan se aa sakti'],
    ['Strict-Transport-Security','Sirf HTTPS'],
    ['X-Content-Type-Options: nosniff','Type guess band'],
    ['X-Frame-Options / frame-ancestors','Iframe me daalna band'],
    ['Referrer-Policy','Kitna URL batana']]},
  before:[['express-third-party-middleware','helmet ka pehla parichay.'],['xss-csp-output-sanitize','CSP ka kaam.']],
  after:[['rate-limiting-express-rate-limit','Hamlon ki dar rokna.'],['security-headers-cors-referrer-permissions','CORS, Referrer, Permissions headers.']] },

'rate-limiting-express-rate-limit': {
  deep:[
    ['Brute-force ka hisaab', `Agar login par **limit nahi**, to hacker **ek second me hazaaron password** try kar sakta. **15 min me 5 koshish** ki limit se wahi **din bhar me chand sau** ban jaati, aur **kamzor password (123456)** hi tootne ka mauka rehta. Limit ke saath **password policy** aur **2FA** mile to bahut mazboot.`],
    ['Limit sirf IP se kaafi nahi', `Hacker **kai IP** (botnet) se aa sakta. Isliye **account-level limit** bhi ([[email]] ya user par): **ek account par bahut galat koshish** ho to **kuch der lock/CAPTCHA.** Par dhyan: ye **dusre ke account ko lock** karwane (DoS) ka tareeka na ban jaye; **sochke** design karo.`]],
  compare:{title:'Fixed vs Sliding window', head:['Pehlu','Fixed window','Sliding window'], rows:[
    ['Tareeka','Har dabbe ka naya count','Pichhle N minute ka rolling count'],
    ['Seema ke kinare','Dugni requests chal sakti','Zyada nyaayik'],
    ['Kharcha','Kam','Zyada'],
    ['express-rate-limit','Haan (default)','Nahi (verify karo)']]},
  before:[['express-custom-middleware','Middleware ka tareeka.'],['cluster-module','Kai process me memory share nahi.']],
  after:[['security-headers-cors-referrer-permissions','Baaki headers.'],['~Stage 2.5 — Production Backend Engineering','Redis store aur production rate limiting.']] },

'security-headers-cors-referrer-permissions': {
  deep:[
    ['CORS, CSRF aur auth ka tikona', `**CORS** batata **kaun jawab padh sakta.** **CSRF bachav** batata **kaun request bhej sakta.** **Auth** batata **kaun ye kaam kar sakta.** Teeno **alag cheezein.** Aksar log CORS laga kar "suraksha ho gayi" maan lete; wo **akela kaafi nahi.**`],
    ['Third-party scripts ka kharcha', `Analytics, ads, chat widgets jaisi **bahari scripts** tumhari site par **poore adhikaar** se chalti. **CSP** aur **Permissions-Policy** inhe **seema** me rakhte (kaun si site se load, kaun sa feature). Kam aur **bharosemand** scripts rakho; har ek **ek naya khatra** hai.`]],
  compare:{title:'Teen headers ka kaam', head:['Header','Kisse bachata','Udaharan'], rows:[
    ['CORS (Allow-Origin)','Doosri site ko jawab padhne se','https://meri-site.com'],
    ['Referrer-Policy','URL ka leak','strict-origin-when-cross-origin'],
    ['Permissions-Policy','Camera/mic ka galat use','camera=(), microphone=()']]},
  before:[['cors','Browser taraf ka CORS.'],['helmet-security-headers','Helmet se baaki headers.']],
  after:[['oauth2-oidc-pkce','Cross-site login ka surakshit tareeka.'],['nginx-reverse-proxy-static-ssl-rate-limit','Nginx/CDN par headers.']] },

'oauth2-oidc-pkce': {
  deep:[
    ['Delegated access ka vichaar', `Pehle log third-party app ko **apna password** de dete the ("mera Gmail padho"). **Galat**: app ko **sab kuch** mil jaata, aur **wapas lena** mushkil. OAuth ne **password ki jagah token** diya: **seemit (scopes)**, **badla ja sakne wala (revoke)**, aur **password kabhi third-party ke paas nahi.**`],
    ['Khud auth server banao ya na', `**Apna OAuth/OIDC server** likhna **bahut mushkil aur jokhim bhara.** Chhote-bade projects me **Google/GitHub login** (ya Auth0, Clerk, Keycloak, Auth.js jaise **hosted/tested** tareeke) use karo. Khud likhna tab jab **bahut khaas zaroorat** aur **security team** ho. (Naam **verify karo**.)`]],
  compare:{title:'OAuth 2.0 vs OIDC', head:['Pehlu','OAuth 2.0','OIDC'], rows:[
    ['Maqsad','Authorization (adhikaar)','Authentication (pehchaan)'],
    ['Token','Access token','ID token (JWT) + access token'],
    ['Sawal','Kya app ye kar sakta?','Ye user kaun hai?'],
    ['Udaharan','Photos padhne ki ijazat','Login with Google']]},
  before:[['rbac-role-based-access-control','Scopes aur roles ka rishta.'],['authjs-nextauth','Next.js me Auth.js se OAuth.']],
  after:[['argon2-password-hashing','Khud ke password wale login ke liye.'],['interview-jwt-authentication-access-refresh-flow','Auth flow interview me.']] },

'argon2-password-hashing': {
  deep:[
    ['Memory-hard ka matlab', `**Memory-hard** hash me ek guess ke liye **kaafi RAM** chahiye. GPU me **hazaron core** par **kam RAM** har ek ko milti, to **ek saath hazaron guesses** nahi chal paate. Isse **bcrypt ke muqable** hardware se tezi se todna **mehnga.** Hacker ki **laagat** badhti, jo asli maqsad hai.`],
    ['Server ki RAM ka dhyan', `Agar parameter **64 MiB** hai aur **100 log ek saath login** karein, to server ko **6.4 GB** chahiye! Isliye **memory/time ko apne server aur traffic ke hisaab se** tay karo, aur login par **rate limit** lagao. Surakshit aur **chalne layak** ke beech santulan.`]],
  compare:{title:'bcrypt vs scrypt vs argon2id', head:['Pehlu','bcrypt','scrypt','argon2id'], rows:[
    ['Umr','Purana (1999)','2009','Naya (2015)'],
    ['Memory-hard','Kam','Haan','Haan'],
    ['Node me','bcrypt/bcryptjs','crypto.scrypt (built-in)','argon2 package'],
    ['Aam salah','Theek (cost 10-12)','Theek','Naye projects me pasandida']]},
  before:[['password-hashing-bcrypt','Pehle bcrypt samjho.'],['crypto-module','scrypt aur hashing ka mool.']],
  after:[['oauth2-oidc-pkce','Doosra login ka tareeka.'],['interview-jwt-authentication-access-refresh-flow','Auth ka poora flow.']] },

'interview-jwt-authentication-access-refresh-flow': {
  deep:[
    ['Jawab ka dhaancha', `**1 line** (do token), **5 step** (login, token dena, protected request, refresh/rotation, logout/reuse), **khatre + bachav** (XSS, CSRF, secret, brute-force), aur ek **seema** ("JWT revoke mushkil, isliye refresh ko state me rakhte"). Ye **teen minute** ka jawab banata jo **gehri samajh** dikhata.`],
    ['Follow-up sawal taiyaar rakho', `Aksar poochte: **"JWT ya session kab?"**, **"Logout kaise karoge?"**, **"Token chori ho gaya to?"**, **"Refresh token kahan?"**, **"Microservices me kaise?"** (RS256/public key). In sab ke jawab is chapter me hain; **ek-ek line** taiyaar rakho.`]],
  compare:{title:'Session vs JWT', head:['Pehlu','Session (server-side)','JWT (stateless)'], rows:[
    ['State kahan','Server/store me','Token ke andar'],
    ['Revoke','Aasaan (session hatao)','Mushkil (expiry/blacklist/refresh)'],
    ['Scale (kai server)','Shared store chahiye','Aasaan (secret/public key)'],
    ['Kab','Ek hi app, turant revoke chahiye','APIs, mobile, microservices']]},
  before:[['refresh-token-rotation','Rotation ki detail.'],['auth-middleware-bearer-token','Middleware ki detail.']],
  after:[['restful-resource-naming-versioning','Auth ke baad API ke gehre pattern.'],['supertest-express-integration-tests','Auth flow ke tests.']] },
};

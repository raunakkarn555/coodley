// Extra depth for Stage 2.2 · Chapter 2 (Authentication & Security) · topics 0-9 (keyed by slug)
module.exports = {
'authentication-vs-authorization': {
  deep:[
    ['Teen sawal, teen jawab', `Har protected request par teen sawal: **(1) Tum kaun ho?** (authentication, 401). **(2) Kya tum ye cheez kar sakte ho?** (authorization, 403). **(3) Kya ye cheez TUMHARI hai?** (ownership). Teesra sawal sabse zyada **bhula** jaata aur sabse zyada **data leak** karwata hai.`],
    ['Session vs token (jhalak)', `**Session:** server **yaad rakhta** (id cookie me, data server par). **Token (JWT):** nishaan **khud jaankari** rakhta. Session me **turant revoke** aasaan, par **shared store** chahiye. JWT me **stateless**, par **revoke mushkil.** Koi bhi "behtar" nahi; zaroorat dekho. Aage ke topics me JWT detail me.`]],
  compare:{title:'Authentication vs Authorization', head:['Pehlu','Authentication','Authorization'], rows:[
    ['Sawal','Tum kaun ho?','Tum kya kar sakte ho?'],
    ['Kab','Pehle','Pehchaan ke baad'],
    ['Fail par code','401','403'],
    ['Udaharan','Password, OTP, Google login','Admin role, apna post']]},
  before:[['http-status-codes','401 aur 403 ka farak.'],['express-router-level-middleware','Router par auth guard lagana.']],
  after:[['password-hashing-bcrypt','Login ki neev: password surakshit rakhna.'],['rbac-role-based-access-control','Authorization ka asli roop.']] },

'password-hashing-bcrypt': {
  deep:[
    ['Hash, encryption se alag', `**Encryption** me chaabi se **wapas** asli nikalta. **Hash** me **wapas nahi.** Password ke liye hume asli password kabhi chahiye hi nahi; hume bas **match** jaanchna hai. Isliye **hash** sahi hai, encryption nahi (encrypted password ki chaabi chori hui to **sab khul** jaate).`],
    ['Cost ko samay ke saath badhao', `Computer **tez** hote jaate. Aaj ka **cost 12** kal **kam** padega. Isliye hash me **cost saath me** likha hota; login par **purana kam-cost** wala hash mile to wahin **naye cost se dobara hash** karke save kar do. Isse system **dheere-dheere mazboot** hota rehta.`]],
  compare:{title:'Password ke liye hash tareeke', head:['Pehlu','sha256/md5','bcrypt','argon2id'], rows:[
    ['Speed','Bahut tez (kharab)','Dhima, tunable','Dhima + memory-hard'],
    ['Salt','Haath se','Khud','Khud'],
    ['Password ke liye?','Nahi','Haan','Haan (naya pasand)'],
    ['Seema','Kai','72 byte input','Install (native)']]},
  before:[['crypto-module','Hash aur random ka mool.'],['authentication-vs-authorization','Pehchaan ka pehla kadam.']],
  after:[['jwt-structure','Login ke baad token.'],['argon2-password-hashing','Naya, memory-hard vikalp.']] },

'jwt-structure': {
  deep:[
    ['Signature kya sabit karta', `Signature batata ki **header+payload kisi ne badla nahi** aur **jisne banaya uske paas secret tha.** Wo **ye nahi** batata ki payload **sahi** hai ya user **abhi bhi allowed** hai (role badal gaya ho). Isliye JWT ki **seema** samajhna zaroori: **ek samay ka saboot**, **abhi ki sachchai nahi.**`],
    ['Chhota token, chhoti pareshani', `Token **har request** me jaata, **headers** me. Bahut bada payload **bandwidth** khata, aur header limit (aam taur par kuch KB) paar ho sakti. Isliye **sirf id aur role** jaisa chhota data. Baaki **server par database se** lo.`]],
  compare:{title:'JWT ke teen hisse', head:['Hissa','Kya hai','Kaun padh sakta','Badla to?'], rows:[
    ['Header','Algorithm, type','Koi bhi','Signature fail'],
    ['Payload','Claims (sub, exp, role)','Koi bhi','Signature fail'],
    ['Signature','Secret se bana saboot','Padhne ko kuch nahi','Verify fail']]},
  before:[['json','JWT ke andar JSON hi hota.'],['buffer-binary-data','base64url Buffer se badla jaata.']],
  after:[['jwt-sign-verify-decode','Token banana aur jaanchna.'],['httponly-cookie-vs-localstorage-jwt','Token kahan rakhein.']] },

'jwt-sign-verify-decode': {
  deep:[
    ['alg confusion ka khatra', `Kuch purani libraries **header ke algorithm** par bharosa karti. Hacker **alg: none** ya **RS256 ki jagah HS256** bhej kar **public key ko secret** bana sakta tha. Isliye **verify me algorithms tay** karo. Naye versions bahut kuch khud rokte, par **saaf likhna** hamesha achha.`],
    ['Secret rotation', `Agar **secret leak ho** gaya to **sab token jaali** ban sakte. Isliye secret **badalne ka tareeka** soch kar rakho: **kid (key id)** header se **kai keys** ek saath maano, naye tokens **nayi key** se, purane **expire hone tak** purani se verify. Chhote apps me abhi zaroorat nahi, par vichaar jaano.`]],
  compare:{title:'sign / verify / decode', head:['Pehlu','sign','verify','decode'], rows:[
    ['Kaam','Token banata','Jaanch kar payload deta','Bina jaanche padhta'],
    ['Secret chahiye','Haan','Haan','Nahi'],
    ['Galat token par','—','Error throw','Kuch nahi, padh leta'],
    ['Server faisla?','Nahi','Haan','Kabhi nahi']]},
  before:[['jwt-structure','JWT ke hisse.'],['dotenv-env-files','Secret env me.']],
  after:[['refresh-token-rotation','Chhota access, lamba refresh.'],['auth-middleware-bearer-token','verify ko middleware me lagana.']] },

'refresh-token-rotation': {
  deep:[
    ['Access token ke saath state kyun nahi', `Access token **stateless** (database nahi dekhte) isliye **tez.** Par **revoke** nahi hota. Refresh token **stateful** (database me record) isliye **revoke, rotate, reuse detect** sab ho sakta. Do token ka **asli faayda**: **tez aur surakshit ka santulan.**`],
    ['Race condition ka dhyan', `Agar **do tabs ek saath** refresh bhej de, to **pehla chal** jaayega aur **dusra "reuse"** dikhega aur **family revoke** ho jaayegi (user ko dobara login). Isse bachne ke liye client me **ek hi refresh call** (lock) rakho, ya server par **chhoti grace window** (**sochke**, thoda kamzor).`]],
  compare:{title:'Access vs Refresh token', head:['Pehlu','Access token','Refresh token'], rows:[
    ['Umr','~15 minute','Kuch din'],
    ['Kahan jaata','Har API request','Sirf /auth/refresh'],
    ['Rakhna','Memory','httpOnly cookie'],
    ['Server par','Nahi (stateless)','Database me hash']]},
  before:[['jwt-sign-verify-decode','Token banana.'],['crypto-module','randomBytes aur sha256.']],
  after:[['auth-middleware-bearer-token','Access token ki jaanch.'],['interview-jwt-authentication-access-refresh-flow','Poora flow interview me.']] },

'auth-middleware-bearer-token': {
  deep:[
    ['401 par client kya kare', `Client ko **alag signal** milna chahiye: **TOKEN_EXPIRED** par **refresh** try karo, **TOKEN_INVALID** par **seedha login.** Agar sab ko ek jaisa 401 diya to client **bina wajah** refresh me ghoomta rahega ya galat jagah bhejega.`],
    ['Middleware ko chhota rakho', `Auth middleware **sirf token verify** kare aur **req.user** banaye. **Database se user laana** ya **permissions nikalna** zaroorat par **alag step** me. Isse **har request par bhari kaam** nahi hota aur middleware **test karna** aasaan rehta.`]],
  compare:{title:'requireAuth vs optionalAuth', head:['Pehlu','requireAuth','optionalAuth'], rows:[
    ['Token nahi','401','Aage jaata, req.user nahi'],
    ['Token galat','401','401 ya ignore (tay karo)'],
    ['Kab','Private routes','Public + login wale ko alag dikhana']]},
  before:[['express-custom-middleware','Guard ka dhaancha.'],['jwt-sign-verify-decode','verify ka sahi use.']],
  after:[['rbac-role-based-access-control','Auth ke baad role check.'],['httponly-cookie-vs-localstorage-jwt','Token header me ya cookie me.']] },

'httponly-cookie-vs-localstorage-jwt': {
  deep:[
    ['Koi bhi jawab 100% sahi nahi', `Security me **trade-off** hota hai: **localStorage** me **XSS** se chori, **cookie** me **CSRF.** Dono ke bachav hain (**CSP, escape** aur **SameSite, token**). Isliye sawal "kaun safe" nahi, **"kaun sa khatra main kam kar sakta hoon aur kaise"** hona chahiye.`],
    ['Memory me access token ka matlab', `Access token **JavaScript variable** me rakhne par **page reload** par chala jaata. Isliye page khulte hi **/auth/refresh** (cookie se) bulate. **Thoda extra kaam**, par **token disk par kabhi nahi**, aur XSS se **seedha chori** mushkil (par XSS ab bhi request bhej sakta).`]],
  compare:{title:'localStorage vs httpOnly cookie', head:['Pehlu','localStorage','httpOnly cookie'], rows:[
    ['JavaScript padh sakta','Haan','Nahi'],
    ['XSS se chori','Aasaan','Mushkil'],
    ['CSRF','Nahi','Haan (SameSite chahiye)'],
    ['Kaun bhejta','Tumhara code (header)','Browser khud']]},
  before:[['cookies','Cookies ka mool browser side.'],['localstorage','localStorage ka mool.']],
  after:[['csrf-samesite-cookies','Cookie ke saath CSRF ka bachav.'],['xss-csp-output-sanitize','XSS roknaa.']] },

'rbac-role-based-access-control': {
  deep:[
    ['Role se permission tak', `Pehle **chhota** (admin/user) role kaafi. Jab app badhe to **role me bahut jaankari** ban jaati ("editor jo sirf apne section ka"). Tab **permissions** alag karo: role = **permissions ka set.** Code me **permission check** ([[can('post:delete')]]), role **database/config** me badalta. Isse **code baar-baar nahi badalna** padta.`],
    ['Authorization ko ek jagah rakho', `Agar har route me **alag if** likha ho to **bhool** aur **dohrava.** Behtar: **ek policy function** ([[canDelete(user, post)]]) jise sab route use karen. Naya rule aaye to **ek hi jagah** badle, aur **test** bhi ek jagah.`]],
  compare:{title:'RBAC vs permission-based vs ownership', head:['Tareeka','Sawal','Udaharan'], rows:[
    ['RBAC','Tumhara role kya?','admin sab delete kar sakta'],
    ['Permission','Tumhe ye permission hai?','post:delete'],
    ['Ownership','Ye cheez tumhari hai?','Sirf apna post']]},
  before:[['auth-middleware-bearer-token','req.user pehle banta.'],['express-router-level-middleware','Role guard router par.']],
  after:[['input-validation-zod-joi-express-validator','Ijazat ke baad input jaanch.'],['oauth2-oidc-pkce','Bahari pehchaan aur scopes.']] },

'input-validation-zod-joi-express-validator': {
  deep:[
    ['Parse, validate nahi', `Achha vichaar: **"parse, don't validate."** Schema se **galat input reject** hi nahi, **sahi data ko sahi type me badal kar** ([[r.data]]) aage do. Phir aage ka code **bharosa** kar sakta ki data theek hai. Isse **baar-baar jaanch** nahi dohrani padti.`],
    ['Mass assignment ka kissa', `Agar tum [[User.create(req.body)]] karo aur user ne [[{ "isAdmin": true }]] bhej diya to **wo admin ban gaya.** Isliye **sirf allowed fields** ([[pick]] ya schema se). Aisa bug **Rails/Node dono** me bade companies me hua hai.`]],
  compare:{title:'Zod vs Joi vs express-validator', head:['Pehlu','Zod','Joi','express-validator'], rows:[
    ['Style','Schema, TypeScript-first','Schema','Middleware chain'],
    ['Types (TS)','Khud ke types','Alag','Nahi'],
    ['Anjaan fields','Default hata deta','Option se','Haath se'],
    ['Kab','Naye/TS projects','Purane projects','Express ke andar seedha']]},
  before:[['express-builtin-middleware','Body pehle parse hoti.'],['zod-validation','Frontend par Zod ka mool.']],
  after:[['sanitization-dompurify-escape','Validation ke baad safai.'],['sql-injection-parameterized-queries','Database tak surakshit pahunchna.']] },

'sanitization-dompurify-escape': {
  deep:[
    ['Context ka khel', `Ek hi text **teen jagah** alag-alag khatarnaak ho sakta: **HTML ke andar**, **HTML attribute** ke andar, **JavaScript string** ke andar. Har jagah ka **alag escape.** Isliye **context-aware** library/template engine ka tareeka use karo, "ek hi function sab jagah" mat chalao.`],
    ['Allow-list HTML', `HTML sanitize karte waqt **allow-list**: sirf [[b]], [[i]], [[a href]] jaise **tay tags aur attributes.** Baaki **hata do.** Block-list ("script mat do") kamzor kyunki hacker [[img onerror]], [[svg onload]] jaise **naye raaste** dhoondh leta.`]],
  compare:{title:'Validation vs Sanitization vs Escaping', head:['Pehlu','Validation','Sanitization','Escaping'], rows:[
    ['Kaam','Sahi/galat tay','Khatarnaak hissa hatana','Safe roop me badalna'],
    ['Natija','Accept ya reject','Saaf data','Dikhne wala text'],
    ['Kab','Input par','Jab HTML allow karna ho','Output par'],
    ['Udaharan','z.email()','DOMPurify','validator.escape']]},
  before:[['input-validation-zod-joi-express-validator','Pehle validate.'],['express-response-methods','Response me data bhejna.']],
  after:[['sql-injection-parameterized-queries','Database ke liye escape nahi, parameter.'],['xss-csp-output-sanitize','XSS ka poora bachav.']] },

'sql-injection-parameterized-queries': {
  deep:[
    ['Dhaancha aur data alag', `SQL injection ki jad: **code aur data ek hi string** me mil jaate. **Parameterized query** me **query ka dhaancha pehle** database ko jaata (usne parse kar liya), **data baad me** sirf value ban kar aata. Isliye data **kabhi code nahi ban sakta.** Ye **escape se behtar** kyunki galti ka mauka nahi.`],
    ['Kam adhikaar wala DB user', `App ke **database user** ko **sirf zaroori adhikaar** do: **sirf apni tables par SELECT/INSERT/UPDATE**, **DROP ya poora admin nahi.** Phir injection ho bhi jaye to **nuksan seemit.** Ye **doosri deewar** hai (Unit 3 me aur detail).`]],
  compare:{title:'Query banane ke tareeke', head:['Tareeka','Surakshit?','Note'], rows:[
    ['String jodna','Nahi','Injection ka seedha raasta'],
    ['Escape karna','Zyada kamzor','Galti ka mauka bahut'],
    ['Parameterized/prepared','Haan','Pehla bachav'],
    ['ORM (normal use)','Aam taur par haan','Raw query me wahi khatra']]},
  before:[['sanitization-dompurify-escape','Escape ka mool, par SQL ke liye alag.'],['input-validation-zod-joi-express-validator','Type jaanch pehle.']],
  after:[['relational-model-tables-rows-columns-primary-foreign-keys','Asli SQL aur database ke saath practice.'],['xss-csp-output-sanitize','Doosra bada web khatra.']] },

'xss-csp-output-sanitize': {
  deep:[
    ['Same-origin policy kyun nahi bachati', `Browser ki **same-origin policy** doosri site ke script ko tumhara data padhne se rokti. Par **XSS me script tumhari hi site** par chalti (**same origin**), isliye wo **sab kuch padh** sakti. Isi liye XSS **itna khatarnaak** hai aur **alag bachav** (escape, CSP) chahiye.`],
    ['CSP report-only se shuru karo', `Seedha sakht CSP lagane se site **toot** sakti (images, fonts, analytics). Pehle **[[Content-Security-Policy-Report-Only]]** se **sirf report** lo, dekho **kya tootega**, theek karo, phir **asli CSP.** Naye project me shuru se lagana aasaan; purane me **dhire-dhire.**`]],
  compare:{title:'XSS ke prakar', head:['Prakar','Script kahan','Kab chalti'], rows:[
    ['Stored','Database me','Har dekhne wale par'],
    ['Reflected','URL me, server laut deta','Jo link khole'],
    ['DOM-based','Frontend JS ne daali','Page ke JS ke karan']]},
  before:[['sanitization-dompurify-escape','Escape aur sanitize.'],['custom-error-classes','Error me user input na dikhana.']],
  after:[['csrf-samesite-cookies','Cookie ke saath doosra hamla.'],['helmet-security-headers','CSP aur baaki headers ek line me.']] },
};

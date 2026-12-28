// Stage 2.2 · Chapter c2-2-2 (Authentication & Security) · topics 8-11
module.exports = [
{ i:8, slug:'input-validation-zod-joi-express-validator', icon:'check', title:'Input validation — express-validator, joi, zod — never trust user input',
  hook:`Bank me **form jama** karte waqt **clerk** pehle dekhta: **naam bhara hai? phone me 10 digit hain? tarikh sahi hai?** Galat ho to **wahin wapas.** Wo **form ko system me ghusne se pehle** jaanchta. Tum bhi API ke darwaze par yehi karo: **user ka bheja har data** pehle **jaancho**, phir andar jaane do. Ye **validation** hai. Sabse pehla suraksha ka kadam.`,
  points:[
    `**Kyun zaroori:** [[req.body]], [[params]], [[query]], [[headers]] sab **user ke haath** me hain. Koi bhi **galat type, bahut bada, ya khatarnaak** cheez bhej sakta. Bina jaanch ke wo **database me, crash me, ya** (SQL/XSS) **attack me** badal sakta. **Pehle jaancho, phir use karo.**`,
    `**Frontend validation sirf aaram hai:** browser me [[required]] ya JS jaanch **user ko jaldi bataane** ke liye. Par **koi bhi seedha API** chala kar use **chhod** sakta. **Asli jaanch hamesha server par.**`,
    `**Kya jaancha jaaye:** **type** (string/number), **format** (email, URL), **seema** (length, min/max), **zaroori/optional**, **allowed values** (enum), aur **extra fields**. **Allow-list** soch: jo **allowed** hai wahi lo, baaki **hata do** (block-list nahi).`,
    `**Zod (aaj ka lokpriya):** schema likhte: [[const S = z.object({ email: z.email(), age: z.coerce.number().int().min(0), name: z.string().trim().min(1) })]]. [[S.safeParse(req.body)]] -> [[{ success, data | error }]]. Default me **anjaan fields hata deta**, jo **mass assignment** (user ne [[role: 'admin']] bhej diya) rokne me kaam aata. Zod 4 me kuch naam badle (**verify karo** apna version).`,
    `**Joi aur express-validator:** **Joi** bhi schema-style: [[Joi.object({ ... }).validate(body)]]. **express-validator** **middleware chain**: [[body('email').isEmail()]] aur [[validationResult(req)]]. Teeno kaam karte; **ek chuno aur poori API me wahi** rakho. Zod ka fayda: **TypeScript types** bhi mil jaate.`,
    `**Type badalna (coercion):** query/params **string** aate. [[z.coerce.number()]] ya haath se [[Number()]]. Par dhyan: [[Number('')]] **0** hota, [[Number('abc')]] **NaN.** Isliye **badalne ke baad bhi jaanch** (integer? range?) zaroori.`,
    `**Ek validate middleware:** [[const validate = (schema) => (req, res, next) => { const r = schema.safeParse(req.body); if (!r.success) return res.status(422).json({ error: 'Galat input', details }); req.body = r.data; next(); }]]. Route par [[validate(createUserSchema)]]. **Saaf data** ([[r.data]]) aage jaata, original nahi.`,
    `**Error response:** **kaun si field me kya galti**: [[details: [{ field: 'age', message: '...' }]]]. Frontend field ke paas dikha sake. **400 ya 422** (team ek chune). **Andar ka internal error** mat dikhao.`,
    `**Galtiyan:** (1) **Sirf frontend jaanch.** (2) **Poora [[req.body]] seedha** database me (mass assignment). (3) **Query/params ko jaanche bina number** maanna. (4) **Block-list** (kharab shabd rokna) allow-list ki jagah. (5) **Length ki seema na dena** (bade input se server par load).`
  ],
  code:{demo:false, src:`const express = require('express');
const { z } = require('zod');
const app = express();
app.use(express.json());

const createUser = z.object({
  email: z.email(),
  name: z.string().trim().min(1).max(60),
  age: z.coerce.number().int().min(0).max(120),
});                                           // anjaan fields (jaise role) hat jaate

const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const details = result.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message }));
    return res.status(422).json({ error: 'Galat input', details });
  }
  req.body = result.data;                      // saaf, sahi type wala data
  next();
};

app.post('/users', validate(createUser), (req, res) => {
  res.status(201).json(req.body);              // sirf email, name, age
});
app.listen(3000);
// ok:   {"email":"a@b.com","name":" Asha ","age":"21","role":"admin"} -> role hat gaya, age number
// fail: {"email":"bad","name":" ","age":"x"} -> 422 + details`, note:`validate middleware schema se jaanchta, saaf data req.body me rakhta. Extra field (role) khud hat jaata, jo mass assignment rokta hai.`},
  mistakes:[
    `**Sirf frontend me validation.** Koi bhi seedha API chala sakta; server par jaanch zaroor.`,
    `**Poora [[req.body]] seedha database me** daalna. User [[role: 'admin']] jaisa extra field bhej sakta; schema se sirf allowed fields lo.`],
  quiz:[
    {q:`Server par validation kyun zaroori hai jab frontend par bhi hai?`, a:`Frontend validation sirf **aaram** hai. Koi **seedha API** (curl/Postman) chala kar use **chhod** sakta. **Asli suraksha server ki jaanch** se aati.`},
    {q:`Allow-list soch ka matlab kya hai?`, a:`Jo **allowed** hai wahi lo (type, format, fields), baaki hata do ya reject karo. **Block-list** (kharab cheez rokna) kamzor, kyunki attacker naya tareeka dhoondh leta.`}],
  recap:`User ka har data server par jaancho: type, format, seema, zaroori, allowed values aur extra fields. Zod, Joi ya express-validator me se ek chuno. Allow-list soch, saaf data (result.data) aage bhejo, galti par 400/422 aur field-wise details. Frontend validation sirf aaram.`,
  can:[`Zod schema aur validate middleware se request body jaanch sakte ho.`, `Mass assignment aur allow-list ka matlab samjha sakte ho.`]},

{ i:9, slug:'sanitization-dompurify-escape', icon:'filter', title:'Sanitization — DOMPurify, validator.escape() — strip dangerous chars',
  hook:`Dhaabe me **pani** ko **chhaan** kar piya jaata, taaki **kankar-kachra** nikal jaaye. Aur **chai** me **mirch ka jar** ulat jaaye to? Wo **alag khatra.** Sanitization me bhi: kabhi **user ka diya text** me se **khatarnaak hissa nikaalna** (chhaanna), kabhi **use aise badalna ki wo safe dikhe** (escape). Dono **alag cheezein** hain, aur **kab kya** ye jaanna asli hunar hai.`,
  points:[
    `**Validation vs sanitization vs escaping:** **Validation** = "ye sahi hai ya nahi" (reject/accept). **Sanitization** = "**sahi nahi hissa nikaal ke** saaf kar do." **Escaping** = "special characters ko **safe roop** me badlo" taaki wo **code ki tarah na chale.** Teeno alag kaam, aur **milke** kaam karte.`,
    `**Escaping kya karta:** [[<]] ko [[&lt;]], [[>]] ko [[&gt;]], [[&]] ko [[&amp;]], [["]] ko [[&quot;]]. Isse [[<script>]] **dikhta** text ki tarah, **chalta nahi.** [[validator.escape(str)]] yahi karta. **Output me** daalte waqt use karte (HTML me).`,
    `**Context matter karta hai:** **HTML text** ke liye ek escape, **HTML attribute** ke liye alag, **URL** ke liye alag, **JavaScript** string ke liye alag, **SQL** ke liye alag (parameter, escape nahi). **Ek hi "sab ke liye" escape** nahi hota. Isliye framework/library ka **context-aware** tareeka use karo.`,
    `**Kab sanitize karein (HTML allow karna ho):** agar user ko **bold/links** jaisa **kuch HTML** dena hai (blog editor, comment), to **sabko escape** karne se formatting hat jaayegi. Tab [[DOMPurify]] jaisi library **sirf safe tags** rakhti ([[<b>]], [[<a>]]) aur [[<script>]], [[onerror=]] jaise hata deti.`,
    `**DOMPurify kahan chalta:** wo **browser DOM** par bana hai. Server par **jsdom** ya [[isomorphic-dompurify]] chahiye. **Pehle** se **safe, tested** library lo; **khud regex se HTML saaf** karne ki koshish **kabhi nahi** (tootti hai).`,
    `**Input par ya output par:** **nuksan ka sahi bachav output par escape** hai, kyunki data **kai jagah** (HTML, PDF, email) jaata aur har jagah alag escape. **Input par** kharab data **reject/validate** karo, par **escape mat karke store** karo (database me [[&lt;]] bhar jaata). **Store raw, escape on output.**`,
    `**Aur kaun si safai:** **trim** (aage-peeche space), **lowercase email**, **null byte/control chars** hataana, **filename** me [[../]] rokna. Aur **SQL/command/NoSQL** ke liye **escape nahi, parameterized/safe API** (agle topic me).`,
    `**React/template engine bahut kuch khud karte:** React [[{text}]] ko **khud escape** karta. Khatra tab jab tum [[dangerouslySetInnerHTML]] ya [[innerHTML]] use karo. Tab **pehle sanitize.** Template engines (EJS) me [[<%= %>]] escape karta, [[<%- %>]] **nahi**; fark yaad rakho.`,
    `**Galtiyan:** (1) **Khud regex se HTML** saaf karna. (2) **Input par escape karke store** (double-escape ki dikkat). (3) **Ek escape sab context me.** (4) **Escape ko validation** samajh lena. (5) [[innerHTML]]/[[dangerouslySetInnerHTML]] me **bina sanitize** user ka HTML.`
  ],
  code:{demo:false, src:`const validator = require('validator');

const userInput = '<img src=x onerror="alert(1)"> Ravi & co';

// 1) Escape: HTML text me dikhane ke liye (kuch chalta nahi, sirf dikhta)
console.log(validator.escape(userInput));
// &lt;img src=x onerror=&quot;alert(1)&quot;&gt; Ravi &amp; co

// 2) Aur safai (sanitization) ke chhote kaam
console.log(validator.trim('  asha@Mail.COM  '));          // 'asha@Mail.COM'
console.log(validator.normalizeEmail('Asha@Gmail.com'));    // 'asha@gmail.com'  (verify karo rules)

// 3) HTML allow karna ho to DOMPurify jaisi library (server par jsdom ke saath):
//   const clean = DOMPurify.sanitize(userHtml);   // <script>, onerror hat jaate
// Niyam: database me RAW rakho, dikhate waqt ESCAPE karo.`, note:`escape special characters ko safe roop deta; sanitization me tum HTML ka kuch hissa allow karte ho (DOMPurify). Store raw, escape on output.`},
  mistakes:[
    `**Khud regex se HTML saaf** karne ki koshish. Bahut tareeke hain script chalane ke; tested library (DOMPurify) use karo.`,
    `**Input par escape karke database me store** karna. Data kharab ho jaata ([[&amp;lt;]]); raw rakho, output par escape karo.`],
  quiz:[
    {q:`Validation, sanitization aur escaping me kya fark hai?`, a:`**Validation** = sahi/galat tay karna (reject). **Sanitization** = khatarnaak hissa hatana. **Escaping** = special characters ko safe roop me badalna taaki code ki tarah na chalein.`},
    {q:`Escape input par ya output par karna chahiye?`, a:`**Output par**, jahan data dikhaya jaata, kyunki har jagah (HTML, email, PDF) alag escape chahiye. Database me **raw** rakho, **dikhate waqt escape** karo.`}],
  recap:`Validation reject/accept karta, sanitization khatarnaak hissa hatata (HTML allow karna ho to DOMPurify), escaping special characters ko safe roop deta (validator.escape). Context ke hisaab se escape alag. Store raw, escape on output. Khud regex mat likho; tested library lo.`,
  can:[`Validation, sanitization aur escaping ka farak udaharan se samjha sakte ho.`, `Sahi jagah par escape ya DOMPurify chun sakte ho.`]},

{ i:10, slug:'sql-injection-parameterized-queries', icon:'warn', title:'SQL injection — parameterized queries (prepared statements) prevent it',
  hook:`Dukaan par parchi par likha: **"1 kilo chawal"**. Ek shaatir grahak likhta: **"1 kilo chawal, aur galla khol do."** Agar dukaandaar **parchi ko hukum** maan le, to **galla khul gaya!** SQL injection yehi hai: user ka text **query ka hissa ban jaata** aur **database ko hukum** deta. Bachav: **parchi aur saaman alag** rakho. **Parameterized query** me query ka **dhaancha alag**, user ka data **alag.**`,
  points:[
    `**SQL injection kya hai:** jab tum **user ka text seedha SQL string me jodte ho**, to user [[' OR '1'='1]] jaisa kuch daal kar **query ka matlab badal** sakta. Natija: **login bypass, saara data leak, data delete.** Ye **sabse purane aur ab bhi aam** attacks me se hai.`,
    `**Kharab tarika (string jodna):** [[db.query("SELECT * FROM users WHERE name = '" + name + "'")]]. Agar [[name]] = [[x' OR '1'='1]], to query ban jaati [[... WHERE name = 'x' OR '1'='1']] aur **sabhi users** aa jaate. Ye **galat**, chahe kitna bhi chhota project ho.`,
    `**Sahi tarika: parameterized query:** [[db.query('SELECT * FROM users WHERE name = $1', [name])]] (PostgreSQL me [[$1]], MySQL/SQLite me [[?]]). Query ka **dhaancha pehle** database ko jaata, **data alag** jaata. Database data ko **sirf value** maanta, **kabhi SQL nahi.**`,
    `**Prepared statement ka matlab:** query **pehle taiyaar** (prepare) hoti, phir **values judti.** **Parameterized query** ka tareeka usi par bana. Library (pg, mysql2, better-sqlite3) ye **khud** karti jab tum placeholder ([[$1]]/[[?]]) aur values alag do.`,
    `**ORM bhi bachata hai (par poora nahi):** Prisma/Sequelize/Knex jaisi libraries **aam queries parameterize** karti. Par jab tum **raw SQL** ([[$queryRawUnsafe]] jaisa) ya **string jodkar** likho, to **khatra wapas.** ORM ka naam "unsafe" ho to **sochke.**`,
    `**Jo parameterize nahi ho sakta:** **table/column ke naam** aur [[ORDER BY]] ki **direction.** Placeholder sirf **values** ke liye. Aise me **allow-list**: [[const allowed = ['name','created_at']; if (!allowed.includes(sort)) sort = 'created_at']]. User ka naam seedha SQL me **kabhi nahi.**`,
    `**Doosre bachav (alag se, ek ke bharose nahi):** **database user ko kam adhikaar** (sirf zaroori tables par SELECT/INSERT, DROP nahi), **validation**, **error me SQL na dikhana**, aur **WAF/monitoring.** Parameterized query **pehla aur sabse zaroori** bachav hai.`,
    `**NoSQL injection bhi hota hai:** MongoDB me [[{ email: req.body.email }]] agar body se [[{ "$ne": null }]] object aaya to **filter badal** jaata. Isliye wahan bhi **type jaanch** (string hi ho) aur sanitize. Mool soch same: **user ka data kabhi query ka dhaancha** nahi.`,
    `**Galtiyan:** (1) **String jodkar query.** (2) **Template literal me [[\${name}]]** bhi wahi galti. (3) **Escape kar ke** bachne ki koshish (galti ka mauka). (4) **ORM me raw query** bina placeholder. (5) **Admin jaise DB user** se app chalana.`
  ],
  code:{demo:false, src:`// node:sqlite (Node 22+, experimental) se local demo; pg/mysql2 me bhi wahi soch
const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync(':memory:');
db.exec("CREATE TABLE users (id INTEGER, name TEXT, secret TEXT)");
db.exec("INSERT INTO users VALUES (1,'asha','s1'), (2,'ravi','s2')");

const input = "x' OR '1'='1";                       // attacker ka input

// GALAT: string jodna -> saare users aa gaye
const bad = db.prepare("SELECT name FROM users WHERE name = '" + input + "'").all();
console.log('galat:', bad.map((r) => r.name));     // [ 'asha', 'ravi' ]

// SAHI: parameterized -> input sirf value hai, SQL nahi
const good = db.prepare('SELECT name FROM users WHERE name = ?').all(input);
console.log('sahi:', good.map((r) => r.name));     // []

// ORDER BY column: placeholder nahi chalta, allow-list use karo
const allowed = ['name', 'id'];
const sort = allowed.includes(process.argv[2]) ? process.argv[2] : 'id';
console.log(db.prepare('SELECT name FROM users ORDER BY ' + sort).all().length);   // 2`, note:`String jodne se query badal gayi aur saare users mile. Placeholder (?) se wahi input sirf ek value raha. Column naam ke liye allow-list.`},
  mistakes:[
    `**User ka text string me jodkar query** banana (ya template literal [[\${...}]]). Placeholder ([[$1]]/[[?]]) aur values alag do.`,
    `**Sirf escape par bharosa.** Galti ka mauka bahut; parameterized query hi pakka tareeka hai.`],
  quiz:[
    {q:`Parameterized query SQL injection kaise rokti hai?`, a:`Query ka **dhaancha** aur **data alag** database ko jaate. Database data ko **sirf value** maanta, **SQL code nahi**, isliye [[' OR '1'='1]] jaisa input bhi bas ek text value rehta.`},
    {q:`Column ya table ka naam parameterize kyun nahi hota, aur kya karein?`, a:`Placeholder sirf **values** ke liye hote. Column/ORDER BY ke liye **allow-list**: sirf pehle se tay naam hi chalne do, user ka naam seedha SQL me nahi.`}],
  recap:`SQL injection tab hota jab user ka text SQL string me jud jaata. Bachav: parameterized query (prepared statement) — placeholder ($1/?) aur values alag. Column/ORDER BY ke liye allow-list. ORM me raw query ka dhyan, database user ko kam adhikaar. NoSQL me bhi type jaanch.`,
  can:[`SQL injection ka udaharan aur uska parameterized fix likh sakte ho.`, `Column/sort ke liye allow-list se surakshit query bana sakte ho.`]},

{ i:11, slug:'xss-csp-output-sanitize', icon:'shield', title:'XSS — Content-Security-Policy, sanitize output, textContent not innerHTML',
  hook:`Maan lo tumhare mohalle ke **notice-board** par koi **parchi chipka gaya** jisme likha hai: **"jo ye padhe, apna ghar ka taala khol de."** Agar sab log **bina soche** karne lage? **XSS** me yehi hota: hacker **tumhari site par apna JavaScript** daal deta, aur **dusre users ke browser me wo chal jaata** (tumhari site ke naam par). Bachav: **board par kuch bhi** chipakne se pehle **jaancho** aur **safai se** dikhao.`,
  points:[
    `**XSS kya hai:** **Cross-Site Scripting.** Hacker **kharab JavaScript** tumhari website ke page me **pahuncha** deta (comment, naam, URL se). Jab **doosre user** page kholte, wo script **unke browser me tumhari site ke adhikaar** se chalti: cookies/tokens padh, **user ke naam se kaam**, nakli form dikhana.`,
    `**Teen prakar:** (1) **Stored XSS:** kharab script **database me** save (comment), **har dekhne wale** par chalti. (2) **Reflected XSS:** script **URL me**, server **seedha page me** laut deta. (3) **DOM-based XSS:** **frontend JavaScript khud** URL/input ko [[innerHTML]] me daal deta. Teeno ka **mool ek**: user ka text **code ki tarah** chala.`,
    `**Asli bachav: output escape karo:** user ka text page me daalte waqt **escape** (pichhle topic ka sanitization). **React, Vue, Angular** [[{text}]] ko **khud escape** karte; template engine me bhi **escape wala** tareeka chuno ([[<%= %>]] EJS me).`,
    `**textContent vs innerHTML:** [[el.textContent = userText]] text ko **sirf text** ki tarah rakhta (safe). [[el.innerHTML = userText]] use **HTML maan** kar chalata (**khatarnaak**). Jahan sirf text dikhana ho wahan [[textContent]]. HTML dikhana ho to **pehle DOMPurify** se sanitize.`,
    `**Khatarnaak jagahein:** [[innerHTML]], [[outerHTML]], [[document.write]], [[eval]], [[dangerouslySetInnerHTML]], [[href="javascript:..."]], aur **inline event handlers** ([[onclick=...]]). Inka **user data ke saath** use **sochke**, aksar **mat karo.**`,
    `**Content-Security-Policy (CSP):** ek **response header** jo browser ko batata ki **kahan se** script/image/style **load ho sakti**. [[Content-Security-Policy: default-src 'self'; script-src 'self']] matlab **sirf apni site ki scripts.** Isse **inline script** aur **anjaan domain ki script** nahi chalti, **bhale XSS ghus jaye.** Ye **doosri deewar** hai.`,
    `**CSP ko sahi lagao:** [[helmet]] ke saath [[contentSecurityPolicy]] set karo (agle-agle topic). [[unsafe-inline]] aur [[unsafe-eval]] **mat** do (CSP ka fayda ghat jaata). Naye pages par pehle [[Content-Security-Policy-Report-Only]] se **dekho kya tootega**, phir lagao.`,
    `**Cookies ka bachav:** auth cookie [[HttpOnly]] ho to XSS se **seedha chori** nahi (par XSS ab bhi **user ke naam se request** bhej sakta). Isliye **XSS roknaa sabse zaroori**, aur sab bachav milke: **escape + sanitize + CSP + HttpOnly.**`,
    `**Galtiyan:** (1) **[[innerHTML]] me user ka text.** (2) **Sirf ek bachav** (sirf CSP ya sirf escape). (3) **CSP me [[unsafe-inline]].** (4) **User ka URL seedha [[href]]/[[src]] me** ([[javascript:]] scheme). (5) **Server response me query seedha reflect.**`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();

const escapeHtml = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// CSP: sirf apni site ki scripts (inline script bhi band)
app.use((req, res, next) => {
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; object-src 'none'");
  next();
});

app.get('/search', (req, res) => {
  const q = req.query.q || '';
  // GALAT hota: res.send('<h1>Result: ' + q + '</h1>')  <- reflected XSS
  res.send('<h1>Result: ' + escapeHtml(q) + '</h1>');            // SAHI: escape
});
app.listen(3000);
// /search?q=<script>alert(1)</script>  ->  <h1>Result: &lt;script&gt;alert(1)&lt;/script&gt;</h1>

// Frontend me: el.textContent = userText;   (innerHTML nahi)`, note:`User ka text escape hoke dikhta, script chalti nahi. CSP header doosri deewar hai. Frontend me textContent use karo.`},
  mistakes:[
    `**[[innerHTML]] me user ka text** daalna. Wo HTML maan kar chalta; sirf text ho to [[textContent]], HTML ho to pehle DOMPurify.`,
    `**Sirf ek bachav par bharosa.** Escape, sanitize, CSP aur HttpOnly cookie milke kaam karte; ek chook gayi to doosra bachaye.`],
  quiz:[
    {q:`XSS ke teen prakar kaun se hain?`, a:`**Stored** (script database me, har dekhne wale par), **Reflected** (URL ka input server seedha page me lauta de), **DOM-based** (frontend JS khud input ko innerHTML me daale).`},
    {q:`textContent aur innerHTML me kaun safe aur kyun?`, a:`**textContent** safe: user text ko sirf **text** rakhta. **innerHTML** use **HTML maan** kar chalata, to script/handler chal sakte.`}],
  recap:`XSS me hacker ki script tumhari site par dusron ke browser me chalti. Teen prakar: stored, reflected, DOM-based. Bachav: output escape, textContent (innerHTML nahi), HTML ho to DOMPurify, Content-Security-Policy (unsafe-inline nahi), HttpOnly cookies. Ek nahi, sab milke.`,
  can:[`XSS ke prakar aur kharab/ sahi code ka farak bata sakte ho.`, `Escape aur CSP header se ek route ko XSS se surakshit kar sakte ho.`]},
];

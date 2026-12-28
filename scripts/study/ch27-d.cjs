// Stage 2.2 · Chapter c2-2-1 (Express.js Fundamentals) · topics 12-14
module.exports = [
{ i:12, slug:'express-router-level-middleware', icon:'filter', title:'Router-level middleware — apply only to specific route groups',
  hook:`School me **principal ka office** sirf **staff** ke liye hai, par **library** sab ke liye. Har jagah alag **chowkidaar** nahi lagta; **office ke gate par ek** lagta. Express me **router-level middleware** wahi hai: [[router.use(guard)]] sirf **us router ke routes** par chalta. **Admin routes** par guard, **public routes** par nahi. Isse **har route me dohrana** nahi padta.`,
  points:[
    `**Router-level middleware kya hai:** middleware jo **sirf ek router** par lagta. [[router.use(fn)]] se. Pichhle topic me **router** aur **middleware** alag dekhe the; yahan **dono ka mel** hai: **route group** par **ek hi baar** rule lagana.`,
    `**Kyun chahiye:** socho 10 admin routes hain. Har ek me [[auth, isAdmin]] likhna **dohrava** aur **bhool ka khatra.** Ek bhi bhool gaya to **admin route khula.** [[adminRouter.use(auth, isAdmin)]] **ek baar** likh do, **sab bandh.**`,
    `**Kahan lagaya:** [[router.use(fn)]] ke **baad likhe** routes par hi asar. **Pehle likhe** routes par nahi. Isliye **sabse upar** lagao. Order wahi niyam: **upar se neeche.**`,
    `**App level vs router level:** [[app.use]] **poori app** par. [[router.use]] **sirf us router** par. [[app.use('/admin', guard, adminRouter)]] bhi chalta: guard sirf [[/admin]] par. Dono ka natija milta-julta; jaise ghar **saaf** lage waisa chuno.`,
    `**Route ke andar bhi:** [[router.get('/stats', auth, handler)]] se **sirf ek route** par. Agar **sirf 1-2 routes** ko chahiye to ye kaafi; **group** ko chahiye to [[router.use]].`,
    `**Public aur private do router:** [[publicRouter]] (login, signup, list) aur [[privateRouter]] ([[use(auth)]] ke saath). Dono ko [[app.use('/api', ...)]] se mount karo. Naya route banate waqt **sirf sahi router** chunna hota; **suraksha ka faisla fail-safe** ban jata.`,
    `**Path ke hisaab se chalna:** [[router.use('/:id', loadPost)]] jaisa middleware **har [[:id]] wale route se pehle** post load karke [[req.post]] me rakh deta. Phir handlers me **dobara dhoondhna** nahi padta. Ye **bahut kaam ka pattern**; bas **nahi mila to 404** dena na bhoolo.`,
    `**Order me dhyan:** pehle **logger/id**, phir **parser**, phir **router.use(auth)**, phir **routes**, ant me **404** aur **error handler.** Router ke andar **auth ke baad** ke routes hi **bandh** hote.`,
    `**Galtiyan:** (1) **[[router.use(auth)]] ko routes ke baad** likhna (asar nahi). (2) **Guard me [[next()]]** bhool jana. (3) **Public route ko private router** me daal dena (login bhi band!). (4) **Param-loader me 404** na dena.`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();
app.use(express.json());

function auth(req, res, next) {                         // pehchaan
  if (req.headers['x-token'] !== 'abc') return res.status(401).json({ error: 'login karo' });
  req.user = { name: 'Asha', role: req.headers['x-role'] || 'user' };
  next();
}
function isAdmin(req, res, next) {                      // ijazat
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'sirf admin' });
  next();
}

const publicRouter = express.Router();
publicRouter.get('/health', (req, res) => res.json({ ok: true }));   // sab ke liye

const adminRouter = express.Router();
adminRouter.use(auth, isAdmin);                          // is router ke SAB routes par
adminRouter.get('/stats', (req, res) => res.json({ users: 42 }));
adminRouter.delete('/users/:id', (req, res) => res.status(204).end());

app.use('/api', publicRouter);
app.use('/api/admin', adminRouter);
app.listen(3000);`, note:`Guard sirf adminRouter par laga, to /api/health khula rahta. Naya admin route aaya to khud bandh, bhool ka khatra nahi.`},
  mistakes:[
    `**[[router.use(auth)]] routes ke baad** likhna. Wo sirf apne baad likhe routes par lagta, pehle wale khule reh jate.`,
    `**Public route ko private router** me daal dena. Tab login/signup bhi band ho jata (auth maangta).`],
  quiz:[
    {q:`Router-level middleware ka faayda kya hai?`, a:`**Ek hi baar** rule likhne se **us router ke saare routes** par lagta (jaise admin routes par auth+isAdmin). Har route me dohrana nahi padta aur **bhool se khula route** nahi banta.`},
    {q:`[[router.use(fn)]] kab asar karta hai?`, a:`Sirf **uske baad likhe** us router ke routes par. Isliye use router ke **sabse upar** likhte.`}],
  recap:`router.use(fn) sirf us router ke routes par middleware lagata. Admin jaise groups par auth aur role ek baar lagao. Public aur private router alag rakho. Order: parser, auth, routes, 404, error handler. Param loader me nahi mila to 404.`,
  can:[`Public aur private router alag karke group par auth lagaa sakte ho.`, `Router-level middleware ke order ki galti pehchan sakte ho.`]},

{ i:13, slug:'api-response-envelope', icon:'box', title:'Response format — consistent API response envelope pattern',
  hook:`**Courier** ke dabbe sab **ek jaise** hote: upar **label**, andar **saaman**. Kabhi **kharab saaman** aaye to **alag label** (return slip) lagta, par **dabbe ka dhaancha wahi.** API me **response envelope** wahi dabba hai. Har jawab **ek jaisa dhaancha**: [[success]], [[data]], [[error]]. Frontend wale ko **har endpoint ke liye alag code** nahi likhna padta.`,
  points:[
    `**Envelope kya hai:** jawab ko ek **bahari dhaanche** me lapetna. Jaise [[{ success: true, data: {...} }]]. Asli data **[[data]]** ke andar, aur **extra jaankari** (page, total) [[meta]] me. Ye **tay niyam** ki sab endpoints isi shape me bolein.`,
    `**Kyun:** (1) **Frontend ek hi tareeke** se padhta ([[res.data]]). (2) **Error aur safalta ka shape** alag, par **pakka**. (3) **Aage extra field jodna** ([[meta]]) **purane client ko nahi todta.** Bina niyam ke ek route array deta, dusra object, teesra string!`,
    `**Safalta ka shape:** [[{ success: true, data: ... , meta?: ... }]]. List ho to [[data]] **array**, aur [[meta]] me [[page]], [[limit]], [[total]]. **Ek item** ho to [[data]] **object.** Status code abhi bhi sahi do (200/201).`,
    `**Error ka shape:** [[{ success: false, error: { code: 'USER_NOT_FOUND', message: 'User nahi mila' } }]]. [[code]] **machine ke liye** (frontend isse faisla kare), [[message]] **insaan ke liye.** Validation errors me [[details]] array: kaun si field me kya galti.`,
    `**Status code ya envelope?** Dono. **Status code** HTTP ke liye (cache, monitoring, client libraries). **Envelope** body ke liye. Sirf [[success: false]] aur **200** bhejna **galat** hai. Kuch teams [[success]] field chhod bhi deti (status se kaam chalta); **jo bhi chuno, poori API me ek rakho.**`,
    `**Helper functions:** [[function ok(res, data, status = 200, meta) { res.status(status).json({ success: true, data, meta }) }]]. Aur error handler **error ka envelope** khud banata. Isse **har route me wahi shape** apne aap, **galti ka mauka kam.**`,
    `**Kya envelope mein nahi:** **sirf haan/na** ya **bahut bhari debug info.** Aur **secret** (password hash, token) kabhi nahi. Response me **sirf zaroori fields** do: **model ka poora object** seedha mat bhejo.`,
    `**Naam aur case:** field naam **ek jaise** ([[createdAt]] ya [[created_at]], ek hi). **Tarikh ISO format** ([[2026-10-21T08:30:00Z]]). **Paise/ginti number**, string nahi. Chhote niyam, par client ke liye **bada aaram.**`,
    `**Galtiyan:** (1) **Kuch routes envelope me, kuch nahi.** (2) **Error par bhi 200.** (3) **Poora database object** bhej dena (password hash tak). (4) **Message me andar ki baat** (stack/SQL).`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();
app.use(express.json());

// Helpers: shape ek jagah tay
const ok = (res, data, status = 200, meta) =>
  res.status(status).json({ success: true, data, ...(meta && { meta }) });
const fail = (res, status, code, message, details) =>
  res.status(status).json({ success: false, error: { code, message, ...(details && { details }) } });

const posts = [{ id: 1, title: 'Pehla' }, { id: 2, title: 'Doosra' }];

app.get('/posts', (req, res) => {
  const page = Number(req.query.page) || 1;
  ok(res, posts, 200, { page, total: posts.length });          // list + meta
});
app.get('/posts/:id', (req, res) => {
  const p = posts.find((x) => x.id === Number(req.params.id));
  if (!p) return fail(res, 404, 'POST_NOT_FOUND', 'Post nahi mila');
  ok(res, p);
});
app.listen(3000);
// GET /posts   -> {"success":true,"data":[...],"meta":{"page":1,"total":2}}
// GET /posts/9 -> 404 {"success":false,"error":{"code":"POST_NOT_FOUND","message":"Post nahi mila"}}`, note:`Do helper (ok, fail) se har jawab ka dhaancha ek jaisa. Status code sahi, body me bhi success aur data/error.`},
  mistakes:[
    `**Kuch routes envelope me, kuch bina.** Frontend ko har endpoint ke liye alag code likhna padta; ek niyam sab jagah rakho.`,
    `**Poora database object** bhej dena ([[passwordHash]] tak). Sirf zaroori fields chuno.`],
  quiz:[
    {q:`Response envelope ka faayda kya hai?`, a:`Har jawab **ek jaisa dhaancha** ([[success]], [[data]]/[[error]], [[meta]]). Frontend ek hi tareeke se padhta, aur naye field jodne se purane clients nahi tootte.`},
    {q:`Status code aur envelope dono kyun chahiye?`, a:`**Status code** HTTP tools (cache, monitoring, client libraries) ke liye. **Envelope** body ke dhaanche ke liye. Sirf [[success:false]] ke saath 200 bhejna galat hai.`}],
  recap:`Envelope = jawab ka tay dhaancha: success, data ya error (code + message), aur meta (page, total). Status code bhi sahi do. Helper functions se shape ek jagah. Secret ya poora model mat bhejo. Poori API me ek hi niyam.`,
  can:[`Ek consistent success aur error response shape tay kar sakte ho.`, `ok/fail jaise helpers se saare routes ko wahi shape de sakte ho.`]},

{ i:14, slug:'build-blog-rest-api', icon:'book', title:'Build: REST API for a blog — CRUD for posts, comments, users',
  hook:`Ab tak **ek-ek paathshala ka chapter** padha: routes, middleware, errors, router. Ab **ek poori kitaab** likhte hain: **blog ki API.** Jaise koi **naya dukaan** khole: pehle **naksha**, phir **deewar**, phir **bijli**, phir **customer bulao.** Yahan bhi **plan -> structure -> routes -> errors -> test.** Ye project tumhare **pehle asli backend ka portfolio piece** ban sakta hai.`,
  points:[
    `**Kya banana hai:** **users** (register, list), **posts** (create, read, update, delete), **comments** (kisi post par). Sab **REST** tareeke se. **Abhi database nahi**, data **memory (array)** me. Database Unit 3 me jodenge, par **structure aisa ki baad me sirf data wali jagah badle.**`,
    `**Step 1 — Resources aur raaste likho:** [[/api/users]], [[/api/posts]], [[/api/posts/:postId/comments]]. Plural naam, nested comments. Har ke liye methods: GET list, GET ek, POST, PATCH, DELETE. Pehle **kagaz par** likho (OpenAPI jaisa), phir code.`,
    `**Step 2 — Folder structure:** [[app.js]] (app, middleware, mount), [[server.js]] (listen), [[routes/]] (users, posts, comments), [[middleware/]] (error handler, notFound), [[utils/]] (response helpers, AppError), [[data/]] (memory store). **Ek file ek kaam.**`,
    `**Step 3 — Pehle chhota hissa pura karo:** sirf **posts ka GET list + POST** banao, **Postman/curl se test** karo, phir baaki. **Sab ek saath** likhne par galti dhundhna mushkil hota.`,
    `**Step 4 — Validation (haath se):** POST par **title aur body** string aur khaali na ho, warna **400/422.** Update par sirf **diye hue allowed fields** lo ([[title]], [[body]]). **Poora [[req.body]] seedha store** mat karo (dusra user [[id]] ya [[role]] bhi daal sakta). Library wala validation Security chapter me.`,
    `**Step 5 — Relation sambhalo:** comment banate waqt **post exist** karti hai? Nahi to **404.** Post delete ho to uske **comments bhi** hatao. Comment ka [[postId]] **URL se** lo, body se nahi (bharosa nahi).`,
    `**Step 6 — Errors aur envelope:** [[AppError]] class, [[notFound]] middleware, [[errorHandler]] (aakhir me), aur [[ok()]]/[[fail()]] helpers. Har jagah **sahi status** (201, 204, 400, 404, 409).`,
    `**Step 7 — Test checklist:** (1) Create ke baad list me dikhe. (2) Galat id par 404. (3) Khaali title par 400/422. (4) Update sirf diye fields badle. (5) Post delete par comments gayab. (6) Kharab JSON par 400, server **gira nahi.** Har point ek **curl command.**`,
    `**Interview me kaise bologe (zubani dhaancha):** "Maine users, posts, comments ke liye REST API banayi. Resources plural aur nested comments. Routers me alag kiya, ek **centralized error handler** aur **consistent response envelope** rakha. Input ko validate kiya aur update me sirf allowed fields liye. Database abhi memory me hai, par structure aisa ki **repository layer badalkar** PostgreSQL laga sakta. Aage **auth, pagination aur tests** jodunga."`,
    `**Agle kadam (jodne layak):** **Pagination** aur **filter** (Advanced chapter), **auth aur ownership** (sirf author edit kare; Security chapter), **database** (Unit 3), **tests** (Stage 2.3). **Galtiyan:** (1) **Sab ek file** me. (2) **Validation na karna.** (3) **Comment delete me orphan** chhodna. (4) **Poora body store.**`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();
app.use(express.json());

class AppError extends Error { constructor(m, s) { super(m); this.status = s; } }
const ok = (res, data, s = 200) => res.status(s).json({ success: true, data });

let posts = [], comments = [], nextId = 1;
const getPost = (id) => posts.find((p) => p.id === Number(id));
const clean = (b) => ({ title: String(b?.title ?? '').trim(), body: String(b?.body ?? '').trim() });

const posts$ = express.Router();
posts$.get('/', (req, res) => ok(res, posts));
posts$.post('/', (req, res) => {
  const { title, body } = clean(req.body);
  if (!title || !body) throw new AppError('title aur body chahiye', 422);
  const post = { id: nextId++, title, body };
  posts.push(post); ok(res, post, 201);
});
posts$.delete('/:id', (req, res) => {
  if (!getPost(req.params.id)) throw new AppError('Post nahi mila', 404);
  posts = posts.filter((p) => p.id !== Number(req.params.id));
  comments = comments.filter((c) => c.postId !== Number(req.params.id));   // orphan nahi
  res.status(204).end();
});
posts$.post('/:postId/comments', (req, res) => {
  if (!getPost(req.params.postId)) throw new AppError('Post nahi mila', 404);
  const c = { id: nextId++, postId: Number(req.params.postId), text: String(req.body?.text ?? '').trim() };
  if (!c.text) throw new AppError('text chahiye', 422);
  comments.push(c); ok(res, c, 201);
});

app.use('/api/posts', posts$);
app.use((req, res) => res.status(404).json({ success: false, error: { message: 'Raasta nahi mila' } }));
app.use((err, req, res, next) => {
  const s = err.status || (err.type === 'entity.parse.failed' ? 400 : 500);
  const msg = s === 500 ? 'Server me gadbad hui' : err.type === 'entity.parse.failed' ? 'JSON kharab hai' : err.message;
  res.status(s).json({ success: false, error: { message: msg } });
});
app.listen(3000);   // users aur PATCH isi tarah jodo (abhyas)`, note:`Ek file me chhota dhaancha: posts router, comments nested, validation, orphan safai, envelope aur error handler. Real project me files me baanto.`},
  mistakes:[
    `**Poora [[req.body]] seedha store** karna. Koi [[id]] ya [[role]] jaise field bhi daal sakta; sirf allowed fields chuno.`,
    `**Post delete par comments chhod dena (orphan).** Related data bhi hatao ya hatane se roko; database aane par foreign key sambhalegi.`],
  quiz:[
    {q:`Blog API me comments ka raasta nested kyun rakhte hain?`, a:`Kyunki comment **kisi post ka hissa** hai: [[/posts/:postId/comments]]. Isse **sambandh raaste me hi dikhta**, aur [[postId]] URL se milta (body par bharosa nahi).`},
    {q:`Update (PATCH) me poora req.body store karna kyun galat hai?`, a:`User **kuch bhi field** bhej sakta ([[id]], [[role]]). Sirf **allowed fields** ([[title]], [[body]]) chuno taaki koi aise field na badle jo uske badalne ke nahi.`}],
  recap:`Blog API: users, posts, comments ke REST routes. Pehle resources aur raaste likho, folder structure banao, chhota hissa pura test karo. Validation (allowed fields), relation (post hai? delete par comments), envelope aur centralized error handler. Database aur auth baad me jodenge; abhi memory me.`,
  can:[`Ek chhoti REST API plan karke routers, validation aur error handler ke saath bana sakte ho.`, `Interview me apni API ka dhaancha aur aage ki yojana saaf bol sakte ho.`]},
];

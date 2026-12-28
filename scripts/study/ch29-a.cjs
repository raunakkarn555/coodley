// Stage 2.2 · Chapter c2-2-3 (Advanced API Patterns) · topics 0-3
module.exports = [
{ i:0, slug:'restful-resource-naming-versioning', icon:'map', title:'RESTful resource naming — plural nouns, nested resources, versioning (/v1/)',
  hook:`Shehar ke **pate** socho: **"Gali number 5, makaan 12"**. Har makaan ka **ek pakka pata**, aur pate se hi **dhoondh** lete. REST API me bhi har cheez (user, post, order) ka **ek pakka raasta (URL)** hota. Agar kabhi **/getUser**, kabhi **/fetch_posts**, kabhi **/orderDelete** likha, to **koi nahi samjhega.** Isliye **ek jaisa niyam**: **naam (noun)** URL me, **kaam (verb)** HTTP method me.`,
  points:[
    `**Resource kya hai:** wo **cheez** jise API sambhalti: user, post, order. URL **resource ka pata** hai, **kaam nahi.** Kaam **HTTP method** batata (pichhle chapter me dekha: GET, POST, PATCH, DELETE).`,
    `**Naam (noun), kaam (verb) nahi:** [[/users]], [[/posts]], [[/orders]]. Galat: [[/getUsers]], [[/createPost]], [[/deleteOrder]]. Kyunki [[GET /users]] aur [[DELETE /orders/5]] me **method hi kaam bata deta.** URL me verb dohrana **bekaar aur ulajhan.**`,
    `**Plural naam:** [[/users]] (list) aur [[/users/42]] (ek). **Ek jaisa** rakho: kabhi [[/user]] kabhi [[/users]] mat karo. Plural ka fayda: **collection** aur **us ka ek item** ek hi base se.`,
    `**Chhote akshar aur hyphen:** [[/blog-posts]] (kebab-case), **chhote akshar**; underscore ya [[camelCase]] URL me aam nahi. URL **case-sensitive** ho sakta, isliye **ek hi style** sab jagah. Aur **file extension** ([[.json]]) mat do; [[Accept]] header se format tay hota.`,
    `**Nested resources:** jab ek cheez **doosri ka hissa** ho: [[/posts/7/comments]] (post 7 ke comments), [[/users/42/orders]]. **Ek-do star** tak theek. **Zyada gehra** ([[/a/1/b/2/c/3/d]]) **mushkil**; tab **seedha** [[/comments/9]] bhi do ([[postId]] filter ya field se).`,
    `**Kaam jo CRUD me nahi aate:** kabhi **kaam** (verb) hi sahi hota: [[POST /orders/5/cancel]], [[POST /auth/login]], [[POST /payments/refund]]. **Ye apwaad** hain; **kam rakho** aur sirf tab jab sach me **resource ki jagah action** ho.`,
    `**Versioning ki shuruaat:** API **badalti** hai, par **purane clients** (mobile app ka purana version) **chalte rehne** chahiye. Isliye [[/v1/users]] jaisa **version** URL me. Naya **tootne wala badlav** hua to [[/v2/...]] **alag** rakho, [[/v1]] waise ka waisa. Aam, **saaf** tareeka.`,
    `**Kab nayi version:** **tootne wala (breaking)** badlav par: field **hatana/naam badalna**, type badalna, behavior badalna. **Naya optional field** jodna breaking **nahi.** Isliye **jodo, hatao mat** ka niyam; breaking par hi [[v2]].`,
    `**Galtiyan:** (1) **URL me verb** ([[/getUsers]]). (2) **Kabhi singular kabhi plural.** (3) **Bahut gehra nesting.** (4) **Version baad me sochna** (client pehle se bhi use karne lage). (5) **Har chhote badlav par nayi version** (har field par v3, v4 ban jaaye).`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();
app.use(express.json());

const v1 = express.Router();                       // /v1 ke neeche sab

// Noun + plural; kaam HTTP method se
v1.get('/users', (req, res) => res.json([{ id: 1, name: 'Asha' }]));          // list
v1.get('/users/:id', (req, res) => res.json({ id: Number(req.params.id) }));  // ek
v1.post('/users', (req, res) => res.status(201).json({ id: 2, ...req.body })); // banao
v1.delete('/users/:id', (req, res) => res.status(204).end());                  // hatao

// Nested: ek user ke orders
v1.get('/users/:id/orders', (req, res) => {
  res.json([{ id: 10, userId: Number(req.params.id) }]);
});

// Kaam jo CRUD me nahi aata: verb ek apwaad
v1.post('/orders/:id/cancel', (req, res) => res.json({ id: Number(req.params.id), status: 'cancelled' }));

app.use('/v1', v1);                                // version prefix ek jagah
app.listen(3000);
// Achha:  GET /v1/users, GET /v1/users/42/orders, POST /v1/orders/5/cancel
// Kharab: GET /getUsers, POST /createUser, GET /v1/user_list`, note:`Naam URL me, kaam method me. Version prefix ek hi jagah mount par. Cancel jaise action ek apwaad hain, kam rakho.`},
  mistakes:[
    `**URL me verb** likhna ([[/getUsers]], [[/deleteOrder]]). Method pehle se kaam batata; URL me sirf resource ka naam rakho.`,
    `**Version baad me sochna.** Clients use karne lage to badlav tod deta hai; shuru se [[/v1]] rakho aur breaking par hi nayi version do.`],
  quiz:[
    {q:`REST me URL me verb kyun nahi likhte?`, a:`Kaam **HTTP method** (GET/POST/PATCH/DELETE) pehle se batata hai. URL me sirf **resource ka naam (plural noun)** rakhte, jaise [[GET /users]], [[DELETE /orders/5]]; verb dohrana ulajhan badhata.`},
    {q:`Kaun sa badlav breaking hai jisse nayi version chahiye?`, a:`Field **hatana ya naam badalna**, **type badalna**, **behavior badalna.** Naya **optional field jodna** breaking nahi hai.`}],
  recap:`URL resource ka pata hai: plural noun (/users), kaam HTTP method me. Chhote akshar aur hyphen, ek jaisa style. Nested sirf ek-do star (/posts/7/comments). Action jaise cancel apwaad. /v1 se version shuru karo; breaking badlav par hi nayi version, naya optional field breaking nahi.`,
  can:[`Ek resource ke liye saaf, ek jaise REST URLs design kar sakte ho.`, `Samajh sakte ho ki kab badlav breaking hai aur nayi version chahiye.`]},

{ i:1, slug:'pagination-offset-cursor-keyset', icon:'list', title:'Pagination — offset/limit (simple), cursor-based (scalable), keyset pagination',
  hook:`Library me **10 lakh kitabein** hain. Koi **sab ek saath** nahi uthata; **shelf-wise, 20-20** deta. Kabhi bola jaata **"page 3 dikhao"** (offset). Kabhi bola jaata **"jahan tum ruke the wahin se aage 20 do"** (cursor). Pagination me **bade data ko tukdon** me deete, taaki **server aur user dono** thake nahi. Par **kaun sa tareeka** kab, ye samajhna zaroori.`,
  points:[
    `**Pagination kyun:** agar [[/posts]] **10 lakh rows** ek saath de, to **server dhima, memory bhari, network bhari**, aur user **kuch dekh bhi nahi paata.** Isliye **thoda-thoda** (page ya chunk) do. **Hamesha ek upari seema (max limit)** rakho.`,
    `**Offset/limit (sabse simple):** [[GET /posts?page=3&limit=20]] ya [[?offset=40&limit=20]]. SQL me [[LIMIT 20 OFFSET 40]]. **Faayda:** simple, **kisi bhi page par seedha** ja sakte (page 7). **Nuksan:** (1) **bahut gehre page par dhima**, kyunki database ko **pehle ke saare rows chhod kar** (skip) aana padta. (2) **Data badalte rehne par** rows **doh baar ya chhoot** sakti (naya post aaya to page ki seema khisak gayi).`,
    `**Kab offset theek:** **chhota data**, **admin tables**, jahan **"page 5 par jao"** zaroori ho aur **data kam badalta**. Aam taur par **shuru karne ke liye** yahi. [[total]] aur [[totalPages]] bhi de sakte (par bade table par **count** bhi mehnga).`,
    `**Cursor-based:** [[GET /posts?limit=20&cursor=eyJpZCI6NDB9]]. [[cursor]] ek **pointer** hai (aam taur par **base64 me chhupa**) jo batata **"is item ke baad se aage do."** Server jawab me [[nextCursor]] deta. **Faayda:** **gehre data par bhi tez**, aur **naye rows aane par duplicate nahi.** **Nuksan:** **seedha page 7** par nahi ja sakte, sirf **aage-peeche.**`,
    `**Keyset pagination (cursor ka database roop):** [[WHERE id < :lastId ORDER BY id DESC LIMIT 20]]. Database **index se seedha** wahin pahunchta, **skip nahi karta.** Isliye **bahut tez.** Cursor asal me **last item ki sort key** (jaise [[id]] ya [[created_at, id]]) hoti hai. **Ye cursor ka sabse aam tareeka.**`,
    `**Sort ka dhyan:** keyset me **sort key unique** honi chahiye. Agar [[created_at]] se sort karo aur **kai rows ka same time** ho to **row chhoot sakti.** Isliye **tie-breaker** [[id]] jodo: [[ORDER BY created_at DESC, id DESC]] aur cursor me **dono**. (**Index** bhi isi order par.)`,
    `**Cursor ko opaque rakho:** client ko **andar ki sachchai** mat batao (jaise seedha [[id=40]]). **base64 JSON** me do aur client ko bolo **"isse chhedo mat."** Isse **baad me** andar ka tareeka (kaun si key) **badalna** aasaan, client **na tute.** Cursor par **validate** karo (kharab cursor par **400**).`,
    `**Response ka dhaancha:** [[{ data: [...], meta: { limit: 20, nextCursor: '...', hasMore: true } }]] (offset me [[page]], [[total]]). Pichhle chapter ka **envelope** yahan kaam aata. [[Link]] header ([[rel="next"]]) bhi ek tareeka hai (**verify karo** kaun chuna).`,
    `**Galtiyan:** (1) **Limit par upari seema na lagana** ([[limit=1000000]]). (2) **Bade table par gehra offset.** (3) **Keyset me unique tie-breaker na dena.** (4) **Cursor ko validate na karna.** (5) **Total count har request par** bade table me (mehnga).`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();

// 25 nakli posts (id 1..25), naye pehle
const posts = Array.from({ length: 25 }, (_, i) => ({ id: i + 1, title: 'Post ' + (i + 1) }))
  .reverse();                                              // id 25 se 1

const clampLimit = (v) => Math.min(Math.max(Number(v) || 10, 1), 20);   // upari seema 20

// 1) Offset/limit: ?page=2&limit=5
app.get('/posts', (req, res) => {
  const limit = clampLimit(req.query.limit);
  const page = Math.max(Number(req.query.page) || 1, 1);
  const data = posts.slice((page - 1) * limit, page * limit);
  res.json({ data, meta: { page, limit, total: posts.length } });
});

// 2) Cursor (keyset): ?limit=5&cursor=...
const encode = (obj) => Buffer.from(JSON.stringify(obj)).toString('base64url');
const decode = (c) => JSON.parse(Buffer.from(c, 'base64url').toString());
app.get('/feed', (req, res) => {
  const limit = clampLimit(req.query.limit);
  let after = Infinity;                                    // pehle page: sabse naya
  if (req.query.cursor) {
    try { after = decode(req.query.cursor).id; }
    catch { return res.status(400).json({ error: 'cursor kharab hai' }); }
  }
  const data = posts.filter((p) => p.id < after).slice(0, limit);   // WHERE id < :after
  const last = data[data.length - 1];
  res.json({ data, meta: { limit, hasMore: Boolean(last) && last.id > 1, nextCursor: last ? encode({ id: last.id }) : null } });
});
app.listen(3000);`, note:`Offset me page se slice, cursor me last id ke baad se (id < after). Cursor base64 me chhupa, kharab cursor par 400. Limit par upari seema 20.`},
  mistakes:[
    `**Limit par upari seema na lagana.** Koi [[?limit=1000000]] bhej kar server ko bhar sakta; hamesha max limit lagao.`,
    `**Bade table par gehra offset.** Database pehle ke saare rows skip karta, dhima hota; bade/lagataar badalte data par keyset/cursor use karo.`],
  quiz:[
    {q:`Offset pagination ki do dikkatein batao.`, a:`(1) **Gehre page par dhima**, kyunki database pehle ke saare rows skip karta. (2) **Data badalne par rows duplicate ya chhoot** sakti (naya row aane se seema khisak jaati).`},
    {q:`Keyset/cursor pagination me tie-breaker kyun chahiye?`, a:`Agar sort key (jaise created_at) **kai rows ki same** ho to cursor ke baad **row chhoot ya dohra** sakti. **Unique tie-breaker** ([[id]]) jodne se order **pakka** rehta.`}],
  recap:`Bade data ko tukdon me do aur hamesha max limit lagao. Offset/limit simple par gehre page par dhima aur duplicate/chhoot ka khatra. Cursor/keyset (WHERE id < last) tez aur stable, par seedha page nahi. Sort key unique ya tie-breaker ke saath, cursor opaque aur validated, response me meta (nextCursor, hasMore).`,
  can:[`Offset aur cursor pagination ka farak aur kab kya, samjha sakte ho.`, `Ek Express route me limit-clamp aur cursor pagination laga sakte ho.`]},

{ i:2, slug:'filtering-sorting-search-query-params', icon:'filter', title:'Filtering, sorting, search — query param conventions',
  hook:`Online **shopping site** par tum **"sirf Nike", "Rs. 2000 se kam", "sasta pehle", "red shoes"** chhaant lete ho. Ye sab **ek hi list** ko **alag nazariye** se dikhana hai. API me ye **query string** se hota: [[?brand=nike&maxPrice=2000&sort=price&q=red]]. Par **kaun sa naam**, **kaun si seema**, **kya allowed**: iske **niyam** na ho to API **ulajhi aur khatarnaak** ban jaati.`,
  points:[
    `**Teen alag kaam:** **Filtering** = **kuch rows chhaanna** ([[?status=paid]]). **Sorting** = **order tay karna** ([[?sort=-createdAt]]). **Search** = **text me dhoondhna** ([[?q=red shoes]]). Teeno **query string** me, aur **pagination ke saath** milke chalte.`,
    `**Filtering ke naam:** **seedha field naam** sabse saaf: [[?status=paid&category=books]]. **Seema ke liye:** [[?minPrice=100&maxPrice=500]] ya [[?price[gte]=100&price[lte]=500]]. **Ek style chuno** aur sab jagah wahi. Kai values: [[?status=paid,shipped]] (comma) ya [[?status=paid&status=shipped]] (repeat).`,
    `**Sorting ka convention:** [[?sort=price]] (badhta), [[?sort=-price]] (ghatta, minus ke saath). Kai fields: [[?sort=-createdAt,name]]. **Sirf allowed fields** par sort karne do (neeche **allow-list**). **Default sort** hamesha rakho (warna pagination ka order **pakka nahi**).`,
    `**Search (q):** [[?q=red shoes]]. Chhote data me [[includes]]/[[LIKE '%x%']] chalta, par **bade data me dhima.** Waha **full-text search** (PostgreSQL [[tsvector]]), ya **Elasticsearch/Meilisearch/Algolia** jaise **search engine.** Aur **search ko bhi pagination** me rakho.`,
    `**Allow-list zaroori (suraksha):** user ke bheje **field/sort naam** **seedha query me mat jodo** (SQL injection, pichhle chapter ka SQL topic). **Pehle se tay list** ([[allowedSort = ['price','createdAt']]]) me se hi lo; baaki **ignore ya 400.** Anjaan filter **chupchaap ignore** karna ya **400** dena, ek niyam tay karo.`,
    `**Type badalna aur jaanch:** query sab **string.** [[minPrice]] ko **number** me badlo, **tarikh** ISO se, **boolean** [['true']]/[['false']] se. **Galat type par 400/422.** Pichhle chapter ka validation (zod) yahin kaam aata: **query ke liye bhi schema** likho.`,
    `**Limit aur complexity ki seema:** **kai filters** milake **bahut bhari query** ban sakti. **Kitne filters/sort fields** allowed, ye **seema** do. Aur **index** wahi fields par jahan filter/sort aam ho (Unit 3 me detail), warna **query dhimi.**`,
    `**Response me bataao:** applied filters aur sort **meta** me lauta do ([[meta: { sort: '-createdAt', filters: {...} }]]) — **debugging aur client ke liye saaf.** Aur **empty result** par **404 nahi, 200 aur khaali array** ([[data: []]]).`,
    `**Galtiyan:** (1) **Sort/filter naam seedha query me** jodna. (2) **Default sort na rakhna.** (3) **Har endpoint par alag naming.** (4) **Empty list par 404.** (5) **Bade table par [[LIKE '%x%']] search.**`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();

const products = [
  { id: 1, name: 'Red shoes', brand: 'nike', price: 1800 },
  { id: 2, name: 'Blue shoes', brand: 'puma', price: 2500 },
  { id: 3, name: 'Red shirt', brand: 'nike', price: 900 },
];

const SORTABLE = ['price', 'name', 'id'];                     // allow-list

app.get('/products', (req, res) => {
  const { brand, q, minPrice, maxPrice } = req.query;
  let rows = [...products];

  if (brand) rows = rows.filter((p) => p.brand === String(brand));            // filter
  if (minPrice) rows = rows.filter((p) => p.price >= Number(minPrice));
  if (maxPrice) rows = rows.filter((p) => p.price <= Number(maxPrice));
  if (q) rows = rows.filter((p) => p.name.toLowerCase().includes(String(q).toLowerCase())); // search

  const sortParam = String(req.query.sort || 'id');                           // sort: price ya -price
  const field = sortParam.replace(/^-/, '');
  const dir = sortParam.startsWith('-') ? -1 : 1;
  if (!SORTABLE.includes(field)) return res.status(400).json({ error: 'sort allowed nahi: ' + field });
  rows.sort((a, b) => (a[field] > b[field] ? 1 : -1) * dir);

  res.json({ data: rows, meta: { count: rows.length, sort: sortParam } });    // khaali ho to bhi 200
});
app.listen(3000);
// GET /products?brand=nike&sort=-price  ->  [Red shoes 1800, Red shirt 900]
// GET /products?q=red&maxPrice=1000     ->  [Red shirt]
// GET /products?sort=password           ->  400`, note:`Filter, search aur sort teeno query se. Sort sirf allow-list ke fields par, warna 400. Khaali natija par bhi 200.`},
  mistakes:[
    `**User ke sort/filter naam seedha query me jodna.** Injection ka raasta; pehle se tay allow-list me se hi lo.`,
    `**Default sort na rakhna.** Bina order ke pagination me rows idhar-udhar hoti; hamesha ek tay default sort rakho.`],
  quiz:[
    {q:`Sort ke liye allow-list kyun zaroori hai?`, a:`User ka diya field naam **seedha query me** gaya to **SQL injection** ya anjaan/secret field par sort ho sakta. **Pehle se tay list** ([[price]], [[name]]) me se hi lo, baaki **400**.`},
    {q:`Filter lagane par koi row na mile to kya lautayein?`, a:`**200** aur **khaali array** ([[data: []]]), 404 nahi. 404 tab jab **resource** ([[/users/99]]) hi nahi mila, **khaali list** normal jawab hai.`}],
  recap:`Filtering (kuch rows), sorting (order, ?sort=-price), search (?q=). Ek naming style chuno, sort/filter sirf allow-list se, types badal kar jaanch (400/422), default sort rakho. Bade data me full-text/search engine aur index. Khaali list par 200 aur data: [].`,
  can:[`Ek list endpoint me filter, sort aur search surakshit tarike se laga sakte ho.`, `Sort/filter ke liye allow-list aur default sort ka mahatva samjha sakte ho.`]},

{ i:3, slug:'api-versioning-strategies', icon:'layers', title:'API versioning strategies — URL path, header, query param',
  hook:`Tumhari **dukaan ka menu** badal gaya: **"chai" ab "masala chai"** ban gayi aur **daam badal gaya.** Jo **purane grahak** (purane app) **purane menu** se order karte the, unka kya? Ya to unka **order tootega**, ya tum **purana menu bhi chalate** ho. **API versioning** wahi **purana aur naya menu** ek saath rakhne ka tareeka hai. Teen aam raaste hain: **URL me**, **header me**, ya **query me.**`,
  points:[
    `**Versioning kyun:** tumhari API ke **clients** (mobile apps, partner sites) **tumhare control me nahi.** Wo **purana version** chalate rehte. Tum **tootne wala badlav** karo to **unka app kharab.** Isliye **purana chalta rakho**, naya **alag version** me do, aur **dheere se** purana band karo.`,
    `**URL path versioning:** [[/v1/users]], [[/v2/users]]. **Sabse saaf, aam, aasaan** (browser me dikhta, cache/log me alag, routing aasaan). **Nuksan:** URL **resource ka pata** hona chahiye aur version **uska hissa nahi** (purist kehte); par **practice me sabse zyada** chalta (Stripe/GitHub style ke kuch roop). **Shuru karne ke liye ye chuno.**`,
    `**Header versioning:** [[Accept: application/vnd.myapp.v2+json]] (content negotiation) ya [[X-API-Version: 2]]. **URL saaf rehta**, par **dikhta nahi**, test karna thoda mushkil (curl me header), aur **cache** ko [[Vary]] header chahiye. **Kab:** jab URL **bilkul stable** rakhna ho aur clients **sophisticated** hon.`,
    `**Query param versioning:** [[/users?version=2]] ya [[?v=2]]. **Aasaan**, par **bhaddi** (query asal me filter ke liye), **cache me dikkat**, aur **bhool** jaana aasaan. **Kam recommended.** Kuch purani API me milta.`,
    `**Date-based versioning:** kuch API (jaise payments wale) **tarikh** se version karti: [[2024-06-20]]. Client ek **tarikh** pin karta; naye badlav **naye pin par.** **Bada kaam** (har badlav ka track), par **chhote-chhote badlav** ke liye achha. Aaj ka **verify karo** jis API ko dekh rahe ho.`,
    `**Kitni versions chalao:** **har ek version ka bojh** (bug fix, test, docs). Isliye **kam** (aam taur par 1-2 chalu). **Naya version tabhi** jab sach me **breaking.** Chhote badlav ([[optional field jodna]]) **same version** me.`,
    `**Deprecation aur sunset:** purani version band karne se pehle **pehle se batao**: docs me, aur response headers me ([[Deprecation]], [[Sunset: <tarikh>]] — **verify karo** exact header spec), email se. **Kam se kam kuch mahine** ka samay. Aur **logs se dekho** kaun abhi bhi purani use kar raha.`,
    `**Code me kaise rakhein:** **alag router** ([[v1Router]], [[v2Router]]) aur **shared logic** (services) ek jagah. **Poora code copy-paste mat karo**; sirf **farak wala hissa** alag. **Controller** bas **alag shape** me data nikalta.`,
    `**Galtiyan:** (1) **Version ke bina launch** aur baad me tod dena. (2) **Har chhote badlav par nayi version.** (3) **Purani version achanak band.** (4) **Poora code do jagah copy.** (5) **Header version me [[Vary]] bhoolna** (cache galat jawab de).`
  ],
  code:{demo:false, src:`const express = require('express');
const app = express();

// Shared logic (service) ek jagah
const getUser = (id) => ({ id, firstName: 'Asha', lastName: 'Rao' });

// v1: purana shape
const v1 = express.Router();
v1.get('/users/:id', (req, res) => {
  const u = getUser(Number(req.params.id));
  res.set('Deprecation', 'true');                               // purani version ka sanket
  res.json({ id: u.id, name: u.firstName + ' ' + u.lastName });
});

// v2: naya shape (breaking: name -> firstName/lastName)
const v2 = express.Router();
v2.get('/users/:id', (req, res) => res.json(getUser(Number(req.params.id))));

app.use('/v1', v1);                                              // URL path versioning
app.use('/v2', v2);

// (Header versioning ka chhota namuna: Accept: application/vnd.myapp.v2+json)
app.get('/users/:id', (req, res) => {
  res.vary('Accept');                                            // cache ko batao jawab Accept par nirbhar
  const v2 = (req.headers.accept || '').includes('vnd.myapp.v2');
  const u = getUser(Number(req.params.id));
  res.json(v2 ? u : { id: u.id, name: u.firstName + ' ' + u.lastName });
});
app.listen(3000);`, note:`Shared getUser, do alag routers. Purani version par Deprecation header. Header versioning me Vary lagaya taaki cache galat jawab na de.`},
  mistakes:[
    `**Purani version achanak band** kar dena. Clients ka app toot jaata; pehle deprecation batao, samay do aur logs se dekho kaun use kar raha.`,
    `**Har chhote badlav par nayi version.** Bojh badhta; sirf breaking badlav par version, optional field jodna same version me.`],
  quiz:[
    {q:`URL path versioning aur header versioning me kya fark hai?`, a:`**URL** ([[/v2/users]]) saaf, dikhta, test aur cache aasaan. **Header** ([[Accept: ...v2]]) URL saaf rakhta par dikhta nahi aur cache ke liye [[Vary]] chahiye. Shuru me aam taur par URL path.`},
    {q:`Purani API version band karne ka surakshit tareeka kya hai?`, a:`Pehle **deprecate** karo (docs, [[Deprecation]]/[[Sunset]] headers, email), **kuch mahine ka samay** do, **logs se dekho** kaun abhi bhi use kar raha, phir band karo.`}],
  recap:`Versioning purane clients ko chalta rakhta. URL path (/v1) sabse saaf aur aam, header (Accept) URL saaf rakhta par Vary chahiye, query param kam pasand. Sirf breaking badlav par nayi version. Deprecation/Sunset se pehle batao, samay do. Logic shared, router alag.`,
  can:[`Teen versioning tareeke aur unke faayde-nuksan bata sakte ho.`, `Ek Express app me v1 aur v2 routers sahi tarah se rakh kar deprecation de sakte ho.`]},
];

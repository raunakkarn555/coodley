// Stage 6.3 · Chapter c6-3-1 Capstone Projects · topics 5-9
const NOTE = 'Chat ke tests maine Node ke "ws" library se kiye (Socket.io aur MongoDB NAHI chalaye: history ek in-memory array me thi, restart par khatam). Search, read-receipt storage aur oversell ke tests Postgres 16 par asli. Algolia/Stripe/Next.js maine nahi chalaye. Saare timings is sandbox ke (ek machine par server aur clients dono), asli network par alag. Ye "capstone ka blueprint" hai, poora project maine nahi banaya. Ye career-guidance page hai, koi code-judge nahi; "verify karo".';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'quote', title:'Capstone 2: Real-Time Chat App — Socket.io + Node.js + React + MongoDB + JWT',
  hook:`Capstone 2: real-time chat. **Socket.io aur MongoDB maine nahi chalaye;** unki jagah Node ka "ws" library aur JWT (jsonwebtoken) se chhota server banaya. Asli test: **galat token se connect: socket khula phir server ne close code 4001 se band kiya. 200 clients ek room me, ek message ka fan-out: p50 3.6 ms, max 4.3 ms (ek hi machine par).** Versions (npm, aaj): socket.io 4.8.4, mongoose 9.13.1.`,
  points:[
    `**Analogy:** mohalle ka walkie-talkie group: ek bole, sab sunein; bina pass ke andar nahi.`,
    `**Stack (syllabus):** Socket.io + Node.js + React + MongoDB + JWT.`,
    `**Versions (npm, aaj):** socket.io 4.8.4, mongoose 9.13.1. **Inhe maine chalaya nahi.**`,
    `**Maine kya banaya (ws):** JWT verify (HS256), join room, message, typing, presence, history. Ek chhota server (~30 lines).`,
    `**JWT auth (asli):** galat token: websocket handshake ho gaya, phir server ne close(4001, "bad token"); client ko "close 4001". Sahi token se connect.`,
    `**Seekh:** token handshake ke baad check kiya to socket ek pal khula; behtar: upgrade request par hi check (theory, maine nahi chalaya).`,
    `**Fan-out (asli):** 200 clients ek room me, ek sender: p50 3.6 ms, max 4.3 ms. Ek machine, local network; asli internet par alag.`,
    `**Scale ki seema:** ek process ki memory me rooms. Kai servers par Redis pub/sub chahiye (Unit 5 ka Real-Time chapter); maine yahan nahi chalaya.`,
    `**MongoDB:** history ke liye; **maine MongoDB nahi chalaya,** history array me thi.`,
    `**Secret:** jwt ka secret >= 32 bytes, .env (pichhle chapter ka warning).`,
    `**Nahi chalaya:** Socket.io, MongoDB, React client, deploy, reconnect. **Verify karo.**`,
    `**Galtiyan:** (1) **Socket par token check na karna.** (2) **Rooms sirf memory me, kai servers par.** (3) **Kamzor secret.** (4) **Message server par validate na karna.** (5) **Mere ws test ko Socket.io ka saboot maan lena.**`
  ],
  code:{demo:false, src:`// Real Node 22 + ws + jsonwebtoken (NOT Socket.io, NOT MongoDB)
// bad token: websocket opened, then closed by server with code 4001
// 200 clients in one room, one message: fan-out p50 3.6 ms, max 4.3 ms (same machine)
wss.on('connection', (ws, req) => {
  const tok = new URL(req.url, 'http://x').searchParams.get('token');
  try { ws.user = jwt.verify(tok, SECRET).sub } catch (e) { ws.close(4001, 'bad token'); return }
});`, note:NOTE},
  mistakes:[
    `**Websocket par token check na karna.** Koi bhi room me ghus jaata.`,
    `**Rooms sirf ek process ki memory me, kai servers par.** Redis pub/sub chahiye.`],
  quiz:[
    {q:`Galat token par mere ws server ne kya kiya?`, a:`**Socket khulne ke baad close code 4001 se band kiya.**`},
    {q:`Fan-out ka mera number?`, a:`**200 clients: p50 3.6 ms, max 4.3 ms, ek hi machine par.**`}],
  recap:`Walkie-talkie analogy, stack, versions, ws server, JWT auth, seekh, fan-out, scale seema, MongoDB, secret, nahi chalaya, galtiyan.`,
  can:[`JWT se websocket auth samjha sakte ho.`, `Meri ws-vs-Socket.io ki seema bata sakte ho.`]},

{ i:6, icon:'users', title:'Feature: Message rooms, online presence, typing indicator, message history (MongoDB)',
  hook:`Rooms, presence, typing, history: ye chaaron maine ws server par asli chalaye. **Bob ne dekha: history, presence, typing, msg (is kram me). Presence pehle [asha, bob], asha ke jaane ke baad [bob]. Late joiner carol ko history me 1 item mila.** Par **history ek in-memory array thi, MongoDB nahi: server restart par sab gayab.** MongoDB ka koi test maine nahi chalaya.`,
  points:[
    `**Analogy:** chai ki dukaan ka group: kaun baitha hai (presence), kaun bolne wala hai (typing), purani baatein (history).`,
    `**Rooms (asli):** client {t:"join", room} bhejta; server rooms Map me ws jodta.`,
    `**Presence (asli):** join/close par room ke users ki list sabko bheji: [asha, bob], asha ke jaane par [bob].`,
    `**Typing (asli):** typing event sirf doosron ko (bhejne wale ko nahi), "typing" bob ko mila.`,
    `**Message order (asli):** bob ko events aaye: history, presence, typing, msg.`,
    `**History (asli):** late joiner carol ko join par history me 1 item. **Ye array memory me thi; restart par khatam.**`,
    `**MongoDB ka kaam (theory):** messages collection me roomId + createdAt par index; "last 50" query. **Maine ye nahi chalaya, verify karo.**`,
    `**Pagination (meri rai):** purani history cursor se (pichhle Unit 5 ke keyset pagination jaisa).`,
    `**Presence ki seema:** ek process me; tab/device badalne par kai connections; "offline" ka timeout (heartbeat) maine nahi chalaya.`,
    `**Typing throttle (meri rai):** har keypress par event nahi; 1-2 s me ek.`,
    `**Nahi chalaya:** MongoDB, heartbeat, reconnect, React UI. **Verify karo.**`,
    `**Galtiyan:** (1) **History sirf memory me.** (2) **Har keypress par typing event.** (3) **Presence ko kai servers par bina shared store ke.** (4) **Message validate nahi.** (5) **Mere in-memory test ko MongoDB ka saboot maan lena.**`
  ],
  code:{demo:false, src:`// Real Node 22 + ws (history is an in-memory array, NOT MongoDB)
// bob saw event types: history, presence, typing, msg
// presence after bob joined: [ 'asha', 'bob' ] ; after asha left: [ 'bob' ]
// late joiner (carol): history items = 1   (lost on server restart)
if (m.t === 'typing') bc(ws.room, { t: 'typing', u: ws.user }, ws);   // everyone except the sender
// MongoDB, heartbeat/reconnect, React UI: NOT run`, note:NOTE},
  mistakes:[
    `**History sirf memory me.** Restart par sab gayab; DB chahiye.`,
    `**Har keypress par typing event.** Throttle karo.`],
  quiz:[
    {q:`Presence ne kya dikhaya (mere test)?`, a:`**[asha, bob], asha ke jaane par [bob].**`},
    {q:`Meri history ki seema?`, a:`**In-memory array thi, MongoDB nahi; restart par khatam.**`}],
  recap:`Chai analogy, rooms, presence, typing, order, history, MongoDB, pagination, presence seema, throttle, nahi chalaya, galtiyan.`,
  can:[`Rooms, presence aur typing ka flow samjha sakte ho.`, `History ke liye DB kyu zaroori, bata sakte ho.`]},

{ i:7, icon:'box', title:'Feature: File sharing, message reactions, read receipts, message search',
  hook:`Chaar features, asli tests se: **upload: png 200; exe ka naam .png rakha (magic bytes MZ) 415; .exe naam 415; 2 MB file par 413 (limit 1 MB). Read receipts ka storage: 50 users x 10,000 msgs par per-message rows 500,000 vs last_read pointer 50 rows. Search: Postgres par 2 lakh messages me LIKE ~34 ms vs full-text GIN index 0.11 ms (ek word); FTS bina prefix "paymen" par 0 rows, "paymen:*" par 67,487.** Reactions ka mera koi test nahi (theory).`,
  points:[
    `**Analogy:** school ka notice board: file chipkao (size/type dekh kar), emoji se react karo, "dekha" ka nishaan, aur board me dhundhna.`,
    `**File upload (asli, Flask):** png 200; **naam .png par asli file exe (pehle bytes "MZ"): 415 (type not allowed, kyunki magic bytes check)**; .exe naam: 415; 2 MB file par 413 (MAX_CONTENT_LENGTH = 1 MB).`,
    `**Seekh:** extension par bharosa nahi; pehle bytes (magic) dekho. **Magic bytes bhi poori suraksha nahi, antivirus/alag storage (theory), maine nahi chalaya.**`,
    `**Read receipts (asli ganit):** har message par har user ka row: 50 x 10,000 = 500,000 rows. last_read pointer (user, room): 50 rows.`,
    `**Seekh:** pointer se "kitna padha" nikalta (message_id <= pointer), storage bahut kam; per-message detail kab chahiye, soch kar.`,
    `**Search (asli, Postgres 16, 2 lakh messages):** LIKE '%ref77777%' ~34 ms (1 row); GIN index par to_tsquery ~0.11 ms (1 row).`,
    `**Do shabd (asli):** payment & stripe: LIKE ~47.8 ms vs FTS ~15.9 ms, dono 20,886 rows.`,
    `**FTS ki seema (asli):** "paymen" (adhura shabd) par FTS 0 rows; "paymen:*" prefix se 67,487 (LIKE jaise).`,
    `**Reactions (theory):** (message, user, emoji) par unique; counts group by. **Maine ye nahi chalaya.**`,
    `**Search ka kaam:** badi jagah par Elasticsearch/Algolia; maine nahi chalaye.`,
    `**Nahi chalaya:** object storage (S3), antivirus, reactions, bade scale ka search. **Verify karo.**`,
    `**Galtiyan:** (1) **Extension par bharosa.** (2) **Size limit na rakhna.** (3) **Har message par har user ka row bina soche.** (4) **LIKE bade table par.** (5) **FTS se typo/adhure shabd ki ummeed.**`
  ],
  code:{demo:false, src:`# Real: Flask (upload), Postgres 16 (search, 200,000 messages, ms averages over runs)
# upload: png 200 | MZ bytes named .png 415 | .exe name 415 | 2 MB file 413 (limit 1 MB)
# read receipts: 50 users x 10,000 msgs = 500,000 rows  vs  last_read pointer = 50 rows
# LIKE '%ref77777%' ~34 ms | GIN: tsv @@ to_tsquery('simple','ref77777') ~0.11 ms
# 'payment & stripe': LIKE ~47.8 ms vs FTS ~15.9 ms (20,886 rows) | 'paymen' 0 rows, 'paymen:*' 67,487 rows
create index g on msgs using gin(tsv);`, note:NOTE},
  mistakes:[
    `**File ke extension par bharosa.** Magic bytes aur size dekho.`,
    `**LIKE bade table par.** Full-text index; adhure shabd ke liye prefix.`],
  quiz:[
    {q:`Read receipts ka storage (mere ganit)?`, a:`**Per-message 500,000 rows vs last_read pointer 50 rows (50 users, 10,000 msgs).**`},
    {q:`FTS vs LIKE (ek word, 2 lakh rows)?`, a:`**~0.11 ms (GIN) vs ~34 ms (LIKE).**`}],
  recap:`Notice board analogy, file upload, seekh, read receipts, pointer, search, do shabd, FTS seema, reactions, Elasticsearch, nahi chalaya, galtiyan.`,
  can:[`Upload ki suraksha ke kuch kadam bata sakte ho.`, `Read receipts aur search ke tradeoff samjha sakte ho.`]},

{ i:8, icon:'tag', title:'Capstone 3: Full-Stack E-commerce — Next.js + Stripe + PostgreSQL + Algolia Search',
  hook:`Capstone 3: e-commerce. **Next.js, Stripe, Algolia maine nahi chalaye** (algoliasearch npm latest 5.65.0, stripe 23.2.0, next 16.4.6; aaj padhe). Is project ki sabse khatarnak jagah maine asli Postgres par test ki: **100 stock par 200 khareed ki koshish: naive "padho phir likho" ne 200 orders confirm kiye (stock 100 tha), atomic UPDATE ne 100.** Aur search, webhook idempotency pichhle pages me.`,
  points:[
    `**Analogy:** dukaan: maal ka hisaab, bikri ka bill, aur graahak ko dhundhne ki suvidha.`,
    `**Stack (syllabus):** Next.js + Stripe + PostgreSQL + Algolia.`,
    `**Versions (npm, aaj):** algoliasearch 5.65.0, stripe 23.2.0, next 16.4.6. **Maine inhe chalaya nahi.**`,
    `**Sabse khatarnak: overselling (asli):** 100 stock, 20 threads x 10 = 200 attempts. Naive: **200 orders confirmed (teen trial: 200, 200, 200), stock bacha 79, 85, 86** (ghalat: 100 se 0 hona chahiye tha).`,
    `**Atomic fix (asli):** update products set stock=stock-1 where id=1 and stock>=1: **sirf 100 safal, stock 0.**`,
    `**Seekh:** check aur update ek hi SQL me. Python/Node me "pehle padho, phir likho" race deta.`,
    `**Order aur payment:** webhook se order paid (pichhle pages ki idempotency); redirect page par bharosa nahi.`,
    `**Search:** Algolia (agla chapter-page) ya Postgres FTS (maine FTS chalaya).`,
    `**Scope (meri rai):** catalog -> cart -> checkout -> order; fir search; fir inventory.`,
    `**Test mode:** Stripe test keys, nakli cards (verify karo docs).`,
    `**Nahi chalaya:** Next.js, Stripe, Algolia, deploy, tax/shipping. **Verify karo.**`,
    `**Galtiyan:** (1) **Stock par check-then-update.** (2) **Payment redirect par order paid maanna.** (3) **Secrets git me.** (4) **Ek saath sab features.** (5) **Mere Postgres test ko poore e-commerce ka saboot maan lena.**`
  ],
  code:{demo:false, src:`# Real: Postgres 16, 20 threads x 10 attempts = 200 purchases on stock 100
# naive (select stock; then update stock=<read-1>): 3 trials -> 200 orders confirmed, stock left 79 / 85 / 86
# atomic: update products set stock = stock - 1 where id = 1 and stock >= 1  -> 100 succeeded, stock 0
# versions (npm today): algoliasearch 5.65.0, stripe 23.2.0, next 16.4.6 ; Next.js/Stripe/Algolia NOT run`, note:NOTE},
  mistakes:[
    `**Stock par "padho phir likho".** Mere test me 100 stock par 200 orders.`,
    `**Redirect page par order paid maanna.** Webhook ka intezaar.`],
  quiz:[
    {q:`Overselling ka mera test?`, a:`**Naive: 100 stock par 200 orders confirm; atomic UPDATE: 100.**`},
    {q:`Fix kya?`, a:`**Ek hi SQL me check aur update (stock>=1 par).**`}],
  recap:`Dukaan analogy, stack, versions, overselling, atomic fix, seekh, order/payment, search, scope, test mode, nahi chalaya, galtiyan.`,
  can:[`Overselling race samjha sakte ho.`, `Atomic update se theek kar sakte ho.`]},

{ i:9, icon:'package', title:'Feature: Product catalog, cart, checkout, order management, inventory',
  hook:`Catalog se inventory tak ek chain hai; maine sirf inventory ki chain ka sabse kamzor kadi test ki (asli, Postgres 16). **Naive "stock padho, phir stock-1 likho": 20 threads x 10 attempts ne 100 stock par 200 orders confirm kiye aur 3 trial me stock 79, 85, 86 bacha. Atomic "update ... where stock>=1": 200 koshishon me 100 safal, stock 0.** Cart, checkout, order management ke code maine nahi chalaye.`,
  points:[
    `**Analogy:** godown ka register: ek hi samay do dukaandar ek hi gaddi uthayein to hisaab bigad jaata.`,
    `**Catalog (theory):** products table (id, name, price, stock); category/facets. **Chalaya nahi.**`,
    `**Cart (theory):** kheenchne wali list: login wale ke liye DB, anjaan ke liye cookie/local. **Chalaya nahi.**`,
    `**Checkout (theory):** order banana + stock kam + payment; ek transaction me. **Poora flow nahi chalaya.**`,
    `**Inventory race (asli):** naive me 200 orders / 100 stock (3 trials me stock bacha 79, 85, 86): lost updates + overselling.`,
    `**Atomic update (asli):** where stock>=1 se 200 attempts me 100 safal (rowcount 1), baaki 0, stock 0.`,
    `**Reservation (theory):** cart me daalte hi stock kuch der rok dena (hold) aur timeout; maine nahi chalaya.`,
    `**Order states:** pending -> paid -> shipped -> delivered/cancelled; har badlav audit log me (pichhle page).`,
    `**Payment fail:** stock wapas (compensation); **maine ye nahi chalaya.**`,
    `**Idempotency:** same order dobara na bane (pichhle chapter-page ka webhook idempotency, asli).`,
    `**Nahi chalaya:** cart, checkout, reservation, refunds. **Verify karo.**`,
    `**Galtiyan:** (1) **Check-then-update.** (2) **Payment ke baad stock kam (ya kabhi nahi).** (3) **Order states ka record nahi.** (4) **Duplicate order.** (5) **Mere ek-table test ko poore catalog ka saboot maan lena.**`
  ],
  code:{demo:false, src:`-- Real Postgres 16, stock 100, 20 threads x 10 attempts
-- naive:  select stock ...; update products set stock = <stock-1> ...   -> 200 confirmed, stock left 79 / 85 / 86
-- atomic: update products set stock = stock - 1 where id = 1 and stock >= 1;   -> 100 rowcount=1, stock 0
-- cart, checkout, reservation, refunds: NOT run`, note:NOTE},
  mistakes:[
    `**Check-then-update stock.** Atomic UPDATE use karo.`,
    `**Order states ka record na rakhna.** Audit log me likho.`],
  quiz:[
    {q:`Mere atomic update ka nateeja?`, a:`**200 koshish me 100 safal, stock 0.**`},
    {q:`Naive me kya galat hua?`, a:`**100 stock par 200 orders confirm; stock 79-86 bacha (lost updates).**`}],
  recap:`Godown analogy, catalog, cart, checkout, race, atomic, reservation, states, payment fail, idempotency, nahi chalaya, galtiyan.`,
  can:[`Inventory race ko test kar sakte ho.`, `Order states ka plan bana sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));

// Stage 2.5 · Chapter c2-5-4 · topics 12-15
module.exports = [
{ i:12, slug:'gst-invoices-reconciliation-basics-indian-businesses', icon:'calc', title:'GST invoices and reconciliation basics for Indian businesses',
  hook:`Paisa aaya, **par kaam khatam nahi hua.** India me **har bikri ka GST wala invoice** banna, **sahi serial number** ke saath, aur mahine ke ant me **gateway ke settlement se apne records milana** (reconciliation), ye **businesses ka asli bojh** hai. Ye topic **tech ka pehlu** batata; **kanooni/tax ke niyam hamesha apne CA se verify karo**, main **CA nahi hoon.**`,
  points:[
    `**Seedhi baat (disclaimer):** **GST, invoice ke niyam, thresholds aur e-invoicing** badalte rehte aur **tumhare business ke prakaar** par nirbhar. **Yahan sirf engineer ka nazariya** hai: **data kaise sahi rakhein.** **Kisi bhi rate, niyam ya threshold ko CA se verify karo** (main jo number likhun use bhi).`,
    `**Invoice me aam taur par kya hota:** **seller ka naam, address, GSTIN**; **buyer ka naam, address** (B2B me **GSTIN**); **invoice number aur date**; **item ka vivaran**, **HSN/SAC code**; **taxable value (base)**, **tax ka rate aur rakam** ([[CGST + SGST]] ya [[IGST]]); **kul rakam.** **Poori zaroorat aur format verify karo** (CA/GST portal).`,
    `**CGST+SGST vs IGST:** **seller aur buyer ek hi rajya (intra-state)** to **CGST + SGST** (tax **aadha-aadha**). **Alag rajya (inter-state)** to **IGST** (poora ek). **Rajya GSTIN ke pehle 2 ank** se (state code). **Asli hisaab (Rs 499, 18% inclusive):** **base [[42288]] paise, GST [[7612]]**; **intra:** CGST [[3806]] + SGST [[3806]]; **inter:** IGST [[7612]]. **Rs 999 inter-state:** base 84661, IGST 15239 (asli me chalaya).`,
    `**Inclusive vs exclusive:** **Price "tax ke saath" (inclusive)** ho to **base = total / 1.18**, **GST = total - base** (rounding **ek jagah**, **GST = baaki** taaki **jod sahi**). **Exclusive** me **GST = base x 0.18**, total badhta (Rs 499 + GST = Rs 588.82: [[49900 + 8982 = 58882]]). **Grahak ko kya dikhana** pehle tay karo. **Paise integer me** (pichhla [[indian-payment-options-upi-cards-netbanking-wallets-emi]]).`,
    `**Invoice number ke niyam (verify karo):** **unique, kram se (serial)**, **vitt-varsh (FY: April-March) ke hisaab se** ([[26-27]]), aur **length ki seema** (GST niyam me aam taur par **16 akshar tak**, [[A-Z, 0-9, / ,-]]; **verify karo**). **Mera namuna:** [[INV/26-27/00001]] (**15 akshar**). Asli me **nayi FY (April) par counter [[00001]] se dobara** ([[27-28]]).`,
    `**Invoice banate waqt race se bacho (asli me chalaya):** **do payments ek saath** aayen to **same number** na bane aur **beech me number chhute nahi.** **Hal:** **transaction (BEGIN IMMEDIATE)** me **counter table** ([[invoice_counters(fy, last)]]) ko **UPDATE last = last + 1**, phir wahi number. **[[invoices.orderId UNIQUE]]**: **duplicate fulfill** par **wahi invoice** (asli me dobara bulane par [[already: INV/26-27/00001]]). **Number kabhi dobara/badla nahi jaata.**`,
    `**Invoice ko record ki tarah:** **PDF ke saath DB me data** ([[base, cgst, sgst, igst, total, sellerState, buyerState, gstin]]) **bikri ke samay ka** (baad me rate/address badle to bhi **purana invoice wahi rahe**). **Jaanch:** [[base + cgst + sgst + igst = total]] (asli me **0 galat rows**). **Email se bhejo**, **user ke "billing details" (GSTIN) lekar.** **PDF generation** (pdfkit/Puppeteer) **queue me** (pichhla [[background-jobs-bullmq]]).`,
    `**Refund par:** **credit note** (invoice ke against, **apna serial**) aur **tax ka asar.** **Partial refund** par **credit note ki rakam.** **Cancel/refund invoice ko edit mat karo**, **naya credit note** banao. **Process CA se verify karo.** **E-invoicing/IRN** (bade turnover par zaroori ho sakta) **ka threshold aur tareeka CA/GST portal se**.`,
    `**Reconciliation (milan) kya hai:** **tumhare orders/payments** aur **gateway ki settlement report** ka **milan.** **Kyun:** (1) **missing payment** (gateway ne liya par tumhare yahan paid nahi: webhook chhoota). (2) **extra/galat** (tumne paid mana par gateway me nahi). (3) **amount mismatch.** (4) **refunds/disputes** ka asar. (5) **fees aur GST on fees** ke baad **bank me asli rakam.** **Roz/saptaah ka kaam.**`,
    `**Asli chhota udaharan (code ne chalaya):** orders me paid {1,2,4} aur gateway me {1,2,4,9}: **[[gateway me hai par local paid nahi: 9]]** (webhook chhoota? **jaanch**), **paid-but-not-in-gateway: kuch nahi**, **amount mismatch: kuch nahi.** **Gateway APIs/reports:** Cashfree ke SDK me [[PGFetchRecon]], [[PGFetchSettlements]], [[PGSettlementFetchRecon]] jaise methods **maujood**; Razorpay/Stripe me **settlement reports/exports** (**verify karo**). **Settlement T+? din** (gateway/plan ke hisaab; **verify**).`,
    `**Galtiyan:** (1) **Invoice number me gap/duplicate** (race, bina transaction). (2) **FY reset nahi.** (3) **Rate/address ko invoice me "live" jod dena** (purane badal jaate). (4) **Float/rounding** (jod nahi milta). (5) **Refund par credit note nahi.** (6) **Intra/inter-state galat** (buyer state na lena). (7) **Reconciliation kabhi nahi** (missing webhook ka paisa gaya). (8) **Fees aur GST on fees** ko income maan lena. (9) **CA se pooche bina** niyam gadhna. (10) **Invoice edit** karna (naya banao).`
  ],
  code:{demo:false, src:`// asli me chalaya (node:sqlite): FY-wise serial, GST split, duplicate fulfill par wahi invoice
const fy = (d) => { const y = d.getFullYear(), m = d.getMonth() + 1; const s = m >= 4 ? y : y - 1; return String(s).slice(2) + '-' + String((s + 1) % 100).padStart(2, '0'); };

function makeInvoice(orderId, totalPaise, buyerState, sellerState = '29', date = new Date()) {
  db.exec('BEGIN IMMEDIATE');                                              // race se bachne ke liye transaction
  try {
    const f = fy(date);
    db.prepare('INSERT INTO invoice_counters (fy, last) VALUES (?, 0) ON CONFLICT(fy) DO NOTHING').run(f);
    db.prepare('UPDATE invoice_counters SET last = last + 1 WHERE fy = ?').run(f);
    const n = db.prepare('SELECT last FROM invoice_counters WHERE fy = ?').get(f).last;
    const no = 'INV/' + f + '/' + String(n).padStart(5, '0');             // INV/26-27/00001  (15 akshar; 16 ki seema verify karo)
    const base = Math.round(totalPaise / 1.18), gst = totalPaise - base;   // GST = baaki, taaki jod sahi
    const intra = buyerState === sellerState;
    const cgst = intra ? Math.floor(gst / 2) : 0, sgst = intra ? gst - cgst : 0, igst = intra ? 0 : gst;
    db.prepare('INSERT INTO invoices (orderId, no, base, cgst, sgst, igst, total) VALUES (?,?,?,?,?,?,?)').run(orderId, no, base, cgst, sgst, igst, totalPaise);
    db.exec('COMMIT'); return no;
  } catch (e) { db.exec('ROLLBACK'); if (/UNIQUE/.test(e.message)) return existingInvoiceNo(orderId); throw e; }   // orderId UNIQUE: wahi invoice
}
// Natije: Rs 499 intra (29,29): base 42288, CGST 3806, SGST 3806 | Rs 999 inter (27): base 84661, IGST 15239
//         orderId 1 dobara -> wahi INV/26-27/00001 | April ke baad -> INV/27-28/00001 | base+cgst+sgst+igst = total (0 galat rows)

// Reconciliation: gateway rows ko apne paid orders se milao -> missing / extra / amount mismatch
// Cashfree SDK: PGFetchRecon, PGFetchSettlements, PGSettlementFetchRecon  (methods maujood; live nahi chalaye)`, note:`GST split, FY ka serial, transaction se unique invoice aur reconciliation ka chhota udaharan asli me chala. Tax ke niyam CA se verify karo.`},
  mistakes:[
    `**Invoice number bina transaction ke banana.** Do payments ek saath aayen to same ya chhoota hua number ban sakta; counter table ko transaction me badhao aur orderId UNIQUE rakho.`,
    `**Reconciliation kabhi na karna.** Chhoota webhook ya mismatch ka paisa mahino baad pakda jaata; roz ya saptaah gateway report ko apne orders se milao.`],
  quiz:[
    {q:`CGST+SGST aur IGST kab lagta hai?`, a:`**Seller aur buyer ek hi rajya** to CGST + SGST (aadha-aadha); **alag rajya** to IGST. Rajya GSTIN ke pehle 2 ank se. Asli hisaab: Rs 499 (18%) intra me 3806+3806, inter me 7612 IGST. Niyam CA se verify.`},
    {q:`Reconciliation kyun aur kaise?`, a:`Gateway ki settlement report aur apne paid orders ka milan: **missing payment, extra, amount mismatch**, refunds/fees ka asar. Asli udaharan me gateway me tha par local paid nahi (order 9) jisse chhoota webhook pakda jaata.`}],
  recap:`Invoice: seller/buyer GSTIN, number+date, HSN/SAC, base, CGST+SGST ya IGST, total (verify CA). Inclusive: base=total/1.18, GST=baaki, paise integer. FY-wise unique serial (16 akshar seema verify), transaction + counter table + orderId UNIQUE. Snapshot record, credit note refund par. Reconciliation: missing/extra/mismatch, settlement reports. CA se verify.`,
  can:[`Invoice ka data model aur GST split integer paise me sahi tarah bana sakte ho.`, `Payments ki reconciliation ka basic tareeka laga sakte ho.`]},

{ i:13, slug:'payments-testing-test-mode-cards-upi-ids-webhook-tunnels', icon:'check', title:'Testing — test mode, test cards and UPI test IDs, webhook testing with tunnels',
  hook:`**Asli paise se testing** koi nahi karta. Teeno gateways **test mode** dete: **nakli keys, nakli cards, nakli UPI**, jahan **sab kuch dikhta par paisa nahi katta.** Par **webhook ko local par kaise bulaayein**, jab gateway ko tumhara **localhost dikhta hi nahi?** **Tunnel** (ya CLI) se. Aur sabse bhaari testing: **"failure, duplicate, late webhook"** jaise **kharab raaste.**`,
  points:[
    `**Test mode vs live mode:** **dono ki alag keys, alag dashboard data, alag webhook secret.** Test me **nakli payments** (paisa nahi), **live me asli.** **Keys ka naam batata:** Razorpay [[rzp_test_...]] vs [[rzp_live_...]], Stripe [[sk_test_...]] vs [[sk_live_...]] ([[pk_test_...]]). **Env se load**, **galti se live key test code me nahi** (CI me alag secrets).`,
    `**Test cards/UPI (verify karo, badalte rehte):** **Stripe:** [[4242 4242 4242 4242]] (safal), alag numbers **decline, 3DS, insufficient funds** ke liye; **kisi bhi future expiry aur CVC** (Stripe docs "Testing" page). **Razorpay:** test card/UPI/netbanking ke **docs me diye credentials**; UPI me aam taur par **safal/fail ke liye alag test VPA** ([[success@razorpay]], [[failure@razorpay]] jaise; **verify karo**). **Cashfree:** sandbox ke **test cards aur UPI** docs me. **Mere sandbox me gateways tak nahi pahunch** paaya, to **ye maine chalaye nahi.**`,
    `**Kya-kya paths test karo (checklist):** (1) **Safal payment** (card, UPI). (2) **Failed/declined.** (3) **User ne band kar diya** (cancel/dropped). (4) **3DS/OTP fail/timeout.** (5) **Pending se safal** (der se). (6) **Duplicate webhook.** (7) **Webhook pehle, callback baad me** (ya ulta). (8) **Galat signature.** (9) **Galat amount.** (10) **Refund** (full/partial). (11) **Dispute event.** (12) **Subscription renewal fail.** **Har ek par DB aur access ka haal jaancho.**`,
    `**Local webhook ka masla:** gateway **internet se** tumhare URL ko call karta; **[[localhost:3000]] bahar se nahi dikhta.** **Tunnel** (ngrok, Cloudflare Tunnel [[cloudflared]], localtunnel) **ek public https URL** deta jo **tumhare localhost tak** pahunchata. **Dashboard me** webhook URL = [[https://abc123.ngrok-free.app/webhooks/razorpay]]. **Dhyan:** URL **har baar badal** sakta (free), **webhook secret test wala**, aur **tunnel kisi ko bhi tumhare local tak pahunchne** deta: **signature verify zaroori**, kaam khatam hone par **band karo.** **Maine tunnel nahi chalaya; verify karo.**`,
    `**Stripe CLI:** [[stripe listen --forward-to localhost:3000/webhooks/stripe]] **tunnel ke bina** events local par forward karta aur **ek whsec_... secret** deta (use **env me**); [[stripe trigger payment_intent.succeeded]] se **nakli events** bhejo. **Verify karo** (CLI maine nahi chalaya). **Razorpay/Cashfree** ke dashboard me **test webhook/event** bhejne ke option hote (**verify**).`,
    `**Bina gateway ke apne tests (asli me kiya, sabse kaam ka):** **khud signed payload banao** aur **apne endpoint par POST** karo. **Stripe:** [[stripe.webhooks.generateTestHeaderString({ payload, secret })]] (asli me chalaya: sahi header se [[constructEvent]] pass). **Razorpay/Cashfree:** **wahi HMAC** ([[crypto.createHmac('sha256', secret).update(body)]]) se. **Isse CI me bhi** payments ke raste test hote, **bina internet ya gateway ke.**`,
    `**Apne payment code ke automated tests:** **supertest** se endpoints (pichhla [[supertest-express-integration-tests]]), **test DB** (in-memory SQLite/testcontainers; pichhla [[test-database-sqlite-testcontainers]]), **gateway ko fake adapter se** (pichhla [[razorpay-vs-cashfree-vs-stripe-fees-features-onboarding]] ka **PaymentProvider interface** isi ke liye). **Asli test list (maine chalaya):** price client se nahi, wahi key dobara -> 1 order, galat signature 400, galat amount fulfill nahi, 1 callback + 3 webhook = 1 fulfillment, access 402/200, fake verify 400, refund ki seema.`,
    `**Race/duplicate test kaise:** [[Promise.all]] se **kai parallel requests** (webhook x3 + callback). **Check:** **fulfilled ginti = 1**, **entitlements = 1**, **invoices = 1.** **Asli DB (Postgres) par** bhi chalao (SQLite sync hai, **sach race** wahin dikhti). **Chaos:** webhook **handler me beech me crash** daal kar dekho ki **retry par sahi** ho (transaction wala hissa).`,
    `**Galtiyan:** (1) **Sirf happy path** test. (2) **Test aur live keys mix** (test webhook secret live par). (3) **Tunnel ka URL purana** (webhook fail). (4) **Local par signature verify band** karke test (production me bhi band chhoot gaya!). (5) **Gateway ke live calls tests me** (dheema, flaky, paisa). (6) **Race ka test nahi.** (7) **Live mode par pehli baar test** ("sirf Rs 1 se"). (8) **Webhook logs na dekhna** (gateway dashboard me delivery attempts dikhte). (9) **Test data live DB me.**`
  ],
  code:{demo:false, src:`// 1) Stripe: apna signed webhook banakar apne endpoint ko bhejo (asli me chalaya, stripe v23)
const payload = JSON.stringify({ id: 'evt_123', type: 'checkout.session.completed',
  data: { object: { id: 'cs_1', payment_status: 'paid', amount_total: 49900, metadata: { orderId: '7' } } } });
const header = stripe.webhooks.generateTestHeaderString({ payload, secret: 'whsec_test_secret' });
await fetch('http://localhost:3000/webhooks/stripe', { method: 'POST', headers: { 'stripe-signature': header, 'content-type': 'application/json' }, body: payload });

// 2) Razorpay-style: wahi HMAC haath se
const sig = crypto.createHmac('sha256', WH_SECRET).update(payload).digest('hex');
await fetch(url, { method: 'POST', headers: { 'x-razorpay-signature': sig, 'x-razorpay-event-id': 'evt_9' }, body: payload });

// 3) Race / duplicate (asli me): 1 callback + 3 webhook ek saath
const res = await Promise.all([ post('/payments/verify', cb), sendWh(b), sendWh(b), sendWh(b) ]);
// -> fulfilled 1, entitlements 1, duplicates 2

# Local webhook (verify karo; maine nahi chalaya):
#   stripe listen --forward-to localhost:3000/webhooks/stripe        # tunnel ke bina, whsec_ deta
#   ngrok http 3000   ->  https://abc123.ngrok-free.app/webhooks/razorpay   (dashboard me daalo)
# Test cards/UPI: Stripe 4242 4242 4242 4242 ; Razorpay/Cashfree docs ke test credentials   (verify)`, note:`Signed webhook khud banakar apne endpoint ka test, aur parallel requests se race ka test. Tunnel, Stripe CLI aur test cards verify karo, maine yahan nahi chalaye.`},
  mistakes:[
    `**Test aur live keys ya webhook secrets mila dena.** Live par test secret se signature fail ya test keys se asli payment nahi; env alag rakho aur CI me alag secrets do.`,
    `**Sirf happy path test karna.** Asli bug duplicate, late, failed aur galat amount me chhupte; checklist ke saare raaste aur parallel race test karo.`],
  quiz:[
    {q:`Local par webhook kaise test karein?`, a:`**Tunnel** (ngrok/cloudflared) se public https URL dashboard me daalo, ya **Stripe CLI** ([[stripe listen --forward-to]]). Aur **khud signed payload** banakar apne endpoint par POST (asli me Stripe generateTestHeaderString, Razorpay wahi HMAC).`},
    {q:`Payments ke tests me kaun se raste zaroor jaanchne chahiye?`, a:`Safal, failed, dropped, pending->safal, **duplicate webhook**, webhook/callback ka ulta kram, **galat signature/amount**, refund, dispute, renewal fail; aur **parallel race** (fulfilled = 1).`}],
  recap:`Test vs live: alag keys/secrets/data. Test cards/UPI docs me (verify). Checklist: safal, fail, dropped, pending, duplicate, ulta kram, galat sig/amount, refund, dispute, renewal. Local webhook: tunnel/Stripe CLI (verify). Khud signed payload (generateTestHeaderString, HMAC), supertest + test DB + fake provider, Promise.all race. Live par pehli baar test nahi.`,
  can:[`Test mode aur test credentials ke saath payments ke saare raste jaanch sakte ho.`, `Signed webhook aur parallel race test khud likh sakte ho.`]},

{ i:14, slug:'build-checkout-flow-order-verify-webhook-status-page', icon:'book', title:'Build: a checkout flow with order creation, payment verification, webhook handler and order status page',
  hook:`Ab **poora checkout** banate hain: **order banao -> payment kholo -> verify karo -> webhook se pakka karo -> status page.** Jaise **ghar ka naksha** pichhle topics ne diya, aaj **deewarein khadi karte hain.** Is project ka **dil** wahi **teen guard** hain: **price server se, signature+amount verify, idempotent fulfill.** Aur **status page** jo **sach DB se** batata, browser ki baat se nahi.`,
  points:[
    `**Kya banana hai:** **Node course bechna** (Rs 499). **Backend (Express 5 + SQLite/Postgres):** [[POST /orders]], [[POST /payments/verify]] (callback), [[POST /webhooks/razorpay]], [[GET /orders/:id]] (status), [[GET /course/:planId]] (access). **Frontend:** "Buy" button, Checkout, **status page** jo poll kare. **Gateway:** Razorpay (kisi ka bhi adapter; **PaymentProvider** interface). **Asli me local par (gateway ke bina, nakli signature se) poora chalaya.**`,
    `**Step 1 — Tables:** [[plans(id, amount)]] (paise), [[orders(id, userId, planId, amount, status, gatewayOrderId UNIQUE, paymentId, idemKey UNIQUE, refunded)]], [[webhook_events(eventId PRIMARY KEY)]], [[entitlements(userId, planId, orderId UNIQUE)]], [[invoices(...)]] (pichhla topic). **Amount sirf paise integer.** **Status:** [[created -> paid]] ([[failed/expired]], [[refunded]]).`,
    `**Step 2 — Order banana:** [[POST /orders]] body me sirf [[{ planId }]] (**amount nahi**), header [[Idempotency-Key]]. Server: **plan se price**, **order row ([[created]])**, gateway par order (**asli me** [[rzp.orders.create]]; demo me nakli id), jawab me [[{ orderId, gatewayOrderId, amount }]]. **Asli:** client ne [[amount: 1]] bheja, **server ne 49900.** **Wahi key dobara = [[reused: true]]**, row 1.`,
    `**Step 3 — Client (Checkout):** [[new Razorpay({ key, order_id, amount, handler })]].open(); handler ka response [[POST /payments/verify]] par. **Button ko pending me disable.** **Idempotency-Key checkout page par ek baar** ([[crypto.randomUUID()]]), **retry par wahi.**`,
    `**Step 4 — Verify (callback):** **HMAC (order|payment, key_secret)** milao; **galat to 400.** Phir **[[fulfill(order, payment, paidAmount)]]**: **amount milao**, [[UPDATE ... WHERE status='created']] ([[changes==0]] to ruk), **entitlement insert**, (**invoice banao**). **Asli:** fake payment id par **400**; galat amount par **fulfill nahi.**`,
    `**Step 5 — Webhook:** [[express.raw]] route **json se pehle**, **signature verify**, **event id INSERT OR IGNORE** (duplicate to 200 + kuch nahi), [[payment.captured]] par **wahi fulfill**, jaldi 200. **Asli:** **galat signature 400**; **1 callback + 3 webhook ek saath = fulfilled 1, entitlements 1.** **Production: event insert + fulfill ek transaction.**`,
    `**Step 6 — Status page (sach DB se):** payment ke baad browser **[[/order/:id]]** par aata. **Page "payment confirm ho raha hai" dikhaye** aur **har 2 second [[GET /orders/:id]]** poll kare ([[status]]: [[created]] / [[paid]] / [[failed]]), **60 second tak.** **[[paid]]** par "course khul gaya" + link; **timeout** par "**thodi der me check karein; paisa kata to email aayega**" (**webhook baad me bhi** access dega). **Page URL par paid nahi maanta**, **sirf DB status.**`,
    `**Step 7 — Access aur jaanch:** [[GET /course/node-course]] **entitlement par**; **payment se pehle 402, baad me 200, doosre user ko 402** (asli me chalaya). **Jaanch ki list (kar ke dekho):** price client se nahi, double click = 1 order, galat signature 400, galat amount rok, duplicate webhook rok, race = 1 fulfillment, fake verify 400, refund ki seema (20000 ok, 40000 mana), status page poll.`,
    `**Galtiyan (is project me jo hoti):** (1) **Amount client se.** (2) **Sirf callback**, webhook nahi. (3) **Dedupe/conditional update nahi.** (4) **Status page URL par "paid".** (5) **Webhook raw body nahi.** (6) **Secret frontend me.** (7) **Order expiry nahi** (purane created). (8) **Test/live keys mix.** (9) **Invoice/refund/logs bhoolna.** (10) **Poora ek saath** likhna (pehle order, phir verify, phir webhook).`
  ],
  code:{demo:false, src:`// Server ka dil (payapp.mjs me asli me chalaya) - teen guard
// 1) PRICE server se
const plan = db.prepare('SELECT * FROM plans WHERE id = ?').get(req.body.planId);      // client ka amount andekha

// 2) VERIFY: signature + amount
const expected = crypto.createHmac('sha256', KEY_SECRET).update(o + '|' + p).digest('hex');
if (s !== expected) return res.status(400).end();
if (order.amount !== paidAmount) return false;                                         // amount milao

// 3) IDEMPOTENT fulfill (callback aur webhook dono yahi)
const r = db.prepare("UPDATE orders SET status='paid', paymentId=? WHERE id=? AND status='created'").run(paymentId, order.id);
if (r.changes === 0) return false;                                                     // pehle hi paid
db.prepare('INSERT INTO entitlements (userId, planId, orderId) VALUES (?, ?, ?)').run(order.userId, order.planId, order.id);   // orderId UNIQUE

// Status page (client) - sach DB se, URL se nahi
async function waitForPaid(orderId) {
  for (let i = 0; i < 30; i++) {                                    // 30 x 2s = 60s
    const { status } = await (await fetch('/orders/' + orderId)).json();
    if (status === 'paid') return 'paid';
    if (status === 'failed' || status === 'expired') return status;
    await new Promise((r) => setTimeout(r, 2000));
  }
  return 'pending';                                                 // "thodi der me check karein; webhook baad me bhi access dega"
}
// Asli natije: amount:1 -> 49900 | same key -> reused | galat sig 400 | galat amount fulfill nahi | race -> fulfilled 1
//   /course: pehle 402, baad 200, doosra user 402 | fake verify 400 | refund 20000 ok, 40000 mana`, note:`Teen guard (price server se, signature+amount verify, idempotent fulfill) aur sach DB se batane wala status page. Server wala hissa asli me nakli signature se chalaya; live gateway nahi.`},
  mistakes:[
    `**Status page ko URL ya client ke success flag se paid dikhana.** Koi bhi URL kholkar access ka bharam de sakta; page server ke order status ko poll kare aur access entitlement se mile.`,
    `**Poora checkout ek saath likhna aur ek-ek raasta test na karna.** Bug dhundhna mushkil hota; pehle order, phir verify, phir webhook, har ek par curl/test chalao.`],
  quiz:[
    {q:`Checkout flow ke teen mukhya guard?`, a:`**(1) Price server ke DB se**, **(2) signature + amount verify**, **(3) idempotent fulfill** (conditional update + entitlement UNIQUE + webhook event-id dedupe). Inhi se client par bharosa nahi karna pada.`},
    {q:`Status page payment ke baad kaise kaam kare?`, a:`"Confirm ho raha hai" dikhaye aur **har 2s server se [[GET /orders/:id]]** poll kare (60s tak); [[paid]] par course link, timeout par "baad me check/email". **Sach DB ka status**, URL ka nahi; webhook baad me bhi access de deta.`}],
  recap:`Checkout: tables (paise), POST /orders (price server se + idempotency), Checkout client, verify (HMAC + amount), webhook (raw, signature, event-id dedupe), idempotent fulfill, status page poll, access entitlement se. Asli test: amount:1 ignore, double click 1 order, galat sig/amount rok, race = 1, access 402/200, refund seema. Production: transaction, expiry, invoice, logs.`,
  can:[`Order se verify, webhook aur status page tak ka poora checkout surakshit tarah bana sakte ho.`, `Har raaste ko curl ya test se jaanch kar dikha sakte ho.`]},

{ i:15, slug:'project-paid-course-subscription-system', icon:'target', title:'Project: a paid-course or subscription system — plans, checkout, webhooks, access control, invoices',
  hook:`Pichhle topic me **ek kharid** thi. Ab **poora vyapaar**: **kai plans** (ek baar ke course, mahine ka subscription), **checkout**, **webhooks**, **access control** (kaun kya dekh sakta), **GST invoices**, **refund**, aur **admin.** Ye **ek asli mini-business ka dhaancha** hai. **Yahan pehle ke saare topics mil kar kaam karte**; isliye ye **portfolio ka sabse achha project** hai.`,
  points:[
    `**Product ka naksha:** **Plans:** [[course:node-basics]] (ek baar, Rs 499), [[course:fullstack]] (ek baar, Rs 1999), [[sub:pro-monthly]] (Rs 999/mahina). **User:** signup/login (pichhle Unit ki auth), **plan chunna**, **pay**, **access**, **invoice download**, **refund request.** **Admin:** orders, refunds, reconciliation, users ka access. **Ye feature-list pehle likho**, phir database.`,
    `**Data model (gateway-neutral):** [[users]], [[plans(id, kind: 'one_time'|'subscription', amount, providerPlanId)]], [[orders(... , provider, providerOrderId, status)]], [[payments(orderId, provider, providerPaymentId, amount, status)]], [[subscriptions(userId, planId, providerSubId UNIQUE, status, currentPeriodEnd, cancelAtPeriodEnd)]], [[entitlements(userId, resource, source, validUntil NULL)]], [[invoices]], [[refunds]], [[webhook_events]]. **Alag kya:** **order (kharid ka irada)** vs **payment (asli paisa)** vs **entitlement (access)**. **Entitlement hi access ka sach.**`,
    `**Entitlement ka vichaar (zaroori):** **access kisi ek table par nahi, ek "haq" ki table par.** **One-time course:** [[validUntil = NULL]] (hamesha). **Subscription:** [[validUntil = currentPeriodEnd (+grace)]], **renewal par badhta.** **Refund/cancel/dispute:** **entitlement revoke/expire.** **Access check:** [[SELECT 1 FROM entitlements WHERE userId=? AND resource=? AND (validUntil IS NULL OR validUntil > now)]]. **Ek hi function** [[hasAccess(user, resource)]], **har route/middleware me wahi.**`,
    `**Checkout (dono prakaar):** **one-time:** pichhle topic ka flow (order -> verify -> webhook -> fulfill). **Subscription:** **gateway ka Subscriptions** (Razorpay subscription/Stripe Billing/Cashfree Subs; **live maine nahi chalaya, verify karo**): **plan se subscription banao**, user **mandate/authentication** kare, **webhooks** se status. **Dono me** apna **PaymentProvider adapter** (pichhla gateway topic).`,
    `**Webhooks ka ek router:** [[/webhooks/:provider]]; **signature verify (provider-wise)**, **event id dedupe**, **queue me daalo** (BullMQ; jaldi 200), **worker handle karta:** [[payment.captured -> fulfillOrder]], [[subscription.charged -> extendEntitlement + invoice]], [[payment.failed/past_due -> notify]], [[refund.processed -> revoke + creditNote]], [[dispute.created -> alert admin]]. **Har handler idempotent.** Pichhla [[payment-webhooks-signature-retries-idempotency]].`,
    `**Access control (backend):** [[requireAccess('course:fullstack')]] middleware: **login + entitlement.** **Video/file** ke liye **signed/temporary URL** (pichhla presigned URL topic; agle chapter me file uploads) taaki **link share na ho.** **Free preview** alag. **Frontend ka "locked" UI sirf sajawat**; **asli guard server par.** **Rate limit** aur **concurrent device** ka niyam (zaroorat par).`,
    `**Invoices aur tax:** **fulfill ke saath** (queue me) **invoice**: **FY-wise unique serial**, **GST split** (buyer state), **PDF + email.** **Subscription ke har cycle par naya invoice.** **Refund par credit note.** (Pichhla [[gst-invoices-reconciliation-basics-indian-businesses]]; **CA se verify.**) **Asli me chalaya:** invoice numbers, split, duplicate fulfill par wahi invoice.`,
    `**Admin aur operations:** **orders list/filter**, **refund button** (**role + audit log**; **total <= paid**), **webhook delivery log** (kya aaya, kya fail), **reconciliation report** (gateway vs DB; missing/extra), **stuck orders** (created bahut der se) ki list/expiry, **alerts** (webhook fail spike, payment error rate: pichhla Observability chapter ki **metrics: [[payments_total{status}]], [[webhook_failures_total]]**). **Sentry** me payment errors.`,
    `**Security aur final checklist:** **price server se**; **signature + amount**; **idempotent (key, UNIQUE, conditional update)**; **raw body**; **secrets env**; **card data kabhi nahi**; **admin MFA**; **rate limit**; **logs me PII nahi**; **tests (race, duplicate, galat amount)**; **test mode me poora, phir live me Rs 1 nahi balki chhoti asli payment ke saath dhyan se**; **refund policy aur terms page**; **README me flow.** **Interview me:** "**kabhi do baar charge ya bina payment access nahi**" ka jawab (agle do topic) isi dhaanche se.`
  ],
  code:{demo:false, src:`// Entitlement: access ka sach (ek hi function sab jagah)
function hasAccess(userId, resource, now = Date.now()) {
  return !!db.prepare(
    'SELECT 1 FROM entitlements WHERE userId = ? AND resource = ? AND (validUntil IS NULL OR validUntil > ?)'
  ).get(userId, resource, now);
}
const requireAccess = (resource) => (req, res, next) =>
  hasAccess(req.user.id, resource) ? next() : res.status(402).json({ error: 'payment chahiye' });

app.get('/courses/fullstack/video/:id', requireAuth, requireAccess('course:fullstack'), serveSignedVideoUrl);

// Webhook router -> queue -> idempotent handlers (idea)
app.post('/webhooks/:provider', express.raw({ type: '*/*' }), async (req, res) => {
  const evt = await providers[req.params.provider].parseAndVerify(req.body, req.headers);   // signature, raw body
  if (!markEventOnce(evt.id)) return res.json({ ok: true, duplicate: true });                // event-id dedupe
  await queue.add(evt.type, evt);                                                           // jaldi 200
  res.json({ ok: true });
});
// worker: payment.captured -> fulfillOrder (conditional update + entitlement UNIQUE + invoice)
//         subscription.charged -> entitlement.validUntil = currentPeriodEnd, invoice
//         payment.failed -> past_due + notify | refund.processed -> revoke + credit note | dispute -> alert admin

// Asli me chalaya (payapp + invoice demo): access 402/200, race = 1 fulfillment, invoice unique/FY-wise, refund seema.
// Subscriptions/gateway/queue wale hisse yahan chalaye nahi (verify).`, note:`Entitlement ke zariye ek hi jagah access, webhook router queue ke saath, aur invoices. Core guards asli me chale; gateway subscriptions aur queue ka hissa design hai.`},
  mistakes:[
    `**Access ko order ya subscription table se jagah-jagah alag tarah check karna.** Refund ya cancel par kuch jagah bandh hota kuch jagah nahi; ek entitlement table aur ek hasAccess function rakho.`,
    `**Sirf frontend me "locked" UI par bharosa karna.** URL ya API seedha kholkar content mil jaata; server par requireAccess middleware aur video ke liye signed URL lagao.`],
  quiz:[
    {q:`Entitlement ka vichaar kya hai aur fayda?`, a:`Access ek alag **"haq" ki table** (userId, resource, validUntil). One-time me NULL, subscription me currentPeriodEnd; refund/cancel par revoke. **Ek hasAccess function** se har jagah wahi niyam.`},
    {q:`Is project me webhook ka kaam kaise baanta hai?`, a:`Ek router: **signature verify + event-id dedupe + queue me daal kar jaldi 200**; worker ke idempotent handlers (captured -> fulfill, subscription.charged -> extend + invoice, failed -> past_due, refund -> revoke + credit note, dispute -> alert).`}],
  recap:`Paid-course/subscription: plans (one_time/subscription), orders/payments/subscriptions/entitlements/invoices/refunds/webhook_events. Entitlement = access ka sach, ek hasAccess. Checkout dono prakaar (PaymentProvider adapters). Webhook router -> queue -> idempotent handlers. Server-side access + signed URLs. GST invoices, admin (refund, reconciliation, stuck orders), metrics/alerts. Security aur tests ka checklist.`,
  can:[`Course ya subscription system ka poora dhaancha (plans, checkout, webhooks, access, invoices) design kar sakte ho.`, `Entitlement model se access control ek jagah rakh sakte ho.`]},
];

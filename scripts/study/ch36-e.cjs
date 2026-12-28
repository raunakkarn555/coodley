// Stage 2.5 · Chapter c2-5-4 · topics 16-17 (interviews)
module.exports = [
{ i:16, slug:'interview-never-charged-twice-or-access-without-payment', icon:'help', title:'Interview: How do you make sure a user is never charged twice or given access without payment?',
  hook:`Ye **payments ka sabse pasandida interview sawal** hai. Jawab **ek line ka nahi**, **teen parton ka** hai: **duplicate rokna**, **bina payment access rokna**, aur **gadbad pakadna.** Jo **har part ke peeche ka "kyun"** bata de, wahi **asli kaam jaanta** hai.`,
  points:[
    `**Pehle sawal ko todo:** do alag darr: (A) **user se do baar paisa kata** (double charge). (B) **bina paisa diye access mil gaya.** (C) **paisa kata par access nahi mila** (teesra, bonus). **Interviewer ko dikhao ki tum teeno sochte ho.** Phir **mool niyam:** **server hi sach ka maalik**, **client par bharosa nahi.**`,
    `**(A1) Double charge rokna: idempotency key.** **Checkout page par ek [[Idempotency-Key]]**, **order banate waqt DB me [[UNIQUE]]**, **wahi key dobara = wahi order** (asli me [[reused:true]], row 1). **Double click, retry, network timeout** sab isi se bachte. **Gateway par bhi** (Stripe ka idempotency header; verify) jahan ho.`,
    `**(A2) Ek order par ek hi payment:** **order ki status [[created -> paid]]** conditional update ([[WHERE status='created']]); **UI me button disable**; **purane unpaid order par naya payment link** nahi balki **wahi order** (ya expire). **Gateway side:** ek order par **kai attempts** ho sakte par **capture ek hi**; **doosra capture hua to auto-refund/alert** (reconciliation pakadti).`,
    `**(B1) Bina payment access rokna: signature + amount verify.** **Callback ko sach mat maano**: **HMAC signature** (asli me galat sig **400**), **amount milao** (galat amount par fulfill nahi), **status [[paid/captured]]** hi maano. **Fake "success" URL** ya **nakli verify call** access nahi deta (asli me **fake verify 400**).`,
    `**(B2) Access entitlement se, server par:** **access order/URL se nahi, [[entitlements]] table se**; **[[hasAccess]] ek jagah**; **frontend sirf sajawat.** **Payment se pehle 402, baad me 200, doosre user 402** (asli me). **Refund/dispute par revoke.** **Webhook se access** (callback chhoota to bhi).`,
    `**(C) Idempotent fulfill, race ke saamne:** **callback + 3 webhooks ek saath = fulfilled 1, entitlements 1** (asli me). **Teen layer:** (1) **webhook event-id PRIMARY KEY dedupe**, (2) **conditional UPDATE (changes==0 to ruk)**, (3) **entitlement/invoice par UNIQUE(orderId).** **Ek layer chuke to doosri pakde.** **Fulfill ek transaction me** (aadha na ho).`,
    `**Kyun sirf ek layer kaafi nahi:** **idempotency key** sirf **client ke dobara bhejne** ko rokta; **webhook retry** alag raasta. **UNIQUE constraint** DB ka **aakhri takiya**: **code ka bug ya race bhi** DB nahi todne deta. **"Belt and suspenders."**`,
    `**Gadbad pakadna aur sudharna:** **reconciliation** (gateway vs DB: missing/extra), **alerts** (webhook fail, amount mismatch ki ginti), **logs me orderId/paymentId** (secrets nahi), **admin refund** (galat double charge par). **Kabhi bhi lage ki double charge hua**, **refund** aur **user ko email.** **Sach ye: 100% rokna mushkil**, isliye **pakadna + sudharna** bhi.`,
    `**Interview me kaise bolo (30-60 second):** "**Teen darr alag: double charge, bina paid access, paid par access nahi. Server source of truth. Idempotency key + UNIQUE se duplicate; signature + amount se verify; entitlement se access; webhook ko event-id dedupe + conditional update + UNIQUE entitlement se idempotent banata hoon; aur reconciliation se bacha hua pakadta hoon.**" **Follow-up:** "**Postgres me race?**" -> **UNIQUE + catch, ya SELECT FOR UPDATE.**`,
    `**Galtiyan (jawab me):** (1) **"Frontend me button disable"** hi bolna. (2) **Callback par bharosa.** (3) **Amount client se.** (4) **Sirf ek layer.** (5) **Webhook ka zikr nahi.** (6) **Idempotency ko sirf "retry safe" kehna** (UNIQUE ka zikr nahi). (7) **Reconciliation bhool jaana.** (8) **"100% guarantee" bolna** (sach nahi).`
  ],
  code:{demo:false, src:`// Teen layer ka sar (payapp.mjs me asli me chalaya)

// Layer 0: client retry -> wahi order (Idempotency-Key UNIQUE)
const dup = db.prepare('SELECT * FROM orders WHERE idemKey = ?').get(key);
if (dup) return res.json({ ...dup, reused: true });

// Layer 1: webhook dedupe (event id PRIMARY KEY)
const ins = db.prepare('INSERT OR IGNORE INTO webhook_events (eventId) VALUES (?)').run(evt.id);
if (ins.changes === 0) return res.json({ ok: true, duplicate: true });

// Layer 2: conditional update (ek hi jeet-ta)
const r = db.prepare("UPDATE orders SET status='paid' WHERE id=? AND status='created'").run(order.id);
if (r.changes === 0) return;

// Layer 3: DB ka aakhri takiya (entitlements.orderId UNIQUE)
db.prepare('INSERT INTO entitlements (userId, planId, orderId) VALUES (?,?,?)').run(u, p, order.id);

// Asli natije: 1 callback + 3 webhooks ek saath -> fulfilled 1, entitlements 1, duplicates 2
//              amount:1 ignore | galat sig 400 | galat amount fulfill nahi | access 402 -> 200
// Pakadna: reconciliation + alerts + admin refund`, note:`Interview jawab ke teen layer ka chhota code. Ye asli me local fake gateway ke saath chala.`},
  mistakes:[
    `**Sirf frontend ka button disable batana.** Network retry, double tab aur webhook retry se duplicate phir bhi banta; server par idempotency key, UNIQUE aur conditional update batao.`,
    `**100% guarantee ka daava karna.** Gateway aur network ki vajah se kuch na kuch chhoot sakta; rokne ke saath reconciliation, alerts aur refund se pakadna bhi batao.`],
  quiz:[
    {q:`Double charge se bachne ke upay?`, a:`**Idempotency key (DB UNIQUE)** se wahi order, **order status ka conditional update**, UI me button disable, aur **reconciliation** se pakadna; galat double capture par refund.`},
    {q:`Bina payment access kaise rokte ho?`, a:`**Signature + amount verify**, status paid hi maanna, access **entitlement table se server par** (hasAccess), fake success URL ko anadekha; refund/dispute par revoke.`}],
  recap:`Teen darr: double charge, bina paid access, paid par access nahi. Server source of truth. Idempotency key+UNIQUE, signature+amount, entitlement hasAccess, webhook event-id dedupe + conditional update + UNIQUE (3 layer), transaction. Reconciliation, alerts, refund se pakadna. 100% ka daava nahi.`,
  can:[`Is sawal ka teen-hisse ka sahi jawab 1 minute me de sakte ho.`, `Har guard ka kaaran aur uska fail hone ka asar samjha sakte ho.`]},

{ i:17, slug:'interview-why-webhooks-if-client-gets-success-callback', icon:'help', title:'Interview: Why do we need webhooks if the client already gets a success callback?',
  hook:`Sawal chhota, **jawab me gehri soch.** Client ko to **payment ke turant baad "success" mil jaata**, phir **webhook ki zaroorat kya?** Jawab: **client ka callback jaldi hai par bharose ka nahi**; **webhook slow-sa par pakka.** **Dono milkar** ek **bhari-bharkam** system banate.`,
  points:[
    `**Ek line ka jawab:** "**Client callback user ke browser se aata, jo band, offline, ya nakli ho sakta; webhook gateway ke server se mera server tak seedha aata, jo bharosemand hai. Isliye payment ko pakka sirf webhook (ya server-side verify) se maana jaata.**" **Phir details.**`,
    `**Kaaran 1: browser band ho sakta.** User ne **payment ke turant baad tab band kiya**, **net gaya**, **phone ka battery khatam**, **UPI app se wapas aate waqt page nahi khula.** **Paisa kata par callback kabhi aaya hi nahi** -> **bina webhook ke user ka paisa gaya, access nahi.** Webhook **browser se nahi**, isliye **tab bhi aata.**`,
    `**Kaaran 2: client nakli ho sakta.** **Browser me JS koi bhi chala/badal** sakta; **nakli "success" bhej** sakta. **Isliye callback me bhi signature verify** (asli me fake verify 400). **Webhook ka signature** gateway ke **secret** se, jo **client ke paas nahi.**`,
    `**Kaaran 3: pending payments.** **UPI/netbanking** me kai baar status **baad me** badalta (**pending -> success** ya **fail**). **Client ko us waqt kuch pata nahi.** **Gateway baad me webhook** se batata. **Subscriptions ki auto renewal** me **user hai hi nahi**: **sirf webhook** hi batata.`,
    `**Kaaran 4: refunds, disputes, chargebacks** **baad me** hote, **user ki session ke bahar.** **Webhook** ([[refund.processed]], dispute events) se **access revoke, credit note, alert.** **Client ko kuch pata nahi.**`,
    `**To client callback ka kya kaam?** **Tez UX**: **turant "thank you"** dikhane aur **server ko jaldi verify karne** ko kehne. **Par access ka faisla** **server ke verify** ya **webhook** par. **Practice:** **dono ek hi idempotent fulfill** ko bulate (asli me **1 callback + 3 webhooks = fulfilled 1**). **Jo pehle aaye wo kaam kare**, doosra **no-op.**`,
    `**Webhook bhi sahi nahi to?** **Webhook ke apne masle:** **der se/ulta kram**, **duplicate**, **kabhi-kabhi miss** (retries ke baad bhi). **Isliye:** **signature verify**, **event-id dedupe**, **idempotent**, **jaldi 200**, aur **safety net: reconciliation** ya **order status ko gateway API se poochna** (stuck "created" orders ke liye). **Webhook bhi "sirf sach ka sanket"**, **amount milao.**`,
    `**Sahi design (poora jawab):** (1) **Client success -> server verify endpoint** (signature+amount) **ya gateway se fetch.** (2) **Webhook** bhi **wahi fulfill.** (3) **Idempotent** (conditional update + UNIQUE). (4) **Status page DB se poll.** (5) **Reconciliation.** **"Client UX ke liye, webhook reliability ke liye, reconciliation safety ke liye."**`,
    `**Interview follow-ups:** "**Webhook aur callback me race?**" -> **conditional update, ek jeete.** "**Webhook server down raha?**" -> **gateway retry** (kai ghante/din; verify), **reconciliation.** "**Public endpoint ka khatra?**" -> **signature + raw body + (IP allowlist verify) + rate limit.** "**Local par kaise?**" -> **tunnel/Stripe CLI.** (Pichhle topics.) **Galtiyan:** "**sirf callback**" bolna, **"webhook zaroori nahi"**, **browser par bharosa**, **idempotency bhoolna.**`
  ],
  code:{demo:false, src:`// Dono raaste, ek hi idempotent fulfill (asli me chalaya: 1 callback + 3 webhooks = 1 fulfillment)

// Raasta 1: client callback (tez) - par server verify karta, browser ki baat nahi maanta
app.post('/payments/verify', (req, res) => {
  const { orderId, paymentId, signature } = req.body;
  const expected = crypto.createHmac('sha256', KEY_SECRET).update(orderId + '|' + paymentId).digest('hex');
  if (signature !== expected) return res.status(400).end();                 // fake verify -> 400
  fulfill(orderByGatewayId(orderId), paymentId);
  res.json({ ok: true });
});

// Raasta 2: webhook (pakka) - browser band ho tab bhi, renewals/refunds/disputes bhi yahi batata
app.post('/webhooks/razorpay', express.raw({ type: '*/*' }), (req, res) => {
  verifyWebhookSignature(req.body, req.headers['x-razorpay-signature']);    // raw body, webhook secret
  if (!markEventOnce(JSON.parse(req.body).id)) return res.json({ ok: true });
  handleEvent(JSON.parse(req.body));                                        // payment.captured -> wahi fulfill
  res.json({ ok: true });
});

function fulfill(order, paymentId) {                                         // dono yahi bulate
  const r = db.prepare("UPDATE orders SET status='paid', paymentId=? WHERE id=? AND status='created'").run(paymentId, order.id);
  if (r.changes === 0) return;                                              // pehle koi paid kar chuka
  db.prepare('INSERT INTO entitlements (userId, planId, orderId) VALUES (?,?,?)').run(order.userId, order.planId, order.id);
}
// Safety net: stuck 'created' orders ko gateway API se poochna + roz reconciliation`, note:`Callback aur webhook dono ek hi idempotent fulfill se judte; isliye jo pehle aaye wo kaam karta, doosra kuch nahi badalta.`},
  mistakes:[
    `**Kehna ki webhook ki zaroorat nahi, callback kaafi hai.** Tab band hone, UPI pending, renewals, refunds aur disputes me callback aata hi nahi; webhook hi bharosemand raasta hai.`,
    `**Webhook par bhi andha bharosa.** Duplicate, der se aana ya kabhi chhoot jaana hota; signature, event-id dedupe, idempotent fulfill aur reconciliation safety net ke saath rakho.`],
  quiz:[
    {q:`Callback hai to webhook kyun?`, a:`Callback **browser se** aata (band/offline/nakli ho sakta); webhook **gateway se server** ko, bharosemand. **Pending UPI, subscription renewals, refunds, disputes** me client hota hi nahi. Callback UX ke liye, webhook reliability ke liye.`},
    {q:`Dono aa jaayen to?`, a:`**Ek hi idempotent fulfill** (conditional update + entitlement UNIQUE + event-id dedupe). **Jo pehle aaye wo kaam kare**, doosra no-op. Asli me 1 callback + 3 webhooks = fulfilled 1.`}],
  recap:`Callback: browser se, tez par band/offline/nakli ho sakta. Webhook: gateway se server, pending UPI, renewals, refunds, disputes ke liye zaroori. Dono idempotent fulfill; signature+amount; event-id dedupe. Safety net: stuck orders gateway se poocho + reconciliation. Callback UX, webhook reliability.`,
  can:[`Bata sakte ho ki webhook callback ka vikalp nahi balki poorak kyun hai.`, `Dono raaste ek idempotent fulfill se jod sakte ho.`]},
];

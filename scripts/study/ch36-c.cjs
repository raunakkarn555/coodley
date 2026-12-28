// Stage 2.5 · Chapter c2-5-4 · topics 8-11
module.exports = [
{ i:8, slug:'idempotency-keys-duplicate-payment-protection', icon:'copy', title:'Idempotency keys and duplicate payment protection',
  hook:`Lift ka button **ek hi baar dabana** chahiye, par jaldi me **kai baar** dab jaata, tab bhi lift **ek hi baar aati.** Payment me **"double click"**, **network retry**, **user ka refresh**, **webhook duplicate** sab **duplicate charge** ka khatra. **Idempotency** ka matlab: **ek hi kaam kitni bhi baar bhejo, asar ek hi baar.** Ye **paise ke kaam ka sabse zaroori niyam.**`,
  points:[
    `**Duplicate kahan se aate hain:** (1) **User double click/refresh** (Pay button). (2) **Network timeout par client retry** (pehla request actually chala tha). (3) **Gateway ka webhook retry.** (4) **Mobile app ka background retry.** (5) **Load balancer retry.** (6) **Tumhari queue/worker ka dobara chalna.** **Har jagah ke liye alag upay** chahiye; sabka sar **idempotency.**`,
    `**Idempotency key kya hai:** client **har "ek asli kaam"** ke liye **ek unique key** banata ([[Idempotency-Key: 7f9c...]], UUID ya [[order-7]]). **Server key dekhta:** **pehle dekhi?** to **pehla jawab wapas**, **naya kaam nahi.** **Same key = same result.** **Naya kaam = nayi key.** Asli test: [[POST /orders]] ko **wahi key** se **dobara** bheja to **[[reused: true]]**, **orders table me 1 row.**`,
    `**Server par kaise (pattern):** **[[idemKey TEXT UNIQUE]]** column. Request aaye: **(1)** key se [[SELECT]], mile to **wahi order lauta do.** **(2)** nahi to **order banao** (key ke saath). **Race ke liye:** **UNIQUE constraint** asli surakshak; do request ek saath aaye to **ek [[INSERT]] fail** (**duplicate key error**), use **pakad kar existing wapas do.** (Mera SQLite demo **synchronous** hai, to usme race nahi dikha: **8 parallel same-key = 8 jawab 200, 1 row**; **Postgres/MySQL me kai connections se race asli**, isliye **UNIQUE + catch zaroori**.)`,
    `**Key kaun banaye:** **client ke "intent" par** (checkout page khulte hi **ek key**, **retry/double click par wahi**). **Server par bhi apne order se** ([[order-<orderId>]]) gateway ko dena. **Galat:** **har click par nayi UUID** (idempotency bekar). **Key ko page ke state/localStorage** me rakho jab tak **asli kaam khatam** na ho.`,
    `**Gateway ki idempotency:** **Stripe:** [[{ idempotencyKey }]] (SDK options; same key+params = wahi jawab; **~24 ghante** tak yaad; **verify**). **Cashfree:** [[PGCreateOrder(request, x_request_id, x_idempotency_key)]] (**asli SDK type me**) aur **[[order_id]] unique** (dobara wahi order_id = purana order). **Razorpay:** **[[receipt]] unique rakho** aur **apne DB se** order dobara na banao (verify karo ki header-level idempotency ka tareeka kya hai). **Apna DB hi aakhri guard.**`,
    `**Ek order = ek active payment attempt:** **order par ek hi [[PaymentIntent/order_id]]**; **retry par wahi** use karo, **naya mat banao.** **Pending** payment ke dauran **dobara "Pay" na dikhao** (button disable, state dikhao). **Order [[paid]] ho gaya** to **naya payment** ki ijazat nahi (server check: [[status != 'created']] to [[409]]).`,
    `**Fulfill ko idempotent banao:** [[UPDATE orders SET status='paid' WHERE id=? AND status='created']] aur [[changes === 0]] to ruk. **Entitlement table me [[orderId UNIQUE]].** **Webhook event id [[PRIMARY KEY]].** **Teeno guard saath:** **kitna bhi duplicate, access ek.** Asli test: **1 callback + 3 webhook** ek saath -> **fulfilled 1, entitlements 1.**`,
    `**Refund ki bhi idempotency:** **refund duplicate** = **paise do baar wapas** (tumhara nuksan). **Refund ko apna [[refundId]]/idempotency key**, **DB me record pehle**, **total refund <= paid** ka check (asli test: 20000 ke baad 40000 mana kiya, **49900 se zyada**). **Gateway ka refund id** save karo.`,
    `**Galtiyan:** (1) **Key nahi / har baar nayi.** (2) **Sirf client side button disable** (server guard nahi). (3) **SELECT-then-INSERT bina UNIQUE** (race). (4) **Webhook dedupe nahi.** (5) **Retry par naya gateway order.** (6) **Paid order par naya payment allow.** (7) **Refund idempotent nahi.** (8) **Key ke saath params badal gaye** (Stripe error: same key different params). (9) **Key ka TTL/ghanta** na jaanna. (10) **Test nahi** (parallel requests se dekho).`
  ],
  code:{demo:false, src:`// asli me chalaya (payapp.mjs, node:sqlite)
// orders(idemKey TEXT UNIQUE, ...)   webhook_events(eventId PRIMARY KEY)   entitlements(orderId UNIQUE)

app.post('/orders', (req, res) => {
  const idem = req.get('idempotency-key');
  if (idem) {
    const existing = db.prepare('SELECT * FROM orders WHERE idemKey = ?').get(idem);
    if (existing) return res.json({ orderId: existing.id, amount: existing.amount, reused: true });   // wahi order
  }
  // ... naya order (UNIQUE idemKey: race me doosra INSERT fail -> catch karke existing lautao)
});

// client: ek checkout = ek key
//   const key = crypto.randomUUID();     // checkout page par ek baar; retry/double click par WAHI key
//   fetch('/orders', { method: 'POST', headers: { 'Idempotency-Key': key }, body })

// Stripe:  stripe.paymentIntents.create(params, { idempotencyKey: 'order-' + orderId })
// Cashfree: PGCreateOrder(request, xRequestId, xIdempotencyKey)   (+ order_id unique)

// Asli natije:
//   same key dobara          -> reused: true, orders rows = 1
//   8 parallel same-key      -> 8 x 200, 1 row   (SQLite sync hai; Postgres me UNIQUE + catch zaroori)
//   1 callback + 3 webhook   -> fulfilled 1, entitlements 1
//   refund 20000 ok, phir 40000 -> "refund galat" (49900 se zyada)`, note:`Idempotency key, UNIQUE constraint, conditional update aur webhook event id, sab milkar duplicate charge aur duplicate access rokte. SQLite demo synchronous hai, isliye race ki asli jaanch Postgres me karni.`},
  mistakes:[
    `**Har click par nayi idempotency key banana.** Duplicate rokne ka matlab hi khatam ho jaata; ek checkout ke liye ek key rakho jo retry par wahi rahe.`,
    `**Sirf frontend me button disable karna.** Network retry, refresh aur webhook duplicate nahi rukte; server par UNIQUE key, conditional update aur event-id dedupe lagao.`],
  quiz:[
    {q:`Idempotency key kaise kaam karti hai?`, a:`Client ek asli kaam ke liye ek unique key bhejta. Server key dekh kar **pehle ka jawab lauta deta**, naya kaam nahi karta. Same key = same result. Asli me wahi key par reused:true, 1 row.`},
    {q:`Duplicate payment/access rokne ki teen parat?`, a:`**(1) Idempotency key + UNIQUE** (order banane me), **(2) conditional update status='created'** (paid karne me), **(3) webhook event id PRIMARY KEY + entitlement orderId UNIQUE.** Teeno mil kar ek hi access.`}],
  recap:`Duplicate: double click, retry, webhook retry, queue. Idempotency key (UNIQUE column, same key = same jawab, race me UNIQUE + catch). Key ek intent par, retry par wahi. Stripe idempotencyKey, Cashfree x_idempotency_key + order_id unique, Razorpay receipt + apna DB. Ek order ek payment attempt. Fulfill idempotent, refund bhi (total <= paid).`,
  can:[`Idempotency key aur UNIQUE constraint se duplicate order/payment rok sakte ho.`, `Fulfill aur refund ko idempotent bana sakte ho.`]},

{ i:9, slug:'subscriptions-and-recurring-billing', icon:'repeat', title:'Subscriptions and recurring billing',
  hook:`**Doodhwala mahine ka hisaab**: har mahine **apne aap** bill, paisa kate, aur **na de to doodh band.** Subscription me **grahak ek baar sahmati** deta, phir **har cycle par paisa apne aap kat-ta.** Mushkil ye ki **kabhi paisa nahi katta (card expire, balance kam)**; tab **retry, grace, aur cancel** ka plan chahiye. **Access** hamesha **"abhi tak ka paid period"** par.`,
  points:[
    `**Recurring ke do tareeke:** **(1) Gateway-managed:** gateway **plan, subscription, bill, retry** sambhalta (Razorpay Subscriptions, Stripe Billing, Cashfree Subscriptions: **asli SDK me** [[SubsCreatePlan]], [[SubsCreateSubscription]] jaise methods dikhe). **(2) Khud-managed:** tum **har cycle par** saved token se **charge** karo. **Shuruaat me gateway-managed**: kam jhanjhat, dunning/3DS/mandates unka.`,
    `**Plan, subscription, invoice:** **Plan** = "Pro, Rs 999/mahina". **Subscription** = grahak ka us plan par **chalta anubandh** (start, status, [[current_period_end]]). **Invoice/charge** = har cycle ka bill. **Customer** = grahak ka gateway object (**saved payment method** yahan). **Apne DB me** [[subscriptions(userId, planId, providerSubId, status, currentPeriodEnd, cancelAtPeriodEnd)]].`,
    `**States (lifecycle):** [[trialing]] -> [[active]] -> ([[past_due]] jab charge fail) -> [[active]] (retry safal) ya [[canceled]]/[[unpaid]]. Stripe ke naam ye; **Razorpay/Cashfree ke naam alag** ([[created, authenticated, active, pending, halted, cancelled, completed]] jaise; **verify karo**). **Mapping ek jagah** karo: **gateway state -> tumhari state.** **Access tumhari state se.**`,
    `**Webhooks hi sachchai (zaroori):** subscription **tumhare bina dekhe** chalti, to **status sirf webhook se** sync. **Stripe:** [[invoice.paid]], [[invoice.payment_failed]], [[customer.subscription.updated/deleted]]. **Razorpay:** [[subscription.charged]], [[subscription.halted]], [[subscription.cancelled]] (verify). **Har event par:** **dedupe, status update, [[currentPeriodEnd]] update.** **Pichhle topic ka idempotent handler.**`,
    `**Access ka niyam:** **[[active]] aur [[now < currentPeriodEnd]] (+ chhota grace)** tak access. **Cancel** par **turant band nahi**, **period ke ant tak** ([[cancelAtPeriodEnd = true]]) — **paid hai to poora milna chahiye.** **Failed payment** par **grace period** (jaise 3-7 din) dekar phir band. **Access check DB se, har request par** (**gateway se nahi**).`,
    `**Dunning (failed payment ka sambhalna):** charge fail -> **gateway auto-retry** (schedule dashboard me; **verify**), **tum email/notification**: "**card update karo**". **Retry schedule ka namuna** (aam): **din 1 -> 3 -> 5 -> 7 -> phir cancel.** **"Update payment method" link** (billing portal: Stripe me hosted). **Involuntary churn** (jo chhodna nahi chahte par card fail hua) **bahut hota**; dunning se bahut bachta.`,
    `**Plan badalna aur proration:** **mid-cycle upgrade** par **purane ka bacha hua credit** aur **naye ka bacha hua charge.** **Asli hisaab (integer paise):** Rs 999 -> Rs 1999, 30 din cycle, **20 din bache:** credit [[Math.round(99900*20/30) = 66600]], charge [[Math.round(199900*20/30) = 133267]], **net [[66667]]** paise. **Gateway proration khud karta** (**setting/behaviour verify**); **par rounding aur invoice dikhane ka tareeka** tumhara dhyan.`,
    `**India ke niyam (verify karo, badalte rehte):** **RBI ke e-mandate/standing instruction** niyam: **grahak ki pehli baar authentication (AFA)**, **har debit se pehle pre-debit notification** (kuch din pehle), **ek seema se bade** amount par **har baar AFA.** **UPI Autopay**, **card e-mandate** alag raaste. **Isliye gateway ke Subscriptions product** (jo ye sambhalta) **sabse surakshit**; khud-managed me compliance ka bojh. **Trial/first charge** ke niyam gateway docs se.`,
    `**Galtiyan:** (1) **Status sirf checkout success se** (webhook nahi). (2) **Cancel par turant access band.** (3) **Failed payment par seedha cancel** (grace/dunning nahi). (4) **Access gateway se poochkar** (dheema/down). (5) **Proration ka float** / rounding. (6) **India ke mandate niyam** na jaanna. (7) **Duplicate webhook se do baar period badhana.** (8) **Plan change par double charge.** (9) **Tax/GST invoice har cycle** na banana (agle-pichhle topic). (10) **Renewal reminder nahi** (churn, disputes).`
  ],
  code:{demo:false, src:`// DB (gateway-neutral)
// subscriptions(userId, planId, provider, providerSubId UNIQUE, status, currentPeriodEnd, cancelAtPeriodEnd)

// Webhook handler (idempotent): invoice.paid / subscription.charged
function onSubscriptionPaid(evt) {
  // event id dedupe (pichhle topic), phir:
  db.prepare(\`UPDATE subscriptions SET status='active', currentPeriodEnd=? WHERE providerSubId=?\`).run(evt.periodEnd, evt.subId);
}
function onPaymentFailed(evt) { db.prepare(\`UPDATE subscriptions SET status='past_due' WHERE providerSubId=?\`).run(evt.subId); notifyUpdateCard(evt); }

// Access (DB se, har request par)
const hasAccess = (s) => s && (s.status === 'active' || s.status === 'past_due') && Date.now() < s.currentPeriodEnd + GRACE_MS;

// Proration (integer paise; asli me chalaya):  Rs 999 -> Rs 1999, 30 din cycle, 20 din bache
//   credit = round(99900 * 20 / 30)  = 66600
//   charge = round(199900 * 20 / 30) = 133267
//   net    = 66667
// Dunning schedule (namuna): din 1 -> 3 -> 5 -> 7 -> cancel

// Gateway-managed subscriptions (SDK me methods dikhe; live calls nahi):
//   Cashfree: SubsCreatePlan / SubsCreateSubscription     Stripe: Billing (price + subscription)    Razorpay: plans + subscriptions`, note:`Subscription ka status webhook se, access DB ke currentPeriodEnd se, dunning aur proration ka hisaab integer paise me. India ke mandate niyam verify karo.`},
  mistakes:[
    `**Cancel par turant access band kar dena.** Grahak ne period ka paisa de diya hota; cancelAtPeriodEnd rakh kar period ke ant tak access do.`,
    `**Subscription ka status sirf checkout ke success se tay karna.** Aage renewals aur failures webhook se hi aate; har event par idempotent update aur currentPeriodEnd sync karo.`],
  quiz:[
    {q:`Subscription ka access kaise tay karte hain?`, a:`**DB ki state** ([[active]] ya grace me [[past_due]]) aur [[now < currentPeriodEnd]]. Cancel par **period ke ant tak** access. Status **webhooks** se sync; gateway se har request par nahi poochte.`},
    {q:`Dunning kya hai?`, a:`Failed recurring payment ka sambhalna: **gateway retries** (jaise din 1-3-5-7), **grahak ko "card update karo" notification**, aur **grace** ke baad hi cancel. Involuntary churn kam karta.`}],
  recap:`Recurring: gateway-managed (shuruaat me) ya khud-managed. Plan/subscription/invoice/customer, apne DB me sync. States aur mapping ek jagah. Webhook se status + currentPeriodEnd (idempotent). Access DB se, cancel at period end, grace. Dunning, billing portal. Proration integer paise (66667 net). India: e-mandate/AFA/pre-debit/UPI Autopay (verify). Renewal reminder, GST invoice.`,
  can:[`Subscription ka lifecycle, webhook sync aur access niyam design kar sakte ho.`, `Proration aur dunning ka hisaab samajhkar lagu kar sakte ho.`]},

{ i:10, slug:'refunds-disputes-and-chargebacks', icon:'left', title:'Refunds, disputes and chargebacks',
  hook:`Dukaan me **saman wapas** aaya to tum **paisa lautate** (refund): **tumhari marzi se.** Par agar grahak **seedhe apne bank** ke paas jaakar kahe "**ye paisa mujhe wapas do**", to **bank tumse paisa kheench** leta (chargeback), **fees ke saath**, aur **tum safai dene ke liye bachte ho.** **Refund saste, chargeback mehnga**; isliye **refund ka raasta saaf rakho.**`,
  points:[
    `**Refund kya hai:** **tum** gateway se kehte ki **paisa grahak ko wapas karo** ([[full]] ya [[partial]]). Paisa **original payment method** me jaata, **kuch din** (aam taur par ~5-7 working days; **bank par nirbhar, verify karo**). **Fees** aam taur par **wapas nahi** milti (**gateway policy verify karo**). **GST/invoice par asar** (credit note; agla topic).`,
    `**Gateway se refund (live calls maine nahi chalaye):** **Razorpay:** [[rzp.payments.refund(paymentId, { amount, notes })]] (verify). **Stripe:** [[stripe.refunds.create({ payment_intent, amount }, { idempotencyKey })]]. **Cashfree:** [[PGOrderCreateRefund(orderId, { refund_amount, refund_id, refund_note })]] (**method asli SDK me maujood**; **refund_id tumhara unique**, **idempotency**). **Amount ki unit gateway ke hisaab se** (paise/rupee).`,
    `**Refund ke niyam (apne server par):** (1) **order [[paid]] ho.** (2) **[[refunded + amt <= paid amount]]** (partial refunds ka **jod** kabhi zyada nahi). (3) **Kaun refund kar sakta** (admin/role; **audit log**). (4) **Idempotent** (apna [[refundId]], dobara click par dobara paisa nahi). Asli test: Rs 499 order par **20000** paise refund **theek**, phir **40000** (jod 60000 > 49900) **mana.**`,
    `**Refund ka status webhook se:** refund **turant poora nahi hota**: [[refund.processed]] (Razorpay, Stripe: [[charge.refunded]]/[[refund.updated]], Cashfree refund webhooks; **verify**). **DB me refund record** ([[refunds(id, orderId, amount, providerRefundId, status)]]) aur [[orders.refunded]] **webhook se pakka.** **Failed refund** bhi hota (bank issue): **alert + manual.**`,
    `**Access refund par:** **policy tay karo:** **full refund = access band**, **partial** me kya? (**Course**: shayad band; **subscription**: **prorated** wapas aur period ke ant tak ya turant.) **Apni refund policy** page par **saaf likho** (gateway live hone ke liye bhi maangta; **consumer law** ka bhi mudda, **verify karo**). **Entitlement revoke** ek idempotent function se.`,
    `**Dispute / chargeback kya:** grahak **apne bank/issuer** ko complaint kare ("maine ye nahi kharida", "saman nahi mila"); **issuer paisa waapas kheench leta** (**debit**, aur **dispute fee**) aur tumhe **evidence dene ka mauka.** **Webhook:** Stripe [[charge.dispute.created]], Cashfree me dispute APIs ([[PGFetchOrderDisputes]], [[PGAcceptDisputeByID]], [[PGUploadDisputesDocuments]] **asli SDK me**), Razorpay [[payment.dispute.created]] (verify).`,
    `**Dispute ka kaam-kaaj:** **deadline** (kuch din; **miss = automatic haar**; **verify karo**). **Evidence:** **order record, delivery/access ka saboot** (login logs, download logs), **invoice/receipt**, **communication**, **refund policy**, **IP/device**, **signed terms.** **Isliye logs aur records rakho** (pichhla [[what-to-log-never-log-secrets-passwords-pii]] ke sahi tareeke se: kya log). **Jeet ke baad paisa wapas**, **haar** to **gaya + fee.**`,
    `**Chargeback kam kaise karein:** (1) **Saaf statement descriptor** (bank statement me tumhara naam samajh aaye). (2) **Turant receipt email.** (3) **Aasaan refund** (grahak ko bank se pehle tumse wapas lena sasta). (4) **Saaf product/delivery**, **support** jaldi. (5) **3-D Secure/AFA** (kai maamlon me **fraud ki zimmedari issuer** par; **verify**). (6) **Fraud checks** (velocity, geo mismatch). (7) **Recurring ke pehle reminder.** **Chargeback ratio** zyada hone par **gateway account par rok** laga sakta.`,
    `**Galtiyan:** (1) **Refund ka jod paid se zyada.** (2) **Refund idempotent nahi.** (3) **Refund par access band nahi** (ya bina policy). (4) **Dispute ka deadline miss.** (5) **Evidence ke logs nahi** (ya PII leak). (6) **Refund sirf gateway dashboard se** (apna DB alag). (7) **Dispute webhook sunna nahi.** (8) **Refund policy page nahi.** (9) **Partial refund par invoice/credit note** bhoolna. (10) **Chargeback ko "grahak ne dhokha diya" maan kar chhod dena** (tumhari policy/UX bhi wajah ho sakti).`
  ],
  code:{demo:false, src:`// Refund (apne server par ye niyam; gateway calls live nahi chalaye)
app.post('/orders/:id/refund', requireAdmin, (req, res) => {
  const o = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);
  const amt = req.body.amount;                                                     // paise, integer
  if (!o || o.status !== 'paid' || amt <= 0 || o.refunded + amt > o.amount)        // jod paid se zyada nahi
    return res.status(400).json({ error: 'refund galat' });
  // 1) DB me pehle refund record (apna refundId = idempotency)  2) gateway ko call  3) webhook se final status
  db.prepare('UPDATE orders SET refunded = refunded + ? WHERE id = ?').run(amt, o.id);
  res.json({ ok: true, refunded: o.refunded + amt });
});
// Asli natije: 20000 refund ok -> { refunded: 20000 };  phir 40000 (jod 60000 > 49900) -> "refund galat"

// Gateway:
//  Stripe   stripe.refunds.create({ payment_intent, amount }, { idempotencyKey: 'refund-' + refundId })
//  Cashfree PGOrderCreateRefund(orderId, { refund_amount: rupees, refund_id: 'rf_' + refundId, refund_note })   // SDK me method maujood
//  Razorpay rzp.payments.refund(paymentId, { amount })       (verify)

// Dispute: webhook (charge.dispute.created / payment.dispute.created)  -> deadline ke andar evidence:
//   order record, access/delivery logs, invoice, refund policy, communication`, note:`Refund ke niyam: paid order, jod paid se zyada nahi, idempotent, webhook se final status. Dispute ke liye deadline aur evidence. Gateway refund calls live nahi chalaye.`},
  mistakes:[
    `**Refund ka jod order ke paid amount se zyada hone dena.** Paise ka nuksan; DB me refunded + naya <= paid ka check rakho aur refund ko idempotent banao.`,
    `**Dispute ka deadline ya evidence miss karna.** Maamla apne aap haar me jaata aur paisa aur fee dono jaate; webhook sunkar deadline ke andar order aur access ke saboot do.`],
  quiz:[
    {q:`Refund aur chargeback me farak?`, a:`**Refund:** tum apni marzi se paisa lautate. **Chargeback:** grahak bank se kehta, bank tumse paisa kheench leta (aur fee), tumhe evidence dena padta. Refund saste, chargeback mehnge.`},
    {q:`Dispute me kya evidence kaam aata hai?`, a:`Order record, **delivery/access logs**, invoice/receipt, refund policy, communication, IP/device aur signed terms. Deadline ke andar; isliye records aur logs rakho (PII ka dhyan).`}],
  recap:`Refund: full/partial, original method me, kuch din (verify), fees aam taur par wapas nahi. Niyam: paid order, refunded+amt<=paid, role+audit, idempotent refundId, final status webhook se. Access policy. Dispute/chargeback: issuer paisa kheenchta + fee, evidence deadline, logs/records. Kam karne ke upay: descriptor, receipt, aasaan refund, 3DS, fraud checks. Gateway calls verify.`,
  can:[`Surakshit aur idempotent refund flow bana sakte ho.`, `Dispute aur chargeback ka tareeka aur use kam karne ke upay bata sakte ho.`]},

{ i:11, slug:'payment-security-pci-dss-never-store-card-data', icon:'shield', title:'Security and compliance — PCI-DSS basics, never store card data',
  hook:`Bank ki **tijori** me **guards, cctv, double-lock** hote. Agar tum **grahak ke card ke numbers** apne server par rakhoge to **tum bhi ek tijori ban gaye**, aur **uski hifazat ka kharcha, niyam aur jokhim** tumhare sir. **Sabse asaan suraksha: card data ko kabhi chhoona hi nahi**: gateway ke secure form se **seedha gateway** ke paas jaaye.`,
  points:[
    `**PCI-DSS kya hai:** **Payment Card Industry Data Security Standard**: card data sambhalne wale sabke liye **suraksha ke niyam** (card networks ne banaye). **Jitna card data tum chhoote, utna zyada niyam/audit.** **Level/SAQ** (self-assessment questionnaire) **tumhare tareeke** par: **hosted checkout/iframe (SAQ A, sabse halka)** vs **card data apne server se guzarna (bahut bhaari).** **Niyam ke vivaran aur apni zimmedari gateway/acquirer/auditor se verify karo.**`,
    `**Sabse bada niyam: card data kabhi nahi:** **PAN (poora card number), CVV/CVC, magnetic stripe data, PIN** **kabhi apne server, logs, DB, analytics me nahi.** **CVV to kisi bhi haal me store nahi** (authorization ke baad bhi nahi). **Ye PCI ka seedha ulanghan.** Isliye **Razorpay Checkout, Stripe Checkout/Elements, Cashfree JS** jaise **gateway ke form** me user bhare; **data tumhare server se guzare hi nahi.**`,
    `**Kya rakh sakte ho:** **gateway order/payment id**, **card ke aakhri 4 digit**, **brand** (Visa), **expiry month/year** (kuch niyam ke saath), **gateway ka customer/token id** (agli baar ke liye), **status, amount.** **Ye tokenized/safe.** **Poora card number nahi, hash bhi nahi** (chhoti space me ulat kar nikal sakta). **RBI ka niyam** (2022 se): **merchant card details save nahi kar sakte, sirf tokens** (**verify karo**).`,
    `**Tokenization:** card ke **asli number ki jagah ek token** ([[tok_...]], [[card_...]], network token). **Token sirf tumhare gateway account me** kaam karta, **chori hone par bekaar.** **Saved cards/recurring** isi se. **"Card on file"** ke niyam (grahak ki sahmati, RBI ke token) **verify karo.**`,
    `**Apne systems ko safe rakho (card data na ho tab bhi):** (1) **Sirf HTTPS** (TLS; HSTS; pichhla [[ssl-tls-lets-encrypt-certbot-https-hsts]]). (2) **Secrets (key_secret, webhook secret) server par env/secret manager me**, **Git/frontend me nahi** ([[environment-variables-env-secrets-never-hardcode]]). (3) **Keys ghumao (rotate)**, **least-privilege** (Stripe **restricted keys**: sirf zaroori permission). (4) **Webhook signature** verify. (5) **Admin/refund panel par auth + MFA + audit log.** (6) **Rate limit** (card-testing attack se). (7) **Dependencies update.**`,
    `**Frontend ka khatra (Magecart/skimming):** agar **tumhare checkout page par koi malicious JS** (third-party script) aaye to wo **card form ke fields chura** sakta (khaas kar **tumhara apna form**). **Hosted iframe/Elements** me card field **gateway ke domain** par, to tumhari script **chhoo nahi sakti.** **Third-party scripts kam**, **CSP (Content-Security-Policy)** aur **SRI** (pichhla [[helmet-security-headers]]). **Payment page par analytics/chat widget** socho.`,
    `**Card testing attack:** bot **chhoti-chhoti payments** se **chori ke cards** jaanchte (kaun chalta). **Upay:** **rate limit**, **CAPTCHA**, **velocity check**, **gateway ka fraud tool/Radar jaisa** (verify), **failed attempts par roko**, **sirf login wale user ko pay**. **Jhooti 3DS/AFA** bhi madad. **Nuksan:** fees, chargebacks, gateway ki chetavani.`,
    `**Logs aur privacy:** payments ke logs me **card/UPI id/phone/email chhupao** (pichhla [[what-to-log-never-log-secrets-passwords-pii]]). **Webhook payloads** me **personal data** hota: **log me poora mat likho.** **DPDP Act** (personal data ke niyam; **verify karo**). **Data retention**: **kitne din**, **delete ka tareeka.** **Access control**: kaun payment data dekh sakta.`,
    `**Galtiyan:** (1) **Card number/CVV apne server par** (form khud banakar POST). (2) **Logs/analytics me card data.** (3) **key_secret frontend/Git me.** (4) **Webhook signature nahi.** (5) **Admin panel bina MFA.** (6) **HTTP par checkout.** (7) **Third-party scripts bahut, CSP nahi.** (8) **Card testing ka rate limit nahi.** (9) **Saare permissions wali key** (restricted nahi). (10) **"PCI humara kaam nahi" soch** (SAQ A ke apne niyam bhi hain). (11) **Gateway ke form ki jagah custom form** bina sochke.`
  ],
  code:{demo:false, src:`// Kya server par aana chahiye (sirf ye):
//   POST /orders           { planId }                      <- card data NAHI
//   POST /payments/verify  { razorpay_order_id, razorpay_payment_id, razorpay_signature }
//   webhook                (gateway se, signature ke saath)

// Kya DB me rakh sakte ho (tokenized/safe):
//   payments(orderId, provider, providerPaymentId, amount, status, cardBrand, cardLast4, gatewayCustomerId)
// Kabhi nahi: poora card number (PAN), CVV, PIN, stripe data. Hash bhi nahi.

// Galat (mat karo):
//   <form action="/pay"><input name="cardNumber"><input name="cvv"> ...      // card tumhare server par = PCI ka bhaari bojh

// Sahi:   gateway ka hosted/iframe form (Razorpay Checkout, Stripe Elements, Cashfree JS)
// Security checklist: HTTPS+HSTS | secrets env me, rotate | restricted keys | webhook signature | admin MFA+audit |
//                     rate limit + CAPTCHA (card testing) | CSP/SRI, kam third-party scripts | logs me PII/secrets nahi`, note:`Server par sirf order/verify/webhook aaye, card data kabhi nahi. DB me sirf token, last4, brand. PCI ke vivaran gateway/acquirer se verify karo.`},
  mistakes:[
    `**Apna card form banakar card number/CVV apne server par lena.** PCI ka bhaari bojh aur chori ka khatra; gateway ka hosted ya iframe form use karo.`,
    `**Secret keys ya webhook secret ko frontend/Git me rakhna.** Koi bhi tumhare naam par API calls ya nakli webhook bhej sakta; env me rakho, rotate karo, restricted keys do.`],
  quiz:[
    {q:`PCI ke hisaab se tum kya store kar sakte ho aur kya kabhi nahi?`, a:`**Store:** gateway ke ids, token, card ke last4, brand, status/amount. **Kabhi nahi:** poora card number (PAN), CVV, PIN, stripe data. Card data gateway ke form se seedha gateway ko, tumhare server se nahi.`},
    {q:`Card testing attack kya hai aur upay?`, a:`Bot **chhoti payments se chori ke cards jaanchte.** Upay: **rate limit, CAPTCHA, velocity/fraud checks, login wale user ko hi pay**, failed attempts par roko, gateway ka fraud tool (verify).`}],
  recap:`PCI-DSS: card data ke niyam; hosted/iframe checkout se SAQ A halka. Kabhi nahi: PAN, CVV, PIN. Rakh sakte: ids, token, last4, brand. Tokenization (RBI: merchant sirf tokens; verify). Suraksha: HTTPS/HSTS, secrets env + rotate, restricted keys, webhook signature, admin MFA/audit, rate limit, CSP/SRI (Magecart), card testing se bachao, logs me PII nahi, DPDP (verify).`,
  can:[`Samajh sakte ho kaun sa payment data kabhi apne server par nahi aana chahiye.`, `Payments ke liye keys, frontend aur fraud ki basic suraksha laga sakte ho.`]},
];

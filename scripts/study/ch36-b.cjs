// Stage 2.5 · Chapter c2-5-4 · topics 4-7
module.exports = [
{ i:4, slug:'razorpay-integration-orders-api-checkout-signature', icon:'code', title:'Razorpay integration — orders API, Checkout.js, signature verification',
  hook:`Razorpay ka tareeka teen **kadam** ka hai, jaise **cinema ka ticket**: **(1) server par ticket (order) kata**, **(2) client par Checkout.js se paisa**, **(3) server par ticket ki mohar (signature) jaanchi.** Mohar **sirf tumhari secret key** se banti, isliye **nakli ticket** nahi chalta. Yahan **asli code** hai, jo hissa maine **chalaya** wo bataunga.`,
  points:[
    `**Setup:** Razorpay dashboard me **Test Mode** me **API Keys** banao: [[key_id]] (public, [[rzp_test_...]]) aur [[key_secret]] (**secret, sirf server**). [[.env]] me rakho ([[RAZORPAY_KEY_ID]], [[RAZORPAY_KEY_SECRET]]). **Node SDK:** [[pnpm add razorpay]] (asli me **2.9.8**). [[new Razorpay({ key_id, key_secret })]]. **Secret kabhi frontend/Git me nahi.**`,
    `**Kadam 1 — Order banao (server):** [[const order = await rzp.orders.create({ amount: 49900, currency: 'INR', receipt: 'rcpt_' + orderId, notes: { orderId } })]]. **[[amount]] paise me integer** ([[49900]] = Rs 499). **[[receipt]]** tumhara apna reference (max length ke niyam; **verify karo**), **[[notes]]** me tumhara [[orderId]] (webhook me wapas milega). Response me [[order.id]] ([[order_...]]). **Apne DB me [[gatewayOrderId]] save.** (**Live call maine nahi chalaya**; sandbox Razorpay tak nahi pahunchta.)`,
    `**Kadam 2 — Checkout.js (client):** [[<script src="https://checkout.razorpay.com/v1/checkout.js">]]. [[const rzp = new Razorpay({ key: KEY_ID, amount, currency: 'INR', name: 'Coodley', order_id: gatewayOrderId, handler: (resp) => verify(resp), prefill: { name, email, contact }, theme: { color: '#...' } }); rzp.open();]]. **Order id ke saath** kholne se **amount badla nahi ja sakta**. [[rzp.on('payment.failed', ...)]] se **failure dikhao** (par **sach webhook se**).`,
    `**Kadam 3 — Handler ka response:** safal bhugtan par [[handler]] ko milta: [[razorpay_payment_id]], [[razorpay_order_id]], [[razorpay_signature]]. **Ye teeno server ko bhejo** ([[POST /payments/verify]]). **Is par bharosa mat karo**: ye **sirf client se aaya data**; **signature server par jaanchna** hai.`,
    `**Signature verify (asli me chalaya):** signature = **[[HMAC_SHA256(order_id + "|" + payment_id, key_secret)]]** (hex). SDK: [[validatePaymentVerification({ order_id, payment_id }, signature, key_secret)]] (**[[razorpay/dist/utils/razorpay-utils]]**). **Natije:** sahi -> [[true]]; **payment id badli** -> [[false]]; **galat secret** -> [[false]]. **Haath se bhi** ([[crypto.createHmac('sha256', secret).update(o + '|' + p).digest('hex')]]) aur **[[crypto.timingSafeEqual]]** se milao (timing attack se bachne).`,
    `**Amount aur status ke liye double check:** signature batati **"ye payment is order ki hai"**; **amount** ke liye apne DB ka **order.amount** aur gateway ka **paid amount** milao. **Zaroorat par** [[rzp.payments.fetch(paymentId)]] se **status ([[captured]]) aur amount** server se poochho (**verify karo**; **live call**). **Order [[paid]]** [[UPDATE ... WHERE status='created']] se (race se bachne).`,
    `**Capture ka mudda:** payment [[authorized]] hota; **capture** ke baad paisa kata. **Auto-capture** setting (dashboard/order) ya [[rzp.payments.capture(id, amount, currency)]]. **Na capture** hua to **kuch din baad auto-refund** ho sakta (**verify karo** niyam). **Webhook ke [[payment.captured]]** par hi **access** dena surakshit.`,
    `**Webhook (zaroori):** dashboard me URL aur **webhook secret** (key_secret **se alag**). Events: [[payment.captured]], [[payment.failed]], [[order.paid]], [[refund.processed]]. **Header:** [[X-Razorpay-Signature]] = **HMAC-SHA256(raw body, webhook_secret)** (hex). **SDK:** [[validateWebhookSignature(rawBody, signature, secret)]]. **Asli test:** raw body par [[true]], **reserialize (indent badla)** par [[false]]. **Isliye [[express.raw()]].** Aage ka webhook topic.`,
    `**Galtiyan:** (1) **Amount rupee/float** ([[499]] ki jagah [[49900]]). (2) **Signature server par verify nahi.** (3) **key_secret frontend me.** (4) **Webhook secret aur key_secret ek hi samajhna.** (5) **express.json se body parse** phir webhook verify. (6) **Order id apne DB me save nahi.** (7) **Test aur live keys mil gayi.** (8) **handler ke baad hi access** (webhook nahi). (9) **Timing-safe compare nahi.**`
  ],
  code:{demo:false, src:`// SERVER  (orders.create live call maine nahi chalaya; signature wale hisse asli me chalaye)
import Razorpay from 'razorpay';
import crypto from 'node:crypto';
import { validatePaymentVerification, validateWebhookSignature } from 'razorpay/dist/utils/razorpay-utils';

const rzp = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });

// 1) order (price server se, amount paise me integer)
const order = await rzp.orders.create({ amount: plan.amount, currency: 'INR', receipt: 'rcpt_' + orderId, notes: { orderId } });
// order.id  ->  apne DB me gatewayOrderId

// 3) verify (client ke handler ka response)
const ok = validatePaymentVerification(
  { order_id: razorpay_order_id, payment_id: razorpay_payment_id }, razorpay_signature, process.env.RAZORPAY_KEY_SECRET);
// asli natije:  sahi true | payment id badli false | galat secret false

// webhook (raw body!)
app.post('/webhooks/razorpay', express.raw({ type: 'application/json' }), (req, res) => {
  const good = validateWebhookSignature(req.body.toString('utf8'), req.get('x-razorpay-signature'), process.env.RAZORPAY_WEBHOOK_SECRET);
  if (!good) return res.status(400).end();
  // event id se dedupe, phir fulfill
});

// CLIENT
// new Razorpay({ key, order_id, amount, currency, handler: (resp) => fetch('/payments/verify', { method:'POST', body: JSON.stringify(resp) }) }).open();`, note:`Order server par, checkout client par, signature server par. Verify aur webhook signature ke natije asli me chale; orders.create live call nahi.`},
  mistakes:[
    `**Handler ke response ko bina signature verify ke maan lena.** Koi bhi nakli razorpay_payment_id bhej sakta; server par HMAC milao aur amount bhi jaancho.`,
    `**Webhook ko express.json ke baad verify karna.** Parse hone ke baad bytes badal jaate aur signature kabhi match nahi karta; express.raw se raw body par verify karo.`],
  quiz:[
    {q:`Razorpay signature kaise banta aur verify hota?`, a:`**HMAC-SHA256** ([[order_id|payment_id]], **key_secret**). Server wahi nikaal kar milata ([[validatePaymentVerification]]). Asli me payment id badalne par **false.**`},
    {q:`Razorpay me key_secret aur webhook secret me farak?`, a:`**key_secret** API calls aur payment signature ke liye; **webhook secret** dashboard me webhook ke liye alag, raw body ke HMAC ke liye. Dono secret, sirf server par.`}],
  recap:`Razorpay: key_id/key_secret (server), orders.create (amount paise integer, receipt, notes), Checkout.js (order_id, handler), handler ka response server par verify (HMAC order|payment, key_secret, timing-safe), amount ka milan, capture. Webhook: X-Razorpay-Signature, raw body, webhook secret. Test/live keys alag.`,
  can:[`Razorpay me order banakar checkout kholkar signature server par verify kar sakte ho.`, `Razorpay webhook ko raw body ke saath surakshit tarah sambhal sakte ho.`]},

{ i:5, slug:'cashfree-integration-order-payment-session-return-url', icon:'code', title:'Cashfree integration — order creation, payment session, return URL',
  hook:`Cashfree ka dhaancha thoda alag hai: server par **order banta**, jawab me ek **payment_session_id** (ek **ek baar ka darwaza-parchi**) milti; client us parchi se **checkout kholta**; phir user **return_url** par wapas aata. Aur wapas aane par **sirf URL dekhkar paid mat maan lo**: **server se order ka status poochho.**`,
  points:[
    `**Setup:** Cashfree dashboard me **Sandbox** me [[App ID (client id)]] aur [[Secret Key]]. **Node SDK:** [[pnpm add cashfree-pg]] (asli me **6.0.6**). **Naya style:** [[new Cashfree(CFEnvironment.SANDBOX, clientId, clientSecret)]] (production me [[CFEnvironment.PRODUCTION]]). **Asli me instance bana kar methods dekhe:** [[PGCreateOrder]], [[PGFetchOrder]], [[PGOrderFetchPayments]], [[PGOrderCreateRefund]], [[PGVerifyWebhookSignature]]. (Purane tutorials me [[Cashfree.XClientId = ...]] wala **static** tareeka milega; **version dekho**.)`,
    `**Amount ka farak (dhyan!):** Cashfree ke SDK type me [[order_amount]] **rupee me, do decimal tak** ("**10.15 means Rs 10 and 15 paisa**"), **paise me nahi** (Razorpay/Stripe jaisa nahi). **Apna amount paise me rakho** aur **gateway ko dete waqt** [[(paise / 100)]] ([[Number((49900 / 100).toFixed(2))]] = [[499]]). **Ek helper** me hi badlo, warna **100 guna** galti ho sakti.`,
    `**Order banana (server):** [[PGCreateOrder({ order_id: 'ord_7', order_amount: 499, order_currency: 'INR', customer_details: { customer_id, customer_phone, customer_email }, order_meta: { return_url: 'https://site/return?order_id={order_id}', notify_url: 'https://site/webhooks/cashfree' } })]]. **[[order_id]]** tumhara (alphanumeric, [[_]], [[-]]). **[[return_url]]** me [[{order_id}]] placeholder. **[[notify_url]]** https, webhook ke liye. **Response me [[payment_session_id]]** (SDK type me maujood; **verify karo**).`,
    `**Idempotency aur request id:** SDK ka [[PGCreateOrder(request, x_request_id, x_idempotency_key)]]: **teesra argument [[x_idempotency_key]]** (asli type me dekha). **Double click par ek hi order** banane ke liye **apni idempotency key** do (aage ke topic me). **[[order_expiry_time]]** se **purane order khud expire.**`,
    `**Client par checkout:** **Cashfree JS SDK** (**[[@cashfreepayments/cashfree-js]]** ya script): [[const cashfree = await load({ mode: 'sandbox' }); cashfree.checkout({ paymentSessionId, redirectTarget: '_self' })]] (**verify karo** naam/version). User **UPI/card** se bharta, phir **[[return_url]]** par wapas. **Secret key kabhi client par nahi**; client ko **sirf [[payment_session_id]].**`,
    `**return_url par kya karein (zaroori):** user wapas aaya ([[/return?order_id=ord_7]]). **Ye URL koi bhi kholkar likh sakta**, isliye **"paid" mat maano.** **Server par [[PGFetchOrder(order_id)]]** se **[[order_status]]** ([[PAID]] / [[ACTIVE]] / [[EXPIRED]]) poochho (aur [[PGOrderFetchPayments]] se payment ki detail), **amount milao**, phir **DB me paid.** **User ko "check ho raha" dikhao**, **final status DB se.**`,
    `**Webhook (asli me chalaya sirf signature):** Cashfree headers: [[x-webhook-signature]] aur [[x-webhook-timestamp]]. **Algorithm (SDK ne apne aap sach kiya):** **base64( HMAC-SHA256( timestamp + rawBody, client_secret ) ).** [[cashfree.PGVerifyWebhookSignature(signature, rawBody, timestamp)]]. **Asli test:** sahi signature par **parse hua event** laut aaya; **galat par** [[Generated signature and received signature did not match.]]. **Raw body zaroori**, **express.raw.**`,
    `**Events:** [[PAYMENT_SUCCESS_WEBHOOK]], [[PAYMENT_FAILED_WEBHOOK]], [[PAYMENT_USER_DROPPED_WEBHOOK]], refund events (**naam verify karo**). **Idempotent fulfill** (event id/ cf_payment_id par dedupe). **200 jaldi** do, **bhaari kaam queue me.** **Webhook version** dashboard me chuno (**verify**), payload shape version par nirbhar.`,
    `**Galtiyan:** (1) **order_amount paise me** de diya (100 guna). (2) **return_url ke URL se hi "paid"** maan liya. (3) **payment_session_id ko bahut der baad** use (expire). (4) **Secret client par.** (5) **Webhook raw body nahi.** (6) **x-api-version/SDK version** purane docs se. (7) **Sandbox aur production keys/URL** mix. (8) **order_id dobara use** (unique chahiye). (9) **notify_url http** (https chahiye).`
  ],
  code:{demo:false, src:`// SERVER   (cashfree-pg 6.0.6; live calls maine nahi chalaye - sirf SDK ke methods aur webhook signature asli me)
import { Cashfree, CFEnvironment } from 'cashfree-pg';
import express from 'express';

const cashfree = new Cashfree(CFEnvironment.SANDBOX, process.env.CASHFREE_APP_ID, process.env.CASHFREE_SECRET);

const toRupees = (paise) => Number((paise / 100).toFixed(2));          // Cashfree order_amount RUPEE me (asli type me likha)

app.post('/orders', async (req, res) => {
  const plan = getPlan(req.body.planId);                                // price server se
  const { data } = await cashfree.PGCreateOrder({
    order_id: 'ord_' + localOrderId, order_amount: toRupees(plan.amount), order_currency: 'INR',
    customer_details: { customer_id: String(userId), customer_phone: phone, customer_email: email },
    order_meta: { return_url: 'https://site.com/return?order_id={order_id}', notify_url: 'https://site.com/webhooks/cashfree' },
  }, undefined, idempotencyKey);                                        // x_idempotency_key (SDK type me)
  res.json({ paymentSessionId: data.payment_session_id });              // client ko sirf ye
});

// return_url par: URL par bharosa nahi, server se poochho
app.get('/return', async (req, res) => {
  const { data } = await cashfree.PGFetchOrder(req.query.order_id);     // order_status: PAID / ACTIVE / EXPIRED
  // amount milao, phir DB me paid (idempotent fulfill)
});

// webhook (asli me chalaya: sahi sig -> event; galat -> "Generated signature and received signature did not match.")
app.post('/webhooks/cashfree', express.raw({ type: '*/*' }), (req, res) => {
  try {
    const event = cashfree.PGVerifyWebhookSignature(req.get('x-webhook-signature'), req.body.toString('utf8'), req.get('x-webhook-timestamp'));
    // event.object: dedupe, fulfill
    res.sendStatus(200);
  } catch { res.sendStatus(400); }
});`, note:`Cashfree me amount rupee me, session id se checkout, return_url par server se status poochho, webhook me timestamp+rawBody ka HMAC. SDK ke methods aur signature asli me chale; live calls nahi.`},
  mistakes:[
    `**Cashfree me order_amount paise me dena.** Wo rupee me (do decimal) leta, isliye 100 guna charge ho sakta; ek helper se paise ko rupee me badlo.`,
    `**return_url par aaye user ko dekhkar hi paid maan lena.** URL koi bhi kholkar likh sakta; PGFetchOrder se server par status aur amount jaancho.`],
  quiz:[
    {q:`Cashfree ka basic flow kya hai?`, a:`Server par **PGCreateOrder** (amount rupee me, return_url, notify_url) -> **payment_session_id** -> client **checkout** -> user **return_url** par -> server **PGFetchOrder** se status/amount -> DB me paid; saath me **webhook**.`},
    {q:`Cashfree webhook signature kaise verify hota?`, a:`**base64(HMAC-SHA256(timestamp + rawBody, client secret))**; headers x-webhook-signature aur x-webhook-timestamp. SDK ka [[PGVerifyWebhookSignature]] (asli me sahi par event, galat par error).`}],
  recap:`Cashfree: cashfree-pg, new Cashfree(env, id, secret). PGCreateOrder (order_amount RUPEE me, return_url, notify_url, idempotency key) -> payment_session_id -> client checkout -> return_url par PGFetchOrder se verify. Webhook: timestamp + raw body HMAC base64, PGVerifyWebhookSignature. Live calls verify; amount helper.`,
  can:[`Cashfree order, payment session aur return_url flow sahi tarah laga sakte ho.`, `Cashfree ke amount (rupee) aur webhook signature ka dhyan rakh sakte ho.`]},

{ i:6, slug:'stripe-integration-checkout-session-payment-intents-elements', icon:'code', title:'Stripe integration — Checkout Session, Payment Intents, Elements',
  hook:`Stripe do raaste deta: **Checkout (hosted page)** = **readymade counter**, tum sirf grahak ko bhej do; aur **Payment Intents + Elements** = **apna counter**, apni design, par zimmedari zyada. **Shuru me hosted Checkout**: kam code, kam risk, sab methods. Aur **webhook ka signature** maine **asli me chalaya.**`,
  points:[
    `**Setup:** Stripe dashboard **Test mode** me [[sk_test_...]] (secret, server) aur [[pk_test_...]] (publishable, client). **SDK:** [[pnpm add stripe]] (asli me **v23**). [[const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)]]. **Dhyan:** Stripe India ki **upalabdhta aur niyam** (naye accounts, INR, international) **badalte rehte**; **verify karo.**`,
    `**Checkout Session (hosted) — sabse aasaan:** [[const session = await stripe.checkout.sessions.create({ mode: 'payment', line_items: [{ price_data: { currency: 'inr', product_data: { name: 'Node course' }, unit_amount: 49900 }, quantity: 1 }], success_url, cancel_url, client_reference_id: String(orderId), metadata: { orderId } })]]; **[[res.redirect(303, session.url)]]**. **[[unit_amount]] chhoti unit me** (paise). **[[metadata]]** me apna orderId (webhook me wapas). **Live call maine nahi chalaya.**`,
    `**success_url ka jaal:** user **success_url** par wapas aaye to **paid mat maano** (koi bhi URL kholega). [[success_url: 'https://site/success?session_id={CHECKOUT_SESSION_ID}']]; wahan **server se** [[stripe.checkout.sessions.retrieve(session_id)]] ka [[payment_status === 'paid']] dekho, aur **asli confirm webhook se.** **Sirf redirect par access nahi.**`,
    `**Payment Intents + Elements (custom UI):** **server:** [[stripe.paymentIntents.create({ amount: 49900, currency: 'inr', automatic_payment_methods: { enabled: true }, metadata: { orderId } })]] -> [[client_secret]] client ko. **client:** **Stripe.js + Elements** ([[<PaymentElement />]]) se form; [[stripe.confirmPayment({ elements, confirmParams: { return_url } })]]. **Card data Stripe ke iframe me** (tumhare server par nahi). **Zyada control**, par **3DS/redirects/states ka khud dhyan.**`,
    `**Payment Intent ke states:** [[requires_payment_method]] -> [[requires_confirmation]] -> [[requires_action]] (3DS) -> [[processing]] -> [[succeeded]] ([[canceled]]/failure). **Tumhara order [[paid]]** sirf [[succeeded]] par (webhook [[payment_intent.succeeded]]). **Ek order = ek PaymentIntent** (dobara use, naya nahi: retry par wahi intent).`,
    `**Webhook (asli me chalaya):** endpoint me **raw body** aur [[Stripe-Signature]] header: [[stripe.webhooks.constructEvent(rawBody, sigHeader, endpointSecret)]] ([[whsec_...]]). **Asli natije:** sahi payload par event ([[checkout.session.completed]], orderId milta); **payload badla** -> [[StripeSignatureVerificationError]]; **reserialize (indent)** par bhi **error**; **purana timestamp (1 ghanta)** -> [[Timestamp outside the tolerance zone]] (**default 300s**); **galat secret** -> error. **Isliye [[express.raw]].**`,
    `**Kaun se events:** [[checkout.session.completed]] (par **[[payment_status]] [[paid]]** dekho; **UPI/bank jaise async methods** me [[checkout.session.async_payment_succeeded]] aur [[...failed]]), [[payment_intent.succeeded]], [[payment_intent.payment_failed]], [[charge.refunded]], [[charge.dispute.created]], subscriptions ke [[invoice.paid]] aadi (**verify karo**). **Sirf wahi events subscribe** karo jo chahiye.`,
    `**Idempotency key (Stripe ki built-in):** [[stripe.paymentIntents.create(params, { idempotencyKey: 'order-7-v1' })]] (SDK ka doosra argument; **verify karo**). **Wahi key + wahi params** = **wahi jawab, dobara charge nahi.** **Key apne order se** banao ([[order-<id>]]). Webhook ke events par **[[event.id]]** se dedupe.`,
    `**Galtiyan:** (1) **Sirf success_url par access.** (2) **Webhook raw body nahi.** (3) **Secret key client par** ([[pk_]] aur [[sk_]] ulte). (4) **unit_amount rupee me.** (5) **async payment events** (UPI/bank) ko na sambhalna. (6) **Har retry par naya PaymentIntent** (duplicate). (7) **Test aur live webhook secret mix.** (8) **metadata me orderId nahi** (milan mushkil). (9) **Stripe CLI/test events** se webhook test nahi kiya.`
  ],
  code:{demo:false, src:`// SERVER  (checkout.sessions.create live call maine nahi chalaya; webhook signature asli me chalaya, stripe v23)
import Stripe from 'stripe';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.post('/checkout', async (req, res) => {
  const plan = getPlan(req.body.planId);                                  // price server se
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price_data: { currency: 'inr', product_data: { name: plan.name }, unit_amount: plan.amount }, quantity: 1 }],
    success_url: 'https://site.com/success?session_id={CHECKOUT_SESSION_ID}',
    cancel_url: 'https://site.com/cancel',
    client_reference_id: String(orderId), metadata: { orderId: String(orderId) },
  }, { idempotencyKey: 'order-' + orderId });                              // double click = ek hi session
  res.redirect(303, session.url);
});

// webhook (RAW body)
app.post('/webhooks/stripe', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try { event = stripe.webhooks.constructEvent(req.body, req.get('stripe-signature'), process.env.STRIPE_WEBHOOK_SECRET); }
  catch (err) { return res.status(400).send('bad signature'); }
  if (event.type === 'checkout.session.completed' && event.data.object.payment_status === 'paid') { /* dedupe event.id, fulfill */ }
  res.json({ received: true });
});

// Asli natije: valid -> checkout.session.completed (orderId 7);  payload badla -> StripeSignatureVerificationError;
//   indent badla -> error;  1 ghanta purana timestamp -> "Timestamp outside the tolerance zone" (default 300s)`, note:`Hosted Checkout se redirect, metadata me orderId, webhook me raw body aur constructEvent. Signature ke natije asli me chale; Stripe ke live calls nahi.`},
  mistakes:[
    `**Sirf success_url par pahunchne se access dena.** URL koi bhi kholkar likh sakta; webhook ya session.retrieve se payment_status paid confirm karo.`,
    `**Retry par naya PaymentIntent ya Session banana.** Duplicate charge ka khatra badhta; ek order ka ek intent aur idempotency key rakho.`],
  quiz:[
    {q:`Checkout Session aur PaymentIntent+Elements me kab kaun?`, a:`**Checkout (hosted):** kam code/risk, sab methods, shuruaat ke liye. **PaymentIntent + Elements:** apni UI aur zyada control, par 3DS/states/redirects ka khud dhyan.`},
    {q:`Stripe webhook verify aur uski seema?`, a:`[[constructEvent(rawBody, signature, whsec)]]; raw body zaroori. Asli me tampered/reindented/galat secret par error; **purana timestamp (300s tolerance)** par bhi error.`}],
  recap:`Stripe: sk_/pk_ keys, hosted Checkout Session (price_data unit_amount, metadata orderId, success/cancel URL) ya PaymentIntent + Elements (client_secret, states, 3DS). success_url par bharosa nahi; webhook (checkout.session.completed + payment_status paid, async events) raw body + constructEvent (asli: tamper, timestamp tolerance). Idempotency key, event.id dedupe. India availability verify.`,
  can:[`Stripe Checkout Session se payment shuru karke webhook se confirm kar sakte ho.`, `Stripe webhook signature ko raw body ke saath surakshit tarah verify kar sakte ho.`]},

{ i:7, slug:'payment-webhooks-signature-retries-idempotency', icon:'zap', title:'Webhooks — signature verification, retries, idempotency',
  hook:`Courier ne **parcel diya**; tum **ghar par nahi the**, to wo **dobara aayega**, kabhi **do baar ek hi parcel** bhi chhod sakta. **Webhook** wahi: gateway tumhe **khud khabar** deta ki payment hui, **nahi pahunchi to dobara bhejta**, kabhi **duplicate** bhi. Isliye **teen kaam**: **kiska bheja hai (signature)**, **dobara aaye to kya (retry)**, **do baar aaye to ek hi baar kaam (idempotency).**`,
  points:[
    `**Webhook kyun (aur kab):** **client ka callback bharosemand nahi** (tab band, network toota, OTP ke baad browser close). **Gateway sach jaanta** aur **server-to-server** bhejta. **Isliye access/delivery webhook se pakki.** (Pichhla [[webhooks-receive-verify-signature]] ka payments wala roop.)`,
    `**Signature verify (pehla niyam):** **koi bhi tumhare URL par POST kar sakta**, isliye **har webhook ka signature jaancho.** **Razorpay:** [[X-Razorpay-Signature]] = HMAC-SHA256(**raw body**, webhook secret) hex. **Stripe:** [[Stripe-Signature]] ([[t=...,v1=...]]), **timestamp + payload**, tolerance **300s.** **Cashfree:** [[x-webhook-signature]] = base64 HMAC(**timestamp + raw body**). **Teeno SDK ke functions asli me chalaye** (valid true, tamper false).`,
    `**Raw body ka niyam (sabse aam galti):** signature **exact bytes** par. [[express.json()]] ke baad **dobara stringify** karoge to **spaces/key-order badal** sakte. **Asli test:** reserialized body par Razorpay [[false]], Stripe **error.** **Hal:** webhook route par [[express.raw({ type: 'application/json' })]] (**[[app.use(express.json())]] se pehle** mount), **verify ke baad** [[JSON.parse(req.body.toString())]].`,
    `**Timing-safe compare:** signature milate waqt [[crypto.timingSafeEqual]] (buffer **barabar lambai** ke; pehle length check). **Simple [[===]]** se **timing attack** ka (chhota) khatra. **Replay se bachao:** Stripe me **timestamp tolerance**; baaki me **event id dedupe.**`,
    `**Retries kaise chalte:** gateway **200 (2xx) ka intezaar** karta; **non-2xx ya timeout** par **dobara bhejta** (kuch ghante/din tak, **backoff** ke saath; **exact schedule har gateway ka alag, verify karo**). **Isliye:** (1) **jaldi 200** do (2-5 sec ke andar). (2) **bhaari kaam queue me** (BullMQ; pichhla [[background-jobs-bullmq]]). (3) **galat signature par 400**, **temporary dikkat par 5xx** (retry chahiye to).`,
    `**Idempotency (kitni baar bhi aaye, ek hi baar kaam):** **(1) Event id dedupe:** [[webhook_events(eventId PRIMARY KEY)]], [[INSERT OR IGNORE]]; [[changes === 0]] to **duplicate**, **200 do, kuch mat karo.** **(2) Conditional update:** [[UPDATE orders SET status='paid' WHERE id=? AND status='created']]. **(3) Entitlement par UNIQUE** ([[orderId UNIQUE]]). **Asli test: 1 callback + 3 webhook ek saath = fulfilled 1.**`,
    `**Transaction ka mudda:** **event id insert aur fulfill ek hi transaction** me ho. Agar **insert ho gaya par fulfill beech me crash**, to **event "processed" likha par kaam adhoora**, retry **duplicate maan kar** chhod dega. **Hal:** [[BEGIN ... COMMIT]] me dono, ya **"processed" flag fulfill ke baad.** (Mere chhote demo me insert pehle hai; **production me transaction.**)`,
    `**Out-of-order aur galat amount:** events **kram se na aayein** ([[payment.failed]] ke baad [[captured]]); **state machine** ka niyam (**paid se wapas nahi**, **pehle se paid ho to ignore**). **Amount/currency milao** (asli test: galat amount ka webhook **fulfill nahi hua**, **flag/alert** karo). **Aise events log karke review.**`,
    `**Galtiyan:** (1) **Signature nahi.** (2) **Raw body nahi.** (3) **Dedupe nahi** (double fulfill). (4) **Der se 200** (retry ki barish). (5) **Handler me bhaari kaam** (timeout). (6) **Sab errors par 200** (galti chhup gayi) ya **sab par 500** (loop). (7) **Event id/transaction ka dhyan nahi.** (8) **Webhook URL public aur guessable bina signature.** (9) **Local test nahi** (tunnel/CLI). (10) **Secret test/live mix.**`
  ],
  code:{demo:false, src:`// asli me chalaya (payapp.mjs): raw body + HMAC + event-id dedupe + conditional update
app.post('/webhooks/razorpay', express.raw({ type: 'application/json' }), (req, res) => {      // express.json() se PEHLE
  const sig = req.get('x-razorpay-signature') ?? '';
  const expected = crypto.createHmac('sha256', WH_SECRET).update(req.body).digest('hex');      // raw bytes
  const ok = sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  if (!ok) return res.status(400).json({ error: 'bad signature' });

  const event = JSON.parse(req.body.toString('utf8'));
  const eventId = req.get('x-razorpay-event-id') ?? event.id;
  const ins = db.prepare('INSERT OR IGNORE INTO webhook_events (eventId, type, receivedAt) VALUES (?, ?, ?)')
                .run(eventId, event.event, new Date().toISOString());
  if (ins.changes === 0) return res.json({ ok: true, duplicate: true });                       // dobara aaya: 200, kuch nahi

  if (event.event === 'payment.captured') { const p = event.payload.payment.entity; fulfill(p.order_id, p.id, p.amount); }
  res.json({ ok: true });                                                                       // jaldi 200
});
// fulfill: amount milao -> UPDATE ... WHERE status='created' (changes==0 to ruk) -> entitlement (orderId UNIQUE)

// Asli natije:
//  galat signature -> 400 | galat amount (sahi sig) -> fulfill nahi, order 'created' | 1 callback + 3 webhook (ek saath) -> fulfilled 1, duplicates 2
//  reserialized body ka signature != raw body ka signature
// Production: event-id insert + fulfill ek TRANSACTION me.`, note:`Signature, raw body, event-id dedupe, conditional update aur entitlement unique, teeno mil kar duplicate se bachate. Production me insert aur fulfill ek transaction me.`},
  mistakes:[
    `**Webhook me signature ya raw body verify na karna.** Koi bhi nakli event bhej kar muft access le sakta; raw bytes par HMAC aur timing-safe compare karo.`,
    `**Duplicate event ke liye dedupe na lagana.** Retry se ek payment par do baar access ya do invoice bante; event id PRIMARY KEY, conditional update aur entitlement UNIQUE rakho.`],
  quiz:[
    {q:`Webhook me teen zaroori suraksha/sahi-pan ke kaam?`, a:`**(1) Signature** (raw body par HMAC, timing-safe), **(2) jaldi 200 + bhaari kaam queue me** (retry se bachne), **(3) idempotency** (event id dedupe, conditional update, UNIQUE entitlement).`},
    {q:`Raw body kyun zaroori?`, a:`Signature **exact bytes** par banta. express.json ke baad dobara stringify karne par spaces/order badal kar signature match nahi karta (asli me Razorpay false, Stripe error). express.raw route par, json se pehle.`}],
  recap:`Webhook: gateway se server, bharosemand raasta. Signature (Razorpay hex HMAC raw body; Stripe t+v1, 300s tolerance; Cashfree base64 HMAC timestamp+body), raw body, timing-safe. Retries: jaldi 2xx, queue. Idempotency: event id dedupe, conditional update, UNIQUE entitlement, transaction. Out-of-order, amount milan. Asli test: 1 callback + 3 webhook = 1 fulfill.`,
  can:[`Payment webhook ko signature, raw body aur dedupe ke saath surakshit bana sakte ho.`, `Retries aur duplicate events ke bawajood ek hi baar fulfill karwa sakte ho.`]},
];

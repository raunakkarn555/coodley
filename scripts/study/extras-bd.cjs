// Extra depth for Stage 2.5 · Payments · topics 0-8
module.exports = {
'how-online-payments-work-gateway-acquirer-issuer-networks-upi': {
  deep:[
    ['Paisa ka safar', `Card payment me **customer ka bank (issuer)**, **merchant ka bank (acquirer)** aur beech me **card network** (Visa, Mastercard, RuPay) hote. **Gateway** in sab tak ek hi API se pahunchata. **Authorization** turant, **settlement** (paisa bank me) kuch din baad. Isliye "payment success" aur "bank me paisa" **alag ghadi** par hote. (Timeline gateway ke hisaab se, **verify karo**.)`],
    ['UPI alag kyun', `**UPI** card network ke bajaye **NPCI ke rail** par chalta: **VPA/QR/intent**, user **apne app me PIN** daalta. Tumhare server ko **PIN ya bank detail** kabhi nahi milti. Status kai baar **pending** rehta, isliye **webhook** zaroori. (Limits aur rules badalte, **verify karo**.)`]],
  compare:{title:'Payment ke khiladi', head:['Khiladi','Kaam','Tumhare liye'], rows:[
    ['Issuer','Customer ka bank','Approve/decline karta'],
    ['Acquirer','Merchant ka bank','Paisa leke settle karta'],
    ['Network','Visa/RuPay/NPCI','Beech ka rasta'],
    ['Gateway','Razorpay/Cashfree/Stripe','Tumhara API, in sab ko jodta']]},
  before:[['http-status-codes','Status codes ka aadhar.']],
  after:[['indian-payment-options-upi-cards-netbanking-wallets-emi','Bharat ke tareeke.'],['payment-flow-create-order-collect-client-verify-server','Poora flow.']] },

'indian-payment-options-upi-cards-netbanking-wallets-emi': {
  deep:[
    ['Kaun sa tareeka kab', `**UPI** sabse zyada use hota aur sasta (kai jagah fees kam/zero, **verify karo**). **Cards** me 3DS/OTP, international cards ke alag charges. **Netbanking** bank par nirbhar, kabhi dheema. **Wallets** aur **EMI/Pay-later** conversion badha sakte par fees alag. **Checkout me wahi dikhao jo tumhare grahak use karte.**`],
    ['Paise integer me', `Razorpay/Stripe me amount **paise (smallest unit)** me, Cashfree me **rupees do decimal ke saath** (SDK type se dekha). **Float kabhi nahi:** [[19.99 * 100]] = **1998.9999999999998** (asli me chalaya). Apne DB me **paise integer**, gateway ke format me **ek jagah** badlo.`]],
  compare:{title:'Tareeke', head:['Tareeka','Fayda','Dhyan'], rows:[
    ['UPI','Tez, sasta, sabka','Pending status aam'],
    ['Card','Sab jagah chalta','3DS, chargeback'],
    ['Netbanking','Bank se seedha','Dheema, drop-off'],
    ['EMI/Wallet','Badi kharid me madad','Alag fees/rules']]},
  before:[['how-online-payments-work-gateway-acquirer-issuer-networks-upi','Gateway ka dhaancha.']],
  after:[['razorpay-vs-cashfree-vs-stripe-fees-features-onboarding','Gateway chunna.']] },

'razorpay-vs-cashfree-vs-stripe-fees-features-onboarding': {
  deep:[
    ['PaymentProvider adapter', `Teeno ko seedha code me bikherne ke bajaye **ek interface** rakho: [[createOrder]], [[verify]], [[parseWebhook]], [[refund]]. **Gateway badalna** ya **kai gateway** chalana tab aasaan, aur **tests me fake provider** lagta. Ye adapter agle sab topic me kaam aata.`],
    ['Fees aur onboarding', `**Fees, settlement time, KYC, Stripe India ki uplabdhta** sab badalte rehte; main yahan **numbers nahi** deta. **Har gateway ki pricing page aur onboarding** khud dekho (**verify karo**). **Sandbox me mere gateways tak nahi pahunch**, isliye live API calls maine nahi chalaye.`]],
  compare:{title:'Teen gateway', head:['Pehlu','Razorpay','Cashfree','Stripe'], rows:[
    ['Amount unit','Paise','Rupees (2 decimal)','Smallest unit (paise)'],
    ['Order ka naam','orders.create','PGCreateOrder','Checkout Session / PaymentIntent'],
    ['Webhook signature','HMAC hex, raw body','base64 HMAC(timestamp+body)','Stripe-Signature header'],
    ['SDK','razorpay 2.9','cashfree-pg 6.0','stripe 23']]},
  before:[['indian-payment-options-upi-cards-netbanking-wallets-emi','Tareeke.']],
  after:[['payment-flow-create-order-collect-client-verify-server','Flow.'],['razorpay-integration-orders-api-checkout-signature','Razorpay.']] },

'payment-flow-create-order-collect-client-verify-server': {
  deep:[
    ['Teen kadam, teen bharose', `**1) Server order banata** (price DB se). **2) Client paisa leta** (gateway ka checkout, card details tumhare server ko nahi). **3) Server verify karta** (signature + amount) aur webhook se pakka. **Client par bharosa nahi**, isliye amount client se kabhi nahi.`],
    ['Order status ki state machine', `[[created -> paid]], side raaste [[failed]], [[expired]], [[refunded]]. **Conditional update** ([[WHERE status='created']]) se ek hi baar paid. Aadhi state ya skip ki gayi state hi **bug ki jad** hoti.`]],
  compare:{title:'Kaun kya karta', head:['Kadam','Kaun','Bharosa'], rows:[
    ['Price tay','Server (DB)','Pura'],
    ['Paisa lena','Gateway checkout','Gateway par'],
    ['Callback','Browser','Kam, verify karo'],
    ['Webhook','Gateway server','Signature ke saath pakka']]},
  before:[['environment-variables-env-secrets-never-hardcode','Secrets env me.'],['crypto-module','HMAC.']],
  after:[['razorpay-integration-orders-api-checkout-signature','Razorpay me.'],['payment-webhooks-signature-retries-idempotency','Webhooks.']] },

'razorpay-integration-orders-api-checkout-signature': {
  deep:[
    ['Signature ka asli test', `Signature = **HMAC-SHA256(order_id + "|" + payment_id, key_secret)** hex. SDK ke [[validatePaymentVerification]] se (asli me chalaya): **sahi = true, badla hua payment id = false, galat secret = false.** Taqabil ke liye [[crypto.timingSafeEqual]] bhi chalta.`],
    ['Key aur secret ka bantwara', `**key_id** frontend me ja sakta, **key_secret** kabhi nahi. **Webhook secret** alag cheez (dashboard me tay). Dono env me, test aur live alag. **Live orders/refund API maine chalaye nahi; verify karo.**`]],
  compare:{title:'Do secret', head:['Cheez','Kahan','Kaam'], rows:[
    ['key_id','Frontend theek','Checkout kholna'],
    ['key_secret','Sirf server','Payment signature, API auth'],
    ['webhook secret','Sirf server','Webhook signature']]},
  before:[['payment-flow-create-order-collect-client-verify-server','Flow.']],
  after:[['cashfree-integration-order-payment-session-return-url','Cashfree.']] },

'cashfree-integration-order-payment-session-return-url': {
  deep:[
    ['Cashfree ki khaas baatein', `**order_amount rupees me do decimal** ke saath (paise nahi). Order banane par **payment_session_id** milta jise frontend SDK kholta. **return_url** user ko wapas lata, **notify_url** (https) par webhook aata. Return URL par aane ka matlab **paid nahi**, **order fetch ya webhook** se pakka karo.`],
    ['Webhook verify', `Signature = **base64(HMAC-SHA256(timestamp + rawBody, secret))**. SDK ka [[PGVerifyWebhookSignature(signature, rawBody, timestamp)]] (asli me chalaya): sahi par parsed event, galat par error "Generated signature and received signature did not match". **Live sandbox call nahi chalayi; verify karo.**`]],
  compare:{title:'Return vs Notify', head:['URL','Kaun bulata','Bharosa'], rows:[
    ['return_url','User ka browser','Nahi, sirf UX'],
    ['notify_url','Cashfree server','Haan, signature ke baad']]},
  before:[['razorpay-integration-orders-api-checkout-signature','Razorpay.']],
  after:[['stripe-integration-checkout-session-payment-intents-elements','Stripe.']] },

'stripe-integration-checkout-session-payment-intents-elements': {
  deep:[
    ['Checkout Session vs PaymentIntent', `**Checkout Session**: Stripe ka bana-banaya hosted page, sabse jaldi aur surakshit. **PaymentIntent + Elements**: apna UI, zyada kaam. **Naya project to Checkout Session se shuru karo.** Orders ki id [[metadata]] me bhejo taaki webhook me pehchan ho.`],
    ['Webhook me raw body', `[[stripe.webhooks.constructEvent(rawBody, header, secret)]] (asli me chalaya, v23): sahi payload event deta, **badla ya re-serialize kiya body error** deta, **ek ghante purana timestamp** "outside tolerance" (default 300s). **Isliye express.raw**, express.json nahi.`]],
  compare:{title:'Stripe ke raaste', head:['Raasta','Kaam','Mehnat'], rows:[
    ['Checkout Session','Hosted page','Kam'],
    ['PaymentIntent + Elements','Apna UI','Zyada'],
    ['Billing','Subscriptions','Alag']]},
  before:[['cashfree-integration-order-payment-session-return-url','Cashfree.']],
  after:[['payment-webhooks-signature-retries-idempotency','Webhooks.']] },

'payment-webhooks-signature-retries-idempotency': {
  deep:[
    ['Raw body ka khel', `Signature **bhejne wale ke exact bytes** par bani. **JSON parse karke dobara string** banaya (indent badla) to signature **alag** (asli me dikha: sahi raw body true, re-serialized false). **Isliye webhook route json middleware se pehle express.raw.** Pichhla [[webhooks-receive-verify-signature]].`],
    ['Retries aur jaldi 200', `Gateway **200 na mile to retry** karta (der tak, kai baar; schedule **verify karo**). Isliye **event id dedupe**, **bhaari kaam queue me**, **jaldi 200.** Galat signature par **400**, nakli request ko kuch nahi.`]],
  compare:{title:'Webhook ke niyam', head:['Niyam','Kyun'], rows:[
    ['express.raw','Signature exact bytes par'],
    ['Signature verify','Nakli request rokna'],
    ['Event id dedupe','Retry se duplicate nahi'],
    ['Jaldi 200 + queue','Timeout se retry toofan nahi']]},
  before:[['webhooks-receive-verify-signature','Webhook basics.'],['build-retry-exponential-backoff','Retry.']],
  after:[['idempotency-keys-duplicate-payment-protection','Idempotency.']] },

'idempotency-keys-duplicate-payment-protection': {
  deep:[
    ['Key kahan banti', `**Checkout page par ek baar** [[crypto.randomUUID()]], **retry par wahi key.** Server par **UNIQUE** column. Asli me: wahi key 8 parallel requests par **8 x 200 aur 1 row**; par ye **SQLite sync hone se** hua, **Postgres me UNIQUE + catch** zaroori (sach race wahin).`],
    ['Key ke saath payload bhi', `Wahi key par **alag payload** aaye to **error** do, chup-chaap purana order mat lautao; warna **bug chhup** jaata. Stripe jaise gateway yahi karte (**verify karo**).`]],
  compare:{title:'Duplicate ke raaste', head:['Raasta','Kya rokta','Layer'], rows:[
    ['Idempotency key','Client retry/double click','Order banana'],
    ['Webhook event id','Gateway retry','Webhook'],
    ['Conditional update','Race','Fulfill'],
    ['UNIQUE entitlement','Code bug','DB aakhri']]},
  before:[['payment-webhooks-signature-retries-idempotency','Webhooks.'],['rate-limiting-express-rate-limit','Rate limit.']],
  after:[['subscriptions-and-recurring-billing','Subscriptions.']] },
};

// Extra depth for Stage 2.5 · Payments · topics 9-17
module.exports = {
'subscriptions-and-recurring-billing': {
  deep:[
    ['State machine', `Subscription ki states: [[trialing]], [[active]], [[past_due]], [[canceled]]. **currentPeriodEnd** tak access, **renewal webhook** par badhta. **cancelAtPeriodEnd** se cycle ke ant tak access. Access hamesha **DB ki entitlement** se.`],
    ['Proration aur dunning (asli hisaab)', `Rs 999 se Rs 1999 par **cycle ke beech** badlo (30 din, 20 baaki): credit **66600**, naya charge **133267**, net **66667** paise (code me chalaya). **Dunning**: fail par din 1, 3, 5, 7 retry, phir cancel. **Mandate/e-mandate ke RBI niyam verify karo.**`]],
  compare:{title:'Subscription states', head:['State','Access','Agla'], rows:[
    ['active','Haan','Renewal ya cancel'],
    ['past_due','Grace tak','Retry ya cancel'],
    ['canceled','Period ant tak','Khatam']]},
  before:[['idempotency-keys-duplicate-payment-protection','Idempotency.']],
  after:[['refunds-disputes-and-chargebacks','Refund aur dispute.']] },

'refunds-disputes-and-chargebacks': {
  deep:[
    ['Refund ki seema', `**Total refund <= paid** hona chahiye. Asli me Rs 499 par **20000 ok**, phir **40000 mana** (total > 49900). Refund bhi **idempotent** (key) aur **admin role + audit log** ke saath. Refund par **entitlement revoke** aur **credit note**.`],
    ['Dispute kya', `**Chargeback**: customer bank ke paas gaya, bank paisa wapas kheenchta. Tumhe **tay samay me proof** dena hota (deadline gateway/network ka, **verify karo**). Cashfree SDK me dispute APIs hain ([[PGFetchOrderDisputes]], [[PGUploadDisputesDocuments]]); live nahi chalaye.`]],
  compare:{title:'Refund vs Chargeback', head:['Pehlu','Refund','Chargeback'], rows:[
    ['Shuru kisne','Tumne','Customer ke bank ne'],
    ['Control','Tumhare haath','Proof dena'],
    ['Kharcha','Fees wapas nahi aksar (verify)','Fees + penalty sambhav']]},
  before:[['subscriptions-and-recurring-billing','Subscriptions.']],
  after:[['payment-security-pci-dss-never-store-card-data','Security.']] },

'payment-security-pci-dss-never-store-card-data': {
  deep:[
    ['Card data kabhi nahi', `**Card number/CVV tumhare server par kabhi na aaye**: gateway ka **hosted checkout/iframe** use karo, tumhe sirf **token/payment id** milta. Isse **PCI scope** bahut chhota. **PCI DSS ke levels aur zaroorat verify karo.**`],
    ['Logs aur secrets', `**Logs me card, secret, signature nahi** ([[what-to-log-never-log-secrets-passwords-pii]]). **HTTPS/HSTS**, **helmet**, **rate limit**, **admin MFA**. Secrets env/secret manager me, **frontend me kabhi nahi.**`]],
  compare:{title:'Kya store karo', head:['Cheez','Karo?'], rows:[
    ['Card number/CVV','Kabhi nahi'],
    ['Payment/Order id','Haan'],
    ['Gateway token','Haan, gateway ka'],
    ['Last 4 digits','Aksar theek (verify)']]},
  before:[['ssl-tls-lets-encrypt-certbot-https-hsts','HTTPS.'],['helmet-security-headers','Helmet.']],
  after:[['gst-invoices-reconciliation-basics-indian-businesses','GST invoices.']] },

'gst-invoices-reconciliation-basics-indian-businesses': {
  deep:[
    ['Invoice number ka niyam', `FY-wise **unique serial**, GST niyam me aam taur par **16 akshar tak** (**CA se verify karo**). Pehle [[INV/2026-27/000123]] **18 akshar** nikla, isliye [[INV/26-27/00001]] (15). Nayi FY (April) par counter dobara 1.`],
    ['Race ke bina serial', `**BEGIN IMMEDIATE transaction** me counter table badhao; **orderId UNIQUE** se duplicate fulfill par wahi invoice (asli me chalaya, node:sqlite). Jaanch: **base+cgst+sgst+igst = total** (0 galat rows).`]],
  compare:{title:'GST split (Rs 499, 18%, inclusive)', head:['Prakaar','Base','Tax'], rows:[
    ['Intra-state','42288','CGST 3806 + SGST 3806'],
    ['Inter-state','42288','IGST 7612']]},
  before:[['payment-security-pci-dss-never-store-card-data','Security.'],['background-jobs-bullmq','PDF queue me.']],
  after:[['payments-testing-test-mode-cards-upi-ids-webhook-tunnels','Testing.']] },

'payments-testing-test-mode-cards-upi-ids-webhook-tunnels': {
  deep:[
    ['Bina gateway ke test', `Khud **signed payload** banao: Stripe ka [[generateTestHeaderString]], Razorpay/Cashfree me wahi HMAC. CI me **internet aur gateway ke bina** poora webhook raasta test hota. Test cards/UPI ids **docs se verify karo**, maine nahi chalaye.`],
    ['Race ka test', `[[Promise.all]] se 1 callback + 3 webhooks: **fulfilled = 1, entitlements = 1** (asli me). **Postgres par bhi chalao**, SQLite sync hone se sach race nahi dikhata.`]],
  compare:{title:'Local webhook', head:['Tareeka','Fayda','Dhyan'], rows:[
    ['ngrok/cloudflared','Public https URL','URL badalta, signature zaroori'],
    ['Stripe CLI','Tunnel nahi chahiye','Sirf Stripe'],
    ['Khud signed POST','CI me chalta','Gateway ki asli galtiyan nahi dikhti']]},
  before:[['supertest-express-integration-tests','Supertest.'],['test-database-sqlite-testcontainers','Test DB.']],
  after:[['build-checkout-flow-order-verify-webhook-status-page','Checkout banao.']] },

'build-checkout-flow-order-verify-webhook-status-page': {
  deep:[
    ['Status page ka polling', `Har 2s [[GET /orders/:id]], 60s tak; [[paid]] par course link, timeout par "baad me check/email". **Sach DB ka status**, URL ya client flag ka nahi. Webhook baad me bhi access de deta.`],
    ['Jaanch ki list (chalaya)', `amount:1 ignore | wahi key = reused | galat sig 400 | galat amount fulfill nahi | race = 1 | access 402 -> 200, doosre user 402 | fake verify 400 | refund 20000 ok, 40000 mana.`]],
  compare:{title:'Teen guard', head:['Guard','Kaam'], rows:[
    ['Price server se','Client amount andekha'],
    ['Signature + amount','Nakli success rokna'],
    ['Idempotent fulfill','Duplicate rokna']]},
  before:[['payments-testing-test-mode-cards-upi-ids-webhook-tunnels','Testing.'],['custom-error-classes','Errors.']],
  after:[['project-paid-course-subscription-system','Poora project.']] },

'project-paid-course-subscription-system': {
  deep:[
    ['Entitlement table', `**Access ka sach ek table**: [[entitlements(userId, resource, validUntil)]]. One-time me NULL, subscription me currentPeriodEnd. **Ek [[hasAccess]]**, har route me wahi. Refund/cancel par revoke.`],
    ['Admin aur operations', `Refund button (role + audit log), webhook delivery log, reconciliation report, stuck orders, alerts (webhook fail, payment error rate). Video ke liye **signed URL** ([[file-storage-s3-cloudinary-presigned-urls]]).`]],
  compare:{title:'Teen alag cheez', head:['Cheez','Matlab'], rows:[
    ['Order','Kharid ka irada'],
    ['Payment','Asli paisa'],
    ['Entitlement','Access ka haq']]},
  before:[['build-checkout-flow-order-verify-webhook-status-page','Checkout.'],['background-jobs-bullmq','Queue.']],
  after:[['interview-never-charged-twice-or-access-without-payment','Interview.']] },

'interview-never-charged-twice-or-access-without-payment': {
  deep:[
    ['Jawab ka dhaancha', `**Teen darr** (double charge, bina paid access, paid par access nahi) -> **server source of truth** -> **teen layer** (key+UNIQUE, conditional update, event-id+entitlement UNIQUE) -> **reconciliation se pakadna**.`],
    ['Follow-up', `**Postgres me race?** UNIQUE + catch ya SELECT FOR UPDATE. **100% guarantee?** Nahi, isliye pakadna aur refund bhi.`]],
  compare:{title:'Kaun si layer kya rokti', head:['Layer','Rokta'], rows:[
    ['Idempotency key','Client retry'],
    ['Event-id dedupe','Webhook retry'],
    ['Conditional update','Race'],
    ['UNIQUE entitlement','Code bug']]},
  before:[['project-paid-course-subscription-system','Project.']],
  after:[['interview-why-webhooks-if-client-gets-success-callback','Webhook interview.']] },

'interview-why-webhooks-if-client-gets-success-callback': {
  deep:[
    ['Callback kab nahi aata', `Tab band, net gaya, UPI pending, **renewal, refund, dispute** (user hai hi nahi). Webhook in sab me **server tak seedha** aata.`],
    ['Webhook bhi sirf sanket', `Duplicate, der se, kabhi miss: **signature + dedupe + idempotent + reconciliation + stuck orders ko gateway se poochna.**`]],
  compare:{title:'Callback vs Webhook', head:['Pehlu','Callback','Webhook'], rows:[
    ['Kahan se','Browser','Gateway server'],
    ['Bharosa','Kam','Signature ke baad pakka'],
    ['Kaam','Tez UX','Reliability']]},
  before:[['interview-never-charged-twice-or-access-without-payment','Pichhla interview.'],['webhooks-receive-verify-signature','Webhook basics.']],
  after:[['why-background-jobs-email-image-reports-webhooks','Agla chapter.']] },
};

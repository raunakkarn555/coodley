// Stage 2.5 · Chapter c2-5-4 · topics 0-3
module.exports = [
{ i:0, slug:'how-online-payments-work-gateway-acquirer-issuer-networks-upi', icon:'layers', title:'How online payments work — gateway, acquirer, issuer, card networks, UPI',
  hook:`Dukaan par jab tum card swipe karte ho, **ek second me** paisa grahak ke bank se dukaandar ke bank tak ghoomta hai, **beech me kai hath.** Ye **dhaancha samajhna** zaroori hai, kyunki **"payment fail kyun hua", "paisa kat gaya par order nahi"** jaise sawalon ke jawab **isi safar** me chhupe hain. **Hum paisa nahi chalate, hum sirf sahi darwaze par dastak dete hain.**`,
  points:[
    `**Kaun kaun shamil hai:** **(1) Customer** (card/UPI wala). **(2) Merchant (tum)** (bechne wale). **(3) Payment gateway** (Razorpay, Cashfree, Stripe: **tumhari website/app aur bank ke beech ka pul**). **(4) Acquirer (acquiring bank)** (**merchant ka bank**, jisme paisa aakhir me aata). **(5) Issuer (issuing bank)** (**grahak ka bank**, jisne card/account diya). **(6) Card network** (Visa, Mastercard, RuPay: **dono banks ke beech niyam aur raasta**).`,
    `**Card payment ka safar (saral):** grahak card details dalta (**gateway ke secure form me**) -> gateway **acquirer** ko bhejta -> acquirer **card network** ke zariye **issuer** se poochhta "**is card me paisa hai? card sahi hai?**" -> issuer **authorize** karta (paisa **rok** leta, abhi kata nahi) -> jawab wapas -> **capture** (paisa asli me **charge**) -> **settlement**: kuch din baad **tumhare bank account me**, **fees kat kar.** **Authorize aur capture alag** cheezein hain.`,
    `**3-D Secure / OTP (authentication):** issuer **"kya ye asli malik hai?"** puchta: **OTP, app approval.** India me **RBI ke niyam** se online card payment par **additional authentication (AFA)** aam. **Fayda:** chori ke card se kharidi **kam.** **Dhyan:** user **OTP me atak** sakta; payment **pending** state aati (isliye **webhook** zaroori; aage ke topics).`,
    `**UPI ka safar (alag dhaancha):** **NPCI** ka system. Grahak **UPI app** (PhonePe, GPay, Paytm) se **VPA** ([[name@bank]]) ya **QR** se bhejta. **Dono bank accounts ke beech seedha** transfer, **UPI PIN** se authenticate. **Collect request** (merchant maange, user app me approve) ya **intent** (app khul jaata). **Card network nahi, NPCI.** Fees aam taur par **kam ya shunya** (niyam badalte rehte, **verify karo**).`,
    `**Payment gateway vs payment aggregator:** **Gateway** = **technology** (payment ka rasta). **Aggregator (PA)** = **tumhari taraf se paisa lekar tumhe settle** karta (Razorpay/Cashfree RBI-licensed aggregators). **Tumhe alag se acquirer se contract nahi** (aggregator sambhalta). **Fayda:** **jaldi onboarding**, ek hi integration me **card+UPI+netbanking+wallet.** (**RBI ke PA niyam; verify karo.**)`,
    `**Payment ke states:** **created** (order bana) -> **authorized** (paisa roka) -> **captured** (kata) -> **settled** (tumhare bank me). Ya **failed**, **refunded**, **disputed.** **Razorpay** me aam taur par **auto-capture** (verify). **Tumhare database ka order** isi ke saath **sync** rehna chahiye. Jo state **sirf client ne bataya** use maan lena **sabse badi galti.**`,
    `**Time aur asynchronous (zaroori soch):** payment **turant** hota dikhta par **actually asynchronous**: **user ne OTP ke baad browser band kar diya**, **bank ka jawab der se aaya**, **network toota.** **Paisa kat gaya par tumhe pata nahi.** Isliye **server par verify + webhook** (**gateway tumhe khud batata**). Ye **poore chapter ki neev** hai.`,
    `**Tumhara kaam kya (aur nahi):** **tum card number kabhi nahi chhoote** (gateway ka hosted form/Elements; **PCI** ka bojh nahi: aage ka topic). **Tum karte ho:** (1) **server par order banate (price server se)**, (2) **gateway ko dikhate**, (3) **result server par verify**, (4) **webhook se confirm**, (5) **access/delivery**, (6) **refund/records.** **Paisa chalane ka kaam gateway ka.**`,
    `**Galtiyan:** (1) **Client ki "payment success" par bharosa.** (2) **Authorize aur capture ka farak na jaanna** (paisa roka par kata nahi). (3) **Sirf ek raasta** (sirf card; UPI bahut users ka pasandida). (4) **Card details apne server par.** (5) **Pending state ka plan nahi.** (6) **Settlement ko turant maan lena** (kuch din lagte). (7) **Gateway/network ke uptime ka plan nahi.**`
  ],
  code:{demo:false, src:`// Payment ka safar (idea; koi live gateway call nahi)

// CARD
// customer --card+OTP--> [gateway: Razorpay/Cashfree/Stripe] --> [acquirer: merchant ka bank]
//          --> [card network: Visa/Mastercard/RuPay] --> [issuer: customer ka bank]
//   issuer: AUTHORIZE (paisa roka)  -->  CAPTURE (kata)  -->  SETTLEMENT (kuch din baad, fees kat kar)

// UPI
// customer --UPI app + PIN--> [NPCI] --> merchant ka bank   (collect ya intent)

// Order ke states (tumhare DB me):
//   created -> authorized -> captured/paid -> settled     (ya failed / refunded / disputed)

// Tumhari zimmedari:  order server par banao (price server se) -> gateway -> server par VERIFY -> webhook se confirm -> access
// Gateway ki:         card data, OTP/3DS, paisa chalana
// Yaad:  client ka "success" sirf ek SANKET hai, saboot nahi.`, note:`Card aur UPI ka safar, payment ke states, aur tumhari zimmedari. Live gateway calls nahi; ye dhaancha samajhne ke liye.`},
  mistakes:[
    `**Browser ke "payment success" ko hi sachchai maan lena.** User OTP ke baad tab band kar sakta ya network toot sakta; server par verify aur webhook se confirm karo.`,
    `**Authorize aur capture ko ek samajhna.** Authorize me paisa sirf roka jaata aur capture ke baad hi kata mana jaata; order ko sahi state me rakho.`],
  quiz:[
    {q:`Card payment me gateway, acquirer, issuer aur network ka rol?`, a:`**Gateway:** tumhara pul. **Acquirer:** merchant ka bank. **Issuer:** grahak ka bank (authorize karta). **Network (Visa/RuPay):** dono banks ke beech raasta/niyam. Phir capture aur settlement.`},
    {q:`Payment asynchronous kyun hai aur isse kya seekhte hain?`, a:`OTP, bank ki der, network toot jaana: **client ko result mile ya na mile, paisa kat sakta.** Isliye **server par verify** aur **webhook** zaroori.`}],
  recap:`Customer, merchant, gateway, acquirer, issuer, card network. Card: authorize -> capture -> settlement; 3DS/OTP. UPI: NPCI, collect/intent, kam fees (verify). Aggregator vs gateway. States: created, authorized, captured, settled, failed, refunded, disputed. Payment asynchronous: server verify + webhook. Card data kabhi apne server par nahi.`,
  can:[`Card aur UPI payment ka safar aur kaun kya karta samjha sakte ho.`, `Payment ke states aur asynchronous hone ki wajah se webhook ki zaroorat bata sakte ho.`]},

{ i:1, slug:'indian-payment-options-upi-cards-netbanking-wallets-emi', icon:'map', title:'Indian payment options — UPI, cards, netbanking, wallets, EMI',
  hook:`India me **log kai tarah se bhugtan** karte: kisi ke paas **UPI app**, kisi ke paas **credit card**, kisi ka **bank ki net-banking**, kisi ko **EMI** chahiye. **Sirf ek tareeka** doge to **kai grahak laut jaayenge.** Har tareeke ke **apne niyam, kharcha aur jhanjhat**; isliye jaanna zaroori ki **kaun kab kaam aata.**`,
  points:[
    `**UPI (sabse pasandida):** **VPA/QR/intent** se, **UPI PIN.** **Fayda:** **turant**, **saste ya shunya fees** (niyam badalte; **verify karo**), **bahut log**; chhote amount ke liye perfect. **Dhyan:** **per-transaction limit** (aam taur par bade amount ki seema; bank/category par nirbhar, **verify karo**), **UPI app ya bank down** ho sakta, **collect request** me **user ko approve karna** padta (pending state).`,
    `**Cards (debit/credit):** **Visa, Mastercard, RuPay.** **Fayda:** **international bhi** (credit card), **credit card par rewards/EMI**, **recurring** (tokenized). **Nuksan:** **fees zyada**, **OTP/3DS ka drop-off**, **fraud/chargeback ka khatra.** **RBI niyam:** **card details merchant ko store nahi** karne (**tokenization**: asli number ki jagah **token**; **verify karo**).`,
    `**Netbanking:** user **apne bank ke login** par bheja jaata, wahan **authorize**, phir wapas. **Fayda:** bade amount, bank-bharosa. **Nuksan:** **bank-wise success rate alag** (kuch bank ke pages dheeme), **redirect ka jhanjhat**, **mobile par kharab UX.** **Bahut banks** ki list gateway sambhalta.`,
    `**Wallets (Paytm, PhonePe wallet, Amazon Pay etc.):** **pehle se bhara balance.** **Fayda:** tez, ek click. **Nuksan:** **balance kam ho sakta**, **wallet-wise integration/fees**, UPI ke aane se **upyog kam** (par chalta hai). **Gateway par ek toggle** hota (**verify karo**).`,
    `**EMI aur BNPL:** **Card EMI** (credit card par 3/6/9/12 mahine), **no-cost EMI** (merchant ya brand kharcha uthata), **cardless EMI** (bina card), **Pay Later/BNPL.** **Fayda:** **mehnge products** (course, electronics) ki **bikri badhti.** **Dhyan:** **fees/subvention** merchant par, **eligibility** user par, **niyam alag** (**verify karo**).`,
    `**International payments:** **foreign cards, USD/EUR.** **Dhyan:** **multi-currency** (Razorpay/Stripe me alag settings; **verify karo**), **currency conversion**, **RBI/FEMA** ke niyam aur **documentation** (export of services), **zyada fees**, **zyada fraud.** **Amount ki unit** alag: **INR paise, USD cents, JPY me koi chhota unit nahi** (zero-decimal).`,
    `**Currency aur amount (zaroori aadat):** **hamesha integer, sabse chhoti unit me.** ₹499.00 = **49900 paise.** **Float mat** ([[0.1 + 0.2 = 0.30000000000000004]]; asli me [[19.99 * 100 = 1998.9999999999998]]). **Server par gunana-bhaag integer me**, [[Math.round]] ek jagah. Razorpay/Cashfree/Stripe teeno **chhoti unit** mangte (Cashfree me kuch endpoints ka amount **rupee me** ho sakta, **docs me dekho**).`,
    `**Konsa option dikhayein:** **Gateway ka hosted checkout** (Razorpay Checkout, Stripe Checkout) **sab options khud dikhata** (aur **order ke hisaab se** filter), **aapko har ek jodna nahi padta.** **Custom UI** me sirf wo dikhao jo **aapke users** chalate. **Data dekho:** **kaunse method se kitna success/kitna drop** (gateway dashboard). **Mobile-first**: UPI intent sabse aasaan.`,
    `**Galtiyan:** (1) **Sirf card** (UPI chhoda). (2) **Amount float/rupee me.** (3) **Wallet/EMI ke niyam bina padhe** promise. (4) **International ke liye sirf INR.** (5) **Method-wise success rate na dekhna.** (6) **Hosted checkout ki jagah poora custom** (zyada kaam, zyada risk). (7) **Limits aur fees ke "verify" na karna** (jo main bataun use bhi). (8) **Failed payment par koi vikalp nahi** (doosra method).`
  ],
  code:{demo:false, src:`// Amount: hamesha integer, sabse chhoti unit me   (asli me chalaya)
console.log(0.1 + 0.2);              // 0.30000000000000004
console.log(19.99 * 100);            // 1998.9999999999998   <- float ka dhokha
console.log(Math.round(19.99 * 100)); // 1999   (par behtar: shuru se paise me rakho)

const price = { currency: 'INR', amount: 49900 };   // Rs 499.00 = 49900 paise
// USD: cents (499 = $4.99).  JPY: zero-decimal (500 = 500 yen).

// Methods: UPI | Card (Visa/Mastercard/RuPay) | Netbanking | Wallet | EMI/Pay Later | International
// Hosted checkout (Razorpay Checkout / Stripe Checkout) ye sab khud dikhata.
// Dekho: dashboard me "method-wise success rate"  -> UPI aur card ka alag hota.

// UPI: limits, fees, rules badalte rehte  -> NPCI/gateway docs se verify karo`, note:`Har tareeke ke fayde-nuksan. Amount hamesha integer paise me; float ka dhokha asli me dekha.`},
  mistakes:[
    `**Amount ko float ya rupee me rakhna.** Paise ka hisaab bigad jaata (19.99 * 100 = 1998.9999999999998); hamesha integer paise me rakho aur ek jagah round karo.`,
    `**Sirf card ka option dena.** India me UPI sabse pasandida; usse hatane se bahut grahak laut jaate, hosted checkout me sab methods rakho.`],
  quiz:[
    {q:`UPI aur card payment me tum kya farak dekhoge?`, a:`**UPI:** NPCI, turant, kam fees, PIN; limits aur pending/app down ka dhyan. **Card:** Visa/Mastercard/RuPay, fees zyada, 3DS/OTP drop-off, tokenization, international aur EMI.`},
    {q:`Amount integer paise me kyun?`, a:`Float me **0.1+0.2 = 0.30000000000000004** jaisi galti; paise ka hisaab bigadta. **49900** jaisa integer rakho, gateway bhi chhoti unit me leta.`}],
  recap:`UPI (pasandida, kam fees, limits verify), cards (tokenization, 3DS), netbanking, wallets, EMI/BNPL, international (currency, FEMA verify). Amount hamesha integer chhoti unit me (INR paise, USD cents, JPY zero-decimal). Hosted checkout sab methods dikhata; method-wise success rate dekho.`,
  can:[`Indian payment methods ke fayde-nuksan bata sakte ho.`, `Amount ko integer paise me sahi tarah sambhal sakte ho.`]},

{ i:2, slug:'razorpay-vs-cashfree-vs-stripe-fees-features-onboarding', icon:'swap', title:'Razorpay vs Cashfree vs Stripe — fees, features, onboarding',
  hook:`Teen dukaanein: **Razorpay** (India me sabse jaana-pehchana), **Cashfree** (tez settlement/payouts ke liye pasandida), **Stripe** (duniya bhar ka, developer-friendly). **Kaunsa "sabse achha"** koi nahi; **tumhare grahak, tumhari team, aur tumhare product** ke hisaab se chunna. Yahan **sochne ka dhaancha** hai, **paise ke aankde nahi** (wo badalte rehte hain).`,
  points:[
    `**Pehle imaandari ki baat:** **fees, limits, onboarding ke niyam aur har feature badalte rehte hain.** Main yahan **koi pakka rate nahi** likh raha; **teeno ke pricing page par khud dekho** (verify karo). **Mera sandbox in teeno ke servers tak pahunch nahi paaya**, to **live API maine nahi chalaya**; SDK aur signature wale hisse **asli me** chalaye.`,
    `**Razorpay:** India me **bahut istemaal**, **Standard Checkout (Checkout.js)**, **Orders API**, **UPI/cards/netbanking/wallets/EMI**, **Subscriptions**, **Payment Links**, **Route (marketplace split)**, **dashboard, docs aur community bahut**. **Fayda:** **dhera tutorials**, jaldi shuru. **Dhyan:** **fees aur settlement ke plan** (verify), account **KYC** me samay. Node SDK: [[razorpay]] (asli me **2.9.8** install kiya).`,
    `**Cashfree:** **Payment Gateway, Payouts, Subscriptions, Auto Collect (virtual accounts), Verification**; **tez settlements** ke liye jaana jaata (**verify karo**). **Order -> payment_session_id -> Cashfree JS checkout** ka dhaancha. **Fayda:** **payouts aur settlement ki khubi**, kai fintech use case. **Dhyan:** API **versioning** ([[x-api-version]] header), docs ke version.`,
    `**Stripe:** **global**, **Checkout (hosted)**, **Payment Intents + Elements**, **Billing (subscriptions)**, **Connect (marketplaces)**, **bahut accha API/docs/SDK/test tools**. **Dhyan (India):** **naye accounts ki upalabdhta/niyam alag**, **INR ke liye aur international payments ke niyam** (**verify karo**: Stripe India par kya khula hai). **Fayda:** agar **bahar ke grahak** ya SaaS subscriptions. Node SDK: [[stripe]] (asli me chalaya: webhook signature).`,
    `**Tulna ke sawal (kaun sa chunna):** (1) **Grahak kahan** (India vs duniya)? (2) **Kaunse methods** (UPI zaroori? international?)? (3) **Subscriptions/recurring** chahiye (e-mandate, autopay)? (4) **Marketplace/split payments**? (5) **Settlement ki speed** aur **fees** (verify)? (6) **Onboarding/KYC** ka samay aur documents? (7) **Developer experience** (docs, test mode, webhook tools)? (8) **Support** aur **uptime ka record**? (9) **Lock-in** (kitna aasaan badalna)?`,
    `**Onboarding (kaise shuru):** **business ya individual**, **KYC** (PAN, bank account, kai baar GST/business proof), **website/app review** (kuch gateways **live URL, privacy policy, refund policy, terms, contact** maangte), **test mode turant**, **live mode review ke baad.** **Kuch din lag** sakte; **project ke deadline me jaldi shuru karo.** **Documents aur policies pehle taiyar.** (Niyam gateway ke hisaab se; **verify karo**.)`,
    `**Vendor lock-in kam karo (design):** **apna [[PaymentProvider]] interface** ([[createOrder()]], [[verifyPayment()]], [[handleWebhook()]], [[refund()]]) aur **har gateway ka alag adapter.** **Apne DB me gateway-neutral order/payment tables** ([[provider]], [[providerOrderId]], [[providerPaymentId]]). **Fayda:** kal Razorpay se Cashfree jaana ya **dono saath** (fallback) chalana **aasaan.** **Shuru me ek hi gateway**, par **dhaancha** aisa.`,
    `**Mera mashwara (shuruaati):** **India me bechne wale** product (course, e-commerce) ke liye **Razorpay ya Cashfree** (dono me **UPI/cards/netbanking/wallet**), **bahar ke grahak / SaaS subscriptions** ke liye **Stripe** (jahan uplabdh). **Is chapter me teeno ka integration** dikhega taaki **tum sahi chun sako.** **Tumhara faisla** apne data (fees quote, KYC, support) par.`,
    `**Galtiyan:** (1) **Sirf blog padhkar** fees maan lena (khud pricing dekho). (2) **Onboarding der se shuru** (launch atka). (3) **Gateway ke objects seedha poore code me** (lock-in). (4) **Test mode me sab chala, live me pehli baar** (alag keys, alag settings). (5) **Webhook/refund/dispute ka plan nahi** gateway chunte waqt. (6) **Fees me GST** bhool jaana (hisaab me). (7) **Ek hi gateway par poora bharosa** (downtime ka plan). (8) **Policies (refund/terms) bina** live aana.`
  ],
  code:{demo:false, src:`// Gateway-neutral design (lock-in kam)
interface PaymentProvider {
  createOrder(input: { orderId: number; amount: number; currency: string }): Promise<{ providerOrderId: string; clientPayload: unknown }>;
  verifyPayment(input: Record<string, string>): Promise<{ ok: boolean; providerPaymentId?: string }>;
  handleWebhook(rawBody: Buffer, headers: Record<string, string>): Promise<{ eventId: string; type: string; providerOrderId?: string; providerPaymentId?: string; amount?: number }>;
  refund(providerPaymentId: string, amount: number): Promise<{ refundId: string }>;
}
// adapters:  RazorpayProvider | CashfreeProvider | StripeProvider   (teeno is interface ko poora karein)

// DB (gateway-neutral):
//   payments(id, orderId, provider, providerOrderId, providerPaymentId, amount, status)

// Chunne ke sawal (checklist): grahak kahan? methods? subscriptions? marketplace? settlement speed? fees (verify)? KYC samay? DX? support? lock-in?
// Fees/limits/onboarding: har gateway ke pricing page par khud dekho (badalte rehte hain).`, note:`Gateway chunne ka sochne ka dhaancha aur lock-in kam karne wala interface. Koi pakka fee yahan nahi diya, kyunki badalti rehti hain.`},
  mistakes:[
    `**Blog ya purane video se fees aur limits maan lena.** Ye badalti rehti hain; har gateway ka current pricing page dekho aur apne use case par quote maango.`,
    `**Gateway ke objects poore code me bikherna.** Badalna ya dusra jodna bahut mushkil ho jaata; apna PaymentProvider interface aur gateway-neutral tables rakho.`],
  quiz:[
    {q:`Gateway chunte waqt kaun se sawal poochhoge?`, a:`Grahak kahan (India/duniya), kaunse methods (UPI, international), subscriptions, marketplace/split, settlement speed aur fees (verify), KYC samay, developer experience, support aur lock-in.`},
    {q:`Vendor lock-in kam kaise karein?`, a:`Apna **PaymentProvider interface** (createOrder, verify, webhook, refund) aur har gateway ka **adapter**; DB me **provider + providerOrderId + providerPaymentId** jaise gateway-neutral columns.`}],
  recap:`Razorpay (India me jaana-pehchana, checkout/orders/subscriptions/route), Cashfree (payouts/settlement, payment_session_id, x-api-version), Stripe (global, Checkout/Elements/Billing/Connect; India upalabdhta verify). Fees/limits badalte: pricing page dekho. Onboarding KYC me samay. Provider interface se lock-in kam. Shuruaati mashwara use case par.`,
  can:[`Teeno gateways ko apne use case ke sawalon se tol sakte ho.`, `Lock-in kam karne wala payment interface design kar sakte ho.`]},

{ i:3, slug:'payment-flow-create-order-collect-client-verify-server', icon:'rotate', title:'Payment flow — create order on server, collect on client, verify on server',
  hook:`Restaurant me **pehle bill banta (server)**, phir **grahak paisa deta (client, gateway ke counter par)**, phir **cashier rasid milata (server verify)**, aur tab hi **khana milta.** Online payment me bhi **teen kadam**: **(1) server par order**, **(2) client par bhugtan**, **(3) server par verify.** **Beech ka kadam hi bharosemand nahi**, isliye **pehla aur teesra server ke haath me.**`,
  points:[
    `**Poora flow (sabse zaroori naksha):** **(1)** Client: "**mujhe ye plan kharidna**" -> **(2) Server:** **price apne DB se**, **order banata** (apne DB me [[created]]), **gateway par order banata**, client ko **order id** deta. **(3) Client:** gateway ka **checkout** kholta (**order id** ke saath), user **pay** karta. **(4) Gateway:** client ko **result + signature** deta. **(5) Server:** **signature verify**, order **paid**, **access**. **(6) Gateway -> Server webhook** (**doosra, bharosemand raasta**).`,
    `**Server par order kyun (aur client par nahi):** **price** client se aaya to **user DevTools se [[amount: 1]]** bhej dega. **Server ka DB hi price ka malik.** Asli test me [[POST /orders { planId, amount: 1 }]] par server ne **amount 49900** hi rakha (client ka 1 andekha). **Order id** gateway ka **us amount se bandhi** hoti; client **badal nahi** sakta.`,
    `**Client par collect:** **gateway ka hosted/embedded checkout** (card details **gateway ke iframe/page** me, tumhare server par nahi: PCI ka bojh kam). Client ko sirf **order id aur public key** milti. **Secret key kabhi client par nahi** (sirf server par; [[.env]]). **Redirect ya popup** ke baad result.`,
    `**Server par verify (sabse zaroori):** gateway **client ko signature** deta (Razorpay: [[razorpay_order_id|razorpay_payment_id]] ka **HMAC-SHA256** tumhari **key_secret** se). **Server wahi HMAC nikaalta** aur milata. **Asli test:** sahi -> [[true]]; **payment id badli** -> [[false]]; **galat secret** -> [[false]]. **Bina verify ke** koi bhi [[POST /verify { ok: true }]] bhej kar **muft access** le.`,
    `**Amount ka milan:** verify ke baad bhi **gateway ne kitna liya** woh **order ke amount** se **milao** ([[order.amount === paid.amount]]). **Asli test:** sahi signature par bhi **galat amount** ka webhook **fulfill nahi hua** (order [[created]] hi raha). **Dono check**: signature (asli hai?) + amount (poora hai?) + currency.`,
    `**Order state machine:** [[created]] -> [[paid]] -> ([[refunded]] / [[partially_refunded]]) ; [[created]] -> [[failed]]/[[expired]]. **Ek-tarfa aage** (paid se wapas created nahi). **Update conditional:** [[UPDATE orders SET status='paid' WHERE id=? AND status='created']] aur [[changes === 0]] to **pehle hi ho chuka** (duplicate/race). **Asli test me ye hi race ko roka.**`,
    `**Access/delivery sirf DB se:** course/feature ka darwaza **[[entitlements]] ya [[order.status = paid]]** dekh kar khule, **client ke "success page" ya localStorage se nahi.** **Asli test:** payment se pehle [[GET /course]] **402**, baad me **200**, doosre user ko **402.** **Success page** sirf **"status check ho raha"** dikhaye aur **server se status pooche.**`,
    `**Do raaste kyun (callback + webhook):** **callback** (client se) **tez** par **bharosemand nahi** (user tab band kar sakta); **webhook** (gateway se server) **bharosemand** par **thoda der se.** **Dono ko ek hi function (fulfill)** se chalao jo **idempotent** ho: **kitni bhi baar bulao, ek hi baar access.** Asli test: **1 callback + 3 webhook ek saath = 1 fulfillment.**`,
    `**Galtiyan:** (1) **Price client se.** (2) **Verify nahi** ya sirf client par. (3) **Amount/currency ka milan nahi.** (4) **Secret key frontend me.** (5) **Access success page se.** (6) **Order state conditional update nahi** (race). (7) **Sirf callback, webhook nahi.** (8) **Order bina create kiye gateway call** (gateway order id ka record nahi). (9) **Order expiry nahi** (purane created orders).`
  ],
  code:{demo:false, src:`// payapp.mjs  (asli me chalaya: Express 5 + node:sqlite + local signature)
app.post('/orders', (req, res) => {
  const plan = db.prepare('SELECT * FROM plans WHERE id = ?').get(req.body.planId);     // PRICE server se (client ka amount andekha)
  const gatewayOrderId = 'order_' + crypto.randomBytes(5).toString('hex');             // asli me: gateway.orders.create(...)
  db.prepare('INSERT INTO orders (userId, planId, amount, gatewayOrderId) VALUES (?, ?, ?, ?)').run(req.body.userId, plan.id, plan.amount, gatewayOrderId);
  res.json({ gatewayOrderId, amount: plan.amount });
});

app.post('/payments/verify', (req, res) => {                                            // client callback
  const { razorpay_order_id: o, razorpay_payment_id: p, razorpay_signature: s } = req.body;
  const expected = crypto.createHmac('sha256', KEY_SECRET).update(o + '|' + p).digest('hex');
  if (s !== expected) return res.status(400).json({ error: 'verify fail' });
  fulfill(o, p, db.prepare('SELECT amount FROM orders WHERE gatewayOrderId = ?').get(o)?.amount);
  res.json({ ok: true });
});

function fulfill(gatewayOrderId, paymentId, paidAmount) {                               // callback + webhook dono yahi
  const order = db.prepare('SELECT * FROM orders WHERE gatewayOrderId = ?').get(gatewayOrderId);
  if (!order || order.amount !== paidAmount) return false;                              // amount milao
  const r = db.prepare("UPDATE orders SET status='paid', paymentId=? WHERE id=? AND status='created'").run(paymentId, order.id);
  if (r.changes === 0) return false;                                                    // pehle hi paid: race/duplicate
  db.prepare('INSERT INTO entitlements (userId, planId, orderId) VALUES (?, ?, ?)').run(order.userId, order.planId, order.id);
  return true;
}
// Asli natije: client ne amount:1 bheja -> order 49900;  payment se pehle /course 402, baad 200, doosra user 402;
//   1 callback + 3 webhook ek saath -> fulfilled 1;  payment id badli -> 400;  galat amount -> fulfill nahi`, note:`Teen kadam: server par order (price server se), client par bhugtan, server par verify (signature + amount) aur ek idempotent fulfill jo callback aur webhook dono chalate.`},
  mistakes:[
    `**Price ya amount client se lena.** User DevTools me amount 1 bhej kar muft ya sasta le sakta; price hamesha server ke DB se lo.`,
    `**Bina server verify ke success page se access dena.** Koi bhi nakli success request bhej sakta; signature aur amount verify karo aur access DB se do.`],
  quiz:[
    {q:`Order server par kyun banate hain?`, a:`**Price server ke DB se** (client badal na sake), order **gateway se bandha** hota, aur **apne DB me record** rehta. Asli me client ka amount:1 andekha hua aur 49900 hi laga.`},
    {q:`Callback aur webhook dono ko ek fulfill function se kyun chalate?`, a:`Dono me se koi bhi pehle ya dono aa sakte. **Idempotent fulfill** (conditional update changes==0 check) se **kitni bhi baar bulao, access ek hi baar.** Asli me 1 callback + 3 webhook = 1 fulfillment.`}],
  recap:`Flow: server par order (price server se) -> client par gateway checkout -> server par verify (HMAC signature + amount/currency) -> webhook se confirm -> access DB se. Order state machine, conditional update. Callback + webhook ek idempotent fulfill se. Secret key sirf server par, success page se access nahi.`,
  can:[`Server-client-server payment flow sahi kram me design kar sakte ho.`, `Signature aur amount verify tathaa idempotent fulfill likh sakte ho.`]},
];

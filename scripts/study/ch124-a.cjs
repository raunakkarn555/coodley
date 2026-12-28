// Stage 8.3 · Chapter c8-3-3 Classic LLD Problems — Part 3 (Practice Set) · topics 0-4
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, git 2.43 sirf local bare repo (GitHub par kuch push nahi), mermaid-cli mmdc; sab chhote programs mere likhe): Library (limit 3, 14 din, fine 2/din fake clock, reservation queue, unpaid fine block), Food delivery dispatch (nearest idle partner, order state machine, waiting queue, 4 orders 1 partner 2000 trials), ride-sharing surge ratio (cap 3), Notification (template {var}, missing var error, exponential retry 100/200/400 ms fake clock), Rate limiter (fixed window, sliding log, sliding counter, token bucket; boundary burst test; 8 threads cap 100), ATM dispenser Chain of Responsibility (greedy vs notes {4,3} amount 6, DP), Shopping cart (paise, discount order, clamp, tax floor, last item 2 buyers 2000 trials), Logger (levels, appenders, broken appender, 8 threads x 5000 file lines), Tiny URL (base62, truncated MD5 collisions 20 bit: 170 vs andaza 191; 28 bit: 2 vs 1), KV TTL (lazy expiry), Chat (group, offline queue, DELIVERED/READ, 8 senders x 2000 seq), aur local git repo me 8 problems + README + UML PNG + run_all.sh: clone se dobara chalane par 8/8 PASS. Mere bug/mixed: ATM chain me stock ghatana maine likha hi nahi (2700 ke baad bhi 500 ka stock 5 dikha, ye mera bug) aur fail par rollback nahi; ride sharing me sirf surge aur rematch ka chhota hissa chalaya, all-reject wali line hardcoded print thi (koi claim nahi); sliding-counter ne boundary burst me 6 allowed kiye (5 limit; approximation); per-user limiters ka koi cleanup nahi (200000 limiters memory me rehte hain); KV me lazy expiry: bina padhe entries memory me rehti hain; UML class diagram me members ek line me chipke aur interface stereotype "<>" jaisa dikha (pehle jaisi meri mermaid syntax ki galti, dikhne wali PNG maine kholkar dekhi); run_all.sh me PASS ka matlab sirf exit code 0 hai, mere programs assert nahi karte (print karte hain), isliye ye asli test suite nahi; mere files ghane (dense) hain, clean code ka udaharan nahi. Nahi chalaya: Postgres/Redis, asli SMS/email provider, asli payment, GitHub (kisi real repo par push, PR, Actions), distributed rate limiter, WebSocket chat, file/database persistence for URL shortener, asli 45-minute paper design, asli interview aur judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'book', title:'Library Management System',
  hook:`**Maine Java me library banayi: limit 3 kitabein, 14 din ki avadhi, 2 rupaye per din late fine (fake clock), reservation queue, unpaid fine par naya borrow band. 4th kitab par "limit 3 reached"; 14 din ke baad 20 din par lautane par fine 12; ek din late par 2; theek due din par 0; return bina loan ke "no such loan".**`,
  points:[
    `**Requirements:** kitab (ISBN, copies), member, borrow, return, reserve, fine.`,
    `**Entities:** Book, Member, Loan (member, isbn, due day), Library; reservation ke liye queue.`,
    `**Rules (mere):** max 3 loans; ek hi kitab ki do copy ek member ko nahi; due 14 din; fine 2 per late din; unpaid fine ho to naya borrow nahi.`,
    `**Limit (asli):** A ne 3 kitabein li; 4th par IllegalStateException "limit 3 reached".`,
    `**Copies khatam (asli):** B ne 0-copy kitab maangi: "not available".`,
    `**Fine (asli):** A ne day 20 par lautayi (due 14): fine = 6 din x 2 = 12; due din par fine 0; 1 din late par 2.`,
    `**Reservation (asli):** B aur C ne queue me naam likhwaya; copy lautne par C ne try kiya to "not available (reserved for B)"; B ne borrow kiya aur queue me C bacha.`,
    `**Unpaid fine (asli):** A ka 12 baaki tha: borrow band; pay karne ke baad borrow chala.`,
    `**Edge (asli):** bina loan ke return par "no such loan"; wahi kitab dobara par "already has this book".`,
    `**Time inject:** day ek fake clock se aaya; asli date par test nahi chalte.`,
    `**Extension (nahi banaya):** kai copies ki alag ID (BookItem), search, renew, member types.`,
    `**Judge:** Java 21 ke mere tests; ek run.`
  ],
  code:{demo:false,src:`void borrow(String m, String isbn) {
  if (fines.getOrDefault(m, 0L) > 0) throw new IllegalStateException("unpaid fine " + fines.get(m));
  long cnt = loans.stream().filter(l -> l.member().equals(m)).count();
  if (cnt >= MAX) throw new IllegalStateException("limit " + MAX + " reached");
  if (avail.get(isbn) == 0) throw new IllegalStateException("not available");
  avail.merge(isbn, -1, Integer::sum); loans.add(new Loan(m, isbn, clock.day + DAYS));
}`,note:NOTE},
  mistakes:[`Fine ka hisaab system date se karna (test nahi hota).`,`Reservation ke order ka dhyaan na rakhna.`],
  quiz:[{q:'Day 20 par due 14 wali kitab ka fine mere run me?',a:'12 (6 din x 2).'},{q:'Reservation me C kyun nahi le paya?',a:'Queue me B pehle tha.'}],
  recap:`Library: limits, due date, fine, reservation queue aur edge cases.`,
  can:[`Library ka design bana sakta/sakti hoon.`,`Fine aur reservation ka logic likh sakta/sakti hoon.`] },
{ i:1, icon:'package', title:'Food delivery (Swiggy/Zomato) — restaurants, orders, delivery partner assignment',
  hook:`**Maine Java me order state machine (PLACED, ACCEPTED, PICKED_UP, DELIVERED, CANCELLED) aur nearest-idle-partner dispatch banaya. o1 ko P1, o2 ko P2 (P1 busy), o3 queue me, P1 free hone par o3 ko P1. Steps skip karne par "ACCEPTED -> DELIVERED not allowed". 4 orders 1 partner, 2000 trials: 0 galat. Restaurants ka menu/payment maine nahi banaya.**`,
  points:[
    `**Entities:** Restaurant, MenuItem, Order, DeliveryPartner, Customer, Dispatcher.`,
    `**Order state machine (asli):** PLACED -> ACCEPTED -> PICKED_UP -> DELIVERED; PLACED/ACCEPTED se CANCELLED. Allowed transitions ka map.`,
    `**Illegal move (asli):** ACCEPTED se seedha DELIVERED: "ACCEPTED -> DELIVERED not allowed"; DELIVERED ke baad cancel nahi.`,
    `**Dispatch (asli):** sabse paas wala khaali partner (Manhattan doori); P1 (0,0), P2 (5,5): o1 -> P1, o2 -> P2 jab P1 busy.`,
    `**Koi partner nahi (asli):** o3 waiting queue me; P1 free hote hi o3 ko mila (ACCEPTED).`,
    `**Tie (asli):** barabar doori par partner id se faisla (PA vs PB me PA).`,
    `**Concurrency (asli):** 4 orders ek partner par, 2000 trials: har baar ek jeeta aur queue me 3; 0 galat (synchronized assign + CAS).`,
    `**Strategy:** partner chunne ka tareeka (nearest, rating, load) Strategy se; maine sirf nearest banaya.`,
    `**Observer:** order state badalne par customer ko notification; maine nahi banaya.`,
    `**Out of scope:** payment, ETA, routing, restaurant ki menu/stock, surge.`,
    `**Doori:** maine Manhattan doori li, asli road network nahi.`,
    `**Judge:** Java 21 ke mere tests; asli maps ya GPS nahi.`
  ],
  code:{demo:false,src:`static final Map<St, Set<St>> OK = Map.of(
  St.PLACED, Set.of(St.ACCEPTED, St.CANCELLED),
  St.ACCEPTED, Set.of(St.PICKED_UP, St.CANCELLED),
  St.PICKED_UP, Set.of(St.DELIVERED), St.DELIVERED, Set.of(), St.CANCELLED, Set.of());
void go(St n) { if (!OK.get(st).contains(n)) throw new IllegalStateException(st + " -> " + n + " not allowed"); st = n; }`,note:NOTE},
  mistakes:[`State badalne ke niyam code me failay dena.`,`Partner assign ko lock ke bina rakhna.`],
  quiz:[{q:'ACCEPTED se seedha DELIVERED mere code me?',a:'Not allowed (IllegalStateException).'},{q:'Koi partner khaali nahi to order ka kya?',a:'Waiting queue me, partner free hone par assign.'}],
  recap:`Food delivery: order state machine, nearest-partner dispatch, waiting queue.`,
  can:[`Order state machine bana sakta/sakti hoon.`,`Dispatch ka safe version likh sakta/sakti hoon.`] },
{ i:2, icon:'move', title:'Ride sharing (Ola/Uber) — rider, driver, matching, fare',
  hook:`**Ye maine pichhle Stage 8.1 me cab booking me banaya tha (nearest match, fare, state machine); yahan sirf naya hissa chalaya: surge multiplier = demand/supply (cap 3). demand 20 supply 10 par 2.0 (fare 100 se 200); 50/10 par cap 3.0; supply 0 par 3.0. Driver reject par agla driver chunna: D1, D2 reject to D3. Poora matching dobara nahi banaya.**`,
  points:[
    `**Entities (pichhle chapter se):** Rider, Driver, Ride, Location, FareStrategy, Matcher.`,
    `**Surge (asli):** multiplier = demand / supply, 1.0 se 3.0 ke beech (cap). 10/10 = 1.0, 20/10 = 2.0, 50/10 = 3.0 (cap), supply 0 par 3.0.`,
    `**Fare (asli):** base 100 ko multiplier se: 100, 200, 300, 300.`,
    `**Cap kyun:** bina cap ke supply 1 par fare 50 guna ho sakti hai; cap meri pasand ka (3), asli app ka niyam nahi.`,
    `**Supply 0 ka edge:** divide-by-zero se bacho; mera niyam: max multiplier.`,
    `**Strategy:** surge ko Strategy interface (Surge { mult(demand, supply) }); mera ratio aur none (1.0) dono.`,
    `**Rejection:** driver reject kare to agla nearest, jinhone reject kiya unko chhod kar. Mere chhote test me D1, D2 reject to D3 mila.`,
    `**Sab reject:** rider ko batao ki driver nahi mila; ye maine sirf soch ke likha, code me chalaya nahi.`,
    `**Ride state machine:** REQUESTED, ACCEPTED, STARTED, COMPLETED, CANCELLED (pichhle chapter me chalaya).`,
    `**Concurrency:** ek driver do riders ko; Food delivery wale page ka dispatch jaisa lock/CAS lagta hai.`,
    `**Out of scope:** payment, map routing, ratings, pooling.`,
    `**Judge:** Java 21 ke mere chhote tests; ye page naye hisse tak seemit.`
  ],
  code:{demo:false,src:`interface Surge { double mult(int demand, int supply); }
Surge ratio = (dm, s) -> s == 0 ? 3.0 : Math.min(3.0, Math.max(1.0, (double) dm / s));
// 20/10 -> 2.0 ; 50/10 -> 3.0 (cap) ; 5/0 -> 3.0
long fare = Math.round(100 * ratio.mult(20, 10));   // 200`,note:NOTE},
  mistakes:[`Surge par cap na lagana.`,`Supply 0 par divide-by-zero.`],
  quiz:[{q:'demand 50 supply 10 par mere surge ka multiplier?',a:'3.0 (cap).'},{q:'Surge ko Strategy kyun?',a:'Alag formula bina Ride ka code badle jod sakein.'}],
  recap:`Ride sharing: matching, state machine (pichhle chapter) aur surge strategy with cap.`,
  can:[`Surge strategy likh sakta/sakti hoon.`,`Driver reject ke rematch ka plan bata sakta/sakti hoon.`] },
{ i:3, icon:'mail', title:'Notification service — channels, templates, retry, rate limit',
  hook:`**Maine Java me template (Hi {name}, OTP {otp}), missing variable error ("missing variable x"), exponential retry (100, 200, 400 ms; fake clock), aur rate limits chalaye. Retry: 2 fail ke baad 3rd call par safal, waits [100, 200]; hamesha fail par 4 calls ke baad false. Real SMS/email provider nahi chalaya.**`,
  points:[
    `**Entities:** Channel (Email, SMS, Push), Template, Notification, Sender, RetryPolicy, RateLimiter.`,
    `**Channels:** registry se (pichhle chapter ka factory); naya channel = register.`,
    `**Template (asli):** "Hi {name}, OTP {otp}" -> "Hi Asha, OTP 4821". Missing variable par IllegalArgumentException "missing variable x".`,
    `**Escape ka jaal (asli):** value me $ aur backslash ho to Matcher.quoteReplacement lagao; mere test "Pay $5\\n" sahi aaya.`,
    `**Retry (asli):** provider 2 baar 503 de to exponential backoff: waits [100, 200] ms, teesri call safal (total 300).`,
    `**Max retries (asli):** hamesha fail: 4 calls, waits [100, 200, 400], phir false; yahan dead-letter queue ya log chahiye (maine nahi banaya).`,
    `**Idempotency (theory):** retry par duplicate OTP na jaye, notification id se.`,
    `**Rate limit:** user per channel; agla page me chaar algorithms.`,
    `**Sync vs async (theory):** asli service queue (Kafka/SQS) par chalti hai; maine nahi chalaya.`,
    `**Priority (theory):** OTP turant, marketing baad me.`,
    `**Failure isolation:** ek channel fail ho to doosre chalte rahein (logger wale appender jaisa).`,
    `**Judge:** Java 21 ke mere tests; fake clock aur fake provider.`
  ],
  code:{demo:false,src:`static boolean sendWithRetry(Channel ch, String to, String msg, int max, long base, Clock clk) {
  for (int i = 1; i <= max; i++) {
    try { ch.send(to, msg); return true; }
    catch (Exception e) { if (i == max) return false; clk.ms += base << (i - 1); }   // 100, 200, 400
  }
  return false;
}`,note:NOTE},
  mistakes:[`Retry bina limit ke.`,`Template ke special characters ko escape na karna.`],
  quiz:[{q:'Mere retry ke waits?',a:'100, 200, 400 ms (exponential).'},{q:'Missing template variable par kya karein?',a:'Saaf error, adhura message nahi bhejna.'}],
  recap:`Notification: channels, templates, retry with backoff, rate limit aur failure isolation.`,
  can:[`Template aur retry likh sakta/sakti hoon.`,`Retry ki seema bata sakta/sakti hoon.`] },
{ i:4, icon:'clock', title:'Rate limiter — token bucket, sliding window as classes',
  hook:`**Maine chaar limiters Java me banaye (limit 5 per 1000 ms). Boundary burst (5 requests 900-940 ms, 5 requests 1000-1040 ms): fixed window 10 allowed, sliding log 5, sliding counter 6, token bucket 5. 8 threads x 1000 tries par bucket cap 100: allowed total 100. Per-user limiters ka cleanup maine nahi likha (200000 limiters memory me).**`,
  points:[
    `**Fixed window (asli):** har 1000 ms ka ek counter. Boundary par 900-940 ke 5 aur 1000-1040 ke 5 = 10 requests ~140 ms me; 10 allowed. Ye iski kamzori hai.`,
    `**Sliding log (asli):** har request ka time rakho, purane hatao; 5 allowed, sabse sahi, par memory limit ke barabar timestamps.`,
    `**Sliding counter (asli):** pichhli aur maujooda window ka weighted jod; us boundary test me 6 allowed (approximation, limit 5 se thoda zyada).`,
    `**Token bucket (asli):** cap 5, 5 tokens per second; t=0 par 5/8 allowed; 400 ms baad 2 token wapas (true, true, false). Burst ki ijaazat par average rate bandh.`,
    `**Thread-safety (asli):** 8 threads x 1000 tries, cap 100, refill nahi: allowed total 100 (synchronized allow).`,
    `**Per-user (asli):** u1 ko 8 me 5, u2 ko 2 me 2: alag-alag limiter.`,
    `**Memory ka jaal (asli):** 200000 users ke limiter map me hamesha rehte hain; cleanup/eviction mere code me nahi (LRU wala Cache yahin kaam aata).`,
    `**Interface:** boolean allow(long now); time inject (fake clock).`,
    `**Kab konsa (meri rai):** burst chahiye = token bucket; sabse sahi = sliding log; kam memory = sliding counter.`,
    `**Distributed (theory):** kai servers par Redis jaisa shared store; maine nahi chalaya.`,
    `**Response:** limit par 429 aur Retry-After (theory).`,
    `**Judge:** Java 21 ke mere tests; ek run.`
  ],
  code:{demo:false,src:`class TokenBucket {
  final long cap; final double perMs; double tokens; long last;
  TokenBucket(long cap, double perSec, long now) { this.cap = cap; perMs = perSec / 1000.0; tokens = cap; last = now; }
  synchronized boolean allow(long now) {
    tokens = Math.min(cap, tokens + (now - last) * perMs); last = now;
    if (tokens >= 1) { tokens -= 1; return true; }
    return false;
  }
}`,note:NOTE},
  mistakes:[`Fixed window ke boundary burst ko na dekhna.`,`Per-user limiters ko kabhi saaf na karna.`],
  quiz:[{q:'Boundary burst me fixed window ne kitne allow kiye?',a:'10 (limit 5 hone par bhi).'},{q:'Token bucket kya allow karta hai?',a:'Cap tak burst, phir refill rate par.'}],
  recap:`Rate limiter: fixed window ki kamzori, sliding log sahi, token bucket burst; memory aur thread-safety.`,
  can:[`Chaar rate limiters likh sakta/sakti hoon.`,`Boundary burst ka test likh sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

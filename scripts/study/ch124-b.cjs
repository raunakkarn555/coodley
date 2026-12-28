// Stage 8.3 · Chapter c8-3-3 Classic LLD Problems — Part 3 (Practice Set) · topics 5-9
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, git 2.43 sirf local bare repo (GitHub par kuch push nahi), mermaid-cli mmdc; sab chhote programs mere likhe): Library (limit 3, 14 din, fine 2/din fake clock, reservation queue, unpaid fine block), Food delivery dispatch (nearest idle partner, order state machine, waiting queue, 4 orders 1 partner 2000 trials), ride-sharing surge ratio (cap 3), Notification (template {var}, missing var error, exponential retry 100/200/400 ms fake clock), Rate limiter (fixed window, sliding log, sliding counter, token bucket; boundary burst test; 8 threads cap 100), ATM dispenser Chain of Responsibility (greedy vs notes {4,3} amount 6, DP), Shopping cart (paise, discount order, clamp, tax floor, last item 2 buyers 2000 trials), Logger (levels, appenders, broken appender, 8 threads x 5000 file lines), Tiny URL (base62, truncated MD5 collisions 20 bit: 170 vs andaza 191; 28 bit: 2 vs 1), KV TTL (lazy expiry), Chat (group, offline queue, DELIVERED/READ, 8 senders x 2000 seq), aur local git repo me 8 problems + README + UML PNG + run_all.sh: clone se dobara chalane par 8/8 PASS. Mere bug/mixed: ATM chain me stock ghatana maine likha hi nahi (2700 ke baad bhi 500 ka stock 5 dikha, ye mera bug) aur fail par rollback nahi; ride sharing me sirf surge aur rematch ka chhota hissa chalaya, all-reject wali line hardcoded print thi (koi claim nahi); sliding-counter ne boundary burst me 6 allowed kiye (5 limit; approximation); per-user limiters ka koi cleanup nahi (200000 limiters memory me rehte hain); KV me lazy expiry: bina padhe entries memory me rehti hain; UML class diagram me members ek line me chipke aur interface stereotype "<>" jaisa dikha (pehle jaisi meri mermaid syntax ki galti, dikhne wali PNG maine kholkar dekhi); run_all.sh me PASS ka matlab sirf exit code 0 hai, mere programs assert nahi karte (print karte hain), isliye ye asli test suite nahi; mere files ghane (dense) hain, clean code ka udaharan nahi. Nahi chalaya: Postgres/Redis, asli SMS/email provider, asli payment, GitHub (kisi real repo par push, PR, Actions), distributed rate limiter, WebSocket chat, file/database persistence for URL shortener, asli 45-minute paper design, asli interview aur judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'monitor', title:'ATM machine — state machine, cash dispenser chain',
  hook:`**Is page me sirf dispenser chain naya hai (ATM ka state machine maine Stage 8.1 me chalaya tha). Chain of Responsibility 500/200/100: 2700 ke liye {500: 5, 200: 1}; 700 sirf 500 ke note par "cannot dispense remaining 200"; notes {4, 3} par amount 6 greedy fail (remaining 2) par DP ne {3: 2} diya. Mera bug: chain stock ghatati nahi aur fail par rollback nahi.**`,
  points:[
    `**Pichhla kaam:** ATM ka state machine (IDLE, CARD_INSERTED, AUTHENTICATED) Stage 8.1 me chala chuka; yahan dispenser par dhyaan.`,
    `**Chain of Responsibility:** 500 ka handler apne note nikalta hai, bacha hua 200 ko, phir 100 ko (Express chain jaisa).`,
    `**Asli run:** 2700 => {500: 5, 200: 1} (stock plenty); 800 (500 x 1 aur 100 x 3) => {500: 1, 100: 3}.`,
    `**Fail (asli):** 700 par sirf 500 ke note ho to "cannot dispense remaining 200"; 1000 par 500 x 1 aur 100 x 2 se "remaining 300".`,
    `**Limited stock (asli):** 500 x 2 ke saath 600 maanga to FAIL "remaining 100" (100 ka note nahi); 1000 => {500: 2}.`,
    `**Standard notes par greedy (asli):** {500, 200, 100} aur 100 se 3000 tak step 100, stock bahut: greedy hamesha chala.`,
    `**Greedy toot-ta hai (asli):** notes {4, 3}, amount 6: greedy 4 leta hai, bacha 2, fail; par 3 + 3 se ho sakta tha. DP (bounded) ne {3: 2} diya.`,
    `**Seekha:** greedy tabhi theek jab notes ek-dusre ke multiple hon; warna DP.`,
    `**Mera bug (asli):** mere chain me stock ghatane ki line nahi thi (2700 ke baad bhi 500 ka stock 5 dikha), aur fail par pehle nikle notes wapas nahi. Asli ATM me dono zaroori.`,
    `**Atomicity:** pehle plan banao (kitne notes), phir sab ek saath nikalo/ghatao; adhura na rahe.`,
    `**Concurrency:** ek ATM par ek hi session; stock par lock jab kai threads.`,
    `**Judge:** Java 21 ke mere tests; asli hardware nahi.`
  ],
  code:{demo:false,src:`abstract class Disp {
  final int note; int stock; Disp next;
  void dispense(long amt, Map<Integer,Integer> out) {
    long k = Math.min(amt / note, stock);
    if (k > 0) { out.put(note, (int) k); amt -= k * note; }   // stock ghatana: meri kami
    if (amt > 0) { if (next == null) throw new IllegalStateException("cannot dispense remaining " + amt); next.dispense(amt, out); }
  }
}`,note:NOTE},
  mistakes:[`Dispense ke baad stock na ghatana.`,`Greedy ko har note set par sahi maan lena.`],
  quiz:[{q:'Notes {4, 3} par 6 ke liye greedy kyun fail?',a:'4 leta hai, bacha 2 koi note nahi; 3+3 chhoot gaya.'},{q:'Mere chain ka bug?',a:'Stock ghatta nahi aur fail par rollback nahi.'}],
  recap:`ATM dispenser: Chain of Responsibility, greedy ki seema aur stock/rollback ka dhyaan.`,
  can:[`Dispenser chain likh sakta/sakti hoon.`,`Greedy ki seema bata sakta/sakti hoon.`] },
{ i:6, icon:'box', title:'Online shopping cart — products, cart, discounts, payment',
  hook:`**Maine Java me cart paise me banaya. Subtotal 28000. Discount ka order: 10 percent phir flat 500 = 24700; flat 500 phir 10 percent = 24750. Bade discount par total 0 (clamp). 18 percent tax 1999 par 2358 (359.82 ko 359 floor). Aakhri item par 2 buyers, 2000 trials: 0 galat. Payment aur order flow maine nahi chalaya.**`,
  points:[
    `**Entities:** Product, CartItem (sku, price, qty), Cart, Discount (Strategy), Order, Payment.`,
    `**Paise (asli):** price long paise me; subtotal 3 x 1000 + 25000 = 28000.`,
    `**Discount Strategy:** interface Disc { long apply(long paise); } percent, flat, aur aise aur.`,
    `**Order matter karta hai (asli):** 10 percent phir flat 500: 28000 -> 25200 -> 24700. Flat phir percent: 27500 -> 24750. Dono "sahi" par alag; business niyam tay karo.`,
    `**Clamp (asli):** 100 paise ke cart par 500 ka discount: total 0, negative nahi.`,
    `**Tax rounding (asli):** 1999 par 18 percent = 359.82; integer division se 359, total 2358. Rounding niyam saaf likho.`,
    `**Stock (asli):** aakhri item par 2 buyers: synchronized take se 2000 trials me har baar ek hi ko mila.`,
    `**Reserve vs deduct:** cart me daalne par stock rokna ya checkout par; mera test sirf checkout par ghatane ka tha.`,
    `**Price badla:** cart me daalte waqt ka price ya checkout ka; niyam tay karo (maine nahi chalaya).`,
    `**Payment (theory):** Adapter ke peeche gateway; fail par stock wapas (BookMyShow wale release jaisa). Maine nahi chalaya.`,
    `**Edge:** qty 0 ya negative, khaali cart ka checkout, duplicate sku (qty jodo).`,
    `**Judge:** Java 21 ke mere tests; asli e-commerce nahi.`
  ],
  code:{demo:false,src:`interface Disc { long apply(long paise); }
Disc pct10 = p -> p - p * 10 / 100;
Disc flat500 = p -> p - 500;
long total(int taxPct) {
  long t = sub();
  for (Disc d : discs) t = Math.max(0, d.apply(t));
  return t + t * taxPct / 100;
}`,note:NOTE},
  mistakes:[`Discount ke order ko tay na karna.`,`Tax rounding ka niyam na likhna.`],
  quiz:[{q:'Mere run me discount order ka farq?',a:'24700 (pct phir flat) vs 24750 (flat phir pct).'},{q:'Aakhri item par 2 buyers me kya hona chahiye?',a:'Sirf ek ko mile, doosre ko out of stock.'}],
  recap:`Cart: paise me hisaab, discount strategies ka order, clamp, tax rounding aur stock race.`,
  can:[`Cart aur discounts model kar sakta/sakti hoon.`,`Order aur rounding ke test likh sakta/sakti hoon.`] },
{ i:7, icon:'scroll', title:'Logger framework — levels, appenders, formatters',
  hook:`**Maine Java me chhota Logger framework banaya: Lvl (DEBUG..ERROR), min level filter, Fmt (formatter), appenders (memory, file, broken). Broken appender 3 baar fail hua par baaki appender chalta raha (failures swallowed=3). 8 threads x 5000 file lines: 40000 lines, 0 malformed. Hierarchical loggers, async logging, rotation maine nahi banaye.**`,
  points:[
    `**Entities:** Level, Logger, Appender (jahan likhna), Formatter (kaise likhna), Filter.`,
    `**Level filter (asli):** min=INFO par DEBUG chhupa; min=DEBUG karne par dikha.`,
    `**Formatter (asli):** interface Fmt: sequence, level, naam, message ka ek line.`,
    `**Appenders:** memory, file; ek logger ke kai appenders (Observer jaisa).`,
    `**Failure isolation (asli):** broken appender ne har baar IOException "disk full" di; maine swallow karke ginti rakhi (3), memory appender ne sab lines liyi.`,
    `**Thread-safety (asli):** file appender synchronized; 8 threads x 5000: 40000 lines, sab regex se theek.`,
    `**Sequence (asli):** AtomicLong se har log ka number; level filter ke baad badhta hai.`,
    `**Strategy aur Observer:** formatter Strategy; appenders Observer-jaise (pichhle chapter).`,
    `**Singleton ka sawal:** global logger? Mera tareeka: logger ko pass karo ya factory se lo (Singleton ke nuksaan pichhle chapter me).`,
    `**Asli frameworks (theory, verify karo):** log4j, SLF4J, java.util.logging; maine nahi chalaya.`,
    `**Mera nahi banaya:** async queue, rotation, hierarchical naming (a.b.c), structured JSON, MDC.`,
    `**Judge:** Java 21 ke mere tests; swallowed errors ka dhyaan: asli me kam se kam stderr par dikhao.`
  ],
  code:{demo:false,src:`class Logger {
  Lvl min = Lvl.INFO; final List<App> apps = new ArrayList<>(); final Fmt fmt;
  void log(Lvl l, String m) {
    if (l.compareTo(min) < 0) return;
    String line = fmt.f(l, name, m, seq.incrementAndGet());
    for (App a : apps) { try { a.write(line); } catch (Exception e) { appErrors.incrementAndGet(); } }
  }
}`,note:NOTE},
  mistakes:[`Ek appender ki failure se poora logging rok dena.`,`Errors ko chupchaap nigal jaana (kam se kam ginti rakho).`],
  quiz:[{q:'Broken appender ke saath baaki appenders ka kya hua?',a:'Chalte rahe (mere run me).'},{q:'File appender synchronized kyun?',a:'Taaki alag threads ki lines mix na hon.'}],
  recap:`Logger framework: level filter, formatter, appenders, failure isolation aur thread-safety.`,
  can:[`Logger framework ka design bana sakta/sakti hoon.`,`Appender failure ka plan bata sakta/sakti hoon.`] },
{ i:8, icon:'link', title:'Tiny URL / key-value store (LLD angle)',
  hook:`**Maine Java me base62 aur hash-collision ke test chalaye. enc(62) = "10", enc(62^7 - 1) = "ZZZZZZZ", 62^7 = 3521614606208 ids. MD5 ko 20 bit tak kaata: 20000 urls me 170 collisions (andaza 191); 28 bit par 2 (andaza 1). KV me TTL: t=99 par a milta, t=100 par null. DB, Redis maine nahi chalaye.**`,
  points:[
    `**Tiny URL:** lamba URL -> chhota code; code se wapas lamba.`,
    `**Counter + base62 (asli):** ek badhta counter ko base62 (0-9, a-z, A-Z) me badlo; enc(0)="0", enc(61)="Z", enc(62)="10"; roundtrip sahi.`,
    `**Capacity (asli):** 7 characters => 62^7 = 3521614606208 ids; enc(62^7 - 1) = "ZZZZZZZ".`,
    `**Counter ke faayde aur nuksaan:** collision nahi par sequential, to andaza lagaya ja sakta hai; kai servers par counter ek jagah chahiye (theory).`,
    `**Hash tareeka (asli):** URL ka MD5, chhota hissa. 20 bit par 20000 urls me 170 collisions (birthday andaza 191); 28 bit par 2 (andaza 1).`,
    `**Collision ka hal:** check karo, mile to salt jodkar dobara; DB ka unique constraint (theory, maine DB nahi chalaya).`,
    `**Custom alias (theory):** user ka apna code; availability check.`,
    `**KV store (asli):** put/get map par; TTL ke saath put(k, v, ttl).`,
    `**TTL (asli, fake clock):** a ka ttl 100: t=99 par "1", t=100 par null; ttl 0 wali b hamesha. Overwrite par ttl hat gaya (c).`,
    `**Lazy expiry:** padhne par hatti hai; bina padhi expire hui entries memory me rehti hain; cleaner thread ya LRU se.`,
    `**Redirect, analytics (theory):** 301/302 ka farq; maine nahi chalaya.`,
    `**Judge:** Java 21 ke mere tests; asli persistence nahi.`
  ],
  code:{demo:false,src:`static final String B62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
static String enc(long n) {
  if (n == 0) return "0";
  StringBuilder s = new StringBuilder();
  while (n > 0) { s.append(B62.charAt((int) (n % 62))); n /= 62; }
  return s.reverse().toString();
}`,note:NOTE},
  mistakes:[`Truncated hash par collision ka dhyaan na rakhna.`,`TTL ko bina cleaner ke chhodna.`],
  quiz:[{q:'7 character base62 se kitne ids?',a:'62^7 = 3521614606208.'},{q:'20 bit hash par 20000 urls me mere collisions?',a:'170 (andaza 191).'}],
  recap:`Tiny URL: counter + base62 ya hash + collision handling; KV me TTL aur expiry.`,
  can:[`Base62 encode/decode likh sakta/sakti hoon.`,`Collision ka andaza bata sakta/sakti hoon.`] },
{ i:9, icon:'mail', title:'Chat application — users, groups, messages, delivery status',
  hook:`**Maine Java me group chat banaya: Message ke har recipient ka status SENT, DELIVERED, READ; offline queue. B online to DELIVERED, C offline to SENT aur queue me 1; C connect hone par DELIVERED, phir READ. Padhne se pehle delivered hona zaroori ("cannot read before delivered"). 8 senders x 2000: 16000 messages, 16000 unique seq; bina lock ++seq me 15999 unique. WebSocket aur DB maine nahi chalaye.**`,
  points:[
    `**Entities:** User, Conversation (group ya 1-1), Message, DeliveryStatus.`,
    `**Status per recipient (asli):** SENT -> DELIVERED -> READ; group me har member ka alag status ek map me.`,
    `**Offline queue (asli):** C offline tha: message queue me; connect hote hi DELIVERED.`,
    `**Niyam (asli):** DELIVERED se pehle read nahi ("cannot read before delivered"); sender apna message "read" nahi karta ("not a recipient"); non-member bhej nahi sakta (SecurityException).`,
    `**Group read-by-all (asli):** B aur C dono READ hone par true.`,
    `**Ordering (asli):** har conversation ka apna sequence number; send() synchronized. 8 senders x 2000: 16000 unique seq, log ka order seq ke barabar.`,
    `**Bina lock (asli):** ++seq par 15999 unique 16000 me se: duplicate yaani order bigad gaya.`,
    `**Conversation par lock, global nahi:** alag chats parallel chalein.`,
    `**Delivery (theory):** asli me WebSocket/push; ack aane par DELIVERED. Maine network nahi chalaya.`,
    `**Storage (theory):** messages ka DB; maine in-memory.`,
    `**Edge:** group me member jodna/hatana, purane messages dikhana ya nahi; maine nahi banaya.`,
    `**Judge:** Java 21 ke mere tests; end-to-end encryption, media nahi.`
  ],
  code:{demo:false,src:`enum MS { SENT, DELIVERED, READ }
synchronized Msg send(String from, String text) {
  if (!members.contains(from)) throw new SecurityException(from + " not in " + id);
  Msg m = new Msg(++seq, from, text);
  for (String u : members) if (!u.equals(from)) m.st.put(u, MS.SENT);
  log.add(m); return m;
}`,note:NOTE},
  mistakes:[`Sequence number ko bina lock badhana.`,`Group me ek hi status rakhna (har recipient ka alag chahiye).`],
  quiz:[{q:'Group message ka status kaise rakhte hain?',a:'Har recipient ke liye alag (map).'},{q:'Bina lock ++seq se kya hua?',a:'Duplicate seq (15999 unique / 16000).'}],
  recap:`Chat: per-recipient status, offline queue, conversation-wise sequence aur locking.`,
  can:[`Chat ka message status model bana sakta/sakti hoon.`,`Sequence ordering ka lock samjha sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

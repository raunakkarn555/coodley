// Stage 8.3 · Chapter c8-3-2 Classic LLD Problems — Part 2 · topics 0-4
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12; sab chhote programs mere likhe): Splitwise (paise long me; Equal/Exact/Percent splits, rounding ka bacha hua paisa pehle bande ko, galat sum par error, ledger ka net, simplify-debts greedy (max creditor, max debtor), 5000 random groups), BookMyShow (3x4 seat map, hold/confirm/release, hold timeout fake clock, all-or-nothing multi-seat hold, 8 threads x 2000 trials ek seat par, 500 users x 3 seats 16 threads), Elevator (tick simulation: FCFS vs SCAN, 1 vs 3 elevators, round-robin vs cost-based dispatch, 300 random sets). Numbers: simplify ke baad 5000 groups me 0 users non-zero, avg pairwise debts 16.82 se 4.51; bina lock seat booking me 1387/2000 trials galat (Thread.yield se inflated), synchronized/putIfAbsent 0; elevator: 1 elevator 60 requests me FCFS avg wait 6.5 vs SCAN 5.7; 3 elevator cost-based SCAN avg wait 3.7 vs 1 elevator 5.7. Mere bug/mixed: pehle simplify ka check galat sign se likha tha (27568 non-zero dikha, ye meri check ki galti thi, theek karke 0); simplify greedy hai, minimum transactions ka saboot nahi (general problem NP-hard, verify karo), meri test sirf net aur n-1 bound check karti hai; elevator simulation bahut sarl hai: boarding turant, capacity nahi, SCAN me yatri ki disha ka dhyaan nahi, stop ka waqt nahi, requests random uniform; SCAN ka faayda chhota dikha (5.0 vs 5.7), bada daava nahi; BookMyShow me payment aur notification ka asli flow maine nahi chalaya (payment fail ko sirf release se dikhaya); seat hold timeout fake clock par, asli timer nahi; unsafe seat toy yield se phoola hua. Nahi chalaya: C++, database transactions, distributed lock, Redis, asli payment, notifications (Observer), VIP/priority lifts, elevator capacity/door/emergency, currency/exchange, asli interview format aur judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'users', title:'Splitwise — requirements (groups, expenses, split types)',
  hook:`**Maine Java me Splitwise ka core banane se pehle requirements tay kiye aur unke edge cases chalaye. Paisa long (paise) me; 0.1+0.2 double me 0.30000000000000004. 10000 paise 3 me equal: A=3334, B=3333, C=3333 (sum 10000). Exact ka sum galat par "exact shares sum 9000 != total 10000"; percent 95 par "percent sum 95 != 100". Group aur UI maine banaye nahi.**`,
  points:[
    `**Splitwise kya hai:** dost ya group ke saath kharche baantna aur batana ki kaun kisko kitna dega. Jaise tour ka hisaab: ek ne hotel bhara, doosre ne khaana.`,
    `**Requirements poochho:** group ya do-log, kaun payer, kaise baantna (barabar, exact, percent), settle-up, kharcha edit/delete.`,
    `**Core requirements (mere):** expense add karo (payer, total, participants, split type); har user ka balance; settle; debts simplify.`,
    `**Split types:** Equal (barabar), Exact (har ek ki apni rakam), Percent (hisse ka percent).`,
    `**Scope ke bahar (maine rakha):** currency conversion, recurring expenses, receipts photo, UI.`,
    `**Paisa long me (asli):** double me 0.1+0.2 = 0.30000000000000004. Isliye sab kuch paise (long) me.`,
    `**Rounding ka sawal (asli):** 10000 paise 3 me baante to 3333.33 nahi bante; mera niyam: bacha hua paisa pehle logon ko ek-ek karke (A=3334, B=3333, C=3333). Sum hamesha total ke barabar.`,
    `**Tiny case (asli):** 1 paisa 3 me: A=1, B=0, C=0. Niyam saaf hona chahiye.`,
    `**Validation (asli):** exact ka sum total se alag => IllegalArgumentException; percent ka sum 100 nahi => error; participants mismatch => error.`,
    `**Invariant:** sab users ke net ka jod hamesha 0 (jo paye, wahi jo diye).`,
    `**Poochne layak:** payer khud participant hai? negative expense (refund)? maine payer ko participant mana, refund test nahi kiya.`,
    `**Judge:** Java 21 ke mere chhote tests; group aur persistence maine nahi banaye.`
  ],
  code:{demo:false,src:`// paise me, long
long total = 10000;                       // Rs 100.00
Map<String, Long> eq = new Equal().shares(total, List.of("A", "B", "C"));
// {A=3334, B=3333, C=3333}  sum = 10000`,note:NOTE},
  mistakes:[`Paise ke liye double use karna.`,`Rounding ka bacha hua paisa kahin gum ho jaane dena.`],
  quiz:[{q:'10000 paise 3 me equal baanta to mere run me?',a:'A=3334, B=3333, C=3333.'},{q:'Net balances ka jod kya hona chahiye?',a:'Hamesha 0.'}],
  recap:`Splitwise: requirements, paise me hisaab, rounding niyam aur validation.`,
  can:[`Splitwise ki requirements likh sakta/sakti hoon.`,`Paise me rounding ka niyam bata sakta/sakti hoon.`] },
{ i:1, icon:'box', title:'Splitwise — entities (User, Group, Expense, Split, Balance)',
  hook:`**Maine Java me ledger banaya jo net balance (paise) rakhta hai: A ne 30000 diye (3 me barabar), B ne 15000 (3 me), C ne 9000 (B, C me). Net: A +15000, B -4500, C -10500, jod 0. Settle: B ne A ko 5000 diye to dono 0. Group aur User classes maine chhoti rakhi; asli app ka database nahi.**`,
  points:[
    `**User:** id, naam. Mere code me sirf naam ki string.`,
    `**Group:** users ka samooh aur unke expenses. Mere demo me group ka alag class nahi, ek ledger tha.`,
    `**Expense:** payer, total (paise), participants, split type, (date, description alag).`,
    `**Split:** har participant ka hissa; Strategy se nikalta hai (agla page).`,
    `**Balance:** net = jo diya - jo dena tha. Positive = paane wala, negative = dene wala.`,
    `**Asli run:** A ne 30000 (A,B,C barabar): A +30000 - 10000 = +20000, B -10000, C -10000.`,
    `**Phir B ne 15000 (3 me):** B ka asar +10000, A -5000, C -5000. **Phir C ne 9000 (B, C me):** C +4500, B -4500.`,
    `**Net (asli):** A=15000, B=-4500, C=-10500; jod 0. Pairwise ya net dono rakh sakte ho; maine net rakha kyunki simplify ke liye wahi chahiye.`,
    `**Settle (asli):** B ne A ko 5000 dene ka record: dono ke net me jod/ghata; ek dusre ka hisaab 0 ho gaya.`,
    `**Invariant check (asli):** har expense ke baad shares ka jod total ke barabar (nahi to IllegalStateException "shares lost paise").`,
    `**Immutable expense:** edit ke liye naya record ya reverse entry; maine edit nahi banaya.`,
    `**Judge:** Java 21 ka mera chhota ledger; users aur groups ka asli model nahi.`
  ],
  code:{demo:false,src:`class Ledger {
  final Map<String, Long> net = new TreeMap<>();
  void expense(String payer, long total, List<String> users, Split s) {
    Map<String, Long> sh = s.shares(total, users);
    net.merge(payer, total, Long::sum);
    sh.forEach((u, v) -> net.merge(u, -v, Long::sum));
  }
  void settle(String from, String to, long amt) { net.merge(from, amt, Long::sum); net.merge(to, -amt, Long::sum); }
}`,note:NOTE},
  mistakes:[`Balance ko double me rakhna.`,`Expense ko edit karke history badal dena.`],
  quiz:[{q:'Net balance ka sign kya batata hai?',a:'Positive paane wala, negative dene wala.'},{q:'Mere run me A, B, C ka net?',a:'+15000, -4500, -10500.'}],
  recap:`Entities: User, Group, Expense, Split, Balance; net balance ka jod 0.`,
  can:[`Splitwise ke entities bana sakta/sakti hoon.`,`Net balance nikaal sakta/sakti hoon.`] },
{ i:2, icon:'calc', title:'Splitwise — split strategies and simplifying debts',
  hook:`**Maine Equal/Exact/Percent ko Strategy banaya (percent 33/33/34 par 10001 paise: A=3301, B=3300, C=3400). Simplify: greedy (sabse bada creditor aur debtor ko match): net {A +15000, B -4500, C -10500} se 2 transactions. 5000 random groups: simplify ke baad 0 users non-zero, pairwise debts avg 16.82 se 4.51. Mera pehla check galat sign se tha.**`,
  points:[
    `**Strategy:** interface Split { Map<String,Long> shares(total, users); } Equal, Exact, Percent alag classes.`,
    `**Percent (asli):** 33/33/34 par 10001: A=3301, B=3300, C=3400; floor se hisse nikale, bacha hua paisa pehle ko.`,
    `**Naya split type:** nayi class, ledger ka code wahi (Open/Closed).`,
    `**Simplify debts ka maqsad:** kam se kam transactions me sab ka hisaab barabar.`,
    `**Greedy (asli):** creditors aur debtors ko do heaps me rakho; sabse bade creditor aur sabse bade debtor ke beech min(dono) ka transfer; jo bacha, wapas heap me.`,
    `**Udaharan (asli):** net A +15000, B -4500, C -10500: C->A 10500, B->A 4500. Do transactions.`,
    `**Sahi kyun (asli):** 5000 random groups (3-8 users, 6-15 expenses): simplified transactions lagane ke baad kisi ka net non-zero nahi; transaction count n_nonzero - 1 se zyada kabhi nahi (0 groups).`,
    `**Faayda (asli):** pairwise debts avg 16.82, simplified avg 4.51.`,
    `**Mera check bug (asli):** pehle check galat sign se likha, 27568 users non-zero dikhe; ye mere check ki galti thi, sahi sign par 0.`,
    `**Minimum nahi, sirf achha:** greedy hamesha minimum transactions nahi deta; general problem NP-hard kaha jaata hai (verify karo). Meri test sirf net aur n-1 bound dekhti hai.`,
    `**Time:** heap se O(n log n).`,
    `**Judge:** Java 21 ke mere random tests; seed 11.`
  ],
  code:{demo:false,src:`static List<Txn> simplify(Map<String, Long> net) {
  PriorityQueue<Map.Entry<String, Long>> cr = new PriorityQueue<>((a, b) -> Long.compare(b.getValue(), a.getValue()));
  PriorityQueue<Map.Entry<String, Long>> db = new PriorityQueue<>((a, b) -> Long.compare(a.getValue(), b.getValue()));
  // net>0 -> cr, net<0 -> db
  // loop: x = min(creditor, -debtor); add Txn(debtor -> creditor, x); push back remainders
}`,note:NOTE},
  mistakes:[`Simplify ke baad nets ka jaanch na karna.`,`Greedy ko hamesha minimum maan lena.`],
  quiz:[{q:'Simplify ke baad kya sach rehna chahiye?',a:'Har user ka net wahi, transactions lagane par sab 0.'},{q:'Mere random test me pairwise vs simplified avg?',a:'16.82 vs 4.51.'}],
  recap:`Split ko Strategy banao; simplify ke liye heaps wala greedy aur nets ka invariant check.`,
  can:[`Teen split strategies likh sakta/sakti hoon.`,`Simplify-debts likh sakta/sakti hoon.`] },
{ i:3, icon:'wrench', title:'Build: Splitwise with equal/exact/percent splits and a simplify-debts feature',
  hook:`Build page; asli judge nahi chalaya. **Maine Java me Splitwise ka core banaya aur chalaya (C++ nahi): paise me hisaab, Equal/Exact/Percent, ledger, settle, simplify. Validation errors, 3 split ke edge cases, 5000 random groups me 0 non-zero. Group, user management, database, UI nahi.**`,
  points:[
    `**Goal:** teen split types, ledger aur simplify-debts wala Splitwise core.`,
    `**Step 1:** interface Split aur Equal, Exact, Percent.`,
    `**Step 2:** Ledger: expense(), settle(), net map.`,
    `**Step 3 (test, asli):** 10000 paise 3 me [3334, 3333, 3333]; 1 paisa 3 me [1, 0, 0]; percent 33/33/34 par 10001 = [3301, 3300, 3400].`,
    `**Step 4 (errors, asli):** exact sum galat, percent sum 95, participants mismatch: teeno par saaf exceptions.`,
    `**Step 5:** simplify(): do heaps, greedy.`,
    `**Step 6 (property test, asli):** 5000 random groups, simplified transactions se sab net 0, count <= n-1.`,
    `**Step 7 (settle, asli):** B ne A ko 5000 diye to dono 0 aur simplify khaali.`,
    `**Khud badhao:** group, edit/delete expense (reverse entry), currency, share by items. Maine ye nahi banaye.`,
    `**Test sujhav:** random + seed; invariants (jod 0, shares ka jod total) har expense par.`,
    `**C++ ke liye:** std::priority_queue aur long long; maine C++ nahi chalaya.`,
    `**Judge:** asli judge nahi chala; khud ke invariant tests likho.`
  ],
  code:{demo:false,src:`Ledger l = new Ledger();
l.expense("A", 30000, List.of("A","B","C"), new Equal());
l.expense("B", 15000, List.of("A","B","C"), new Equal());
l.expense("C",  9000, List.of("B","C"),     new Equal());
simplify(l.net);   // [C->A 10500, B->A 4500]`,note:NOTE},
  mistakes:[`Percent ka bacha hua paisa gum karna.`,`Sirf ek example se test karna.`],
  quiz:[{q:'Mere simplified transactions kitne the (A, B, C udaharan)?',a:'2.'},{q:'Property test kya check karta hai?',a:'Simplify ke baad nets 0 aur count <= n-1.'}],
  recap:`Splitwise build: paise, strategies, ledger, simplify aur invariants ke tests.`,
  can:[`Splitwise core bana sakta/sakti hoon.`,`Invariant tests likh sakta/sakti hoon.`] },
{ i:4, icon:'film', title:'BookMyShow — requirements (movies, theatres, shows, seats, booking)',
  hook:`**Maine Java me BookMyShow ka seat model banaya: 3 rows x 4 columns = 12 seats, har seat FREE, HELD ya BOOKED. Requirements aur edge cases: ek seat do log nahi, hold ka timeout, kai seats ek saath, galat seat id par "no such seat Z9". Theatre/movie ki poori hierarchy aur payment maine nahi banaye.**`,
  points:[
    `**Kya banana hai:** movie ke show ki seats dikhana, user ke seats chunna, thodi der rokna (hold), paise ke baad confirm.`,
    `**Entities:** Movie, Theatre, Screen, Show (movie + screen + time), Seat, Booking, User.`,
    `**Requirements (mere):** seat map dikhao; kai seats ek saath chuno; hold X second; payment ke baad confirm; fail/timeout par seats wapas.`,
    `**Sabse zaroori niyam:** ek seat ek hi booking me (double booking nahi).`,
    `**Seat state (asli):** FREE, HELD (kisi user ke naam, timeout ke saath), BOOKED. Mere Show me ek map.`,
    `**Scope ke bahar:** coupons, F&B, dynamic pricing, refunds, UI.`,
    `**Edge cases (asli):** galat seat id par IllegalArgumentException; BOOKED seat dobara hold nahi; doosre ke hold ko confirm nahi kar sakte.`,
    `**Edge: kai seats (asli):** U2 ne A2 (held) aur A3 maanga: false, aur A3 FREE hi raha (all-or-nothing).`,
    `**Poochne layak:** kitne seats ek booking me? hold kitni der? kaun hold dekh sakta hai? Maine limit nahi lagayi.`,
    `**Show ke saath seats:** seat map har show ke liye alag (ek theatre ki seat, alag shows me alag state).`,
    `**Time:** hold ka timeout ke liye clock inject kiya (fake clock), taaki test asli time par nirbhar na ho.`,
    `**Judge:** Java 21 ke mere chhote tests; movie/theatre ka database maine nahi banaya.`
  ],
  code:{demo:false,src:`enum SeatState { FREE, HELD, BOOKED }
class Show {
  final Map<String, SeatState> st = new ConcurrentHashMap<>();
  final Map<String, String> owner = new ConcurrentHashMap<>();
  final Map<String, Long> until = new ConcurrentHashMap<>();
  // hold(user, seats), confirm(user, seats), release(user, seats)
}`,note:NOTE},
  mistakes:[`Seat state ko theatre me rakhna (show me rakho).`,`Hold ke timeout ko system clock se jodna.`],
  quiz:[{q:'Sabse zaroori niyam?',a:'Ek seat ek hi booking me (double booking nahi).'},{q:'Seat ki teen states?',a:'FREE, HELD, BOOKED.'}],
  recap:`BookMyShow: show-wise seat map, FREE/HELD/BOOKED, double booking nahi.`,
  can:[`BookMyShow ke requirements likh sakta/sakti hoon.`,`Seat states bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

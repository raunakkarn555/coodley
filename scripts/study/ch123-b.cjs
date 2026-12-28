// Stage 8.3 · Chapter c8-3-2 Classic LLD Problems — Part 2 · topics 5-9
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12; sab chhote programs mere likhe): Splitwise (paise long me; Equal/Exact/Percent splits, rounding ka bacha hua paisa pehle bande ko, galat sum par error, ledger ka net, simplify-debts greedy (max creditor, max debtor), 5000 random groups), BookMyShow (3x4 seat map, hold/confirm/release, hold timeout fake clock, all-or-nothing multi-seat hold, 8 threads x 2000 trials ek seat par, 500 users x 3 seats 16 threads), Elevator (tick simulation: FCFS vs SCAN, 1 vs 3 elevators, round-robin vs cost-based dispatch, 300 random sets). Numbers: simplify ke baad 5000 groups me 0 users non-zero, avg pairwise debts 16.82 se 4.51; bina lock seat booking me 1387/2000 trials galat (Thread.yield se inflated), synchronized/putIfAbsent 0; elevator: 1 elevator 60 requests me FCFS avg wait 6.5 vs SCAN 5.7; 3 elevator cost-based SCAN avg wait 3.7 vs 1 elevator 5.7. Mere bug/mixed: pehle simplify ka check galat sign se likha tha (27568 non-zero dikha, ye meri check ki galti thi, theek karke 0); simplify greedy hai, minimum transactions ka saboot nahi (general problem NP-hard, verify karo), meri test sirf net aur n-1 bound check karti hai; elevator simulation bahut sarl hai: boarding turant, capacity nahi, SCAN me yatri ki disha ka dhyaan nahi, stop ka waqt nahi, requests random uniform; SCAN ka faayda chhota dikha (5.0 vs 5.7), bada daava nahi; BookMyShow me payment aur notification ka asli flow maine nahi chalaya (payment fail ko sirf release se dikhaya); seat hold timeout fake clock par, asli timer nahi; unsafe seat toy yield se phoola hua. Nahi chalaya: C++, database transactions, distributed lock, Redis, asli payment, notifications (Observer), VIP/priority lifts, elevator capacity/door/emergency, currency/exchange, asli interview format aur judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'lock', title:'BookMyShow — seat locking and double-booking prevention',
  hook:`**Maine 8 threads x 2000 trials ek seat par chalaye. Safe Show (synchronized hold): 0 trials me winner 1 se alag. Bina lock ke HashMap check-then-act (Thread.yield se race chaudi): 1387/2000 trials galat. ConcurrentHashMap putIfAbsent ek seat par 0/2000. 500 users x 3 seats, 16 threads: 10 successful holds, 30 held seats, consistent.**`,
  points:[
    `**Problem:** do log ek hi seat par ek saath click karte hain; dono ko "booked" dikh jaye to double booking.`,
    `**Galat (asli):** if (!taken) taken = true; check-then-act. Mere toy me yield se 1387/2000 trials me 1 se zyada ya kam winner. Number race ko phoolata hai, par bug asli hai.`,
    `**synchronized (asli):** hold() me poora check aur set ek lock ke andar; 8 threads x 2000 trials me 0 galat.`,
    `**putIfAbsent (asli):** ConcurrentHashMap.putIfAbsent(seat, user) ek seat par atomic; 0/2000 galat.`,
    `**Kai seats par dikkat:** teen seats ke liye teen putIfAbsent alag-alag; beech me fail hua to adhoori hold. Rollback ya ek lock chahiye.`,
    `**All-or-nothing (asli):** mera hold pehle sab seats check karta hai, tab hi sab set karta hai; U2 ne A2 (held) aur A3 maanga: false aur A3 FREE.`,
    `**Bhaari test (asli):** 500 users x 3 seats, 100 seats, 16 threads: 10 holds safal, 30 seats HELD (3 x 10), koi seat do logon ko nahi.`,
    `**Hold timeout (asli, fake clock):** U3 ne B1 t=0 par hold kiya; t=4999 par U4 fail; t=5000 par U4 safal aur U3 ka late confirm false.`,
    `**Confirm sirf apna:** confirm() check karta hai ki seat HELD hai aur owner wahi user (asli: doosre ke hold ko confirm false).`,
    `**Poora Show ek lock:** simple par ek show ke saare users ek line me; seat-wise ya row-wise lock se behtar scale (theory, maine maapa nahi).`,
    `**Database ka lock (theory):** asli system me DB row lock ya unique constraint; maine DB nahi chalaya.`,
    `**Judge:** Java 21 ke mere trials; asli traffic ya distributed system nahi.`
  ],
  code:{demo:false,src:`synchronized boolean hold(String user, List<String> seats) {
  expire();
  for (String s : seats) {
    if (!st.containsKey(s)) throw new IllegalArgumentException("no such seat " + s);
    if (st.get(s) != SeatState.FREE) return false;      // pehle sab check
  }
  for (String s : seats) { st.put(s, SeatState.HELD); owner.put(s, user); until.put(s, clk.now + holdMs); }
  return true;                                           // phir sab set
}`,note:NOTE},
  mistakes:[`Kai seats ke liye alag-alag atomic ops lagakar adhoori hold chhodna.`,`Check aur set ko alag-alag step me rakhna.`],
  quiz:[{q:'Bina lock mere toy me kitne trials galat the?',a:'1387/2000 (yield se phoola hua).'},{q:'Kai seats ka hold kaise safe banaya?',a:'Pehle sab check, phir sab set, ek lock ke andar (all-or-nothing).'}],
  recap:`Seat par check-then-act ko lock ya atomic op se roko; kai seats ke liye all-or-nothing.`,
  can:[`Double booking ka bug dikha sakta/sakti hoon.`,`All-or-nothing hold likh sakta/sakti hoon.`] },
{ i:6, icon:'clipboard', title:'BookMyShow — booking flow, payments and notifications',
  hook:`**Maine booking flow ke teen kadam Java me chalaye: hold -> confirm (payment ke baad) -> release (fail par). U1 ne A1, A2 hold karke confirm kiya (BOOKED); U3 ka hold timeout par U4 ne le liya aur U3 ka late confirm false; payment fail ko maine release se dikhaya (B1 FREE). Payment gateway aur notifications maine nahi chalaye.**`,
  points:[
    `**Flow:** user seats chune -> hold -> payment -> confirm (BOOKED) -> notification; fail ya timeout par release.`,
    `**Hold (asli):** seats HELD, owner aur deadline ke saath.`,
    `**Confirm (asli):** U1 ne A1, A2 confirm kiya: BOOKED. U2 ne bina hold kiye A2 confirm karna chaha: false.`,
    `**Timeout (asli):** U3 ka B1 hold t=0; t=5000 par expire; U4 ne le liya; U3 ka late confirm false. Payment dheemi ho to yahi hota hai.`,
    `**Payment fail (asli):** release(user, seats) se B1 FREE ho gayi.`,
    `**Order ka jaal:** confirm se pehle payment safal ho; payment ke baad confirm fail ho to refund chahiye (maine nahi banaya).`,
    `**Idempotency (theory):** user dobara click kare ya retry ho to double charge nahi; booking id se.`,
    `**Notification (theory, nahi chalaya):** booking confirm hone par email/SMS; Observer ya event queue se. Mere demo me nahi.`,
    `**Payment ko Adapter ke peeche (theory):** pichhle chapter ka Adapter pattern; asli gateway nahi chalaya.`,
    `**State machine:** FREE -> HELD -> BOOKED; HELD -> FREE (release/expiry); BOOKED se wapas sirf cancel/refund se (nahi banaya).`,
    `**Atomic confirm:** sab seats ek saath BOOKED ya koi nahi; mera confirm pehle sab check karta hai phir sab set.`,
    `**Judge:** Java 21 ke mere tests; payment aur notification maine nahi chalaye.`
  ],
  code:{demo:false,src:`// flow
if (show.hold(user, seats)) {
  boolean paid = pay(user, amount);          // mera demo nahi
  if (paid && show.confirm(user, seats)) notify(user);   // notify nahi chalaya
  else show.release(user, seats);
}`,note:NOTE},
  mistakes:[`Payment safal par seat confirm fail hone ka plan na rakhna.`,`Hold timeout ko payment ke samay se chhota rakhna.`],
  quiz:[{q:'Payment fail par kya karte hain?',a:'Hold release karte hain taaki seats FREE ho jayein.'},{q:'Late confirm par mere run me kya hua?',a:'false (hold pehle expire ho chuka tha).'}],
  recap:`Booking flow: hold, pay, confirm ya release; timeout aur retry ka dhyaan.`,
  can:[`Booking flow ka state machine bana sakta/sakti hoon.`,`Payment fail ka raasta bata sakta/sakti hoon.`] },
{ i:7, icon:'film', title:'Build: BookMyShow core with seat selection, hold timeouts and booking confirmation',
  hook:`Build page; asli judge nahi chalaya. **Maine Java me BookMyShow ka core banaya aur chalaya: seat map, hold/confirm/release, hold timeout (fake clock), all-or-nothing, concurrency test (8 threads x 2000: 0 galat; 500 users x 3 seats: consistent). Movie/theatre hierarchy, payment, notifications, database nahi.**`,
  points:[
    `**Goal:** show ke seats ko hold, confirm, release karna jisme double booking na ho.`,
    `**Step 1:** enum SeatState; Show me seat map (3x4 mera test).`,
    `**Step 2:** hold, confirm, release, expire; Clock inject.`,
    `**Step 3 (test, asli):** U1 hold A1,A2 true; U2 A2,A3 false aur A3 FREE; U1 confirm true.`,
    `**Step 4 (timeout, asli):** t=4999 par B1 par U4 fail; t=5000 par safal.`,
    `**Step 5 (errors, asli):** Z9 par "no such seat"; BOOKED seat dobara hold false; doosre ka confirm false.`,
    `**Step 6 (concurrency, asli):** safe Show 8 threads x 2000: 0 galat; 500 x 3 seats: 10 holds, 30 seats held.`,
    `**Step 7 (fail path, asli):** payment fail par release se FREE.`,
    `**Khud badhao:** Movie/Theatre/Screen, price per seat type, cancel/refund, notification (Observer), seat selection ki limit. Maine ye nahi banaye.`,
    `**Real timer:** maine fake clock par chalaya; asli me scheduled executor se expire.`,
    `**C++:** std::mutex aur steady_clock; maine C++ nahi chalaya.`,
    `**Judge:** asli judge nahi chala; timeout aur concurrency ke test khud likho.`
  ],
  code:{demo:false,src:`Show sh = new Show("S1", 3, 4, clock, 5000);
sh.hold("U1", List.of("A1","A2"));      // true
sh.hold("U2", List.of("A2","A3"));      // false, A3 FREE
sh.confirm("U1", List.of("A1","A2"));   // true -> BOOKED
clock.now = 5000;                        // purane holds expire`,note:NOTE},
  mistakes:[`Expire ko background thread par chhodkar race banana.`,`Sirf ek thread ka test.`],
  quiz:[{q:'t=5000 par B1 ka hold kyun nahi bacha?',a:'5000 ms ka timeout poora ho gaya tha.'},{q:'Confirm kisse hona chahiye?',a:'Sirf usi user se jisne hold kiya.'}],
  recap:`BookMyShow build: seat map, hold/confirm/release, timeout aur concurrency tests.`,
  can:[`Seat hold wala booking core bana sakta/sakti hoon.`,`Timeout ke test likh sakta/sakti hoon.`] },
{ i:8, icon:'move', title:'Elevator system — requests, elevator states, scheduling',
  hook:`**Maine Java me tick-based elevator simulation banaya (10 floors, kisi bhi elevator ke Dir: UP, DOWN, IDLE). 3 requests par 1 elevator: FCFS avg wait 6.0, 22 floors; SCAN avg wait 3.3, 15 floors. Simulation bahut saral hai: boarding turant, capacity nahi, stop ka waqt nahi, yatri ki disha nahi dekhi.**`,
  points:[
    `**Problem:** requests aati hain (kaun si floor se kaunsi floor), elevator kaise chale.`,
    `**Do tarah ke requests:** hall call (bahar se UP/DOWN) aur car call (andar se destination). Maine ek request me (from, to) rakha.`,
    `**State:** IDLE, UP, DOWN (mere code me). Door open/close ka state maine nahi banaya.`,
    `**FCFS:** pehli request pehle; simple par idhar-udhar bhaagta hai.`,
    `**Asli run (FCFS vs SCAN):** requests (0 se 5), (3 se 1), (8 se 2): FCFS avg wait 6.0, trip 11.7, 22 floors; SCAN avg wait 3.3, trip 11.0, 15 floors.`,
    `**Entities:** Elevator, Request, Controller/Dispatcher, Floor, Direction.`,
    `**Controller ka kaam:** request ko elevator se jodna; elevator ka kaam apni stops ko sambhalna.`,
    `**Stops ka data structure:** TreeSet jaisa sorted set taaki upar ya neeche ke agle stop mil jaayein (mera simulation).`,
    `**Edge cases:** same floor par request, andar ka button apni hi floor, lagatar requests, IDLE se start.`,
    `**Mera simulation ki seema (asli):** boarding turant, capacity nahi, door ka waqt nahi, yatri ki disha ki jaanch nahi, uniform random requests. Isliye numbers sirf isi simulation ke hain.`,
    `**State pattern:** har state ka bartav alag ho to State se (pichhle chapter ka State); maine enum se hi kaam chalaya.`,
    `**Judge:** Java 21 ka mera simulation; asli elevator hardware nahi.`
  ],
  code:{demo:false,src:`enum Dir { UP, DOWN, IDLE }
record Req(int t, int from, int to) {}
class Elev {
  int floor; Dir dir = Dir.IDLE; final TreeSet<Integer> stops = new TreeSet<>();
  void step(int t, boolean scan) { /* floor par utro/chadho, agla step */ }
}`,note:NOTE},
  mistakes:[`Hall call aur car call ko ek jaisa maan lena.`,`Simulation ki seema bhool kar bade daave karna.`],
  quiz:[{q:'FCFS aur SCAN me mere 3-request run me floors?',a:'22 aur 15.'},{q:'Mere simulation me kya nahi tha?',a:'Capacity, door/stop ka waqt, yatri ki disha.'}],
  recap:`Elevator: requests, states, FCFS vs SCAN; simulation ki seema yaad rakho.`,
  can:[`Elevator ke entities bata sakta/sakti hoon.`,`FCFS aur SCAN ka farq bata sakta/sakti hoon.`] },
{ i:9, icon:'move', title:'Elevator system — SCAN-style scheduling and multiple elevators',
  hook:`**Maine 300 random sets chalaye (seed 5/9). 1 elevator, 60 requests: FCFS avg wait 6.5, SCAN 5.7. 3 elevators, 60 requests: round-robin SCAN avg wait 4.9, cost-based SCAN 3.7 (1 elevator SCAN 5.7), FCFS cost-based 4.4. Fark chhota hai aur simulation saral; 0 unfinished runs.**`,
  points:[
    `**SCAN (lift algorithm):** ek disha me chalo aur raaste ke saare stops lo; disha ke aage kuch na ho to palto. Disk scheduling se aaya.`,
    `**Asli run (1 elevator, 300 sets, seed 5):** 20 requests: FCFS wait 5.7, SCAN 5.0; 60 requests: FCFS 6.5, SCAN 5.7; floors 115 vs 112. SCAN thoda behtar, bada fark nahi.`,
    `**Simulation kachcha (asli):** SCAN me yatri ki disha nahi dekhi (koi bhi kisi ko le leta); isliye asli SCAN se number alag ho sakta hai.`,
    `**Kai elevators:** dispatcher request ko ek elevator ko deta hai.`,
    `**Round-robin (asli):** baari-baari; 3 elevators SCAN avg wait 4.9, trip 9.9, floors 295.`,
    `**Cost-based (asli):** cost = floor ki doori + 3 x us elevator ka load; sabse kam cost wala. 3 elevators SCAN avg wait 3.7, trip 8.7, floors 280.`,
    `**1 vs 3 (asli):** 1 elevator SCAN wait 5.7, trip 11.9; 3 cost-based wait 3.7, trip 8.7 (par floors 112 se 280: zyada bijli/ghisaav).`,
    `**FCFS cost-based, 3 elev (asli):** wait 4.4, trip 9.4; SCAN se thoda kharab.`,
    `**Starvation check (asli):** 4 configs x 300 sets me koi request adhuri nahi (cap 100000 ticks).`,
    `**Cost ka formula meri pasand:** 3 ka weight maine hath se rakha; tune nahi kiya. Alag weight par natija badal sakta hai.`,
    `**Strategy pattern:** dispatcher ka tareeka (round-robin, cost) badalna = Strategy (pichhle chapter ka).`,
    `**Judge:** Java 21 ke mere simulation; sab ek run, seed 5 aur 9.`
  ],
  code:{demo:false,src:`// cost-based dispatch
Elev pick = null; int best = Integer.MAX_VALUE;
for (Elev e : es) {
  int load = 0; for (Pax q : e.assigned) if (q.dropT < 0) load++;
  int cost = Math.abs(e.floor - r.from) + load * 3;       // 3 mera hath ka weight
  if (cost < best) { best = cost; pick = e; }
}
pick.assigned.add(p);`,note:NOTE},
  mistakes:[`Ek simulation par bada daava (SCAN hamesha jeetega).`,`Cost ke weights bina naape rakhna.`],
  quiz:[{q:'1 vs 3 elevators (SCAN, mere run) me avg wait?',a:'5.7 vs 3.7 (cost-based).'},{q:'SCAN ka asli idea?',a:'Ek disha me chalo, raaste ke stops lo, phir palto.'}],
  recap:`SCAN aur cost-based dispatch kuch behtar dikhe; mera simulation saral hai, bade daave nahi.`,
  can:[`SCAN ka idea samjha sakta/sakti hoon.`,`Dispatcher ki Strategy bana sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

// Stage 8.3 · Chapter c8-3-2 Classic LLD Problems — Part 2 · topics 10-13
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12; sab chhote programs mere likhe): Splitwise (paise long me; Equal/Exact/Percent splits, rounding ka bacha hua paisa pehle bande ko, galat sum par error, ledger ka net, simplify-debts greedy (max creditor, max debtor), 5000 random groups), BookMyShow (3x4 seat map, hold/confirm/release, hold timeout fake clock, all-or-nothing multi-seat hold, 8 threads x 2000 trials ek seat par, 500 users x 3 seats 16 threads), Elevator (tick simulation: FCFS vs SCAN, 1 vs 3 elevators, round-robin vs cost-based dispatch, 300 random sets). Numbers: simplify ke baad 5000 groups me 0 users non-zero, avg pairwise debts 16.82 se 4.51; bina lock seat booking me 1387/2000 trials galat (Thread.yield se inflated), synchronized/putIfAbsent 0; elevator: 1 elevator 60 requests me FCFS avg wait 6.5 vs SCAN 5.7; 3 elevator cost-based SCAN avg wait 3.7 vs 1 elevator 5.7. Mere bug/mixed: pehle simplify ka check galat sign se likha tha (27568 non-zero dikha, ye meri check ki galti thi, theek karke 0); simplify greedy hai, minimum transactions ka saboot nahi (general problem NP-hard, verify karo), meri test sirf net aur n-1 bound check karti hai; elevator simulation bahut sarl hai: boarding turant, capacity nahi, SCAN me yatri ki disha ka dhyaan nahi, stop ka waqt nahi, requests random uniform; SCAN ka faayda chhota dikha (5.0 vs 5.7), bada daava nahi; BookMyShow me payment aur notification ka asli flow maine nahi chalaya (payment fail ko sirf release se dikhaya); seat hold timeout fake clock par, asli timer nahi; unsafe seat toy yield se phoola hua. Nahi chalaya: C++, database transactions, distributed lock, Redis, asli payment, notifications (Observer), VIP/priority lifts, elevator capacity/door/emergency, currency/exchange, asli interview format aur judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'cpu', title:'Build: Elevator controller for 3 elevators and 10 floors',
  hook:`Build page; asli judge nahi chalaya. **Maine Java me 3 elevators, 10 floors ka tick simulation banaya: Elevator (stops, direction), Controller (cost-based dispatch), SCAN stepping. 300 random sets (60 requests, 100 ticks): 3 elevators cost-based avg wait 3.7 vs 1 elevator 5.7; koi request adhuri nahi. Simulation saral hai; asli elevator, door, capacity, emergency nahi.**`,
  points:[
    `**Goal:** 3 elevators aur 10 floors ka controller jo requests baante aur SCAN se chale.`,
    `**Step 1:** record Req(t, from, to); enum Dir.`,
    `**Step 2:** Elevator: floor, dir, stops (TreeSet), assigned passengers, step(t).`,
    `**Step 3:** step me: current floor par utaro/chadhao, agle stop ki disha, ek floor chalo.`,
    `**Step 4:** Controller: har request par cost = doori + 3 x load, sabse kam cost wala elevator.`,
    `**Step 5 (test, asli):** 3 requests par FCFS 22 floors, SCAN 15 floors.`,
    `**Step 6 (compare, asli):** 300 sets x 60 requests: 1 elevator SCAN wait 5.7; 3 round-robin 4.9; 3 cost-based 3.7.`,
    `**Step 7 (liveness, asli):** koi request adhuri nahi (4 configs x 300 sets).`,
    `**Mera bug jaisi seema:** yatri ki disha ka dhyaan nahi, capacity nahi, door ka waqt nahi; ye sab baaki hain.`,
    `**Khud badhao:** hall call me UP/DOWN, capacity, maintenance mode, peak-hour dispatch, emergency stop, State pattern.`,
    `**Test sujhav:** seeded random + liveness (sab request poori) + invariants (floor 0..9 ke andar).`,
    `**Judge:** asli judge nahi chala; liveness aur floor bounds ke tests khud likho.`
  ],
  code:{demo:false,src:`Elev[] es = { new Elev(0), new Elev(1), new Elev(2) };
// har tick: naye requests ko dispatch, phir har elevator ek step
for (Req r : due) pick(es, r).assigned.add(new Pax(r));
for (Elev e : es) e.step(t, true);     // SCAN`,note:NOTE},
  mistakes:[`Floor bounds (0..9) ka check na karna.`,`Sirf average dekhna, adhuri requests nahi dekhna.`],
  quiz:[{q:'Mere run me 3 cost-based elevators ka avg wait?',a:'3.7 (1 elevator SCAN 5.7).'},{q:'Liveness test kya hai?',a:'Har request kabhi na kabhi poori ho, koi adhuri na rahe.'}],
  recap:`Elevator build: Elevator, Controller, SCAN aur seeded simulation tests.`,
  can:[`Multi-elevator controller bana sakta/sakti hoon.`,`Liveness ka test likh sakta/sakti hoon.`] },
{ i:11, icon:'help', title:'Interview: Design Splitwise — how do you handle different split types?',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere Java run: Split Strategy (Equal, Exact, Percent), paise long me, rounding ka bacha hua paisa pehle bande ko (10000 paise: 3334/3333/3333), validation (exact sum, percent 100), simplify greedy (5000 random groups: 0 non-zero, pairwise 16.82 se 4.51). Greedy minimum ka saboot nahi.**`,
  points:[
    `**Sawal:** alag-alag split types kaise sambhaloge?`,
    `**Mera jawab:** Strategy pattern: interface Split { shares(total, users) }; Equal, Exact, Percent alag classes; naya type = nayi class.`,
    `**Open/Closed:** ledger ka code split type nahi jaanta; naya split bina edit ke jud jaata hai.`,
    `**Paisa:** long paise me; double me 0.1+0.2 = 0.30000000000000004 (mera run).`,
    `**Rounding ka niyam:** bacha hua paisa pehle logon ko; sum hamesha total (mere run me 3334/3333/3333).`,
    `**Validation:** exact ka sum total ke barabar; percent ka sum 100; participants wahi. Galat par saaf exception.`,
    `**Invariant:** shares ka jod = total; net balances ka jod = 0.`,
    `**Simplify debts:** heap wala greedy, O(n log n); 5000 random groups me nets 0 ho gaye.`,
    `**Sach batao:** greedy minimum transactions ka saboot nahi deta; general problem mushkil kaha jaata hai (verify karo). Meri test n-1 bound dekhti hai.`,
    `**Follow-up:** edit/delete expense (reverse entry), currency, groups, concurrency, scale (HLD alag).`,
    `**Mera sach:** group, edit, currency maine nahi banaye.`,
    `**Judge:** interview ka koi asli maap nahi; Java 21 ke mere demo par aadharit.`
  ],
  code:{demo:false,src:`Bolne ka dhaancha:
requirements -> paise me hisaab -> Split Strategy (Equal/Exact/Percent)
-> validation + rounding niyam -> Ledger net -> simplify (heaps) -> edge cases`,note:NOTE},
  mistakes:[`Paise ke liye double batana.`,`Greedy ko hamesha minimum bata dena.`],
  quiz:[{q:'Naya split type kaise jodte hain?',a:'Nayi Strategy class likhkar; ledger nahi badalta.'},{q:'Rounding ka bacha paisa kahan jaata hai (mere niyam me)?',a:'Pehle participants ko ek-ek.'}],
  recap:`Splitwise interview: Strategy, paise me hisaab, rounding aur validation, simplify greedy.`,
  can:[`Split types ka design bol sakta/sakti hoon.`,`Rounding aur simplify ka sach bata sakta/sakti hoon.`] },
{ i:12, icon:'help', title:'Interview: Design BookMyShow — how do you prevent double booking?',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere Java run: bina lock toy me 1387/2000 trials galat (yield se phoola); synchronized hold aur putIfAbsent 0; kai seats ke liye all-or-nothing; hold timeout fake clock par (t=4999 fail, t=5000 safal); 500 users x 3 seats consistent. DB lock ya Redis maine nahi chalaya.**`,
  points:[
    `**Sawal:** double booking kaise rokoge?`,
    `**Mera jawab:** seat par check-then-act ko atomic banao. Teen tareeke: lock, atomic op (putIfAbsent/CAS), ya DB unique constraint.`,
    `**Mera run:** bina lock 1387/2000 trials galat (yield se phoola); synchronized hold 0/2000; putIfAbsent 0/2000.`,
    `**Kai seats:** all-or-nothing; pehle sab check, phir sab set, ek lock me. Mera 500 users x 3 seats test consistent.`,
    `**Hold timeout:** seat HELD + deadline; expire hone par FREE. Mere run me t=4999 fail, t=5000 safal.`,
    `**Confirm:** sirf wahi user jisne hold kiya; late confirm false.`,
    `**Payment fail:** release.`,
    `**Scale (theory):** kai servers par ek hi seat: DB row lock ya unique constraint, ya distributed lock; maine DB, Redis nahi chalaye.`,
    `**Follow-up:** hold ke bina seedha book? kitne seats limit? popular show par hotspot kaise?`,
    `**Galti:** sirf "synchronized" bolkar rukna; multi-server aur timeout bhi batao.`,
    `**Mera sach:** payment aur notification ka flow maine nahi chalaya.`,
    `**Judge:** interview ka koi asli maap nahi; mere Java 21 tests par aadharit.`
  ],
  code:{demo:false,src:`Bolne ka dhaancha:
seat states -> check-then-act ka race -> lock / putIfAbsent / DB constraint
-> kai seats all-or-nothing -> hold timeout -> payment fail release -> scale`,note:NOTE},
  mistakes:[`Multi-server ki baat na karna.`,`Hold timeout bhool jaana.`],
  quiz:[{q:'Double booking kaise rokte hain?',a:'Check-then-act ko atomic banakar (lock, putIfAbsent ya DB constraint).'},{q:'Hold timeout kyun?',a:'Taaki adhuri payment ki seats hamesha ruki na rahein.'}],
  recap:`BookMyShow interview: atomic seat hold, all-or-nothing, timeout, release aur scale.`,
  can:[`Double booking ka hal samjha sakta/sakti hoon.`,`Hold aur confirm ka flow bol sakta/sakti hoon.`] },
{ i:13, icon:'help', title:'Interview: Design an elevator system',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere simulation (saral): 3 requests par FCFS 22 floors vs SCAN 15; 1 elevator 60 requests: FCFS wait 6.5 vs SCAN 5.7; 3 elevators cost-based 3.7 vs round-robin 4.9; koi request adhuri nahi. Seema: capacity, door, yatri ki disha nahi.**`,
  points:[
    `**Sawal:** elevator system design karo.`,
    `**Kadam 1:** requirements: floors, elevators, hall call aur car call, capacity, peak hours.`,
    `**Kadam 2:** entities: Elevator, Request, Controller, Floor, Direction; state IDLE/UP/DOWN (+ door).`,
    `**Kadam 3:** scheduling: FCFS, SCAN. Mere run: FCFS 22 floors, SCAN 15 (3 requests).`,
    `**Kadam 4:** kai elevators: dispatcher; cost = doori + load weight. Mere run me cost-based 3.7 vs round-robin 4.9 avg wait.`,
    `**Kadam 5:** patterns: State (elevator states), Strategy (scheduling/dispatch), Observer (floor display) (theory, maine nahi chalaya).`,
    `**Kadam 6:** edge cases: same floor, andar ka button apni floor, lagatar requests, maintenance mode, overload.`,
    `**Kadam 7:** liveness: har request poori ho (starvation nahi); mere test me 0 adhuri.`,
    `**Sach batao:** mera simulation saral hai; SCAN ka faayda chhota (5.7 vs 6.5) aur weight 3 meri pasand ka.`,
    `**Follow-up:** peak-hour (up-peak) mode, emergency, concurrency me do controllers, fault tolerance.`,
    `**Mera sach:** door state, capacity, emergency maine nahi banaye.`,
    `**Judge:** interview ka koi asli maap nahi; mere Java 21 simulation par aadharit.`
  ],
  code:{demo:false,src:`Bolne ka dhaancha:
requirements -> entities + states -> scheduling (FCFS vs SCAN)
-> dispatcher (cost) -> patterns (State, Strategy) -> edge cases + liveness`,note:NOTE},
  mistakes:[`Sirf ek elevator maan lena.`,`Starvation par baat na karna.`],
  quiz:[{q:'SCAN kya karta hai?',a:'Ek disha me raaste ke stops lete hue chalta hai, phir palatta hai.'},{q:'Dispatcher kis par chunta hai?',a:'Cost (doori + load) jaise formula par.'}],
  recap:`Elevator interview: requirements, states, SCAN, dispatch, patterns, edge cases aur liveness.`,
  can:[`Elevator system ka design bol sakta/sakti hoon.`,`SCAN aur dispatch ka sach bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

// Stage 8.3 · Chapter c8-3-1 Classic LLD Problems — Part 1 · topics 10-12
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12; sab chhote programs mere likhe): Parking Lot (2 levels, SMALL/MEDIUM/LARGE slots, BIKE/CAR/TRUCK, Nearest aur FirstFit allocation, Hourly aur Tiered pricing, ticket, duplicate plate, reuse ticket, full lot; 2 cars 1 slot ke 2000 trials; 200 vehicles 16 threads 45 slots), LRU Cache (HashMap + doubly linked list, LinkedHashMap access-order, policy-based Cache<K,V> with LRU/FIFO, differential test 200 caches x 500 ops, 4 threads x 50000 ops unsynchronized vs synchronized), Tic-Tac-Toe NxN (row/col/diagonal counters, 20000 random games vs scan oracle), Snake and Ladder (board validation, loop check, exact-finish vs not, 100000 games), chess-lite (sirf knight aur rook). Numbers: parking me unsafe check-then-act toy 664/2000 galat (Thread.yield se race chaudi); LRU differential 50098 comparisons 0 mismatch; unsynchronized DLL 5 me se 3 run corrupt; TTT 20000 games 0 disagreement; snake-ladder meri banayi board par 2 players ka average 27.6 rounds (exact) vs 20.3 (non-exact). Mere bug/mixed: safe Lot synchronized hai, to usme CAS dohra tha (synchronized hi kaafi); pehle LRU thread test me corrupt list me cycle ban gaya aur meri order() ne OutOfMemoryError di (corruption asli tha, par meri traversal me limit nahi thi; limit lagakar dobara chalaya); TTT me O(1) vs scan ki timing galat thi (JIT ne loop hata diya hoga), isliye koi speed claim nahi; parking ke rates aur snake-ladder ki board meri banayi hai, asli nahi; Gate aur Payment classes maine nahi banaye; null value cache me miss jaisi dikhti hai; LinkedHashSet wali policy DLL se dheemi (141 ms vs 76 ms, ek run, andaza); chess ka poora move-validation nahi. Nahi chalaya: C++ version, database ya persistence, asli payment, distributed cache, LFU/TTL, undo, GUI, asli interview ka format, asli judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'target', title:'Build: Tic-Tac-Toe with N x N board and O(1) win detection',
  hook:`Build page; asli judge nahi chalaya. **Maine Java me NxN Tic-Tac-Toe banaya jisme row, column aur do diagonals ke counters hain (X +1, O -1; |counter| == N par jeet). 20000 random games (N=3..6, seed 7) ko O(N) scan oracle se milaya: wins 10493, draws 9507, disagreement 0. Speed ka claim nahi: mera timing test galat tha.**`,
  points:[
    `**Goal:** NxN board par har move ke baad jeet ka pata O(1) me.`,
    `**Idea:** har row, har column aur 2 diagonals ke liye ek counter. X par +1, O par -1.`,
    `**Jeet:** kisi counter ka absolute value N ho jaye (poori line ek hi khiladi ki).`,
    `**move() ka kaam:** validate, rakho, 4 counters (row, col, diag agar r==c, anti-diag agar r+c==n-1) update, check.`,
    `**Draw:** moves == N*N aur kisi ne nahi jeeta.`,
    `**Asli test:** 3x3 diagonal jeet (WIN, winner X), jeetne ke baad move par "game over", taken cell par error aur turn nahi badla, 9-move draw.`,
    `**Oracle test (asli):** 20000 random games, N 3 se 6, seed 7: har move ke baad counter ka WIN aur O(N) scan ka WIN milaya: disagreement 0. Wins 10493, draws 9507.`,
    `**Memory:** board O(N^2), counters O(N); win check O(1).`,
    `**Mera timing bug (asli):** O(1) vs scan ka speed test galat tha (JIT ne bar-bar wali call hata di hogi); isliye maine koi speed daava nahi kiya. Seedha O(1) vs O(N) ka sidha tark kaafi hai.`,
    `**Do khiladi par hi chalta:** teen khiladi ya alag symbols ke liye alag counters chahiye.`,
    `**Khud badhao:** K-in-a-row (N se chhoti line), AI player, undo (Command), board print. Maine ye nahi banaye.`,
    `**Judge:** asli judge nahi chala; oracle test khud chalao.`
  ],
  code:{demo:false,src:`Res move(int r, int c) {
  // validate ...
  int v = turn == 'X' ? 1 : -1;
  b[r][c] = turn; row[r] += v; col[c] += v;
  if (r == c) d1 += v; if (r + c == n - 1) d2 += v; moves++;
  if (Math.abs(row[r]) == n || Math.abs(col[c]) == n || Math.abs(d1) == n || Math.abs(d2) == n)
    { over = true; winner = turn; return Res.WIN; }
  if (moves == n * n) { over = true; return Res.DRAW; }
  turn = turn == 'X' ? 'O' : 'X'; return Res.ONGOING;
}`,note:NOTE},
  mistakes:[`Har move par poora board scan karna.`,`Anti-diagonal ki shart r + c == n - 1 bhool jaana.`],
  quiz:[{q:'Jeet kab maani jaati hai?',a:'Jab kisi counter ka absolute value N ho.'},{q:'Mere oracle test me disagreement kitne?',a:'0 (20000 games).'}],
  recap:`Row, column aur diagonal counters se jeet ka pata O(1) me.`,
  can:[`O(1) win detection likh sakta/sakti hoon.`,`Oracle test se sahi hone ki jaanch kar sakta/sakti hoon.`] },
{ i:11, icon:'help', title:'Interview: Design a parking lot — walk through your classes and patterns',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere Java run: Vehicle/Slot/Ticket/Lot, Strategy se Nearest allocation aur Hourly/Tiered pricing (125 min par car 60, 180 min par Tiered 50 vs Hourly 60), CAS + synchronized se 2000 trials me 0 double booking (bina lock toy me 664/2000). Gate aur Payment maine nahi banaye.**`,
  points:[
    `**Kadam 1: requirements poochho:** levels, vehicle types, ticket, fee, ek ya kai gate, payment kaise. Scope likho.`,
    `**Kadam 2: entities:** Vehicle, Slot, Level, Ticket, ParkingLot; Gate aur Payment agar scope me hon.`,
    `**Kadam 3: classes aur relationships:** Lot has-many Slot; Ticket slot id rakhta hai; fits() ka niyam.`,
    `**Kadam 4: patterns jahan dard ho:** Strategy (allocation, pricing); Factory (vehicle/slot banana, agar types badhein); Singleton nahi (DI se Lot do).`,
    `**Kadam 5: concurrency:** do gaadiyan ek slot par; CAS ya lock. Mere bina-lock toy me 664/2000 double booking (yield se phoola).`,
    `**Kadam 6: edge cases:** full lot, duplicate plate, reuse ticket, size mismatch, boundary minutes (60/61).`,
    `**Kadam 7: extensions:** EV slot, reservation, lost ticket, display board, multiple gates.`,
    `**Time ka dhyaan:** asli interview 45 minute ka hota hai (verify karo, company par nirbhar); sab kuch nahi, pehle core classes.`,
    `**Diagram:** class diagram ka chhota sketch banao; code se pehle (pichhle chapter ka tareeka).`,
    `**Poochhe jaane wale follow-up:** pricing naya type kaise jode, concurrency kaise, scale (HLD alag).`,
    `**Mera sach:** Gate/Payment maine banaye nahi; interview me bhi scope me hi baat karo.`,
    `**Judge:** interview ka koi asli maap nahi; ye mera tareeka hai, Java 21 ke mere demo par aadharit.`
  ],
  code:{demo:false,src:`Bolne ka dhaancha:
1 requirements + scope   2 entities   3 classes/relations
4 patterns (Strategy: allocation, pricing)
5 concurrency (CAS/lock)   6 edge cases   7 extensions`,note:NOTE},
  mistakes:[`Bina requirements poochhe code shuru karna.`,`Har cheez par pattern thop dena.`],
  quiz:[{q:'Parking lot me Strategy kahan lagti hai?',a:'Slot allocation aur pricing me.'},{q:'Double booking kaise rokte hain?',a:'CAS ya lock se check-then-act ko ek saath karke.'}],
  recap:`Parking lot interview: requirements, entities, patterns, concurrency, edge cases, extensions.`,
  can:[`Parking lot ka design bol sakta/sakti hoon.`,`Patterns ka karan bata sakta/sakti hoon.`] },
{ i:12, icon:'help', title:'Interview: Design an LRU cache and justify the data structures',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere Java run: HashMap + doubly linked list; 200 caches x 500 ops par 3 implementations me 0 mismatch; unsynchronized 4-thread test me 5 me se 3 runs corrupt, synchronized 0; LRU aur FIFO policy ka farq. 1M ops: DLL 76 ms (ek run, andaza).**`,
  points:[
    `**Sawal:** LRU cache banao, get/put O(1), data structures ka karan batao.`,
    `**Kadam 1:** API aur edge cases (cap 0, cap 1, null value, update).`,
    `**Kadam 2: HashMap kyun:** key se O(1) lookup.`,
    `**Kadam 3: doubly linked list kyun:** recency order aur beech se O(1) hatana; singly me peeche ka pata nahi.`,
    `**Kadam 4: map me node:** isliye list me search nahi karna padta.`,
    `**Kadam 5: sentinels:** dummy head/tail se edge cases saaf.`,
    `**Kadam 6: thread-safety:** get bhi write hai; mere bina-lock run me 5 me se 3 corrupt, synchronized 0.`,
    `**Kadam 7: eviction ko abstract karo:** Evict<K> interface se LRU, FIFO; Strategy ka udaharan.`,
    `**Shortcut ka zikr:** LinkedHashMap access-order + removeEldestEntry; par interview me wahi nahi chalta jab "khud banao" kahein.`,
    `**Follow-up:** TTL kaise (har entry ke saath expiry, nahi banaya), LFU alag, distributed cache (HLD alag).`,
    `**Mera test tareeka:** teen implementations ka differential test, 0 mismatch; ye saboot nahi, sanket.`,
    `**Judge:** interview ka koi asli maap nahi; mera Java 21 ka kaam.`
  ],
  code:{demo:false,src:`Bolne ka dhaancha:
API + edge cases -> HashMap (lookup) + doubly linked list (order)
-> map me node -> sentinels -> lock (get bhi write) -> Evict<K> policy`,note:NOTE},
  mistakes:[`Singly linked list batana.`,`get ko read-only maan kar read lock lagana.`],
  quiz:[{q:'HashMap aur doubly linked list kyun dono?',a:'Lookup O(1) aur recency order me O(1) hatana/jodna.'},{q:'LRU me get par lock kyun?',a:'Get list badalta hai, yaani write hai.'}],
  recap:`LRU interview: API, HashMap + doubly linked list, sentinels, lock, policy interface.`,
  can:[`LRU ka design justify kar sakta/sakti hoon.`,`Thread-safety ka karan bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

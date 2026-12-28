// Stage 8.3 · Chapter c8-3-1 Classic LLD Problems — Part 1 · topics 5-9
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12; sab chhote programs mere likhe): Parking Lot (2 levels, SMALL/MEDIUM/LARGE slots, BIKE/CAR/TRUCK, Nearest aur FirstFit allocation, Hourly aur Tiered pricing, ticket, duplicate plate, reuse ticket, full lot; 2 cars 1 slot ke 2000 trials; 200 vehicles 16 threads 45 slots), LRU Cache (HashMap + doubly linked list, LinkedHashMap access-order, policy-based Cache<K,V> with LRU/FIFO, differential test 200 caches x 500 ops, 4 threads x 50000 ops unsynchronized vs synchronized), Tic-Tac-Toe NxN (row/col/diagonal counters, 20000 random games vs scan oracle), Snake and Ladder (board validation, loop check, exact-finish vs not, 100000 games), chess-lite (sirf knight aur rook). Numbers: parking me unsafe check-then-act toy 664/2000 galat (Thread.yield se race chaudi); LRU differential 50098 comparisons 0 mismatch; unsynchronized DLL 5 me se 3 run corrupt; TTT 20000 games 0 disagreement; snake-ladder meri banayi board par 2 players ka average 27.6 rounds (exact) vs 20.3 (non-exact). Mere bug/mixed: safe Lot synchronized hai, to usme CAS dohra tha (synchronized hi kaafi); pehle LRU thread test me corrupt list me cycle ban gaya aur meri order() ne OutOfMemoryError di (corruption asli tha, par meri traversal me limit nahi thi; limit lagakar dobara chalaya); TTT me O(1) vs scan ki timing galat thi (JIT ne loop hata diya hoga), isliye koi speed claim nahi; parking ke rates aur snake-ladder ki board meri banayi hai, asli nahi; Gate aur Payment classes maine nahi banaye; null value cache me miss jaisi dikhti hai; LinkedHashSet wali policy DLL se dheemi (141 ms vs 76 ms, ek run, andaza); chess ka poora move-validation nahi. Nahi chalaya: C++ version, database ya persistence, asli payment, distributed cache, LFU/TTL, undo, GUI, asli interview ka format, asli judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'link', title:'LRU Cache — HashMap + doubly linked list design',
  hook:`**Maine Java me HashMap + doubly linked list se LRU banaya aur LinkedHashMap (access-order) se compare kiya. Differential test: 200 caches x 500 random ops (seed 42), 50098 get comparisons, 0 mismatch (DLL, LinkedHashMap aur policy-based teeno). 1M put+get: DLL 76 ms (ek run, andaza).**`,
  points:[
    `**Do cheezein chahiye:** key se turant dhoondna (HashMap) aur recency ka order (list).`,
    `**Doubly linked list kyun:** beech ka node O(1) me nikalna ho to prev aur next dono chahiye. Singly list me peeche ka pata nahi.`,
    `**Dummy head aur tail:** sentinel nodes se "khaali list" aur "pehla/aakhri" ke edge cases khatam.`,
    `**get (asli):** map se node lo, list se nikalo, front par lagao, value do.`,
    `**put naya (asli):** cap bhar gayi ho to tail.prev (sabse purana) hatao aur map se bhi; phir naya node front par.`,
    `**put purana (asli):** value badlo, node front par.`,
    `**Map me node, sirf value nahi:** isliye list ka node seedha mil jaata hai; O(1) ka raaz.`,
    `**Differential test (asli):** teen implementations par ek hi random ops; 50098 get par 0 mismatch (200 caches, cap 1-6, 500 ops, seed 42). Ye sahi hone ka saboot nahi, bas ek achha sanket.`,
    `**LinkedHashMap shortcut (asli):** LinkedHashMap(16, 0.75f, true) + removeEldestEntry se 4 line me LRU; interview me poochh sakte hain "khud banao", isliye dono aane chahiye.`,
    `**Speed (asli):** 1M put+get: DLL 76 ms, LinkedHashSet-policy wala 141 ms. Ek JIT-warm run, andaza.`,
    `**Memory:** har entry par ek Node object (k, v, prev, next); LinkedHashMap me bhi kuch aisa hi.`,
    `**Judge:** Java 21 ka mera code; sahi hone ka asli judge nahi chala.`
  ],
  code:{demo:false,src:`V get(K k) {
  N n = m.get(k); if (n == null) return null;
  unlink(n); addFront(n); return n.v;
}
void put(K k, V v) {
  N n = m.get(k);
  if (n != null) { n.v = v; unlink(n); addFront(n); return; }
  if (m.size() == cap) { N last = tail.prev; unlink(last); m.remove(last.k); }
  n = new N(k, v); m.put(k, n); addFront(n);
}`,note:NOTE},
  mistakes:[`Map se hatana bhool jaana jab list se hataya.`,`Sentinel ke bina head/tail ke edge cases.`],
  quiz:[{q:'Doubly linked list kyun?',a:'Beech ke node ko O(1) me nikalne ke liye prev aur next dono chahiye.'},{q:'Mere differential test me kitne mismatch aaye?',a:'0 (50098 comparisons).'}],
  recap:`LRU = HashMap + doubly linked list: get/put O(1), sentinel nodes aur map me node.`,
  can:[`LRU khud likh sakta/sakti hoon.`,`LinkedHashMap shortcut bata sakta/sakti hoon.`] },
{ i:6, icon:'lock', title:'LRU Cache — thread-safety and eviction policy abstraction',
  hook:`**Maine 4 threads x 50000 ops par LRU chalaya. Bina synchronization 5 me se 3 runs me list corrupt (size map se alag ya traversal toot gayi); synchronized version me 0. Mera bug: pehle corrupt list me cycle ban gaya aur meri order() ne OutOfMemoryError di. Eviction ko interface Evict<K> (LRU, FIFO) me nikala: wahi ops par LRU ne 1 rakha, FIFO ne hata diya.**`,
  points:[
    `**Problem:** get bhi list badalta hai (write); isliye read-write lock me get ko read lock par nahi chala sakte.`,
    `**Bina lock (asli):** 4 threads x 50000 ops, cap 50, 5 runs: 3 runs me list ka size map ke size se alag ya traversal toot gayi. Exception 0, yaani chup-chaap corruption.`,
    `**Mera bug (asli):** pehle order() me limit nahi thi; corrupt list me cycle ban gayi aur loop ne memory bhar di (OutOfMemoryError). Limit lagakar dobara chalaya.`,
    `**synchronized (asli):** get aur put dono synchronized; same load par 0 exception, 0 corrupt.`,
    `**Lock ka dayra:** poora cache ek lock; simple. Zyada throughput ke liye striping ya Caffeine jaisi library (theory, maine nahi chalaya).`,
    `**Eviction ko alag karo:** interface Evict<K> { onAccess, onInsert, victim, remove }; Cache<K, V> in methods ko bulata hai.`,
    `**LRU policy aur FIFO policy (asli):** same ops (cap 2, put1, put2, get1, put3): LRU me 1 bacha (get(1)=a), FIFO me 1 hata (get(1)=null), 2 bacha.`,
    `**Strategy pattern yahin:** policy badalna = nayi class; Cache ka code wahi (pichhle chapter ka Strategy).`,
    `**Policy me thread-safety:** policy aur map dono ko ek lock ke andar rakho, warna dono ka haal alag ho sakta hai.`,
    `**Aur policies (nahi banayi):** LFU, TTL, random. Maine sirf LRU aur FIFO chalaye.`,
    `**Speed ka daam (asli):** LinkedHashSet policy 141 ms vs seedha DLL 76 ms (1M ops, ek run, andaza); abstraction ki thodi keemat.`,
    `**Judge:** Java 21 ke mere trials; 5 runs ek-ek.`
  ],
  code:{demo:false,src:`interface Evict<K> { void onAccess(K k); void onInsert(K k); K victim(); void remove(K k); }
class Cache<K,V> {
  final int cap; final Map<K,V> m = new HashMap<>(); final Evict<K> p;
  synchronized V get(K k) { V v = m.get(k); if (v != null) p.onAccess(k); return v; }
  synchronized void put(K k, V v) {
    if (m.containsKey(k)) { m.put(k, v); p.onAccess(k); return; }
    if (m.size() == cap) { K ev = p.victim(); p.remove(ev); m.remove(ev); }
    m.put(k, v); p.onInsert(k);
  }
}`,note:NOTE},
  mistakes:[`Get ko read-only maan kar read lock lagana.`,`Policy aur map ko alag locks se chalana.`],
  quiz:[{q:'Bina lock mere 5 me se kitne runs corrupt the?',a:'3.'},{q:'Eviction policy interface se kya milta hai?',a:'LRU, FIFO jaise policies badalna, Cache ka code badle bina.'}],
  recap:`LRU me get bhi write hai; lock lagao aur eviction ko policy interface me nikalo.`,
  can:[`LRU ko thread-safe bana sakta/sakti hoon.`,`EvictionPolicy interface bana sakta/sakti hoon.`] },
{ i:7, icon:'wrench', title:'Build: LRU Cache with generics and an EvictionPolicy interface',
  hook:`Build page; asli judge nahi chalaya. **Maine Java me Cache<K, V> + Evict<K> (LRU, FIFO) aur alag DLL version banaye. Capacity 0 par exception, cap 1, update, null value ka case test kiya. 200 caches x 500 ops par 3 implementations me 0 mismatch (seed 42); 4 thread test me synchronized 0 corrupt.**`,
  points:[
    `**Goal:** generic LRU cache jisme eviction policy badli ja sake.`,
    `**Step 1:** interface Evict<K> (onAccess, onInsert, victim, remove).`,
    `**Step 2:** LruPolicy aur FifoPolicy; dono LinkedHashSet par (simple, O(1)).`,
    `**Step 3:** Cache<K, V>(cap, policy); cap <= 0 par IllegalArgumentException.`,
    `**Step 4 (test, asli):** classic sequence put1, put2, get1, put3: LRU me 2 gaya, FIFO me 1 gaya.`,
    `**Step 5 (edge, asli):** cap 1; update ke baad evict; null value ka case (meri kami).`,
    `**Step 6 (differential, asli):** DLL, LinkedHashMap, Cache(LRU) par ek jaise random ops: 0 mismatch.`,
    `**Step 7 (concurrency, asli):** synchronized version par 4 x 50000 ops: 0 exception, 0 corrupt.`,
    `**Speed (asli, ek run):** DLL 76 ms vs policy-based 141 ms (1M put+get). Andaza.`,
    `**Khud badhao:** TTL, LFU policy, stats (hit/miss), listener jab evict ho (Observer), Optional return.`,
    `**Hit rate:** maine hit-rate nahi maapa; ye workload par nirbhar hai.`,
    `**Judge:** asli judge nahi chala; teen implementations ko random test se milao.`
  ],
  code:{demo:false,src:`Cache<Integer,String> lru  = new Cache<>(2, new LruPolicy<>());
Cache<Integer,String> fifo = new Cache<>(2, new FifoPolicy<>());
// put1 put2 get1 put3 phir get(1)
// LRU: "a" (bacha)   FIFO: null (hata)`,note:NOTE},
  mistakes:[`Policy ko Cache ke andar hard-code kar dena.`,`Sirf ek ke test se kaam chalana.`],
  quiz:[{q:'Same ops par LRU aur FIFO ka farq?',a:'LRU ne get(1) ke baad 1 rakha; FIFO ne use hata diya.'},{q:'Differential test kya karta hai?',a:'Teen implementations par ek jaise ops chala kar output milata hai.'}],
  recap:`LRU build: generics, policy interface, edge tests aur differential test.`,
  can:[`Generic LRU banakar test kar sakta/sakti hoon.`,`Policy badal sakta/sakti hoon.`] },
{ i:8, icon:'grid', title:'Tic-Tac-Toe / Chess — board, player, move validation',
  hook:`**Maine Java me NxN Tic-Tac-Toe ke move validation chalaye: taken cell par "cell taken" (turn nahi badla), board ke bahar "out of board", jeetne ke baad "game over", 9 moves par DRAW. Chess ka sirf chhota hissa: knight (0,1) se (2,2) sahi, (1,2) galat; rook raaste me mohra ho to galat. Poora chess maine nahi banaya.**`,
  points:[
    `**Board game ke teen hisse:** Board (state), Player (kaun, kaunsa mohra), Game (turn aur rules).`,
    `**Move validation ka kram:** game khatam? board ke andar? cell khaali? tab hi rakho.`,
    `**Asli run (TTT):** taken cell par IllegalArgumentException "cell taken" aur turn O hi raha; (3,0) par "out of board"; jeetne ke baad move par IllegalStateException "game over".`,
    `**Result enum:** ONGOING, WIN, DRAW; move() ye lautata hai (mera design).`,
    `**Draw (asli):** ek khaas 9-move sequence ne DRAW diya, moves=9.`,
    `**Turn sirf valid move par badle:** galat move par turn nahi jaata (mere test me dikha).`,
    `**Chess (adhoora, asli):** Piece ke liye validation alag; Knight: |dr|*|dc| == 2; Rook: ek hi row/col aur beech me koi mohra nahi.`,
    `**Mera chess test:** knight (0,1)->(2,2) true, (0,1)->(1,2) false; rook (0,0)->(0,7) mohra (0,3) par to false; diagonal false.`,
    `**Chess me jo maine nahi kiya:** check, checkmate, castling, en passant, promotion, pinned piece, king safety. Ye sab baaki kaam hai.`,
    `**Design:** Piece ek interface/abstract class jisme canMove(board, from, to); har mohra apna niyam rakhta hai (polymorphism).`,
    `**Command se jodo:** move ko Command banao to undo/replay mil jaate hain (pichhle chapter ka Command).`,
    `**Judge:** Java 21 ke mere chhote tests; chess ka sirf knight aur rook.`
  ],
  code:{demo:false,src:`Res move(int r, int c) {
  if (over) throw new IllegalStateException("game over");
  if (r < 0 || c < 0 || r >= n || c >= n) throw new IllegalArgumentException("out of board");
  if (b[r][c] != 0) throw new IllegalArgumentException("cell taken");
  // ... place, check win, switch turn
}
static boolean knight(Pos a, Pos b) { int dr = Math.abs(a.r - b.r), dc = Math.abs(a.c - b.c); return dr * dc == 2; }`,note:NOTE},
  mistakes:[`Galat move par bhi turn badal dena.`,`Chess ko ek class me bhar dena.`],
  quiz:[{q:'Galat move par turn badalna chahiye?',a:'Nahi (mere test me turn O hi raha).'},{q:'Knight ka niyam kaise check kiya?',a:'|dr| * |dc| == 2.'}],
  recap:`Board games me validation ka kram: khatam? andar? khaali?; chess me har mohre ka apna niyam.`,
  can:[`Move validation likh sakta/sakti hoon.`,`Knight aur rook ka niyam likh sakta/sakti hoon.`] },
{ i:9, icon:'repeat', title:'Snake and Ladder — dice, board, players, turns',
  hook:`**Maine Java me Snake and Ladder banaya: board me jump map (5 snakes, 5 ladders meri banayi), validation (duplicate start, 100 se jump, no-op, loop). 100000 games, 2 players: exact-finish me avg 27.6 rounds (median 25, max 152), exact nahi to avg 20.3 (median 19, max 97). Ye meri board ka naapa hua hai, asli board ka nahi.**`,
  points:[
    `**Entities:** Board (size, jumps), Dice, Player, Game (turn).`,
    `**Board ko data se banao:** Map<Integer,Integer> jump: from -> to; snake aur ladder ek hi tareeke se (to < from snake, to > from ladder).`,
    `**Validation (asli):** ek cell par do jump: error "already has a jump"; 100 se jump "outside board"; 30->30 "no-op jump"; 10->20 ke baad 20->10 "chain loops back".`,
    `**Loop kyun khatarnaak:** ladder 10->20 aur snake 20->10 ho to player atak jaata; add karte waqt chain check kiya.`,
    `**Dice:** Random se 1-6; test ke liye seed dena (nahi to test flaky). Dice ko interface banao taaki fake dice se test ho.`,
    `**Exact finish rule (asli):** 98 par 6 aaye to ruke rahe (stay); non-exact me 100 par pahunch jaata. 94 par 6 = 100.`,
    `**Seekha (asli):** meri board par 2 players me exact-finish avg 27.6 rounds, non-exact avg 20.3 (100000 games, seed 1). Niyam khel lamba kar deta hai.`,
    `**Ladder aur snake ek step me (asli):** step(0, 6) = 25, kyunki 6 par ladder 25 tak le jaata hai. Ek hi jump; jump ke baad ka jump nahi (meri niyam choice).`,
    `**Unfinished (asli):** 2000 turn ki limit par 0 games ruke, par bahut kharab board par ruk sakte hain.`,
    `**Turns:** players ko round-robin; jeetne par game khatam, aage move nahi.`,
    `**Extension (nahi banaya):** 6 aane par dobara chalna, 3 baar 6 par ruk jana, kai dice, undo.`,
    `**Judge:** meri banayi board aur Java 21 simulation; asli khel ka koi statistic nahi.`
  ],
  code:{demo:false,src:`void add(int from, int to) {
  if (from < 1 || from >= size || to < 1 || to > size) throw new IllegalArgumentException("outside board");
  if (from == to) throw new IllegalArgumentException("no-op jump");
  if (jump.containsKey(from)) throw new IllegalArgumentException("cell " + from + " already has a jump");
  jump.put(from, to);
  if (loops(from)) { jump.remove(from); throw new IllegalArgumentException("chain loops back from " + from); }
}
int step(int pos, int dice, boolean exact) {
  int np = pos + dice; if (np > size) return exact ? pos : size;
  return jump.getOrDefault(np, np);
}`,note:NOTE},
  mistakes:[`Board validation (loop, duplicate) na likhna.`,`Seed ke bina random test.`],
  quiz:[{q:'Exact-finish rule me 98 par 6 aaye to?',a:'Player 98 par hi rukta hai (mere code me).'},{q:'Mere run me exact vs non-exact ka avg?',a:'27.6 vs 20.3 rounds (meri board, 2 players).'}],
  recap:`Snake and Ladder: board ko data banao, validation lagao, dice ko inject karo.`,
  can:[`Snake and Ladder model kar sakta/sakti hoon.`,`Board ki validation likh sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

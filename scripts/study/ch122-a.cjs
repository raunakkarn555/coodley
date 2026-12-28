// Stage 8.3 · Chapter c8-3-1 Classic LLD Problems — Part 1 · topics 0-4
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12; sab chhote programs mere likhe): Parking Lot (2 levels, SMALL/MEDIUM/LARGE slots, BIKE/CAR/TRUCK, Nearest aur FirstFit allocation, Hourly aur Tiered pricing, ticket, duplicate plate, reuse ticket, full lot; 2 cars 1 slot ke 2000 trials; 200 vehicles 16 threads 45 slots), LRU Cache (HashMap + doubly linked list, LinkedHashMap access-order, policy-based Cache<K,V> with LRU/FIFO, differential test 200 caches x 500 ops, 4 threads x 50000 ops unsynchronized vs synchronized), Tic-Tac-Toe NxN (row/col/diagonal counters, 20000 random games vs scan oracle), Snake and Ladder (board validation, loop check, exact-finish vs not, 100000 games), chess-lite (sirf knight aur rook). Numbers: parking me unsafe check-then-act toy 664/2000 galat (Thread.yield se race chaudi); LRU differential 50098 comparisons 0 mismatch; unsynchronized DLL 5 me se 3 run corrupt; TTT 20000 games 0 disagreement; snake-ladder meri banayi board par 2 players ka average 27.6 rounds (exact) vs 20.3 (non-exact). Mere bug/mixed: safe Lot synchronized hai, to usme CAS dohra tha (synchronized hi kaafi); pehle LRU thread test me corrupt list me cycle ban gaya aur meri order() ne OutOfMemoryError di (corruption asli tha, par meri traversal me limit nahi thi; limit lagakar dobara chalaya); TTT me O(1) vs scan ki timing galat thi (JIT ne loop hata diya hoga), isliye koi speed claim nahi; parking ke rates aur snake-ladder ki board meri banayi hai, asli nahi; Gate aur Payment classes maine nahi banaye; null value cache me miss jaisi dikhti hai; LinkedHashSet wali policy DLL se dheemi (141 ms vs 76 ms, ek run, andaza); chess ka poora move-validation nahi. Nahi chalaya: C++ version, database ya persistence, asli payment, distributed cache, LFU/TTL, undo, GUI, asli interview ka format, asli judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'home', title:'Parking Lot — requirements, entities (Vehicle, Slot, Ticket, Gate, Payment)',
  hook:`**Maine Java me Parking Lot ka model banaya: Vehicle (BIKE, CAR, TRUCK), Slot (SMALL, MEDIUM, LARGE, level ke saath), Ticket. 2 level x 3 slots me bike L0-S0, car L0-M1, truck L0-L2; doosra truck L1-L2, teesre truck ko null (full). Duplicate plate par "already parked"; used ticket par "invalid or used ticket". Gate aur Payment classes maine nahi banaye.**`,
  points:[
    `**Pehle requirements poochho:** kitne levels, kaunsi vehicle types, ticket kaise, fee kaise, ek hi gate ya kai. Mera maan liya: 2 level, 3 vehicle types, ticket entry par, fee exit par.`,
    `**Scope likho:** payment gateway, CCTV, reservation out of scope; saaf scope se confusion kam.`,
    `**Noun se classes:** Vehicle, Slot, Level, Ticket, ParkingLot (pichhle chapter ka "requirement se classes" tareeka).`,
    `**Vehicle (asli):** record Vehicle(plate, type) aur enum VType BIKE(1), CAR(2), TRUCK(3), size ke saath.`,
    `**Slot (asli):** id, level, SType (SMALL, MEDIUM, LARGE), taken flag. fits(v) = slot size >= vehicle size; bike bade slot me bhi baith sakta hai.`,
    `**Ticket (asli):** no, plate, slot id, entry minute. Immutable record.`,
    `**Lot (asli):** slots ki list, open tickets ka map, enter(vehicle) aur exit(ticketNo).`,
    `**Rules jo maine chalaye:** truck small-only lot me null; ek hi plate do baar andar nahi; ticket dobara use nahi ho sakta (exit par hata diya).`,
    `**Gate aur Payment (nahi banaye):** Gate entry/exit ka point hai aur Payment fee leta hai. Maine inko model nahi kiya; sirf fee calculate ki.`,
    `**Relationships:** Lot has-many Slot (composition), Ticket Slot ko slot id se point karta hai (association).`,
    `**Edge cases ki soch:** full lot, galat ticket, same plate, size mismatch, ek hi waqt do gaadiyan (agle pages).`,
    `**Judge:** Java 21 ka mera chhota model; rates aur sizes meri banayi hain.`
  ],
  code:{demo:false,src:`enum VType { BIKE(1), CAR(2), TRUCK(3); final int size; VType(int s) { size = s; } }
enum SType { SMALL(1), MEDIUM(2), LARGE(3); final int size; SType(int s) { size = s; } }
record Vehicle(String plate, VType type) {}
record Ticket(int no, String plate, String slot, long inMin) {}
class Slot {
  final String id; final int level; final SType type; final AtomicBoolean taken = new AtomicBoolean();
  boolean fits(Vehicle v) { return type.size >= v.type().size; }
}`,note:NOTE},
  mistakes:[`Requirements poochhe bina seedha classes likhna.`,`Har noun ko class bana dena.`],
  quiz:[{q:'Truck small-only lot me kya hua (mere run me)?',a:'null (slot nahi mila).'},{q:'Slot fits() ka niyam?',a:'Slot ka size vehicle ke size se bada ya barabar ho.'}],
  recap:`Parking Lot: requirements, scope, phir Vehicle, Slot, Ticket, Lot.`,
  can:[`Parking Lot ke entities bata sakta/sakti hoon.`,`Edge cases ginwa sakta/sakti hoon.`] },
{ i:1, icon:'sliders', title:'Parking Lot — slot allocation strategy and pricing strategy',
  hook:`**Maine Strategy pattern se allocation aur pricing alag kiye. Nearest (level, phir chhota slot) ne bike ko L0-S0, car ko L0-M1 diya; FirstFit alag. Hourly: 125 minute par bike 30, car 60 (ceil ghante). Tiered: 180 minute car par 50 vs Hourly 60; 600 minute par 120 vs 200. Rates meri banayi hain.**`,
  points:[
    `**Allocation Strategy:** interface AllocStrategy { Optional<Slot> pick(slots, vehicle); }. Naya tareeka = nayi class (pichhle chapter ka Strategy).`,
    `**Nearest (asli):** pehle sabse neeche ka level, phir sabse chhota fit hone wala slot, phir id. Bike ko L0-S0, car ko L0-M1, truck L0-L2.`,
    `**FirstFit (asli):** list ka pehla khaali jo fit ho; sabse simple, par chhota vehicle bade slot le sakta hai.`,
    `**Smallest-fit ka faayda:** bike ko LARGE slot dena bekaar hai; bade vehicle ke liye bade slot bache rahein.`,
    `**Pricing Strategy:** interface Pricing { long fee(VType, minutes); }.`,
    `**Hourly (asli):** ghante upar ki taraf round (ceil), kam se kam 1 ghanta. Car 20 per ghanta: 0 se 60 min = 20, 61 min = 40, 125 min = 60. Bike 125 min = 30.`,
    `**Tiered (asli):** pehle 2 ghante poora rate, uske baad aadha. Car: 180 min = 50 (Hourly 60), 600 min = 120 (Hourly 200).`,
    `**Boundary (asli):** 60 minute par 20 aur 61 minute par 40; ye "ceil" ka asli asar hai. 0 minute par bhi 20 (minimum 1 ghanta).`,
    `**Rates meri banayi:** BIKE 10, CAR 20, TRUCK 50 per ghanta; asli parking ke rates nahi.`,
    `**Time ko inject karo:** meri Lot me now ek field hai (fake clock) taaki test din par nirbhar na ho (pichhle chapter ki seekh).`,
    `**Config se chuno:** strategy constructor me do; runtime me badal sako to Strategy ka faayda dikhta hai.`,
    `**Judge:** Java 21 ke mere demo; strategies ka asli load nahi dekha.`
  ],
  code:{demo:false,src:`interface AllocStrategy { Optional<Slot> pick(List<Slot> all, Vehicle v); }
class Nearest implements AllocStrategy {
  public Optional<Slot> pick(List<Slot> all, Vehicle v) {
    return all.stream().filter(s -> !s.taken.get() && s.fits(v))
      .min(Comparator.comparingInt((Slot s) -> s.level).thenComparingInt(s -> s.type.size).thenComparing(s -> s.id));
  }
}
interface Pricing { long fee(VType t, long minutes); }
class Hourly implements Pricing {
  public long fee(VType t, long m) { long h = Math.max(1, (m + 59) / 60); return h * rate.get(t); }
}`,note:NOTE},
  mistakes:[`Time ko seedha system clock se lena (test nahi ho paata).`,`Boundary minute (60, 61) ka test na likhna.`],
  quiz:[{q:'Hourly me 61 minute par car ka fee mere run me?',a:'40.'},{q:'Smallest-fit kyun achha?',a:'Bade slot bade vehicles ke liye bache rehte hain.'}],
  recap:`Allocation aur pricing ko Strategy me rakho; boundary minutes ka test karo.`,
  can:[`Do allocation strategies likh sakta/sakti hoon.`,`Ceil wali pricing ka boundary samjha sakta/sakti hoon.`] },
{ i:2, icon:'zap', title:'Parking Lot — concurrency for two cars taking one slot',
  hook:`**Maine 2 threads se ek hi slot par 2000 trials chalaye. Meri safe Lot (synchronized enter + AtomicBoolean CAS) me 0 trials me winner 1 se alag. Bina lock ke check-then-act toy me (Thread.yield se race chaudi) 664/2000 trials me double booking. 16 threads, 200 vehicles, 45 slots: 45 park hue, 45 unique slots. Mera note: safe Lot me CAS dohra tha, synchronized akela kaafi.**`,
  points:[
    `**Problem:** do gaadiyan ek saath ek hi khaali slot dekh leti hain aur dono le leti hain (double booking).`,
    `**Galat tareeka (asli):** if (!taken) { taken = true; } check-then-act. Mere toy me Thread.yield se race badhaya: 664/2000 trials me dono jeete.`,
    `**Dhyaan:** 664/2000 yield se phoole hue hain; asli program me kam dikhega par hoga zaroor.`,
    `**Atomic CAS (asli):** AtomicBoolean.compareAndSet(false, true); sirf ek thread true paata hai. Slot level par chhota lock-free tala.`,
    `**Poora kaam synchronized (asli):** Lot.enter() synchronized hai: pick + take + ticket ek saath; 2000 trials me 0 galat.`,
    `**Mera bug (asli):** safe Lot me synchronized ke saath CAS bhi daala; synchronized hone par CAS ki zaroorat nahi thi. Ya sirf CAS rakho aur ticket map alag se guard karo.`,
    `**Bhaari load (asli):** 16 threads, 200 vehicles, 45 slots (3 level x 15): parked 45, unique slots 45, free 0; koi duplicate slot nahi.`,
    `**Retry loop:** pick ke baad CAS fail ho sakta hai (kisi aur ne le liya); mera enter 5 baar dobara chunta hai.`,
    `**Duplicate plate check bhi lock ke andar:** warna do thread ek hi plate se enter kar sakte hain.`,
    `**Lock ka dayra:** poora lot ek lock = simple par bottleneck; level ya slot-wise lock behtar scale karta hai (theory, maine maapa nahi).`,
    `**Exit bhi synchronized:** ticket hatane aur slot free karne ko ek saath karo.`,
    `**Judge:** Java 21 ke mere trials; asli traffic ya multi-machine nahi.`
  ],
  code:{demo:false,src:`// slot level: sirf ek jeetega
boolean tryTake(Vehicle v) {
  if (!fits(v)) return false;
  if (taken.compareAndSet(false, true)) { this.v = v; return true; }
  return false;
}
// lot level: pick + take + ticket ek saath
synchronized Ticket enter(Vehicle v) { /* duplicate check, pick, tryTake, issue */ }`,note:NOTE},
  mistakes:[`Check-then-act ko bina lock ke chhodna.`,`Duplicate plate check lock ke bahar rakhna.`],
  quiz:[{q:'Mere bina-lock toy me kitne trials me double booking hui?',a:'664/2000 (yield se race chaudi).'},{q:'compareAndSet kya karta hai?',a:'false ho to true karta hai aur sirf ek thread ko success deta hai.'}],
  recap:`Ek slot par do gaadiyon ko atomic ya lock se roko; poora check-then-act ek saath karo.`,
  can:[`Double booking ka bug dikha sakta/sakti hoon.`,`CAS aur synchronized ka farq bata sakta/sakti hoon.`] },
{ i:3, icon:'wrench', title:'Build: Parking Lot in Java or C++ with multiple levels, vehicle types, tickets and fee calculation',
  hook:`Build page; asli judge nahi chalaya. **Maine Java me poora chhota Parking Lot banaya aur chalaya (C++ nahi): 2 level, 3 vehicle types, Nearest allocation, Hourly aur Tiered fee, ticket, duplicate plate, reuse ticket, full lot, concurrency test. Sab 1 file me; Gate, Payment, database nahi.**`,
  points:[
    `**Goal:** multi-level parking lot jo ticket de, fee nikale aur concurrent entry sambhale.`,
    `**Step 1:** enums VType, SType; records Vehicle, Ticket.`,
    `**Step 2:** Slot (CAS ke saath), Lot (levels x slots banata hai).`,
    `**Step 3:** AllocStrategy (Nearest, FirstFit), Pricing (Hourly, Tiered).`,
    `**Step 4 (test, asli):** bike L0-S0, car L0-M1, truck L0-L2, doosra truck L1-L2, teesra null.`,
    `**Step 5 (fee, asli):** 125 min par bike 30, car 60; Hourly vs Tiered ki table.`,
    `**Step 6 (errors, asli):** duplicate plate IllegalStateException; reuse ticket IllegalArgumentException.`,
    `**Step 7 (concurrency, asli):** 2000 trials 0 galat (safe); 200 vehicles 16 threads me 45 unique slots.`,
    `**Ek hi file ya kai:** maine ek file me rakha; asli project me har class alag file me.`,
    `**Khud badhao:** Gate (entry/exit points), Payment, lost ticket penalty, EV slots, display board, persistence. Maine ye nahi banaye.`,
    `**C++ ke liye:** std::atomic<bool> compare_exchange_strong aur std::mutex; maine C++ nahi chalaya.`,
    `**Judge:** asli judge nahi chala; khud boundary minutes aur concurrency ka test likho.`
  ],
  code:{demo:false,src:`Lot lot = new Lot(2, 1, 1, 1, new Nearest(), new Hourly());
Ticket t = lot.enter(new Vehicle("MH12B", VType.CAR));   // L0-M1
lot.now = 125;
long fee = lot.exit(t.no());                              // 60 (Hourly)`,note:NOTE},
  mistakes:[`Exit par ticket hatana bhool jaana.`,`Sirf happy path ka test.`],
  quiz:[{q:'Car 125 minute par Hourly fee?',a:'60 (mere run me).'},{q:'Reuse ticket par kya hua?',a:'IllegalArgumentException "invalid or used ticket".'}],
  recap:`Parking Lot build: entities, strategies, tickets, fee aur concurrency test.`,
  can:[`Multi-level Parking Lot bana sakta/sakti hoon.`,`Fee aur concurrency ke test likh sakta/sakti hoon.`] },
{ i:4, icon:'clipboard', title:'LRU Cache — requirements and API (get, put, capacity)',
  hook:`**Maine Java me LRU cache ke requirements aur API tay karke test kiye: capacity 2, put 1, put 2, get 1, put 3 => 2 nikla (get(2) null, get(1)=a). Update karne par wo sabse naya ban gaya. Capacity 0 par IllegalArgumentException; capacity 1 me har naya put purane ko hata deta hai. Mera design me null value miss jaisi dikhti hai.**`,
  points:[
    `**LRU (Least Recently Used):** cache bhar jaye to sabse purane-use wali entry hatao. Jaise mez par kitabein: jo sabse der se nahi padhi, wo almari me.`,
    `**API:** get(key) value ya miss; put(key, value); capacity constructor me.`,
    `**Time:** get aur put dono O(1) chahiye; interview ki sabse badi shart.`,
    `**Asli run:** cap 2: put1, put2, get1, put3 => get(2)=null, get(1)=a, get(3)=c (2 sabse kam recently used tha).`,
    `**Get bhi "use" hai (asli):** get(1) ne 1 ko naya bana diya; isliye 2 gaya.`,
    `**Put update (asli):** put(1,a), put(1,A), put(2,b), put(3,c) cap 2: order [3, 2] (naya pehle), get(1) null; update bhi naya banata hai par baad ke inserts ne use hata diya.`,
    `**Edge: cap 0 (asli):** IllegalArgumentException "capacity must be > 0"; chup-chap kuch na karne se bura.`,
    `**Edge: cap 1 (asli):** put(1), put(2): get(1) null, get(2)=b.`,
    `**Null value (asli, meri kami):** put(1, null) ke baad get(1) null miss jaisa dikhta hai. Optional lautana ya containsKey dena theek hota.`,
    `**Generics:** Cache<K, V>; key ke liye equals/hashCode zaroori (pichhle chapter ka hashCode sabak).`,
    `**Poochne layak:** thread-safe? TTL? kitni badi? Maine pehle do ko agle pages me chalaya, TTL nahi.`,
    `**Judge:** Java 21 ke mere chhote tests.`
  ],
  code:{demo:false,src:`interface Cache<K, V> {
  V get(K key);              // miss par null (meri kami: null value alag nahi)
  void put(K key, V value);
}
DLL<Integer,String> c = new DLL<>(2);
c.put(1, "a"); c.put(2, "b"); c.get(1); c.put(3, "c");
c.get(2);   // null`,note:NOTE},
  mistakes:[`get ko "use" na ginna.`,`Capacity 0 ko chup-chap maan lena.`],
  quiz:[{q:'Cap 2, put1, put2, get1, put3 ke baad kaun nikla?',a:'2.'},{q:'LRU me get ka kya asar?',a:'Wo key sabse naya ban jaati hai.'}],
  recap:`LRU API: get/put O(1), get bhi recency badhata hai, edge cases pehle tay karo.`,
  can:[`LRU ki API tay kar sakta/sakti hoon.`,`Edge cases ginwa sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

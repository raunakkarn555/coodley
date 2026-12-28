// Stage 8.1 · Chapter c8-1-3 UML & Design Process for LLD Rounds · topics 4-7
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, mermaid-cli mmdc 11.16.0 (chromium), graphviz dot 2.43.0; sab chhote programs mere likhe): ATM class diagram, sequence diagram aur use-case diagram render (PNG, maine teeno kholkar dekhe), ATM ka Java code (state, trace diagram ke order se mila, edge cases), cab booking (enums, state machine, matcher, fare), composition vs aggregation (WeakReference + System.gc), concurrency (4 threads, 2000 trials: bina lock 205 double booking; synchronized/ReentrantLock/Atomic 0; counter 2x1M; HashMap vs ConcurrentHashMap; containsKey-then-put 146/500 vs putIfAbsent 0), extensibility (V1 enum+switch vs V2 interface, TRUCK jodna, switch statement vs expression). Mere bug/mixed: mermaid class diagram me members ek line me chipak gaye aur enumeration stereotype galat dikha (syntax meri galti); sequence diagram me alt block pehle success ke baad galat jagah tha; mermaid UML ka subset hai; use-case ke liye mermaid nahi, dot use kiya; pehla extensibility test duplicate Vehicle class se compile nahi hua, alag folders me dobara; cab matcher me D1 aur D2 tie tha (min ne pehla diya); fare flat-earth andaza (111 km/degree), asli geography nahi; Unsafe race jaldi dikhane ko Thread.yield() lagaya, 205/2000 wahi ek run ka; GC wala test nondeterministic, ek run ka; jdeps ka output khaali raha (claim nahi). Nahi chalaya: PlantUML, deadlock, lock granularity ka speed, asli interview ka format/time, asli HLD, Spring ya kisi framework ka DI, parking lot ka poora code. Sab outputs ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'search', title:'Identifying entities, enums and relationships from requirements',
  hook:`Requirement ke noun entities banenge, fixed set wale noun enums, verb methods. **Mere test (Java 21): ek cab booking ki chhoti requirement se Rider, Driver, Ride, Location, CabType (enum), RideStatus (enum), FareStrategy, Matcher nikale aur chalaya: nearest SEDAN D1 mila, fare 138.3 (flat-earth andaza, asli geography nahi), illegal start par "cannot start in COMPLETED", double cancel par "cannot cancel in CANCELLED". Ek tie: D1 aur D2 barabar door the, stream ne pehla chuna (ye observation hai, tie rule nahi).**`,
  points:[
    `**Analogy:** kahani me kirdaar (noun), unke kaam (verb), aur kirdaar ki halat (status).`,
    `**Noun -> entity:** Rider, Driver, Ride, Location. Jo apni identity aur state rakhta hai wo class.`,
    `**Fixed set -> enum:** CabType (MINI, SEDAN, SUV), RideStatus (REQUESTED, ACCEPTED, STARTED, COMPLETED, CANCELLED). Magic string se bachao.`,
    `**Verb -> method:** accept, start, complete, cancel (Ride me); nearest (Matcher me); fare (FareStrategy me).`,
    `**Kiska method kahan:** jiska data hai usi me (Ride apni status badle); jo kai ko jode wo service (Matcher).`,
    `**State machine (asli):** Ride ke legal transitions: REQUESTED to ACCEPTED to STARTED to COMPLETED; cancel kabhi bhi (COMPLETED/CANCELLED ko chhodkar). Mera run: start() COMPLETED par "cannot start in COMPLETED"; do baar cancel par "cannot cancel in CANCELLED".`,
    `**Relationships:** Ride has-a Rider, Driver (association), Ride has Location from/to; Driver has CabType.`,
    `**Mera chalaya (asli):** D1 (SEDAN) match, accept -> start -> complete; driver free again true; fare PerKm = 138.3 (9.88 km x 14, flat-earth andaza 111 km per degree).`,
    `**Tie (asli, mixed):** D1 aur D2 ki doori barabar nikli; min() ne pehla chuna. Asli system me tie-break ka niyam saaf likho (meri seekh).`,
    `**Strategy:** FareStrategy interface; kal surge pricing aaye to nayi class (OCP).`,
    `**Over-modelling:** har cheez class nahi: Location record kaafi.`,
    `**Validate:** entities ko requirement ke sawalon se milao: kya Rider ek saath do ride kar sakta? Ye maine implement nahi kiya.`
  ],
  code:{demo:false,src:`enum RideStatus { REQUESTED, ACCEPTED, STARTED, COMPLETED, CANCELLED }
enum CabType { MINI, SEDAN, SUV }
record Location(double lat, double lng) {}
class Ride {
  RideStatus status = RideStatus.REQUESTED;
  void accept(Driver d){ if (status != RideStatus.REQUESTED) throw new IllegalStateException(); /*...*/ }
}
interface FareStrategy { double fare(double km, CabType t); }`,note:NOTE},
  mistakes:[`Magic string ("sedan") enum ki jagah.`,`Saari logic ek bade Service class me daal dena aur entities khaali.`],
  quiz:[{q:'Fixed values ka set kya banta hai?',a:'Enum (jaise CabType, RideStatus).'},{q:'Ride ke illegal transition ko kaise roka?',a:'Method me status check kar IllegalStateException phenkna.'}],
  recap:`Noun entity/enum, verb method, status state machine. Kiska data, usi ka method.`,
  can:[`Requirement se entities aur enums nikal sakta/sakti hoon.`,`Status transitions guard kar sakta/sakti hoon.`] },
{ i:5, icon:'map', title:'A repeatable LLD interview framework — clarify, entities, APIs, patterns, code, extend',
  hook:`Ek dohraya ja sakne wala kram: clarify, entities, APIs, patterns, code, extend. **Ye mera framework hai, kisi standard ya interviewer ka naapa hua nahi. Is chapter ke ATM, cab aur parking udaharan isi kram se maine banaye aur chalaye.**`,
  points:[
    `**Analogy:** ghar banane ka kram: naksha puchho, kamre tay karo, darwaze/bijli ke point, phir deewaren, aur baad me mehmaan ka kamra badhane ki jagah.`,
    `**1 Clarify:** requirements aur scope puchho (kaun use karega, kya zaroori, kya nahi, concurrency?). Meri list pichhle page ke sawalon me.`,
    `**2 Entities:** nouns se classes aur enums (cab udaharan: Rider, Driver, Ride, CabType, RideStatus).`,
    `**3 APIs (public methods):** har class ke zaroori methods (Ride.accept/start/complete/cancel).`,
    `**4 Relationships/diagram:** class diagram, ek do sequence diagram.`,
    `**5 Patterns (zaroorat par):** Strategy (FareStrategy), State (ATM), Factory. Pehle problem, phir pattern; aage patterns chapter me.`,
    `**6 Code:** core flow chalne layak code; edge cases (illegal transition, insufficient funds).`,
    `**7 Extend:** nayi zaroorat (naya vehicle/payment/discount) kitni aasani se (agla pages: V2 me 1 nayi class).`,
    `**8 Concurrency:** do user ek saath: lock/atomic (mere test: bina lock 205/2000 double booking). Pichhla page.`,
    `**Zubani bolo:** soch ke tarkeeb sunao; interviewer ko dikhao ki aap kaise soch rahe hain.`,
    `**Time:** zyada time clarify aur entities par, code par kam. Ye meri rai.`,
    `**Seekh se:** is framework se maine ATM (state + trace), cab (enum + state), parking (V1 vs V2) banaye. Kisi interview me aazmaya nahi.`
  ],
  code:{demo:false,src:`1. Clarify   : users? operations? limits? concurrency? scope out?
2. Entities  : nouns -> classes, fixed sets -> enums
3. APIs      : public methods per class
4. Diagram   : class + sequence (ek-do flow)
5. Patterns  : Strategy / State / Factory (zaroorat par)
6. Code      : core flow + edge cases
7. Extend    : new type / payment / discount
8. Concurrency: lock, atomic, thread-safe collections`,note:NOTE},
  mistakes:[`Clarify chhod kar seedha code.`,`Pehle pattern chun lena aur problem baad me.`],
  quiz:[{q:'LLD framework ka pehla kadam?',a:'Clarify: requirements aur scope puchna.'},{q:'Pattern kab chunna chahiye?',a:'Problem samajhne ke baad, jab zaroorat dikhe.'}],
  recap:`Clarify, entities, APIs, diagram, patterns, code, extend, concurrency: kram me.`,
  can:[`Kram me LLD problem hal kar sakta/sakti hoon.`,`Har kadam ka maksad bata sakta/sakti hoon.`] },
{ i:6, icon:'lock', title:'Handling concurrency in LLD — locks, thread-safe collections',
  hook:`Do users ek saath ho to data bigadta hai. **Mere test (Java 21, 2 CPU): last parking spot par 4 threads x 2000 trials: bina lock 205 trials me double booking (ek trial me 4 ne spot liya); synchronized, ReentrantLock, AtomicInteger CAS teeno me 0. Counter 2 threads x 1M: plain int 1997886 (2000000 chahiye), AtomicInteger aur synchronized 2000000. HashMap 4 threads x 100000 merge me 398811 (400000 chahiye), ConcurrentHashMap 400000. ConcurrentHashMap par containsKey-then-put 146/500 me double booking, putIfAbsent 0.**`,
  points:[
    `**Analogy:** train ka last seat: do log ek saath "khali hai?" dekhein aur dono "haan" bolein to ek seat do ko bik gayi.`,
    `**Race condition (asli):** check-then-act: if (free > 0) { free--; }. Mere Unsafe lot par 4 threads: 205/2000 trials me ek se zyada ne park kiya (max 4). (Yield ke saath badhaya tha taaki race jaldi dikhe; asli doori andaza.)`,
    `**synchronized (asli):** method par synchronized: 0/2000 double booking. Simple, ek saath ek thread.`,
    `**ReentrantLock (asli):** lock/try/finally unlock: 0/2000. Zyada control (tryLock, fairness) par unlock bhoolna nahi.`,
    `**Atomic (asli):** AtomicInteger compareAndSet loop: 0/2000; lock-free, ek counter ke liye achha.`,
    `**Counter (asli):** 2 threads x 1M: plain int 1997886 (lost updates), AtomicInteger 2000000, synchronized 2000000.`,
    `**HashMap thread-safe nahi (asli):** 4 threads x 100000 merges: HashMap 398811 (galat, kuch updates gaye), ConcurrentHashMap 400000.`,
    `**Thread-safe collection bhi kaafi nahi (asli, surprising):** ConcurrentHashMap par containsKey phir put: 146/500 trials me double booking. Atomic operation chahiye: putIfAbsent: 0/500.`,
    `**Seat booking ka sahi tareeka:** ek atomic step (putIfAbsent, CAS) ya poore check+act par lock.`,
    `**Lock ka granularity:** poore lot par ek lock (simple), ya har spot par alag (zyada parallel, zyada jatil). Maine granularity ka speed naapa nahi.`,
    `**Deadlock:** do lock ulte order me lene par. Maine deadlock chalaya nahi: verify karo.`,
    `**LLD me kitna:** interviewer poochhe to critical section pehchano (booking, payment), baaki immutable/stateless rakho.`
  ],
  code:{demo:false,src:`// race
if (free > 0) { free--; return true; }

// synchronized
public synchronized boolean park(){ if (free > 0) { free--; return true; } return false; }

// atomic
while (true) { int c = free.get(); if (c == 0) return false; if (free.compareAndSet(c, c - 1)) return true; }

// ConcurrentHashMap: check-then-act galat, putIfAbsent sahi
if (!m.containsKey(k)) m.put(k, v);   // racy
m.putIfAbsent(k, v) == null           // atomic`,note:NOTE},
  mistakes:[`ConcurrentHashMap lagakar check-then-put ko surakshit maan lena.`,`lock lekar finally me unlock bhool jana.`],
  quiz:[{q:'Race condition kya hai?',a:'Do threads ek saath check-then-act karein aur natija ghalat ho (double booking).'},{q:'ConcurrentHashMap me containsKey aur put alag likhne par kya hota hai?',a:'Dono ke beech doosra thread ghus sakta hai; putIfAbsent jaisa atomic operation chahiye (mera test: 146/500 double booking).'}],
  recap:`Critical section par lock ya atomic. Thread-safe collection ka matlab har combo safe nahi: atomic operation lo.`,
  can:[`Double booking race pehchan sakta/sakti hoon.`,`Lock, atomic aur putIfAbsent me chunav kar sakta/sakti hoon.`] },
{ i:7, icon:'sliders', title:'Extensibility questions — adding a new vehicle type, payment method, discount rule',
  hook:`Interviewer poochta hai "naya type jodna ho to?". **Mere test (Java 21, parking lot): V1 me VType enum + Pricing/Slots me switch: TRUCK jodne me 3 jagah existing code badla (3 added lines); V2 me VehicleType interface + records: TRUCK ke liye 1 nayi record, existing kuch nahi (1 added line). V1 me ek switch me TRUCK bhool gaya to compile ho gaya aur fits("L") chupchap false aaya; enhanced switch expression me compiler ne "does not cover all possible input values" bola.**`,
  points:[
    `**Analogy:** socket me naya plug: socket badalna na pade.`,
    `**V1 (asli):** enum VType { BIKE, CAR } aur Pricing.fee, Slots.fits me switch(v.t). Car fee 3h = 60.0, fits L = true.`,
    `**V2 (asli):** interface VehicleType { ratePerHour, slots }; Bike, Car records; PricingRule (Hourly, Capped). Car 3h = 60.0, fits L true, Capped(50) 5h = 50.0.`,
    `**TRUCK jodna V1 (asli):** enum me + Pricing switch me + Slots switch me = 3 jagah existing code edit.`,
    `**TRUCK jodna V2 (asli):** ek nayi record Truck; fee 3h = 120.0; existing classes untouched (demo ke liye main me ek line badli, wo design ka hissa nahi).`,
    `**Bhoolne ka khatra V1 (asli):** Slots ka TRUCK case hata diya: compile OK, par fits(TRUCK, "L") = false, galat jawab chupchap.`,
    `**Compiler ka sahara (asli):** switch expression (-> arrows) ke saath ek case chhutne par "the switch expression does not cover all possible input values". Purana switch statement ye nahi pakadta.`,
    `**Payment method / discount rule:** same idea: PaymentMethod / DiscountPolicy interface; nayi class. (Pichhle chapter ke Upi/Card/Cod aur SENIOR me chalaya.)`,
    `**Honest tradeoff:** V1 chhoti me seedha aur kam code; V2 me interface ki bheed. Mere SENIOR test me line ginti me split behtar nahi thi.`,
    `**Kab V2:** jab naye types aate rahne wale hon; kab V1: type kabhi nahi badalte.`,
    `**Factory:** type se object banana ek jagah (switch) rahega; usi ek jagah badlav.`,
    `**Interview line:** "Behaviour type ke saath rakhta hoon (interface), naya type = nayi class; existing code nahi chhedta." Meri bhasha.`
  ],
  code:{demo:false,src:`// V2: naya type = nayi class
interface VehicleType { String name(); double ratePerHour(); Set<String> slots(); }
record Truck() implements VehicleType {
  public String name(){ return "TRUCK"; }
  public double ratePerHour(){ return 40; }
  public Set<String> slots(){ return Set.of("L"); }
}
// V1 me: enum + har switch me case`,note:NOTE},
  mistakes:[`Har switch me naya case jodna bhool jana.`,`Jo type kabhi nahi badalta uske liye bhi interface laga dena.`],
  quiz:[{q:'V2 me TRUCK jodne me kitni existing files badli?',a:'Koi nahi; sirf ek nayi record.'},{q:'Switch expression ka fayda?',a:'Case chhutne par compiler error deta hai (exhaustive).'}],
  recap:`Behaviour type ke saath, naya type = nayi class. Purana switch chupchap galat deta hai; switch expression pakadta hai.`,
  can:[`Naya vehicle/payment/discount bina existing code badle jod sakta/sakti hoon.`,`V1 aur V2 ka tradeoff bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

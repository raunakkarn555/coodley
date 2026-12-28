// Stage 8.1 · Chapter c8-1-3 UML & Design Process for LLD Rounds · topics 8-11
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, mermaid-cli mmdc 11.16.0 (chromium), graphviz dot 2.43.0; sab chhote programs mere likhe): ATM class diagram, sequence diagram aur use-case diagram render (PNG, maine teeno kholkar dekhe), ATM ka Java code (state, trace diagram ke order se mila, edge cases), cab booking (enums, state machine, matcher, fare), composition vs aggregation (WeakReference + System.gc), concurrency (4 threads, 2000 trials: bina lock 205 double booking; synchronized/ReentrantLock/Atomic 0; counter 2x1M; HashMap vs ConcurrentHashMap; containsKey-then-put 146/500 vs putIfAbsent 0), extensibility (V1 enum+switch vs V2 interface, TRUCK jodna, switch statement vs expression). Mere bug/mixed: mermaid class diagram me members ek line me chipak gaye aur enumeration stereotype galat dikha (syntax meri galti); sequence diagram me alt block pehle success ke baad galat jagah tha; mermaid UML ka subset hai; use-case ke liye mermaid nahi, dot use kiya; pehla extensibility test duplicate Vehicle class se compile nahi hua, alag folders me dobara; cab matcher me D1 aur D2 tie tha (min ne pehla diya); fare flat-earth andaza (111 km/degree), asli geography nahi; Unsafe race jaldi dikhane ko Thread.yield() lagaya, 205/2000 wahi ek run ka; GC wala test nondeterministic, ek run ka; jdeps ka output khaali raha (claim nahi). Nahi chalaya: PlantUML, deadlock, lock granularity ka speed, asli interview ka format/time, asli HLD, Spring ya kisi framework ka DI, parking lot ka poora code. Sab outputs ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'target', title:'Practice: draw a class diagram and a sequence diagram for an ATM',
  hook:`Practice page; asli judge nahi chalaya. **Maine ye khud kiya: ATM ka class diagram aur sequence diagram mermaid se render kiye (PNG, maine image kholkar dekhi), phir Java me ATM banakar chalaya: trace diagram ke order se mila (insertCard, enterPin, authenticate, withdraw, debit, dispense), balance 2000 se 1500; galat PIN par IDLE, 700 par "cannot dispense", do baar card par "busy". Mixed: class diagram me members ek line me chipak gaye aur alt block pehle galat jagah tha.**`,
  points:[
    `**Goal:** ATM ke liye class aur sequence diagram banana, aur code se milana.`,
    `**Step 1 (requirement):** insert card, PIN, withdraw, balance; limit: sirf 500 ke multiple, dispenser me notes.`,
    `**Step 2 (entities):** ATM, Bank, Account, Card, CashDispenser, enum AtmState (IDLE, CARD_INSERTED, AUTHENTICATED).`,
    `**Step 3 (class diagram, asli):** ATM *-- CashDispenser (composition), ATM o-- Bank (aggregation), Bank "1" o-- "*" Account, ATM --> AtmState, ATM ..> Card. mmdc ne PNG banayi.`,
    `**Mixed (asli):** members ek hi line me likhe to chipak gaye aur <<enumeration>> "<>" jaisa dikha; har member alag line aur stereotype alag line par likho.`,
    `**Step 4 (sequence):** User -> ATM insertCard, enterPin; ATM -> Bank authenticate; withdraw; ATM -> Bank debit; ATM -> CashDispenser dispense.`,
    `**Step 5 (code, asli):** ATM me state check: bina card withdraw par "not authenticated: IDLE"; do baar insertCard par "busy: AUTHENTICATED"; galat PIN par card eject aur state IDLE ("bad pin").`,
    `**Step 6 (trace match, asli):** happy path trace [ATM.insertCard, ATM.enterPin, Bank.authenticate, ATM.withdraw, Bank.debit, Dispenser.dispense], balance 1500.`,
    `**Edge cases (asli):** 5000 aur 700 par "cannot dispense" (balance nahi kata); balance 100 par 500 maanga to "insufficient funds" aur dispenser tak nahi gaya.`,
    `**Meri galti (asli):** sequence me alt block success ke baad rakha tha; sahi: debit ke baad ok/error ke do raste.`,
    `**Khud badhao:** deposit, balance check, daily limit, receipt (extend), 100/200 notes ka greedy dispense.`,
    `**Judge:** asli judge nahi chala; khud milao ki diagram aur code ka order same hai aur har error path test hua.`
  ],
  code:{demo:false,src:`# diagram render
mmdc -p puppeteer.json -i atm_class.mmd -o atm_class.png -b white -s 2
mmdc -p puppeteer.json -i atm_seq.mmd   -o atm_seq.png   -b white -s 2

// code me state guard
void withdraw(long x){
  if (state != AtmState.AUTHENTICATED) throw new IllegalStateException("not authenticated: " + state);
  if (!disp.canDispense(x)) throw new IllegalArgumentException("cannot dispense " + x);
  bank.debit(card.accountNo(), x); disp.dispense(x);
}`,note:NOTE},
  mistakes:[`Debit se pehle dispense kar dena.`,`Diagram aur code alag-alag chalne dena.`],
  quiz:[{q:'Galat PIN par ATM ka state kya hona chahiye (mere code me)?',a:'Card eject hokar IDLE.'},{q:'Diagram aur code ka mel kaise check karein?',a:'Code ka call trace diagram ke message order se milao.'}],
  recap:`Entities, class diagram, sequence diagram, state-guarded code, trace se milan.`,
  can:[`ATM ke diagram bana sakta/sakti hoon.`,`Diagram ko code trace se mila sakta/sakti hoon.`] },
{ i:9, icon:'clipboard', title:'Practice: write a one-page requirement for any app and derive classes from it',
  hook:`Practice page; asli judge nahi chalaya. **Maine ek cab booking app ki chhoti requirement likh kar usse classes nikale aur Java 21 me chalaya: Rider, Driver, Ride, Location, enum CabType, enum RideStatus, FareStrategy (PerKm), Matcher; nearest SEDAN D1 mila, fare 138.3 (flat-earth andaza), illegal start par "cannot start in COMPLETED", double cancel par "cannot cancel in CANCELLED".**`,
  points:[
    `**Goal:** ek ek page ki requirement likho aur usse classes nikalo.`,
    `**Requirement (mera udaharan, ek page ka saar):** rider ride maange; paas ka khali driver match ho (cab type ke hisaab se); driver accept kare; ride start aur complete ho; kabhi bhi cancel (complete hone tak); fare doori x cab type ki dar se.`,
    `**Out of scope likho:** payment, rating, surge, maps. Scope saaf = kam confusion.`,
    `**Noun nikalo:** rider, driver, ride, location, cab type, fare.`,
    `**Enum:** CabType (MINI, SEDAN, SUV), RideStatus (REQUESTED, ACCEPTED, STARTED, COMPLETED, CANCELLED).`,
    `**Verb nikalo:** request, match, accept, start, complete, cancel, calculate fare.`,
    `**Classes (asli):** Rider, Driver (location, available, type), Ride (state machine), Location record, FareStrategy, Matcher.`,
    `**Chalaya (asli):** Matcher ne D1 chuna (D2 se tie ban raha tha, min ne pehla diya); accept, start, complete; driver free again true; fare 138.3 (9.88 km x 14; 111 km per degree wala andaza, asli sadak nahi).`,
    `**Edge cases (asli):** COMPLETED ride par start: "cannot start in COMPLETED"; do baar cancel: "cannot cancel in CANCELLED".`,
    `**Khud karo:** koi bhi app (food order, library, movie ticket) chuno, ek page likho, tab classes.`,
    `**Check:** har noun class/enum/field me gaya? har verb kisi method me? out-of-scope me kuch bhitar to nahi?`,
    `**Judge:** asli judge nahi chala; koi bhi sahi design chalega agar requirement ke har verb ka ghar ho.`
  ],
  code:{demo:false,src:`Requirement (ek page):
 - Rider ride maangta hai (from, to, cab type).
 - Paas ka available driver (wahi cab type) match hota hai.
 - Driver accept -> start -> complete. Cancel kabhi bhi (complete se pehle).
 - Fare = doori x dar(cab type).
Out of scope: payment, rating, surge.

nouns -> Rider, Driver, Ride, Location, CabType, RideStatus
verbs -> accept(), start(), complete(), cancel(), nearest(), fare()`,note:NOTE},
  mistakes:[`Out of scope likhe bina requirement badhti jana.`,`Har noun ko class bana dena (Location record kaafi).`],
  quiz:[{q:'Requirement se classes kaise nikalte hain?',a:'Noun se entities/enums, verb se methods.'},{q:'Out-of-scope kyun likhein?',a:'Taaki design chhota aur saaf rahe (YAGNI), interviewer se bhi tay.'}],
  recap:`Ek page requirement, out-of-scope, noun/verb se classes, chalakar edge cases dekho.`,
  can:[`Kisi bhi app ki chhoti requirement likh sakta/sakti hoon.`,`Usse classes aur enums nikal sakta/sakti hoon.`] },
{ i:10, icon:'help', title:'Interview: How do you approach an LLD problem you have never seen?',
  hook:`Seedha jawab: ghabrao nahi, kram se: clarify, entities, APIs, patterns, code, extend. **Mera tareeka, naapi hui cheez nahi; maine isi kram se ATM, cab booking aur parking lot ke chhote versions Java me banaye aur chalaye. Kisi asli interview me nahi aazmaya.**`,
  points:[
    `**Analogy:** anjaan shehar me raasta: pehle map puchho, phir mukhya sadakein, phir galiyan.`,
    `**1 Clarify:** 2-5 minute sawal: kaun use karega, kaun se operations, limits, concurrency, scope se bahar kya. Meri aadat: likh kar interviewer ko dikhana.`,
    `**2 Entities aur enums:** nouns se (cab udaharan: Rider, Driver, Ride, Location; CabType, RideStatus).`,
    `**3 Behaviour:** verbs se methods; status badalne wale objects me state machine (Ride: REQUESTED se COMPLETED, illegal transition par exception).`,
    `**4 Diagram:** class diagram (rishte: composition vs aggregation sahi), ek flow ka sequence diagram.`,
    `**5 Pattern sirf zaroorat par:** daam badal sakta hai to Strategy; states bahut to State; type se object to Factory. Pehle simple, phir pattern.`,
    `**6 Code:** pehle core flow, phir edge cases (maine har project me illegal state aur insufficient funds jaise cases chalaye).`,
    `**7 Extensibility:** "naya type aaye to?": V2 jaisa (interface + nayi class): mere test me TRUCK ke liye 1 nayi record, existing kuch nahi.`,
    `**8 Concurrency:** booking/payment ka critical section: lock ya atomic (mere test: 205/2000 double booking bina lock, 0 lock se).`,
    `**Atakne par:** ek chhota simple version bolo, phir badhao; sochna zubani batao.`,
    `**Kya na karein:** pehle pattern chun lena, ya sirf "singleton" jaise ratta hua pattern thoos dena.`,
    `**Interview line:** "Pehle requirement saaf, phir entities, phir behaviour, pattern zaroorat par, aur extension/concurrency se jaanch." Meri bhasha.`
  ],
  code:{demo:false,src:`1 Clarify      2 Entities/enums   3 Behaviour (methods, state)
4 Diagrams     5 Patterns (if needed)  6 Code + edge cases
7 Extend (new type)  8 Concurrency (critical section)`,note:NOTE},
  mistakes:[`Clarify chhod kar seedha code likhna.`,`Zaroorat bina patterns thoosna.`],
  quiz:[{q:'Anjaan problem me pehla kadam?',a:'Clarify: requirements aur scope puchna.'},{q:'Pattern kab?',a:'Zaroorat dikhne par, problem samajhne ke baad.'}],
  recap:`Clarify, entities, behaviour, diagram, pattern (zaroorat par), code, extend, concurrency.`,
  can:[`Anjaan LLD problem par kram se shuru kar sakta/sakti hoon.`,`Apna tareeka udaharan ke saath bata sakta/sakti hoon.`] },
{ i:11, icon:'help', title:'Interview: Aggregation vs composition with an example',
  hook:`Seedha jawab: dono has-a hain; composition me part whole ke saath khatam, aggregation me part alag zinda rehta hai. **Mera tareeka, par maine WeakReference se dekha (Java 21): Team (aggregation) hata di to Player pool list ki wajah se zinda raha (collected false); House (composition) hata di to uska Room collect ho gaya (true); par agar maine Room ka reference bahar leak kiya to Room zinda raha (false), yaani language ownership enforce nahi karti.**`,
  points:[
    `**Analogy:** Team aur Players: team khatam, khilaadi doosri team me jaa sakte hain (aggregation). Ghar aur uske kamre: ghar gira to kamre bhi khatam (composition).`,
    `**Dono has-a:** farak lifecycle (zindagi) ka aur ownership ka.`,
    `**Aggregation (asli):** Team ka constructor players bahar se leta hai; mere test me Team = null ke baad Player pool list se bacha raha: collected? false.`,
    `**Composition (asli):** House constructor me khud Room banata hai aur akela maalik; House = null ke baad Room kisi aur ke paas nahi: collected? true.`,
    `**Code ka sanket:** composition me part andar new hota hai (ya bahar nikalta nahi); aggregation me part bahar se milta hai (constructor/setter parameter).`,
    `**Leak (asli, surprising):** House ka Room mainne ek variable me bahar le liya to House hatne par bhi Room zinda raha (collected false). Composition ka matlab ownership ka niyam hai; Java use zabardasti nahi karta.`,
    `**UML:** composition = filled diamond; aggregation = khali diamond (mere mermaid class diagram me ATM *-- CashDispenser aur ATM o-- Bank).`,
    `**Udaharan (mere):** ATM aur CashDispenser composition (dispenser ATM ka hissa); ATM aur Bank aggregation (Bank alag system, kai ATM ke liye).`,
    `**GC par nirbhar mat:** maine System.gc() ke baad kuch der intezaar karke dekha (nondeterministic tareeka); natija mere ek run ka, JVM guarantee nahi.`,
    `**Association se fark:** association sirf "jaanti hai"; aggregation/composition me whole-part ka rishta.`,
    `**Galti:** diamond ulta lagana ya dono ko ek samajhna. Interview me udaharan sahi chuno.`,
    `**Interview line:** "Composition me part whole ke bina nahi jeeta; aggregation me jeeta hai. Udaharan: House-Room vs Team-Player." Meri bhasha.`
  ],
  code:{demo:false,src:`// composition: House khud rooms banata aur maalik hai
class House { final List<Room> rooms = new ArrayList<>();
  House(){ rooms.add(new Room("hall")); rooms.add(new Room("kitchen")); } }

// aggregation: players bahar se, team khatam to bhi players
class Team { final List<Player> players = new ArrayList<>();
  Team(List<Player> ps){ players.addAll(ps); } }`,note:NOTE},
  mistakes:[`Aggregation aur composition ko ek maan lena.`,`Composition ke part ka reference bahar nikaal dena (ownership toot jata hai).`],
  quiz:[{q:'Composition me whole khatam hone par part ka kya hota hai?',a:'Part bhi khatam (koi aur use nahi rakhta); mere test me Room collect ho gaya.'},{q:'Aggregation ka udaharan?',a:'Team aur Players: team ke bina bhi players rehte hain.'}],
  recap:`Composition = ownership aur saath khatam; aggregation = alag zindagi. Leak se ownership toot sakti hai.`,
  can:[`Dono ka fark udaharan se bata sakta/sakti hoon.`,`Code me aggregation aur composition pehchan sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

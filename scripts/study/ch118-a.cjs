// Stage 8.1 · Chapter c8-1-3 UML & Design Process for LLD Rounds · topics 0-3
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, mermaid-cli mmdc 11.16.0 (chromium), graphviz dot 2.43.0; sab chhote programs mere likhe): ATM class diagram, sequence diagram aur use-case diagram render (PNG, maine teeno kholkar dekhe), ATM ka Java code (state, trace diagram ke order se mila, edge cases), cab booking (enums, state machine, matcher, fare), composition vs aggregation (WeakReference + System.gc), concurrency (4 threads, 2000 trials: bina lock 205 double booking; synchronized/ReentrantLock/Atomic 0; counter 2x1M; HashMap vs ConcurrentHashMap; containsKey-then-put 146/500 vs putIfAbsent 0), extensibility (V1 enum+switch vs V2 interface, TRUCK jodna, switch statement vs expression). Mere bug/mixed: mermaid class diagram me members ek line me chipak gaye aur enumeration stereotype galat dikha (syntax meri galti); sequence diagram me alt block pehle success ke baad galat jagah tha; mermaid UML ka subset hai; use-case ke liye mermaid nahi, dot use kiya; pehla extensibility test duplicate Vehicle class se compile nahi hua, alag folders me dobara; cab matcher me D1 aur D2 tie tha (min ne pehla diya); fare flat-earth andaza (111 km/degree), asli geography nahi; Unsafe race jaldi dikhane ko Thread.yield() lagaya, 205/2000 wahi ek run ka; GC wala test nondeterministic, ek run ka; jdeps ka output khaali raha (claim nahi). Nahi chalaya: PlantUML, deadlock, lock granularity ka speed, asli interview ka format/time, asli HLD, Spring ya kisi framework ka DI, parking lot ka poora code. Sab outputs ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'compass', title:'When interviewers ask LLD vs HLD',
  hook:`HLD = badi tasveer (services, database, scale); LLD = andar ki classes, methods aur unke rishte. **Ye page mostly meri samajh hai (maine kisi asli interview ka data nahi liya, koi percent nahi). Jo asli chalaya: ATM ka chhota LLD (classes + state + trace) aur uske diagram, taaki LLD ka matlab dikhe.**`,
  points:[
    `**Analogy:** HLD = shehar ka naksha (kaun si sadak, kaun sa ilaaka); LLD = ek ghar ka naksha (kamre, darwaze, bijli ke point).`,
    `**HLD kya:** system ke bade hisse (client, API, database, cache, queue), unka aapsi sampark, scale, availability. Sawaal jaise "URL shortener design karo".`,
    `**LLD kya:** ek hisse ke andar: classes, interfaces, methods, relationships, design patterns, code. Sawaal jaise "Parking lot ya ATM design karo".`,
    `**Deliverable fark:** HLD me boxes aur arrows (services). LLD me class diagram, sequence diagram aur chalne wala code.`,
    `**Mera ATM udaharan (asli):** classes ATM, Bank, Account, Card, CashDispenser aur enum AtmState; ek ATM ka insertCard, enterPin, withdraw flow chalaya: trace Atm.insertCard, enterPin, Bank.authenticate, withdraw, Bank.debit, Dispenser.dispense, balance 2000 se 1500.`,
    `**LLD me kya dekhte hain (meri samajh):** entities sahi? zimmedari alag? extensible? edge cases? code saaf? SOLID (pichhle chapter) yahin kaam aata hai.`,
    `**HLD me kya (meri samajh):** trade-offs, bottlenecks, data flow. Is chapter me HLD nahi, sirf LLD.`,
    `**Dono ka rishta:** HLD me ek box = LLD me ek poora class-design. Mera ATM ek box ho sakta hai badi banking system me.`,
    `**Company ke hisaab se:** kuch jagah LLD round alag, kuch jagah sirf coding. Maine kisi company ka format verify nahi kiya: verify karo.`,
    `**Time:** LLD round me aam taur par 45-60 minute (meri sunai-padhi, naapa nahi: verify karo).`,
    `**Taiyaari:** classic problems (parking lot, ATM, library) khud banao, chalao. Aage ke chapters me.`,
    `**Galat soch:** LLD = sirf design patterns ratna. Pehle entities aur zimmedari, pattern baad me.`
  ],
  code:{demo:false,src:`HLD:  Client -> API Gateway -> Booking Service -> DB / Cache / Queue
LLD:  class ATM { state, insertCard(), enterPin(), withdraw() }
      class Bank { authenticate(), debit() }
      class CashDispenser { canDispense(), dispense() }
      enum AtmState { IDLE, CARD_INSERTED, AUTHENTICATED }`,note:NOTE},
  mistakes:[`LLD round me seedha database/scale ki baatein karna.`,`Pehle pattern chun kar uske hisaab se classes banana.`],
  quiz:[{q:'LLD aur HLD me mool fark?',a:'HLD system ke bade hisse aur scale; LLD ek hisse ke andar classes, methods, rishte aur code.'},{q:'LLD round ka deliverable kya?',a:'Class diagram, sequence diagram aur chalne wala saaf code.'}],
  recap:`HLD badi tasveer, LLD andar ki classes. LLD me entities, zimmedari, extensibility aur code.`,
  can:[`LLD aur HLD ka fark bata sakta/sakti hoon.`,`LLD round me kya dikhana hai, jaanta/jaanti hoon.`] },
{ i:1, icon:'layers', title:'Class diagrams — association, aggregation, composition, inheritance, dependency',
  hook:`Class diagram classes aur unke rishte ek nazar me dikhata hai. **Mere test: mermaid (mmdc 11.16) se ATM class diagram render kiya: composition (filled diamond), aggregation (khali diamond), association (arrow), dependency (dotted arrow) sab dikhe. Mixed: mere members ek hi line me chipak gaye (mermaid me har member alag line chahiye) aur <<enumeration>> "<>" jaisa dikha (stereotype alag line par likhna tha). Mermaid pura UML nahi hai.**`,
  points:[
    `**Analogy:** parivaar ka vriksh: kaun kiska hai, kaun kiske saath rehta hai, kaun kabhi kabhi milta hai.`,
    `**Class box:** teen hisse: naam, attributes (-private, +public), methods. Maine mermaid me likha: class ATM { -state: AtmState  +insertCard(card) ... }.`,
    `**Inheritance (is-a):** khali tikona wala solid tir child se parent ki taraf. Interface implement: dotted + khali tikona.`,
    `**Association:** ek class doosri ko jaanti hai (field). Mere ATM --> AtmState: seedha tir.`,
    `**Aggregation (has-a, kamzor):** khali diamond; part apni zindagi alag rakh sakta hai. Mere diagram me ATM o-- Bank aur Bank "1" o-- "*" Account.`,
    `**Composition (has-a, majboot):** filled diamond; part whole ke saath khatam. Mere ATM *-- CashDispenser. Code ka asli test agle pages me.`,
    `**Dependency:** dotted tir; sirf kaam ke waqt kaam aata hai (parameter ya local). Mera ATM ..> Card "uses". Mere Dep.java me field wala Printer association aur parameter wala Logger2 dependency; javap me field dikha, parameter method signature me.`,
    `**Multiplicity:** 1, *, 0..1. Mera Bank "1" o-- "*" Account.`,
    `**Rendering (asli):** mmdc ne PNG banayi (66 KB, class diagram) 2.7 s me; maine image khol kar dekhi. Composition ka filled diamond ATM ki taraf, aggregation ka khali diamond ATM-Bank ke paas dikha.`,
    `**Mixed (asli):** diagram me members ek line me chipak gaye aur enumeration stereotype galat dikha. Mermaid syntax alag line maangta hai. Mermaid UML ka subset hai, isliye strict UML ke liye alag tool.`,
    `**Kitna detail:** interview me sirf zaroori attributes/methods; saare getter-setter nahi.`,
    `**Whiteboard par:** boxes aur tir kaafi; sahi diamond bhaari pehchan hai (jinki galti aam hai).`
  ],
  code:{demo:false,src:`classDiagram
  class ATM {
    -AtmState state
    +insertCard(card)
    +withdraw(amount)
  }
  class AtmState {
    <<enumeration>>
    IDLE
    AUTHENTICATED
  }
  ATM *-- CashDispenser : composition
  ATM o-- Bank : aggregation
  ATM --> AtmState
  ATM ..> Card : uses`,note:NOTE},
  mistakes:[`Aggregation aur composition ke diamond ulte lagana.`,`Har getter/setter diagram me daal kar bheed karna.`],
  quiz:[{q:'Filled diamond kya dikhata hai?',a:'Composition: part whole ke saath khatam hota hai.'},{q:'Dependency kaise dikhate hain?',a:'Dotted tir; class doosri ko sirf kaam ke waqt (parameter/local) use karti hai.'}],
  recap:`Inheritance, association, aggregation, composition, dependency: chhote tir aur diamond. Mermaid se render kiya, par UML ka subset.`,
  can:[`Paanch relationships ke chinh pehchan sakta/sakti hoon.`,`Mermaid me class diagram likh sakta/sakti hoon.`] },
{ i:2, icon:'repeat', title:'Sequence diagrams for key flows',
  hook:`Sequence diagram batata hai kaun kisko kis order me call karta hai. **Mere test: mermaid se ATM ka sequence diagram render kiya (97 KB PNG) aur Java ATM ka asli trace diagram ke order se mila: insertCard, enterPin, Bank.authenticate, withdraw, Bank.debit, Dispenser.dispense. Meri galti: diagram me alt "insufficient funds" success ke baad laga diya tha, jabki wo debit ke andar ka vikalp hai; asli run me insufficient par Bank.debit ke baad dispense nahi chala (trace ka aakhri entry Bank.debit).**`,
  points:[
    `**Analogy:** nataak ki script: kaun kisse kya bolta hai, kis kram me.`,
    `**Hisse:** participants/actors (upar), lifelines (neeche ki line), messages (tir), return (dotted tir), alt/loop blocks.`,
    `**Kab banate hain:** ek important flow (login, payment, withdraw) jab objects ki baatcheet samajhni ho. Class diagram "kaun", sequence "kab aur kaise".`,
    `**Mera ATM flow (asli):** User -> ATM insertCard, enterPin; ATM -> Bank authenticate; User -> ATM withdraw; ATM -> Bank debit; ATM -> CashDispenser dispense; ATM -> User cash.`,
    `**Diagram vs code (asli):** Java me har method trace me likha: [ATM.insertCard, ATM.enterPin, Bank.authenticate, ATM.withdraw, Bank.debit, Dispenser.dispense], diagram ke order se barabar. Is tarah code aur diagram milaye ja sakte hain.`,
    `**Alt block (asli, meri galti):** maine alt [insufficient funds] success flow ke baad laga diya tha. Sahi: debit ke baad do raste (ok ya error). Asli run: withdraw par balance 100 aur 500 maanga to "insufficient funds" aur trace ka aakhri Bank.debit (dispenser tak nahi gaya).`,
    `**Order ka matlab:** debit pehle, dispense baad me. Ulta kiya to cash nikal kar paise na kate: bug. Diagram se aisa order wala sawaal dikhta hai.`,
    `**Rendering (asli):** mmdc ne sequence PNG 1.1 s me banayi; image khol kar dekhi: actor, lifelines, alt box sab aaye.`,
    `**Return messages:** dotted tir me ok/error; sab likhne ki zaroorat nahi, sirf mahatvapurn.`,
    `**Zyada objects mat:** 4-5 participants; zyada ho to alag diagram.`,
    `**Interview me:** class diagram ke baad ek-do flows ke sequence diagram, ya sirf zubani flow.`,
    `**Tool:** mermaid ya whiteboard; PlantUML maine chalaya nahi (VM me nahi tha).`
  ],
  code:{demo:false,src:`sequenceDiagram
  actor U as User
  participant A as ATM
  participant B as Bank
  participant D as CashDispenser
  U->>A: insertCard(card)
  U->>A: enterPin(1234)
  A->>B: authenticate(card, pin)
  B-->>A: ok
  U->>A: withdraw(500)
  A->>B: debit(acct, 500)
  alt ok
    A->>D: dispense(500)
  else insufficient funds
    A-->>U: show message
  end`,note:NOTE},
  mistakes:[`Har chhoti call ko diagram me daal kar bheed karna.`,`Order galat (dispense pehle, debit baad me).`],
  quiz:[{q:'Sequence diagram kya dikhata hai?',a:'Objects ke beech messages ka kram (kaun kisko kab call karta hai).'},{q:'ATM me debit pehle aur dispense baad me kyun?',a:'Taaki paise kate bina cash na nikle (debit fail ho to dispense na ho).'}],
  recap:`Sequence diagram = kram. Code ke trace se milao. alt block sahi jagah.`,
  can:[`Ek flow ka sequence diagram bana sakta/sakti hoon.`,`Diagram ko code ke trace se mila sakta/sakti hoon.`] },
{ i:3, icon:'users', title:'Use case diagrams and extracting requirements',
  hook:`Use case diagram batata hai kaun (actor) kya kar sakta hai (use case). **Mere test: graphviz (dot 2.43) se ATM ka use-case diagram render kiya (37 KB PNG): Customer actor, Withdraw/Check balance/Deposit use cases, "include" se Verify PIN, aur Bank system secondary actor; mermaid me use-case diagram nahi hota, isliye dot use kiya. Image khol kar dekhi: actor, ellipse, dashed include aur secondary actor sahi dikhe (ek bar dekha, sirf is ek diagram par).**`,
  points:[
    `**Analogy:** dukaan ka menu board: kaun grahak kya kya order kar sakta hai.`,
    `**Actor:** insaan ya bahari system jo system se baat kare (Customer, Bank system).`,
    `**Use case:** actor ka ek poora, maayne wala goal (Withdraw cash), "function" nahi.`,
    `**include/extend:** include = hamesha chalta hai (Withdraw include Verify PIN); extend = kabhi kabhi (e.g. print receipt, optional).`,
    `**Mera dot diagram (asli):** Customer -> Withdraw, Check balance, Deposit; Withdraw aur Check balance dashed "include" Verify PIN; Withdraw -> Bank system. PNG ban gayi (37 KB) aur maine image kholkar dekhi.`,
    `**Mermaid (asli):** mermaid ke paas native use-case diagram nahi; flowchart se nakal karni padti. Isliye graphviz.`,
    `**Requirements nikalna:** actors, goals, rules (limits), non-functional (concurrency, security). Interview me poochne wale sawal.`,
    `**Poochne wale sawal (meri list):** kaun use karega? kaun se operations? limits? failure me kya? kitne ek saath? Ye mera framework hai.`,
    `**Functional vs non-functional:** functional = kya kare (withdraw); non-functional = kaisa kare (do log ek saath, 2 second me).`,
    `**Scope tay karo:** "deposit abhi nahi" saaf bol do (YAGNI); interviewer se confirm.`,
    `**Use case se classes:** har use case ek method/flow; nouns entities. Agle page.`,
    `**Kitna detail:** 5-7 use cases kaafi; diagram se zyada zaroori sawaal puchna.`
  ],
  code:{demo:false,src:`digraph UC { rankdir=LR;
  Customer [shape=box]; Bank [shape=box, label="Bank system"];
  subgraph cluster0 { label="ATM"; node [shape=ellipse];
    W [label="Withdraw cash"]; P [label="Verify PIN"]; }
  Customer -> W;
  W -> P [style=dashed, label="<<include>>"];
  W -> Bank; }`,note:NOTE},
  mistakes:[`Use case ko "function" ki list bana dena.`,`Requirements puche bina seedha classes banana.`],
  quiz:[{q:'include aur extend me fark?',a:'include hamesha chalta hai (Withdraw include Verify PIN); extend kabhi kabhi (optional).'},{q:'Functional aur non-functional requirement?',a:'Functional: kya kare. Non-functional: kaisa kare (speed, concurrency, security).'}],
  recap:`Actor, use case, include/extend. Requirements nikalne ke sawal; scope saaf.`,
  can:[`Use case diagram bana sakta/sakti hoon.`,`Requirement ke liye sawal puch sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

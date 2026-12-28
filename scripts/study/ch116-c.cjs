// Stage 8.1 · Chapter c8-1-1 OOP Pillars & Core Concepts · topics 12-17
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, javac/java/javap, g++ 13.3.0 x86-64; sab chhote programs mere likhe): Java init order (static block, field init, instance block, ctor, ctor chaining), default values, try-with-resources, C++ ctor/dtor order, this, virtual destructor, encapsulation (private compile error, invariant, reflection se tod), abstract class vs interface (compile errors, default method conflict), override/field hiding/static hiding/@Override, overload resolution + ambiguity, javap invoke instructions, C++ virtual/slicing/sizeof vptr, static/final/const, equals/hashCode/HashSet/record/Integer cache/String, composition vs inheritance (counter 6 vs 3, Bird vs Animal), immutability (defensive copy, List.of, unmodifiable view vs copyOf, record), exceptions (checked errors, finally, cause chain, suppressed), generics (bounded, wildcard, erasure, raw heap pollution, C++ template instantiation via nm), Library lab, composition refactor. Mere bug/mixed: Library_.java ki ek println kuch naapti hi nahi thi (length*0), uska koi claim nahi; Java 21 me nested class ke private method par bhi invokevirtual aaya (purani jankari galat); C++20 concept lagane par error 5 se 29 line ho gaya (mere ek chhote test me, aam niyam nahi); do new P(1) ka identity hash alag aaya (guarantee nahi); HashSet size 2 (equals bina hashCode) ek run ka hash-sanyog hai par rule hamesha; pehla Ov.java f(null) ambiguous nikla (ye khud ek natija); ek Z.java test file na milne se chala nahi (claim nahi). Nahi chalaya: finalize/Cleaner, multi-thread (static counter race, immutable thread-safety), equals ki symmetry/transitivity todne wale cases, mutable hash key ka khona, vtable ka andar ka layout, C++ abstract (pure virtual), C++ immutability, Kotlin delegation, Java modules se reflection rokna, return-type se overload ka error, AbstractList. Sizes (sizeof) aur counts ek machine/ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:12, icon:'target', title:'Practice: model a Library system (Book, Member, Loan) with encapsulation and inheritance',
  hook:`Practice page; asli judge nahi chalaya. **Maine ye khud Java 21 me chalaya: abstract Member (id, name, private loans list), Student (limit 2, 7 din) aur Faculty (limit 5, 30 din), Book (copies), Loan (due date), Library (lend, giveBack). Natija: student due 2026-12-08, faculty due 2026-12-31; teesri book par "Asha limit 2 reached"; stock khatam par "no copies of C++"; member.loans() read-only. Meri ek println galat thi (kuch naapti hi nahi).**`,
  points:[
    `**Goal:** Library ke Book, Member, Loan ko classes me badalna, encapsulation aur inheritance ke saath.`,
    `**Noun nikaalo:** Book, Member (Student, Faculty), Loan, Library. Verb: lend, giveBack.`,
    `**Member abstract:** id, name private; maxLoans() aur loanDays() abstract. Student: 2 aur 7; Faculty: 5 aur 30.`,
    `**Encapsulation:** Book.copies private; take() aur give() se hi badle; copies 0 par take() IllegalStateException ("no copies of C++" mere run me).`,
    `**Invariant:** Member ki id khaali nahi ho sakti (constructor me IllegalArgumentException). Book ke copies kabhi negative nahi.`,
    `**Loan:** book, member, due date; due = aaj + member.loanDays(). Mere run me 2026-12-01 + 7 = 2026-12-08, + 30 = 2026-12-31.`,
    `**Library.lend (asli):** book dhoondo, limit check (loans().size() >= maxLoans()), take(), Loan banao, member me jodo. Limit par "Asha limit 2 reached".`,
    `**Read-only view (asli):** loans() ne unmodifiableList diya; s.loans().add(null) par UnsupportedOperationException.`,
    `**Polymorphism:** Library ko Student/Faculty ka pata nahi, sirf Member; naya type (Alumni) jodne par Library nahi badli.`,
    `**Extend karo (khud):** fine calculate karo, reserve queue, Member ke liye interface Borrower, tests likho.`,
    `**Meri galti (asli):** ek println "after return, C++ copies=" asal me length()*0 chhapti thi, yani kuch nahi naapti; sahi tareeka book.copies() print karna tha. Us line ka koi claim nahi.`,
    `**Judge:** asli judge nahi chala; khud check karo ki limit, stock, due date aur read-only teeno kaam kar rahe hain.`
  ],
  code:{demo:false,src:`abstract class Member {
  private final String id, name; private final List<Loan> loans = new ArrayList<>();
  abstract int maxLoans(); abstract int loanDays();
  List<Loan> loans(){ return Collections.unmodifiableList(loans); }
}
class Student extends Member { int maxLoans(){ return 2; } int loanDays(){ return 7; } }
class Faculty extends Member { int maxLoans(){ return 5; } int loanDays(){ return 30; } }

Loan lend(Member m, String isbn){
  if (m.loans().size() >= m.maxLoans()) throw new IllegalStateException("limit");
  book.take();   // copies 0 to exception
  /* Loan banao, member me jodo */
}`,note:NOTE},
  mistakes:[`Library me if (student) ... else if (faculty) ... likhna.`,`loans ki andar ki list seedha return karna.`],
  quiz:[{q:'Naya member type jodne par Library kyun nahi badli?',a:'Library sirf Member ke maxLoans()/loanDays() poochti hai, type nahi.'},{q:'Book.copies private kyun?',a:'Taaki sirf take()/give() se badle aur negative na ho.'}],
  recap:`Noun se class, abstract Member, private state, invariant, polymorphic limit, read-only view.`,
  can:[`Library jaisa chhota system class me tod sakta/sakti hoon.`,`Encapsulation aur inheritance saath me laga sakta/sakti hoon.`] },
{ i:13, icon:'repeat', title:'Practice: refactor an inheritance-heavy design into composition',
  hook:`Practice page; asli judge nahi chalaya. **Maine ye khud Java 21 me chalaya: pehle Bird, FlyingBird, Penguin, RobotBird (4 classes, har naya combo nayi class), phir Animal(name, Mover, Voice) record se 5 combos bina nayi class ke, aur runtime par robot ko "walk / beep" me badla.**`,
  points:[
    `**Goal:** gehri/combination wali inheritance ko composition me badalna.`,
    `**Pehle (asli):** Bird(walk,tweet), FlyingBird(fly), Penguin(swim), RobotBird extends FlyingBird (beep): output Bird=walk/tweet, FlyingBird=fly/tweet, Penguin=swim/tweet, RobotBird=fly/beep.`,
    `**Samasya:** "swimming robot" ke liye nayi class (aur combos ke liye aur). Combinations ke saath classes badhti hain.`,
    `**Alag karo kya badalta hai:** move aur sound do alag behaviour: Mover aur Voice interface.`,
    `**Parts (asli):** lambdas: fly, swim, walk; tweet, beep.`,
    `**Animal record:** Animal(name, mover, voice) aur act() jo mover.move() aur voice.sound() bulaye.`,
    `**Natija (asli):** bird: walk / tweet; flying: fly / tweet; penguin: swim / tweet; robot: fly / beep; swimming robot: swim / beep. Naya combo = naya Animal object, nayi class nahi.`,
    `**Runtime badlav (asli):** Animal("robot (grounded)", walk, robot.voice()) -> "walk / beep".`,
    `**Class ginti (asli):** is file me 4 inheritance wali classes; composition me ek record aur do interface. Gintee chhoti file ki hai, bade project ka naap nahi.`,
    `**Kuch kharcha:** parts ko jodne ka boilerplate; naming ka dhyan.`,
    `**Khud karo:** Duck, RubberDuck (ud nahi sakta) ko isi design se banao; ek Mover jodo (run).`,
    `**Judge:** asli judge nahi chala; check karo ki naye combo me koi nayi class nahi likhni padi.`
  ],
  code:{demo:false,src:`// pehle
class Bird { String move(){ return "walk"; } }
class FlyingBird extends Bird { String move(){ return "fly"; } }
class RobotBird extends FlyingBird { String sound(){ return "beep"; } }
// baad me
interface Mover { String move(); }  interface Voice { String sound(); }
record Animal(String name, Mover mover, Voice voice){
  String act(){ return name + ": " + mover.move() + " / " + voice.sound(); }
}
Mover fly = () -> "fly";  Voice beep = () -> "beep";
new Animal("robot", fly, beep).act();`,note:NOTE},
  mistakes:[`Har combination ke liye nayi subclass banate jaana.`,`Parts ko itna tod dena ki padhna mushkil ho jaye.`],
  quiz:[{q:'Is refactor me kya alag kiya gaya?',a:'Jo badalta hai (move, sound) interface bane, Animal unhe jodta hai.'},{q:'Naya combo banane ke liye kya karna pada?',a:'Naya Animal object, nayi class nahi.'}],
  recap:`Jo badalta hai use interface bana kar part banao, record me jodo. Combo = naya object.`,
  can:[`Combination-wali inheritance ko composition me badal sakta/sakti hoon.`,`Runtime par behaviour badal sakta/sakti hoon.`] },
{ i:14, icon:'help', title:'Interview: Explain the four pillars of OOP with real examples',
  hook:`Seedha jawab: encapsulation, abstraction, inheritance, polymorphism, ek ek udaharan ke saath. **Mere udaharan, mere chalaye hue Java 21 programs se: Account (private paise, invariant), Shape (abstract area), B extends A (who() override), aur f(Object)/f(String) aur x.m() ke natije. Mera tareeka, naapi hui cheez nahi.**`,
  points:[
    `**Analogy:** car: andar engine band (encapsulation), steering/pedal ka simple interface (abstraction), model ek se doosre me kai cheezein viraasat (inheritance), "start" dabao to petrol/diesel/EV apne tareeke se (polymorphism).`,
    `**Encapsulation:** data private, kaam public, invariant bachao. Udaharan (asli): Account; ac.paise = -1 compile error; withdraw(900) "insufficient"; constructor negative reject.`,
    `**Abstraction:** kya batao, kaise chhupao. Udaharan: abstract Shape area(); Circle ne likha; Shape ko new nahi kar sakte (asli error).`,
    `**Inheritance:** is-a; code aur type viraasat. Udaharan: B extends A, @Override who() -> "B.who".`,
    `**Polymorphism:** ek naam, kai roop. Overloading compile-time (f(Object o="hi") -> Object), overriding runtime (A x = new B(); x.m() -> B.m).`,
    `**Ek real udaharan chunna:** Library: abstract Member; Student limit 2, Faculty limit 5; Library bas maxLoans() poochti hai. Isme chaaron.`,
    `**Chaaron ek saath:** encapsulation (loans private), abstraction (Member), inheritance (Student/Faculty extends Member), polymorphism (maxLoans() runtime).`,
    `**Tradeoff bhi bolo:** inheritance ka kharcha (fragile base: counter 6), isliye composition. Seniority dikhti hai.`,
    `**Galat jawab se bacho:** sirf definition rattna ya "car, animal" ka ghisa-pita udaharan. Apna chalaya hua code batao.`,
    `**Follow-up taiyaari:** abstract vs interface, overloading vs overriding, composition vs inheritance (agle pages).`,
    `**Java vs C++ farq:** C++ me virtual ke bina overriding nahi, multiple inheritance, destructor; Java me GC, single class inheritance.`,
    `**Interview line:** "Encapsulation: andar chhupao; abstraction: kya dikhao; inheritance: is-a se reuse; polymorphism: ek call, kai behaviour." Meri bhasha me.`
  ],
  code:{demo:false,src:`abstract class Member { abstract int maxLoans(); }   // abstraction
class Student extends Member { int maxLoans(){ return 2; } }   // inheritance
class Faculty extends Member { int maxLoans(){ return 5; } }
private final List<Loan> loans;                              // encapsulation
member.maxLoans();                                           // polymorphism`,note:NOTE},
  mistakes:[`Sirf definitions ratna aur koi apna udaharan na dena.`,`Chaaron stambh ek hi cheez ke naam se mila dena.`],
  quiz:[{q:'Chaar stambh kaun se?',a:'Encapsulation, abstraction, inheritance, polymorphism.'},{q:'Ek hi udaharan me chaaron kaise dikhayein?',a:'Library: private loans, abstract Member, Student/Faculty extends, maxLoans() runtime.'}],
  recap:`Chaar stambh apne chalaye hue udaharan se batao, tradeoff ke saath.`,
  can:[`Chaaron stambh udaharan ke saath bol sakta/sakti hoon.`,`Tradeoff jodna jaanta/jaanti hoon.`] },
{ i:15, icon:'help', title:'Interview: Abstract class vs interface — when do you use which?',
  hook:`Seedha jawab: abstract class jab common state/code chahiye, interface jab sirf agreement ya kai types jodne hon. **Mera tareeka, naapi hui cheez nahi, par maine asli compile errors dekhe: abstract ko new par error, interface method bina public par error, do default method ka conflict.**`,
  points:[
    `**Analogy:** abstract class = adhoori bani gaadi (chassis taiyaar, kuch fit karna baaki); interface = license ke niyam: jo bhi chalaye, ye kaam kar sake.`,
    `**State (asli):** abstract class me fields, constructor, protected; interface me instance state nahi, sirf public static final (I.X = 5).`,
    `**Inheritance:** ek class sirf ek abstract class extend kar sakti hai; kai interface implement.`,
    `**Default methods (asli):** interface me body wale default method. Do interface ke same default me conflict ("types W and S are incompatible"); override me Walker.super.move().`,
    `**Access (asli):** interface ke method public; implement me void f(){} likha to "cannot implement f() in I".`,
    `**Instantiate (asli):** dono ko seedha new nahi; abstract Shape par "Shape is abstract; cannot be instantiated".`,
    `**Kab abstract class:** closely related classes me common code/state (Shape me name aur describe()), template method jaisa dhancha.`,
    `**Kab interface:** alag-alag classes ko ek kaam ka common wada (Comparable, Runnable), mocking aasaan, kai interface ek class me.`,
    `**Mixed:** interface + abstract skeleton class (List aur AbstractList jaisa; maine AbstractList nahi chalaya: padha hua).`,
    `**C++ me:** interface alag keyword nahi; pure virtual functions wali abstract class (= 0). Maine alag C++ abstract demo nahi chalaya.`,
    `**Meri rai:** pehle interface sochta hoon (alag hone ki azaadi); common code bhaari ho tab abstract class.`,
    `**Interview line:** "State aur code share karna ho to abstract class, role/agreement ho to interface; Java me class single, interface multiple." Meri bhasha.`
  ],
  code:{demo:false,src:`abstract class Shape {              // state + code
  String name; Shape(String n){ name = n; }
  abstract double area();
  String describe(){ return name + " " + area(); }
}
interface Walker { default String move(){ return "walk"; } }   // role
class Duck implements Walker, Swimmer { /* conflict ho to khud override */ }`,note:NOTE},
  mistakes:[`Sirf code reuse ke liye interface ya abstract class me bhaari state bharna.`,`Interface method ko package-private implement karna.`],
  quiz:[{q:'Abstract class me interface se zyada kya hai?',a:'Instance fields, constructor, non-public members.'},{q:'Ek class kitni abstract class extend kar sakti hai?',a:'Ek (Java); interface kai.'}],
  recap:`State/code share: abstract class; agreement/role: interface. Dono mila bhi sakte hain.`,
  can:[`Dono me chunne ka karan de sakta/sakti hoon.`,`Default method conflict suljha sakta/sakti hoon.`] },
{ i:16, icon:'help', title:'Interview: Overloading vs overriding. How does the JVM/C++ pick the method at runtime?',
  hook:`Seedha jawab: overloading compile-time (static type, parameters), overriding run-time (object ka asli type). **Mere test: f(Object o = "hi") -> Object par f("hi") -> String; A x = new B(); x.m() -> B.m; javap me invokevirtual (instance), invokestatic (static), invokespecial (constructor); C++ me virtual ke bina p->f() A::f, virtual p->g() B::g, sizeof 4 se 16. Mera tareeka, naapi hui cheez nahi (vtable ki andar ki shakal maine khol kar nahi dekhi).**`,
  points:[
    `**Analogy:** overloading = ek hi naam ke kai darwaze, compiler ticket dekh kar darwaza tay karta hai; overriding = ek darwaza, par andar jo baitha hai wo tay karta hai kya jawab dena.`,
    `**Overloading:** same naam, alag parameter list; compile time par static type se (asli: f(o) -> Object, f("hi") -> String).`,
    `**Overriding:** child same signature me parent ka method badle; runtime par object ke type se (asli: x.m() -> B.m).`,
    `**JVM kaise chunta (asli, javap):** a.m() par invokevirtual (runtime class ki method table dekhta hai); A.s() par invokestatic; constructor par invokespecial.`,
    `**Mixed (asli):** nested class me private method par bhi invokevirtual dikha (Java 11+ nestmates): purani kitaabon ka "private = invokespecial" ab sach nahi.`,
    `**C++ me:** virtual function ho to object ke andar vptr (hidden pointer) vtable ki taraf; call vptr se. Virtual na ho to compile-time par pointer ke type ka function (asli: p->f() = A::f).`,
    `**vptr ka asar (asli):** sizeof N = 4, V = 16 (g++ 13.3, x86-64): vptr + padding. vtable ka andar maine khola nahi.`,
    `**Slicing (asli):** by-value copy me A::g; reference/pointer se B::g.`,
    `**Overload ambiguity (asli):** f(null) Java me, p(1u) C++ me "ambiguous". Compile error, runtime nahi.`,
    `**Rule of thumb:** overload chunav parameters ka static type; override chunav receiver ka runtime type.`,
    `**Return type se overload nahi:** (padha hua; maine compile nahi kiya: verify karo).`,
    `**Interview line:** "Overloading compile-time, static type; overriding run-time, dynamic dispatch (JVM invokevirtual, C++ vtable)." Meri bhasha, naapi hui nahi.`
  ],
  code:{demo:false,src:`static String f(Object o){ return "Object"; }
static String f(String s){ return "String"; }
Object o = "hi";  f(o);   // Object (compile-time)
A x = new B();    x.m();  // B.m   (run-time)

// javap -c  se:  invokevirtual  A.m   (runtime dispatch)
//                invokestatic   A.s
// C++: virtual void g();  A* p = &b;  p->g();  // vptr se B::g`,note:NOTE},
  mistakes:[`Overload ko runtime dispatch samajhna.`,`C++ me virtual lagana bhool kar override ki ummeed.`],
  quiz:[{q:'JVM instance method call ke liye kaun si instruction use karta hai?',a:'invokevirtual (runtime class ki method table se).'},{q:'C++ me runtime dispatch ke liye kya chahiye?',a:'virtual function aur pointer/reference (object me vptr).'}],
  recap:`Overload static type, override runtime type. JVM invokevirtual, C++ vptr/vtable.`,
  can:[`Overloading aur overriding ka fark bol sakta/sakti hoon.`,`JVM/C++ ke dispatch ka tareeka samjha sakta/sakti hoon.`] },
{ i:17, icon:'help', title:'Interview: Why is composition often preferred over inheritance?',
  hook:`Seedha jawab: composition dheela jodta hai, runtime par badal sakta hai, parent ke andar se nahi bandhta. **Mera tareeka, naapi hui cheez nahi, par maine chalaya: HashSet extend karke 3 items par counter 6 (composition se 3), aur 4 subclass wale Bird design ke badle Animal(name, mover, voice) se 5 combos bina nayi class ke.**`,
  points:[
    `**Analogy:** LEGO vs mitti ki moorti: LEGO me part badalo, moorti ka haath badalna ho to nayi banani.`,
    `**Fragile base class (asli):** CountingSet extends HashSet: addAll ne c.size() jode aur super.addAll ne har add() par fir jode: 3 items par counter 6. Composition (Set field) me 3.`,
    `**Class explosion (asli):** Bird, FlyingBird, Penguin, RobotBird; naya combo = nayi class. Composition me Animal(name, Mover, Voice) se 5 combos.`,
    `**Runtime badlav (asli):** grounded robot ek naya Animal object; inheritance me object ka type fix.`,
    `**Tight coupling:** child parent ke andar ke tareeke par nirbhar; parent badla to child toot sakta hai.`,
    `**Encapsulation:** child parent ka protected/internal dekh leta hai; composition me sirf public interface.`,
    `**Testing:** parts ko nakli (mock) se badalna aasaan (meri rai).`,
    `**Interface ki madad:** composition + interface = dependency badal sakte ho (aage DIP/Strategy).`,
    `**Phir bhi inheritance kab:** sachi is-a, parent extension ke liye design kiya ho, Liskov nibhe, framework ke abstract class.`,
    `**Kharcha:** forwarding boilerplate; kai chhote objects. Records/lambdas se kam.`,
    `**Galat jawab se bacho:** "inheritance bura hai" nahi; "default composition, zaroorat par inheritance".`,
    `**Interview line:** "Is-a sachi ho tabhi inherit; warna has-a: loose coupling, runtime flexibility, fragile base class se bachav." Meri bhasha.`
  ],
  code:{demo:false,src:`// inheritance: 3 items -> counter 6
class CountingSet<E> extends HashSet<E> { /* addAll + super.addAll double count */ }
// composition: counter 3
class CountingSet2<E> { final Set<E> inner = new HashSet<>(); int added;
  boolean addAll(Collection<? extends E> c){ added += c.size(); return inner.addAll(c); } }
record Animal(String name, Mover mover, Voice voice){}   // parts`,note:NOTE},
  mistakes:[`"Inheritance hamesha bura" jaisa absolute jawab.`,`Sirf reuse ke liye extends karna.`],
  quiz:[{q:'Fragile base class ka mera udaharan?',a:'HashSet extend karke addAll count karne par 3 items par counter 6.'},{q:'Composition ka ek fayda?',a:'Runtime par part badal sakte hain aur parent ke andar se coupling nahi.'}],
  recap:`Default composition, sachi is-a par inheritance. Fragile base, class explosion aur runtime flexibility mere udaharan.`,
  can:[`Composition ka karan udaharan ke saath de sakta/sakti hoon.`,`Inheritance kab theek, ye bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

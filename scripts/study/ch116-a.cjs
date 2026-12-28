// Stage 8.1 · Chapter c8-1-1 OOP Pillars & Core Concepts · topics 0-5
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, javac/java/javap, g++ 13.3.0 x86-64; sab chhote programs mere likhe): Java init order (static block, field init, instance block, ctor, ctor chaining), default values, try-with-resources, C++ ctor/dtor order, this, virtual destructor, encapsulation (private compile error, invariant, reflection se tod), abstract class vs interface (compile errors, default method conflict), override/field hiding/static hiding/@Override, overload resolution + ambiguity, javap invoke instructions, C++ virtual/slicing/sizeof vptr, static/final/const, equals/hashCode/HashSet/record/Integer cache/String, composition vs inheritance (counter 6 vs 3, Bird vs Animal), immutability (defensive copy, List.of, unmodifiable view vs copyOf, record), exceptions (checked errors, finally, cause chain, suppressed), generics (bounded, wildcard, erasure, raw heap pollution, C++ template instantiation via nm), Library lab, composition refactor. Mere bug/mixed: Library_.java ki ek println kuch naapti hi nahi thi (length*0), uska koi claim nahi; Java 21 me nested class ke private method par bhi invokevirtual aaya (purani jankari galat); C++20 concept lagane par error 5 se 29 line ho gaya (mere ek chhote test me, aam niyam nahi); do new P(1) ka identity hash alag aaya (guarantee nahi); HashSet size 2 (equals bina hashCode) ek run ka hash-sanyog hai par rule hamesha; pehla Ov.java f(null) ambiguous nikla (ye khud ek natija); ek Z.java test file na milne se chala nahi (claim nahi). Nahi chalaya: finalize/Cleaner, multi-thread (static counter race, immutable thread-safety), equals ki symmetry/transitivity todne wale cases, mutable hash key ka khona, vtable ka andar ka layout, C++ abstract (pure virtual), C++ immutability, Kotlin delegation, Java modules se reflection rokna, return-type se overload ka error, AbstractList. Sizes (sizeof) aur counts ek machine/ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'cube', title:'Why OOP — modelling real-world entities as objects with state and behaviour',
  hook:`OOP me program ko "cheezon" ke roop me sochte hain: har cheez ke paas apna data (state) aur apne kaam (behaviour). **Mere test (Java 21, g++ 13.3): ek Library program me Book, Member, Loan, Library alag objects bane; Student ki limit 2 aur Faculty ki 5, jo har object ke andar rahi aur Library ne bas member.maxLoans() poocha; 3rd book par "limit 2 reached" aur stock khatam par "no copies of C++" ka exception.**`,
  points:[
    `**Analogy:** school ka register: har bachche (object) ka apna naam, roll, marks (state) aur wo kaam jo wo kar sakta hai (behaviour). Sab ka data ek bade register me bikhra hota to sambhalna mushkil.`,
    `**Object = state + behaviour:** Book ke paas isbn, title, copies (state) aur take(), give() (behaviour). Data aur uspar chalne wale kaam ek saath.`,
    `**Class = naksha:** class ek template hai, object uska ek asli roop. Ek class Book se hazaar Book objects.`,
    `**Real-world mapping (asli):** mere Library lab me Book, Member (abstract), Student, Faculty, Loan, Library ye saare noun class bane; lend, giveBack verb method bane. Pehle noun dhoondhna, phir verb: ek soch ka tareeka, niyam nahi.`,
    `**Behaviour data ke paas:** Student.maxLoans() = 2, Faculty.maxLoans() = 5. Library ko if-else nahi likhna pada ki "student ho to 2"; wo bas member.maxLoans() puchta hai. Naya type aaya to Library nahi badli.`,
    `**Kya OOP ka fayda:** badlav ek jagah, naye type jodna aasaan, pehchaan saaf (code duniya jaisa dikhta hai). Ye mera anubhav hai, koi naapa hua percent nahi.`,
    `**Kya OOP ka kharcha:** zyada classes, zyada files, galat design (bahut gehri inheritance) se ulta ulajhan. Composition page me asli udaharan (8 classes se kam).`,
    `**OOP hi ek raasta nahi:** procedural (functions + data alag), functional (immutable data + functions). Kai languages teeno milati hain. Is chapter me Java aur C++ ke udaharan.`,
    `**Chaar stambh:** encapsulation, abstraction, inheritance, polymorphism. Aage ke pages me har ek ko chalakar dekha.`,
    `**Design sawal (LLD) ke liye:** interview me "kaun si classes, kiski zimmedari" yahi OOP soch hai. Aage ke chapters (SOLID, patterns, LLD problems) isi par bane hain.`,
    `**Galat soch:** har cheez ko class bana dena. Chhote script ke liye ek function kaafi (meri rai).`,
    `**Mera lab (asli, mixed):** Library_.java me ek println galat tha ("after return, C++ copies=0") jo asal me kuch naapta hi nahi tha (0 se guna); wo meri galti hai, us line ka koi claim nahi.`
  ],
  code:{demo:false,src:`abstract class Member {
  abstract int maxLoans();           // behaviour har type ka apna
}
class Student extends Member { int maxLoans(){ return 2; } }
class Faculty extends Member { int maxLoans(){ return 5; } }

// Library ko type ka pata nahi chahiye
if (member.loans().size() >= member.maxLoans())
  throw new IllegalStateException("limit reached");`,note:NOTE},
  mistakes:[`Har chhoti cheez ke liye class bana dena (over-engineering).`,`Data alag aur uspar kaam alag jagah rakhna, phir sab jagah type check (if-else) karna.`],
  quiz:[{q:'Object kya hota hai?',a:'State (data) aur behaviour (methods) ka ek saath bandha hua roop, class ka ek asli instance.'},{q:'OOP me naya type jodna aasaan kyun hota hai?',a:'Behaviour type ke andar hota hai, to baaki code ko type nahi pata hona chahiye (jaise Library ne sirf maxLoans() poocha).'}],
  recap:`OOP = state + behaviour ek jagah, class naksha, object asli cheez. Fayda: badlav aasaan; kharcha: zyada classes.`,
  can:[`Real cheez ko classes me tod sakta/sakti hoon.`,`OOP ka fayda aur kharcha dono bol sakta/sakti hoon.`] },
{ i:1, icon:'box', title:'Classes, objects, constructors, destructors, this pointer',
  hook:`Object kaise bante hain aur kaise khatam hote hain. **Mere test (Java 21): new Child() par order tha: Base static block, Child static block (sirf pehli baar), phir Base field init, Base instance block, Base ctor (jisme virtual show() ne Child ka name=null dikhaya), Child instance block, Child ctor; ctor chaining P() se P(int) se P(int,String); try-with-resources me "close b" phir "close a". C++ (g++ 13.3): B b ke baad ~B phir ~A, aur non-virtual destructor se delete par ~Y chala hi nahi.**`,
  points:[
    `**Analogy:** ghar banana: pehle naksha (class), phir ek ghar (new), phir ghar me saaman rakhna (constructor), aur ghar tod'na (destructor/cleanup).`,
    `**Class vs object:** class = naksha, object = asli ghar. new se object banta hai (Java), ya stack par seedha (C++: B b;).`,
    `**Constructor ka kaam:** object ko "sahi haalat" me lana: field set karna, invariant check karna (mera Account(-5) "negative" par IllegalArgumentException deta hai).`,
    `**Default values (asli):** Java me field ko kuch na do to int 0, boolean false, String null, double 0.0 (mere D class ka output). Local variable ko default nahi milta.`,
    `**Order of initialization (asli, Java):** static block (class load par ek baar) 1 Base, 2 Child; phir har new par: Base field init, Base instance block, Base ctor, Child field init + instance block, Child ctor. Dusre new par static block dobara nahi chala.`,
    `**Ctor me virtual call ka jaal (asli):** Base ctor ne show() bulaya to Child.show() chala aur name=null dikha, kyunki Child ka field abhi set hi nahi hua tha. Ctor me overridable method mat bulao.`,
    `**Constructor chaining (asli):** this(...) se dusre constructor ko bulao: P() ne P(7), usne P(7,"none") bulaya; print order P(int,String), P(int), P() done. Duplicate code kam.`,
    `**this kya hai:** current object ka reference (Java) / pointer (C++). Mere C++ test me b.self() ne *this lautaya aur &b.self()==&b sach tha. Java me this.id = id naam takraav se bachata hai.`,
    `**Java me destructor nahi:** garbage collector memory khud chhodta hai. Files/sockets ke liye AutoCloseable + try-with-resources (asli: open a, open b, body, close b, close a; ulti tarteeb), finalize purana aur bharose ka nahi (maine finalize chalaya nahi: verify karo).`,
    `**C++ destructor (asli):** scope khatam par apne aap, ulta order: C ke liye ~C, phir members ~M ~M, phir ~A. Ye RAII ka aadhar hai (resource ko object me band karo).`,
    `**Virtual destructor zaroori (asli):** base pointer se delete par non-virtual ~X ke case me sirf ~X chala, ~Y chala hi nahi (undefined behaviour). Base me virtual ~A() likho.`,
    `**Identity (asli):** do new P(1) alag object: p1==p2 false aur is run me hash bhi alag (identity hash ki guarantee nahi, sirf mera output).`
  ],
  code:{demo:false,src:`class P {
  int id; String tag;
  P()            { this(7); }
  P(int id)      { this(id, "none"); }
  P(int id, String t) { this.id = id; this.tag = t; }
}
try (Res r = new Res()) { /* ... */ }   // close() apne aap

// C++
struct A { A(){} virtual ~A(){} };      // base me virtual destructor`,note:NOTE},
  mistakes:[`Constructor me overridable method bulana (child ke field abhi tayyar nahi).`,`C++ me base ka destructor virtual na rakhna aur base pointer se delete karna.`],
  quiz:[{q:'Java me resource (file) ko kaise saaf karein jab destructor nahi hai?',a:'AutoCloseable + try-with-resources: close() apne aap, ulti tarteeb me.'},{q:'this(...) ka kya kaam?',a:'Ek constructor se doosre constructor ko bulana (chaining), duplicate setup bachata hai.'}],
  recap:`Class naksha, object asli. Static pehle, phir base, phir child ka init. Java me GC + try-with-resources, C++ me destructor + virtual.`,
  can:[`Java me init order bata sakta/sakti hoon.`,`C++ me virtual destructor kyun, samjha sakta/sakti hoon.`] },
{ i:2, icon:'shield', title:'Encapsulation — access modifiers, getters/setters, invariants',
  hook:`Data ko andar band karo, bahar se sirf wo kaam do jo niyam todte nahi. **Mere test: Account.paise private tha to ac.paise = -1 par javac "paise has private access in Account"; constructor ne negative par "negative" phenka, withdraw ne "insufficient: 500 < 900"; par reflection (setAccessible) se maine private field -999 kar diya, yaani private suraksha-guard nahi, sirf design ka niyam hai.**`,
  points:[
    `**Analogy:** ATM: aap seedha locker me haath nahi daalte; sirf withdraw dabate ho, ATM balance check karke deta hai.`,
    `**Encapsulation:** data private, kaam (methods) public. Bahar wale sirf permitted raste se badal sakte hain.`,
    `**Access modifiers (Java):** private (sirf class), default/package, protected (package + subclass), public. C++: private, protected, public (class me default private, struct me public).`,
    `**Compile check (asli):** mere Enc.java me ac.paise = -1 par error: "paise has private access in Account".`,
    `**Invariant:** wo shart jo hamesha sach rehni chahiye (balance >= 0). Constructor aur har badalne wala method use bachaye. Mera Account(-5) "negative" par IllegalArgumentException aur withdraw(900) "insufficient" par IllegalStateException.`,
    `**Getter/setter ka sach:** sirf getX/setX likh dena encapsulation nahi; setter agar bina jaanch ke value daal de to field public jaisa hi. Setter me jaanch ya "withdraw" jaisa kaam ka naam rakho.`,
    `**Tell, don't ask:** bahar se balance nikal kar if lagane ki jagah object se kaam karne ko kaho (withdraw).`,
    `**Reflection se todna (asli, mixed):** Field.setAccessible(true) se maine private paise = -999 kar diya aur balance -999 aaya. Yaani private "suraksha" nahi, sirf compile-time niyam. Java 9+ modules aur security manager se rok sakte hain (maine nahi chalaya: verify karo).`,
    `**Return me andar ki list mat do:** mere Member.loans() ne Collections.unmodifiableList lautai; s.loans().add(null) par UnsupportedOperationException. Seedha ArrayList doge to bahar wala andar ka data bigaad dega.`,
    `**Minimal public surface:** jitna kam public, utna badalna aasaan. Pehle sab private, zaroorat par kholo.`,
    `**C++ me friend/const:** const getter (int get() const) objects ko const rakhne deta hai; friend niyam todta hai, sambhal ke.`,
    `**Jaanch ek jagah:** invariant ki jaanch constructor me, taaki galat object ban hi na sake.`
  ],
  code:{demo:false,src:`class Account {
  private long paise;
  Account(long p){ if (p < 0) throw new IllegalArgumentException("negative"); paise = p; }
  void withdraw(long x){
    if (x > paise) throw new IllegalStateException("insufficient");
    paise -= x;
  }
  long balance(){ return paise; }
}
// ac.paise = -1;   -> compile error: private access`,note:NOTE},
  mistakes:[`Har field ka getter+setter bana kar encapsulation maan lena.`,`Andar ki mutable list seedha return kar dena.`],
  quiz:[{q:'Invariant kya hai?',a:'Wo shart jo object ke poore jeevan me sach rehni chahiye, jaise balance >= 0.'},{q:'private field ko koi tod sakta hai?',a:'Reflection se Java me tod sakte hain (mera test); private sirf compile-time niyam hai.'}],
  recap:`Data private, kaam public, invariant constructor aur methods se bachao. Andar ki list mat do.`,
  can:[`Invariant wala class likh sakta/sakti hoon.`,`Getter/setter ki galat aadat bata sakta/sakti hoon.`] },
{ i:3, icon:'layers', title:'Abstraction — abstract classes vs interfaces',
  hook:`Abstraction = "kya karna hai" batao, "kaise" chhupao. **Mere test (Java 21): abstract Shape ko new karne par "Shape is abstract; cannot be instantiated"; class Duck implements Walker, Swimmer (dono me default move()) ko bina override ke compile par "types W and S are incompatible", override me Walker.super.move() se "walk+swim"; interface ka method bina public likhe implement karne par error ("cannot implement f() in I").**`,
  points:[
    `**Analogy:** car chalana: steering, accelerator interface hai; engine andar kaise chalta hai chhupa hua.`,
    `**Abstract class:** kuch kaam poore, kuch adhoore (abstract). Mera Shape me describe() poora aur area() abstract; Circle ne area() likha.`,
    `**Abstract ko new nahi (asli):** "Shape is abstract; cannot be instantiated".`,
    `**Interface:** sirf "kya" ka agreement (method signatures). Class kai interface implement kar sakti hai.`,
    `**Interface me method public (asli):** interface ke method by default public; implement karte waqt void f(){} likha to javac "cannot implement f() in I" (weaker access) dikhata hai.`,
    `**Default methods:** Java 8+ interface me body wale default method. Do interface me same default ho to class ko khud override karna padta hai (asli: bina override "types W and S are incompatible"; Walker.super.move() se dono bulaye: "walk+swim").`,
    `**Interface me field:** sirf public static final constants (I.X = 5), state nahi.`,
    `**Abstract class me state aur ctor:** field, constructor (Shape(String n)), protected members rakh sakti hai; interface me instance state nahi.`,
    `**Ek hi class extend, kai interface:** Java me single inheritance of class, multiple of interfaces. C++ me multiple inheritance chalta hai (abstract class = pure virtual function wali class).`,
    `**C++ me:** virtual void f() = 0; ya pure virtual. Mere C++ test me abstract ka koi alag demo nahi chalaya: verify karo.`,
    `**Kab kaunsa (meri rai):** common state/code chahiye to abstract class; sirf kaam ka agreement ya kai type ko jodna ho to interface. Interview page me alag.`,
    `**Abstraction ka maksad:** user ko complexity na dikhe; implementation badal sakte ho bina user ko chhede.`
  ],
  code:{demo:false,src:`abstract class Shape {
  String name; Shape(String n){ name = n; }
  abstract double area();                     // adhoora
  String describe(){ return name + " " + area(); }  // poora
}
interface Walker { default String move(){ return "walk"; } }
interface Swimmer { default String move(){ return "swim"; } }
class Duck implements Walker, Swimmer {
  public String move(){ return Walker.super.move() + "+" + Swimmer.super.move(); }
}`,note:NOTE},
  mistakes:[`Interface method ko bina public likhe implement karna.`,`Do interface ke same default method ko bina override chhod dena.`],
  quiz:[{q:'Abstract class ko new kar sakte hain?',a:'Nahi; compile error "is abstract; cannot be instantiated".'},{q:'Abstract class me interface se kya zyada ho sakta hai?',a:'Instance state (fields), constructor aur protected/non-public members.'}],
  recap:`Abstraction "kya" dikhata hai, "kaise" chhupata hai. Abstract class state ke saath, interface agreement.`,
  can:[`Abstract class aur interface likh sakta/sakti hoon.`,`Default method ka diamond conflict suljha sakta/sakti hoon.`] },
{ i:4, icon:'branch', title:'Inheritance — types, super, method overriding, constructor chaining',
  hook:`Inheritance = "is-a": child parent ki cheezein paata hai. **Mere test (Java 21): A a = new B() par a.who() ne B.who (override runtime par), par a.f ne A.f (field override nahi hota, static type se), a.st() ne A.st (static bhi static type se); @Override ke bina typo whoo() chupchap naya method bana, aur @Override laga to "method does not override or implement a method from a supertype".**`,
  points:[
    `**Analogy:** beta baap ki gaadi ke saath saath apni nayi cheezein bhi rakhta hai; kuch cheezein (jaise horn) badal bhi leta hai.`,
    `**Types:** single (ek parent), multilevel (A se B se C), hierarchical (ek parent kai child). Multiple (do parent): C++ me chalta; Java me class ke liye nahi, interface ke liye haan.`,
    `**extends aur super:** class B extends A; super.method() parent ka version; super(args) parent ka constructor.`,
    `**Overriding (asli):** A a = new B(); a.who() -> "B.who". Kaun sa method chalega runtime par object ka asli type tay karta hai.`,
    `**Field hiding (asli):** wahi a.f -> "A.f" jabki object B hai. Fields override nahi hote, chhupte hain; static type decide karta hai. Isliye fields private rakho.`,
    `**Static method hiding (asli):** a.st() -> "A.st". Static method override nahi, hide hote hain.`,
    `**@Override zaroor (asli):** bina @Override typo whoo() naya method bana aur t.who() ne "A.who" diya (chupchap galat); @Override ke saath javac ne "method does not override or implement a method from a supertype" bola.`,
    `**Constructor chaining (asli):** child ctor ke pehle parent ctor chalta hai (super() implicit). Mere init-order test me: Base ctor, phir Child ctor; ctor ke andar overridable call ka khatra pichhle page me.`,
    `**final:** final class extend nahi ho sakti, final method override nahi. Jab design inheritance ke liye na bana ho to final rakho (meri rai).`,
    `**Liskov (aage SOLID me):** child ko parent ki jagah chalna chahiye; "Penguin is-a Bird jo ud sakta hai" jaisa galat is-a toot'ta hai.`,
    `**Fragile base class (asli, composition page me):** HashSet extend karke addAll count karne wale class me 3 items par counter 6 aaya.`,
    `**C++ me override:** virtual + override keyword (mere poly.cpp me B::g() override ne compile-time check diya).`
  ],
  code:{demo:false,src:`class A { String f="A.f"; String who(){ return "A.who"; } static String st(){ return "A.st"; } }
class B extends A { String f="B.f"; @Override String who(){ return "B.who"; } static String st(){ return "B.st"; } }

A a = new B();
a.who();   // B.who  (runtime type)
a.f;       // A.f    (static type)
a.st();    // A.st   (static type)`,note:NOTE},
  mistakes:[`@Override na lagana aur typo se naya method bana dena.`,`Fields ko public rakh kar child se "override" ki ummeed.`],
  quiz:[{q:'a.who() kaun sa version chalata hai jab A a = new B()?',a:'B ka (runtime type se, overriding).'},{q:'Fields override hote hain?',a:'Nahi, hide hote hain; static type se chalte hain.'}],
  recap:`extends se is-a, method runtime type se override, field aur static static type se. @Override hamesha.`,
  can:[`Override aur hiding ka fark dikha sakta/sakti hoon.`,`Constructor chaining ka order bata sakta/sakti hoon.`] },
{ i:5, icon:'repeat', title:'Polymorphism — compile-time (overloading) vs runtime (overriding)',
  hook:`Ek naam, kai roop. **Mere test (Java 21): f(Object o = "hi") ne "Object" diya jabki f("hi") ne "String" (overloading compile-time ke static type se); g(5) ne g(long) chuna (int pehle widen, boxing baad me); A x = new B(); x.m() ne B.m (runtime). javap: instance call invokevirtual, static call invokestatic. C++: p->f() A::f (non-virtual), p->g() B::g (virtual), by-value copy me A::g (slicing).**`,
  points:[
    `**Analogy:** "kholo" ek hi shabd: darwaza kholo, khata kholo, dukaan kholo; sandarbh se matlab.`,
    `**Compile-time (overloading):** same naam, alag parameters; compiler argument ke declared (static) type dekh kar tay karta hai.`,
    `**Static type ka asar (asli):** Object o = "hi"; f(o) -> "Object" (runtime String hai par compiler ne Object dekha); f("hi") -> "String".`,
    `**Primitive conversion (asli):** g(long), g(Integer), g(Object) hone par g(5) -> "long": widening boxing se pehle. Overload rules ratne ki cheez nahi; compiler par chhod ke test likho.`,
    `**Ambiguity (asli):** f(String), f(Integer), f(Object) ke saath f(null) par javac "reference to f is ambiguous"; C++ me p(int), p(double), p(long) ke saath p(1u) par "call of overloaded p(unsigned int) is ambiguous".`,
    `**Runtime (overriding):** A x = new B(); x.m() -> "B.m": asli object ka method (dynamic dispatch). Overload B.m(int) alag cheez hai, x.m(1) A ke type par chalega hi nahi (nahi chalaya).`,
    `**JVM dispatch (asli, javap):** a.m() ke liye invokevirtual, A.s() ke liye invokestatic, constructor ke liye invokespecial. invokevirtual runtime class ki method table se dhoondhta hai.`,
    `**Private method (asli, mixed):** Java 21 me nested class ke andar private method p() par bhi javap ne invokevirtual dikhaya (Java 11 ke baad nestmates); purani jankari "private = invokespecial" ab sach nahi.`,
    `**C++ virtual (asli):** non-virtual f par base pointer se A::f; virtual g par B::g. Virtual na ho to override nahi, sirf hide.`,
    `**Slicing (asli):** byval(A a) me B object copy hua to A::g chala (B ka hissa kat gaya). Polymorphism ke liye pointer ya reference lo.`,
    `**vptr ka kharcha (asli):** sizeof N (sirf int) = 4, virtual wale V = 16 (vptr + padding), mere g++ 13.3 par x86-64.`,
    `**Interview line:** overloading = compile time, static type; overriding = run time, object ka type. Alag page me.`
  ],
  code:{demo:false,src:`static String f(Object o){ return "Object"; }
static String f(String s){ return "String"; }
Object o = "hi";
f(o);     // Object  (compile-time)
f("hi");  // String

A x = new B();
x.m();    // B.m     (run-time)

// C++: virtual chahiye, aur pointer/reference
A* p = &b;  p->g();   // B::g agar virtual`,note:NOTE},
  mistakes:[`Overloading ko runtime polymorphism samajhna.`,`C++ me virtual bhoole bina "override" ki ummeed, ya by-value pass karke slicing.`],
  quiz:[{q:'Overloading kab tay hota hai?',a:'Compile time par, arguments ke static type se.'},{q:'C++ me slicing kya hai?',a:'Derived object ko base by value copy karne par derived ka hissa kat jana; base ke method chalte hain.'}],
  recap:`Overloading compile time (static type), overriding run time (object type). C++ me virtual aur pointer/reference chahiye.`,
  can:[`Overload aur override ka natija predict kar sakta/sakti hoon.`,`javap se invoke instruction pehchan sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

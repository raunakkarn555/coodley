// Stage 8.1 · Chapter c8-1-1 OOP Pillars & Core Concepts · topics 6-11
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, javac/java/javap, g++ 13.3.0 x86-64; sab chhote programs mere likhe): Java init order (static block, field init, instance block, ctor, ctor chaining), default values, try-with-resources, C++ ctor/dtor order, this, virtual destructor, encapsulation (private compile error, invariant, reflection se tod), abstract class vs interface (compile errors, default method conflict), override/field hiding/static hiding/@Override, overload resolution + ambiguity, javap invoke instructions, C++ virtual/slicing/sizeof vptr, static/final/const, equals/hashCode/HashSet/record/Integer cache/String, composition vs inheritance (counter 6 vs 3, Bird vs Animal), immutability (defensive copy, List.of, unmodifiable view vs copyOf, record), exceptions (checked errors, finally, cause chain, suppressed), generics (bounded, wildcard, erasure, raw heap pollution, C++ template instantiation via nm), Library lab, composition refactor. Mere bug/mixed: Library_.java ki ek println kuch naapti hi nahi thi (length*0), uska koi claim nahi; Java 21 me nested class ke private method par bhi invokevirtual aaya (purani jankari galat); C++20 concept lagane par error 5 se 29 line ho gaya (mere ek chhote test me, aam niyam nahi); do new P(1) ka identity hash alag aaya (guarantee nahi); HashSet size 2 (equals bina hashCode) ek run ka hash-sanyog hai par rule hamesha; pehla Ov.java f(null) ambiguous nikla (ye khud ek natija); ek Z.java test file na milne se chala nahi (claim nahi). Nahi chalaya: finalize/Cleaner, multi-thread (static counter race, immutable thread-safety), equals ki symmetry/transitivity todne wale cases, mutable hash key ka khona, vtable ka andar ka layout, C++ abstract (pure virtual), C++ immutability, Kotlin delegation, Java modules se reflection rokna, return-type se overload ka error, AbstractList. Sizes (sizeof) aur counts ek machine/ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:6, icon:'variable', title:'Static vs instance members, static blocks, final/const',
  hook:`Instance cheez har object ki apni, static poori class ki ek. **Mere test (Java 21): constructor me static count++ se 3 objects ke baad count=3 aur s.count (instance se) bhi 3; static final List me add chala (final reference badalne se rokta hai, content se nahi), final int[] ka element 9 ho gaya; ((St) null).hello() NullPointerException ke bina chala; static me instance variable par "non-static variable inst cannot be referenced from a static context"; C++ const object par non-const method par error.**`,
  points:[
    `**Analogy:** school ka naam (static, sab bachchon ke liye ek) vs har bachche ka roll number (instance).`,
    `**Instance member:** har object ka alag; this ke through. **Static member:** class ka, ek hi copy, ClassName.member.`,
    `**Counter (asli):** static int count; constructor me id = ++count. 3 objects ke baad count=3, last id=3; instance reference se s.count bhi 3 (par saaf code ke liye St.count likho).`,
    `**Static se instance nahi (asli):** static main me inst chhuaa to "non-static variable inst cannot be referenced from a static context" (static ke paas this nahi).`,
    `**Static method aur null (asli):** ((St) null).hello() chal gaya "static no this": static method object par nahi, type par resolve hota hai. Bhram paida karta hai, aise mat likho.`,
    `**static block:** class load par ek baar chalta hai (mera init-order test: sirf pehle new par). Config/lookup table banane ke kaam ka.`,
    `**final variable:** ek baar assign. static final X = 1 ko X = 2 karne par "cannot assign a value to static final variable X" (asli).`,
    `**final aur mutable (asli):** final List me add chala, final int[] ka arr[0] = 9 chala: final reference ko ruka hai, andar ke data ko nahi. Sach me na badalne wala banana ho to immutable type (agle pages).`,
    `**final method/class:** override/extend roke. Constant ke liye static final naming UPPER_CASE.`,
    `**C++ const (asli):** const P p; p.set(2) par "passing const P as this argument discards qualifiers". const method (int get() const) const object par chal sakta hai. constexpr compile-time constant.`,
    `**Static ka khatra:** global state jaisa; test aur thread-safety mushkil. Counter jaisi chhoti cheez theek, bada shared state design bigaadta hai (meri rai).`,
    `**Thread-safety:** static int count++ multi-thread me race ho sakta hai; maine thread test nahi chalaya: verify karo (AtomicInteger).`
  ],
  code:{demo:false,src:`class St {
  static int count;           // class ka, ek
  int id;                     // object ka
  static final int MAX = 10;  // constant
  St(){ id = ++count; }
  static String hello(){ return "no this here"; }
}
final List<String> L = new ArrayList<>();
L.add("x");     // chalega: reference final hai, content nahi

// C++
const P p; p.get();   // get() const ho to theek`,note:NOTE},
  mistakes:[`final ko "badal nahi sakta" samajh kar mutable list ko surakshit maan lena.`,`Static me bada shared state rakhna.`],
  quiz:[{q:'static member kiska hota hai?',a:'Class ka (ek hi copy), object ka nahi.'},{q:'final List me add() ho sakta hai?',a:'Haan; final sirf reference ko dobara assign hone se rokta hai.'}],
  recap:`Static class ka, instance object ka. final reference lock karta hai, content nahi. C++ const alag hai.`,
  can:[`Static aur instance ka fark bata sakta/sakti hoon.`,`final aur const ka sahi arth jaanta/jaanti hoon.`] },
{ i:7, icon:'copy', title:'Object equality — equals/hashCode (Java), operator== (C++), identity vs equality',
  hook:`Do object "barabar" kab? **Mere test (Java 21): bina equals wali P1 me == aur equals dono false; equals likha par hashCode nahi to HashSet me size 2 (aur contains(new P2(1)) false); equals + hashCode dono se size 1; record me dono apne aap (size 1); Integer 127 == true par 128 == false; "hi" == new String("hi") false par equals true. C++: a == b par struct me operator== na ho to "no match for operator==".**`,
  points:[
    `**Analogy:** do bachchon ki ek jaisi copy: ek jaisi likhi (equality) par alag kitabein (identity).`,
    `**Identity vs equality:** == (Java references) = wahi object? equals() = ek jaisa maan? Mera P1: new P1(1) == new P1(1) false, aur equals bhi false (default equals identity hi hai).`,
    `**equals override (asli):** P2 me equals(Object) likha: P2(1).equals(P2(1)) true.`,
    `**hashCode bhi zaroori (asli):** sirf equals wale P2 ko HashSet me do baar jodne par size 2, aur contains(new P2(1)) false. equals + hashCode wale P3 me size 1. Contract: equal objects ka hash equal.`,
    `**Hash collection ka kaam:** pehle hash se bucket, phir equals. Hash alag to equals tak pahunchta hi nahi. Mera "2" ek run ka natija hai (hash ka sanyog), par rule hamesha.`,
    `**record (asli):** record R(int x){} me equals/hashCode/toString apne aap: HashSet size 1, print R[x=1].`,
    `**Integer cache (asli):** Integer 127 == 127 true, 128 == 128 false, equals true. Boxed values ko == se mat tolo.`,
    `**String (asli):** "hi" == new String("hi") false, equals true, intern() se == true. Strings ko hamesha equals se.`,
    `**Symmetry (asli):** mere P2(3).equals(P3(3)) true aur P3(3).equals(P2(3)) true: yahan theek, par instanceof wale equals aur subclass me kabhi symmetry toot sakti hai (padha hua, maine tootne wala case nahi chalaya: verify karo).`,
    `**equals ke niyam:** reflexive, symmetric, transitive, consistent, x.equals(null) false. Padha hua (Effective Java), maine saare nahi parkhe.`,
    `**C++ (asli):** struct P ke liye a == b par bina operator== error "no match for operator=="; operator== likhne par a==b 1 aur &a==&b 0 (identity address se). std::set ko operator< chahiye: mera set<Q> me do equal-seeming 1 hi bacha.`,
    `**Mutable key ka khatra:** hash me jo field laga, use badal diya to object set me kho jaata hai (maine chalaya nahi: verify karo). Isliye key immutable rakho.`
  ],
  code:{demo:false,src:`class P2 {
  int x;
  @Override public boolean equals(Object o){ return o instanceof P2 p && p.x == x; }
  @Override public int hashCode(){ return Integer.hashCode(x); }   // dono saath
}
record R(int x) {}                 // dono apne aap
"hi".equals(new String("hi"));     // true
// C++
bool operator==(const P& o) const { return x == o.x; }`,note:NOTE},
  mistakes:[`equals likh kar hashCode bhool jana (HashSet/HashMap toot'ta hai).`,`String ya Integer ko == se tolna.`],
  quiz:[{q:'equals override karne par hashCode kyun?',a:'Hash collection pehle hash se bucket dhoondhta hai; equal objects ka hash bhi equal hona chahiye.'},{q:'Integer 128 == 128 false kyun?',a:'Cache sirf kuch chhote values (-128..127) ka hai; 128 naye objects hain (mera test).'}],
  recap:`== identity, equals equality. equals ke saath hashCode, record ye apne aap deta hai. C++ me operator==.`,
  can:[`equals/hashCode sahi likh sakta/sakti hoon.`,`Identity aur equality ka fark bata sakta/sakti hoon.`] },
{ i:8, icon:'swap', title:'Composition vs inheritance — has-a vs is-a',
  hook:`"Car has-a Engine" (composition) vs "Dog is-a Animal" (inheritance). **Mere test (Java 21): HashSet extend karke addAll count karne wale class me 3 items jode, counter 6 aaya (kyunki HashSet.addAll andar se add bulata hai); same kaam composition se karne par counter 3 aur size 3. Aur Bird hierarchy me 4 subclasses vs Animal(name, mover, voice) record me 5 combos bina nayi class ke.**`,
  points:[
    `**Analogy:** inheritance = beta ki shakal baap par gayi (badal nahi sakte); composition = LEGO: parts lagao, nikalo, badlo.`,
    `**is-a vs has-a:** Dog is-a Animal (inheritance); Car has-a Engine (composition). Sirf code reuse ke liye inherit mat karo.`,
    `**Fragile base class (asli):** CountingSet extends HashSet; addAll ne added += c.size() kiya aur super.addAll ne har item par add() bulaya, to 3 items par counter 6. Parent ka andar ka tareeka badla to child toot jaata hai.`,
    `**Composition se theek (asli):** CountingComp me Set inner ek field hai; addAll me khud count, inner.addAll. Counter 3, size 3. Parent ke andar ka pata zaroori nahi.`,
    `**Class explosion (asli):** Bird, FlyingBird, Penguin, RobotBird: har naya combo (swimming robot) nayi class. 4 classes inheritance wali.`,
    `**Parts se (asli):** Animal(name, Mover, Voice) record; 5 combos (bird, flying, penguin, robot, swimming robot) bina nayi class ke: bas parts alag.`,
    `**Runtime badlav (asli):** robot ko grounded karna: naya Animal("robot (grounded)", walk, robot.voice()): "walk / beep". Inheritance me object ka type badal nahi sakta.`,
    `**Interface se strategy:** Mover, Voice interface; lambda se implementation. Aage Strategy pattern me yahi idea.`,
    `**Kab inheritance theek:** sachi is-a, parent ko extension ke liye design kiya ho (documented), Liskov nibhe.`,
    `**Delegation:** composition me kaam andar wale ko sauntna (forwarding). Boilerplate badhta hai; Java me records/lambdas kam karte hain, Kotlin me by delegation (maine nahi chalaya).`,
    `**Testing:** composition me parts ko mock karna aasaan (meri rai).`,
    `**Interview page:** composition kyun pasand, alag page me.`
  ],
  code:{demo:false,src:`// inheritance: parent ke andar ka pata zaroori
class CountingSet<E> extends HashSet<E> {
  int added;
  @Override public boolean addAll(Collection<? extends E> c){ added += c.size(); return super.addAll(c); }
}  // 3 items -> counter 6

// composition: parts jodo
interface Mover { String move(); }  interface Voice { String sound(); }
record Animal(String name, Mover mover, Voice voice){}`,note:NOTE},
  mistakes:[`Sirf code copy bachane ke liye extends karna.`,`Parent class ke andar ka tareeka jaane bina uska method override karna.`],
  quiz:[{q:'Inheritance version me counter 6 kyun aaya?',a:'HashSet.addAll andar se add() bulata hai, to dono jagah count hua.'},{q:'Composition me behaviour runtime par badal sakte hain?',a:'Haan, part (Mover/Voice) badal kar naya object; inheritance me object ka type fix.'}],
  recap:`Composition parts jodta hai, runtime badal sakta hai aur parent ke andar se nahi jodta. Inheritance sirf sachi is-a ke liye.`,
  can:[`Inheritance ko composition me badal sakta/sakti hoon.`,`Fragile base class ka udaharan de sakta/sakti hoon.`] },
{ i:9, icon:'lock', title:'Immutability and value objects',
  hook:`Jo ek baar bana to badalta nahi: immutable. **Mere test (Java 21): Money.plus ne naya object diya (purana 100 INR wahi); Date field ko seedha rakhne par bahar se badalne par andar bhi badla ("Bad leaked: true"), defensive copy se nahi ("Good safe: true"); List.of(...).add par UnsupportedOperationException; Collections.unmodifiableList view source ke badlav dikhata hai par List.copyOf nahi; record Pt me compact constructor ne x<0 roka.**`,
  points:[
    `**Analogy:** note ki chhapi hui note: badal nahi sakti; badalna ho to nayi chhapo.`,
    `**Immutable object:** bana, to state kabhi nahi badalti. Badlav = naya object (Money.plus ne naya Money diya, purana 100 INR rahi).`,
    `**Recipe:** class final, fields private final, setter nahi, mutable input/output ki defensive copy, constructor me jaanch.`,
    `**Leak (asli):** Bad ne Date seedha rakha: bahar d.setTime badla to b.d() ka time bhi badla ("Bad leaked: true"). Good ne constructor aur getter me new Date(...) copy: "Good safe: true".`,
    `**Fayda:** thread-safe (shared bina lock), cache/hash key ke liye surakshit, sochna aasaan. Thread test maine nahi chalaya, ye padha hua hai.`,
    `**Kharcha:** har badlav par naya object; bahut badlav par bhaari (naapa nahi: andaza).`,
    `**Immutable collections (asli):** List.of(1,2).add(3) -> UnsupportedOperationException.`,
    `**View vs copy (asli, surprising):** Collections.unmodifiableList(src) ek view hai: src me add karne par view me [1, 2, 3] dikha; List.copyOf(src) snapshot hai: baad ke add se asar nahi. "Unmodifiable" aur "immutable" alag.`,
    `**record (asli):** record Pt(int x,int y) apne aap final fields, equals/hashCode/toString; withX naya Pt lautata hai; compact constructor ne Pt(-1,0) par IllegalArgumentException "x<0".`,
    `**String immutable (asli):** s.toUpperCase() ne s ko nahi badla, naya String diya.`,
    `**Value object:** pehchaan nahi, value maayne (Money, Point, DateRange): immutable + equals/hashCode value se. Pichhle page ka equals yahin kaam aata hai.`,
    `**C++:** const members aur const methods; value types by value. Maine C++ me alag immutability demo nahi chalaya.`
  ],
  code:{demo:false,src:`final class Money {
  private final long paise; private final String cur;
  Money(long p, String c){ paise = p; cur = c; }
  Money plus(Money o){ return new Money(paise + o.paise, cur); }   // naya
}
record Pt(int x, int y){
  Pt { if (x < 0) throw new IllegalArgumentException("x<0"); }
}
List<Integer> snap = List.copyOf(src);   // snapshot, view nahi`,note:NOTE},
  mistakes:[`Mutable Date/List ko seedha field me rakhna aur getter me seedha return karna.`,`unmodifiableList ko immutable samajhna (wo view hai).`],
  quiz:[{q:'unmodifiableList aur List.copyOf me fark?',a:'unmodifiable view source ke badlav dikhata hai; copyOf snapshot hai (mera test).'},{q:'Defensive copy kyun?',a:'Taaki bahar wala mutable input/output ko badal kar andar ka state na bigaade.'}],
  recap:`Immutable = final fields + defensive copy + naya object badlav par. record value object deta hai. Unmodifiable view immutable nahi.`,
  can:[`Immutable class likh sakta/sakti hoon.`,`View aur copy ka fark bata sakta/sakti hoon.`] },
{ i:10, icon:'warn', title:'Exception handling design — checked vs unchecked, custom exceptions',
  hook:`Galti ko saaf tareeke se batana. **Mere test (Java 21): checked exception bina handle kiye compile par "unreported exception Exception; must be caught or declared to be thrown"; custom InsufficientFundsException ne short=400 carry kiya; finally return se pehle chala; cause chain "config bad <- NumberFormatException"; try-with-resources me body ki exception primary aur close ki suppressed; Error ko catch(Exception) nahi pakadta.**`,
  points:[
    `**Analogy:** bank me paisa nikalte waqt "balance kam hai" ki parchi: kaam ruka, par saaf wajah ke saath.`,
    `**Checked vs unchecked:** checked (Exception, IOException) compile par handle ya declare karni padti hai; unchecked (RuntimeException, Error) nahi.`,
    `**Compiler ka sakht niyam (asli):** void f() throws Exception ko bina try/throws bulaya to "unreported exception Exception; must be caught or declared to be thrown".`,
    `**Jo kabhi nahi phenki jaayegi (asli):** try me kuch nahi aur catch(IOException): "exception IOException is never thrown in body of corresponding try statement".`,
    `**Catch order (asli):** catch(Exception) ke baad catch(RuntimeException): "exception RuntimeException has already been caught". Chhota (specific) pehle.`,
    `**Kab checked:** caller se thik ho sakne wali galti (file nahi mili); kab unchecked: programmer ki galti (null, galat argument). Meri rai; Java ke designers me bhi is par behas hai.`,
    `**Custom exception (asli):** InsufficientFundsException extends Exception, extra field short_ = 400 (500 maanga, 100 tha), cause ke saath constructor. Naam kaam batane wala.`,
    `**Cause chain (asli):** NumberFormatException ko pakad kar IllegalStateException("config bad", e) phenka; getCause() ne NumberFormatException diya. Asli wajah mat khoo.`,
    `**finally (asli):** f() me try { return 1; } finally { print }: finally return se pehle chala, f() = 1.`,
    `**try-with-resources (asli):** body ne RuntimeException("body failed") phenki aur close ne "close failed": primary body ki, getSuppressed()[0] close ki. Saaf-safai ki galti asli galti ko dabati nahi.`,
    `**Error alag:** Error (OutOfMemoryError jaisi) Exception nahi hai; catch(Exception) use nahi pakadta (mera test).`,
    `**Design niyam:** khaali catch mat likho; log ya dobara phenko; sahi level par pakdo; wajah aur context message me. Meri rai.`
  ],
  code:{demo:false,src:`class InsufficientFundsException extends Exception {
  final long shortBy;
  InsufficientFundsException(String m, long s){ super(m); shortBy = s; }
}
void withdraw(long bal, long x) throws InsufficientFundsException {
  if (x > bal) throw new InsufficientFundsException("need more", x - bal);
}
try { Integer.parseInt("x"); }
catch (NumberFormatException e){ throw new IllegalStateException("config bad", e); }
try (Res r = new Res()) { /* ... */ }`,note:NOTE},
  mistakes:[`Khaali catch block jo galti ko chhupa de.`,`Exception pakad kar naye exception me asli cause na jodna.`],
  quiz:[{q:'Checked aur unchecked me fark?',a:'Checked ko compile par handle/declare karna padta hai; unchecked (RuntimeException/Error) ko nahi.'},{q:'try-with-resources me suppressed exception kya hai?',a:'close() ki galti jo body ki asli galti ke saath getSuppressed() me jud jaati hai.'}],
  recap:`Checked compile-time zimmedari, unchecked programmer ki galti. Custom exception me context, cause mat khoo.`,
  can:[`Custom exception design kar sakta/sakti hoon.`,`Cause chain aur suppressed ka fark bata sakta/sakti hoon.`] },
{ i:11, icon:'braces', title:'Generics/templates and type safety',
  hook:`Ek code kai types ke saath, compile-time check ke saath. **Mere test (Java 21): max(List<T extends Comparable<T>>) ne 9 aur "pear" diya; raw List se ls me Integer 42 daal diya (sirf unchecked warning), aur ls.get(0) par ClassCastException; List<Object> = ArrayList<String> par compile error; do overload f(List<String>)/f(List<Integer>) par "same erasure"; C++ g++ 13.3: mx<int>, mx<double>, mx<std::string> teen alag instantiation object me.**`,
  points:[
    `**Analogy:** ek hi dabba kai saman ke liye, par label lagi hai ki isme sirf aam: galat saman andar nahi ja sakta.`,
    `**Generics ka fayda:** type ki galti compile par; cast nahi. List<String> me sirf String.`,
    `**Bounded type (asli):** <T extends Comparable<T>> T max(List<T>): Integer aur String dono par chala (9, pear).`,
    `**Wildcards (asli):** List<? extends Number> padhne ke liye (sum 3.5); List<? super Integer> likhne ke liye (fill se lo [1, 2]). PECS: producer extends, consumer super.`,
    `**Invariance (asli):** List<Object> lo = new ArrayList<String>() par "incompatible types". String ki list Object ki list nahi (warna Integer daal sakte).`,
    `**Type erasure (asli):** new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass() true. Runtime par type argument nahi bachta.`,
    `**Erasure ke nateeje (asli):** new T() aur instanceof T par compile error ("unexpected type", "Object cannot be safely cast to T"); f(List<String>) aur f(List<Integer>) "same erasure" name clash.`,
    `**Heap pollution (asli):** raw List se Integer 42 ls (List<String>) me gaya; javac sirf "unchecked" note; ls.get(0) par ClassCastException (Integer cannot be cast to String). Raw type mat vaparo.`,
    `**Primitive nahi:** List<int> nahi, List<Integer> (boxing).`,
    `**C++ templates (asli):** compile-time par har type ke liye alag code: nm me mx<int>, mx<double>, mx<std::string> teen symbol. Jawab: tez par binary bada ho sakta hai (mera chhota test, naapa nahi).`,
    `**C++ template error (asli, mixed):** NoCmp par operator> na hone par error 5 line; C++20 concept (std::totally_ordered) lagane par mere g++ 13.3 par 29 line (saaf message "no matching function" ke saath). Sochta tha concept chhota error dega; ye ek hi chhote test ka natija hai, aam niyam nahi.`,
    `**Java vs C++:** Java generics runtime par erased, C++ templates har type ke liye naya code. Isliye Java me new T() nahi, C++ me chalta.`
  ],
  code:{demo:false,src:`static <T extends Comparable<T>> T max(List<T> l){
  T m = l.get(0);
  for (T x : l) if (x.compareTo(m) > 0) m = x;
  return m;
}
static double sum(List<? extends Number> l){ /* padho */ return 0; }
static void fill(List<? super Integer> l){ l.add(1); }
// List<Object> lo = new ArrayList<String>();   // compile error

// C++
template<typename T> T mx(T a, T b){ return a > b ? a : b; }`,note:NOTE},
  mistakes:[`Raw type (List) use karna aur ClassCastException runtime par lena.`,`new T() ya instanceof T Java generics me likhne ki koshish (erasure).`],
  quiz:[{q:'Type erasure ka matlab?',a:'Runtime par generic type argument nahi rehta; ArrayList<String> aur ArrayList<Integer> ek hi class.'},{q:'PECS kya hai?',a:'Producer extends, Consumer super: padhne ke liye ? extends, likhne ke liye ? super.'}],
  recap:`Generics compile-time type safety, Java me erased, C++ me har type ke liye alag code. Raw type se bachein.`,
  can:[`Bounded generic method likh sakta/sakti hoon.`,`Erasure ke limit bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

// Stage 4.1 · Chapter c4-1-2 Java for DSA & Interviews · topics 11-13
const NOTE = 'Sab output asli OpenJDK 21 (2-core sandbox, -Xmx256m) par chale. GC aur timing JVM/flags/version par nirbhar hai aur aapki machine par alag aayegi: verify karo.';
module.exports = [
{ i:11, slug:'exception-handling-try-catch-finally-checked-vs-unchecked-custom-exceptions', icon:'warn', title:'Exception handling — try/catch/finally, checked vs unchecked, custom exceptions',
  hook:`Exception = **kaam ke beech aayi dikkat ka sandesh**, jaise **train me chain khinchna: chalna ruk jaata aur sahi jagah par sambhala jaata**. **Checked: compiler majboor karta sambhalna; unchecked: programmer ki galti.** Asli me **finally, try-with-resources ka kram, custom exception, cause chain, aur throw 2 lakh baar ~175 ms vs if-check 2 ms.**`,
  points:[
    `**Hierarchy (asli me):** [[Throwable]] -> [[Error]] (JVM ki gambhir dikkat: OutOfMemoryError, StackOverflowError; sambhalna nahi) aur [[Exception]] -> [[RuntimeException]] (unchecked) + baaki (checked, jaise IOException). **Asli me:** [[new RuntimeException() instanceof Exception]] true, [[StackOverflowError instanceof Error]] true, [[Error instanceof Exception]] false.`,
    `**try/catch:** [[try { ... } catch (NumberFormatException e) { ... }]]. **Kai catch: sabse chhota (specific) pehle, bada (Exception) baad me.** **Multi-catch (asli me):** [[catch (ArrayIndexOutOfBoundsException | NullPointerException e)]]. **Bina kaam ka catch (khaali) mat likho: galti chhup jaati.**`,
    `**Checked vs unchecked (asli me compile error):** [[static void r(){ throw new IOException("x"); }]] -> **"unreported exception IOException; must be caught or declared to be thrown".** **Checked (IOException, SQLException): catch karo ya [[throws]] likho.** **Unchecked (NullPointerException, IllegalArgumentException, IndexOutOfBounds, ArithmeticException, ClassCastException): compiler nahi rokta; code sahi karo.**`,
    `**Aam unchecked jo mile (asli me):** **ClassCastException ("String cannot be cast to Integer")**, **ArrayIndexOutOfBounds**, **NumberFormatException**, **NoSuchElementException (khaali iterator)**, **ArithmeticException (/ by zero)**, **NullPointerException.** **Java 21 ka helpful NPE message: [[Cannot invoke "Object.toString()" because "<local1>" is null]] (-g se compile par asli variable ka naam dikhta).**`,
    `**finally (asli me):** **hamesha chalta (exception ho ya na ho).** [[f()]] me [[return 1]] ke baad bhi "[finally runs]" chhapa. **Jaal: finally me [[return]] likha to wo exception ko dba deta: asli me [[g()]] ne throw ke bajay 2 lautaya.** **finally me return/throw mat likho.** **Kaam: resource band karna (par try-with-resources behtar).**`,
    `**try-with-resources (asli me):** [[try (Res a = new Res("A"); Res b = new Res("B")) { ... throw }]] -> **"open-A open-B body close-B close-A caught boom"**: **ulte kram me apne aap close, exception ke baad bhi.** **Class [[AutoCloseable]] ho.** **File/Scanner/connection ke liye: finally se behtar, kam galti.**`,
    `**throw aur throws:** [[throw new IllegalArgumentException("amount must be > 0")]] (**ek exception phenkna**); [[void f() throws MyEx]] (**batana ki phenk sakta**). **Aadat: shuru me hi galat input par IllegalArgumentException/IllegalStateException (fail fast).**`,
    `**Custom exception (asli me):** [[class MyEx extends Exception{ int code; MyEx(String m,int c){ super(m); code=c; } }]] **(checked)**; **unchecked ke liye [[extends RuntimeException]].** **Asli me [[catch (MyEx e)]] se message "custom" aur code 42.** **Checked tab jab caller ko sambhalna zaroori ho (recoverable); aajkal aksar unchecked pasand.**`,
    `**Cause chain (asli me):** [[catch (NumberFormatException e) { throw new Unchecked("wrapped", e); }]] -> **"wrapped <- NumberFormatException".** [[e.getCause()]]. **Neeche ka asli kaaran kabhi mat khona (naya exception me cause do).**`,
    `**Kharcha (asli me):** **2 lakh baar throw + catch ~175 ms (stack trace banti), simple if-check ~2 ms.** **Isliye exception ko normal flow (loop ka control) me mat use karo; DSA me return value/-1/Optional.**`,
    `**Best practices:** (1) **specific exception pakdo (catch (Exception) ya Throwable nahi).** (2) **khaali catch nahi: kam se kam log.** (3) **resource: try-with-resources.** (4) **message me kaafi jaankari (kya, kis maan par).** (5) **sambhal nahi sakte to phenk do (upar wala sambhalega).** (6) **Error ko pakadne ki jagah gehrai/memory theek karo.**`,
    `**DSA/interview me:** **input validation (null, khaali, negative) par IllegalArgumentException; khaali collection par NoSuchElementException; parse par NumberFormatException; "kya checked aur unchecked me fark" aur "finally kab nahi chalta (System.exit, JVM crash)" ke sawaal.**`,
    `**Galtiyan:** (1) **khaali catch.** (2) **catch (Exception) se sab dabana.** (3) **finally me return.** (4) **cause kho dena.** (5) **exception ko loop control banana (dheema).** (6) **Bada exception pehle, chhota baad me (compile error).** (7) **Resource ko try-with-resources ke bina band na karna.** (8) **Error ko catch karke aage badhna.**`
  ],
  code:{demo:false, src:`static class MyEx extends Exception{ int code; MyEx(String m,int c){ super(m); code=c; } }
static void thrower(int k) throws MyEx { if(k==1) throw new MyEx("custom",42); }
try{ thrower(1); }catch(MyEx e){ System.out.println(e.getMessage()+" "+e.code); }      // custom 42

try{ int[] a=new int[2]; a[2]=1; }catch(ArrayIndexOutOfBoundsException|NullPointerException e){ }

static int f(){ try{ return 1; } finally { System.out.print("[finally runs] "); } }
static int g(){ try{ throw new RuntimeException("x"); } finally { return 2; } }   // exception dab gaya

static class Res implements AutoCloseable{
  String n; Res(String n){ this.n=n; System.out.print("open-"+n+" "); }
  public void close(){ System.out.print("close-"+n+" "); } }
try(Res a=new Res("A"); Res b=new Res("B")){ System.out.print("body "); throw new RuntimeException("boom"); }
catch(RuntimeException e){ }          // open-A open-B body close-B close-A

try{ Integer.parseInt("x"); }catch(NumberFormatException e){ throw new RuntimeException("wrapped",e); }
// static void r(){ throw new IOException("x"); }  -> unreported exception IOException
// 2 lakh throw+catch ~175 ms ; if-check ~2 ms`, note:NOTE},
  mistakes:[
    `**finally ke andar return ya throw likhna.** Wo asli exception ko dba deta hai (asli me g() ne exception ki jagah 2 lautaya); finally me sirf safai ka kaam.`,
    `**Exception ko normal control flow banana.** Har throw stack trace banata hai (asli me 2 lakh baar ~175 ms vs if ~2 ms); jaanch ya return value lo.`],
  quiz:[
    {q:`Checked aur unchecked me fark?`, a:`**Checked: compiler majboor karta (catch ya throws), jaise IOException.** **Unchecked (RuntimeException): programmer ki galti, jaise NPE.**`},
    {q:`try-with-resources ka fayda?`, a:`Resource **apne aap, ulte kram me band** (exception ke baad bhi); finally se kam galti.`}],
  recap:`Hierarchy, try/catch/multi-catch, checked vs unchecked, aam unchecked, finally (+jaal), try-with-resources, throw/throws, custom exception, cause chain, kharcha, best practices, interview, galtiyan.`,
  can:[`Sahi exception type, try-with-resources aur custom exception likh sakte ho.`, `finally-return aur exception-as-flow jaal pehchaan sakte ho.`]},

{ i:12, slug:'oop-in-java-encapsulation-inheritance-polymorphism-abstraction-interface-vs-abstract-class', icon:'cube', title:'OOP in Java — encapsulation, inheritance, polymorphism, abstraction, interface vs abstract class',
  hook:`OOP ke **4 stambh**: **encapsulation (data ko andar band, ATM jaisa), inheritance (bachcha maa-baap ka sab le), polymorphism (ek naam, kai roop: bd.me() sahi class ka), abstraction (sirf zaroori dikhao).** Asli me **constructor chain (Animal pehle phir Dog)**, **static override nahi hota**, **interface default method**, aur **equals/hashCode/== ka fark.**`,
  points:[
    `**Encapsulation (asli me):** **fields private, methods se hi badlo, jaanch ke saath.** [[class Acct { private int bal; void dep(int a){ if(a<=0) throw new IllegalArgumentException("amount must be > 0"); bal+=a; } }]] -> **dep(-5) par "amount must be > 0"**, bal 100 hi. **Faayda: andar ka rakh-rakhaav badal sakte, galat maan nahi ghusta.**`,
    `**Inheritance (extends):** [[class Dog extends Animal]]. **Bachcha maa-baap ke fields/methods le leta, naya jod sakta, badal (override) sakta.** **Java me ek hi class se extends (multiple inheritance nahi); interface kai.** **"is-a" rishta: Dog is an Animal. "has-a" ke liye composition (field).**`,
    `**Constructor chain (asli me):** [[new Dog("Rex")]] -> **"Animal(Rex) Dog()"**: **pehle maa-baap ka constructor ([[super(...)]] pehli line), phir bachcha.** **Maa-baap ke bina-argument constructor na ho to super(...) likhna zaroori.**`,
    `**Polymorphism (override, asli me):** [[Animal d = new Dog("Rex"); d.intro()]] -> **Dog ka sound "Woof"** (runtime par asal object ki class dekhi); [[Cat]] ne [[intro]] badla aur [[super.intro()]] bhi bulaya: "Tom says Meow" + "(and purrs)". **Reference ka type compile me, kaam asal object ka (dynamic dispatch).** **[[@Override]] likho: galti pakdi jaati.**`,
    `**Jaal: static override nahi hota (asli me):** [[Base.who()]] = "Base", [[Der.who()]] = "Der" (alag cheezein, hide). **Instance method override: [[bd.me()]] "Der"; [[bd.call()]] (Base me likha par me() bulaya) bhi "Der".** **Fields override nahi hote (hide).**`,
    `**Overload vs override:** **overload = ek class me ek naam, alag parameters (compile-time).** **override = bachcha maa-baap ka same signature badle (runtime).**`,
    `**Abstraction: abstract class (asli me):** [[abstract class Animal { abstract String sound(); void intro(){ ... } }]]. **Object nahi bana sakte (seedha); bachcha sound() zaroor likhe.** **Constructor, fields, concrete methods ho sakte.** **Anonymous class se bhi: [[new Animal("x"){ String sound(){ return "?"; } }]] (asli me chala).**`,
    `**Interface (asli me):** [[interface Shape { double area(); default String info(){ ... } static Shape unit(){ ... } }]]. **Kai interface implements ho sakte.** **Default method (Java 8+): bina likhe milta ([[s.info()]] ne "Sq area=4.00", "Circ area=3.14"); static method.** **Fields sirf constant.**`,
    `**Interface vs abstract class kab:** **Interface: "kya kar sakta" (Comparable, Runnable), kai lag sakte, koi state nahi.** **Abstract class: "kya hai" ka saajha base, state/constructor chahiye, ek hi.** **Aajkal pehle interface socho.**`,
    `**record (Java 16+, asli me):** [[record Sq(double s) implements Shape]] -> **chhota immutable data class: equals/hashCode/toString apne aap** ([[new Sq(1).equals(new Sq(1))]] true, toString "Sq[s=1.0]").`,
    `**static aur instance (asli me):** [[class Cnt { static int n=0; int id; Cnt(){ id=++n; } }]] -> **do object ke baad n=2, ids 1 aur 2**: **static class ka (sabka), instance har object ka.**`,
    `**Object ke tareeke (asli me):** **[[equals]] default identity: [[new Object().equals(new Object())]] false.** **[[toString]] default "Class@hash".** [[hashCode]]. **Asli me [[new String("a")]] ke do object: [[==]] false, [[equals]] true, hashCode barabar.** **Apni class ko HashMap key banana ho to equals + hashCode dono (HashMap page).**`,
    `**instanceof pattern (Java 16+, asli me):** [[o instanceof Dog dd ? "Dog " + dd.name : "no"]] -> "Dog A"; [[o.getClass().getSimpleName()]] = Dog.`,
    `**Galtiyan:** (1) **fields public rakhna.** (2) **@Override bhoolna (naya method ban jaata).** (3) **static ko override samajhna.** (4) **inheritance "has-a" ke liye (composition lo).** (5) **equals bina hashCode ke.** (6) **abstract class ya interface me farak na jaanna.** (7) **maa-baap ke constructor ki zaroorat bhoolna.** (8) **gehri inheritance chain.**`
  ],
  code:{demo:false, src:`abstract class Animal {
  String name; Animal(String n){ name=n; System.out.print("Animal("+n+") "); }
  abstract String sound();
  void intro(){ System.out.println(name+" says "+sound()); }
}
class Dog extends Animal { Dog(String n){ super(n); System.out.print("Dog() "); } String sound(){ return "Woof"; } }
class Cat extends Animal { Cat(String n){ super(n); } String sound(){ return "Meow"; }
  void intro(){ super.intro(); System.out.println("  (and purrs)"); } }
Animal d=new Dog("Rex"); d.intro();          // Animal(Rex) Dog()  /  Rex says Woof

interface Shape { double area(); default String info(){ return getClass().getSimpleName()+" area="+String.format("%.2f",area()); } }
record Sq(double s) implements Shape { public double area(){ return s*s; } }
new Sq(2).info();                            // Sq area=4.00
new Sq(1).equals(new Sq(1));                 // true

class Base { static String who(){ return "Base"; } String me(){ return "Base"; } String call(){ return me(); } }
class Der extends Base { static String who(){ return "Der"; } String me(){ return "Der"; } }
Base bd=new Der(); bd.me(); bd.call();       // Der  Der
class Acct { private int bal; void dep(int a){ if(a<=0) throw new IllegalArgumentException("amount must be > 0"); bal+=a; } }`, note:NOTE},
  mistakes:[
    `**Instance variables ko public rakhna.** Koi bhi galat maan daal sakta hai; private rakho aur jaanch wale methods do (asli me dep(-5) ne exception diya).`,
    `**equals likhna par hashCode nahi.** HashMap/HashSet me object nahi milta (asli me bina dono ke key null aayi); dono ek saath likho ya record lo.`],
  quiz:[
    {q:`Interface aur abstract class me kab kya?`, a:`**Interface: "kya kar sakta" (kai lag sakte, default methods, state nahi).** **Abstract class: saajha base (state/constructor), ek hi extends.**`},
    {q:`Polymorphism ka asli matlab?`, a:`**Method asal object ki class se chalta (runtime)**: Animal reference par Dog ka sound (asli me Woof). Static methods override nahi hote.`}],
  recap:`Encapsulation, inheritance, constructor chain, polymorphism, static jaal, overload vs override, abstract class, interface (default), interface vs abstract, record, static vs instance, Object methods, instanceof pattern, galtiyan.`,
  can:[`Encapsulation, inheritance, polymorphism aur abstraction ko Java me likh sakte ho.`, `Interface vs abstract class aur static/override ke jaal samjha sakte ho.`]},

{ i:13, slug:'java-memory-model-heap-stack-garbage-collection-reference-types', icon:'cpu', title:'Java memory model — heap, stack, garbage collection, reference types',
  hook:`Java me memory **khud saaf hoti** (garbage collector), jaise **hostel ka safai-karmchari jo kachra uthata.** **Stack: chhota, har thread ka (local variables, calls); Heap: bada, saare objects.** **Variable object nahi, uska address (reference) rakhta.** Asli me **50 MB alloc ke baad GC se ~1 MB used**, **weak reference GC ke baad gayab**, **OutOfMemoryError: Java heap space**, aur **pass-by-value ka sach.**`,
  points:[
    `**Stack vs heap:** **stack: har thread ka, calls ke frames aur local primitive/references; tez, chhota (pichhla recursion page: ~10^4 depth).** **heap: saare objects (new se), saare threads ka, GC wala.** **Array bhi object: heap me.** **Method khatam to uske frame ke local hat jaate; objects tab tak jab tak koi reference ho.**`,
    `**Reference aur aliasing (asli me):** [[int[] alias = arr; alias[0] = 7]] -> **arr[0] bhi 7 (ek hi object).** **Variable ek pata rakhta.** **[[==]] pata milata, [[equals]] maan.**`,
    `**Java sirf pass-by-value (asli me bada sawaal):** **reference ki copy jaati.** [[passVal(arr)]] ke andar [[a = new int[]{99}]] kiya: **bahar arr[0] waisa hi 7** (copy ka pata badla). [[mut(arr)]] me [[a[1] = 5]]: **bahar arr[1] = 5** (wahi object badla). [[grow(sb1)]] me [[s.append("y"); s = new StringBuilder("zzz")]]: **bahar sb1 = "xy"** (append dikha, naya assign nahi). **Primitive ki copy; object ke reference ki copy.**`,
    `**Garbage Collection (GC):** **jis object tak koi reference na pahunch sake, wo "garbage" aur GC use hata deta.** **Hum delete nahi likhte (C++ ke ulta).** **Asli me (-Xmx256m): 50 MB ke 50 byte[] banaye: used 15 MB se 101 MB; [[junk = null; System.gc();]] ke baad ~1 MB.** **[[System.gc()]] sirf request hai (pakka nahi); production me mat bulao.**`,
    `**Reachability ("kaun garbage"):** **roots (stack ke variables, static fields, threads) se jo pahunch sake wo zinda.** **Do object ek-doosre ko pakde par root se na pahunche to bhi garbage (shared_ptr ke cycle leak se alag: Java me cycle GC ho jaata, docs se; maine alag se nahi chalaya).**`,
    `**Generations (docs; maine napa nahi):** **nayi cheezein Young (Eden, Survivor) me, jo bach gayi Old me.** **Young GC (chhota, tez), Old/Full GC (bada, ruk-ruk).** **Zyadatar object jaldi mar jaate (weak generational hypothesis).** **GC types: G1 (default 9+), ZGC, Parallel...: verify karo apne version par.**`,
    `**Reference ke 4 prakaar:** (1) **strong (aam): GC kabhi nahi hatata.** (2) **[[SoftReference]]: memory kam padne par hatta (cache).** (3) **[[WeakReference]]: agli GC me hat jaata.** (4) **PhantomReference: safai ke baad ki khabar (kam).** **Asli me:** weak ref zinda ("true"), strong reference [[null]] kar [[System.gc()]] ke baad **gayab (false)**; soft **zinda (true)** (memory kafi thi). **[[WeakHashMap]] cache ke liye.**`,
    `**OutOfMemoryError (asli me, -Xmx256m):** **50 MB ke array jodte jaaye: "OutOfMemoryError after 4 x 50 MB: Java heap space".** **Kaaran: sach me bada data ya memory leak (collection me bharte jaana, static map me, listeners).** **Hal: data kam/stream, saaf-safai (remove/null), heap badhao ([[-Xmx]]).** **Hum Error pakadte nahi (sirf demo).**`,
    `**Java me "leak" kaise hota (GC ke bawajood):** **purane objects ko static/long-lived collection me pakde rakhna (cache me kabhi remove nahi), listener/ThreadLocal na hatana.** **Tool: heap dump (jmap, VisualVM): maine nahi chalaya; verify karo.**`,
    `**Primitive vs object ka memory kharcha:** **[[int]] 4 byte; [[Integer]] object (~16 byte) + reference.** **[[List<Integer>]] ke 10 lakh elements kaafi bhaari (int[] se kai guna); 10 lakh sort: int[] ~320 ms, Integer[] ~644 ms (arrays page).** **Contest me bade data ke liye int[] / primitive.**`,
    `**String pool aur Integer cache (yaad):** **literals "hello" pool me saajha (== true); new String alag; Integer -128..127 cache.** **Interview ka pasandida.**`,
    `**JVM me maine nahi chalaya:** **JIT compile, heap ke bhaag ki sahi ginti, GC log (-Xlog:gc), Metaspace: verify karo.** **Mera kaam: GC ka asar (used MB ghatna), weak/soft, OOM.**`,
    `**Galtiyan:** (1) **"Java me pass-by-reference" kehna.** (2) **GC par bharosa karke static/cache me bharte jaana.** (3) **System.gc() ko production me.** (4) **Integer/List<Integer> ko bade data ke liye.** (5) **equals ki jagah == (pata).** (6) **OOM par sirf -Xmx badhana, leak na dhoondna.** (7) **deep recursion se stack, heap se alag samajhna.** (8) **Weak/soft reference ko strong ki tarah bharosa.**`
  ],
  code:{demo:false, src:`int[] arr=new int[10]; int[] alias=arr; alias[0]=7;          // arr[0] bhi 7
static void passVal(int[] a){ a=new int[]{99}; }              // bahar arr[0] = 7 (copy ka pata badla)
static int mut(int[] a){ a[1]=5; return a.length; }           // bahar arr[1] = 5
static void grow(StringBuilder s){ s.append("y"); s=new StringBuilder("zzz"); }   // bahar "xy"

Runtime rt=Runtime.getRuntime();
byte[][] junk=new byte[50][]; for(int i=0;i<50;i++) junk[i]=new byte[1<<20];
// used MB: 15 -> 101  ;  junk=null; System.gc();  -> ~1   (asli me, -Xmx256m)

Object strong=new Object();
WeakReference<Object> wr=new WeakReference<>(strong);
SoftReference<Object> sr=new SoftReference<>(new Object());
strong=null; System.gc();
// wr.get() == null (hat gaya) ; sr.get() != null (zinda)

List<byte[]> hog=new ArrayList<>();
try{ while(true) hog.add(new byte[50*1024*1024]); }
catch(OutOfMemoryError e){ /* 4 x 50 MB ke baad: Java heap space */ }`, note:NOTE},
  mistakes:[
    `**Java ko pass-by-reference kehna.** Hamesha value jaati hai (object ke case me reference ki copy): asli me a = new int[]{99} ne bahar ka arr nahi badla, par a[1] = 5 ne badla.`,
    `**GC par bharosa karke objects ko static ya lambi umr ke collection me bharte jaana.** Reachable hone se wo kabhi saaf nahi hote (leak) aur OutOfMemoryError aata hai (asli me 4 x 50 MB par).`],
  quiz:[
    {q:`Stack aur heap me kya rehta?`, a:`**Stack: calls ke frames, local primitives aur references (thread ka).** **Heap: saare objects aur arrays (GC wala).**`},
    {q:`Weak aur soft reference me fark?`, a:`**Weak agli GC me hat jaata** (asli me gayab); **soft tab hatta jab memory kam pade** (asli me zinda). Strong kabhi nahi.`}],
  recap:`Stack vs heap, reference/aliasing, pass-by-value, GC aur reachability, generations, 4 reference types, OutOfMemoryError, leak kaise, primitive vs object kharcha, string pool/cache, jo maine nahi chalaya, galtiyan.`,
  can:[`Stack/heap aur pass-by-value ko sahi samjha sakte ho.`, `GC, weak/soft reference aur OutOfMemoryError ke kaaran pehchaan sakte ho.`]},

{ i:14, slug:'practice-solve-20-easy-leetcode-problems-in-java', icon:'target', title:'Practice: Solve 20 easy LeetCode problems in Java',
  hook:`Wahi **20 aasaan sawal, ab Java me.** Pichhle 14 topics (collections, HashMap, ArrayDeque, StringBuilder, Arrays...) lagate hain. **Asli OpenJDK 21 par chala kar:** **C++ aur Java ke natije 20/20 line barabar aaye**, par **Java ke apne jaal alag** (Integer boxing, Stack class, charAt, int overflow wrap). **Imaandari se: LeetCode ke asli judge par submit nahi kiye; mere apne examples par chalaye.** **Pehle khud likho.**`,
  points:[
    `**Tarika (har sawal par):** **seema padho -> brute force + uski complexity -> jaal (hash, two pointers, stack, XOR, DP) -> chhota example haath se -> code -> edge cases (khaali, ek, negative, bada maan).** **Java me class [[Solution]] aur method; main me test.**`,
    `**Q1 Two Sum:** [[Map<Integer,Integer>]]: [[Integer j = m.get(t - a[i])]], null na ho to [[return new int[]{j, i}]], phir [[m.put(a[i], i)]]. **O(n), O(n).** **Asli me [2,7,11,15],9 -> [0,1]; [3,2,4],6 -> [1,2]; [3,3],6 -> [0,1].** **[[Integer]] (int nahi) lo taaki null milne par pata chale; [[get]] null ka NPE jaal (basics page).**`,
    `**Q2 Palindrome Number:** **aadhe digit ulta: [[while (x > r) { r = r*10 + x%10; x /= 10; }]]; [[x == r || x == r/10]].** **Negative aur 10 ke multiple (0 chhodkar) seedha false.** **Asli me 121 true, -121 false, 10 false, 0 true, 1221 true.** **Q3 Roman:** [[Map.of('I',1,...)]], **chhota bade se pehle to ghatao.** **Asli me III=3, LVIII=58, MCMXCIV=1994.** **Q4 Valid Parentheses:** **[[Deque<Character> st = new ArrayDeque<>()]] (Stack class nahi: collections page).** **Asli me "()[]{}" true, "(]" false, "([)]" false, "{[]}" true, "(" false, "" true.**`,
    `**Q5 Merge Sorted Array:** **peeche se teen pointer (i=m-1, j=n-1, k=m+n-1).** **O(m+n), O(1).** **Asli me [1,2,3,0,0,0] + [2,5,6] -> [1,2,2,3,5,6].** **Q6 Remove Duplicates (sorted):** @@if (a[i] != a[k-1]) a[k++] = a[i]@@. **Asli me k=5, [0,1,2,3,4]** (print me [[Arrays.copyOf(d, k)]]). **Q7 Best Time to Buy/Sell Stock:** **running min + best.** **Asli me [7,1,5,3,6,4] -> 5; [7,6,4,3,1] -> 0.**`,
    `**Q8 Valid Palindrome:** **do pointer; [[Character.isLetterOrDigit]] aur [[Character.toLowerCase]].** **Asli me "A man, a plan, a canal: Panama" true; "race a car" false; " " true.** **Q9 Single Number (XOR):** **asli me [4,1,2,1,2] -> 4.** **Q10 Majority (Boyer-Moore):** **asli me [2,2,1,1,1,2,2] -> 2.** **Q11 Contains Duplicate:** [[Set<Integer> s; if (!s.add(v)) return true]] (**add false = pehle se tha**). **Asli me [1,2,3,1] true; [1,2,3,4] false.**`,
    `**Q12 Valid Anagram:** **@@int[] f = new int[26]@@; ek se ++, doosre se --, kisi ka < 0 to false.** **Asli me "anagram","nagaram" true; "rat","car" false.** **Q13 Move Zeroes:** **non-zero ko k par swap karo.** **Asli me [0,1,0,3,12] -> [1,3,12,0,0].** **Q14 Reverse String:** **@@char[]@@ me do pointer swap.** **Asli me "hello" -> "olleh".** **Q15 FizzBuzz:** **15 pehle, phir 3, phir 5.** **Asli me n=15: 1="1", 3="Fizz", 5="Buzz", 15="FizzBuzz"**; [[String.valueOf(i)]] se number ko text.`,
    `**Q16 Maximum Subarray (Kadane):** [[cur = Math.max(a[i], cur + a[i])]]. **Asli me [-2,1,-3,4,-1,2,1,-5,4] -> 6; [5,4,-1,7,8] -> 23; [-3,-1,-2] -> -1.** **Q17 Climbing Stairs:** **do variable ka loop.** **Asli me n=2 -> 2, n=3 -> 3, n=45 -> 1836311903** (int me samaya; 46 par overflow wrap). **Q18 Plus One:** **peeche se; sab 9 ho to nayi array (lambai+1, r[0]=1).** **Asli me [1,2,3] -> [1,2,4]; [9,9] -> [1,0,0]; [4,3,2,9] -> [4,3,3,0].**`,
    `**Q19 Binary Search:** [[int mid = lo + (hi - lo) / 2]]. **Asli me [-1,0,3,5,9,12], 9 -> 4; 2 -> -1.** **Q20 Missing Number:** **[[long n = a.length; long s = n*(n+1)/2]] phir har v ghatao.** **Asli me [3,0,1] -> 2; [0,1] -> 2; [9,6,4,2,3,5,7,0,1] -> 8.**`,
    `**Java ke jaal jo in sawalon me kaate (asli me):** (1) **[[n*(n+1)/2]] int me n=100000 par chupchaap wrap: 705082704 (sahi 5000050000):** [[long]] lo (Missing Number). (2) **[[(lo+hi)/2]] bade maan par NEGATIVE: -397483648 (sahi lo+(hi-lo)/2 = 1750000000):** Binary Search ka mashhoor bug. (3) **khaali array par @@a[a.length-1]@@ -> ArrayIndexOutOfBoundsException: "Index -1 out of bounds for length 0"** (C++ ki tarah UB nahi, par crash). (4) **Integer ko == se milana (127/128 jaal)** jab map ke maan milao: [[.equals]].`,
    `**C++ vs Java (isi practice se):** **Java me int overflow tay (wrap), C++ me UB.** **Java me size [[a.length]]/[[s.length()]] int hai: C++ ke size_t wrap ka jaal nahi.** **Java me [[Integer j = m.get(...)]] null check; C++ me [[find]] iterator.** **Java me [[Deque]] stack, C++ me vector/stack.** **Seedha C++ page ke timing (Two Sum brute ~1724 ms vs hash ~7 ms) yahin bhi laagu hote: maine Java me alag se nahi napa.**`,
    `**Patterns jo repeat honge:** **hash (Q1, Q11, Q12)**, **two pointers (Q2, Q5, Q6, Q8, Q13, Q14)**, **stack (Q4)**, **XOR (Q9)**, **greedy (Q7, Q10)**, **DP (Q16, Q17)**, **binary search (Q19)**, **maths (Q18, Q20).**`,
    `**Galtiyan:** (1) **Pass hote hi ruk jaana, complexity na bolna.** (2) **Edge cases (khaali, sab negative) na chalana.** (3) **(lo+hi)/2 ya n*(n+1)/2 int me.** (4) **Integer ko == se milana.** (5) **Stack class (purani) use karna.** (6) **String ko loop me += se jodna (strings page).** (7) **Bina khud likhe solution padh lena.**`
  ],
  code:{demo:false, src:`// Asli OpenJDK 21 par chale; C++ ke natije se 20/20 line barabar. Natije points me.
static int[] twoSum(int[] a,int t){ Map<Integer,Integer> m=new HashMap<>();
  for(int i=0;i<a.length;i++){ Integer j=m.get(t-a[i]); if(j!=null) return new int[]{j,i}; m.put(a[i],i); } return new int[0]; }
static boolean isPal(int x){ if(x<0||(x%10==0&&x!=0)) return false; int r=0; while(x>r){ r=r*10+x%10; x/=10; } return x==r||x==r/10; }
static boolean validParen(String s){ Deque<Character> st=new ArrayDeque<>();
  for(char c: s.toCharArray()){ if(c=='('||c=='['||c=='{') st.push(c);
    else { if(st.isEmpty()) return false; char o=st.pop(); if((c==')'&&o!='(')||(c==']'&&o!='[')||(c=='}'&&o!='{')) return false; } } return st.isEmpty(); }
static void mergeSorted(int[] a,int m,int[] b,int n){ int i=m-1,j=n-1,k=m+n-1; while(j>=0){ if(i>=0&&a[i]>b[j]) a[k--]=a[i--]; else a[k--]=b[j--]; } }
static int removeDup(int[] a){ if(a.length==0) return 0; int k=1; for(int i=1;i<a.length;i++) if(a[i]!=a[k-1]) a[k++]=a[i]; return k; }
static int maxProfit(int[] p){ int mn=Integer.MAX_VALUE,best=0; for(int x: p){ mn=Math.min(mn,x); best=Math.max(best,x-mn); } return best; }
static int single(int[] a){ int x=0; for(int v: a) x^=v; return x; }
static boolean containsDup(int[] a){ Set<Integer> s=new HashSet<>(); for(int v: a) if(!s.add(v)) return true; return false; }
static boolean anagram(String s,String t){ if(s.length()!=t.length()) return false; int[] f=new int[26];
  for(char c: s.toCharArray()) f[c-'a']++; for(char c: t.toCharArray()) if(--f[c-'a']<0) return false; return true; }
static int maxSub(int[] a){ int cur=a[0],best=a[0]; for(int i=1;i<a.length;i++){ cur=Math.max(a[i],cur+a[i]); best=Math.max(best,cur); } return best; }
static int[] plusOne(int[] d){ for(int i=d.length-1;i>=0;i--){ if(d[i]<9){ d[i]++; return d; } d[i]=0; } int[] r=new int[d.length+1]; r[0]=1; return r; }
static int bsearch(int[] a,int t){ int lo=0,hi=a.length-1; while(lo<=hi){ int mid=lo+(hi-lo)/2; if(a[mid]==t) return mid; if(a[mid]<t) lo=mid+1; else hi=mid-1; } return -1; }
static int missing(int[] a){ long n=a.length; long s=n*(n+1)/2; for(int v: a) s-=v; return (int)s; }
// baaki (Roman, ValidPalindrome, Majority, MoveZeroes, ReverseString, FizzBuzz, Climb) isi dhang ke chhote loops.
int n=100000; System.out.println(n*(n+1)/2);        // 705082704 (wrap) ; (long)n*(n+1)/2 = 5000050000
int lo=1500000000,hi=2000000000; System.out.println((lo+hi)/2);   // -397483648`, note:'Sab output asli OpenJDK 21 par chale; C++ me wahi 20 sawal chalaye, natije 20/20 line barabar. LeetCode ke asli judge par submit nahi kiye: hidden tests/time-limit alag ho sakte hain, verify karo.'},
  mistakes:[
    `**(lo + hi) / 2 ya n * (n + 1) / 2 ko int me karna.** Java me chupchaap wrap hota hai (asli me -397483648 aur 705082704); lo + (hi - lo) / 2 aur long lo.`,
    `**Java me Stack class ya Integer == use karna.** Stack legacy hai (ArrayDeque lo) aur Integer 128 se upar == galat deta hai (.equals lo).`],
  quiz:[
    {q:`Binary search me mid ka bug?`, a:`**(lo + hi) / 2 overflow se negative ho sakta** (asli me -397483648); **lo + (hi - lo) / 2** surakshit.`},
    {q:`Valid Parentheses me kaunsa structure?`, a:`**Stack (ArrayDeque):** khulne par push, band hone par top se milao, aakhir me khaali ho.`}],
  recap:`Tarika, 20 sawal (hash, two pointers, stack, XOR, greedy, DP, binary search), asli natije (C++ ke barabar), Java jaal (overflow, mid, empty array, Integer ==), C++ vs Java, patterns, galtiyan.`,
  can:[`Aasaan LeetCode sawalon ko Java me hal kar sakte ho.`, `Java ke overflow aur boxing jaal jaanch kar solution de sakte ho.`]},
];

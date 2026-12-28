// Stage 8.2 · Chapter c8-2-1 Creational Patterns · topics 5-9
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, sab chhote programs mere likhe): Singleton (unsynchronized lazy, synchronized, double-checked + volatile, eager, holder idiom, enum; 4 threads x 2000 trials), reflection se doosra instance, serialization (readResolve), singleton ke test me leaked state, Simple Factory / Factory Method / registry factory / abstract factory (prod vs fake), telescoping constructor vs Builder (validation, immutable, reused builder), Prototype (Cloneable shallow vs copy constructor vs serialization deep copy), BlockingQueue object pool (create vs reuse, dirty state, exhaustion, leak, 8 threads pool 3), thread-safe Logger (8 threads x 5000 logs). Numbers: unsynchronized lazy singleton me 2000 me se 1962 trials me ek se zyada instance, lekin ye inflated hai kyunki maine constructor me sleep lagaya tha race chaudi karne ko; synchronized aur DCL+volatile 0; unsynchronized logger me count 37147/38909/38501 (40000 chahiye) aur corrupted lines (3 run, har run alag); pool me 200 fresh Conn 1034 ms (har ek 5 ms sleep) vs pool(4) reuse 1 ms (setup ke 4x5 ms alag, meri timing me setup shamil nahi tha, ye mera bug); copy constructor 0.14 us vs serialization copy 85 us (ek JIT-warm run, andaza). Mere bug/mixed: DCL bina volatile ka failure is x86 VM par reproduce nahi hua (theory, verify karo); singleton ka enum/reflection claim sirf Java 21 par dekha; Cloneable ka clone() design vivaadit hai (rai, naapi nahi); pool timing me setup alag thi. Nahi chalaya: C++/Python/JS ke versions, Spring ya kisi DI container, ClassLoader se alag-alag singleton, distributed singleton, asli HttpRequest library, GoF ki kitaab ke har pattern, memory model ka formal proof. Sab outputs ek hi run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'wrench', title:'Builder — step-by-step construction, fluent interface, telescoping constructors',
  hook:`**Maine Java me Pizza do tareeke se banaya. Telescoping constructor (7 parameters): do boolean aadle-badle karke likhe to compile ho gaya aur extraCheese/glutenFree chupchaap ulat gaye. Builder me naam wale methods; build() ne "no gluten-free thick crust" aur "max 5 toppings" pakda; built Pizza ki list immutable; reused builder se pehla Pizza nahi badla (List.copyOf).**`,
  points:[
    `**Problem:** object ke bahut saare parameters, kai optional. Constructor 7 argument ka ho jaata hai.`,
    `**Telescoping constructor:** alag-alag parameters ke kai constructors ek ke upar ek. Padhna mushkil.`,
    `**Asli bug (mera test):** new Pizza0(..., true, false, 2) ki jagah (..., false, true, 2) likhna compile ho gaya; extra aur gluten-free ulat gaye. Same type ke arguments compiler nahi pakadta.`,
    `**Builder:** pehle ek helper builder me ek-ek setting naam se do, aakhir me build() se object lo. Jaise Subway me sandwich: bread, sauce, topping ek-ek karke.`,
    `**Fluent interface:** har setter this lauta deta hai: builder().size("LARGE").topping("OLIVE").build(). Padhne me seedha vakya.`,
    `**Defaults (asli):** size MEDIUM, crust THIN default rakhe; sirf jo badalna ho wahi bolo.`,
    `**Validation build() me (asli):** THICK + glutenFree par IllegalStateException, 6 toppings par "max 5 toppings". Galat object ban hi nahi paata.`,
    `**Immutable result (asli):** built Pizza ki toppings list par add karne par UnsupportedOperationException. Builder me list badal sakti hai, Pizza me nahi.`,
    `**Reused builder ka jaal (asli):** same builder se do build karne par pehla Pizza nahi badla kyunki List.copyOf se copy li. Copy na hoti to pehla bhi badal jaata.`,
    `**Naap (asli):** Pizza0 ke constructor me 7 parameters; builder me 8 methods. Builder zyada code hai; faayda sirf tab jab parameters zyada hon.`,
    `**Kab nahi:** 2-3 parameters ho to seedha constructor ya Java record kaafi. Meri rai.`,
    `**Judge:** Java 21 me mera Pizza; asli library (Lombok, etc.) nahi chalayi.`
  ],
  code:{demo:false,src:`Pizza p = Pizza.builder()
    .size("LARGE").topping("OLIVE").topping("CORN")
    .extraCheese().qty(2)
    .build();            // validation yahin

Pizza build() {
  if (qty < 1) throw new IllegalStateException("qty>=1");
  if (glutenFree && crust.equals("THICK"))
    throw new IllegalStateException("no gluten-free thick crust");
  return new Pizza(this);   // andar List.copyOf(toppings)
}`,note:NOTE},
  mistakes:[`Same type ke parameters ka order galat kar dena (telescoping me).`,`Builder ki mutable list seedha Pizza me de dena.`],
  quiz:[{q:'Telescoping constructor ka sabse bada khatra?',a:'Same type ke arguments aadle-badle likhna compile ho jaata hai.'},{q:'Validation kahan karni chahiye?',a:'build() me, taaki galat object bane hi nahi.'}],
  recap:`Builder naam wali settings, validation aur immutable result deta hai.`,
  can:[`Fluent Builder likh sakta/sakti hoon.`,`build() me validation laga sakta/sakti hoon.`] },
{ i:6, icon:'copy', title:'Prototype — clone objects, shallow vs deep copy',
  hook:`**Maine Java me Person clone kiya. Shallow clone() me copy ka addr.city badalne se original ka city Pune se Delhi ho gaya aur tags list me "new" aa gaya. Copy constructor wali deep copy me original Pune/[vip] bacha. Serialization deep copy bhi sahi, par ek JIT-warm run me 85 us vs 0.14 us per copy (andaza).**`,
  points:[
    `**Prototype:** naya object shuru se banane ke bajaye maujooda object ki copy lo. Jaise photocopy: asli kaagaz se naya kaagaz.`,
    `**Kab kaam ka:** object banana mehnga ho (bahut config) aur thoda badal ke naye chahiye.`,
    `**Java Cloneable (asli):** super.clone() field-by-field copy deta hai. Cloneable lagaye bina clone() par CloneNotSupportedException aaya.`,
    `**Shallow copy ka jaal (asli):** copy.addr aur copy.tags wahi purane objects ko dikhate hain. Copy badli to original bhi badla.`,
    `**Mere output (asli):** shallow: original city=Delhi, tags=[vip, new]. Deep (copy constructor): original city=Pune, tags=[vip].`,
    `**Deep copy ke tareeke:** copy constructor (saaf), clone me har mutable field ki alag copy, ya serialization (sab kuch Serializable hona chahiye).`,
    `**Serialization copy (asli):** original Pune raha, copy Delhi, alag object (==false). Par ek run me 85 us per copy vs copy constructor 0.14 us. Andaza, ek warm run.`,
    `**Array (asli):** 2D array ka clone() sirf upar ki parat copy karta hai; sh[0][0]=99 se original g[0][0] bhi 99.`,
    `**Immutable fields:** String, Integer jaisi immutable cheezen share karna theek hai, copy ki zaroorat nahi.`,
    `**clone() ki badnaami:** Effective Java jaisi kitabein copy constructor ya static factory behtar kehti hain. Ye meri padhi hui rai hai, verify karo.`,
    `**Prototype registry (theory):** pehle se bane prototype ek map me rakho aur zaroorat par copy karo. Maine ye nahi chalaya.`,
    `**Judge:** Java 21 ka chhota demo; timing ek run ki.`
  ],
  code:{demo:false,src:`// shallow
Person s = p.clone();      // addr aur tags wahi
s.addr.city = "Delhi";      // original bhi Delhi

// deep: copy constructor
Person(Person o) {
  name = o.name;
  addr = new Addr(o.addr);
  tags = new ArrayList<>(o.tags);
}
Person d = new Person(p);   // original surakshit`,note:NOTE},
  mistakes:[`Shallow clone ko poori copy maan lena.`,`Mutable field ki copy banaye bina clone() par bharosa karna.`],
  quiz:[{q:'Shallow copy me kya share hota hai?',a:'Andar ke mutable objects (reference).'},{q:'Mere run me saaf deep copy ka tareeka kaunsa tha?',a:'Copy constructor.'}],
  recap:`Prototype copy se object banata hai; shallow me andar ke objects share hote hain, deep me nahi.`,
  can:[`Shallow aur deep copy ka farq bata sakta/sakti hoon.`,`Copy constructor se deep copy likh sakta/sakti hoon.`] },
{ i:7, icon:'repeat', title:'Object pool pattern',
  hook:`**Maine Java me Conn (banane me 5 ms sleep) ka pool banaya. 200 fresh Conn: 1034 ms; pool(4) se 200 baar reuse: 1 ms, sirf 4 object bane. Bina reset ke agla borrower purani state (user=alice;) dekhta hai. 8 threads, pool 3: ek saath max 3. Mera bug: meri timing me pool ka setup shamil nahi tha.**`,
  points:[
    `**Pool:** mehnge object pehle se bana ke rakho; maango, use karo, wapas karo. Jaise library ki kitaab: ek baar kharidi, kai log padhte hain.`,
    `**Kab:** banana mehnga (DB connection, thread). Sasti cheez (chhota String) ka pool bekaar.`,
    `**Fayda (asli):** 200 fresh Conn 1034 ms; pool(4) reuse 1 ms aur sirf 4 object bane. Dhyaan: 1 ms me pool ke 4x5 ms ka setup shamil nahi, ye mera timing bug tha.`,
    `**Banaya kaise:** BlockingQueue; take() se lo, wapas add(). Khaali ho to take() intezaar karta hai.`,
    `**Dirty state (asli):** wapas karte waqt reset na kiya to agle ko user=alice; dikha. Reset karke wapas karo.`,
    `**Exhaustion (asli):** pool ke 2 object lete hi teesre ne 100 ms intezaar kiya aur null mila (poll with timeout). Aise me timeout rakho, hamesha ke liye mat atko.`,
    `**Leak (asli):** do object lekar wapas nahi kiye to available=0. try/finally me hamesha wapas karo.`,
    `**Concurrency (asli):** 8 threads, 40 tasks, pool 3: ek saath max 3 chale. Pool se limit bhi lagti hai.`,
    `**Asli duniya (theory):** connection pool (jaise HikariCP) aur thread pool yahi idea hain. Maine HikariCP nahi chalaya.`,
    `**Nuksaan:** object ki state ka dhyaan, leak ka khatra, aur aajkal JVM chhote object par bahut tez hai, to purani sochi hui "pool se tez" baat chhote object par ulti ho sakti hai (maine maapa nahi).`,
    `**Sahi size:** bahut chhota = log atke; bahut bada = memory waste. Load se tay karo (maine tay nahi kiya).`,
    `**Judge:** Java 21 ka mera chhota demo; sleep se banaya kharcha nakli hai.`
  ],
  code:{demo:false,src:`class Pool {
  final BlockingQueue<Conn> q;
  Pool(int n) { q = new ArrayBlockingQueue<>(n); for (int i=0;i<n;i++) q.add(new Conn()); }
  Conn take() throws InterruptedException { return q.take(); }
  void give(Conn c) { c.reset(); q.add(c); }   // reset zaroori
}
Conn c = pool.take();
try { /* use c */ } finally { pool.give(c); }`,note:NOTE},
  mistakes:[`Wapas karne se pehle state reset na karna.`,`finally me wapas na karna (leak).`],
  quiz:[{q:'Pool kis cheez ke liye theek hai?',a:'Mehnge-to-banane wale objects (connection, thread).'},{q:'Pool khaali ho to kya karein?',a:'Timeout ke saath intezaar, hamesha ke liye nahi.'}],
  recap:`Pool banane ka kharcha ek baar leta hai; reset, timeout aur wapas karna yaad rakho.`,
  can:[`BlockingQueue pool likh sakta/sakti hoon.`,`Dirty state aur leak ke khatre bata sakta/sakti hoon.`] },
{ i:8, icon:'compass', title:'Choosing between creational patterns',
  hook:`Theory-aur-meri-rai page. **Pichhle pages ke mere Java experiments ke aadhar par ek chhoti nirnay talika: Singleton (ek hi, par DI behtar), Factory (type baad me badhega), Abstract Factory (related objects ka family), Builder (bahut optional parameters), Prototype (copy sasti), Pool (banana mehnga). Ye meri rai hai, naapi hui cheez nahi.**`,
  points:[
    `**Pehla sawal:** problem kya hai? Object banane me kaunsa dard hai.`,
    `**Naya type baar-baar judta hai:** Factory (registry ya Factory Method). Mere demo me Slack bina factory chhue juda.`,
    `**Related objects ka set badalna hai (prod/fake):** Abstract Factory.`,
    `**Constructor me bahut parameters, kai optional:** Builder. Mere test me aadle-badle boolean sirf Builder me nahi hue.`,
    `**Naya banana mehnga par copy sasti:** Prototype. Par pehle dekho kya sach me mehnga hai.`,
    `**Banana mehnga aur baar-baar chahiye:** Object pool (connection, thread).`,
    `**Sach me ek hi chahiye:** Singleton, par pehle DI socho. Test ka dard mere experiment me dikha.`,
    `**Kuch nahi chahiye:** do-teen parameter, ek type ho to seedha new ya record. Sabse behtar kabhi-kabhi koi pattern nahi.`,
    `**Mix:** Builder ke andar Factory, ya Factory se aaya object pool se; patterns saath chalte hain.`,
    `**Tarika (meri rai):** pehle seedha code likho, jahan dard dikhe wahin pattern lagao. Pehle se mat lagao.`,
    `**Talika (meri rai):** dard -> pattern: naya type -> Factory; family -> Abstract Factory; parameters -> Builder; copy -> Prototype; mehnga -> Pool; global -> DI/Singleton.`,
    `**Judge:** theory aur meri rai; kuch naya run nahi kiya.`
  ],
  code:{demo:false,src:`Dard                                   Pattern
naya type baar-baar judta hai          Factory (registry/Factory Method)
related objects ka set badalna         Abstract Factory
7 parameters, kai optional             Builder
copy sasti, naya mehnga                Prototype
banana mehnga, baar-baar chahiye       Object pool
sach me ek hi, global                  DI pehle, phir Singleton`,note:NOTE},
  mistakes:[`Pattern pehle chun lena aur problem baad me dhoondhna.`,`Singleton ko har global ke liye chalu rakhna.`],
  quiz:[{q:'7 parameters, kai optional hon to kaunsa pattern?',a:'Builder.'},{q:'Related objects ka set (prod/fake) badalne ke liye?',a:'Abstract Factory.'}],
  recap:`Pehle dard dekho, phir pattern chuno; kabhi pattern ki zaroorat hi nahi.`,
  can:[`Dard se pattern chun sakta/sakti hoon.`,`Seedha code kab behtar hai bata sakta/sakti hoon.`] },
{ i:9, icon:'lock', title:'Practice: implement a thread-safe Singleton Logger',
  hook:`Practice page; asli judge nahi chalaya. **Maine DCL + volatile Logger banaya: 8 threads x 5000 logs, 3 run me instances made=1, count=40000, 40000 poori lines intact. Bina synchronization wale logger me 3 run me count 37147/38909/38501 aur kai kharab lines (har run alag).**`,
  points:[
    `**Goal:** ek thread-safe Singleton Logger likho aur 8 threads se test karo.`,
    `**Step 1:** private constructor, static volatile instance, DCL se get().`,
    `**Step 2:** log() me synchronized (ek hi line ek saath likhi jaye) aur count rakho.`,
    `**Step 3 (test):** 8 threads, har thread 5000 log. Sabke Logger references ek hi hone chahiye (IdentityHashMap se dekha).`,
    `**Result (asli, 3 run):** instances made=1, distinct refs=1, count=40000, lines=40000, sab lines intact.`,
    `**Bina lock wala logger (asli):** count 37147, 38909, 38501 (40000 chahiye) aur kharab lines (1852, 5008, 1462). Har run alag, race hai.`,
    `**Kharab line kya:** do threads ke append aapas me mil gaye ya ek line ka hissa gum; maine har line ko regex se check kiya.`,
    `**Seekha:** singleton hone se thread-safe nahi hota; instance ek hai par uski state ko lock chahiye.`,
    `**Behtar vikalp:** enum ya holder idiom se instance, aur andar thread-safe writer (jaise queue + ek writer thread). Maine ye nahi banaya.`,
    `**Khud badhao:** log levels, file me likhna, timestamp, flush. Maine file I/O nahi chalayi.`,
    `**Edge:** reflection ya serialization se doosra Logger (pehle page ka experiment); enum isse bachata hai.`,
    `**Judge:** asli judge nahi chala; khud 3 baar chalao, count 40000 hona chahiye.`
  ],
  code:{demo:false,src:`final class Logger {
  private static volatile Logger inst;
  private final StringBuilder out = new StringBuilder();
  private int count;
  private Logger() {}
  static Logger get() {
    Logger l = inst;
    if (l == null) { synchronized (Logger.class) { l = inst; if (l == null) inst = l = new Logger(); } }
    return l;
  }
  synchronized void log(String m) { out.append(m).append('\\n'); count++; }
}`,note:NOTE},
  mistakes:[`Instance ko safe banakar log() ko lock na dena.`,`Ek run dekhkar thread-safe maan lena.`],
  quiz:[{q:'Mere unsafe logger me 3 run ke count kya the?',a:'37147, 38909, 38501 (40000 chahiye).'},{q:'Sirf singleton thread-safety kyun nahi deta?',a:'Instance ek hai par uski state par lock alag se chahiye.'}],
  recap:`Singleton Logger ke instance aur log() dono ko thread-safe rakho; test 8 threads se.`,
  can:[`Thread-safe Logger likh sakta/sakti hoon.`,`Race ko test se dikha sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

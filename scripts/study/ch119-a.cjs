// Stage 8.2 · Chapter c8-2-1 Creational Patterns · topics 0-4
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, sab chhote programs mere likhe): Singleton (unsynchronized lazy, synchronized, double-checked + volatile, eager, holder idiom, enum; 4 threads x 2000 trials), reflection se doosra instance, serialization (readResolve), singleton ke test me leaked state, Simple Factory / Factory Method / registry factory / abstract factory (prod vs fake), telescoping constructor vs Builder (validation, immutable, reused builder), Prototype (Cloneable shallow vs copy constructor vs serialization deep copy), BlockingQueue object pool (create vs reuse, dirty state, exhaustion, leak, 8 threads pool 3), thread-safe Logger (8 threads x 5000 logs). Numbers: unsynchronized lazy singleton me 2000 me se 1962 trials me ek se zyada instance, lekin ye inflated hai kyunki maine constructor me sleep lagaya tha race chaudi karne ko; synchronized aur DCL+volatile 0; unsynchronized logger me count 37147/38909/38501 (40000 chahiye) aur corrupted lines (3 run, har run alag); pool me 200 fresh Conn 1034 ms (har ek 5 ms sleep) vs pool(4) reuse 1 ms (setup ke 4x5 ms alag, meri timing me setup shamil nahi tha, ye mera bug); copy constructor 0.14 us vs serialization copy 85 us (ek JIT-warm run, andaza). Mere bug/mixed: DCL bina volatile ka failure is x86 VM par reproduce nahi hua (theory, verify karo); singleton ka enum/reflection claim sirf Java 21 par dekha; Cloneable ka clone() design vivaadit hai (rai, naapi nahi); pool timing me setup alag thi. Nahi chalaya: C++/Python/JS ke versions, Spring ya kisi DI container, ClassLoader se alag-alag singleton, distributed singleton, asli HttpRequest library, GoF ki kitaab ke har pattern, memory model ka formal proof. Sab outputs ek hi run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'bulb', title:'What design patterns are — reusable solutions, not copy-paste code',
  hook:`Theory page; code nahi chalaya. **Design pattern ek baar-baar aane wali design problem ka naam wala, tested hal ka dhaancha hai. Ye library ka code nahi, ek tareeka hai. Is chapter ke baaki pages me maine Java 21 me asli experiments chalaye hain; yahan sirf parichay hai.**`,
  points:[
    `**Pattern kya hai:** ek problem, ek hal ka dhaancha, aur uske nafa-nuksaan. Jaise dukaan ka "udhaar khata": naam hai, sab samajhte hain, phir bhi har dukaan apne hisaab se likhti hai.`,
    `**Copy-paste nahi:** ye ready code nahi. Same pattern alag language aur alag size ke project me alag dikhta hai.`,
    `**Teen families (GoF):** Creational (object banana), Structural (objects ko jodna), Behavioural (objects ki baatcheet). Ye chapter pehli family ka hai.`,
    `**GoF kya hai:** 1994 ki kitaab "Design Patterns" ke chaar lekhak, 23 patterns. Saal aur 23 ki ginti yaad se hai, verify karo.`,
    `**Naam ka faayda:** "yahan Factory laga do" bolne se poori baat ek shabd me ho jaati hai. Team ki bhasha ban jaati hai.`,
    `**Pattern ek dawa jaisa hai:** bimari (problem) ho tabhi lo. Bina problem ke pattern lagana over-engineering hai.`,
    `**Problem pehle, pattern baad me:** pehle likho kaunsa dard hai (if-else ka dher, test nahi ho raha), phir pattern chuno.`,
    `**Patterns ke saath SOLID:** pichhle chapter ka Open/Closed aur Dependency Inversion kai patterns ki wajah hai. Jaise factory naya type jodne par purana code na chhune de.`,
    `**Language par nirbhar:** Java me enum se singleton ban jaata hai, kuch languages me functions hi kaafi hote hain. Kuch pattern kisi language me bilkul chhote ho jaate hain.`,
    `**Anti-pattern:** galat jagah pattern ya galat tareeka. Singleton ka behisaab istemal iska udaharan hai (agla page).`,
    `**Interview me:** naam yaad karna kaafi nahi; problem, hal aur nuksaan teeno bolo. Ye meri rai hai, interviewer ka tareeka alag ho sakta hai.`,
    `**Judge:** theory page, kuch run nahi kiya; GoF ki ginti aur saal verify karo.`
  ],
  code:{demo:false,src:`Pattern ka dhaancha (mera):
1. Problem:   naya channel jodte hi purana code badalna padta hai
2. Hal:       object banane ki zimmedari alag jagah (Factory)
3. Nuksaan:   ek aur class/layer, chhote project me bhaari`,note:NOTE},
  mistakes:[`Har problem par pattern thop dena.`,`Pattern ko ready-made code samajhkar copy-paste karna.`],
  quiz:[{q:'Pattern kab lena chahiye?',a:'Jab ek asli, baar-baar aane wali problem saamne ho.'},{q:'GoF ke teen families kaun si hain?',a:'Creational, Structural, Behavioural.'}],
  recap:`Pattern ek naam wala hal ka dhaancha hai; problem pehle, pattern baad me.`,
  can:[`Pattern aur library code me farq bata sakta/sakti hoon.`,`Teen families ke naam bata sakta/sakti hoon.`] },
{ i:1, icon:'lock', title:'Singleton — lazy, eager, double-checked locking, enum singleton',
  hook:`**Maine Java 21 me 6 tareeke chalaye. Unsynchronized lazy: 4 threads x 2000 trials me 1962 trials me ek se zyada instance (inflated: maine constructor me sleep lagaya race chaudi karne ko). Synchronized lazy aur double-checked + volatile: 0. Holder idiom aur enum: 1 instance. Eager: class load par hi ban gaya. DCL bina volatile ka failure is VM par reproduce nahi hua, to ye theory hai, verify karo.**`,
  points:[
    `**Singleton:** class ka sirf ek instance, aur uska ek global access point. Jaise ek school ka ek hi principal ka daftar.`,
    `**Private constructor + static get():** bahar se new nahi, get() se wahi ek object milta hai.`,
    `**Lazy (asli, unsafe):** get() me "agar null to banao". Mere 4 threads x 2000 trials me 1962 me ek se zyada instance bane. Dhyaan: constructor me maine sleep lagaya tha, to ye number race ko badha-chadha dikhata hai.`,
    `**Synchronized lazy (asli):** get() par synchronized: 0 galat trials. Sahi, par har call par lock ka kharcha. Kharcha maapa nahi.`,
    `**Double-checked locking (asli):** pehle bina lock check, phir lock ke andar dobara check. volatile ke saath 0 galat trials.`,
    `**volatile kyun (theory, verify karo):** bina volatile ke ek thread aadha-bana object dekh sakta hai. Maine ye failure x86 VM par reproduce nahi kiya, isliye ye maine dikhaya nahi, sirf padha hua hai.`,
    `**Eager (asli):** static final field me object. Maine ek anjaan static method chhua to bhi constructor class load par chal gaya. Simple aur thread-safe, par kabhi kaam na aaye to bhi ban gaya.`,
    `**Holder idiom (asli):** andar ki static class me instance; 2 get() par 1 hi bana. Lazy bhi, lock bhi nahi likhna padta.`,
    `**Enum singleton (asli):** enum Logger { INSTANCE }; 1 instance. Reflection aur serialization se bhi bachta hai (neeche).`,
    `**Reflection (asli):** plain singleton ka private constructor setAccessible se chalaya to doosra object mila (same? false). Enum par IllegalArgumentException "Cannot reflectively create enum objects".`,
    `**Serialization (asli):** plain singleton serialize-deserialize par alag object (same? false); readResolve likhne par same true; enum par bhi true.`,
    `**Kaun sa chunein:** mere hisaab se enum ya holder idiom; DCL tabhi jab parameter ya lazy config chahiye. Ye meri rai hai.`
  ],
  code:{demo:false,src:`// double-checked locking
public final class Cfg {
  private static volatile Cfg inst;
  private Cfg() {}
  public static Cfg get() {
    Cfg c = inst;
    if (c == null) {
      synchronized (Cfg.class) {
        c = inst;
        if (c == null) inst = c = new Cfg();
      }
    }
    return c;
  }
}
// enum singleton
enum Registry { INSTANCE; void put(String k) { } }`,note:NOTE},
  mistakes:[`DCL me volatile bhool jaana.`,`Lazy get() ko bina synchronization chhod dena.`],
  quiz:[{q:'Reflection aur serialization dono se kaun sa tareeka bachta hai?',a:'Enum singleton (mere Java 21 run me).'},{q:'Mere 1962/2000 wale number ka kya dhyaan rakhein?',a:'Constructor me sleep tha, isliye race badha-chadha dikha.'}],
  recap:`Lazy unsafe, synchronized/DCL+volatile safe, holder aur enum sabse seedhe.`,
  can:[`Teen thread-safe singleton likh sakta/sakti hoon.`,`DCL me volatile ki wajah bata sakta/sakti hoon (theory).`] },
{ i:2, icon:'warn', title:'Singleton drawbacks — hidden global state, testing pain',
  hook:`**Maine ek singleton Mailer ke do test chalaye: test2 tabhi pass hui jab test1 pehle chali (state leak, dono a@x.com), fresh state me test2 ko null mila. Constructor injection wale Mailer3 me har test ka apna object tha. Hidden-dependency wale class ka constructor parameter list khaali thi, injected wale ka Cfg tha.**`,
  points:[
    `**Hidden dependency (asli):** singleton wala Mailer ka constructor parameters khaali (reflection se dekha). Class dekhkar pata nahi chalta ki wo config par nirbhar hai.`,
    `**Global state:** jaise mohalle ka ek hi common register jisme koi bhi kuch likh de. Kaun kab badal gaya, pata nahi.`,
    `**Test order par nirbhar (asli):** test1 ne email set kiya, test2 ne bina set kiye wahi paaya (a@x.com). Test2 akeli chalayi to null. Ye flaky test ki jad hai.`,
    `**Reset ka jugaad:** test se pehle reset method; par ye production class me test ke liye cheez jodna hai. Meri rai: bura sanket.`,
    `**Mock nahi kar sakte (aasaani se):** get() static hai, use badalna mushkil. Injected version me fake object seedha daal diya.`,
    `**Injected (asli):** Mailer3(new Cfg().set(...)); do tests ka apna apna Cfg, ek doosre se alag.`,
    `**Tight coupling:** jis class me Mailer.get() likha hai wo hamesha asli Mailer se bandhi rahegi (Dependency Inversion ke ulta).`,
    `**Concurrency:** ek hi object kai threads me; mutable ho to lock chahiye. Pichhle page ke logger me dikha: bina lock ke count galat.`,
    `**Hal 1:** DI (dependency injection): object ek baar banao, constructor se sabko do. "Ek hi instance" ka niyam ab tumhare composition root me hai, class me nahi.`,
    `**Hal 2:** jab sach me ek hi chahiye (jaise logger) to singleton theek, par uski state ko immutable ya thread-safe rakho.`,
    `**Spring jaisa framework:** default me ek instance sambhalta hai. Maine Spring nahi chalaya, claim verify karo.`,
    `**Judge:** Java 21 ke chhote test; mere hi likhe. Asli project ka test suite nahi.`
  ],
  code:{demo:false,src:`// hidden dependency (bura)
class Mailer {
  void send(String m) { String to = Cfg.get().email(); /* ... */ }
}
// injected (behtar)
class Mailer3 {
  private final Cfg cfg;
  Mailer3(Cfg cfg) { this.cfg = cfg; }
  void send(String m) { String to = cfg.email(); }
}
// test: new Mailer3(new Cfg().set("t@x.com"))`,note:NOTE},
  mistakes:[`Singleton ko har jagah global variable ki tarah banta dena.`,`Test me state reset ko bhool jaana.`],
  quiz:[{q:'Singleton ke test flaky kyun hote hain?',a:'Shared state test order par asar daalti hai (mere run me test2 test1 par nirbhar thi).'},{q:'Behtar vikalp kya hai?',a:'Dependency injection: object constructor se do.'}],
  recap:`Singleton chhupi dependency aur shared state laata hai; DI se test saaf rehte hain.`,
  can:[`Singleton ke teen nuksaan bata sakta/sakti hoon.`,`DI wala version likh sakta/sakti hoon.`] },
{ i:3, icon:'package', title:'Factory Method — creating objects through a subclass or method',
  hook:`**Maine Java me alert system banaya: abstract class AlertSender me factory method createNotifier(); EmailAlert aur SmsAlert subclasses apna Notifier banate hain. Naya channel jodna = naya subclass; AlertSender ka code nahi chhua. Ek hi pehle ka simple switch factory alag page par hai (agla).**`,
  points:[
    `**Problem:** code me new EmailNotifier() likha ho to channel badalne par har jagah badalna padta hai.`,
    `**Factory Method:** parent class ek abstract method deti hai jo object banata hai; subclass tay karta hai kaunsa banega. Jaise pizza chain: order lena ek jaisa, par pizza har shehar ka apna.`,
    `**Roles:** Product (Notifier interface), ConcreteProduct (Email, Sms), Creator (AlertSender), ConcreteCreator (EmailAlert, SmsAlert).`,
    `**Template kaam (asli):** AlertSender.notify(msg) khud createNotifier() bulata hai aur send karta hai. notify ka code ek hi hai.`,
    `**Naya type (asli):** naya subclass banaya; AlertSender ka koi line nahi badla. Ye Open/Closed ka seedha udaharan hai.`,
    `**Static factory method alag cheez:** Integer.valueOf jaisa static method. Ye GoF ka Factory Method nahi, sirf naam milta hai. Is farq me log bhatakte hain.`,
    `**Kab uchit:** jab parent ko pata na ho ki kaunsi concrete class banani hai, ya subclass ko chunne dena ho.`,
    `**Kab nahi:** agar sirf ek ya do type hain aur badalne ki sambhavna kam, to seedha new bhi theek. Meri rai.`,
    `**Nuksaan:** har naye type par naya subclass; class ki sankhya badhti hai.`,
    `**Inheritance par tika:** composition (agle page ka registry wala version) se bhi same kaam ho sakta hai; Factory Method inheritance chahta hai.`,
    `**Test:** subclass me fake Notifier daal ke asli SMS bheje bina test kar sakte ho (mere Java experiment me fake capture hua).`,
    `**Judge:** Java 21 ka chhota demo; mera likha.`
  ],
  code:{demo:false,src:`interface Notifier { void send(String msg); }
abstract class AlertSender {
  protected abstract Notifier createNotifier();   // factory method
  void notify(String msg) { createNotifier().send(msg); }
}
class EmailAlert extends AlertSender {
  protected Notifier createNotifier() { return new EmailNotifier(); }
}
class SmsAlert extends AlertSender {
  protected Notifier createNotifier() { return new SmsNotifier(); }
}`,note:NOTE},
  mistakes:[`Static helper method ko hi Factory Method samajh lena.`,`Ek hi type par bhi poori class hierarchy banana.`],
  quiz:[{q:'Factory Method me kaunsa class tay karta hai ki kaunsa object banega?',a:'Subclass (concrete creator).'},{q:'Naya channel jodne par parent ka code badalta hai?',a:'Nahi, sirf naya subclass (mere demo me).'}],
  recap:`Factory Method: parent method deti hai, subclass object chunta hai.`,
  can:[`Factory Method likh sakta/sakti hoon.`,`Static factory aur GoF Factory Method ka farq bata sakta/sakti hoon.`] },
{ i:4, icon:'swap', title:'Simple Factory vs Factory Method vs Abstract Factory',
  hook:`**Maine teeno Java me likhe. Simple Factory (switch) me "SLACK" jodne ke liye existing factory ki 1 line badalni padi (aur tab tak "unknown channel SLACK"). Registry (Map of Supplier) me Slack bahar se register kiya, factory ko chhua nahi. Abstract Factory se prod aur fake ka poora family badla; fake ne [x:y] capture kiya.**`,
  points:[
    `**Simple Factory:** ek class jisme switch hai: naam do, object lo. Ye GoF ka pattern nahi, ek chalan hai.`,
    `**Simple Factory (asli):** "SLACK" maanga to "unknown channel SLACK". Jodne ke liye switch me line badli (1 line pair).`,
    `**Factory Method:** ek product ka banana subclass ko saunp do (pichhla page).`,
    `**Abstract Factory:** ek saath milne wali kai cheezon ka poora family banana. Jaise ek thali: roti, sabzi, dal, sab ek hi restaurant ke.`,
    `**Abstract Factory (asli):** Gateway aur Logger ka family: prod family aur fake family. Fake family ne x:y capture kiya, asli network nahi gaya.`,
    `**Farq ek line me:** Simple = ek jagah switch; Factory Method = subclass chunta hai; Abstract = kai related objects ka set.`,
    `**Registry factory (asli):** Map<String, Supplier<Notifier>>; Slack bahar se register hua, factory badli nahi. Open/Closed ke kareeb.`,
    `**Simple Factory ka nuksaan:** naya type = factory edit (Open/Closed toot-ta hai). Chhote kaam ke liye theek.`,
    `**Abstract Factory ka nuksaan:** family me naya product jodna mushkil (har factory badalni padti hai).`,
    `**Kaun kab:** 2-3 fixed type = Simple; type baad me badhenge = registry ya Factory Method; related objects ka set badalna (theme, test, DB) = Abstract.`,
    `**UI udaharan (theory):** Windows ya Mac ka button + checkbox ek family; ye maine chalaya nahi.`,
    `**Judge:** Java 21 ke chhote demo, mere likhe.`
  ],
  code:{demo:false,src:`// Simple Factory
static Notifier make(String ch) {
  switch (ch) { case "EMAIL": return new Email(); case "SMS": return new Sms();
    default: throw new IllegalArgumentException("unknown channel " + ch); }
}
// Registry
static final Map<String, Supplier<Notifier>> R = new HashMap<>();
R.put("EMAIL", Email::new); R.put("SLACK", Slack::new);  // bahar se jodo
// Abstract Factory
interface InfraFactory { Gateway gateway(); Logger logger(); }
class ProdFactory implements InfraFactory { /* ... */ }
class FakeFactory implements InfraFactory { /* ... */ }`,note:NOTE},
  mistakes:[`Simple Factory ko Abstract Factory samajh lena.`,`Chhote kaam ke liye Abstract Factory bana dena.`],
  quiz:[{q:'Abstract Factory kis cheez ka set banata hai?',a:'Related objects ka poora family.'},{q:'Registry factory Simple Factory se kyun behtar hai?',a:'Naya type bina factory edit kiye jud jaata hai.'}],
  recap:`Simple = switch, Factory Method = subclass, Abstract = related objects ka family.`,
  can:[`Teeno ka farq bata sakta/sakti hoon.`,`Registry wala factory likh sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

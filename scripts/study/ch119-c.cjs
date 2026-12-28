// Stage 8.2 · Chapter c8-2-1 Creational Patterns · topics 10-14
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, sab chhote programs mere likhe): Singleton (unsynchronized lazy, synchronized, double-checked + volatile, eager, holder idiom, enum; 4 threads x 2000 trials), reflection se doosra instance, serialization (readResolve), singleton ke test me leaked state, Simple Factory / Factory Method / registry factory / abstract factory (prod vs fake), telescoping constructor vs Builder (validation, immutable, reused builder), Prototype (Cloneable shallow vs copy constructor vs serialization deep copy), BlockingQueue object pool (create vs reuse, dirty state, exhaustion, leak, 8 threads pool 3), thread-safe Logger (8 threads x 5000 logs). Numbers: unsynchronized lazy singleton me 2000 me se 1962 trials me ek se zyada instance, lekin ye inflated hai kyunki maine constructor me sleep lagaya tha race chaudi karne ko; synchronized aur DCL+volatile 0; unsynchronized logger me count 37147/38909/38501 (40000 chahiye) aur corrupted lines (3 run, har run alag); pool me 200 fresh Conn 1034 ms (har ek 5 ms sleep) vs pool(4) reuse 1 ms (setup ke 4x5 ms alag, meri timing me setup shamil nahi tha, ye mera bug); copy constructor 0.14 us vs serialization copy 85 us (ek JIT-warm run, andaza). Mere bug/mixed: DCL bina volatile ka failure is x86 VM par reproduce nahi hua (theory, verify karo); singleton ka enum/reflection claim sirf Java 21 par dekha; Cloneable ka clone() design vivaadit hai (rai, naapi nahi); pool timing me setup alag thi. Nahi chalaya: C++/Python/JS ke versions, Spring ya kisi DI container, ClassLoader se alag-alag singleton, distributed singleton, asli HttpRequest library, GoF ki kitaab ke har pattern, memory model ka formal proof. Sab outputs ek hi run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'package', title:'Practice: build a NotificationFactory (Email, SMS, Push) following Open/Closed',
  hook:`Practice page; asli judge nahi chalaya. **Maine Java me NotificationFactory ka registry version chalaya: Email, Sms, Push register; Slack bahar se register kiya to factory ka code nahi badla. Switch wale version me SLACK ke liye 1 line pair badli (tab tak "unknown channel SLACK"). Asli email/SMS nahi bheje, sirf print.**`,
  points:[
    `**Goal:** Email, SMS, Push ke liye factory jo Open/Closed maane (naya channel jodo, factory mat chhuo).`,
    `**Step 1:** interface Notifier { void send(String to, String msg); }`,
    `**Step 2:** Email, Sms, Push classes; har ek bas print karti hai (asli bhejna nahi).`,
    `**Step 3 (switch version, asli):** switch me teen case. SLACK maanga to "unknown channel SLACK".`,
    `**Step 4 (registry, asli):** Map<String, Supplier<Notifier>> me register("EMAIL", Email::new) waghera.`,
    `**Step 5 (OCP test, asli):** Slack class factory ke bahar banai aur register ki; factory file ka ek bhi line nahi badla, SLACK chal gaya.`,
    `**Unknown channel:** registry me nahi mila to saaf IllegalArgumentException, null nahi.`,
    `**Duplicate register:** do baar same naam; mera tareeka: pehle wala rakho ya error do. Faisla tumhara.`,
    `**Test:** register me fake Notifier daalo, asli network ke bina verify karo.`,
    `**Khud badhao:** priority channel, retry, multi-channel send, config file se channels.`,
    `**Seekha:** registry se naya type jodna factory edit nahi; par registration kahin to likhni padti hai (startup me).`,
    `**Judge:** asli judge nahi chala; khud ek naya channel jodkar check karo ki factory ki file nahi badli.`
  ],
  code:{demo:false,src:`class NotifierFactory {
  private static final Map<String, Supplier<Notifier>> R = new HashMap<>();
  static void register(String name, Supplier<Notifier> s) { R.put(name, s); }
  static Notifier of(String name) {
    Supplier<Notifier> s = R.get(name);
    if (s == null) throw new IllegalArgumentException("unknown channel " + name);
    return s.get();
  }
}
// startup
NotifierFactory.register("EMAIL", Email::new);
NotifierFactory.register("SLACK", Slack::new);   // factory file same`,note:NOTE},
  mistakes:[`Factory me switch badhate jaana aur OCP ka daava karna.`,`Unknown naam par null lauta dena.`],
  quiz:[{q:'Registry se naya channel jodne par kya badalta hai?',a:'Sirf ek register line, factory ka code nahi.'},{q:'Unknown channel par kya karein?',a:'Saaf exception, null nahi.'}],
  recap:`Registry factory naya type bina factory edit kiye jodta hai.`,
  can:[`Open/Closed factory likh sakta/sakti hoon.`,`Fake Notifier se test likh sakta/sakti hoon.`] },
{ i:11, icon:'wrench', title:'Practice: write a Builder for an HttpRequest or Pizza object',
  hook:`Practice page; asli judge nahi chalaya. **Maine Pizza Builder Java me banaya aur chalaya: defaults, fluent setters, build() validation (THICK + glutenFree, 6 toppings, qty<1), immutable toppings list, reused builder me pehla Pizza surakshit. HttpRequest wala version maine likha nahi, sirf dhaancha dikhaya; asli HTTP call nahi.**`,
  points:[
    `**Goal:** Builder likho jisme required aur optional fields alag hon.`,
    `**Step 1:** private constructor Pizza(Builder b) jo builder se fields copy kare; fields final.`,
    `**Step 2:** static nested class Builder; defaults (size MEDIUM, crust THIN, qty 1).`,
    `**Step 3:** har setter this lautaye (fluent).`,
    `**Step 4 (build, asli):** qty<1, 6 toppings, THICK+glutenFree par IllegalStateException; sab teeno mere test me pakde gaye.`,
    `**Step 5 (copy, asli):** toppings List.copyOf; built Pizza par add UnsupportedOperationException; same builder se do build, pehla nahi badla.`,
    `**HttpRequest ka dhaancha (maine nahi chalaya):** required: method aur url; optional: header, body, timeout; build() me GET ke saath body ko roko.`,
    `**Required ko kaise:** Builder ke constructor me required lo (Pizza.builder(url)), optional setter se. Is tarah required bhoola nahi ja sakta.`,
    `**Galti pakadne ka test:** teeno invalid combo ka test likho; sirf happy path kaafi nahi.`,
    `**Khud badhao:** toBuilder() (copy se naya builder), equals/hashCode, record ke saath compare.`,
    `**Seekha:** Builder ka asli faayda validation aur naam wale arguments hai, sirf lamba code nahi.`,
    `**Judge:** asli judge nahi chala; teen invalid combo ke test khud chalao.`
  ],
  code:{demo:false,src:`class HttpRequest {
  final String method, url; final Map<String,String> headers; final int timeoutMs;
  private HttpRequest(B b) { method=b.method; url=b.url; headers=Map.copyOf(b.headers); timeoutMs=b.timeoutMs; }
  static B builder(String method, String url) { return new B(method, url); }
  static class B {
    final String method, url; final Map<String,String> headers = new HashMap<>(); int timeoutMs = 5000;
    B(String m, String u) { method = m; url = u; }
    B header(String k, String v) { headers.put(k, v); return this; }
    B timeout(int ms) { timeoutMs = ms; return this; }
    HttpRequest build() { if (timeoutMs <= 0) throw new IllegalStateException("timeout"); return new HttpRequest(this); }
  }
}`,note:NOTE},
  mistakes:[`Sirf happy path ka test likhna.`,`Builder ki mutable collection seedha object me de dena.`],
  quiz:[{q:'Required field ko bhoolne se kaise bachayein?',a:'Builder ke constructor me hi required lo.'},{q:'Mere test me kaunse teen invalid combo pakde gaye?',a:'qty<1, 6 toppings, THICK+glutenFree.'}],
  recap:`Builder: required constructor me, optional setter se, validation build() me, collections ki copy.`,
  can:[`Pizza ya HttpRequest ka Builder likh sakta/sakti hoon.`,`Invalid combo ke test likh sakta/sakti hoon.`] },
{ i:12, icon:'help', title:'Interview: Implement a thread-safe Singleton and explain the options',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere Java 21 run: unsynchronized lazy (inflated race) 1962/2000 galat; synchronized aur DCL+volatile 0; holder aur enum 1 instance; enum par reflection ne IllegalArgumentException di; plain singleton serialization se alag object (readResolve se same). DCL bina volatile ka failure maine reproduce nahi kiya.**`,
  points:[
    `**Sawal ka matlab:** interviewer dekhta hai ki tum race condition samajhte ho, sirf code nahi ratte.`,
    `**Mera jawab ka kram:** pehle define (ek instance, global access), phir unsafe lazy, phir fixes, phir mera pasand.`,
    `**1. Unsafe lazy:** if null to banao; do thread ek saath dono ban sakte hain. Mere test me 1962/2000 (sleep se badha hua).`,
    `**2. Synchronized method:** safe, par har call par lock.`,
    `**3. DCL + volatile:** pehle bina lock check, phir lock me dobara. volatile isliye ki aadha-bana object na dikhe (theory, mera VM par reproduce nahi hua).`,
    `**4. Eager:** static final; simple, par kabhi use na ho to bhi ban gaya (mere run me class load par bana).`,
    `**5. Holder idiom:** andar ki class me instance, lazy aur bina lock.`,
    `**6. Enum:** sabse chhota aur reflection/serialization se surakshit (mere run me).`,
    `**Mera chunav:** enum ya holder; DCL tabhi jab parameter chahiye. Phir bolo ki test ke liye DI behtar hai (pichhle pages ka anubhav).`,
    `**Follow-up jo puchh sakte hain:** volatile kyun, reflection se kaise toote, serialization, multiple classloader, test kaise karein.`,
    `**Galtiyan jo log karte hain:** volatile bhoolna, synchronized poore method par bina soche, enum ka naam na lena.`,
    `**Judge:** interview ka koi asli maap nahi; ye mera tareeka hai, aur Java 21 par chhote run ke aadhar par.`
  ],
  code:{demo:false,src:`// 30 second me likhne layak: holder
class Cfg {
  private Cfg() {}
  private static class H { static final Cfg I = new Cfg(); }
  static Cfg get() { return H.I; }
}
// ya enum
enum Cfg2 { INSTANCE }`,note:NOTE},
  mistakes:[`Sirf ek tareeka batakar ruk jaana.`,`volatile ki wajah na bata paana.`],
  quiz:[{q:'DCL me volatile kyun?',a:'Aadha-bana object dusre thread ko dikhne se rokne ke liye (theory, verify karo).'},{q:'Interview me mera pasandida?',a:'Enum ya holder idiom.'}],
  recap:`Unsafe se shuru karo, fixes ginao, enum ya holder chuno, aur DI ki baat karo.`,
  can:[`Chhe tareeke samjha sakta/sakti hoon.`,`Apna chunav aur wajah bata sakta/sakti hoon.`] },
{ i:13, icon:'swap', title:'Interview: Factory vs Abstract Factory',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere Java run: Simple Factory me SLACK ke liye 1 line pair edit; Factory Method me naya subclass; registry me bahar se register; Abstract Factory se prod/fake ka poora family badla (fake ne [x:y] capture kiya).**`,
  points:[
    `**Sawal:** farq batao aur kab konsa.`,
    `**Mera ek line ka jawab:** Factory ek product banati hai; Abstract Factory related products ka poora family.`,
    `**Udaharan:** Notifier (Email/Sms) = Factory. Gateway + Logger ka prod/fake set = Abstract Factory.`,
    `**Factory ke roop:** Simple (switch), Factory Method (subclass chunta hai), registry (map).`,
    `**Mere experiment se:** naya channel Simple me factory edit, Factory Method me naya subclass, registry me sirf register.`,
    `**Abstract Factory ki shakti:** ek jagah factory badalte hi poora set badal jaata hai (prod se fake, mere test me).`,
    `**Abstract ka nuksaan:** family me naya product jodo to har concrete factory badalni padti hai.`,
    `**Kab konsa (meri rai):** ek product, type badhenge = Factory; kai products jo saath chalte hain = Abstract.`,
    `**Follow-up:** Open/Closed se kaise juda hai; Spring ke bean factory se kya milta hai (maine nahi chalaya).`,
    `**Galti:** Simple Factory ko GoF pattern bolna. Ye chalan hai, 23 me nahi.`,
    `**Zyada engineering se bacho:** do hi type ho to bola do ki switch kaafi hai; samajh dikhti hai.`,
    `**Judge:** interview ka koi asli maap nahi; Java 21 ke mere chhote demo ke aadhar par.`
  ],
  code:{demo:false,src:`// Factory: ek product
interface NotifierFactory { Notifier create(); }
// Abstract Factory: product ka family
interface InfraFactory { Gateway gateway(); Logger logger(); }
InfraFactory f = isTest ? new FakeFactory() : new ProdFactory();
f.gateway().pay(100);`,note:NOTE},
  mistakes:[`Dono ko ek hi cheez bata dena.`,`Chhote kaam par Abstract Factory suggest karna.`],
  quiz:[{q:'Abstract Factory aur Factory me bunyaadi farq?',a:'Ek product bana ya related products ka family.'},{q:'Abstract Factory ka nuksaan?',a:'Naya product jodne par har factory badalni padti hai.'}],
  recap:`Factory = ek product; Abstract Factory = related products ka set.`,
  can:[`Dono ka farq udaharan ke saath bata sakta/sakti hoon.`,`Kab konsa, apni rai de sakta/sakti hoon.`] },
{ i:14, icon:'wrench', title:'Interview: When would you use Builder?',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere Java run: 7 parameters ke telescoping constructor me do boolean aadle-badle likhe aur compile ho gaya; Builder me naam wale setters, build() me validation, immutable result, aur copy se reused builder surakshit. Builder me 8 methods vs constructor ke 7 parameter, yaani zyada code.**`,
  points:[
    `**Mera jawab:** jab object ke bahut parameters hon, kai optional, aur galat combination ban sakta ho.`,
    `**Dard dikhao (asli):** telescoping me do boolean ulat gaye aur compiler chup raha. Builder me naam se likhte hain.`,
    `**Fayde:** padhne layak, defaults, validation ek jagah (build), immutable object.`,
    `**Nuksaan (asli):** zyada code; mere Pizza me 8 builder methods.`,
    `**Kab nahi:** 2-3 parameters ho to constructor ya record. Meri rai.`,
    `**Immutability:** Builder mutable, banne wala object immutable; collections ki copy zaroori (mere test me).`,
    `**Required fields:** builder ke constructor me lo.`,
    `**Validation:** build() me; galat object banta hi nahi.`,
    `**Java me asli udaharan (theory, verify karo):** StringBuilder, Stream.Builder, HttpRequest.newBuilder(). Maine in par kuch chalaya nahi.`,
    `**Alternatives:** record, static factory methods, setters (mutable aur adhoora object ka khatra).`,
    `**Follow-up:** thread-safety (builder share mat karo), Director ka role (GoF me; maine nahi chalaya).`,
    `**Judge:** interview ka koi asli maap nahi; Java 21 ke mere Pizza demo ke aadhar par.`
  ],
  code:{demo:false,src:`// bolne layak chhota udaharan
User u = User.builder("a@x.com")   // required
    .name("Asha").age(30)           // optional
    .build();                       // validation yahin`,note:NOTE},
  mistakes:[`Har chhote class par Builder lagana.`,`Builder se mutable collection seedha object me dena.`],
  quiz:[{q:'Builder kab lagayein?',a:'Bahut parameters, kai optional, validation chahiye.'},{q:'Builder ka nuksaan?',a:'Zyada boilerplate code.'}],
  recap:`Builder bahut parameters, optional fields aur validation ke liye; chhote class par nahi.`,
  can:[`Builder kab lagana hai samjha sakta/sakti hoon.`,`Uske nuksaan bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

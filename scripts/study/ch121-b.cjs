// Stage 8.2 · Chapter c8-2-3 Structural Patterns · topics 5-9
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, Node 22.23.4; sab chhote programs mere likhe): Decorator (Coffee: Sugar>Milk>Mocha = 165, order ka asar 180 vs 170, java.io Buffered>Writer>GZIP se 18000 chars ke 93 bytes aur 1000 lines wapas), Adapter (legacy aur naya payment SDK ek Pay interface ke peeche, paise ka rounding: (int)(19.99*100)=1998 vs Math.round 1999), Facade (4 subsystem calls ek place()), Proxy (cache proxy 10 gets me 1 real call, protection proxy denied, lazy proxy, java.lang.reflect.Proxy dynamic logging), Composite (file tree sizes 2900, find, 20000-deep tree par StackOverflowError), Bridge (shape x color), Flyweight (1100000 Glyph objects vs 27 pooled, Integer cache 127 vs 128, String intern), Node stream pipeline (Transform + gzip, error propagation). Mere bug/mixed: remote proxy aur Spring AOP proxy maine nahi chalaye (sirf padha hua); Bridge ka mera misaal chhota hai (2x2), faayda 3x3 se dikhta hai, maine itna nahi chalaya; flyweight ka memory MB me maapa nahi, sirf object ginti; cache proxy me thread-safety ya expiry nahi; paise ka rounding Java double ka dikhaya, kisi asli SDK ka nahi (legacy aur naya SDK mere banaye nakli hain); anti-patterns ka page theory aur pichhle chapters ke mere runs ka hawala hai. Nahi chalaya: Spring, React, asli payment SDK ya network, remote/RPC proxy, ORM lazy loading, Python/JS ke Decorator syntax (@decorator), Bridge ka asli driver example (JDBC), asli judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'columns', title:'Bridge and Flyweight overview',
  hook:`Overview page. **Maine Java me Bridge (Shape x Color) aur Flyweight chalaya. Bridge: red circle, blue square, blue circle, shape aur color alag hierarchies. Flyweight: 1,100,000 characters ke liye bina sharing 1,100,000 Glyph objects, pool ke saath sirf 27. JDK me Integer cache: 127==127 true, 128==128 false. Memory MB me maapi nahi.**`,
  points:[
    `**Bridge:** abstraction aur implementation ko alag hierarchies me rakhna taaki dono apne aap badh sakein. Jaise remote aur TV: remote ke model alag, TV ke brand alag.`,
    `**Problem:** shapes x colors ka combination class explosion.`,
    `**Asli run:** Circle(Red) red circle, Square(Blue) blue square, Circle(Blue) blue circle. Shape class color object rakhti hai (composition), color alag interface.`,
    `**Ginti (mera chhota udaharan):** 2 shapes x 2 colors me dono tareeke barabar (4 classes). Faayda 3x3 me dikhta hai (6 vs 9); maine itna nahi chalaya.`,
    `**Asli udaharan (theory, verify karo):** JDBC (Driver interface alag, DB drivers alag). Maine JDBC nahi chalaya.`,
    `**Bridge vs Adapter:** Bridge pehle se design hota hai; Adapter baad me jodta hai (meri rai).`,
    `**Flyweight:** bahut saare milte-julte objects ka common (intrinsic) hissa share karna. Jaise kitaab ke har akshar ka design ek baar, jagah bahut.`,
    `**Asli run:** text me 1,100,000 characters. Bina sharing 1,100,000 alag Glyph; pool se 27 (distinct character ka count).`,
    `**Intrinsic vs extrinsic:** glyph ka (char, font) share hota hai; position har baar bahar se aata hai.`,
    `**JDK me (asli):** Integer 127==127 true par 128==128 false (cache -128 se 127); new String("hi") ka == false, intern ke baad true.`,
    `**Immutable chahiye:** share hone wala object badal gaya to sab par asar. Mera Glyph final fields wala hai.`,
    `**Judge:** objects ginti maapi, bytes nahi; asli memory saving ka daava nahi.`
  ],
  code:{demo:false,src:`// Bridge
abstract class Sh { final Color c; Sh(Color c) { this.c = c; } abstract String draw(); }
class Circle extends Sh { String draw() { return c.fill() + " circle"; } }

// Flyweight pool
static final Map<String, Glyph> pool = new HashMap<>();
static Glyph glyph(char ch, String font) {
  return pool.computeIfAbsent(ch + font, k -> new Glyph(ch, font));
}`,note:NOTE},
  mistakes:[`Flyweight me badalne wali (mutable) state share karna.`,`Chhote data par bhi Flyweight lagana.`],
  quiz:[{q:'Mere flyweight run me 1,100,000 characters ke liye kitne Glyph bane?',a:'27 (pool ke saath).'},{q:'Bridge kis cheez ko alag karta hai?',a:'Abstraction aur implementation ko.'}],
  recap:`Bridge do hierarchies ko alag rakhta hai; Flyweight common state share karta hai.`,
  can:[`Bridge aur Flyweight ka farq bata sakta/sakti hoon.`,`Flyweight pool likh sakta/sakti hoon.`] },
{ i:6, icon:'swap', title:'Decorator vs Proxy vs Adapter — differences',
  hook:`Meri rai aur pichhle pages ke mere run ka saar. **Teeno "ek object ko lapetne" jaise dikhte hain; farq maqsad me hai. Mere demo: Decorator ne cost badhai (Coffee 165), Proxy ne access roka/cache kiya (denied, 10 get par 1 call), Adapter ne interface badla (LegacyPay se Pay).**`,
  points:[
    `**Dhaancha ek jaisa:** teeno me ek wrapper ek object rakhta hai aur call aage bhejta hai.`,
    `**Decorator:** wahi interface, naya bartav jodta hai. Mere Coffee: Mocha(Milk(...)) = 165.`,
    `**Proxy:** wahi interface, access control ya kharcha bachana. Mera cache proxy 10 get par 1 real call; protection proxy denied.`,
    `**Adapter:** alag interface, ek ko doosre me badalta hai. Mera LegacyAd rupaye ko paise me badalta hai.`,
    `**Ek sawal se pehchaan:** interface wahi hai? Haan: bartav jodna = Decorator, access control = Proxy. Nahi: Adapter.`,
    `**Wrapping ki ginti:** Decorator kai parat me (stack); Proxy aksar ek; Adapter ek.`,
    `**Kab banta hai:** Decorator client ki zaroorat par; Proxy aksar framework ya design time par; Adapter jab bahari cheez mile (meri rai).`,
    `**Kaun asli object banata hai:** Lazy proxy khud banata hai; Decorator ko bana hua milta hai.`,
    `**Python @decorator:** pattern jaisa hi function ko lapetta hai; isse nahi uljhana, naam same.`,
    `**Galat chunav ka sanket:** decorator me access check daal rahe ho to wo Proxy ka kaam hai.`,
    `**Meri rai:** class ke naam nahi, maqsad dekho: bartav, rukawat ya anuvaad.`,
    `**Judge:** theory aur meri rai; udaharan mere Java demo se.`
  ],
  code:{demo:false,src:`Decorator: new Milk(coffee)                    // naya bartav, wahi Coffee
Proxy:     new CacheProxy(service)             // access/caching, wahi Svc
Adapter:   new LegacyAd(legacyPay)             // alag interface se Pay`,note:NOTE},
  mistakes:[`Teeno ko ek hi cheez bata dena.`,`Maqsad dekhe bina naam rakhna.`],
  quiz:[{q:'Adapter me interface kaisa hota hai?',a:'Alag; wo ek ko doosre me badalta hai.'},{q:'Access control kis pattern ka kaam hai?',a:'Proxy.'}],
  recap:`Decorator bartav jodta hai, Proxy access sambhalta hai, Adapter interface badalta hai.`,
  can:[`Teeno ko udaharan se alag kar sakta/sakti hoon.`,`Ek sawal se pehchaan sakta/sakti hoon.`] },
{ i:7, icon:'layers', title:'Patterns in real frameworks — Spring, React, Express, Node streams',
  hook:`Mixed page: kuch asli, kuch theory. **Asli maine chalaya: Express middleware (pichhle chapter me chain=logger>auth>rate>handler), Node stream pipeline (Transform + gzip: 60 bytes, round-trip HELLO WORLD; beech me error par pipeline ne error diya), java.io decorators (GZIP, 93 bytes), java.lang.reflect.Proxy. Spring aur React maine nahi chalaye: wo sirf padha hua hai, verify karo.**`,
  points:[
    `**Express (asli, pehle chapter me):** middleware = Chain of Responsibility (next()); app.use ka stack decorator jaisa bhi dikhta hai.`,
    `**Node streams (asli):** Readable.from > Transform (upper-case) > gzip > Writable; pipeline ne 60 bytes diye aur gunzip karke HELLO WORLD mila. Har stage ek decorator-jaisi parat.`,
    `**Stream me error (asli):** beech ke Transform ne cb(new Error) diya to pipeline ke callback me "mid-stream failure" aaya.`,
    `**java.io (asli):** BufferedWriter ke andar OutputStreamWriter ke andar GZIPOutputStream; ye sabse purana aur saaf Decorator udaharan hai.`,
    `**java.lang.reflect.Proxy (asli):** JDK ka dynamic proxy; Spring jaise frameworks ka aadhaar mana jaata hai (verify karo).`,
    `**Spring (theory, verify karo):** AOP proxies (transaction, security), BeanFactory (Factory), ApplicationEvent (Observer). Maine Spring nahi chalaya.`,
    `**React (theory, verify karo):** component composition (Composite jaisa tree), higher-order components (Decorator jaisa), context/Redux subscribe (Observer jaisa). Maine React nahi chalaya.`,
    `**Naam jaisa mel (meri rai):** framework pattern ki naqal nahi, usi dard ka hal hota hai; mel dekhna seekhne ka tareeka hai.`,
    `**Iterator (asli, pichhle chapter):** Java for-each Iterable par chalta hai; Node streams me async iterator bhi.`,
    `**Interview me:** "framework me kahan dikha?" ke liye ek asli udaharan chalakar yaad rakho; sirf naam ratna kaafi nahi.`,
    `**Mapping talika (meri rai):** Express=CoR, streams=Decorator/pipe, java.io=Decorator, reflect.Proxy=Proxy, EventEmitter=Observer.`,
    `**Judge:** asli par mere chhote run; Spring aur React theory.`
  ],
  code:{demo:false,src:`// Node stream pipeline
pipeline(Readable.from(['hello ', 'world\\n'.repeat(1000)]),
         upperCaseTransform, zlib.createGzip(), sink,
         err => console.log(err || 'ok'));

// java.io decorators
new BufferedWriter(new OutputStreamWriter(new GZIPOutputStream(out)));`,note:NOTE},
  mistakes:[`Framework ke naam bina chalaye ratna.`,`Har framework feature ko pattern ka naam de dena.`],
  quiz:[{q:'Node stream pipeline kis pattern jaisi dikhti hai?',a:'Decorator/pipe jaisi parat-dar chain.'},{q:'Is page me kaunse frameworks maine nahi chalaye?',a:'Spring aur React.'}],
  recap:`Express, streams aur java.io me patterns asli dikhte hain; Spring aur React theory hain.`,
  can:[`Framework udaharan pattern se jod sakta/sakti hoon.`,`Asli aur padhi hui cheez me farq bata sakta/sakti hoon.`] },
{ i:8, icon:'ban', title:'Anti-patterns — God object, Singleton abuse, Golden hammer, Spaghetti',
  hook:`Theory aur mere pichhle runs ka hawala. **Mere runs: god OrderService 42 lines me 8 zimmedariyan (v134), singleton ke test me leaked state aur khaali constructor parameters (v136), unbounded history (100000 commands), observer leak. Ye maine nakli programs me dikhaya; asli companies ka code nahi.**`,
  points:[
    `**Anti-pattern:** aam dikhne wala galat hal jo shuru me chalta hai par baad me dard deta hai.`,
    `**God object:** ek class sab kuch kare. Mera god OrderService 42 lines me 8 zimmedariyan; split karne par bhi output wahi (v134 ke run).`,
    `**Singleton abuse:** har global ko singleton banana. Mere test me test2 test1 par nirbhar thi aur constructor ke parameters khaali the.`,
    `**Golden hammer:** ek pasandida tool (ya pattern) har problem par. "Sab kuch Factory/Strategy banao" iska rup.`,
    `**Spaghetti code:** bina saaf structure ke ulajhe hue jump aur nirbhartayein. Class diagram banaoge to teer har taraf.`,
    `**Over-engineering:** do tareeke par Abstract Factory; mere chhote demo me seedha switch bhi kaafi tha.`,
    `**Memory leak jaise paudhe (asli, mere runs):** observer jo hataya nahi gaya, pool ka object jo wapas nahi aaya, history jo badhti gayi.`,
    `**Copy-paste programming:** ek logic kai jagah; ek jagah ka bug sab me.`,
    `**Magic numbers aur strings:** 100, 0.9 seedha code me; naam wale constants ya enum behtar.`,
    `**Premature optimization:** bina naape tez banane ki koshish. Mere kai numbers ek run ke the, isliye maine unse bada daava nahi kiya.`,
    `**Pehchaan ka tareeka:** dard dekho (naya feature dar-dar ke), phir naam do; naam pehle nahi.`,
    `**Judge:** theory; maine kisi asli codebase ka audit nahi kiya.`
  ],
  code:{demo:false,src:`Sanket                                Anti-pattern
ek class me 8 zimmedariyan            God object
Mailer.get() har jagah, test atke      Singleton abuse
har kaam par ek hi pattern             Golden hammer
if-else aur jump ka jaal               Spaghetti`,note:NOTE},
  mistakes:[`Anti-pattern ka naam lekar saathi ko dosh dena.`,`Pattern ko bina dard ke lagana (over-engineering).`],
  quiz:[{q:'Golden hammer kya hai?',a:'Ek pasandida tool ko har problem par lagana.'},{q:'Mere singleton test ne kaunsa sanket dikhaya?',a:'Test2 test1 ke state par nirbhar thi.'}],
  recap:`Anti-patterns aam galat hal hain; dard se pehchano aur pattern ko bina zaroorat mat lagao.`,
  can:[`Char anti-patterns pehchaan sakta/sakti hoon.`,`Over-engineering ka sanket bata sakta/sakti hoon.`] },
{ i:9, icon:'sparkles', title:'Practice: build a CoffeeShop with Decorator (milk, sugar, mocha) and price calculation',
  hook:`Practice page; asli judge nahi chalaya. **Maine Java me CoffeeShop banaya: Base 100, Sugar +5, Milk +20, Mocha +40, Double x1.5. Mocha(Milk(Sugar(Base))) = 165, "Coffee+Sugar+Milk+Mocha"; Double(Milk(Base)) 180 par Milk(Double(Base)) 170; java.io GZIP decorators bhi chalaye.**`,
  points:[
    `**Goal:** CoffeeShop jisme add-ons decorator se lagen aur price/description ban jaye.`,
    `**Step 1:** interface Coffee { double cost(); String desc(); }`,
    `**Step 2:** Base (Espresso 100).`,
    `**Step 3:** abstract Dec jo Coffee rakhe; Milk, Sugar, Mocha.`,
    `**Result (asli):** Mocha(Milk(Sugar(Base))) = 165.0, "Coffee+Sugar+Milk+Mocha".`,
    `**Order wala decorator (asli):** Double2 (x1.5) Milk ke aage ya peeche rakhne par 180 vs 170. Ye order ka khatra hai.`,
    `**Test:** har decorator ka alag test aur ek combination test; mere run me sab combos expected se mile.`,
    `**Edge:** same add-on do baar (Milk(Milk(...))): cost +40; allow karna hai ya nahi, ye design faisla; maine ise nahi chalaya.`,
    `**Receipt:** desc() se bill par line bano; mera desc simple jod hai.`,
    `**Price me double:** maine double rakha; asli paise ke liye int paise ya BigDecimal (theory).`,
    `**Khud badhao:** size (small/large) decorator, discount decorator, tax decorator (kaunsa pehle? socho).`,
    `**Judge:** asli judge nahi chala; combos ke test khud likho.`
  ],
  code:{demo:false,src:`Coffee c = new Mocha(new Milk(new Sugar(new Base())));
System.out.println(c.desc() + " = " + c.cost());   // Coffee+Sugar+Milk+Mocha = 165.0
Coffee d1 = new Double2(new Milk(new Base()));     // 180.0
Coffee d2 = new Milk(new Double2(new Base()));     // 170.0`,note:NOTE},
  mistakes:[`Order-sensitive decorator ko bina test ke chhodna.`,`Price ke liye double par bharosa.`],
  quiz:[{q:'Mocha(Milk(Sugar(Base))) ka mere run me cost?',a:'165.'},{q:'Order kab matter karta hai?',a:'Jab decorator multiplier jaisa ho (Double2).'}],
  recap:`CoffeeShop me decorator se add-ons lagte hain; order-sensitive decorators ka test zaroori.`,
  can:[`CoffeeShop Decorator se bana sakta/sakti hoon.`,`Order ke test likh sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

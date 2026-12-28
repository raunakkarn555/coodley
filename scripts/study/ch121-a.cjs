// Stage 8.2 · Chapter c8-2-3 Structural Patterns · topics 0-4
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, Node 22.23.4; sab chhote programs mere likhe): Decorator (Coffee: Sugar>Milk>Mocha = 165, order ka asar 180 vs 170, java.io Buffered>Writer>GZIP se 18000 chars ke 93 bytes aur 1000 lines wapas), Adapter (legacy aur naya payment SDK ek Pay interface ke peeche, paise ka rounding: (int)(19.99*100)=1998 vs Math.round 1999), Facade (4 subsystem calls ek place()), Proxy (cache proxy 10 gets me 1 real call, protection proxy denied, lazy proxy, java.lang.reflect.Proxy dynamic logging), Composite (file tree sizes 2900, find, 20000-deep tree par StackOverflowError), Bridge (shape x color), Flyweight (1100000 Glyph objects vs 27 pooled, Integer cache 127 vs 128, String intern), Node stream pipeline (Transform + gzip, error propagation). Mere bug/mixed: remote proxy aur Spring AOP proxy maine nahi chalaye (sirf padha hua); Bridge ka mera misaal chhota hai (2x2), faayda 3x3 se dikhta hai, maine itna nahi chalaya; flyweight ka memory MB me maapa nahi, sirf object ginti; cache proxy me thread-safety ya expiry nahi; paise ka rounding Java double ka dikhaya, kisi asli SDK ka nahi (legacy aur naya SDK mere banaye nakli hain); anti-patterns ka page theory aur pichhle chapters ke mere runs ka hawala hai. Nahi chalaya: Spring, React, asli payment SDK ya network, remote/RPC proxy, ORM lazy loading, Python/JS ke Decorator syntax (@decorator), Bridge ka asli driver example (JDBC), asli judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'layers', title:'Decorator — add behaviour by wrapping the object',
  hook:`**Maine Java me Coffee Decorators banaye: Base 100, Sugar +5, Milk +20, Mocha +40 => Mocha(Milk(Sugar(Base))) = 165, desc "Coffee+Sugar+Milk+Mocha". Order ka asar: Double(Milk(Base)) 180 par Milk(Double(Base)) 170. java.io ke Buffered > Writer > GZIP decorators se 18000 chars ke sirf 93 bytes bane aur 1000 lines wapas mili.**`,
  points:[
    `**Decorator:** kisi object ko usi interface me lapetkar uske upar naya bartav jodna, bina class badle. Jaise chai me elaichi, adrak, masala ek ke upar ek.`,
    `**Roles:** Component interface (Coffee), ConcreteComponent (Base), Decorator (Dec jo ek Coffee rakhta hai), ConcreteDecorators (Milk, Sugar, Mocha).`,
    `**Wrapping (asli):** new Mocha(new Milk(new Sugar(new Base()))); cost 100+5+20+40 = 165 aur desc "Coffee+Sugar+Milk+Mocha".`,
    `**Order (asli):** +20 jaisa add-on order se nahi badalta, par multiplier jaisa Double2 badalta hai: Double(Milk(Base)) = 180, Milk(Double(Base)) = 170.`,
    `**Subclass ka dher:** teen independent add-on ke 2 ki ghaat 3 = 8 combos; inheritance me har combo ek class. Decorator me teen chhoti classes se sab combos.`,
    `**Runtime me chuno:** customer ke order ke hisaab se wrap karo; compile-time ki class nahi chahiye.`,
    `**Java me asli udaharan (asli):** BufferedWriter ke andar OutputStreamWriter ke andar GZIPOutputStream: 18000 chars => 93 bytes; wapas padhne par 1000 lines.`,
    `**Interface wahi:** decorator aur original dono Coffee hain, isliye client ko farq nahi pata.`,
    `**Nuksaan:** kai chhote objects; debug karte waqt wrapping ki parat dekhni padti hai; kuch decorators ka order matter karta hai (asli).`,
    `**Decorator ka jaal:** bahar se type check (instanceof) karoge to wrapping toot jaayegi; interface se hi kaam lo.`,
    `**Python @decorator alag cheez hai:** wo function ko wrap karta hai, pattern se milta-julta; maine Python nahi chalaya.`,
    `**Judge:** Java 21 ka mera demo; kisi asli cafe ka nahi.`
  ],
  code:{demo:false,src:`interface Coffee { double cost(); String desc(); }
class Base implements Coffee { public double cost() { return 100; } public String desc() { return "Coffee"; } }
abstract class Dec implements Coffee { final Coffee c; Dec(Coffee c) { this.c = c; } }
class Milk extends Dec {
  Milk(Coffee c) { super(c); }
  public double cost() { return c.cost() + 20; }
  public String desc() { return c.desc() + "+Milk"; }
}
Coffee c = new Mocha(new Milk(new Sugar(new Base())));   // 165.0`,note:NOTE},
  mistakes:[`Decorator ke andar wrapped object ko sambhalna bhool jaana.`,`Order-sensitive decorators ko order ke bina batae chhodna.`],
  quiz:[{q:'Decorator ki sabse badi taakat?',a:'Runtime me bartav jodna aur combinations ke liye subclass ka dher nahi.'},{q:'Mere run me Double(Milk) aur Milk(Double) kitne the?',a:'180 aur 170.'}],
  recap:`Decorator wahi interface rakhkar object ko lapetta hai aur bartav jodta hai.`,
  can:[`Decorator likh sakta/sakti hoon.`,`Order ke asar ko samjha sakta/sakti hoon.`] },
{ i:1, icon:'swap', title:'Adapter — make incompatible interfaces work together',
  hook:`**Maine ek nakli LegacyPay (charge(paise, currency)) aur nakli NewPay (pay(Map)) ko ek Pay interface (pay(rupees)) ke peeche Adapter se jodha; client code ne dono provider ek jaise chalaye (2/2 ok). Asli seekh: rupaye se paise me (int)(19.99*100) = 1998, Math.round = 1999; ye bug adapter me hi chhup sakta hai.**`,
  points:[
    `**Adapter:** ek interface ko doosre interface me badalne wala beech ka object. Jaise travel plug adapter: laptop ka plug alag, socket alag.`,
    `**Problem:** purani ya bahari library ka interface hamare interface se mel nahi khata.`,
    `**Roles:** Target (Pay), Adaptee (LegacyPay, NewPay), Adapter (LegacyAd, NewAd).`,
    `**Asli run:** LegacyAd.pay(499.5) true, NewAd.pay(499.5) true; dono ko List<Pay> me daal kar chalaya, client ne sirf Pay dekha, 2/2 ok.`,
    `**Convert karna adapter ka kaam:** LegacyAd rupaye ko paise me, NewAd Map banata hai. Client ko ye pata nahi.`,
    `**Rounding bug (asli):** 19.99*100 = 1998.9999999999998; (int) cast se 1998, Math.round se 1999. Adapter me paise ka conversion galat hota to ek paisa kam katta.`,
    `**Do tarah ke adapter (theory):** object adapter (composition, mera) aur class adapter (inheritance). Java me object adapter aam hai.`,
    `**Swap aasan:** provider badalna = naya adapter likhna; client aur business code nahi badalta.`,
    `**Error mapping:** purane SDK ka error code hamari exception me badlo; maine yahan sirf true/false dikhaya.`,
    `**Nuksaan:** ek aur parat; adapter me business logic bhar dena galat hai.`,
    `**Judge:** SDK nakli hain (mere banaye), asli payment gateway ya network nahi chalaya.`,
    `**Test:** adapter ko fake SDK se test karo; asli paise kabhi nahi.`
  ],
  code:{demo:false,src:`interface Pay { boolean pay(double rupees); }
class LegacyAd implements Pay {
  final LegacyPay l;
  LegacyAd(LegacyPay l) { this.l = l; }
  public boolean pay(double rupees) {
    int paise = (int) Math.round(rupees * 100);        // (int)(19.99*100) = 1998, galat
    return l.charge(paise, "INR").startsWith("LEGACY_OK");
  }
}`,note:NOTE},
  mistakes:[`Paise ka conversion cast se karna.`,`Adapter me business logic daalna.`],
  quiz:[{q:'Adapter ka kaam?',a:'Ek interface ko doosre jaisa dikhana.'},{q:'(int)(19.99*100) mere run me kya tha?',a:'1998 (Math.round se 1999).'}],
  recap:`Adapter naye aur purane interface ke beech ka anuvadak hai.`,
  can:[`Adapter likh sakta/sakti hoon.`,`Provider swap ka design samjha sakta/sakti hoon.`] },
{ i:2, icon:'home', title:'Facade — one simple entry to a complex subsystem',
  hook:`**Maine Java me OrderFacade banaya jo Inventory, Payment, Shipping, Mail ko ek place(item, amt) me chalata hai. Ek call se 4 calls: [inv.reserve book, pay.charge 300.0, ship book, mail confirm], aur client ko subsystems ka pata nahi.**`,
  points:[
    `**Facade:** bahut saare objects ka jaal ek saaf, chhote interface ke peeche. Jaise hotel ka reception: room, khaana, taxi sab ek desk se.`,
    `**Problem:** client ko 4 classes ka sahi order jaanna padta hai.`,
    `**Asli run:** place("book", 300) true; calls = [inv.reserve book, pay.charge 300.0, ship book, mail confirm].`,
    `**Client ka code:** sirf facade.place(...); subsystem ke andar ke order ya naam badle to client nahi badalta.`,
    `**Subsystem band nahi hota:** facade ke bina bhi power user seedha subsystem use kar sakta hai.`,
    `**Order ka tark:** meri facade pehle inventory, phir payment. Payment fail ho to reserve chhodna chahiye; mere demo me ye rollback nahi hai (sirf happy path).`,
    `**Facade vs Adapter:** Adapter interface badalta hai; Facade interface saral karta hai (agle pages me).`,
    `**God object ka khatra:** facade me business logic bhar di to ye bhaari ho jaati hai.`,
    `**Layer:** service layer aksar facade ka kaam karti hai (theory).`,
    `**Test:** subsystems ko fake karke facade ke order ko test karo (mera log wahi dikhata hai).`,
    `**Nuksaan:** naye use-case ke liye facade badalni pad sakti hai.`,
    `**Judge:** Java 21 ka mera chhota demo; failure ya transaction nahi chalaya.`
  ],
  code:{demo:false,src:`class OrderFacade {
  Inv i = new Inv(); Pm p = new Pm(); Ship s = new Ship(); Mail m = new Mail();
  boolean place(String item, double amt) {
    if (!i.reserve(item)) return false;
    if (!p.charge(amt))   return false;     // rollback abhi nahi
    s.send(item); m.confirm();
    return true;
  }
}`,note:NOTE},
  mistakes:[`Facade me poora business logic bhar dena.`,`Failure par rollback na sochna.`],
  quiz:[{q:'Facade ka maqsad?',a:'Jatil subsystem ke liye ek saral entry point.'},{q:'Mere demo me kaunsa case chhoota?',a:'Payment fail hone par reserve ka rollback.'}],
  recap:`Facade jatil kaam ko ek saaf call me chhupa deta hai.`,
  can:[`Facade likh sakta/sakti hoon.`,`Facade aur subsystem ka rishta bata sakta/sakti hoon.`] },
{ i:3, icon:'shield', title:'Proxy — virtual, protection, caching and remote proxies',
  hook:`**Maine Java me teen proxies aur ek dynamic proxy chalaya. Cache proxy: 10 get par sirf 1 real call (22 ms; har real call 20 ms). Protection proxy: USER role par "denied". Lazy proxy: use se pehle real object 0, get ke baad 1. java.lang.reflect.Proxy ne get(q) ko log karke 20 ms naapa. Remote proxy maine nahi chalaya.**`,
  points:[
    `**Proxy:** asli object ke aage khada hua stand-in, usi interface ke saath. Jaise chowkidaar: asli ghar tak jaane se pehle wo dekhta hai.`,
    `**Teen aam kism:** virtual (der se banao), protection (access check), caching (dohrao nahi).`,
    `**Cache proxy (asli):** 10 get("k") par real calls=1, kul 22 ms; har real call mere sleep se 20 ms ka.`,
    `**Protection proxy (asli):** role me ADMIN nahi to SecurityException "denied", asli object tak nahi pahunchi.`,
    `**Lazy / virtual proxy (asli):** proxy banate hi real nahi bana (made=0); pehle get par bana (made=1).`,
    `**Remote proxy (theory, nahi chalaya):** doosre machine ke object ka local pratinidhi; method call network par jaati hai (RPC jaisa).`,
    `**Dynamic proxy (asli):** java.lang.reflect.Proxy ne ek handler se saare methods par logging lagayi: get(q) took 20ms. Class naam $ProxyN, Proxy.isProxyClass true.`,
    `**Spring AOP (theory, verify karo):** transaction aur security aise proxies se lagte hain; maine Spring nahi chalaya.`,
    `**Cache ka jaal:** meri cache me na expiry, na thread-safety; asli cache me ye zaroori hain.`,
    `**Decorator se milta-julta:** Decorator bartav jodta hai; Proxy access ko control karta hai (agla topic).`,
    `**Nuksaan:** ek aur hop; debugging me ulajhan ("kaunsa object?").`,
    `**Judge:** Java 21 ka mera demo; timing ek run ki.`
  ],
  code:{demo:false,src:`interface Svc { String get(String k); }
class CacheProxy implements Svc {
  final Svc r; final Map<String,String> m = new HashMap<>();
  CacheProxy(Svc r) { this.r = r; }
  public String get(String k) { return m.computeIfAbsent(k, r::get); }
}
// dynamic proxy
Svc d = (Svc) Proxy.newProxyInstance(loader, new Class[]{Svc.class},
  (p, method, args) -> { /* log */ return method.invoke(real, args); });`,note:NOTE},
  mistakes:[`Cache proxy me expiry aur thread-safety bhool jaana.`,`Protection check ko client par chhodna.`],
  quiz:[{q:'Cache proxy se 10 get par kitne real call hue (mere run me)?',a:'1.'},{q:'Lazy proxy kya karta hai?',a:'Real object tabhi banata hai jab pehli baar kaam pade.'}],
  recap:`Proxy asli object ke aage khade hokar access, caching ya creation ko control karta hai.`,
  can:[`Teen kism ke proxy likh sakta/sakti hoon.`,`Dynamic proxy ka basic use bata sakta/sakti hoon.`] },
{ i:4, icon:'branch', title:'Composite — tree structures of objects',
  hook:`**Maine Java me file explorer ka Composite banaya (File aur Dir ek hi FsNode interface). Tree ka kul size 2900, src/ 2500, khaali dir 0, find("U.java") mila. 20000 gehri tree par recursive size() me StackOverflowError aaya.**`,
  points:[
    `**Composite:** ek object aur objects ke samooh ko ek jaisa dekhna. Jaise folder me file bhi, folder bhi.`,
    `**Roles:** Component (FsNode), Leaf (File), Composite (Dir jo kids rakhta hai).`,
    `**Ek hi call:** size() file par apna size, dir par kids ka jod. Client ko farq nahi.`,
    `**Asli run:** root 2900 = a.txt 100 + src 2500 + docs 300; src = Main 2000 + U 500 + empty 0.`,
    `**find (asli):** recursion se "U.java" mila: File[name=U.java, size=500].`,
    `**Khaali dir (asli):** size 0; edge case yaad rakhna.`,
    `**Recursion ki seema (asli):** 20000 gehri chain par size() me StackOverflowError. Asli file system itna gehra nahi, par safe banane ke liye iterative traversal.`,
    `**Print (asli):** indentation ke saath tree print hua, har dir par uska kul size.`,
    `**Kab:** tree jaisa data: menu, org chart, UI widgets, expression tree (pichhle chapter ka Visitor ka tree bhi).`,
    `**Safety ka sawal:** File par add() kya kare? Mere design me add sirf Dir me hai (type-safe); GoF kuch design me Component me rakhte hain.`,
    `**Cycle:** dir apne aap ko andar daal le to infinite loop; maine ye test nahi kiya.`,
    `**Judge:** Java 21 ka mera in-memory tree; asli disk nahi.`
  ],
  code:{demo:false,src:`interface FsNode { String name(); long size(); }
record File(String name, long size) implements FsNode {}
class Dir implements FsNode {
  final String name; final List<FsNode> kids = new ArrayList<>();
  public long size() { long s = 0; for (FsNode k : kids) s += k.size(); return s; }
  public String name() { return name; }
  Dir add(FsNode n) { kids.add(n); return this; }
}`,note:NOTE},
  mistakes:[`Leaf par bhi add() ki umeed karna.`,`Cycle ya bahut gehre tree ka dhyaan na rakhna.`],
  quiz:[{q:'Composite ka faayda?',a:'Ek object aur samooh ko ek jaisa treat karna.'},{q:'20000 gehre tree par kya hua?',a:'StackOverflowError (recursive size()).'}],
  recap:`Composite me leaf aur container ek interface se chalte hain.`,
  can:[`Composite tree bana sakta/sakti hoon.`,`Uski recursion ki seema bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

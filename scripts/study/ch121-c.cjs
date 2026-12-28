// Stage 8.2 · Chapter c8-2-3 Structural Patterns · topics 10-13
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, Node 22.23.4; sab chhote programs mere likhe): Decorator (Coffee: Sugar>Milk>Mocha = 165, order ka asar 180 vs 170, java.io Buffered>Writer>GZIP se 18000 chars ke 93 bytes aur 1000 lines wapas), Adapter (legacy aur naya payment SDK ek Pay interface ke peeche, paise ka rounding: (int)(19.99*100)=1998 vs Math.round 1999), Facade (4 subsystem calls ek place()), Proxy (cache proxy 10 gets me 1 real call, protection proxy denied, lazy proxy, java.lang.reflect.Proxy dynamic logging), Composite (file tree sizes 2900, find, 20000-deep tree par StackOverflowError), Bridge (shape x color), Flyweight (1100000 Glyph objects vs 27 pooled, Integer cache 127 vs 128, String intern), Node stream pipeline (Transform + gzip, error propagation). Mere bug/mixed: remote proxy aur Spring AOP proxy maine nahi chalaye (sirf padha hua); Bridge ka mera misaal chhota hai (2x2), faayda 3x3 se dikhta hai, maine itna nahi chalaya; flyweight ka memory MB me maapa nahi, sirf object ginti; cache proxy me thread-safety ya expiry nahi; paise ka rounding Java double ka dikhaya, kisi asli SDK ka nahi (legacy aur naya SDK mere banaye nakli hain); anti-patterns ka page theory aur pichhle chapters ke mere runs ka hawala hai. Nahi chalaya: Spring, React, asli payment SDK ya network, remote/RPC proxy, ORM lazy loading, Python/JS ke Decorator syntax (@decorator), Bridge ka asli driver example (JDBC), asli judge. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'package', title:'Practice: wrap a payment SDK behind an Adapter so providers can be swapped',
  hook:`Practice page; asli judge nahi chalaya. **Maine do nakli SDK (LegacyPay charge(paise, currency), NewPay pay(Map)) ko Pay interface ke peeche Adapter se jodha; client ne List<Pay> me dono chalaye (2/2 ok). Asli bug: (int)(19.99*100) = 1998, Math.round = 1999. Asli payment gateway ya network nahi chalaya.**`,
  points:[
    `**Goal:** payment provider badalna aasan ho: client sirf Pay interface jaane.`,
    `**Step 1:** interface Pay { boolean pay(double rupees); }`,
    `**Step 2:** do nakli SDK banao jinke interface alag hon (mere LegacyPay aur NewPay).`,
    `**Step 3:** har SDK ke liye ek adapter: LegacyAd (paise me badle), NewAd (Map banaye).`,
    `**Result (asli):** dono adapter ke pay(499.5) true; List<Pay> me dono ko bina farq ke chalaya, 2/2 ok.`,
    `**Rounding (asli):** 19.99*100 = 1998.9999999999998; (int) cast 1998; Math.round 1999. Test me aisi keemat zaroor rakho.`,
    `**Error mapping:** SDK ke error ko ek common exception me badlo; mera demo sirf true/false.`,
    `**Config se chuno:** provider ka naam config me, factory se adapter (Creational chapter ka registry yahan kaam aata hai).`,
    `**Test:** fake SDK ke saath adapter ka test; asli paise kabhi nahi.`,
    `**Idempotency (theory):** payment retry par do baar charge na ho, iske liye idempotency key; maine ye nahi chalaya.`,
    `**Khud badhao:** refund, timeout, retry, logging decorator ko adapter ke upar.`,
    `**Judge:** asli judge nahi chala; do SDK nakli hain.`
  ],
  code:{demo:false,src:`class NewAd implements Pay {
  final NewPay n;
  NewAd(NewPay n) { this.n = n; }
  public boolean pay(double rupees) {
    Map<String,Object> res = n.pay(Map.of("amount", rupees));
    return "approved".equals(res.get("status"));
  }
}
List<Pay> ps = List.of(new LegacyAd(new LegacyPay()), new NewAd(new NewPay()));`,note:NOTE},
  mistakes:[`Paise ka conversion cast se karna.`,`Asli SDK ko seedha business code me bulana.`],
  quiz:[{q:'Provider badalne par client code kya badalta hai?',a:'Kuch nahi; sirf naya adapter likhna padta hai.'},{q:'19.99 rupaye ko paise me sahi kaise badlein?',a:'Math.round(rupees * 100) se (cast se 1998 aaya).'}],
  recap:`Adapter se payment providers swap hote hain; paise ke rounding aur error mapping ka dhyaan rakho.`,
  can:[`Payment Adapter likh sakta/sakti hoon.`,`Rounding bug test se pakad sakta/sakti hoon.`] },
{ i:11, icon:'branch', title:'Practice: model a file explorer with Composite',
  hook:`Practice page; asli judge nahi chalaya. **Maine Java me file explorer model kiya: File aur Dir ek FsNode. root/ [2900] me a.txt 100, src/ [2500] (Main.java 2000, U.java 500, empty/ 0), docs/ [300]. find("U.java") mila. 20000 gehre tree par StackOverflowError. Asli disk nahi, in-memory tree.**`,
  points:[
    `**Goal:** file explorer ka model: File aur Dir ko ek jaisa treat karo.`,
    `**Step 1:** interface FsNode { name(); size(); print(...); }`,
    `**Step 2:** record File(name, size).`,
    `**Step 3:** Dir(name) jisme kids ki list, add(), size() jo kids ka jod de.`,
    `**Step 4:** tree banao: root me a.txt, src (Main.java, U.java, empty), docs (r.md).`,
    `**Result (asli):** root 2900, src 2500, docs 300, empty 0.`,
    `**Print (asli):** indent ke saath tree, har dir par [size].`,
    `**find (asli):** naam se recursion; "U.java" mila, anjaan naam par null.`,
    `**Edge (asli):** khaali dir ka size 0; 20000 gehri chain par StackOverflowError. Iterative (stack/queue) se bachao.`,
    `**Khud badhao:** delete, move, rename, extension se filter, cycle rokna (move karte waqt check). Maine ye nahi banaye.`,
    `**Visitor se jodo:** size, print, search alag visitors (pichhle chapter ka Visitor).`,
    `**Judge:** asli judge nahi chala; edge cases ke test khud likho.`
  ],
  code:{demo:false,src:`class Dir implements FsNode {
  final String name; final List<FsNode> kids = new ArrayList<>();
  public long size() { long s = 0; for (FsNode k : kids) s += k.size(); return s; }
  Dir add(FsNode n) { kids.add(n); return this; }
}
static FsNode find(FsNode n, String name) {
  if (n.name().equals(name)) return n;
  if (n instanceof Dir d) for (FsNode k : d.kids) { FsNode r = find(k, name); if (r != null) return r; }
  return null;
}`,note:NOTE},
  mistakes:[`Khaali directory ka case bhool jaana.`,`Cycle (dir ko apne andar daalna) na rokna.`],
  quiz:[{q:'Dir ka size kaise nikalta hai?',a:'Apne kids ke size ka jod, recursion se.'},{q:'Bahut gehre tree par kya hua?',a:'StackOverflowError (mere 20000 gehre test me).'}],
  recap:`File explorer me Composite ek hi interface se file aur dir dono sambhalta hai.`,
  can:[`File explorer Composite se bana sakta/sakti hoon.`,`Edge cases ke test likh sakta/sakti hoon.`] },
{ i:12, icon:'help', title:'Interview: Decorator vs inheritance — why decorators?',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere Java run: Coffee me teen add-on ke 8 combos inheritance me 8 classes maangte, decorator me 3 chhoti classes se sab; java.io me Buffered>Writer>GZIP se 18000 chars ke 93 bytes; par Double aur Milk ka order badalne se 180 vs 170 (decorator ka nuksaan).**`,
  points:[
    `**Sawal:** inheritance se bhi bartav jod sakte hain, Decorator kyun?`,
    `**Mera jawab:** inheritance compile-time par bandh jaata hai aur combos ka class explosion; Decorator runtime me, composition se.`,
    `**Ginti (mera udaharan):** teen independent add-on => 2 ki ghaat 3 = 8 combos; inheritance me 8 classes, decorator me 3.`,
    `**Runtime (asli):** order ke hisaab se wrap kiya (Mocha(Milk(Sugar(Base)))) 165; compile-time par ye nahi tay hota.`,
    `**Open/Closed:** naya add-on = nayi class; purani class nahi chhuoi.`,
    `**Real udaharan (asli):** java.io streams: Buffered > Writer > GZIP.`,
    `**Decorator ke nuksaan (asli):** order matter karta hai (180 vs 170); parat-dar objects debug karna mushkil.`,
    `**Inheritance kab theek:** ek hi add-on, kabhi nahi badalta; ya "is-a" saaf ho (meri rai).`,
    `**Follow-up:** Decorator vs Proxy? Maqsad alag: bartav jodna vs access control (pichhle page).`,
    `**Follow-up 2:** Python @decorator se kya mel? Idea function ko lapetna hai; maine Python nahi chalaya.`,
    `**Galti:** "Decorator inheritance se hamesha behtar" kehna; trade-off bolo.`,
    `**Judge:** interview ka koi asli maap nahi; mera Java 21 ka demo.`
  ],
  code:{demo:false,src:`// inheritance: har combo ek class
class MilkSugarMocha extends Base {}
// decorator: runtime me jodo
Coffee c = new Mocha(new Milk(new Sugar(new Base())));`,note:NOTE},
  mistakes:[`Sirf fayde batana, nuksaan nahi.`,`Order wali baat bhool jaana.`],
  quiz:[{q:'Decorator inheritance se kaise behtar?',a:'Runtime me combos, class explosion nahi.'},{q:'Decorator ka ek nuksaan?',a:'Order matter karta hai aur debug mushkil (mere 180 vs 170).'}],
  recap:`Decorator composition se runtime me bartav jodta hai; order aur debug ka nuksaan bhi batao.`,
  can:[`Decorator vs inheritance samjha sakta/sakti hoon.`,`Nuksaan bhi bata sakta/sakti hoon.`] },
{ i:13, icon:'swap', title:'Interview: Adapter vs Facade vs Proxy',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere Java run: Adapter ne LegacyPay ko Pay me badla (2/2 ok), Facade ne 4 subsystem calls ek place() me (inv.reserve, pay.charge, ship, mail confirm), Proxy ne 10 get par 1 real call aur protection par denied.**`,
  points:[
    `**Sawal:** teeno wrapper jaise lagte hain, farq batao.`,
    `**Mera ek line ka jawab:** Adapter interface badalta hai; Facade interface saral karta hai; Proxy wahi interface rakhkar access control karta hai.`,
    `**Adapter (asli):** LegacyAd ne rupaye ko paise me badla taaki client Pay hi dekhe.`,
    `**Facade (asli):** place(item, amt) ne inventory, payment, shipping, mail chalaye; client ne sirf ek call kiya.`,
    `**Proxy (asli):** cache proxy 10 get par 1 real call; protection proxy ne USER ko "denied" diya.`,
    `**Kitne objects:** Adapter ek adaptee; Facade kai subsystem objects; Proxy ek real object.`,
    `**Interface:** Adapter naya; Facade naya (chhota); Proxy wahi.`,
    `**Kab konsa:** bahari library ka interface mel nahi khata = Adapter; jatil kaam ko saral karna = Facade; access, caching, lazy = Proxy.`,
    `**Decorator ka zikr:** Decorator = Proxy jaisa dhaancha par maqsad bartav jodna (pichhla page).`,
    `**Follow-up:** facade me rollback? Mere demo me nahi tha, wo meri kami thi.`,
    `**Galti:** teeno ko "wrapper" kehkar chhod dena.`,
    `**Judge:** interview ka koi asli maap nahi; mere Java 21 demo ke aadhar par.`
  ],
  code:{demo:false,src:`Adapter: Pay p = new LegacyAd(legacy);          // interface badla
Facade:  orders.place("book", 300);              // 4 calls ek me
Proxy:   Svc s = new CacheProxy(real);           // wahi Svc, caching`,note:NOTE},
  mistakes:[`Teeno ko ek hi wrapper bata dena.`,`Facade ko bhaari business logic dena.`],
  quiz:[{q:'Facade kya karta hai?',a:'Jatil subsystem ke liye ek saral interface.'},{q:'Proxy ka interface kaisa hota hai?',a:'Real object jaisa hi.'}],
  recap:`Adapter badalta hai, Facade saral karta hai, Proxy wahi interface rakhkar control karta hai.`,
  can:[`Teeno ka farq udaharan ke saath bata sakta/sakti hoon.`,`Kab konsa chunna hai bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

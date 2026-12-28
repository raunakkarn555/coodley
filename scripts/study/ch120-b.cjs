// Stage 8.2 · Chapter c8-2-2 Behavioural Patterns · topics 6-10
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, Node 22.23.4, Express 4.22.3 sirf 127.0.0.1 par; sab chhote programs mere likhe): Strategy (discount engine: flat/percent/festival/coupon, runtime swap, switch version), Observer (StockTicker, subscribe/unsubscribe, ek kharab observer baaki ko rok deta hai, notify ke dauran unsubscribe par ConcurrentModificationException, CopyOnWriteArrayList, lapsed listener GC test), Command (editor undo/redo, macro, redo stack clear, 100000 commands ki history), State (vending machine), Template Method (final run()), Chain of Responsibility (auth/rate/validate, order ka asar) aur asli Express middleware (logger>auth>rate>handler, error handler, next() bhoolne par timeout), Iterator (Range, tree in-order, fail-fast, Iterator.remove), Visitor (Show/Eval/Depth) aur sealed+switch vikalp, Mediator (chat room), Memento (snapshots, 1000 snapshots ~1.5M chars), Node EventEmitter (once, listener throws, error event, MaxListeners warning), Java PropertyChangeSupport. Mere bug/mixed: unsubscribe-during-notify me 2 observers par exception nahi aaya, 3-4 par aaya (pehla test bhram me daalne wala tha); lapsed listener GC test pehle run me galat nikla (variable stack me tha), alag method me dobara kiya, ek run, nondeterministic; vending test me enum S likha par use nahi kiya; Express 404 me HTML body aayi; Visitor wale Java me sealed+switch chhota hai (visitor har language me zaroori nahi); sab timing aur memory ginti ek run ki. Nahi chalaya: Spring events, RxJava/reactive streams, Redux, DOM events, thread-safe observer under load, Strategy ki speed, Visitor ka double dispatch bytecode, asli interview ka format/judge. Sab outputs ek hi run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:6, icon:'list', title:'Iterator and Visitor overview',
  hook:`Overview page. **Maine Java me Iterator aur Visitor chalaye: Range aur tree ka in-order Iterator (1 3 4 5 7 8 9); ArrayList me for-each ke dauran remove par ConcurrentModificationException, Iterator.remove se theek [1, 3]. Visitor: expression 2 + 3 * 4 par Show "(2 + 3 * 4)", Eval 14, Depth 3. Java 21 sealed + switch ne wahi kaam chhote code me kiya.**`,
  points:[
    `**Iterator:** collection ke andar ki banawat dikhaye bina ek-ek cheez dena. Jaise kitaab ke panne palatna: kaise silai hai, ye jaanna nahi padta.`,
    `**Methods:** hasNext() aur next(). Java ka Iterable for-each ko chalata hai.`,
    `**Asli run:** Range(0,5) ka sum 10; end ke baad next() par NoSuchElementException.`,
    `**Tree (asli):** BST me 5,3,8,1,4,9,7 dala, mere Iterator ne in-order diya: 1 3 4 5 7 8 9. Stack andar chhupa hai, bahar nahi dikhta.`,
    `**Fail-fast (asli):** ArrayList par for-each me 2 hatane par ConcurrentModificationException; Iterator.remove() se hatane par theek, [1, 3] bacha (even hataye).`,
    `**Visitor:** structure ko na badalkar us par naye operations jodna. Jaise tax inspector alag-alag dukaan par jata hai: dukaan wahi, jaanch alag.`,
    `**Double dispatch:** node.accept(visitor) aur andar visitor.num(this). Do baar sahi method chunna.`,
    `**Asli run:** expression Add(2, Mul(3,4)): Show "(2 + 3 * 4)", Eval 14, Depth 3. Teen operations, node classes ek bhi nahi badli.`,
    `**Visitor ka trade-off:** naya operation = naya visitor (aasan); naya node type = har visitor badlo (mushkil).`,
    `**Java 21 vikalp (asli):** sealed interface + switch pattern matching me ev(P(N(2), P(N(3), N(4)))) = 9, visitor ke bina. Aajkal Java me aksar ye saaf padta hai (meri rai).`,
    `**Kab Visitor:** node types sthir hon aur operations badhte rahein (compiler AST jaise).`,
    `**Judge:** Java 21 ke mere chhote demo; bytecode ya performance nahi dekhi.`
  ],
  code:{demo:false,src:`interface Node { <R> R accept(V<R> v); }
interface V<R> { R num(Num n); R add(Add a); R mul(Mul m); }
record Num(int v) implements Node { public <R> R accept(V<R> x) { return x.num(this); } }
record Add(Node l, Node r) implements Node { public <R> R accept(V<R> x) { return x.add(this); } }
class Eval implements V<Integer> {
  public Integer num(Num n) { return n.v(); }
  public Integer add(Add a) { return a.l().accept(this) + a.r().accept(this); }
  public Integer mul(Mul m) { return m.l().accept(this) * m.r().accept(this); }
}`,note:NOTE},
  mistakes:[`For-each ke dauran collection se seedha hatana.`,`Badalte node types ke saath Visitor chunna.`],
  quiz:[{q:'For-each me ArrayList se hatane par kya aata hai (mere run me)?',a:'ConcurrentModificationException.'},{q:'Visitor me naya node type jodna mushkil kyun?',a:'Har visitor me naya method jodna padta hai.'}],
  recap:`Iterator traversal chhupata hai; Visitor structure ko badle bina naye operations deta hai.`,
  can:[`Custom Iterator likh sakta/sakti hoon.`,`Visitor ka double dispatch samjha sakta/sakti hoon.`] },
{ i:7, icon:'users', title:'Mediator and Memento overview',
  hook:`Overview page. **Maine Java me chat room (Mediator) aur editor snapshots (Memento) chalaye. Mediator: A ne "hi", B ne "yo" bheja; A ko [B: yo], B ko [A: hi], C ko dono mile; users sirf room ko jaante hain. Memento: 'abcdefghi' se snapshot s1 par 'abc', s2 par 'abcdef'; 1000 snapshots ne ~1.5 million characters ki full copies rakhi.**`,
  points:[
    `**Mediator:** objects aapas me seedha baat karne ke bajaye ek beech wale se baat karte hain. Jaise airport ka control tower: pilots aapas me baat nahi karte.`,
    `**Problem:** n objects ka n-to-n jaal; har ek ko baaki sab ka pata.`,
    `**Asli run:** Room ne send(from, msg) me bhejne wale ko chhodkar sabko diya: A ko [B: yo], B ko [A: hi], C ko [A: hi, B: yo].`,
    `**Faayda:** User ko sirf room pata; naya user jodne se baaki users nahi badalte.`,
    `**Nuksaan:** mediator bhaari "god object" ban sakta hai (SOLID ke pichhle page ki chetavani). Mera Room chhota hai.`,
    `**Observer se farq (meri rai):** Observer ek-se-kai broadcast; Mediator kai objects ke beech ka sanyojan.`,
    `**Memento:** object ki state ka snapshot lena aur baad me wapas laana, encapsulation tode bina. Jaise game ka save point.`,
    `**Roles:** Originator (Ed), Memento (Snap), Caretaker (snapshots ki list).`,
    `**Asli run:** 'abc' par s1, 'abcdef' par s2, phir 'abcdefghi'; restore s1 => 'abc', restore s2 => 'abcdef'.`,
    `**Immutable snapshot:** mera Snap ek record hai, bahar se badla nahi ja sakta.`,
    `**Memory (asli):** 1000 snapshots, ~1000 character ka document: kul ~1,500,500 characters ki full copies. Zyada snapshots = zyada memory; diff ya limit socho.`,
    `**Command ke saath:** undo ke do tareeke: Command ka undo() ya Memento se purani state; maine dono alag dikhaye.`
  ],
  code:{demo:false,src:`class Room implements Med {
  Map<String, User> us = new LinkedHashMap<>();
  public void send(String from, String msg) {
    for (User u : us.values()) if (!u.name.equals(from)) u.got.add(from + ": " + msg);
  }
}
class Ed {
  private String text = "";
  record Snap(String t) {}
  Snap save() { return new Snap(text); }
  void restore(Snap s) { text = s.t(); }
}`,note:NOTE},
  mistakes:[`Mediator me saara business logic bhar dena.`,`Memento me bina limit ke snapshots jama karna.`],
  quiz:[{q:'Mediator kis problem ko ghatata hai?',a:'Objects ke beech ke seedhe n-to-n sambandh.'},{q:'Memento me snapshot kaisa rakhein?',a:'Immutable, taaki bahar se na badle.'}],
  recap:`Mediator baat-cheet ek jagah karta hai; Memento state ka snapshot rakhta hai.`,
  can:[`Chat room Mediator se bana sakta/sakti hoon.`,`Memento se undo bana sakta/sakti hoon.`] },
{ i:8, icon:'swap', title:'Strategy vs State vs Command — telling them apart',
  hook:`Meri rai aur pichhle pages ke mere run ka saar. **Teeno me "ek interface aur uske peeche kai classes" dikhta hai; farq ye hai ki kaun badalta hai aur kyun. Mere demo me: Strategy ko client ne chuna (Cart ka discount), State ne khud agli state lautayi (vending), Command me undo() aur history thi (editor).**`,
  points:[
    `**Dhaancha ek jaisa:** teeno me ek interface aur kai implementations. Isliye log bhrmit hote hain.`,
    `**Strategy:** poora algorithm badalna. Chunaav bahar se hota hai (client/config). Mere Cart me discount client ne diya.`,
    `**State:** object ki apni state badalti hai to bartav badalta hai. Chunaav andar se (transitions). Mere vending me Idle -> HasMoney khud hua.`,
    `**Command:** ek request ko object banana: kya, kis par. Queue, log, undo ke liye. Mere editor me Ins/Del me undo() tha.`,
    `**Ek sawal se pehchaan:** "kaun badalta hai?" Client = Strategy; object khud = State; "request ko save/undo karna hai?" = Command.`,
    `**Doosra sawal:** kya alag kadam ek-doosre ko jaante hain? State ke objects agli state jaante hain; Strategy ke objects ek-doosre ko nahi jaante.`,
    `**Life-span:** Strategy aksar lamba chalta hai (config); Command ek baar chalta aur history me rehta hai; State transitions ke saath badalta hai.`,
    `**Ek hi code me teeno:** editor ka Command chalane ke liye discount Strategy ho aur machine State ho sakta hai; ek doosre ko rokte nahi.`,
    `**Template Method se milaan:** Strategy composition se, Template Method inheritance se algorithm badalta hai.`,
    `**Galat chunav ka sanket:** agar tum Strategy me state badalne wali logic daal rahe ho, to wo State hai.`,
    `**Meri rai:** class ka naam nahi, sawal dekho: "kaun, kab, kyun badal raha hai".`,
    `**Judge:** theory aur meri rai; udaharan mere Java demo se hain.`
  ],
  code:{demo:false,src:`Strategy: cart.setDiscount(new Festival());      // bahar se chuna
State:    machine.coin(10);                       // andar st = st.coin(...)
Command:  editor.run(new Ins(doc, "hi"));         // history me jaata hai, undo() hai`,note:NOTE},
  mistakes:[`Naam se pattern tay karna, sawal se nahi.`,`State ko Strategy bata dena.`],
  quiz:[{q:'Strategy aur State me sabse bada farq?',a:'Strategy bahar se chuni jaati hai; State khud object ke andar badalti hai.'},{q:'Command kab chunein?',a:'Jab request ko save, queue ya undo karna ho.'}],
  recap:`Kaun badalta hai aur kyun: Strategy bahar, State andar, Command request ko object banata hai.`,
  can:[`Teeno ko udaharan se alag kar sakta/sakti hoon.`,`Ek sawal se pehchaan sakta/sakti hoon.`] },
{ i:9, icon:'calc', title:'Practice: implement a discount engine using Strategy (flat, percent, festival, coupon)',
  hook:`Practice page; asli judge nahi chalaya. **Maine Java me discount engine banaya: 1000 par FLAT 900, PCT 900, FEST 800, COUPON 950 (5 percent, max 150); flat 100 ko 50 par 0 par clamp; ek cart ki strategy 2000 par PCT 1800 se FEST 1600 me badli. Switch version me COUPON ke liye edit chahiye tha.**`,
  points:[
    `**Goal:** discount engine banao jisme naya discount code ke edit ke bina jude.`,
    `**Step 1:** interface Discount { double apply(double amt); }`,
    `**Step 2:** Flat(100), Percent(10), Festival(20), Coupon(5 percent, max 150) strategies.`,
    `**Step 3:** Cart(amt, discount) aur total() jo max(0, apply) lautaye.`,
    `**Result (asli):** 1000 par 900, 900, 800, 950.`,
    `**Edge (asli):** 50 ke cart par flat 100 => 0, negative nahi.`,
    `**Runtime swap (asli):** Cart 2000: PCT 1800, FEST 1600.`,
    `**Registry:** Map<String, Discount> se naam par chunna; unknown naam par saaf error.`,
    `**Combine:** do discount ek saath lagane ka tareeka (compose); order se result badalta hai. Maine ye nahi chalaya.`,
    `**Money ka dhyaan:** maine double use kiya; asli paise ke liye BigDecimal ya paise me int (theory, verify karo).`,
    `**Khud badhao:** minimum cart value, expiry date (date par nirbhar test mat likho), ek coupon ek baar.`,
    `**Judge:** asli judge nahi chala; khud har strategy aur clamp ke test likho.`
  ],
  code:{demo:false,src:`Map<String, Discount> m = new LinkedHashMap<>();
m.put("FLAT",   x -> x - 100);
m.put("PCT",    x -> x * 0.9);
m.put("FEST",   x -> x * 0.8);
m.put("COUPON", x -> x - Math.min(150, x * 0.05));
double t = new Cart(1000, m.get("COUPON")).total();   // 950.0`,note:NOTE},
  mistakes:[`Money ke liye double par bharosa.`,`Negative total ko na rokna.`],
  quiz:[{q:'1000 par COUPON (5 percent max 150) kitna?',a:'950 (mere run me).'},{q:'Flat 100 ko 50 par kyun clamp?',a:'Taaki total negative na ho.'}],
  recap:`Discount ko interface ke peeche rakho, Cart me total() me clamp lagao.`,
  can:[`Strategy se discount engine bana sakta/sakti hoon.`,`Edge case ke test likh sakta/sakti hoon.`] },
{ i:10, icon:'trend', title:'Practice: build a StockTicker with Observer where multiple displays subscribe',
  hook:`Practice page; asli judge nahi chalaya. **Maine Java me StockTicker banaya: D1, D2 subscribe; D2 ke unsubscribe ke baad sirf D1 ko update; ek kharab display ne exception phenki to baaki ruka (isliye try/catch); 3 observers me notify ke dauran unsubscribe par ConcurrentModificationException, CopyOnWriteArrayList se hal.**`,
  points:[
    `**Goal:** ek StockTicker aur kai displays, jo price badalne par update hon.`,
    `**Step 1:** interface Stock { void onPrice(String sym, double p); }`,
    `**Step 2:** Ticker me sub, unsub, publish.`,
    `**Step 3 (test, asli):** D1 aur D2 subscribe, publish INFY 1500; D2 unsubscribe, publish 1510 => [D1 1500, D2 1500, D1 1510].`,
    `**Step 4 (bug 1, asli):** ek display ne exception phenki; baaki ko update nahi mila. Fix: har observer try/catch.`,
    `**Step 5 (bug 2, asli):** 3 observers me pehle ne notify ke dauran khud ko hataya: ConcurrentModificationException. Fix: CopyOnWriteArrayList.`,
    `**Step 6 (leak):** hataya nahi to object list me atka (mere GC test me list saaf karne par hi collect hua).`,
    `**Multiple symbols:** Map<String, List<Stock>> se symbol-wise subscription; maine ye banaya nahi.`,
    `**Threads:** price alag thread se aaye to COW kaafi hai par display update ka thread dhyaan me rakho (theory).`,
    `**Real ticker nahi:** price mere haath se diye hue number hain, kisi market ka data nahi.`,
    `**Khud badhao:** sirf badlav par notify (Java ka PropertyChangeSupport barabar value par nahi bhejta; maine alag run kiya), alert threshold.`,
    `**Judge:** asli judge nahi chala; teen bug ke test khud likho.`
  ],
  code:{demo:false,src:`class Ticker {
  private final List<Stock> subs = new CopyOnWriteArrayList<>();
  void sub(Stock s)   { subs.add(s); }
  void unsub(Stock s) { subs.remove(s); }
  void publish(String sym, double p) {
    for (Stock o : subs) {
      try { o.onPrice(sym, p); } catch (RuntimeException e) { System.err.println("observer failed: " + e); }
    }
  }
}`,note:NOTE},
  mistakes:[`Kharab observer se baaki ko rok dena.`,`Unsubscribe na dena.`],
  quiz:[{q:'Do observers ke test me exception kyun nahi aayi thi?',a:'2 elements me hatane par loop ka cursor size se mil jaata hai, 3 par pakda gaya.'},{q:'COW list ka faayda?',a:'Notify ke dauran hatane par bhi loop safe.'}],
  recap:`Ticker me try/catch aur COW list se observer ke teen aam bug bachte hain.`,
  can:[`StockTicker Observer se bana sakta/sakti hoon.`,`Teen bug test se dikha sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

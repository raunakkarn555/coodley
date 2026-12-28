// Stage 8.2 · Chapter c8-2-2 Behavioural Patterns · topics 0-5
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, Node 22.23.4, Express 4.22.3 sirf 127.0.0.1 par; sab chhote programs mere likhe): Strategy (discount engine: flat/percent/festival/coupon, runtime swap, switch version), Observer (StockTicker, subscribe/unsubscribe, ek kharab observer baaki ko rok deta hai, notify ke dauran unsubscribe par ConcurrentModificationException, CopyOnWriteArrayList, lapsed listener GC test), Command (editor undo/redo, macro, redo stack clear, 100000 commands ki history), State (vending machine), Template Method (final run()), Chain of Responsibility (auth/rate/validate, order ka asar) aur asli Express middleware (logger>auth>rate>handler, error handler, next() bhoolne par timeout), Iterator (Range, tree in-order, fail-fast, Iterator.remove), Visitor (Show/Eval/Depth) aur sealed+switch vikalp, Mediator (chat room), Memento (snapshots, 1000 snapshots ~1.5M chars), Node EventEmitter (once, listener throws, error event, MaxListeners warning), Java PropertyChangeSupport. Mere bug/mixed: unsubscribe-during-notify me 2 observers par exception nahi aaya, 3-4 par aaya (pehla test bhram me daalne wala tha); lapsed listener GC test pehle run me galat nikla (variable stack me tha), alag method me dobara kiya, ek run, nondeterministic; vending test me enum S likha par use nahi kiya; Express 404 me HTML body aayi; Visitor wale Java me sealed+switch chhota hai (visitor har language me zaroori nahi); sab timing aur memory ginti ek run ki. Nahi chalaya: Spring events, RxJava/reactive streams, Redux, DOM events, thread-safe observer under load, Strategy ki speed, Visitor ka double dispatch bytecode, asli interview ka format/judge. Sab outputs ek hi run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'sliders', title:'Strategy — swap algorithms at runtime',
  hook:`**Maine Java me discount engine banaya: FLAT, PCT, FEST, COUPON strategies. 1000 par 900/900/800/950; flat 100 ko 50 par 0 par clamp kiya; ek hi cart ka strategy runtime me badla (2000: 1800 se 1600). Switch version me COUPON jodne ke liye existing code edit karna padta ("unknown COUPON").**`,
  points:[
    `**Problem:** ek kaam ke kai tareeke (discount, sorting, payment) aur if-else/switch ka dher.`,
    `**Strategy:** har tareeke ko apni class (ya lambda) me rakho, ek common interface ke peeche. Jaise Google Maps me car, bike, walk: manzil wahi, raasta alag.`,
    `**Roles:** Strategy (interface Discount), ConcreteStrategy (Flat, Percent...), Context (Cart jo strategy rakhta hai).`,
    `**Asli run:** 1000 par FLAT 900, PCT 900, FEST 800, COUPON 950 (5 percent, max 150).`,
    `**Runtime swap (asli):** Cart 2000 par PCT se 1800, strategy badli to 1600. Context ko pata nahi andar kaunsa hai.`,
    `**Edge (asli):** flat 100 ko 50 ke cart par lagaya to max(0, ...) se 0; strategy ke andar ya context me clamp zaroor socho.`,
    `**Switch ke saath tulna (asli):** switch version me COUPON maanga to "unknown COUPON" jab tak switch edit na ho. Strategy me naya class/lambda jodna kaafi.`,
    `**Java me lambda:** interface me ek hi method ho to lambda x -> x * 0.9 hi strategy hai; class zaroori nahi.`,
    `**Kaun chunta hai:** client (ya config) strategy chunta hai; context khud nahi badalta. Ye State se farq hai (page 9).`,
    `**Nuksaan:** strategy ki sankhya badhti hai; client ko pata hona chahiye kaunsi chunni hai. 2 tareeke ho to if kaafi ho sakta hai (meri rai).`,
    `**Asli udaharan (theory, verify karo):** Comparator, Collections.sort ko diya hua. Maine isko alag se nahi chalaya.`,
    `**Judge:** Java 21 ka mera demo; sab numbers ek run ke.`
  ],
  code:{demo:false,src:`interface Discount { double apply(double amt); }
record Cart(double amt, Discount d) {
  double total() { return Math.max(0, d.apply(amt)); }
}
Map<String, Discount> m = Map.of(
  "FLAT", x -> x - 100,
  "PCT",  x -> x * 0.9,
  "FEST", x -> x * 0.8);
new Cart(2000, m.get("PCT")).total();   // 1800.0`,note:NOTE},
  mistakes:[`Do tareeke ke liye bhi class hierarchy bana dena.`,`Strategy ke andar context ki state chhedna.`],
  quiz:[{q:'Strategy ka context kya karta hai?',a:'Ek strategy rakhta hai aur kaam uske hawale karta hai.'},{q:'Naya discount jodne par switch version me kya badalna padta hai?',a:'Maujooda switch code edit karna padta hai (mere run me "unknown COUPON").'}],
  recap:`Strategy tareeke ko alag object banata hai taaki runtime me badla ja sake.`,
  can:[`Strategy likh sakta/sakti hoon.`,`Switch ko Strategy me badal sakta/sakti hoon.`] },
{ i:1, icon:'activity', title:'Observer — publish-subscribe inside one process',
  hook:`**Maine Java me StockTicker banaya: D1, D2 subscribe, ek unsubscribe; D1 ko dono price mile, D2 ko sirf pehla. Ek observer ne exception phenki to baaki ko update nahi mila. 3 observers me pehle ne notify ke dauran unsubscribe kiya to ConcurrentModificationException; CopyOnWriteArrayList me theek. Lapsed listener: list me rehte tak GC nahi hua, hatane ke baad hua (ek run).**`,
  points:[
    `**Observer:** ek subject ke badalne par uske subscribers ko khabar milti hai. Jaise WhatsApp group: ek message, sab ko pahunchta hai.`,
    `**Roles:** Subject (Ticker) subscribe/unsubscribe/publish deta hai; Observer interface me onPrice().`,
    `**Asli run:** D1 aur D2 subscribe, publish 1500 dono ko; D2 unsub, publish 1510 sirf D1 ko: [D1 1500, D2 1500, D1 1510].`,
    `**Ek kharab observer (asli):** pehle observer ne exception phenki, doosra display khaali raha. Har observer call ko try/catch me lapeto.`,
    `**Notify ke dauran unsubscribe (asli):** ArrayList par for-each me pehle observer ne khud ko hataya, 3 observers par ConcurrentModificationException. Mera pehla test sirf 2 observers par tha aur exception nahi aaya, isliye bhram hua.`,
    `**Hal (asli):** CopyOnWriteArrayList, ya list ki copy par loop. Mere COW run me dono observers chale, ek hat gaya.`,
    `**Lapsed listener (asli):** subscribe kiye observer ko bhool gaye to wo list me atka rehta hai; mere test me list me rehte tak object collect nahi hua, list saaf karne ke baad hua. Ek run; GC nondeterministic.`,
    `**Pull vs push:** push me subject data bhejta hai (mera demo); pull me observer subject se maangta hai.`,
    `**Order:** notify ka order subscription order jaisa tha; is par nirbhar mat raho.`,
    `**Thread-safety (theory):** alag threads se publish/subscribe par lock ya COW chahiye. Maine load ke neeche test nahi kiya.`,
    `**Kab nahi:** ek hi observer ho to seedha call; distributed ho to message queue (alag cheez, agle stages me).`,
    `**Judge:** Java 21 ke mere demo; sab ek run ke.`
  ],
  code:{demo:false,src:`interface Stock { void onPrice(String sym, double p); }
class Ticker {
  private final List<Stock> subs = new CopyOnWriteArrayList<>();
  void sub(Stock s)   { subs.add(s); }
  void unsub(Stock s) { subs.remove(s); }
  void publish(String sym, double p) {
    for (Stock o : subs) {
      try { o.onPrice(sym, p); } catch (RuntimeException e) { /* log, baaki chalne do */ }
    }
  }
}`,note:NOTE},
  mistakes:[`Observer ko unsubscribe karna bhool jaana (leak).`,`Ek observer ki exception se baaki ko rok dena.`],
  quiz:[{q:'Notify ke dauran ArrayList se hatane par kya hota hai (mere 3-observer test me)?',a:'ConcurrentModificationException.'},{q:'Lapsed listener kya hai?',a:'Subscribe kiya observer jo kabhi hataya nahi gaya, isliye memory me atka rehta hai.'}],
  recap:`Observer subject ke badlav ki khabar subscribers ko deta hai; unsubscribe aur exception ka dhyaan rakho.`,
  can:[`Observer likh sakta/sakti hoon.`,`Teen aam galtiyan bata sakta/sakti hoon.`] },
{ i:2, icon:'history', title:'Command — encapsulate requests as objects, undo/redo',
  hook:`**Maine Java me chhota text editor banaya: Insert aur Delete commands, undo aur redo stack. "Hello" + ", world" + delete 3 = 'Hello, wo'; do undo se 'Hello'; redo se 'Hello, world'. Naya command chalate hi redo stack saaf. Macro (3 commands) ek undo me wapas. 100000 commands ke baad history me 100000 objects: bina limit ke memory badhti hai.**`,
  points:[
    `**Command:** ek request ko object bana do (kya karna, kis par, kaunse arguments). Jaise restaurant ki order chit: waiter chit deta hai, rasoiya baad me pakata hai.`,
    `**Roles:** Command (exec, undo), Receiver (Doc), Invoker (Editor jo run karta hai aur history rakhta hai).`,
    `**Undo ke liye undo():** har command ko ulta bhi aana chahiye. Mera Delete hataya hua text yaad rakhta hai taaki undo me wapas laga sake.`,
    `**Asli run:** insert Hello, insert ", world", delete 3 => 'Hello, wo'. undo => 'Hello, world', undo => 'Hello', redo => 'Hello, world'.`,
    `**Do stacks (asli):** undo stack aur redo stack. undo: pop karo, undo() chalao, redo me push. redo: ulta.`,
    `**Naya command redo saaf karta hai (asli):** undo ke baad "!" likha to redo stack khaali ho gaya, redo() ne false diya. Isi tarah editors chalte hain.`,
    `**Macro (asli):** Macro command me teen commands (ab, cd, delete 1) = 'abc'; ek undo se poora '' ho gaya. Undo ulte order me.`,
    `**Khaali undo (asli):** khaali stack par undo false lautata hai, crash nahi.`,
    `**Memory (asli):** 100000 commands me history 100000 objects. Cap lagao (jaise 100) warna memory badhegi.`,
    `**Aur upyog:** queue me commands rakhkar baad me chalana, log karna, retry (theory, maine yahan nahi chalaya).`,
    `**Command vs seedha call:** agar undo, queue ya log nahi chahiye to seedha method kaafi hai.`,
    `**Judge:** Java 21 ka mera chhota editor; undo ka sahi hona mere test tak seemit.`
  ],
  code:{demo:false,src:`interface Cmd { void exec(); void undo(); }
class Ins implements Cmd {
  Doc d; String t;
  public void exec() { d.sb.append(t); }
  public void undo() { d.sb.setLength(d.sb.length() - t.length()); }
}
class Editor {
  Deque<Cmd> undo = new ArrayDeque<>(), redo = new ArrayDeque<>();
  void run(Cmd c) { c.exec(); undo.push(c); redo.clear(); }
  void undo() { Cmd c = undo.pop(); c.undo(); redo.push(c); }
}`,note:NOTE},
  mistakes:[`Delete ka undo likhte waqt hataya hua data yaad na rakhna.`,`History par koi limit na lagana.`],
  quiz:[{q:'Naya command chalane par redo stack ka kya hota hai?',a:'Saaf ho jaata hai (mere run me redo() false aaya).'},{q:'Macro command undo kaise karta hai?',a:'Apne commands ko ulte order me undo karta hai.'}],
  recap:`Command request ko object banata hai, isliye undo, redo, macro aur queue possible hain.`,
  can:[`Undo/redo wala Command likh sakta/sakti hoon.`,`Macro command bana sakta/sakti hoon.`] },
{ i:3, icon:'toggle', title:'State — behaviour changes with internal state',
  hook:`**Maine Java me vending machine banaya (Idle aur HasMoney state classes). Bina coin ke select par "insert coin first"; 10 coin par COLA(30) "need 20 more"; 20 aur dalne par "dispensed COLA change=0"; stock khatam par "sold out COLA"; 75 refund. Mera bug: ek enum S likha par use nahi kiya.**`,
  points:[
    `**State:** object ka bartav uski current state par nirbhar ho to har state ko alag class bana do. Jaise ATM: card dalne se pehle aur baad me same button alag kaam karta hai.`,
    `**Problem:** methods me if (state == IDLE) ... else if (state == HAS_MONEY) ... ka jaal.`,
    `**Roles:** Context (Vending), State interface (coin, select, refund), ConcreteState (Idle, HasMoney).`,
    `**Transition (asli):** har state method agli state lautati hai; context st = st.coin(...). Idle + coin => HasMoney.`,
    `**Asli run:** select bina coin: "insert coin first"; refund khaali: "nothing to refund"; coin 10 + select COLA: "need 20 more".`,
    `**Dispense (asli):** coin 20 aur dala, select => "dispensed COLA change=0", state wapas Idle.`,
    `**Sold out (asli):** stock 0 par select => "sold out COLA", state HasMoney hi raha, balance 50 bacha.`,
    `**Refund (asli):** coin 25 dala, balance 75 hua, refund => "refunded 75"; unknown item "unknown item".`,
    `**Illegal moves:** har state decide karta hai kya allowed hai; Idle ka select kuch nahi karta, sirf message.`,
    `**Mera bug (asli):** pehle ek enum S (IDLE, HAS_MONEY, ...) likha jo kahin use nahi hua; State pattern me enum ki zaroorat nahi thi.`,
    `**Nuksaan:** kai chhoti classes; 2-3 states ho to enum + switch bhi theek (meri rai). Maine DISPENSING aur OUT_OF_STOCK states nahi banaye.`,
    `**Judge:** Java 21 ka mera demo; ek run, simple price/stock.`
  ],
  code:{demo:false,src:`interface St { St coin(V v, int c); St select(V v, String item); St refund(V v); }
class Idle implements St {
  public St coin(V v, int c) { v.bal += c; return new HasMoney(); }
  public St select(V v, String i) { v.log.add("insert coin first"); return this; }
  public St refund(V v) { v.log.add("nothing to refund"); return this; }
}
class V { St st = new Idle(); void coin(int c) { st = st.coin(this, c); } }`,note:NOTE},
  mistakes:[`State ke saath bhi if (state == ...) ka jaal rakhna.`,`Transition kahan hoti hai, ye tay na karna.`],
  quiz:[{q:'State pattern me agli state kaun tay karta hai?',a:'Maujooda state ka object khud (mere code me methods agli state lautate hain).'},{q:'Bina coin ke select par kya hua?',a:'"insert coin first", state Idle hi rahi.'}],
  recap:`State me har state ki apni class hoti hai aur wahi tay karti hai ki agla kya hoga.`,
  can:[`Vending machine State se likh sakta/sakti hoon.`,`State ke transitions bata sakta/sakti hoon.`] },
{ i:4, icon:'layout', title:'Template Method — fixed skeleton with overridable steps',
  hook:`**Maine Java me Report abstract class banayi: final run() load -> transform -> (header) -> save ka ek hi order chalata hai; Csv aur Pdf subclasses sirf steps badalti hain. Csv: "a,b"; Pdf: "HDR|A B" (hook wantsHeader true). reflection se dekha: run() final hai.**`,
  points:[
    `**Template Method:** parent class kaam ka dhaancha (kadam ka order) tay karti hai; kuch kadam subclass bharti hai. Jaise chai banane ki vidhi: paani ubalo, patti, doodh; kuch jagah adrak bhi.`,
    `**Skeleton final (asli):** run() final hai (reflection se Modifier.isFinal true). Subclass order nahi badal sakti.`,
    `**Abstract steps:** load() aur transform() subclass ko likhne hi padenge.`,
    `**Hook:** wantsHeader() ka default false; Pdf ne true kiya. Hook optional badlav ka tareeka hai.`,
    `**Asli run:** Csv: a,b aur log [load csv, saved a,b]; Pdf: HDR|A B aur [load db, saved HDR|A B].`,
    `**Default step:** save() parent me default hai (log); subclass chahe to override kare.`,
    `**Hollywood principle:** "hum tumhe bulayenge" — parent subclass ke methods bulata hai, ulta nahi.`,
    `**Inheritance par tika:** kisi ek skeleton se bandh jaate ho. Composition (Strategy) zyada lachila.`,
    `**Strategy se farq:** Template Method inheritance se kadam badalta hai; Strategy poora algorithm object se badalta hai.`,
    `**Asli udaharan (theory, verify karo):** HttpServlet ka doGet/doPost, JUnit ka setUp/tearDown. Maine inko nahi chalaya.`,
    `**Risk:** parent me naya abstract step jodne par saari subclasses toot jaati hain.`,
    `**Judge:** Java 21 ka mera chhota demo.`
  ],
  code:{demo:false,src:`abstract class Report {
  final String run() {            // template, final
    load();
    String x = transform();
    if (wantsHeader()) x = "HDR|" + x;
    save(x);
    return x;
  }
  abstract void load();
  abstract String transform();
  void save(String x) { log.add("saved " + x); }
  boolean wantsHeader() { return false; }   // hook
}`,note:NOTE},
  mistakes:[`Template method ko final na karna.`,`Bahut saare abstract steps rakhna.`],
  quiz:[{q:'Template method ko final kyun karte hain?',a:'Taaki subclass kadmon ka order na badal sake.'},{q:'Hook kya hai?',a:'Parent ka default wala optional method jise subclass chahe to badle.'}],
  recap:`Template Method me parent order tay karti hai, subclass kadam bharti hai.`,
  can:[`Template Method likh sakta/sakti hoon.`,`Hook aur abstract step ka farq bata sakta/sakti hoon.`] },
{ i:5, icon:'link', title:'Chain of Responsibility — pass a request along handlers',
  hook:`**Maine Java me Auth -> Rate -> Valid chain aur asli Express 4.22.3 (127.0.0.1) me middleware chalaya. Bina token 401; token par handler tak pahuncha; Express me chain=logger>auth>rate>handler; throw par errorHandler; next() bhoolne par TIMEOUT. Handler order badalne se rate counter alag aaya (0 vs 3).**`,
  points:[
    `**Chain of Responsibility:** request handlers ki kadi me ghoomti hai; har handler ya to sambhalta hai ya aage bhej deta hai. Jaise office me file: clerk, officer, manager.`,
    `**Roles:** Handler (handle + next), ConcreteHandler (Auth, Rate, Valid), Client jo chain jodta hai.`,
    `**Asli Java run:** bina token "401 no token"; token par amt nahi to "400 amt missing"; sab theek to OK; token wali teesri request par "429 slow down" (Rate 2 ke baad rokta hai).`,
    `**Short-circuit:** koi handler rok de to aage nahi jaati (Auth ne 401 diya, Rate tak nahi pahunchi).`,
    `**Order ka asar (asli):** Auth,Rate,Valid me token wali 3 requests (ek amt-rahit kharab bhi) sab Rate me ginti (counter 3). Valid pehle rakha to amt-rahit request Rate tak nahi pahunchi (counter 0). Order ek design faisla hai.`,
    `**Khaali chain (asli):** koi handler na ho to maine "OK" lautaya; chain ke ant par kya hona chahiye, ye tay karo.`,
    `**Asli Express (asli, 127.0.0.1):** app.use se middleware kadi; log = logger>auth>rate>handler; bina x-token par logger>auth par ruk gaya, 401.`,
    `**Error handler (asli):** /boom me throw hone par chain=logger>auth>rate>boom>errorHandler, 500 "err:x".`,
    `**next() bhoolna (asli):** /stuck me na next() na send: 800 ms me jawab nahi, client TIMEOUT. Sabse aam galti.`,
    `**Unmatched (asli):** /nope par 404 (Express ka default); body me HTML aayi.`,
    `**Kab:** kai independent check/step, jo jodte-ghatate rehte hain. Nuksaan: request kahan ruki, debug mushkil.`,
    `**Judge:** Java aur Express ke mere chhote demo, sab ek run ke; 127.0.0.1 par hi.`
  ],
  code:{demo:false,src:`abstract class Hd {
  Hd next;
  Hd then(Hd n) { next = n; return n; }
  String pass(Map<String,String> r) { return next == null ? "OK" : next.handle(r); }
  abstract String handle(Map<String,String> r);
}
class Auth extends Hd {
  String handle(Map<String,String> r) {
    if (!r.containsKey("token")) return "401 no token";
    return pass(r);
  }
}
// auth.then(rate).then(valid);

// Express
app.use((q, r, n) => { if (!q.headers['x-token']) return r.status(401).send('no token'); n(); });`,note:NOTE},
  mistakes:[`next() bhool jaana (request atak jaati hai).`,`Handlers ka order bina soche rakhna.`],
  quiz:[{q:'Express middleware me next() na bulane se kya hua (mere run me)?',a:'Client ko jawab nahi mila, timeout.'},{q:'Kharab request Rate tak kab nahi pahunchti?',a:'Jab Valid handler pehle ho aur use rok de.'}],
  recap:`Chain of Responsibility me har handler sambhalta hai ya aage bhejta hai; order aur next() zaroori hain.`,
  can:[`Chain of Responsibility likh sakta/sakti hoon.`,`Express middleware ko is pattern se samjha sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

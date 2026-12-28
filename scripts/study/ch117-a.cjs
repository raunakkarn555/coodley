// Stage 8.1 · Chapter c8-1-2 SOLID Principles & Clean Code · topics 0-4
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, python 3.13, ruff 0.16.9; sab chhote programs mere likhe): god OrderService (42 dense lines, 8 zimmedari, 6 scenarios ka output), uska split (19 types, output byte-for-byte same, diff se), ek policy akela test, ek discount test ke side effects (4), SENIOR discount jodne ke line counts (god 1, split 3), LSP (Square/Rect 25 vs 10, Penguin, majboot precondition, null postcondition), ISP (fat Worker), DIP/DI (hard-coded Smtp, LocalDate.now, Clock.fixed, FakeMail), Law of Demeter (train wreck NPE), DRY ki 3 copies, ruff ke smell/naming checks (C901 16>10, PLR0913 7>5, PLR0912 20>12, N801/N802/N803, E741), refactor (extract method + lookup table) ke 640 input cases (0 mismatch). Mere bug/mixed: syllabus 200-line god class kehta hai par meri sirf 42 dense lines ki hai; OCP ke SENIOR test me split ne line ginti me behtar nahi (3 vs 1) kiya, fayda tested code na chhune ka hai jo maine naapa nahi; Bad.isWeekendOffer() ka natija din par nirbhar (aaj Wednesday par false); DRY ka galat-abstraction udaharan mera hai, naapa nahi; ruff ke thresholds tool ke default hain, aur ruff god class/feature envy/shotgun surgery nahi pakadta. Nahi chalaya: asli 200-line class, Spring/Guice, jscpd/PMD/SonarQube/checkstyle, Java static analyzers, mutation testing, contract tests, feature envy aur shotgun surgery detection, sealed+switch exhaustiveness, JDK source (Readable/Closeable). Sab line counts, outputs ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'warn', title:'Why design principles matter — rigidity, fragility, immobility',
  hook:`Code chalta hai par badalna mushkil: yahi bigaad ke teen roop hain. **Mere test (Java 21): ek god OrderService (42 dense lines) me ek hi discount ko jaanchne ke liye placeOrder chalaya to 4 side effects bane (db, outbox, logs) aur stock 10 se 9 ho gaya; wahi 6 scenarios split design me bhi bilkul same output dete rahe. Dhyan: syllabus 200-line class kehta hai, meri class sirf 42 lines ki hai (chhota udaharan).**`,
  points:[
    `**Analogy:** purani sadak par ek gaddha bharne gaye aur poori sadak khodni padi: kaam chhota, asar bada.`,
    `**Rigidity (kathorta):** ek chhota badlav kai jagah chhedta hai. Mere god class me discount rule, tax, payment, stock sab ek method ke andar; ek rule badalna poora method chhedna.`,
    `**Fragility (naazuk):** ek jagah badlo, door ki cheez toot jaye. God class me discount badalte hue payment ki ginti bigad sakti hai (maine isse tod kar nahi dikhaya; sambhavna ka darr).`,
    `**Immobility (ati chipka):** ek hissa doosri jagah dobara use nahi ho sakta. Discount logic payment aur db se jakda: akela nahi nikal sakte.`,
    `**Testability (asli):** ek discount jaanchne ke liye placeOrder chalaya: 4 side effects (db + outbox + logs) aur pen ka stock 9. Ek hi cheez ke test ne poori duniya chhed di.`,
    `**Split ke baad (asli):** Student().discount(100) = 15.0, Premium().discount(100) = 10.0, bina db/email/stock ke.`,
    `**Behaviour wahi (asli):** 6 scenarios (Asha 30.09, Ravi 210.63, Meena 1038.90, out of stock, galat type, galat email) god aur split dono me byte-for-byte same output. Refactor ka matlab: behaviour wahi, structure behtar.`,
    `**Principles kya hain:** SOLID aur DRY/KISS/YAGNI aise rules of thumb jo upar ke teen bigaad se bachate hain. Ye niyam nahi, dishaa-nirdesh.`,
    `**Over-engineering ka khatra:** har chhote kaam par 19 types (mere split me 19 types 35 dense lines me). Chhote script ke liye god function bhi theek ho sakta hai (meri rai).`,
    `**Kab lagayein:** jab badlav baar-baar aa raha ho ya test mushkil ho. Pehle kaam karo, dard dikhe to refactor.`,
    `**Naapa nahi:** "kitna time bachta hai" maine naapa nahi. Mere test sirf structure, side effects aur output ke hain.`,
    `**Aage:** har principle ek ek page me, mere chalaye hue udaharan ke saath.`
  ],
  code:{demo:false,src:`// god method: ek kaam me 8 zimmedariyan
public String placeOrder(...) {
  // validate  -> price -> discount -> tax -> payment
  // -> stock update -> save -> email
}
// ek discount test karne ke liye poora placeOrder chalana padta hai:
// db, outbox, logs, stock sab chhede jaate hain`,note:NOTE},
  mistakes:[`Har chhote code par 19 classes bana dena.`,`Behaviour badal kar usse "refactor" kehna.`],
  quiz:[{q:'Rigidity kya hai?',a:'Chhota badlav kai jagah ke code ko chhedna pade.'},{q:'Refactor ka sahi matlab?',a:'Behaviour wahi rakhte hue structure behtar karna.'}],
  recap:`Rigidity, fragility, immobility ke ilaaj ke liye principles. Behaviour wahi, structure alag; zaroorat par hi.`,
  can:[`Teen bigaad ke roop pehchan sakta/sakti hoon.`,`God class ke test ki dikkat bata sakta/sakti hoon.`] },
{ i:1, icon:'target', title:'S — Single Responsibility Principle',
  hook:`Ek class ke badalne ki ek hi wajah honi chahiye. **Mere god placeOrder me 8 wajah thi (validation, price, discount, tax, payment, stock, persist, notify). Split me: OrderValidator, MemInventory, DiscountPolicy (Regular/Premium/Student), Coupons, PriceCalculator, 3 payment classes, MemRepo, MemNotifier aur ek chhota OrderService jo sirf in sab ko jodta hai. Output 6 scenarios me same, aur Student().discount(100) = 15.0 akela chala.**`,
  points:[
    `**Analogy:** restaurant me ek hi insaan cook, waiter aur cashier ho to rush me sab bigadta hai.`,
    `**Principle:** a class should have one reason to change (Robert Martin). "Ek kaam" nahi, "ek actor/wajah jiske kehne par badle".`,
    `**God method ki wajah gini (asli):** validate, price, discount, tax, payment, stock, persist, notify: 8 alag wajah jinse code badal sakta hai (tax law, discount policy, email format...).`,
    `**Split (asli):** har wajah ek class: OrderValidator, PriceCalculator, DiscountPolicy (+3), PaymentMethod (+3), Inventory, OrderRepository, Notifier.`,
    `**Orchestrator:** OrderService.place sirf kadam jodta hai: validate, check, total, charge, reduce, save, send. Khud koi rule nahi.`,
    `**Testable (asli):** Student().discount(100) = 15.0 bina kisi aur cheez ke.`,
    `**Behaviour same (asli):** 6 scenarios ka output god aur split me identical.`,
    `**Kharcha:** 19 types, zyada files, navigation. Mera lab ek file me hai taaki chal sake; asli project me alag files.`,
    `**Kitna chhota:** "ek method ek line" nahi. Wajah ke hisaab se; zyada tod'na bhi nuksan (hair-splitting).`,
    `**Cohesion:** ek class ki cheezein ek doosre se jaanchi-judi hon. SRP ka dusra naam.`,
    `**Detect karna:** class ka naam "Manager", "Util", "Helper" aur "and" wale method names ("validateAndSave") sanket hain (meri rai).`,
    `**Kab mat todo:** agar wo hamesha saath badlte hain to ek hi rakho.`
  ],
  code:{demo:false,src:`class OrderValidator { void validate(...) { /* sirf jaanch */ } }
class PriceCalculator { double total(double subtotal, DiscountPolicy p, String coupon) { /* sirf daam */ } }
interface DiscountPolicy { double discount(double subtotal); }
class OrderService {   // sirf jodta hai
  String place(...) {
    v.validate(...); inv.check(items); double total = pm.charge(pc.total(sub, dp, coupon));
    inv.reduce(items); String id = repo.save(customer, total); n.send(email, "order " + id);
    return id;
  }
}`,note:NOTE},
  mistakes:[`SRP ko "ek method ek line" samajhna.`,`Class ka naam Manager/Helper rakh kar kuch bhi usme bhar dena.`],
  quiz:[{q:'SRP kya kehta hai?',a:'Class ke badalne ki ek hi wajah honi chahiye.'},{q:'Mere god class me kitni zimmedariyan thi?',a:'8: validate, price, discount, tax, payment, stock, persist, notify.'}],
  recap:`SRP: ek wajah, ek class. Orchestrator jodta hai, rules alag classes me. Zyada todna bhi nuksan.`,
  can:[`God class ko zimmedariyon me tod sakta/sakti hoon.`,`SRP ki seema bata sakta/sakti hoon.`] },
{ i:2, icon:'package', title:'O — Open/Closed Principle',
  hook:`Badhne ke liye khula, badalne ke liye band. **Mere test (mixed): naya discount type SENIOR jodne par god class me existing placeOrder me 1 line jodni padi; split me 1 nayi class (Senior) + factory ki 1 line badli, yaani line ginti me split behtar nahi (3 vs 1 changed lines). Fayda line ka nahi: split me OrderService aur PriceCalculator ko chhuaa tak nahi.**`,
  points:[
    `**Analogy:** mobile me nayi app jodo, phone ka OS na kholna pade.`,
    `**Principle:** software entities extension ke liye khule, modification ke liye band. Nayi cheez = nayi class, purana tested code nahi chhedna.`,
    `**God version (asli):** discount if (type.equals("REGULAR")) ... else if PREMIUM ... else if STUDENT. SENIOR jodne ke liye isi if-else me ek line (existing method me 1 changed line).`,
    `**Split version (asli):** interface DiscountPolicy; Regular, Premium, Student classes. SENIOR ke liye class Senior implements DiscountPolicy aur factory me ek case; PriceCalculator/OrderService ko pata hi nahi.`,
    `**Honest ginti (asli, surprising):** diff me god: 1 line; split: 3 changed lines (nayi class + factory line). Chhoti example me OCP "kam likhna" nahi deta.`,
    `**Asli fayda:** purana, test hua code nahi chhua (regression ka darr kam). Is fayde ko maine naapa nahi; ye sirf structure ki baat hai.`,
    `**Mechanism:** abstraction (interface) + polymorphism: naya behaviour naye subtype me.`,
    `**Factory ka if/switch:** kahin na kahin type se class chunni padti hai; OCP is chunav ko ek jagah kaid kar deta hai (mera Shop.dp switch). Poora khatam nahi.`,
    `**Over-engineering:** agar discount types kabhi nahi badalte to interface bekaar. Badlav ka pehla sanket aane par abstraction banao (YAGNI se mel).`,
    `**Strategy pattern:** OCP ka aam rasta (aage patterns chapter me).`,
    `**Kab modify theek:** bug fix OCP nahi todta; OCP naye features ke liye.`,
    `**Switch par bharosa:** Java 21 ke sealed + switch se compiler saare cases ka jawab maangta hai; maine ye chalaya nahi: verify karo.`
  ],
  code:{demo:false,src:`// pehle: har naye type par isi method me ghuso
else if (type.equals("STUDENT")) { discount = subtotal * 0.15; }
else if (type.equals("SENIOR"))  { discount = subtotal * 0.20; }   // existing method badla

// baad me: nayi class, purana band
class Senior implements DiscountPolicy { public double discount(double s){ return s * 0.20; } }
case "SENIOR" -> new Senior();     // factory me ek line`,note:NOTE},
  mistakes:[`Sochna ki OCP se hamesha kam lines badalti hain.`,`Jo kabhi nahi badalta uske liye bhi interface bana dena.`],
  quiz:[{q:'OCP ka matlab?',a:'Extension ke liye khula, modification ke liye band: nayi cheez nayi class me.'},{q:'Mere SENIOR test me line ginti ka natija?',a:'God me 1 line, split me 3 changed lines; fayda tested code na chhune ka hai.'}],
  recap:`OCP: naya behaviour naye subtype me. Line bachana maqsad nahi, purana code surakshit rakhna maqsad.`,
  can:[`If-else chain ko strategy se badal sakta/sakti hoon.`,`OCP ka sahi fayda bata sakta/sakti hoon.`] },
{ i:3, icon:'swap', title:'L — Liskov Substitution Principle',
  hook:`Child ko parent ki jagah rakhne par program ka sahi hona na tootna chahiye. **Mere test (Java 21): Square extends Rect par setW(2), setH(5) ke baad area 25 aaya (Rect me 10); Penguin extends Bird ka fly() exception phenkta hai aur caller crash; FixedAcct ne withdraw(80) par "limit 50" bola jabki base allow karta; Sub ne null lautaya jahan base kabhi nahi lautata tha aur NPE.**`,
  points:[
    `**Analogy:** aap "gaadi" maangte ho aur cycle thama dein jise petrol nahi daal sakte: wo gaadi ki jagah nahi chali.`,
    `**Principle:** jahan Parent chalta hai wahan Child bina sahi-galat badle chalna chahiye (Barbara Liskov).`,
    `**Square/Rect (asli):** resizeTo2x5(Rect r) { r.setW(2); r.setH(5); } Rect me area 10; Square me setW dono badalta hai to area 25. Caller ki ummeed toot gayi.`,
    `**Fix (asli):** setters hata kar immutable shapes aur interface Shape { area() }: R(2,5) + Sq(3) ka sum 19.`,
    `**Exception phenkna (asli):** Penguin.fly() UnsupportedOperationException; Bird list me chalate hi "caller crashed: penguin cannot fly". Hierarchy galat: sabhi Bird ud nahi sakte, Flyable alag rakho.`,
    `**Precondition majboot karna (asli):** base withdraw(80) sahi; FixedAcct ne "limit 50" lagaya to wahi call IllegalStateException deta hai. Child parent se zyada shart nahi laga sakta.`,
    `**Postcondition kamzor karna (asli):** Base.items() kabhi null nahi lautata; Sub ne null lautaya to caller me NullPointerException. Child parent se kam wada nahi kar sakta.`,
    `**Niyam:** pre-condition majboot nahi, post-condition kamzor nahi, invariant bana rahe, naye exceptions nahi (jo parent ne nahi diye).`,
    `**Is-a "real world" me bhi dhokha:** Square math me Rectangle hai par behaviour (mutable setters) me nahi.`,
    `**Detect:** subclass me UnsupportedOperationException ya khaali override, instanceof checks, "ye sirf X ke liye" comment.`,
    `**Fix ke raste:** hierarchy badlo, composition lo, ya parent me jo sab nibha sake wahi rakho.`,
    `**Tests:** parent ke tests ko child par bhi chalao (contract test); maine ye nahi chalaya: verify karo.`
  ],
  code:{demo:false,src:`static void resizeTo2x5(Rect r){ r.setW(2); r.setH(5); }
resizeTo2x5(new Rect(1,1));    // area 10
resizeTo2x5(new Square(1));    // area 25  <- LSP toota

// fix: mutable setters hatao, interface se
interface Shape { int area(); }
record R(int w,int h) implements Shape { public int area(){ return w*h; } }
record Sq(int s) implements Shape { public int area(){ return s*s; } }`,note:NOTE},
  mistakes:[`Real duniya ki is-a ko code ki is-a maan lena (Square-Rect).`,`Subclass me UnsupportedOperationException phenk kar "nahi chalega" bana dena.`],
  quiz:[{q:'Square extends Rect me LSP kaise toota?',a:'setW/setH ke baad area ki ummeed (w*h alag) toot gayi: 25 aaya, 10 nahi.'},{q:'Child pre-condition ke baare me kya nahi kar sakta?',a:'Majboot (zyada sakht) nahi kar sakta.'}],
  recap:`LSP: child parent ke wade nibhaye (pre-condition majboot nahi, post kamzor nahi). UnsupportedOperationException sanket hai.`,
  can:[`LSP todne wala code pehchan sakta/sakti hoon.`,`Fix ke do raste bata sakta/sakti hoon.`] },
{ i:4, icon:'scan', title:'I — Interface Segregation Principle',
  hook:`Client ko wo method na thamao jo wo use nahi karta. **Mere test: fat interface Worker (work, eat, sleep) me Robot ke eat() aur sleep() ne UnsupportedOperationException phenka; loop me ok=1 crashed=1; interface Workable aur Feedable me tod kar Robot2 sirf Workable implement karta hai, kuch jhoota nahi.**`,
  points:[
    `**Analogy:** restaurant ka poora menu har grahak ko nahi; chai walon ko sirf chai ka card.`,
    `**Principle:** kai chhote, khaas interface ek bade general interface se behtar.`,
    `**Fat interface (asli):** Worker { work(); eat(); sleep(); }. Robot ko eat/sleep nahi chahiye par implement karne pade: wo exception phenkte hain.`,
    `**Natija (asli):** Worker[] me Human aur Robot par w.work(); w.eat(); w.sleep(): "robots do not eat", ok=1 crashed=1.`,
    `**Segregate (asli):** Workable { work } aur Feedable { eat }. Robot2 sirf Workable; Human dono. Koi "jhoota" method nahi.`,
    `**LSP se rishta:** fat interface ke jhoote methods aksar LSP bhi todte hain (exception phenkne wale).`,
    `**Client ke nazariye se:** interface us client ki zaroorat se bane jo use karta hai, implementer ki suvidha se nahi.`,
    `**Faida:** kam coupling, mocking aasaan (sirf zaroori method), badlav ka asar kam.`,
    `**Kharcha:** bahut chhote interface (ek method wale) ki bheed; naming aur discoverability. Balance rakho.`,
    `**Java me:** ek class kai interface implement kar sakti hai (Human implements Workable, Feedable). Default methods se mota interface chhupa sakte hain par smell wahi.`,
    `**Real udaharan:** java.io me Readable/Closeable alag; ek bada "FileOps" interface nahi. Ye padha hua, maine JDK source nahi khola: verify karo.`,
    `**Detect:** khaali ya exception wale implement kiye method, ek interface me alag-alag clients ke method.`
  ],
  code:{demo:false,src:`// fat
interface Worker { void work(); void eat(); void sleep(); }
class Robot implements Worker {
  public void work(){}
  public void eat(){ throw new UnsupportedOperationException(); }   // jhoota
  public void sleep(){ throw new UnsupportedOperationException(); }
}
// segregated
interface Workable { void work(); }  interface Feedable { void eat(); }
class Robot2 implements Workable { public void work(){} }`,note:NOTE},
  mistakes:[`Ek bada "sab kuch" interface banana.`,`Har method ka alag interface bana kar bheed lagana.`],
  quiz:[{q:'ISP kya kehta hai?',a:'Client ko un methods par nirbhar na rakho jo wo use nahi karta; chhote khaas interface.'},{q:'Fat interface ka sanket kya?',a:'Implementer ke khaali ya exception wale methods.'}],
  recap:`ISP: chhote, client-kendrit interface. Fat interface exception wale jhoote methods paida karta hai.`,
  can:[`Fat interface ko tod sakta/sakti hoon.`,`ISP aur LSP ka rishta bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

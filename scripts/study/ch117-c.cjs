// Stage 8.1 · Chapter c8-1-2 SOLID Principles & Clean Code · topics 10-14
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, python 3.13, ruff 0.16.9; sab chhote programs mere likhe): god OrderService (42 dense lines, 8 zimmedari, 6 scenarios ka output), uska split (19 types, output byte-for-byte same, diff se), ek policy akela test, ek discount test ke side effects (4), SENIOR discount jodne ke line counts (god 1, split 3), LSP (Square/Rect 25 vs 10, Penguin, majboot precondition, null postcondition), ISP (fat Worker), DIP/DI (hard-coded Smtp, LocalDate.now, Clock.fixed, FakeMail), Law of Demeter (train wreck NPE), DRY ki 3 copies, ruff ke smell/naming checks (C901 16>10, PLR0913 7>5, PLR0912 20>12, N801/N802/N803, E741), refactor (extract method + lookup table) ke 640 input cases (0 mismatch). Mere bug/mixed: syllabus 200-line god class kehta hai par meri sirf 42 dense lines ki hai; OCP ke SENIOR test me split ne line ginti me behtar nahi (3 vs 1) kiya, fayda tested code na chhune ka hai jo maine naapa nahi; Bad.isWeekendOffer() ka natija din par nirbhar (aaj Wednesday par false); DRY ka galat-abstraction udaharan mera hai, naapa nahi; ruff ke thresholds tool ke default hain, aur ruff god class/feature envy/shotgun surgery nahi pakadta. Nahi chalaya: asli 200-line class, Spring/Guice, jscpd/PMD/SonarQube/checkstyle, Java static analyzers, mutation testing, contract tests, feature envy aur shotgun surgery detection, sealed+switch exhaustiveness, JDK source (Readable/Closeable). Sab line counts, outputs ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'target', title:'Practice: take a 200-line OrderService god class and split it following SOLID',
  hook:`Practice page; asli judge nahi chalaya. **Maine ye khud Java 21 me chalaya, par meri god class sirf 42 dense lines ki thi, 200 nahi (chhota version): placeOrder me 8 zimmedari, 6 scenarios ka output (Asha 30.09, Ravi 210.63, Meena 1038.90, out of stock, galat type, galat email); split me 19 types aur output bilkul same; ek policy ka akela test aur naya SENIOR discount.**`,
  points:[
    `**Goal:** god OrderService ko SOLID se todna, behaviour wahi rakhte hue.`,
    `**Step 0 (safety net):** pehle 6 scenarios ka output save karo (god_out.txt). Mere run: Asha 30.09, Ravi 210.63, Meena 1038.90, Zed out of stock, Q type GOLD, Bad email.`,
    `**Step 1:** zimmedariyan ginti: validate, price, discount, tax, payment, stock, persist, notify (8).`,
    `**Step 2:** abstractions (interfaces): Inventory, PaymentMethod, OrderRepository, Notifier, DiscountPolicy.`,
    `**Step 3:** chhoti classes: OrderValidator, PriceCalculator, Regular/Premium/Student, Upi/Card/Cod, MemRepo, MemNotifier, MemInventory.`,
    `**Step 4:** OrderService.place sirf jodta hai; constructor me dependencies (injection).`,
    `**Step 5 (asli):** split output ko god ke output se diff kiya: IDENTICAL (6 scenarios).`,
    `**Step 6 (asli):** ek policy akela: Student().discount(100) = 15.0, Premium = 10.0.`,
    `**Step 7 (asli):** SENIOR discount jodo: god me 1 line existing method me; split me nayi class + factory ki line (3 changed lines). Surprising: split line ginti me behtar nahi.`,
    `**Meri seema:** syllabus 200 line kehta hai, meri 42; asli 200-line god class ke saath same lab maine nahi kiya.`,
    `**Extend karo (khud):** tax ko TaxPolicy banao; MemRepo ki jagah file/DB; CARD fee test likho.`,
    `**Judge:** asli judge nahi chala; khud check karo ki output purane jaisa hai aur ek rule badalne ke liye sirf ek class chhuni padi.`
  ],
  code:{demo:false,src:`java God  > god_out.txt          # pehle output save
# ... split karo ...
java Shop > split_out.txt
diff god_out.txt split_out.txt && echo IDENTICAL

class OrderService {
  OrderService(OrderValidator v, Inventory i, PriceCalculator pc, OrderRepository r, Notifier n){...}
}`,note:NOTE},
  mistakes:[`Safety net (purana output) ke bina split karna.`,`Split karte waqt behaviour bhi badal dena.`],
  quiz:[{q:'Split karne se pehle kya banana chahiye?',a:'Purane behaviour ka safety net (golden output / tests).'},{q:'Mere split me OrderService kya karti hai?',a:'Sirf dependencies ko jodti hai: validate, check, charge, reduce, save, send.'}],
  recap:`Safety net, zimmedariyan ginna, interfaces, chhoti classes, orchestrator, diff se check.`,
  can:[`God class ko SOLID se tod sakta/sakti hoon.`,`Diff se behaviour same hone ki jaanch kar sakta/sakti hoon.`] },
{ i:11, icon:'target', title:'Practice: spot the SOLID violation in 5 code snippets and fix each',
  hook:`Practice page; asli judge nahi chalaya. **Maine paanchon snippet Java 21 me chalaye: (1) SRP god placeOrder, (2) OCP if-else discount chain, (3) LSP Square/Rect (area 25 vs 10), (4) ISP fat Worker (Robot crash), (5) DIP hard-coded Smtp / LocalDate.now(); har ek ka fix bhi chalaya.**`,
  points:[
    `**Goal:** snippet dekh kar kaunsa principle toota pehchano aur theek karo.`,
    `**Snippet 1:** ek method me validate + price + pay + save + email. SRP. Fix: alag classes + orchestrator.`,
    `**Snippet 2:** if type.equals("A") ... else if "B" ... jab type badhte hain. OCP. Fix: interface DiscountPolicy.`,
    `**Snippet 3 (asli):** Square extends Rect, setW/setH dono badalte; resize ke baad area 25. LSP. Fix: immutable Shape interface (sum 19).`,
    `**Snippet 4 (asli):** Worker { work, eat, sleep } me Robot ke eat/sleep exception. ISP (aur LSP). Fix: Workable aur Feedable.`,
    `**Snippet 5 (asli):** new Smtp() andar aur LocalDate.now(). DIP. Fix: MailSender aur Clock inject; FakeMail se [hi Asha], Clock.fixed se Sat true / Mon false.`,
    `**Pehchan ke sanket:** SRP: "and" wale naam, bahut imports; OCP: type par if-else; LSP: UnsupportedOperation/instanceof; ISP: khaali methods; DIP: new Concrete() ya static now().`,
    `**Ek snippet kai principle:** Robot ka exception ISP bhi, LSP bhi. Ek hi jawab zaroori nahi.`,
    `**Fix ke baad test:** har fix par chhota test likho (mere run: discount 15.0 akela, fake mail pakda).`,
    `**Galti na karo:** har snippet par saare principle thopna. Dekho kis badlav ka dard hai.`,
    `**Khud banao:** apne purane project se do snippet dhoondho.`,
    `**Judge:** asli judge nahi chala; check karo ki fix ke baad behaviour wahi hai aur dard (test/badlav) kam hua.`
  ],
  code:{demo:false,src:`// 3) LSP toota
class Square extends Rect { void setW(int x){ w=x; h=x; } }
// 4) ISP toota
interface Worker { void work(); void eat(); void sleep(); }
// 5) DIP toota
class Hard { final Smtp ms = new Smtp(); }
boolean weekend(){ return LocalDate.now().getDayOfWeek() == DayOfWeek.SATURDAY; }`,note:NOTE},
  mistakes:[`Har snippet me saare paanch principle dhoondhna.`,`Fix kiye bina sirf label chipkana.`],
  quiz:[{q:'Type par bade if-else chain kaun sa principle todta hai?',a:'OCP (har naye type par existing code badalna).'},{q:'new Smtp() class ke andar kaun sa principle todta hai?',a:'DIP (concrete par nirbhar); fix: interface + injection.'}],
  recap:`Sanket se principle pehchano, fix chalakar dekho. Ek snippet kai principle bhi tod sakta hai.`,
  can:[`Snippet me violation pehchan sakta/sakti hoon.`,`Har violation ka chhota fix likh sakta/sakti hoon.`] },
{ i:12, icon:'help', title:'Interview: Explain SOLID with a real example for each principle',
  hook:`Seedha jawab: paanch principle, har ek ka ek asli udaharan. **Mere udaharan, mere chalaye hue Java 21 programs se: SRP god OrderService (8 zimmedari), OCP DiscountPolicy + SENIOR (honest: line ginti me 3 vs 1), LSP Square/Rect area 25, ISP fat Worker, DIP Clock/MailSender injection. Mera tareeka, naapi hui cheez nahi.**`,
  points:[
    `**Analogy:** SOLID = ghar ke paanch niyam: har kamre ka ek kaam, naya saman jodo to deewar na todo, kursi ki jagah koi bhi baithe to na tute, remote me sirf zaroori button, aur plug-socket.`,
    `**S (SRP):** ek wajah. Udaharan: OrderService 8 zimmedari se split (OrderValidator, PriceCalculator, ...); Student().discount(100) = 15.0 akela chala.`,
    `**O (OCP):** extension ke liye khula. Udaharan: DiscountPolicy; SENIOR ke liye nayi class. Honest: line ginti me god 1, split 3.`,
    `**L (LSP):** child parent ki jagah chale. Udaharan: Square extends Rect par resize ke baad area 25 (10 chahiye).`,
    `**I (ISP):** chhote interface. Udaharan: Worker { work, eat, sleep } me Robot exception; Workable/Feedable me split.`,
    `**D (DIP):** abstraction par nirbhar. Udaharan: Welcome(MailSender) me FakeMail se test; Clock inject (Sat true / Mon false).`,
    `**Ek chhota story me:** "OrderService": SRP se todo, OCP se discount types, LSP se sahi hierarchy, ISP se payment interface, DIP se inject.`,
    `**Tradeoff bolo:** 19 types vs 1 class; chhote project me over-engineering. Seniority isi se dikhti hai.`,
    `**Galat jawab:** sirf full form ratna. Apna chalaya hua udaharan do.`,
    `**Follow-up:** LSP ka udaharan, DI vs DIP (agle pages).`,
    `**SOLID aur patterns:** Strategy (OCP), Factory, DI container; aage patterns chapter me.`,
    `**Interview line:** "Har principle ek badlav ke dard se bachata hai: SRP rigidity, OCP regression, LSP surprises, ISP coupling, DIP testability." Meri bhasha.`
  ],
  code:{demo:false,src:`// S: ek wajah, ek class       class PriceCalculator { ... }
// O: nayi class, purana band   class Senior implements DiscountPolicy { ... }
// L: child parent ki jagah     Shape { area() }  R, Sq
// I: chhote interface          Workable, Feedable
// D: abstraction + injection   Welcome(MailSender), Good(Clock)`,note:NOTE},
  mistakes:[`Sirf full form bol dena.`,`Saare principle ek hi udaharan me thoos dena bina dard dikhaye.`],
  quiz:[{q:'SOLID ka O?',a:'Open/Closed: extension ke liye khula, modification ke liye band.'},{q:'Mere OCP test ka honest natija?',a:'Line ginti me split behtar nahi (3 vs 1); fayda tested code na chhune ka.'}],
  recap:`Paanch principle, har ek mere chalaye udaharan ke saath, tradeoff ke saath.`,
  can:[`Paanch principle udaharan ke saath bol sakta/sakti hoon.`,`Tradeoff jod sakta/sakti hoon.`] },
{ i:13, icon:'help', title:'Interview: Give an example that violates Liskov Substitution',
  hook:`Seedha jawab: Square extends Rectangle. **Mera tareeka, par maine chalaya (Java 21): Rect par setW(2), setH(5) ke baad area 10; wahi Square par 25. Aur teen aur: Penguin.fly() exception, FixedAcct ne withdraw(80) par "limit 50", Sub ne null lautaya (NPE).**`,
  points:[
    `**Analogy:** "gaadi" ki jagah cycle: dikhne me ek jaisi, par petrol nahi daal sakte.`,
    `**Classic udaharan (asli):** Square extends Rect, setW/setH dono sides badalte. resizeTo2x5(r): Rect me area 10, Square me 25.`,
    `**Kyun toota:** caller ko Rect ka wada pata (width aur height alag badalti). Square ne wo wada toda.`,
    `**Exception wala (asli):** Penguin extends Bird; fly() throws UnsupportedOperationException; Bird ki list me fly() bulate hi "caller crashed".`,
    `**Precondition majboot (asli):** FixedAcct.withdraw(80) "limit 50" par fail jabki Acct allow karta.`,
    `**Postcondition kamzor (asli):** Base.items() kabhi null nahi; Sub null lautata to NullPointerException.`,
    `**Fix (asli):** immutable shapes ya interface Shape; Bird ko Flyable se alag; ya composition.`,
    `**Kaise batayein interview me:** "caller parent maan kar likha code, child dene par galat chala" yahi LSP violation hai.`,
    `**Contract ka khayal:** pre-condition majboot nahi, post-condition kamzor nahi, invariant bana rahe, naye checked exceptions nahi.`,
    `**Real duniya me:** java.util ka Collections.unmodifiableList ka add() exception phenkna isi jaisa dilemma (padha hua; maine mere List.of test me add par UnsupportedOperationException dekha, par ye LSP ka sahi/galat udaharan hai ya nahi, bahas hai).`,
    `**Detect:** instanceof checks, empty/throwing overrides.`,
    `**Interview line:** "Square-Rectangle: Square ne Rectangle ke setters ka wada tod diya, isliye substitute nahi." Meri bhasha.`
  ],
  code:{demo:false,src:`static void resizeTo2x5(Rect r){ r.setW(2); r.setH(5); }
resizeTo2x5(new Rect(1,1));   // area 10
resizeTo2x5(new Square(1));   // area 25  <- violation

class Penguin extends Bird { void fly(){ throw new UnsupportedOperationException(); } }`,note:NOTE},
  mistakes:[`Sirf "Square-Rectangle" ratna aur kaaran na batana.`,`Is-a ko real duniya se tay karna.`],
  quiz:[{q:'Square-Rectangle LSP kaise todta hai?',a:'Caller ka Rect ke setW/setH alag badalne ka wada Square todta hai (area 25 vs 10).'},{q:'Ek aur LSP violation ka udaharan?',a:'Penguin.fly() exception phenkta hai jabki Bird.fly() chalna chahiye.'}],
  recap:`Square-Rect (area 25 vs 10), Penguin fly exception, majboot precondition, null postcondition.`,
  can:[`LSP violation ka udaharan aur karan de sakta/sakti hoon.`,`Fix bata sakta/sakti hoon.`] },
{ i:14, icon:'help', title:'Interview: What is dependency injection and how does it differ from dependency inversion?',
  hook:`Seedha jawab: DI technique hai (dependency bahar se do), DIP design rule hai (abstraction par nirbhar raho). **Mera tareeka, par maine chalaya (Java 21): new Smtp() andar likhne par test asli SMTP tak gaya; MailSender inject karke FakeMail ne [hi Asha] pakda; LocalDate.now() ke bajay Clock inject kiya to Saturday true, Monday false. Koi DI framework (Spring) maine nahi chalaya.**`,
  points:[
    `**Analogy:** DIP = niyam "plug aur socket ek standard par"; DI = ghar wale lamp ko socket me lagaate hain (class ko dependency milti hai, wo khud nahi banati).`,
    `**DI:** class apni dependency khud new nahi karti; bahar se milti hai: constructor (mera tareeka), setter, method parameter.`,
    `**DIP:** high-level module abstraction (interface) par nirbhar, concrete par nahi; detail abstraction ko follow kare.`,
    `**Fark:** DI ek mechanism hai; DIP ek principle. DI bina DIP ke: concrete class inject karna (Welcome(Smtp)) DI hai par DIP nahi. DIP bina DI ke: interface par nirbhar par factory/service locator se lena.`,
    `**Mera udaharan (asli):** Hard { final Smtp ms = new Smtp(); } test me asli SMTP tak gaya. Welcome(MailSender m): FakeMail se [hi Asha]. Yahi DIP + DI dono.`,
    `**Hidden dependency (asli):** LocalDate.now(): system clock. Clock inject: Clock.fixed se Saturday true, Monday false.`,
    `**Faida:** testable, badalne layak (Smtp se SES), kam coupling.`,
    `**Composition root:** sab jodna main/startup me; baaki code ko container ka pata nahi.`,
    `**DI container/framework:** Spring, Guice objects khud jodte hain. Maine nahi chalaya, isliye unki details nahi (verify karo).`,
    `**Service Locator ka jaal:** class andar se registry se maange to dependency chhupi rehti hai; constructor injection saaf (meri rai).`,
    `**Inversion of Control (IoC):** badi tasveer: control framework/caller ke paas. DI IoC ka ek roop.`,
    `**Interview line:** "DIP: abstraction par nirbhar raho. DI: dependency constructor se do. DI DIP ko amal me laane ka aam raasta hai." Meri bhasha.`
  ],
  code:{demo:false,src:`interface MailSender { void send(String m); }
class Welcome {
  private final MailSender ms;
  Welcome(MailSender ms){ this.ms = ms; }     // DI (constructor)
}
new Welcome(new FakeMail());                  // test
new Welcome(new Smtp());                      // prod
// DI bina DIP: Welcome(Smtp s)  <- concrete par nirbhar`,note:NOTE},
  mistakes:[`DI aur DIP ko ek hi cheez bolna.`,`Framework ko hi DI samajhna.`],
  quiz:[{q:'DI bina DIP ka udaharan?',a:'Welcome(Smtp s): dependency inject hui par concrete class par nirbhar.'},{q:'DIP kya kehta hai?',a:'High-level code abstraction par nirbhar raho, concrete detail par nahi.'}],
  recap:`DIP rule (abstraction), DI technique (bahar se dena), composition root me jodna.`,
  can:[`DI aur DIP ka fark udaharan se bata sakta/sakti hoon.`,`Constructor injection likh sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

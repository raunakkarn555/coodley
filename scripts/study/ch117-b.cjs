// Stage 8.1 · Chapter c8-1-2 SOLID Principles & Clean Code · topics 5-9
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, python 3.13, ruff 0.16.9; sab chhote programs mere likhe): god OrderService (42 dense lines, 8 zimmedari, 6 scenarios ka output), uska split (19 types, output byte-for-byte same, diff se), ek policy akela test, ek discount test ke side effects (4), SENIOR discount jodne ke line counts (god 1, split 3), LSP (Square/Rect 25 vs 10, Penguin, majboot precondition, null postcondition), ISP (fat Worker), DIP/DI (hard-coded Smtp, LocalDate.now, Clock.fixed, FakeMail), Law of Demeter (train wreck NPE), DRY ki 3 copies, ruff ke smell/naming checks (C901 16>10, PLR0913 7>5, PLR0912 20>12, N801/N802/N803, E741), refactor (extract method + lookup table) ke 640 input cases (0 mismatch). Mere bug/mixed: syllabus 200-line god class kehta hai par meri sirf 42 dense lines ki hai; OCP ke SENIOR test me split ne line ginti me behtar nahi (3 vs 1) kiya, fayda tested code na chhune ka hai jo maine naapa nahi; Bad.isWeekendOffer() ka natija din par nirbhar (aaj Wednesday par false); DRY ka galat-abstraction udaharan mera hai, naapa nahi; ruff ke thresholds tool ke default hain, aur ruff god class/feature envy/shotgun surgery nahi pakadta. Nahi chalaya: asli 200-line class, Spring/Guice, jscpd/PMD/SonarQube/checkstyle, Java static analyzers, mutation testing, contract tests, feature envy aur shotgun surgery detection, sealed+switch exhaustiveness, JDK source (Readable/Closeable). Sab line counts, outputs ek run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'layers', title:'D — Dependency Inversion Principle and dependency injection',
  hook:`High-level code ko low-level detail par nahi, abstraction par nirbhar rakho. **Mere test (Java 21): Bad.isWeekendOffer() ne LocalDate.now() seedha use kiya (aaj Wednesday par false; din pin nahi kar sakte); Good ne Clock inject kiya: Clock.fixed se Saturday par true, Monday par false (deterministic); Welcome(MailSender) me FakeMail ne [hi Asha] pakda; Hard me new Smtp() hard-coded tha, test usse bach nahi paya ("real SMTP not reachable").**`,
  points:[
    `**Analogy:** lamp ka plug socket me lagta hai, bijli ghar ke wiring se judi nahi; socket (abstraction) beech me, isliye kisi bhi lamp ka plug lagta hai.`,
    `**DIP:** (1) high-level module low-level par nirbhar na ho, dono abstraction par. (2) Abstraction detail par nahi, detail abstraction par nirbhar ho.`,
    `**Hard-coded dependency (asli):** class Hard { final Smtp ms = new Smtp(); }: Hard ko test karne par asli SMTP bulaya gaya, "real SMTP not reachable here" exception.`,
    `**Abstraction (asli):** interface MailSender; Smtp aur FakeMail dono implement karte hain. Welcome sirf MailSender janta hai.`,
    `**Injection (asli):** new Welcome(new FakeMail()).run("Asha") -> fake.sent = [hi Asha]. Test me asli mail nahi gayi.`,
    `**Hidden dependency (asli):** LocalDate.now() andar chhupa dependency hai (system clock). Bad.isWeekendOffer() aaj false aaya (VM ka din Wednesday) par uska natija din par nirbhar: test flaky.`,
    `**Clock inject (asli):** Good(Clock c): Clock.fixed(2026-12-05 Saturday) par true; fixed 2026-12-07 Monday par false. Deterministic.`,
    `**Dependency Injection (DI):** dependency ko class khud nahi banati, bahar se milti hai: constructor (mera tareeka), setter ya method parameter.`,
    `**DI vs DIP (asli idea):** DIP ek design rule (abstraction par nirbhar); DI ek technique (dependency bahar se do). DI bina DIP ke bhi ho sakta hai (concrete class inject karna) aur DIP bina framework ke bhi.`,
    `**Constructor injection kyun:** dependency zaroori dikhti hai, object bante hi poora, final field. Meri pasand.`,
    `**Framework:** Spring/Guice container DI khud kar dete hain; maine koi framework nahi chalaya, sirf haath se constructor injection.`,
    `**Composition root:** sab objects ek jagah (main) jodo; mera Shop.main ne MemInventory, MemRepo, MemNotifier jodkar OrderService banayi.`
  ],
  code:{demo:false,src:`interface MailSender { void send(String m); }
class Welcome {
  private final MailSender ms;                 // abstraction par nirbhar
  Welcome(MailSender m){ this.ms = m; }        // constructor injection
  void run(String u){ ms.send("hi " + u); }
}
new Welcome(new Smtp());      // production
new Welcome(new FakeMail());  // test

class Good { Good(Clock c){ ... } }            // LocalDate.now(c)
Clock.fixed(Instant.parse("2026-12-05T10:00:00Z"), ZoneOffset.UTC);`,note:NOTE},
  mistakes:[`DI aur DIP ko ek cheez samajhna.`,`Andar new Concrete() likh kar "interface hai to DIP ho gaya" maan lena.`],
  quiz:[{q:'DI aur DIP me fark?',a:'DIP design rule (abstraction par nirbhar), DI technique (dependency bahar se dena).'},{q:'LocalDate.now() test ke liye kyun buri hai?',a:'System clock chhupa dependency hai; natija din par nirbhar. Clock inject karo.'}],
  recap:`Abstraction par nirbhar raho (DIP), dependency bahar se do (DI), composition root me jodo. Clock bhi dependency hai.`,
  can:[`Constructor injection se testable class bana sakta/sakti hoon.`,`DI vs DIP samjha sakta/sakti hoon.`] },
{ i:6, icon:'bulb', title:'DRY, KISS, YAGNI, Law of Demeter',
  hook:`Chaar chhote niyam jo roz kaam aate hain. **Mere test: teen function me wahi 2 validation line (3 copies; min length badalna = 3 jagah edit); train wreck o.getCustomer().getWallet().balance() ek link null hone par NullPointerException aur caller ko Order, Customer, Wallet sab pata; o.pay(30) se delegation me caller sirf Order jaanta hai. DRY ka "galat abstraction" udaharan mera hai, naapa nahi.**`,
  points:[
    `**Analogy:** DRY = ek hi phone number ek jagah, sab ke paas copy nahi; KISS = seedhi sadak; YAGNI = shaadi se pehle bachche ka kamra nahi; Demeter = dost ke dost se seedha paisa nahi maangte.`,
    `**DRY (Don't Repeat Yourself):** ek gyan ek hi jagah. Mera test: wahi validation 3 function me; len(n)<2 ka niyam badalna = 3 jagah (galti ki sambhavna).`,
    `**DRY ka jaal (mera udaharan, naapa nahi):** price_with_tax aur fine_with_gst dono abhi p*1.18; dono ko ek function me jodna unhe ek hi wajah se bandh deta hai jabki badlav alag-alag. Dikhne me same hona kaafi nahi: same wajah hona chahiye.`,
    `**KISS (Keep It Simple):** simple hal pehle. Sum ke liye loop nahi, sum() (mere refactor me total = sum(r)).`,
    `**YAGNI (You Aren't Gonna Need It):** jo abhi nahi chahiye wo mat banao. 3rd payment mode ke liye plugin framework pehle se nahi.`,
    `**Law of Demeter:** sirf apne dost se baat karo: apne fields, parameters, locally bani cheezein. "Ek dot" ki ungli-niyam.`,
    `**Train wreck (asli):** o.getCustomer().getWallet().balance() -> 100.0; par Order(null) par NullPointerException. Caller ko poori chain ka dhancha pata hai: Wallet badla to caller toota.`,
    `**Delegation (asli):** Order.pay(x) -> Customer.pay(x) -> Wallet.pay(x); caller o.pay(30) = true, sirf Order jaanta.`,
    `**Demeter ka kharcha:** forwarding methods ki bheed. Builder/stream jaisi fluent chain (list.stream().map()...) Demeter ka ulanghan nahi hoti (wahi object lautta hai) (padha hua).`,
    `**Teeno tension me:** DRY + YAGNI + KISS kabhi takrate hain; zaroorat dekhkar santulan (meri rai).`,
    `**Rule of three:** teen baar dohraya tab abstraction (padhi hui heuristic).`,
    `**Tooling:** copy-paste detector (jscpd, PMD) maine nahi chalaya: verify karo.`
  ],
  code:{demo:false,src:`# DRY: ek jagah
def validate(n, e):
    if not n or len(n) < 2: raise ValueError("name")
    if "@" not in e: raise ValueError("email")

// Demeter
o.getCustomer().getWallet().balance();   // train wreck
o.pay(30);                               // sirf Order se baat`,note:NOTE},
  mistakes:[`Alag wajah wale similar code ko DRY ke naam par jod dena.`,`Chain me getA().getB().getC() likhna.`],
  quiz:[{q:'YAGNI ka matlab?',a:'Jo abhi zaroori nahi use pehle se mat banao.'},{q:'Law of Demeter kya rokta hai?',a:'Doosre object ke andar ki chain (a.getB().getC()) se baat karna.'}],
  recap:`DRY ek gyan ek jagah, KISS seedha, YAGNI zaroorat par, Demeter sirf dost se. Teeno me santulan.`,
  can:[`Train wreck ko delegation se badal sakta/sakti hoon.`,`DRY ke jaal ka udaharan de sakta/sakti hoon.`] },
{ i:7, icon:'search', title:'Code smells — long method, god class, feature envy, shotgun surgery',
  hook:`Smell = galat design ka sanket, bug nahi. **Mere test: ruff 0.16.9 ne ek 37-line, 7-parameter Python function process() par C901 "too complex (16 > 10)", PLR0913 "too many arguments (7 > 5)", PLR0912 "too many branches (20 > 12)" bataya; naming ke N801/N802/N803 bhi pakde. God class ka smell mere OrderService (8 zimmedari) me haath se ginna pada, tool ne nahi pakda. Feature envy aur shotgun surgery ka koi tool maine nahi chalaya.**`,
  points:[
    `**Analogy:** gaadi se ajeeb awaaz: engine kharab nahi (abhi), par dekhne ka sanket.`,
    `**Long method (asli):** process() 37 lines, 7 parameters. ruff: C901 16 > 10 (cyclomatic complexity), PLR0912 20 > 12 branches, PLR0913 7 > 5 arguments. Ye ruff ke default thresholds hain, duniya ka niyam nahi.`,
    `**Threshold badlo (asli):** max-complexity 5 par bhi wahi function "16 > 5". Threshold team tay kare.`,
    `**God class:** ek class sab jaanti hai aur sab karti hai. Mera god OrderService: 8 zimmedari; ruff jaisa tool ise nahi pakadta; maine haath se gina.`,
    `**Feature envy:** method kisi doosre class ke data me zyada ruchi leta hai (baar-baar other.getX()). Detect: code padhkar; maine tool nahi chalaya.`,
    `**Shotgun surgery:** ek badlav ke liye kai class me chhote chhote edits. Detect: version history (ek commit kai files); maine nahi chalaya. God class (1 jagah bahut) ka ulta.`,
    `**Duplicate code:** wahi logic kai jagah (mere dup.py me 3 copies).`,
    `**Primitive obsession, long parameter list, switch bhaari:** aur aam smells; mera process() me ek hi sath t == 1/2/3/4 ki chain aur 7 arguments.`,
    `**Smell ka ilaaj:** refactoring (agla page): extract method, extract class, polymorphism.`,
    `**Smell = nirnay nahi:** kabhi sahi karan se aisa code hota hai (generated code, performance). Tool ka flag insaan ka sochna nahi hata'ta.`,
    `**Static analysis tools:** ruff/flake8 (Python), checkstyle/PMD/SonarQube (Java); maine sirf ruff chalaya, Java tools nahi.`,
    `**Metrics ka khatra:** lines ya complexity number ko goal bana lo to log use todne ke liye gaming karte hain (meri rai).`
  ],
  code:{demo:false,src:`# ruff --isolated --select C901,PLR0912,PLR0913,PLR0915 file.py
# smelly.py:1:5: C901  process is too complex (16 > 10)
# smelly.py:1:5: PLR0913 Too many arguments (7 > 5)
# smelly.py:1:5: PLR0912 Too many branches (20 > 12)
def process(d, t, f, x, y, z, w):
    ...   # 37 lines, if/elif chain on t`,note:NOTE},
  mistakes:[`Smell dikhte hi turant bade rewrite me kood padna bina test ke.`,`Metric number ko goal bana lena.`],
  quiz:[{q:'Shotgun surgery kya hai?',a:'Ek badlav ke liye kai classes/files me chhote-chhote edits karne padna.'},{q:'Tool kya pakad sakta hai aur kya nahi (mera test)?',a:'ruff ne complexity/branches/arguments aur naming pakde; god class aur feature envy haath se dekhne pade.'}],
  recap:`Smell sanket hai: long method, god class, feature envy, shotgun surgery. Tool kuch pakadte hain, kuch insaan.`,
  can:[`Chaar smells pehchan sakta/sakti hoon.`,`ruff se complexity check chala sakta/sakti hoon.`] },
{ i:8, icon:'rotate', title:'Refactoring basics — extract method, extract class, replace conditional with polymorphism',
  hook:`Behaviour wahi, structure behtar. **Mere test: smelly process() (40 lines file, C901 16) ko extract method + lookup table se refactor kiya; 640 input combinations (5 types x 32 flag combos x 4 lists) par purane aur naye ka output barabar (0 mismatches) aur refactored.py ne C901/PLR checks pass kiye (23 lines). Java me if-else chain ko DiscountPolicy classes me badla, 6 scenarios ka output identical.**`,
  points:[
    `**Analogy:** kitchen saaf karna: khana wahi, bas sab saman jagah par.`,
    `**Refactor ka niyam:** behaviour na badle; pehle test (ya golden output), phir chhote kadam, har kadam ke baad dobara test.`,
    `**Safety net (asli):** 640 cases purane aur naye function par chalaye (5 type x 2^5 flags x 4 lists): mismatches 0. Is jaise test ke bina refactor jua hai.`,
    `**Extract method:** lamba code ka tukda naye naam wale function me: _transform_t1() aur summarize(). Naam kaam batata hai.`,
    `**Replace conditional with polymorphism (asli):** Java me if type.equals(...) chain ki jagah DiscountPolicy interface; Python me dict TRANSFORMS (lookup table) ne if/elif chain ki jagah li.`,
    `**Extract class (asli):** god OrderService se OrderValidator, PriceCalculator, Inventory... nikle; 6 scenarios ka output identical.`,
    `**Tool ka asar (asli):** refactored.py par ruff C901/PLR0912/PLR0915 "All checks passed"; lines 40 se 23. Ye ek chhote function ka natija hai.`,
    `**Chhote kadam:** ek kadam ek commit (Git chapter ka kaam): kuch tootne par aasaan wapas.`,
    `**Rename, Inline, Move method:** aur aam refactorings; IDE ye behtar karti hai (maine IDE nahi chalaya).`,
    `**Kab refactor:** feature jodne se pehle ("make the change easy"), ya review me smell dikhe. Roz chhota; bada "refactor sprint" nahi (meri rai).`,
    `**Kab nahi:** deadline ke aakhri minute, test bina, ya code jo badalta hi nahi.`,
    `**Refactor vs rewrite:** rewrite me behaviour khone ka khatra; refactor me har kadam tested.`
  ],
  code:{demo:false,src:`# pehle: if/elif chain
if t == 1: ...
elif t == 2: ...
# baad me: lookup table + chhote functions
TRANSFORMS = {1: transform_1, 2: lambda d, o: [...], 3: sorted, 4: lambda d, o: list(reversed(d))}
def process_new(d, t, ...):
    r = TRANSFORMS.get(t, lambda d, o: d)(d, opts)
    return r, *summarize(r)
# safety: purana vs naya 640 cases par compare`,note:NOTE},
  mistakes:[`Test bina refactor shuru karna.`,`Refactor ke saath naya feature bhi jod dena.`],
  quiz:[{q:'Refactoring ka pehla niyam?',a:'Behaviour na badle; pehle test/golden output.'},{q:'If-else chain ka ek ilaaj?',a:'Polymorphism (strategy classes) ya lookup table.'}],
  recap:`Test pehle, chhote kadam: extract method/class, conditional ko polymorphism se. Behaviour same, 640 cases me 0 mismatch.`,
  can:[`Safe refactor ke liye test ban sakta/sakti hoon.`,`Conditional ko polymorphism se badal sakta/sakti hoon.`] },
{ i:9, icon:'book', title:'Naming, small functions and readable code',
  hook:`Code likhne se zyada padha jaata hai. **Mere test: ruff ne badly named code par E741 "Ambiguous variable name: l / O / I", N803 "Argument name O should be lowercase", N801 "Class name user_account should use CapWords" bataya; refactored function ne naam se kaam batane wale chhote functions (summarize, _transform_t1) de kar 40 se 23 line kiye aur C901 pass kiya. Naam "achha" hai ya nahi, ye tool nahi tay karta.**`,
  points:[
    `**Analogy:** dukaan ke dabbon par label: "dal", "chawal" vs "d1", "d2".`,
    `**Naam kaam batate hain (asli bura):** def f(l, O, I): d = 0 ... ruff ne l, O, I par E741 ambiguous (1, l, I, O dekhne me ek jaise) diya.`,
    `**Convention (asli):** Python me class CapWords, function/variable snake_case; ruff N801 "user_account" par, N802 "GetData" par, N803 "A" par bola. Java me class PascalCase, method camelCase.`,
    `**Intent batao:** total_after_discount, is_weekend_offer; type ya implementation nahi (accountList nahi, accounts).`,
    `**Bool ke naam:** is_, has_, can_ (isWeekendOffer).`,
    `**Chhote functions (asli):** refactor me _transform_t1(), summarize(): har ek ek kaam; process_new ab 4 line; ruff C901 pass.`,
    `**Kitna chhota:** "ek screen me samajh aa jaye" aur ek abstraction level par. Line ginti ka koi jaadui number nahi.`,
    `**Parameters kam:** 7 arguments (mera process) smell; object me samet'o (parameter object).`,
    `**Comment:** "kyun" likho, "kya" nahi; code khud "kya" bataye. Purana comment jhootha ho jata hai.`,
    `**Early return / guard clause:** gehri nesting ki jagah pehle galat case nikalo (mera _transform_t1 me "if not f: return").`,
    `**Magic numbers:** 0.18, 30 ko naam do (GST_RATE, COD_FEE). Mere god class me ye seedhe likhe the.`,
    `**Padhne wale ke liye:** code review me poocho: naya insaan 5 minute me samjhega? Ye naapa nahi, meri kasauti.`
  ],
  code:{demo:false,src:`# bura
def f(l, O, I):
    d = 0
    for x in l: d += x
    return d
# achha
def total_price(items):
    return sum(item.price for item in items)

# guard clause
def transform(d, enabled):
    if not enabled:
        return list(d)
    ...`,note:NOTE},
  mistakes:[`Ek akshar ke ambiguous naam (l, O, I).`,`Magic numbers bina naam ke.`],
  quiz:[{q:'Achha function naam kaisa hota hai?',a:'Jo kaam (intent) bataye: total_after_discount, is_weekend_offer.'},{q:'Guard clause kya hai?',a:'Galat/khaas case pehle return kar dena, taaki baaki code gehri nesting me na ho.'}],
  recap:`Naam intent batate hain, chhote functions ek kaam, guard clause, magic numbers ko naam. Tool sirf convention pakadta hai.`,
  can:[`Bure naam ko behtar naam se badal sakta/sakti hoon.`,`Guard clause se nesting kam kar sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

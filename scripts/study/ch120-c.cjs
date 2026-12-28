// Stage 8.2 · Chapter c8-2-2 Behavioural Patterns · topics 11-15
const NOTE = 'Asli maine (Ubuntu 24.04 VM, OpenJDK 21.0.12, Node 22.23.4, Express 4.22.3 sirf 127.0.0.1 par; sab chhote programs mere likhe): Strategy (discount engine: flat/percent/festival/coupon, runtime swap, switch version), Observer (StockTicker, subscribe/unsubscribe, ek kharab observer baaki ko rok deta hai, notify ke dauran unsubscribe par ConcurrentModificationException, CopyOnWriteArrayList, lapsed listener GC test), Command (editor undo/redo, macro, redo stack clear, 100000 commands ki history), State (vending machine), Template Method (final run()), Chain of Responsibility (auth/rate/validate, order ka asar) aur asli Express middleware (logger>auth>rate>handler, error handler, next() bhoolne par timeout), Iterator (Range, tree in-order, fail-fast, Iterator.remove), Visitor (Show/Eval/Depth) aur sealed+switch vikalp, Mediator (chat room), Memento (snapshots, 1000 snapshots ~1.5M chars), Node EventEmitter (once, listener throws, error event, MaxListeners warning), Java PropertyChangeSupport. Mere bug/mixed: unsubscribe-during-notify me 2 observers par exception nahi aaya, 3-4 par aaya (pehla test bhram me daalne wala tha); lapsed listener GC test pehle run me galat nikla (variable stack me tha), alag method me dobara kiya, ek run, nondeterministic; vending test me enum S likha par use nahi kiya; Express 404 me HTML body aayi; Visitor wale Java me sealed+switch chhota hai (visitor har language me zaroori nahi); sab timing aur memory ginti ek run ki. Nahi chalaya: Spring events, RxJava/reactive streams, Redux, DOM events, thread-safe observer under load, Strategy ki speed, Visitor ka double dispatch bytecode, asli interview ka format/judge. Sab outputs ek hi run ke. Asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:11, icon:'rotate', title:'Practice: build a text editor with undo/redo using Command',
  hook:`Practice page; asli judge nahi chalaya. **Maine Java me editor banaya: Ins/Del/Macro commands, undo aur redo stack. 'Hello, wo' -> undo 'Hello, world' -> undo 'Hello' -> redo 'Hello, world'; naye command par redo saaf; macro ek undo me poora wapas; khaali undo false; 100000 commands ki history unbounded.**`,
  points:[
    `**Goal:** text editor jisme insert, delete, undo, redo, macro ho.`,
    `**Step 1:** interface Cmd { exec(); undo(); }`,
    `**Step 2:** Ins(text): exec append, undo utna kaat do.`,
    `**Step 3:** Del(n): exec me hataya hua text yaad rakho; undo me wapas jodo.`,
    `**Step 4:** Editor me do stacks; run() exec karke undo stack me daale aur redo saaf kare.`,
    `**Result (asli):** Hello + ", world" + del 3 = 'Hello, wo'; undo 'Hello, world'; undo 'Hello'; redo 'Hello, world'.`,
    `**Redo clear (asli):** undo ke baad "!" likha to redo stack khaali, redo() false.`,
    `**Macro (asli):** ab + cd + del 1 = 'abc'; ek undo => ''.`,
    `**Edge (asli):** khaali stack par undo false, crash nahi; Del jab text se zyada maange to min(n, length) hi hataya.`,
    `**Memory (asli):** 100000 Ins ke baad undo stack me 100000 objects. Limit lagao.`,
    `**Khud badhao:** cursor position, insert beech me, history cap, save-point, Memento se tulna. Maine cursor wala version nahi banaya.`,
    `**Judge:** asli judge nahi chala; undo/redo ke sequence ke test khud likho.`
  ],
  code:{demo:false,src:`class Del implements Cmd {
  Doc d; int n; String removed = "";
  public void exec() {
    int k = Math.min(n, d.sb.length());
    removed = d.sb.substring(d.sb.length() - k);
    d.sb.setLength(d.sb.length() - k);
  }
  public void undo() { d.sb.append(removed); }
}`,note:NOTE},
  mistakes:[`Delete ka undo bina hataye hue text yaad rakhe likhna.`,`Redo stack na saaf karna.`],
  quiz:[{q:'Naye command ke baad redo stack?',a:'Saaf ho jaata hai.'},{q:'Del ko undo ke liye kya yaad rakhna padta hai?',a:'Jo text hataya gaya.'}],
  recap:`Editor ke Command me exec, undo, do stacks aur history ki limit zaroori hain.`,
  can:[`Undo/redo editor bana sakta/sakti hoon.`,`Macro command likh sakta/sakti hoon.`] },
{ i:12, icon:'box', title:'Practice: model a vending machine with State',
  hook:`Practice page; asli judge nahi chalaya. **Maine Java me vending machine banaya: Idle aur HasMoney states; bina coin ke "insert coin first", coin 10 par COLA "need 20 more", 20 aur dalne par "dispensed COLA change=0", stock 0 par "sold out COLA", 75 ka refund, "unknown item". Maine sirf do states banaye aur ek unused enum chhoda tha.**`,
  points:[
    `**Goal:** vending machine ke states aur transitions model karo.`,
    `**Step 1 (states):** Idle, HasMoney (mere code me). Aap Dispensing aur OutOfStock bhi jod sakte ho; maine nahi jode.`,
    `**Step 2 (events):** coin, select, refund. Har state har event ke liye tay kare.`,
    `**Step 3 (table):** Idle: coin => HasMoney; select/refund => message. HasMoney: coin => jodo; select => dispense ya message; refund => Idle.`,
    `**Result (asli):** [insert coin first, nothing to refund, need 20 more, dispensed COLA change=0, sold out COLA, refunded 75, unknown item].`,
    `**Stock (asli):** COLA 1 se 0, CHIPS 2 raha; sold out par balance 50 bana raha.`,
    `**Change (asli):** price se zyada paisa ho to bacha hua change batana; mere test me 0 tha, zyada ka test maine nahi chalaya.`,
    `**Illegal moves:** har state ke liye saaf message; chup rehna sabse bura.`,
    `**Mera bug:** enum S likha jo kahin use nahi hua; hata diya hota.`,
    `**Test sujhav:** state transition table ke har cell ka ek test.`,
    `**Khud badhao:** Dispensing state (hardware fail), OutOfStock state, coin denomination, timeout par auto-refund.`,
    `**Judge:** asli judge nahi chala; transition table ke har cell ka test khud likho.`
  ],
  code:{demo:false,src:`class HasMoney implements St {
  public St select(V v, String i) {
    int p = v.price.getOrDefault(i, -1);
    if (p < 0) { v.log.add("unknown item"); return this; }
    if (v.stock.get(i) == 0) { v.log.add("sold out " + i); return this; }
    if (v.bal < p) { v.log.add("need " + (p - v.bal) + " more"); return this; }
    v.bal -= p; v.stock.merge(i, -1, Integer::sum);
    v.log.add("dispensed " + i + " change=" + v.bal); v.bal = 0; return new Idle();
  }
}`,note:NOTE},
  mistakes:[`Har state ke liye har event tay na karna.`,`Unused states ya enum chhod dena.`],
  quiz:[{q:'Sold out par state kya rahi (mere run me)?',a:'HasMoney hi rahi, balance bana raha.'},{q:'Dispense ke baad state?',a:'Idle.'}],
  recap:`Vending ke har state-event jode ka jawab tay karo aur transition table se test karo.`,
  can:[`Vending machine State se bana sakta/sakti hoon.`,`Transition table se test bana sakta/sakti hoon.`] },
{ i:13, icon:'help', title:'Interview: Strategy vs State pattern',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere Java demo: Strategy me Cart ko client ne discount diya (runtime swap 1800 se 1600); State me vending ne khud agli state lautayi (Idle, HasMoney). Dono ka class diagram ek jaisa; farq kaun badalta hai aur kyun.**`,
  points:[
    `**Sawal:** dono ek jaise lagte hain, farq batao.`,
    `**Mera ek line ka jawab:** Strategy me client algorithm chunta hai; State me object khud state badalta hai aur bartav badalta hai.`,
    `**Dhaancha:** dono me context ek interface ka reference rakhta hai aur kaam uske hawale karta hai.`,
    `**Strategy udaharan (asli):** Cart(2000) PCT 1800, FEST 1600; strategy bahar se set hui.`,
    `**State udaharan (asli):** vending me coin dalte hi Idle se HasMoney; transition andar hua.`,
    `**Koi ek doosre ko jaanta hai?** State objects agli state jaante hain; Strategy objects ek-doosre ko nahi.`,
    `**Intent:** Strategy: tareeka badlo; State: halat ke hisaab se bartav.`,
    `**Kab konsa:** vikalp bahar se chunne hain => Strategy; lifecycle/transition hai => State.`,
    `**Follow-up:** Strategy me if-else kyun nahi? Naya tareeka bina edit ke juda (mera "unknown COUPON" test).`,
    `**Follow-up 2:** State me enum+switch kab theek? 2-3 states ho to (meri rai).`,
    `**Galti:** diagram dekhkar dono ko ek bata dena.`,
    `**Judge:** interview ka koi asli maap nahi; ye mera tareeka hai, Java 21 ke chhote demo ke aadhar par.`
  ],
  code:{demo:false,src:`// Strategy: bahar se chuna
cart.setDiscount(new Festival());
// State: andar se badla
void coin(int c) { st = st.coin(this, c); }`,note:NOTE},
  mistakes:[`Dono ko ek hi pattern bol dena.`,`Udaharan na dena.`],
  quiz:[{q:'Strategy aur State ka sabse seedha farq?',a:'Strategy client chunta hai, State object khud badalta hai.'},{q:'State ke ConcreteStates kya jaante hain?',a:'Agli state kaun si hogi.'}],
  recap:`Dhaancha ek, par Strategy bahar se chuni jaati hai aur State andar se badalti hai.`,
  can:[`Farq udaharan ke saath bata sakta/sakti hoon.`,`Dono ke follow-up sambhal sakta/sakti hoon.`] },
{ i:14, icon:'search', title:'Interview: Where have you seen Observer in real frameworks?',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mere asli run: Node EventEmitter (once, ek listener throw karne par emit throw aur doosra listener nahi chala, error event bina listener par throw, 11 listeners par MaxListenersExceededWarning) aur Java PropertyChangeSupport (barabar value par event nahi). Baaki frameworks maine chalaye nahi.**`,
  points:[
    `**Sawal:** real frameworks me Observer kahan dikha?`,
    `**Node EventEmitter (asli):** e.on("price", fn); emit par sab listeners chale: A1 B1 once1 A2 B2; once ek hi baar chala.`,
    `**EventEmitter ki galti (asli):** ek listener ne throw kiya to emit throw hua aur doosra listener nahi chala. Meri Java wali galti jaisi.`,
    `**Leak chetavani (asli):** 11 listeners par MaxListenersExceededWarning "Possible EventEmitter memory leak". Ye lapsed listener ka built-in sanket hai.`,
    `**error event (asli):** bina listener ke emit("error") throw karta hai; koi event bina listener ke false lautata hai.`,
    `**Java PropertyChangeSupport (asli):** set(1), set(1), set(2) par sirf do event aaye (0->1, 1->2); barabar value par nahi bhejta.`,
    `**Theory, verify karo:** DOM addEventListener, Swing ActionListener, Android click listeners, Spring ApplicationEvent, RxJS Observable. Ye maine chalaye nahi.`,
    `**React/Redux (theory, verify karo):** subscribe/store jaisa idea hai; maine chalaya nahi.`,
    `**Message queue se farq:** Observer ek hi process me; Kafka/RabbitMQ alag process aur durable. Yahan keval baat, maine nahi chalaya.`,
    `**Follow-up:** unsubscribe kaise? removeListener/off; hamesha jod ke hatao.`,
    `**Follow-up 2:** observers ka order aur sync/async? EventEmitter sync chalata hai (mere run me emit ke andar hi chale).`,
    `**Judge:** interview ka koi asli maap nahi; Node 22 aur Java 21 ke mere chhote run.`
  ],
  code:{demo:false,src:`const EE = require('events');
const e = new EE();
e.on('price', p => console.log('A', p));
e.once('price', p => console.log('once', p));
e.emit('price', 1);   // A 1, once 1
e.emit('price', 2);   // A 2
e.listenerCount('price');   // 1`,note:NOTE},
  mistakes:[`Framework ke naam ratkar bina udaharan ke bolna.`,`Unsubscribe aur leak ka zikr na karna.`],
  quiz:[{q:'EventEmitter me ek listener throw kare to kya hua (mere run me)?',a:'emit throw hua aur agla listener nahi chala.'},{q:'Observer aur message queue ka farq?',a:'Observer ek process me hota hai; queue alag processes aur durable.'}],
  recap:`Observer EventEmitter, PropertyChangeSupport jaise framework me dikhta hai; leak aur exception ka dhyaan.`,
  can:[`Teen framework udaharan de sakta/sakti hoon.`,`Observer ki galtiyan bata sakta/sakti hoon.`] },
{ i:15, icon:'link', title:'Interview: Explain Chain of Responsibility with Express middleware',
  hook:`Interview page; ye mera tareeka hai, naapi hui cheez nahi. **Mera asli Express 4.22.3 run (127.0.0.1): chain=logger>auth>rate>handler; bina token logger>auth par ruka 401; throw par errorHandler 500; next() bhoolne par timeout; Java me handler order badalne se rate counter 3 vs 0.**`,
  points:[
    `**Sawal:** Express middleware ko Chain of Responsibility se samjhao.`,
    `**Mera jawab:** har middleware (req, res, next) leta hai; kaam kare, jawab de de ya next() se aage bheje.`,
    `**Asli chain:** logger > auth > rate > handler; sab theek par 200 "paid".`,
    `**Short-circuit (asli):** x-token nahi to auth ne 401 bheja aur rate/handler nahi chale.`,
    `**Error handler (asli):** boom me throw; 4-argument middleware ne pakda, 500 "err:x".`,
    `**next() bhool jaana (asli):** na next() na send => 800 ms me jawab nahi, TIMEOUT. Sabse aam galti.`,
    `**Order (asli, Java):** kharab request ko Rate se pehle Valid rok de to Rate counter 0, warna 3. Order business faisla hai.`,
    `**Pure CoR vs Express:** classic CoR me ek handler sambhalta hai; Express me kai middleware milkar kaam karte hain (log, auth, parse). Ye meri vyakhya hai.`,
    `**404 (asli):** koi route match nahi to Express ka default 404.`,
    `**Faayda:** concerns alag, jodna-ghatana aasan. Nuksaan: debug karna ki request kahan ruki.`,
    `**Follow-up:** async handler me error? Express 4 me async error ko khud next(err) karna padta hai (theory, verify karo; maine nahi chalaya).`,
    `**Judge:** interview ka koi asli maap nahi; mera Express 4.22.3 run sirf 127.0.0.1 par.`
  ],
  code:{demo:false,src:`app.use((q, r, n) => { log.push('auth'); if (!q.headers['x-token']) return r.status(401).send('no token'); n(); });
app.use((q, r, n) => { log.push('rate'); n(); });
app.get('/pay', (q, r) => r.send('paid'));
app.use((e, q, r, n) => r.status(500).send('err:' + e.message));   // error handler`,note:NOTE},
  mistakes:[`next() bhoolna.`,`Error handler ko 4 arguments ke bina likhna.`],
  quiz:[{q:'Bina token par kaunsa middleware tak chain gayi?',a:'logger aur auth tak, phir 401.'},{q:'Express me error handler kaise pehchana jaata hai?',a:'Chaar arguments (e, req, res, next) se.'}],
  recap:`Express middleware ek chain hai; short-circuit, next() aur order samjho.`,
  can:[`CoR ko Express se samjha sakta/sakti hoon.`,`next() aur error handler ka rol bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

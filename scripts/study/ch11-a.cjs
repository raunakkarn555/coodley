// Stage 1.3 · Chapter c1-3-5 (Prototypes, this & OOP) · topics 0-7
module.exports = [
{ i:0, slug:'prototype-chain', icon:'branch', title:'Prototype chain — __proto__, Object.getPrototypeOf(), property lookup',
  hook:`Tumhare ghar me ek **purani almari** hai. Tum usme apna saaman dhundhte ho — nahi mila to **papa ke kamre ki almari** dekhte ho, wahan bhi nahi to **dadaji ki almari**, aur aakhir me ghar ka **godown**. Jahan pehle mil gaya wahin se utha liya. Agar kahin nahi mila to \"nahi hai\". JavaScript me **har object ke peeche ek chhupa hua \"agla object\" (uska prototype)** hota hai, aur uske peeche bhi ek, aur aise ek **zanjeer (chain)** jo aakhir me [[null]] par khatam hoti hai. Tum kisi property ko maangte ho to JS **pehle object me**, phir **uske prototype me**, phir **uske prototype me** dhundhta hai. Isi ko **prototype chain** kehte hain, aur ye JS ka asli inheritance ka tareeka hai — [[class]] bhi isi par bana hai.`,
  points:[
    `**Har object ke paas ek chhupa link hota hai ([[[[Prototype]]]]):** wo link kisi **doosre object** ya [[null]] ko point karta hai. Ye wahi \"papa\" object hai jisse properties **udhaar** (inherit) li ja sakti hain. Is link ko seedha padhne ka sahi tareeka **[[Object.getPrototypeOf(obj)]]** hai (aur set karne ka [[Object.setPrototypeOf]], jo dheema hai — avoid karo).`,
    `**[[__proto__]]:** purane browsers ka diya hua shortcut ([[obj.__proto__]]) jo wahi link dikhata hai. Aaj bhi chalta hai (aur purane code me bahut milega), par **standard ka naya tareeka [[Object.getPrototypeOf]]** hai. [[__proto__]] ko apne code me mat likho; sirf pehchano.`,
    `**Lookup ka niyam (get):** [[obj.x]] likhne par: (1) [[obj]] ki **apni** property [[x]] hai? to wahi. (2) Nahi to [[obj]] ke **prototype** me dekho. (3) Wahan bhi nahi to uske prototype me... (4) [[null]] tak pahunch gaye aur nahi mila to [[undefined]]. **Pehla jo mil jaye wahi jeet-ta hai.** Isiliye child ka same naam ka method parent ke method ko **dhak** leta hai (shadowing).`,
    `**Zanjeer ka aakhir:** zyadatar objects ki chain: [[obj]] → [[Object.prototype]] → [[null]]. Array ki: [[arr]] → [[Array.prototype]] → [[Object.prototype]] → [[null]]. Function ki: [[fn]] → [[Function.prototype]] → [[Object.prototype]] → [[null]]. Isi wajah se har array par [[map]] (Array.prototype me) aur har object par [[toString]], [[hasOwnProperty]] (Object.prototype me) mil jata hai, bina unhe tumhare likhe.`,
    `**Assignment (set) alag hai:** [[obj.x = 5]] **hamesha obj me hi** property banata hai (prototype ko nahi chhuta). Agar prototype me [[x]] pehle se thi to ab [[obj]] ki apni [[x]] us par **parda daal deti hai** (shadow). Isse prototype ki value badalti nahi. (Setter ya read-only property wale special cases chhodke.)`,
    `**Do alag \"prototype\" ka confusion (sabse zaroori):** (a) **[[Object.getPrototypeOf(x)]]** — object ka chhupa link: \"mera papa kaun hai\". (b) **[[Func.prototype]]** — ek **normal property jo sirf functions (constructors) par hoti hai**: \"mujhse bane (new se) objects ka papa kaun hoga\". Dono jude hain: [[Object.getPrototypeOf(new Dog())]] **barabar hai** [[Dog.prototype]] ke. [[Dog.prototype]] naye bachon ka papa hai, [[Dog]] ka apna papa [[Function.prototype]] hai.`,
    `**[[constructor]] property:** [[Dog.prototype.constructor]] wapas [[Dog]] ko point karta hai, isliye [[d.constructor === Dog]] true. Ye bas ek aam property hai jo prototype se milti hai; agar tum [[Dog.prototype]] ko poora naye object se badal do to ye link toot jata hai (agle-agle topics me).`,
    `**[[instanceof]] aur chain ki jaanch:** [[x instanceof Dog]] ka matlab \"kya [[Dog.prototype]] x ki chain me kahin hai?\". [[Dog.prototype.isPrototypeOf(x)]] bhi wahi. [[in]] operator **chain bhar ki** properties dhundhta hai; [[Object.hasOwn(obj, k)]] sirf **apni** (pichhle chapter ka topic). [[for...in]] chain ki **enumerable** keys bhi dikha deta hai.`,
    `**Methods sabke liye ek hi jagah:** class ya constructor ke methods [[Dog.prototype]] par **ek baar** rehte hain aur saare objects chain se wahi use karte hain — isliye memory bachti hai. **[[Object.create(null)]]** se aisa object bante hai jiski chain me kuch nahi (na [[toString]], na kuch). **Aur ek savdhani:** built-in prototypes ([[Array.prototype]], [[Object.prototype]]) me apne methods mat jodo — baaki libraries se takraav aur future JS se clash ho sakta hai.`],
  code:{demo:false, src:`const animal = { eats: true, speak() { return "kuch awaaz"; } };
const dog = Object.create(animal);        // dog ka prototype = animal
dog.barks = true;

console.log(dog.barks);                   // true   (apni)
console.log(dog.eats);                    // true   (animal se mili)
console.log(dog.speak());                 // "kuch awaaz" (chain se)
console.log(Object.getPrototypeOf(dog) === animal);  // true
console.log(Object.hasOwn(dog, "eats"));  // false  (apni nahi)
console.log("eats" in dog);               // true   (chain me hai)

dog.speak = function () { return "Bhow!"; };     // set: dog me apni, animal ko nahi chhuta
console.log(dog.speak(), animal.speak());        // "Bhow!" "kuch awaaz"
delete dog.speak;
console.log(dog.speak());                        // "kuch awaaz" (parda hat gaya)

// asli chain: Dog -> Dog.prototype -> Object.prototype -> null
function Dog(name) { this.name = name; }
Dog.prototype.bark = function () { return this.name + " bhonkta hai"; };
const d = new Dog("Moti");

console.log(d.bark());                                       // "Moti bhonkta hai"
console.log(Object.getPrototypeOf(d) === Dog.prototype);     // true   (dono prototype jude)
console.log(d.constructor === Dog);                          // true
console.log(Object.getPrototypeOf(Dog.prototype) === Object.prototype); // true
console.log(Object.getPrototypeOf(Object.prototype));        // null    (zanjeer ka ant)
console.log(d instanceof Dog, d instanceof Object);          // true true
console.log([].map === Array.prototype.map);                 // true   (methods ek hi jagah)`, note:`Property **pehle apni, phir papa, phir dada... [[null]] tak**. Padhna chain se, likhna apne object me.`},
  mistakes:[
    `[[obj.prototype]] aur [[Object.getPrototypeOf(obj)]] ko ek samajhna. [[prototype]] sirf functions/classes par hoti hai (naye bachon ka papa). Kisi bhi object ka asli papa [[Object.getPrototypeOf(obj)]] se milta hai.`,
    `Sochna ki [[child.x = 5]] prototype ki [[x]] ko badal deta hai. Wo child me **apni nayi [[x]]** banata hai; prototype jyon ka tyon rehta hai. Aur built-in prototypes (Array.prototype) me apne methods jodna bhi galat hai.`],
  quiz:[
    {q:`[[d.bark()]] bulane par JS method kahan dhundhta hai (kram me)?`, a:`Pehle [[d]] ki apni properties, phir [[Dog.prototype]] (yahan [[bark]] mil jata hai), nahi milta to [[Object.prototype]], phir [[null]] — tab [[undefined]].`},
    {q:`[[Dog.prototype]] aur [[Object.getPrototypeOf(Dog)]] me kya fark hai?`, a:`[[Dog.prototype]] wo object hai jo [[new Dog()]] se bane objects ka papa banega. [[Object.getPrototypeOf(Dog)]] khud function [[Dog]] ka papa hai, jo [[Function.prototype]] hai.`}],
  recap:`Har object ka ek chhupa papa-link; property pehle apni, phir chain me upar [[null]] tak; likhna hamesha apne object me (shadowing); functions ki prototype property naye objects ka papa hai; getPrototypeOf, instanceof, in vs hasOwn.`,
  can:[`Prototype chain me property lookup ka kram aur shadowing samjha sakte ho`, `prototype property aur getPrototypeOf ka farak saaf bata sakte ho`] },

{ i:1, slug:'call-apply-bind', icon:'pointer', title:'Function.prototype — .call(thisArg, ...args), .apply(thisArg, [args]), .bind(thisArg)',
  hook:`Tum kisi **dost ka pen** maang ke apna kaam likhte ho — kaam tumhara hai, par **pen** (aur uski style) dost ki hai. Ya kisi aur ke **gaadi ka istemal** apni yatra ke liye. JavaScript me function ek aisa hi \"pen\" hai, aur **[[this]]** wo \"kiska pen\" hai jise function istemal karta hai. Normally [[this]] us object se tay hota hai jis par tum method bulate ho. **[[call]], [[apply]], [[bind]]** teeno tumhe ye **seedha tay karne** dete hain: \"is function ko chalao, par [[this]] ko **ye wala object** maan kar\". Ye teeno functions ke apne methods hain (Function.prototype par), isliye har function par milte hain.`,
  points:[
    `**Teeno ki ek line:** **[[call]]** — turant chalao, arguments **ek-ek karke** do. **[[apply]]** — turant chalao, arguments **ek array me** do. **[[bind]]** — turant mat chalao, **ek naya function** lautao jisme [[this]] (aur chaho to kuch arguments) **hamesha ke liye jode** hon.`,
    `**[[fn.call(thisArg, a, b)]]:** [[fn]] ko is tarah chalata hai jaise [[this]] = [[thisArg]], aur arguments [[a]], [[b]]. Return value wahi jo [[fn]] lautaye. Yaad rakhne ka tareeka: **C**all = **C**omma (comma se alag-alag arguments).`,
    `**[[fn.apply(thisArg, [a, b])]]:** bilkul [[call]] jaisa, par arguments ek **array** (ya array-like) me. **A**pply = **A**rray. Jab arguments pehle se array me hon (jaise [[Math.max.apply(null, nums)]]) tab kaam aata tha. Aaj spread se wahi [[Math.max(...nums)]] likha jata hai, to [[apply]] ka use kam ho gaya.`,
    `**[[const f2 = fn.bind(thisArg, a)]]:** naya function [[f2]] banata hai jo bulane par [[fn]] ko [[this = thisArg]] ke saath chalata hai, aur **pehla argument [[a]] pehle se bhara** hota hai (**partial application**). [[f2(b)]] likhne par [[fn(a, b)]] chalta hai. Kaam turant nahi, **baad me** — event handlers aur callbacks ke liye bilkul sahi.`,
    `**Sabse mashhoor use: khoya hua [[this]] wapas laana.** [[const g = user.greet;]] karke bulao to [[this]] kho jata hai ([[g()]] me [[user]] nahi). [[const g = user.greet.bind(user);]] se [[this]] hamesha [[user]] rehta hai, chahe [[g]] kahin bhi pass ho (callback, [[setTimeout]], event). Class me aksar [[this.handle = this.handle.bind(this)]] isi liye likha jata tha.`,
    `**Methods udhaar lena (borrowing):** array jaisi cheezein ([[arguments]], NodeList) par array ke methods: [[Array.prototype.slice.call(arguments)]]. Ya do object ke beech: [[user.greet.call(otherUser)]] — [[otherUser]] ke data par [[user]] ka method. Aaj [[Array.from]] aur spread zyada saaf hain, par purane code me ye bahut milta hai.`,
    `**[[bind]] ki baat jo yaad rakhni hai:** (1) bound function ka [[this]] **dobara badla nahi ja sakta** — [[bound.call(other)]] bhi [[this]] ko nahi badalta. (2) [[bind(thisArg, a)]] ke arguments **pehle** lagte hain, baad ke arguments uske baad. (3) [[new]] ke saath bound function chalao to bound [[this]] **ignore** ho jata hai. (4) Har baar [[bind]] ek **naya function** banata hai — isliye [[removeEventListener]] ke liye bound function ko variable me rakho.`,
    `**Partial application:** [[const double = multiply.bind(null, 2);]] — [[this]] ki zaroorat nahi ([[null]] do), bas pehla argument 2 pehle se fix. [[double(5)]] → [[10]]. Isse naye chhote functions banate hain.`,
    `**[[thisArg]] ki chhoti baatein:** [[null]]/[[undefined]] dene par sloppy mode me [[this]] global object ban jata hai, strict mode me [[undefined]] hi rehta hai. Primitive (jaise [[5]]) dene par sloppy me wo object (wrapper) ban jata hai. Arrow function par [[call/apply/bind]] [[this]] ko **nahi badal sakte** (agle-agle topics).`],
  code:{demo:false, src:`"use strict";

function intro(greeting, punct) {
  return greeting + ", main " + this.name + punct;
}
const asha = { name: "Asha" };
const bilal = { name: "Bilal" };

// call: turant, arguments ek-ek karke
console.log(intro.call(asha, "Namaste", "!"));          // "Namaste, main Asha!"
// apply: turant, arguments array me
console.log(intro.apply(bilal, ["Salaam", "."]));       // "Salaam, main Bilal."

// bind: naya function, this (aur kuch arguments) pehle se jode
const ashaIntro = intro.bind(asha, "Hello");
console.log(ashaIntro("?"));                            // "Hello, main Asha?"
console.log(ashaIntro.call(bilal, "?"));                // "Hello, main Asha?"  (bind ka this badalta nahi)

// khoya hua this
const user = { name: "Asha", greet() { return "Hi " + this.name; } };
const lost = user.greet;
// lost();                                              // TypeError (strict: this undefined)
const fixed = user.greet.bind(user);
console.log(fixed());                                   // "Hi Asha"
setTimeout(user.greet.bind(user), 0);                   // timer me bhi this sahi (Hi Asha)

// partial application
const multiply = (a, b) => a * b;
const double = multiply.bind(null, 2);
console.log(double(5));                                 // 10

// method udhaar lena + max
function listArgs() { return Array.prototype.slice.call(arguments); }
console.log(listArgs(1, 2, 3));                         // [1, 2, 3]
console.log(Math.max.apply(null, [4, 9, 2]), Math.max(...[4, 9, 2])); // 9 9`, note:`**call** = abhi + comma, **apply** = abhi + array, **bind** = naya function (this pakka). [[this]] kho gaya to [[bind]] se wapas.`},
  mistakes:[
    `[[setTimeout(user.greet, 100)]] ya [[button.addEventListener(\"click\", user.greet)]] likhna aur [[this]] ki ummeed karna. Method alag nikal kar pass hota hai to [[this]] kho jata hai. [[bind(user)]] ya [[() => user.greet()]] likho.`,
    `[[bind]] ko turant chalane wala samajhna ([[fn.bind(obj)]] ke baad kuch nahi chalta). [[bind]] naya function deta hai jise tumhe bulana padta hai. Aur bound function par [[call]] se [[this]] badalne ki koshish bekaar hai.`],
  quiz:[
    {q:`[[call]], [[apply]] aur [[bind]] ka ek-line farak batao.`, a:`[[call]]: turant chalao, arguments alag-alag. [[apply]]: turant chalao, arguments array me. [[bind]]: chalata nahi, [[this]] (aur kuch arguments) pakke karke naya function deta hai.`},
    {q:`[[const f = obj.method.bind(obj); f.call(other)]] me [[this]] kaun hoga?`, a:`[[obj]] hi. Bound function ka [[this]] pakka hota hai; [[call]]/[[apply]] use dobara nahi badal sakte.`}],
  recap:`Function ke methods: call (abhi, comma args), apply (abhi, array args), bind (naya function, pakka this + partial args). Khoya this bind se wapas; borrowing; bound this badla nahi jata; arrow par asar nahi.`,
  can:[`call/apply/bind me sahi chunav karke [[this]] set kar sakte ho`, `bind se partial application aur callback me [[this]] bachana jante ho`] },

{ i:2, slug:'this-binding-rules', icon:'target', title:'"this" — 4 binding rules: default (global/undefined), implicit, explicit (call/apply/bind), new',
  hook:`Tum agar bolo **\"main\"** to uska matlab **kaun** hai? Ye is par depend karta hai ki **bol kaun raha hai**. Tum bolo to \"main\" = tum; tumhara dost bole to \"main\" = dost. JavaScript ka **[[this]]** bilkul isi \"main\" jaisa hai: function ke andar [[this]] ka matlab **function ke likhe jaane se nahi, bulaye jaane ke tareeke se** tay hota hai. **Ek hi function, alag tareeke se bulane par alag [[this]].** Ye [[this]] ko sabse zyada confusing banata hai aur interview ka sabse pasandida sawal bhi. Iske sirf **4 niyam** hain (arrow function ka alag, agle topic me).`,
  points:[
    `**Pehla sawal poochho:** \"function **kaise bulaya gaya** (call-site)?\" — kahan likha gaya ye matter nahi karta (arrow ko chhodke). Phir 4 niyam me se jo lage wahi [[this]] hai.`,
    `**Niyam 1 — Default binding:** function ko **akele (bina object ke)** bulaya: [[fn()]]. Strict mode (modules, classes, [[\"use strict\"]]) me [[this]] = **[[undefined]]**. Sloppy (normal script) me [[this]] = **global object** ([[window]]/[[globalThis]]). Isiliye bina dhyan ke [[this.name]] likhne par ya to TypeError ya global se ajeeb value.`,
    `**Niyam 2 — Implicit binding:** function ko **object ke method ki tarah** bulaya: [[obj.fn()]]. **Dot ke baayen wala object** [[this]] banta hai. [[user.greet()]] me [[this = user]]. Zanjeer ho ([[a.b.fn()]]) to **aakhri dot ke baayen** wala ([[a.b]]).`,
    `**Niyam 3 — Explicit binding:** [[fn.call(obj)]], [[fn.apply(obj)]], [[fn.bind(obj)()]] — tum **khud** [[this]] tay karte ho (pichhla topic). Ye implicit se **zyada taqatwar** hai: [[user.greet.call(other)]] me [[this = other]], user nahi.`,
    `**Niyam 4 — [[new]] binding:** [[new Fn()]] se bulane par ek **bilkul naya khali object** banta hai aur wahi [[this]] banta hai; constructor use bharta hai aur wahi object lautata hai (agle-agle topic me).`,
    `**Priority (jab do niyam ek saath lagen):** **[[new]] > explicit ([[bind]]/[[call]]/[[apply]]) > implicit > default.** Jaise [[bound.call(other)]] me [[bind]] jeet-ta hai; [[obj.fn.call(other)]] me [[call]] ([[other]]) implicit ([[obj]]) se jeet-ta hai; [[new bound()]] me [[new]] [[bind]] se bhi upar.`,
    `**Sabse mashhoor jaal — implicit binding ka kho jana:** [[const f = obj.method; f();]] — ab dot nahi hai, to **default binding** (undefined/global). Waisa hi tab hota hai jab method ko **callback ki tarah pass** karo ([[setTimeout(obj.method)]], [[arr.map(obj.method)]], [[button.onclick = obj.method]]). **Hal:** [[bind]], arrow wrapper ([[() => obj.method()]]), ya class-field arrow.`,
    `**Nested function ka jaal:** method ke **andar** normal function likho aur uske andar [[this]] use karo — wo naya function **akele bulaya** jata hai, to uska [[this]] default (undefined/global) hai, method ka nahi. Arrow function use karne se [[this]] bahar wala mil jata hai (agle topic).`,
    `**Kuch aur jagah:** DOM event handler me ([[addEventListener]]) normal function ka [[this]] wo **element** hota hai jis par listener laga hai (next topics me). Classes aur ES modules hamesha **strict** hain, isliye wahan default binding [[undefined]] deta hai (global nahi). [[this]] **top-level** me module me [[undefined]] hai; Node ke purane CommonJS file me [[module.exports]] ({}).`],
  code:{demo:false, src:`"use strict";

function who() {
  return this && this.name;      // this undefined ho to bhi crash nahi
}

const a = { name: "A", who };
const b = { name: "B" };

// 1) default: akela call (strict me this = undefined)
console.log(who());                                // undefined

// 2) implicit: object ka method
console.log(a.who());                              // "A"

// 3) explicit: call / apply / bind
console.log(who.call(b));                          // "B"
console.log(a.who.call(b));                        // "B"  (explicit > implicit)
const bound = who.bind(b);
console.log(bound.call(a));                        // "B"  (bind ka this pakka)

// 4) new: naya object this banta hai
function Person(name) { this.name = name; }
const p = new Person("C");
console.log(p.name);                               // "C"
const BoundPerson = Person.bind({ name: "X" });
console.log(new BoundPerson().name === undefined); // true  (new > bind: bound this ignore, naya object)

// implicit binding ka kho jana
const user = { name: "Asha", hi() { return "Hi " + (this && this.name); } };
const lost = user.hi;
console.log(lost());                               // "Hi undefined"  (default binding)
console.log([1].map(user.hi)[0]);                  // "Hi undefined"  (callback me bhi kho gaya)
console.log([1].map(() => user.hi())[0]);          // "Hi Asha"       (wrapper se theek)

// nested normal function ka this
const counter = {
  name: "ctr",
  run() {
    function inner() { return this; }              // akela call: undefined
    const arrow = () => this.name;                 // bahar ka this
    return [inner(), arrow()];
  },
};
console.log(counter.run());                        // [undefined, "ctr"]`, note:`**Call-site dekho:** akela → default, [[obj.fn()]] → implicit, call/apply/bind → explicit, [[new]] → naya object. Priority: **new > explicit > implicit > default**.`},
  mistakes:[
    `[[this]] ko \"jis object me function likha hai\" samajhna. Wo \"jis tareeke se bulaya\" par depend karta hai: wahi function [[obj.fn()]] se [[this = obj]], aur [[const f = obj.fn; f()]] se [[this]] kho jata hai.`,
    `Method ke andar normal nested function me [[this]] use karna ya callback ke roop me method pass karna. Wahan [[this]] default ho jata hai. Arrow function ya [[bind]] lagao.`],
  quiz:[
    {q:`[[this]] ke 4 binding rules aur unki priority batao.`, a:`Default (akela call), implicit ([[obj.fn()]]), explicit ([[call/apply/bind]]), [[new]]. Priority: [[new]] > explicit > implicit > default.`},
    {q:`[[const f = user.greet; f();]] me [[this]] kyun kho jata hai?`, a:`Bulane ke waqt dot (object) nahi hai, to implicit binding nahi lagti aur default binding chalti hai ([[undefined]] strict me, global object sloppy me).`}],
  recap:`this call-site se tay hota hai: default (akela), implicit (obj.fn()), explicit (call/apply/bind), new. Priority new > explicit > implicit > default. Method alag nikalne/callback me dene par implicit khota hai.`,
  can:[`Kisi bhi function call me [[this]] kya hoga ye 4 niyam se bata sakte ho`, `Khoye hue [[this]] ka bug pehchan kar (bind/arrow wrapper se) theek kar sakte ho`] },

{ i:3, slug:'this-in-arrow-functions', icon:'right', title:'"this" in arrow functions — lexical this from definition scope',
  hook:`Tum **kiraye ke ghar** me rehte ho, par tumhara **pata** wahi hai jahan tumhari **company ne tumhe bheja** — tum kahin bhi jao, **\"mera ghar\" ka matlab wahi** jahan tum **rehte** ho, kisi aur ke bulane se nahi badalta. Arrow function ka [[this]] aisa hi hai: wo **apna [[this]] banata hi nahi**. Jahan wo **likha (define) gaya** hai, wahan ka [[this]] **uthakar yaad rakh leta hai** (isse **lexical this** kehte hain), aur kisi bhi tareeke se bulao wo nahi badalta. Pichhle topic ke 4 niyam arrow par **lagu hi nahi hote**. Isi wajah se callbacks ke andar arrow function [[this]] ki bahut badi pareshani door karta hai.`,
  points:[
    `**Arrow ka rule ek line me:** arrow function ke andar [[this]] **bilkul waisa hi hai** jaisa us jagah **jahan arrow likha gaya** — ek variable ki tarah **bahar ke scope se** liya jata hai. Isiliye ise \"lexical this\" kehte hain (lexical = code ki jagah se tay).`,
    `**Arrow me kya nahi hota:** apna **[[this]]**, [[arguments]], [[super]], [[new.target]] — ye sab bahar ke scope se lete hain. Isliye arrow me [[arguments]] chahiye to **rest ([[...args]])** use karo. Aur arrow **[[new]] se nahi chalta** (TypeError), constructor ya generator nahi ban sakta.`,
    `**[[call/apply/bind]] ka asar nahi:** [[arrow.call(obj)]] ya [[arrow.bind(obj)]] arrow ke [[this]] ko **nahi badalte** (arguments pass hote hain, par [[this]] nahi). Implicit ([[obj.arrow()]]) bhi nahi badalta. Isse pichhle topic ka priority-list yahan **bekaar** hai.`,
    `**Sabse kaam ka use — method ke andar callbacks:** [[setTimeout(() => this.tick(), 100)]], [[this.items.map(i => i * this.rate)]], [[promise.then(r => this.render(r))]]. Normal function me ye sab [[this]] kho dete the (isliye purane code me [[var self = this]] ya [[.bind(this)]] milta hai). Arrow ne wahi kaam saaf kar diya.`,
    `**Object ke method ke liye arrow GALAT hai:** [[const o = { name: \"A\", hi: () => this.name }]] me arrow ka [[this]] **object nahi**, bahar ka scope hai (module me [[undefined]], browser script me [[window]]). [[o.hi()]] se [[o.name]] nahi milta. Object ke methods ke liye **method shorthand** ([[hi() { ... }]]) ya normal function.`,
    `**Prototype methods aur constructors ke liye bhi nahi:** [[Dog.prototype.bark = () => this.name]] galat ([[this]] instance nahi). Constructor [[const Dog = () => {}]] par [[new]] error. Wahan normal function/class.`,
    `**Class me arrow field:** [[handle = () => { this.count++; }]] class field me arrow likho to har object ka apna [[handle]] banta hai jisme [[this]] **hamesha wo object** hai. Isse [[button.addEventListener(\"click\", this.handle)]] bina [[bind]] ke kaam karta hai (kimat: har object ke liye alag function, thodi extra memory).`,
    `**Event handler me dhyan:** [[button.addEventListener(\"click\", function () { this })]] me [[this]] element hota hai; par arrow me [[this]] bahar ka. Element chahiye to [[event.currentTarget]]. (Agle topic me.) **Chain me:** arrow ke andar arrow bhi wahi bahar ka [[this]] pakadta hai, kitne bhi level ho.`,
    `**Kab arrow, kab normal:** callbacks aur chhote helper functions → arrow. Object/class methods, prototype methods, jahan caller ko [[this]] tay karna ho (event handler me element), constructors → normal function ya method shorthand.`],
  code:{demo:false, src:`"use strict";

// 1) normal function callback me this kho deta hai; arrow bacha leta hai
const timer = {
  name: "T1",
  startOld() {
    setTimeout(function () {
      console.log("old:", this && this.name);     // Node: Timeout object ka this; browser strict: undefined
    }, 0);
  },
  startNew() {
    setTimeout(() => {
      console.log("new:", this.name);             // "T1"  (method ka this)
    }, 0);
  },
};
timer.startNew();                                  // new: T1

// 2) arrow ke andar this bahar se aata hai, call/bind se nahi badalta
const outer = {
  name: "outer",
  make() { return () => this.name; },
};
const arrow = outer.make();
console.log(arrow());                              // "outer"
console.log(arrow.call({ name: "other" }));        // "outer"  (call ka asar nahi)

// 3) object ke method ke liye arrow GALAT
const o = { name: "A", hi: () => typeof this };    // this = module ka bahar ka this
console.log(o.hi());                               // "undefined" (object nahi)
const o2 = { name: "A", hi() { return this.name; } };
console.log(o2.hi());                              // "A"

// 4) arrow constructor nahi
const Make = () => {};
// new Make();                                     // TypeError: Make is not a constructor

// 5) arrow me arguments nahi: rest use karo
const sum = (...nums) => nums.reduce((a, b) => a + b, 0);
console.log(sum(1, 2, 3));                         // 6

// 6) class field arrow: this hamesha instance
class Counter {
  count = 0;
  inc = () => { this.count++; return this.count; };
}
const { inc } = new Counter();                     // method alag nikala
console.log(inc(), inc());                         // 1 2  (this kho nahi gaya)`, note:`Arrow = **apna this nahi, bahar ka uthata hai** (jahan likha). Callbacks ke liye wardaan; object/prototype methods aur constructors ke liye nahi.`},
  mistakes:[
    `Object literal me method ko arrow banana ([[hi: () => this.name]]). [[this]] us object ko nahi dikhta. [[hi() { ... }]] likho. Aur arrow ko [[call/bind]] se [[this]] dene ki koshish bekaar hai.`,
    `Arrow me [[arguments]] use karna (bahar wale function ka milta hai ya ReferenceError) ya arrow ko constructor ki tarah [[new]] se bulana. Rest parameters aur normal function/class use karo.`],
  quiz:[
    {q:`Arrow function ka [[this]] kaise tay hota hai?`, a:`Arrow ka apna [[this]] hota hi nahi; wo jahan **likha gaya** wahan ke (bahar ke) scope ka [[this]] leta hai (lexical this), aur call/apply/bind/dot-calling use nahi badal sakte.`},
    {q:`[[setTimeout]] ke callback me [[this]] bachane ke teen tareeke batao.`, a:`(1) Arrow function callback. (2) [[.bind(this)]]. (3) Purana [[var self = this]] (closure se). Aajkal sabse saaf arrow function hai.`}],
  recap:`Arrow ka lexical this: bahar ke scope se, call/apply/bind/dot nahi badal sakte; callbacks ke liye bahut achha; object/prototype methods aur constructors ke liye galat; arrow me arguments nahi; class-field arrow se this bachta hai.`,
  can:[`Arrow aur normal function me [[this]] ka farak samjha sakte ho`, `Callbacks me [[this]] bachane ke liye sahi jagah arrow use kar sakte ho (aur galat jagah nahi)`] },

{ i:4, slug:'this-in-event-listeners-settimeout', icon:'ban', title:'"this" in event listeners, setTimeout — gotchas',
  hook:`Tumne **chai wale ko apna phone number diya** ki chai taiyar ho to call karna. Ab chai taiyar hui aur **chai wale ne call ki**. Phone par ab \"call karne wala\" **chai wala** hai, tum nahi. **Callbacks me aisa hi hota hai**: tum function ko kisi **aur ke hawale** karte ho (timer, button, event system) aur **wo** use apne tareeke se bulata hai — to function ka [[this]] ab **tumhare object ka nahi**, **bulane wale ke hisaab ka** ho jata hai. Isi se \"mera object ka [[this]] kho gaya\" wale sabse zyada bug aate hain: button ke click par aur [[setTimeout]] me.`,
  points:[
    `**Event listener me [[this]] (normal function):** [[el.addEventListener(\"click\", function () { ... })]] me [[this]] = **wo element jis par listener laga hai** (yaani [[event.currentTarget]]). Ye isliye ki browser handler ko element par \"method ki tarah\" bulata hai. (DOM chapter me events poore aayenge; yahan sirf [[this]] ka hissa.)`,
    `**Event listener me arrow function:** [[el.addEventListener(\"click\", () => { ... })]] me [[this]] **element nahi** — wo bahar ka scope ka [[this]] hai (module me [[undefined]], class method me instance). Element chahiye to [[event.currentTarget]] use karo (arrow ho ya normal, **hamesha sahi**). Isliye [[e.currentTarget]] ko [[this]] se zyada bharosemand maana jata hai.`,
    `**Sabse badi dikkat — object ka method handler bana do:** [[button.addEventListener(\"click\", user.onClick)]]. Handler me [[this]] ab **button element** hai, [[user]] nahi (kyunki browser ne wahi call kiya). [[this.name]] (user ki) [[undefined]]. Hal: [[user.onClick.bind(user)]], [[() => user.onClick()]], ya class-field arrow.`,
    `**[[removeEventListener]] aur bind:** [[bind]] har baar ek **naya function** banata hai. Agar [[addEventListener(\"click\", this.handle.bind(this))]] likha aur baad me [[removeEventListener(\"click\", this.handle.bind(this))]] — dono alag functions hain, to **hat nahi** jayega. Bound function ko **ek variable/field me rakho** aur wahi dono jagah do (ya [[{ signal }]] option se AbortController).`,
    `**[[handleEvent]] object:** [[addEventListener]] ko function ki jagah **ek object** bhi de sakte ho jiske paas [[handleEvent(e)]] method ho — tab [[this]] **wo object** hota hai (element nahi). Chhota aur saaf tareeka jo bind se bachata hai.`,
    `**[[setTimeout]]/[[setInterval]] me [[this]]:** callback ko **timer akele function ki tarah** bulata hai, to normal function ka [[this]] default binding hota hai (browser strict me [[undefined]], sloppy me [[window]]). **Node me** timer callback ka [[this]] ek [[Timeout]] object hota hai (alag chiz). Dono me tumhare object ka nahi. Hal: arrow callback ([[setTimeout(() => this.tick(), 1000)]]) ya [[bind]].`,
    `**Purane tareeke jo aaj bhi dikhte hain:** [[var self = this; setTimeout(function () { self.tick(); })]] (closure se), aur [[setTimeout(this.tick.bind(this), 1000)]]. Samajhne ke liye jaano; naye code me arrow.`,
    `**Doosre callbacks me bhi wahi:** [[arr.forEach(function () { this })]] ka [[this]] default (par [[forEach(fn, thisArg)]] ka doosra argument ye set kar sakta hai), [[promise.then(function () { this })]], [[fetch(...).then(...)]] — sab me normal function ka [[this]] tumhara object nahi. Rule: **callback kisi aur ko dene se pehle poochho: wo ise kaise bulayega?**`,
    `**Inline HTML ka [[onclick]]:** [[<button onclick=\"fn()\">]] ka [[this]] us HTML attribute me element hota hai, par naya code isko avoid karta hai. [[el.onclick = function () {}]] me bhi [[this]] element hota hai (addEventListener jaisa).`],
  code:{demo:false, src:`// Node me bhi EventTarget milta hai, to browser jaisa hi dekh sakte hain
const target = new EventTarget();
const user = {
  name: "Asha",
  onPing() { return "this is user? " + (this === user); },
};

// 1) normal function handler: this = jis par listener laga hai
target.addEventListener("ping", function () {
  console.log("normal fn, this === target:", this === target);   // true
});

// 2) arrow handler: this bahar ka (yahan top-level)
target.addEventListener("ping", () => {
  console.log("arrow, this === target:", this === target);        // false
});

// 3) object ka method seedha handler bana diya: this kho gaya
target.addEventListener("ping", user.onPing);                     // this = target, user nahi
// browser me e.currentTarget === target hamesha true (arrow ho ya normal);
// Node ka EventTarget is mamle me alag behave kar sakta hai, isliye yahan nahi chalaya

// 4) hal: bind ya wrapper
const bound = user.onPing.bind(user);
target.addEventListener("ping", () => console.log(bound()));       // "this is user? true"

// 5) bind se remove nahi hota (naya function): variable me rakho
target.addEventListener("ping", bound);
target.removeEventListener("ping", bound);                         // sahi: wahi function

// 6) handleEvent object: this = wo object
const handler = {
  count: 0,
  handleEvent(e) { this.count++; console.log("handleEvent this.count:", this.count); },
};
target.addEventListener("ping", handler);

target.dispatchEvent(new Event("ping"));

// setTimeout me this
const timer = {
  name: "T",
  bad()  { setTimeout(function () { console.log("bad:", this && this.name); }, 0); },
  good() { setTimeout(() => console.log("good:", this.name), 0); },
};
timer.bad();     // bad: undefined (ya Timeout object ka naam; tumhara T nahi)
timer.good();    // good: T`, note:`Callback dene se pehle poocho: **wo ise kaise bulayega?** Hal: arrow wrapper / [[bind]] (variable me rakho) / [[e.currentTarget]] / [[handleEvent]].`},
  mistakes:[
    `Object ke method ko seedha handler bana dena ([[addEventListener(\"click\", user.onClick)]]) aur [[this.name]] ki ummeed karna. Handler me [[this]] element hota hai. [[bind(user)]] ya arrow wrapper lagao.`,
    `[[addEventListener(..., fn.bind(this))]] ke baad [[removeEventListener(..., fn.bind(this))]] likhna. Dono alag functions hain, hat nahi payega. Bound function ko ek variable me rakho (ya [[AbortController]] ka [[signal]] option).`],
  quiz:[
    {q:`Event listener me normal function aur arrow function ka [[this]] kaise alag hai?`, a:`Normal function me [[this]] wo element hai jis par listener laga hai. Arrow me [[this]] bahar ke scope ka hai (element nahi). Dono me element ke liye bharosemand tareeka [[event.currentTarget]] hai.`},
    {q:`[[setTimeout(this.tick, 1000)]] me [[tick]] ke andar [[this]] kyun galat hota hai aur hal?`, a:`[[this.tick]] alag function ban kar timer ke hawale hota hai jo use akele bulata hai (default binding), to [[this]] tumhara object nahi. Hal: [[setTimeout(() => this.tick(), 1000)]] ya [[this.tick.bind(this)]].`}],
  recap:`Callback ka this bulane wale se tay hota hai. Listener me normal fn this = element; arrow this = bahar; e.currentTarget bharosemand. setTimeout me normal fn ka this default. Hal: arrow wrapper, bind (variable me), handleEvent.`,
  can:[`Event listener aur timer me [[this]] ke bug pehchan kar theek kar sakte ho`, `[[bind]] aur [[removeEventListener]] ke jaal se bach sakte ho`] },

{ i:5, slug:'new-keyword', icon:'cube', title:'new keyword — 4 steps: creates object, sets prototype, executes constructor, returns object',
  hook:`**Mithai ki dukaan** me ladoo ka ek saancha hai. Jab tum \"ek ladoo banao\" kehte ho, to karigar **chaar kaam** karta hai: (1) ek **khali thaali** uthata hai, (2) thaali par **dukaan ka naam (brand)** lagata hai, (3) **saanche se masala bharkar** ladoo banata hai, (4) tayyar **ladoo tumhe thama deta hai**. JavaScript me **[[new]]** bilkul yehi chaar kaam karta hai jab tum [[new Dog(\"Moti\")]] likhte ho: ek khali object banata hai, use [[Dog.prototype]] se jodta hai, constructor ko us par chalata hai, aur wo object tumhe lauta deta hai. Is jaadu ko samajhne ke baad [[class]] aur [[this]] dono ka dimaag khul jata hai.`,
  points:[
    `**[[new]] ke 4 kadam (yaad kar lo):** (1) ek **naya khali object** banata hai: [[{}]]. (2) us object ka **prototype** = [[Constructor.prototype]] set karta hai (taaki methods mil sakein). (3) constructor ko chalata hai jisme **[[this]] = wahi naya object** ([[this.name = ...]] se wo bharta hai). (4) **naya object wapas** karta hai (jab tak constructor khud koi doosra object na lautaye).`,
    `**Constructor function ka dhaancha:** [[function Dog(name) { this.name = name; }]] — naam **bade akshar se** (rivaaz) shuru, [[this]] par properties banao, aur [[return]] mat likho (zaroorat nahi). Methods [[Dog.prototype.bark = function () {}]] par rakho taaki sab objects share karein.`,
    `**Apna [[new]] likhna (samajhne ke liye):** [[function myNew(Ctor, ...args) { const obj = Object.create(Ctor.prototype); const result = Ctor.apply(obj, args); return (typeof result === \"object\" && result !== null) || typeof result === \"function\" ? result : obj; }]] — kadam 1+2 ek saath ([[Object.create]]), kadam 3 ([[apply]] se [[this = obj]]), kadam 4 (return).`,
    `**Constructor kuch return kare to:** agar constructor **koi object** lautaye to [[new]] wahi object deta hai (apna banaya hua bekaar jata hai). Agar **primitive** (number, string) lautaye ya kuch na lautaye to **ignore** ho jata hai aur naya object hi milta hai. Isliye constructor se aam taur par return nahi karte.`,
    `**[[new]] bhool gaye to:** [[Dog(\"Moti\")]] (bina new) normal function call hai — default binding: sloppy me [[this]] = global object, aur tum **global variable** [[name]] bana dete ho (bahut khatarnak bug); strict me [[this]] [[undefined]] hone se TypeError. **Bachne ka tareeka:** [[class]] (new ke bina TypeError deta hai) ya constructor ke andar [[if (!new.target) return new Dog(name);]].`,
    `**[[new.target]]:** constructor ke andar ye batata hai ki function [[new]] se bulaya gaya ya nahi (bina new ke [[undefined]]). Base class me [[if (new.target === Shape) throw ...]] se abstract class jaisa kaam bhi hota hai.`,
    `**Kaun [[new]] se chal sakte hain:** normal function declarations/expressions aur [[class]]. **Nahi:** arrow functions, method shorthand wale methods, async functions, generators — TypeError (\"is not a constructor\"). Built-ins: [[new Date()]], [[new Map()]], [[new Error()]] sab isi niyam par.`,
    `**Brackets aur [[Reflect.construct]]:** [[new Dog]] (bina bracket, bina arguments) bhi chalta hai ([[new Dog()]] ke barabar). [[Reflect.construct(Dog, [\"Moti\"])]] function-style me wahi kaam karta hai (dynamic arguments ke liye).`,
    `**[[class]] ke saath:** [[class Dog { constructor(name) { this.name = name; } }]] me bhi [[new Dog()]] wahi 4 kadam chalata hai; [[constructor]] wahi \"function body\" hai. Class me [[new]] ke bina bulaya to **TypeError**. Isi liye class constructor function se zyada surakshit hai.`],
  code:{demo:false, src:`function Dog(name) {
  this.name = name;               // kadam 3: this = naya object
}
Dog.prototype.bark = function () { return this.name + " bhonkta hai"; };

const d = new Dog("Moti");
console.log(d.bark());                                   // "Moti bhonkta hai"
console.log(Object.getPrototypeOf(d) === Dog.prototype); // true  (kadam 2)

// apna new: wahi 4 kadam
function myNew(Ctor, ...args) {
  const obj = Object.create(Ctor.prototype);            // kadam 1 + 2
  const result = Ctor.apply(obj, args);                  // kadam 3: this = obj
  const isObject = (typeof result === "object" && result !== null) || typeof result === "function";
  return isObject ? result : obj;                        // kadam 4
}
const d2 = myNew(Dog, "Sheru");
console.log(d2.bark(), d2 instanceof Dog);               // "Sheru bhonkta hai" true

// constructor object return kare to wahi milta hai
function Weird() { this.a = 1; return { b: 2 }; }
console.log(new Weird());                                // { b: 2 }
function Ignored() { this.a = 1; return 5; }
console.log(new Ignored());                              // Ignored { a: 1 }  (primitive ignore)

// new bhool gaye: new.target se bacho
function Safe(name) {
  if (!new.target) return new Safe(name);
  this.name = name;
}
console.log(Safe("A").name, new Safe("B").name);         // "A" "B"

// jo new se nahi chalte
const arrow = () => {};
// new arrow();                                           // TypeError: not a constructor

// class me new ke bina error
class Cat { constructor(n) { this.n = n; } }
// Cat("x");                                              // TypeError: Class constructor Cat cannot be invoked without 'new'
console.log(new Cat("Kitty").n);                         // "Kitty"`, note:`**new** = (1) khali object, (2) prototype jodo, (3) constructor chalao ([[this]] = wo), (4) object lautao.`},
  mistakes:[
    `Constructor function ko [[new]] ke bina bulana ([[Dog(\"Moti\")]]). Sloppy mode me [[this]] global ban jata hai aur global variables ban jate hain; strict me TypeError. [[new]] lagao, ya [[class]] use karo jo bina new error deta hai.`,
    `Constructor se object ya function return kar dena aur sochna ki [[this]] wala object milega. Object return karne par wahi milta hai, bana hua [[this]] bekaar jata hai. Constructor me aam taur par [[return]] mat likho.`],
  quiz:[
    {q:`[[new Dog(\"Moti\")]] andar se kaun se 4 kaam karta hai?`, a:`(1) naya khali object banata hai, (2) uska prototype [[Dog.prototype]] set karta hai, (3) [[Dog]] ko [[this = naya object]] ke saath chalata hai, (4) wo object lautata hai (jab tak constructor koi aur object na lautaye).`},
    {q:`Arrow function ko [[new]] se kyun nahi bulaya ja sakta?`, a:`Arrow ke paas apna [[this]] aur [[prototype]] property hota hi nahi, to [[new]] ke kadam 2 aur 3 ho hi nahi sakte. TypeError aata hai.`}],
  recap:`new: khali object → prototype = Ctor.prototype → constructor chalao (this = obj) → object lautao. Object return kare to wahi; primitive ignore. new bhool gaye to global/TypeError; new.target se bacho; arrow/method shorthand new se nahi chalte; class bina new TypeError deta hai.`,
  can:[`[[new]] ke 4 kadam batakar apna [[myNew]] likh sakte ho`, `[[new]] bhoolne ke bug aur constructor ke return ke niyam jante ho`] },

{ i:6, slug:'prototypal-inheritance-mixins', icon:'layers', title:'Prototypal inheritance — Object.create(proto), mixins pattern',
  hook:`Ek parivaar me **bachcha apne maa-baap se kuch sifat (gun) paata hai**, par uski **apni alag khasiyat** bhi hoti hai. Aur kai baar bachcha **ek hi parent ki nahi**, kai **ustadon** (guru) se alag-alag kala seekhta hai — ek se gaana, ek se tabla, ek se painting. JavaScript me **prototypal inheritance** pehla wala hai (ek papa-object ki chain se milna), aur **mixins** doosra wala (alag-alag jagah ke gun ek object me milaana), kyunki JS me ek object ka **sirf ek prototype** hota hai. Ye topic batata hai ki [[class]] ke peeche ka asli khel kya hai, aur jab ek se zyada \"parent\" chahiye to kya karte hain.`,
  points:[
    `**Object se object ka inheritance (sabse seedha):** [[const child = Object.create(parent);]] — [[child]] ka prototype [[parent]] ban gaya. Ab [[child]] par jo nahi milta wo [[parent]] me dhundha jata hai. (Is topic se pehle ke [[Object.create]] basics pichhle chapter me aur prototype chain pehle topic me — yahan hum uska **upyog** dekhte hain.) Ye JS ka sabse \"original\" inheritance hai: koi class nahi, bas **object se object**.`,
    `**Constructor functions ke saath purana tareeka:** child ko parent ka sab kuch dene ke **do** kaam: (1) **data**: child ke constructor me [[Animal.call(this, name);]] — parent ka constructor child ke [[this]] par chalao. (2) **methods**: [[Dog.prototype = Object.create(Animal.prototype);]] — Dog ke bachon ki chain me Animal ke methods aa jayein. Aur [[Dog.prototype.constructor = Dog;]] jodna mat bhoolo (wo link tootta hai).`,
    `**Galat shortcut:** [[Dog.prototype = Animal.prototype]] (seedha barabar kar dena) — ab dono ka **ek hi object** ho gaya, Dog me method jodoge to Animal me bhi chala jayega. Aur [[Dog.prototype = new Animal()]] — parent ka constructor beech me chal jata hai (galat data ya side effects). [[Object.create(Animal.prototype)]] hi sahi hai.`,
    `**Parent ka method bulana (super jaisa):** child ne method override kiya aur parent ka bhi chahiye: [[Animal.prototype.speak.call(this)]] (purani style). Class me yahi kaam [[super.speak()]] karta hai. Yani [[class]] us saare lamba pattern ka **saaf roop** hai ([[extends]] = Object.create + constructor chain).`,
    `**Class ke saath:** [[class Dog extends Animal { constructor(n) { super(n); } }]] andar se wahi karta hai — [[Dog.prototype]] ka prototype [[Animal.prototype]] set karta hai aur [[super()]] parent constructor ko [[this]] par chalata hai. Isliye [[typeof Dog]] \"function\" aur [[Object.getPrototypeOf(Dog.prototype) === Animal.prototype]] true hota hai.`,
    `**[[Object.setPrototypeOf(obj, proto)]]:** banane ke baad prototype badal deta hai. Kaam karta hai par **engine ke liye dheema** aur optimization tod deta hai — **banate waqt hi** [[Object.create]]/[[class]] se set karo. Aur bahut gehri inheritance chain (4-5 level) mushkil aur kamzor hoti hai.`,
    `**Sirf ek prototype ki seema:** ek object ka **sirf ek hi prototype** ho sakta hai, to **multiple inheritance nahi**. Par tumhe kabhi \"flying\" aur \"swimming\" dono ka gun ek object me chahiye (Duck). Iske liye **mixins**.`,
    `**Mixin kya hai:** ek object (ya function) jisme **kuch behaviour ke methods** hon, jise tum kisi bhi class/object me **milakar (copy karke)** de dete ho. Object-style: [[Object.assign(Duck.prototype, canFly, canSwim);]] — [[canFly]] aur [[canSwim]] ke methods Duck ke prototype me **copy** ho gaye. **Mixin = inheritance nahi, copy** (delegation nahi).`,
    `**Functional mixin (class ke liye):** [[const Flyable = (Base) => class extends Base { fly() { ... } };]] — ek function jo class leta hai aur uske upar behaviour lagi hui **nayi class** lautata hai. Chain me jodte hain: [[class Duck extends Swimmable(Flyable(Animal)) {}]]. Dhyan: ye nayi class har baar banti hai aur chain lambi hoti jati hai.`,
    `**Mixin ki savdhaniyaan:** (1) **naam ka takraav** — do mixins me same method ho to baad wala jeet jata hai. (2) Mixins me **instance state** (this.x) rakhna kathin — data share ho sakta hai. (3) Prototype par **array/object value** ([[Dog.prototype.tricks = []]]) rakhi to **sab objects share** karenge — data constructor me banao. (4) Zyada mixin = samajhna mushkil; \"**composition over inheritance**\" — chhote objects ko **andar rakho (has-a)** na ki sab kuch upar (is-a).`],
  code:{demo:false, src:`// 1) object se object inheritance
const animal = { speak() { return this.name + " awaaz karta hai"; } };
const dog = Object.create(animal);
dog.name = "Moti";
console.log(dog.speak());                                   // "Moti awaaz karta hai"

// 2) constructor functions: purana (lamba) tareeka
function Animal(name) { this.name = name; }
Animal.prototype.speak = function () { return this.name + " awaaz karta hai"; };

function Dog(name, breed) {
  Animal.call(this, name);                                  // data: parent ka constructor
  this.breed = breed;
}
Dog.prototype = Object.create(Animal.prototype);            // methods: chain
Dog.prototype.constructor = Dog;                            // link wapas jodo
Dog.prototype.speak = function () {                         // override + parent ka bulana
  return Animal.prototype.speak.call(this) + ": Bhow!";
};

const d = new Dog("Sheru", "Desi");
console.log(d.speak());                                     // "Sheru awaaz karta hai: Bhow!"
console.log(d instanceof Dog, d instanceof Animal, d.constructor === Dog); // true true true

// 3) class bhi wahi chain banata hai
class Cat extends Animal {}
console.log(Object.getPrototypeOf(Cat.prototype) === Animal.prototype);   // true

// 4) mixins: alag-alag gun copy karke milana
const canFly  = { fly()  { return this.name + " ud raha hai"; } };
const canSwim = { swim() { return this.name + " tair raha hai"; } };

function Duck(name) { this.name = name; }
Object.assign(Duck.prototype, canFly, canSwim);             // copy
const duck = new Duck("Donald");
console.log(duck.fly(), "|", duck.swim());                  // Donald ud raha hai | Donald tair raha hai

// 5) functional mixin: class ke upar class
const Flyable  = (Base) => class extends Base { fly()  { return this.name + " ud raha hai"; } };
const Swimmable = (Base) => class extends Base { swim() { return this.name + " tair raha hai"; } };
class Bird extends Swimmable(Flyable(Animal)) {}
const b = new Bird("Hans");
console.log(b.speak(), "|", b.fly(), "|", b.swim());
console.log(b instanceof Animal);                           // true

// jaal: prototype par shared array
function Bad() {}
Bad.prototype.items = [];
const x = new Bad(), y = new Bad();
x.items.push(1);
console.log(y.items);                                       // [1]  <- sabke liye share`, note:`**Inheritance = chain (delegation). Mixin = copy.** Ek hi prototype ki seema ke liye mixin; zyadatar jagah composition (has-a) behtar.`},
  mistakes:[
    `[[Dog.prototype = Animal.prototype]] likhna (ek hi object share) ya [[new Animal()]] se prototype banana. Sahi [[Object.create(Animal.prototype)]], aur [[constructor]] link wapas jodo. Ya seedha [[class extends]] use karo.`,
    `Prototype par array/object rakh dena ([[Dog.prototype.tricks = []]]). Sab instances ek hi array share karte hain. Mutable data constructor ([[this.tricks = []]]) me banao; prototype par sirf methods.`],
  quiz:[
    {q:`Mixin aur inheritance me kya fark hai?`, a:`Inheritance prototype chain se delegation hai (ek hi papa). Mixin kai alag objects ke methods ko ek jagah **copy** karke milata hai — isse ek object me kai jagah ke gun aa jate hain (JS me ek hi prototype hota hai).`},
    {q:`[[Dog.prototype = Object.create(Animal.prototype)]] ke baad [[Dog.prototype.constructor = Dog]] kyun likhte hain?`, a:`[[Dog.prototype]] ko naye object se badalne par purana [[constructor]] link gum ho jata hai ([[d.constructor]] [[Animal]] dikhata). Use wapas [[Dog]] par jodna padta hai.`}],
  recap:`Object.create se object-se-object inheritance; constructor me parent.call(this) + Dog.prototype = Object.create(...) + constructor wapas; class extends wahi sugar; ek hi prototype ki seema, isliye mixins (Object.assign copy / functional mixin); shared prototype data aur naam-takraav ka jaal.`,
  can:[`Constructor functions se inheritance ka pura purana pattern likh sakte ho aur [[class extends]] se jod sakte ho`, `Mixin se kai behaviour milana jante ho aur composition over inheritance ka matlab bata sakte ho`] },

{ i:7, slug:'interview-prototypal-inheritance-this-five-scenarios', icon:'mic', title:'Interview: What is prototypal inheritance? How does "this" work in 5 scenarios?',
  hook:`Interview me do sawal **saath-saath** aate hain: **\"Prototypal inheritance kya hai?\"** aur **\"this kaise kaam karta hai?\"** Interviewer yahan dekhna chahta hai ki tumne JavaScript **andar se** samjha hai ya sirf [[class]] likhna seekha hai. Is page me tumhe do cheezein milengi: (1) **30-40 second ka zubani jawab** jo seedha bola ja sake, aur (2) **[[this]] ke 5 scenarios** ka **ek hi code** jisme har ek ka output pehle tum predict karoge. Tumne jo bhi pichhle 7 topics padhe, ye unka **saar** hai.`,
  points:[
    `**Prototypal inheritance — 30 second ka jawab (apne shabdon me bolo):** \"JavaScript me har object ka ek chhupa link hota hai jise **prototype** kehte hain. Jab kisi object par koi property nahi milti, JS **us link ko follow karke** uske prototype me dhundhta hai, phir uske prototype me, aur [[null]] tak — isko **prototype chain** kehte hain. Inheritance isi ka naam hai: objects **directly doosre objects se** properties udhaar lete hain, copy nahi, **delegation** se. [[class]] iska saaf syntax hai — andar wahi prototype chain bana hai.\"`,
    `**Ek chhota udaharan jarur do:** [[const animal = { speak() {} }; const dog = Object.create(animal); dog.speak()]] — [[dog]] ke paas [[speak]] nahi, chain se [[animal]] se mila. Phir kehna: [[class Dog extends Animal]] andar [[Dog.prototype]] ka prototype [[Animal.prototype]] banata hai. Udaharan hi tumhara sabse bada jawab hai.`,
    `**[[__proto__]] vs [[prototype]] (mashhoor sawal):** [[prototype]] **sirf functions/classes** par ek property hai — \"is se bane (new) objects ka papa kaun hoga\". [[__proto__]] (ya standard [[Object.getPrototypeOf(obj)]]) **har object** ka chhupa link hai — \"mera papa kaun hai\". [[Object.getPrototypeOf(new Dog())]] **==** [[Dog.prototype]].`,
    `**\"this\" — ek line ka jawab:** \"[[this]] us function ke **bulaye jaane ke tareeke** (call-site) se tay hota hai, likhe jaane ki jagah se nahi (arrow ko chhodke).\" Phir **5 scenarios** (neeche ke code me): **(1) Method call** [[obj.fn()]] → [[obj]] (implicit). **(2) Akela function call** [[fn()]] → [[undefined]] (strict) / global (sloppy). **(3) Explicit** [[call/apply/bind]] → jo tum do. **(4) [[new]]** [[new Fn()]] → naya object. **(5) Arrow function** → jahan likha gaya wahan ka (lexical).`,
    `**Priority batao:** [[new]] > explicit ([[bind]]) > implicit > default. Aur **\"this kho jana\"** wala example: [[const f = obj.method; f()]] — ye hi sabse zyada bug banane wali jagah (callbacks, setTimeout, event handlers).`,
    `**Follow-up 1: \"class sach me alag cheez hai kya?\"** Nahi — class **syntactic sugar** hai prototype ke upar: methods [[Class.prototype]] par, [[extends]] se prototype chain, [[super]] parent ko bulata hai. Farak: class [[new]] ke bina error deta hai, strict mode me chalta hai, aur hoist nahi hota (TDZ).`,
    `**Follow-up 2: \"[[bind]] kaise likhoge (polyfill)?\"** [[Function.prototype.myBind = function (ctx, ...preset) { const fn = this; return function (...rest) { return fn.apply(ctx, [...preset, ...rest]); }; };]] (basic roop; [[new]] ke saath handling advanced hai). Tumhe [[this]], closure aur [[apply]] teeno dikhte hain.`,
    `**Follow-up 3: \"hasOwnProperty vs in? for...in me kya hota hai?\"** [[in]] chain bhar me dhundhta hai; [[Object.hasOwn]]/[[hasOwnProperty]] sirf apni. [[for...in]] chain ki enumerable keys bhi laata hai, isliye [[Object.keys]] ya [[hasOwn]] filter lagao. **Follow-up 4:** \"[[instanceof]] kaise kaam karta hai?\" — chain me [[Ctor.prototype]] dhundhta hai. **Follow-up 5:** \"multiple inheritance kaise?\" — mixins / composition.`,
    `**Checklist (bolne se pehle):** (a) \"chain\" aur \"link/delegation\" shabd bole. (b) ek chhota udaharan likha ya bola. (c) [[prototype]] vs [[__proto__]] ka farak bataya. (d) [[class]] = sugar bataya. (e) [[this]] ke 4 niyam + arrow ka lexical bataya. (f) priority ka zikr kiya. (g) \"this kho jana\" aur uska hal (bind/arrow) bataya.`],
  code:{demo:false, src:`"use strict";

const user = {
  name: "Asha",
  // 1) method call: implicit binding
  hi() { return "hi() this.name = " + (this && this.name); },
  // 5) arrow: lexical this (yahan top-level, object nahi)
  arrow: () => "arrow this = " + typeof this,
  // nested arrow method ke this ko pakadta hai
  later() { return [1].map(() => this.name)[0]; },
};

// 1) Implicit: obj.fn()
console.log(user.hi());                       // "hi() this.name = Asha"

// 2) Default: akela call (strict: this undefined)
const lone = user.hi;
console.log(lone());                          // "hi() this.name = undefined"

// 3) Explicit: call / apply / bind
console.log(user.hi.call({ name: "Bilal" })); // "hi() this.name = Bilal"
const bound = user.hi.bind({ name: "Chitra" });
console.log(bound.call({ name: "X" }));       // "hi() this.name = Chitra" (bind pakka)

// 4) new: naya object
function Person(name) { this.name = name; }
console.log(new Person("Dev").name);          // "Dev"

// 5) Arrow: lexical
console.log(user.arrow());                    // "arrow this = undefined" (object nahi)
console.log(user.later());                    // "Asha" (arrow ne method ka this pakda)

// Prototypal inheritance ka chhota udaharan
const animal = { speak() { return this.name + " awaaz karta hai"; } };
const dog = Object.create(animal);
dog.name = "Moti";
console.log(dog.speak());                     // "Moti awaaz karta hai" (chain se mila)

class A { m() { return "A.m"; } }
class B extends A {}
console.log(Object.getPrototypeOf(B.prototype) === A.prototype);  // true (class = sugar)
console.log(new B().m());                     // "A.m"

// bind ka basic polyfill
Function.prototype.myBind = function (ctx, ...preset) {
  const fn = this;
  return function (...rest) { return fn.apply(ctx, [...preset, ...rest]); };
};
function sum(a, b) { return this.base + a + b; }
console.log(sum.myBind({ base: 10 }, 1)(2));  // 13`, note:`Interview me **udaharan ke saath bolo**: [[Object.create]] se chain, [[class]] = sugar, [[this]] = call-site (5 scenarios), priority, aur khoya hua [[this]] ka hal.`},
  mistakes:[
    `\"prototype\" aur \"__proto__\" ko ek bataana, ya class ko \"alag, naya inheritance\" kehna. Class prototype ke upar ka sugar hai; [[prototype]] functions par hoti hai aur [[__proto__]]/[[getPrototypeOf]] har object ka link hai.`,
    `[[this]] ko \"jis object me function likha hai\" bataana. Sahi: kaise bulaya gaya (call-site) — aur arrow ka apna [[this]] nahi hota. Bina udaharan ke bolna bhi galti hai; hamesha chhota code ya scenario do.`],
  quiz:[
    {q:`30 second me bolo: prototypal inheritance kya hai?`, a:`Har object ka ek chhupa prototype link hota hai; property na milne par JS us link ko follow karke prototype chain me dhundhta hai ([[null]] tak). Objects directly doosre objects se delegation se properties lete hain. Class iska saaf syntax hai.`},
    {q:`[[this]] ke 5 scenarios me output kaise batate ho?`, a:`Method call → us object; akela call → undefined/global; call/apply/bind → jo diya; [[new]] → naya object; arrow → jahan likha gaya wahan ka. Priority: [[new]] > explicit > implicit > default.`}],
  recap:`Jawab ka dhaancha: chain + delegation + udaharan → prototype vs __proto__ → class = sugar → this = call-site (5 scenarios, priority, arrow lexical) → khoya this + hal → follow-ups (bind polyfill, instanceof, mixins).`,
  can:[`30-40 second me prototypal inheritance aur [[this]] ke 5 scenarios zubani samjha sakte ho`, `Follow-up sawalon (prototype vs __proto__, class sugar, bind polyfill, mixins) ke jawab de sakte ho`] },
];

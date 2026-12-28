// Extra depth for Stage 1.3 · Chapter 1 (JS Core) · topics 12-23 (keyed by slug)
module.exports = {
'conditionals': {
  deep:[
   ['Fall-through andar se', `[[switch]] ko aise samjho: "match wale case par **kood jao**, aur wahan se neeche chalte jao jab tak [[break]], [[return]] ya block ka ant na mile." Isiliye [[break]] bhoolna bug hai. ESLint ka [[no-fallthrough]] rule isse pakad leta hai.`],
   ['if/else ya switch? aur switch(true)', `Range wali shartein ([[marks >= 90]]) if/else se likho. Exact value ("ok", "fail", "pending") ho to switch ya object map saaf lagta hai. [[switch (true) { case x > 5: ... }]] bhi chalta hai, par aksar if/else behtar padhta hai.`]],
  compare:{title:'if/else vs switch vs ternary', head:['','if / else','switch','ternary'], rows:[
   ['Kis liye','Range, kai shartein','Ek value ke exact options','Do raste, ek value chahiye'],
   ['Compare kaise','Koi bhi condition','Sirf [[===]]','Koi bhi condition'],
   ['Bhoolne ki cheez','Bracket / else','[[break]]','Nesting mat karo'],
   ['Padhna','Sabse flexible','Options ki list jaisa','Sabse chhota']]},
  before:[['operators','Comparison aur logical operators conditions banate hain.'],['falsy-values','[[if (value)]] truthy/falsy par chalta hai.'],['media-queries','CSS me bhi "agar screen itni ho to" — wahi soch.']],
  after:[['loops','Condition ke saath dohrana.'],['functions','Guard clause function me [[return]] se.'],['events-addeventlistener','Click par kya karna hai — conditions.']] },

'loops': {
  deep:[
   ['for loop andar se aur let ka jaadu', `[[for (let i = 0; ...)]] me har round ke liye [[i]] ki **nayi copy** banti hai — isiliye closures me har round apna [[i]] yaad rakhta hai. [[var i]] ke saath ek hi [[i]] sabke liye hota hai — wahi purana bug (Closures topic).`],
   ['for...of kaise chalta hai', `[[for...of]] "iterable" par chalta hai (jisme [[Symbol.iterator]] ho): array, string, Map, Set. Plain object iterable nahi hai — [[for (const x of {})]] TypeError deta hai. Object ke liye [[Object.keys/values/entries]] (Arrays & Objects chapter). Aur [[forEach]] me [[break]]/[[continue]] kaam nahi karte — wahan [[for...of]] lo.`]],
  compare:{title:'for...of vs for...in', head:['','for...of','for...in'], rows:[
   ['Kya deta hai','Values','Keys (naam, text ki tarah)'],
   ['Array par','Sahi','Mat lagao'],
   ['Plain object par','TypeError (iterable nahi)','Sahi'],
   ['String par','Har akshar','Index "0", "1"... (aksar kaam ka nahi)']]},
  before:[['conditionals','Loop ke andar break/continue conditions se chalte hain.'],['lists-ul-ol-dl','HTML list ke items ko loop se banate hain (DOM chapter me).']],
  after:[['functions','Loop ko function me band karna.'],['closures','Loop me var/let ka closure wala sawal.'],['array-map','map, filter, reduce — loops ka behtar roop.']] },

'functions': {
  deep:[
   ['Function ek object hai', `JS me function bhi ek object hai — uske paas [[name]], [[length]] (kitne parameters) jaisi properties hoti hain, aur tum usme apni properties bhi jod sakte ho. Isi wajah se function ko value ki tarah idhar-udhar bheja ja sakta hai.`],
   ['arguments object (purana tareeka)', `Regular function ke andar [[arguments]] ek array-jaisa object hota hai jisme saare aaye hue arguments hote hain. Aaj rest parameters ([[...args]]) behtar hain — wo asli array hote hain. Arrow function me [[arguments]] nahi hota.`]],
  compare:{title:'Declaration vs Expression', head:['','Declaration','Expression ([[const f = ...]])'], rows:[
   ['Hoisting','Poora function upar','Nahi (TDZ / undefined)'],
   ['Naam zaroori?','Haan','Nahi (anonymous ho sakta hai)'],
   ['Kahan likh sakte','Statement ki tarah','Kisi bhi jagah (argument, return...)'],
   ['Kab','Bade named functions','Callbacks, values, conditional banana']]},
  before:[['conditionals','Function ke andar guard clauses.'],['loops','Loop ko function me band karna.']],
  after:[['arrow-functions','Chhota roop.'],['default-rest-spread','Parameters ko zyada taqatwar banana.'],['scope','Function ke andar-bahar ke variables.'],['closures','Function ka poora jaadu.'],['this-binding-rules','Function ke andar [[this]] aur [[call]]/[[apply]]/[[bind]].']] },

'arrow-functions': {
  deep:[
   ['Lexical this ka matlab', `Regular function ka [[this]] is baat se tay hota hai ki use **kaise bulaya gaya**; arrow ka [[this]] is baat se ki wo **kahan likha gaya**. Arrow jis function ke andar likha hai, usi function ka [[this]] use mil jata hai. Isiliye class ya object ke andar timeout/callback me arrow safe rehta hai.`],
   ['Chhota likhna = behtar nahi', `[[x => x * 2]] [[map]]/[[filter]] me bahut saaf hai. Par ek line me teen operations aur ternary thoos do to padhna mushkil. Naam wale function ka ek faayda: stack trace me naam dikhta hai. (Variable me rakhe arrow ko bhi naam mil jata hai: [[const f = () => {}]] ka [[f.name]] [["f"]] hai.)`]],
  compare:{title:'Arrow vs Regular function', head:['','Arrow','Regular function'], rows:[
   ['[[this]]','Bahar se (lexical)','Bulane ke tareeke se'],
   ['[[arguments]]','Nahi','Haan'],
   ['[[new]] se','Nahi (TypeError)','Haan'],
   ['Hoisting','Nahi (expression hai)','Declaration ho to haan']]},
  before:[['functions','Function ka basic roop.']],
  after:[['default-rest-spread','Arrow ke parameters me bhi chalte hain.'],['closures','Arrow bhi closure banata hai.'],['this-in-arrow-functions','Arrow aur [[this]] ki poori kahani.'],['array-map','[[map]]/[[filter]]/[[reduce]] me arrow ka roz ka use.']] },

'default-rest-spread': {
  deep:[
   ['Default kab chalta hai (evaluation)', `Default expression **call ke samay**, left to right chalta hai. Isiliye [[f(a, b = a)]] chalta hai par [[f(a = b, b)]] ReferenceError deta hai ([[b]] abhi TDZ me hai). Aur [[[]]] ya [[{}]] jaisa default har call par nayi banti hai — shared nahi hoti.`],
   ['Spread ek shallow copy hai', `[[[...arr]]] ya [[{...obj}]] sirf upar ki level copy karte hain. Andar ke objects/arrays dono copies me share rehte hain. Gehri copy ke liye [[structuredClone]] (Arrays & Objects chapter).`]],
  compare:{title:'Rest vs Spread', head:['','Rest [[...]]','Spread [[...]]'], rows:[
   ['Kahan likhte','Parameter list / destructuring me','Call, array ya object me'],
   ['Kaam','Bikhri values ko ikattha','Ikatthe ko bikher'],
   ['Result','Asli array','Alag-alag arguments / items'],
   ['Position','Hamesha aakhri','Kahin bhi']]},
  before:[['functions','Parameters ka basic.'],['operators','Spread ka pehla zikr.']],
  after:[['scope','Default me scope kaise kaam karta hai.'],['spread-rest-in-objects','Spread se copy/merge aur destructuring ke saath rest.'],['props','Props ko spread se bhejna.']] },

'scope': {
  deep:[
   ['Lexical environment (andar ki machine)', `Har scope ke paas ek "environment record" hota hai (variables ka register) aur bahar wale scope ka pointer. Scope chain isi pointers ki zanjeer hai. Function banate waqt JS uske bahar wale environment ka pointer function ke saath save kar leti hai — yahi **closure ki neev** hai.`],
   ['Global ko saaf rakho', `Browser me global variables [[window]] ki properties ban sakte hain aur doosri scripts se takra sakte hain. Isiliye modules, block scope aur (purane zamane me) IIFE use hote hain. Ek rule: variable ko sabse chhote scope me banao jahan tak kaam chal jaye.`]],
  compare:{title:'Global vs Function vs Block scope', head:['','Global','Function','Block'], rows:[
   ['Kahan bana','Sabse bahar','Function ke andar','[[{ }]] ke andar'],
   ['Kaun dekh sakta hai','Sab','Sirf wo function (aur uske andar wale)','Sirf wo block (aur uske andar wale)'],
   ['Kaun banata hai','[[var]], [[let]], [[const]], function','[[var]], [[let]], [[const]]','Sirf [[let]], [[const]], [[class]]'],
   ['Khatra','Naam takraav','Kam','Sabse kam']]},
  before:[['functions','Function scope ka matlab.'],['variables-var-let-const','var/let/const ka scope.'],['inheritance','CSS me cheezein parent se child ko milti hain — JS me variable bahar se andar dikhta hai.']],
  after:[['hoisting','Scope me variable "pehle se" kaise dikhta hai.'],['closures','Scope yaad rakhne wala function.'],['iife','Scope banane ka purana tareeka.'],['this-binding-rules','[[this]] scope se alag cheez hai.']] },

'hoisting': {
  deep:[
   ['Execution context ke 2 phase', `Har scope ke liye: **(1) creation** — naam register, [[var]] = [[undefined]], functions poore, [[let]]/[[const]] uninitialized. **(2) execution** — line by line assignment aur calls. Hoisting in dono phases ka natija hai; koi code upar nahi ghoomta.`],
   ['TDZ kyun banaya gaya?', `[[var]] ka [[undefined]] wala bartav bug chhupata tha (galat order bhi chal jata). TDZ error deta hai, isliye bug turant pakda jata hai. Ye bhi saabit karta hai ki [[let]] hoist hota hai: agar na hota to block ke andar [[let x]] se pehle [[x]] padhne par **bahar wala** [[x]] mil jata; JS ye hone se rokti hai.`]],
  compare:{title:'Kaun si declaration kaise hoist hoti hai', head:['Kya','Naam hoist?','Shuru me value','Declaration se pehle use'], rows:[
   ['[[var]]','Haan','[[undefined]]','Chalta hai, [[undefined]] milta hai'],
   ['[[let]] / [[const]]','Haan (TDZ)','Nahi (uninitialized)','ReferenceError'],
   ['Function declaration','Haan','Poora function','Chalta hai'],
   ['[[class]]','Haan (TDZ)','Nahi','ReferenceError']]},
  before:[['scope','Hoisting scope ke andar hoti hai.'],['functions','Declaration vs expression.'],['variables-var-let-const','var/let/const ke farak.'],['how-js-runs','Execution context aur creation phase.']],
  after:[['closures','Scope aur hoisting milkar closure banate hain.'],['iife','Purane zamane me var ki hoisting se bachne ka tareeka.'],['new-keyword','Class aur [[new]] ka poora flow.']] },

'closures': {
  deep:[
   ['Garbage collection ke saath ye kaise chalta hai', `Engine variable ko tab tak memory me rakhta hai jab tak koi function use pakde baitha ho. Jab closure (inner function) khud kahin se pakda hi nahi jata, to uski potli bhi free ho jati hai. Isliye event listener hatana ([[removeEventListener]]), purane timers saaf karna aur bade data ko closure se aazad karna achhi aadat hai.`],
   ['Closure ko khud saabit karo', `DevTools me inner function ke andar breakpoint lagao: Scope panel me **"Closure (makeCounter)"** naam ka section dikhta hai jisme [[count]] hota hai. Ye dekhne ka sabse pakka tareeka hai ki function kya yaad rakh raha hai.`]],
  compare:{title:'Scope vs Closure', head:['','Scope','Closure'], rows:[
   ['Kya hai','Variables kahan dikhte hain ka niyam','Function + apne scope ki yaad'],
   ['Kab dikhta hai','Hamesha, har code me','Jab function apne bahar ke variable ko saath le jaye'],
   ['Outer function khatam hone par','Scope khatam','Variable zinda rehta hai'],
   ['Kaam','Naam dhoondhna','State yaad rakhna, data chhupana']]},
  before:[['scope','Lexical scoping closure ki neev hai.'],['hoisting','Variable kab banta hai.'],['functions','Function ko value ki tarah return karna.'],['arrow-functions','Arrow bhi closure banata hai.']],
  after:[['closures-in-practice','Counter, memoize, module pattern.'],['iife','Closure se private scope.'],['practice-five-closure-examples','Khud likh kar pakka karo.'],['interview-what-is-a-closure','Interview ka sabse mashhoor sawal.'],['callbacks','Callbacks aur Promises closure par hi tike hain.']] },

'closures-in-practice': {
  deep:[
   ['Module pattern ki soch', `Tay karo ki **public kya dikhana hai** ([[add]], [[get]]) aur **private kya chhupana hai** ([[balance]]). Bahar ka code sirf API par depend karega, andar ka implementation baad me badal sakte ho. Class ke [[#private]] fields (ES6+ chapter) ka bhi yahi kaam hai.`],
   ['Currying vs partial', `**Partial:** kuch arguments pehle bhar do, baaki ek saath baad me. **Currying:** function ko ek-ek argument wali chain me todna: [[f(a)(b)(c)]]. Dono closure par chalte hain; functional libraries aur Redux jaisi jagahon par dikhte hain.`]],
  compare:{title:'State rakhne ke 3 tareeke', head:['','Global variable','Closure','Class [[#private]]'], rows:[
   ['Bahar se badal sakte?','Haan, koi bhi','Nahi','Nahi'],
   ['Naam takraav','Ho sakta hai','Nahi','Nahi'],
   ['Har instance ka alag?','Nahi','Haan (har call par)','Haan'],
   ['Kab','Chhote scripts','Chhote functions, factories','Bade objects, inheritance']]},
  before:[['closures','Potli ka concept.'],['default-rest-spread','Rest/spread se flexible arguments.']],
  after:[['iife','Private scope ek jhatke me.'],['practice-five-closure-examples','Inhe khud likho.'],['private-fields-getters-setters','Modules aur #private fields.'],['usestate-functional-update','Hooks closure par chalte hain (stale closure ka bug aur uska ilaaj).']] },

'iife': {
  deep:[
   ['IIFE aur var ka itihaas', `[[var]] function scope ka hota hai, isliye purane code me "block jaisa private scope" chahiye ho to function banao aur turant chalao — IIFE. Loop me [[var]] ka closure bug bhi isi se thik karte the: har round ke liye ek naya scope, [[(function (j) { ... })(i)]]. Ab [[let]] ye kaam khud karta hai.`],
   ['Aaj bhi kahan dikhta hai', `Purani libraries (jQuery plugins, UMD builds), bundlers ka output, aur async IIFE wali scripts me. Aur interview me: "modules ke bina global pollution kaise rokte the?" ka jawab.`]],
  compare:{title:'IIFE vs Block vs ES Module', head:['','IIFE','Block [[{ }]]','ES Module'], rows:[
   ['Private scope','Haan (function scope)','Sirf [[let]]/[[const]] ke liye','Poori file'],
   ['Return value','Haan','Nahi','[[export]] se'],
   ['Kab chalta hai','Turant','Jahan likha hai wahin','Import hote hi (ek baar)'],
   ['Aaj ki salaah','Purana code / async ek-baar','Chhota temporary scope','Naye projects ka default']]},
  before:[['functions','Function expression ka concept.'],['scope','Naya scope banana.'],['closures','IIFE closure ka hi roop hai.']],
  after:[['practice-five-closure-examples','Module pattern khud likho.'],['es-modules','ES Modules: IIFE ka aadhunik roop.'],['async-await','async IIFE aur fetch.']] },

'practice-five-closure-examples': {
  deep:[
   ['Har example kya sikhata hai', `**Counter:** state + methods. **Memoize:** cache closure me aur key banana. **once:** flag + result. **Partial:** arguments yaad rakhna (currying ki neev). **Private state:** public API vs private data.`],
   ['Test kaise likhein (bina library ke)', `[[console.log]] ke saath expected value comment me likho aur dekho mel khata hai ya nahi. Ya [[console.assert(condition, "message")]] — galat hone par hi message dikhta hai. Aage chalkar Vitest/Jest se automatic tests seekhoge.`]],
  compare:{title:'Paanchon examples ek nazar me', head:['Example','Closure me kya yaad','Kaam'], rows:[
   ['counter','[[n]]','Ginti badhana/ghatana'],
   ['memoize','[[cache]]','Jawab dobara na nikalna'],
   ['once / partial','[[done]], [[result]] / [[preset]]','Ek hi baar chalna / arguments pehle bharna'],
   ['private state','[[balance]]','Data chhupana, API dena']]},
  before:[['closures','Concept.'],['closures-in-practice','Patterns.'],['iife','Private scope.'],['default-rest-spread','Rest/spread ka use.']],
  after:[['interview-what-is-a-closure','Ab interview me bol kar samjhao.'],['practice-implement-map-filter-reduce','Map/filter/reduce khud likhna (agla practice).'],['build-retry-exponential-backoff','Retry/backoff jaise builds me closure.']] },

'interview-what-is-a-closure': {
  deep:[
   ['2-minute ka jawab ka dhaancha', `**(1)** "Closure = function + uska lexical scope." **(2)** [[makeCounter]] likh ke dikhao. **(3)** "Variable isliye zinda hai kyunki inner function use pakde hai." **(4)** Use: private state, memoize, callbacks. **(5)** Gotcha: [[var]] wala loop. Ye 5 line yaad rakho.`],
   ['Interviewer ko impress karne ke 2 extra points', `Bolo: "closure variable ka **reference** rakhta hai, value ki copy nahi", aur "React hooks me stale closure isi wajah se hota hai." Aur DevTools ke Scope panel me Closure section dikhane ka zikr bhi karo.`]],
  compare:{title:'Kamzor vs Mazboot jawab', head:['','Kamzor jawab','Mazboot jawab'], rows:[
   ['Definition','"Function ke andar function"','"Function + apne lexical scope ki yaad"'],
   ['Example','Nahi de paya','[[makeCounter]] likh ke chala kar dikhaya'],
   ['Kyun zinda','Pata nahi','Inner function use pakde hai, GC nahi hatata'],
   ['Gotcha','Zikr nahi','Loop + var aur let ka fix']]},
  before:[['closures','Concept.'],['closures-in-practice','Patterns.'],['practice-five-closure-examples','Practice.'],['scope','Lexical scope.'],['hoisting','Variable ka lifecycle.']],
  after:[['array-map','Agla chapter: map/filter/reduce — closures ka roz ka istemal.'],['interview-event-loop-output-order','Event loop interview ka agla bada sawal.'],['this-binding-rules','[[this]] ki 5 situations.']] },
};

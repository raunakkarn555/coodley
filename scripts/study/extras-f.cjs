// Extra depth for Stage 1.3 · Chapter 1 (JS Core) · topics 0-11 (keyed by slug)
module.exports = {
'how-js-runs': {
  deep:[
   ['Engine ke andar kya hota hai?', `Source code pehle **parse** hota hai (syntax check + ek tree/AST), phir engine use **bytecode** me badal kar chalana shuru kar deta hai. Jo functions bahut baar chalte hain unhe engine nazar rakh kar **optimized machine code** me badal deta hai. Agar baad me andaza galat nikla (jaise number ki jagah string aa gayi) to engine optimized code hata kar wapas dheeme raste par aa jata hai.`],
   ['Single thread ka faayda aur nuksaan', `Faayda: do kaam ek hi variable ko ek saath nahi chhedte — race condition jaise bahut se bug seedhe hi nahi hote, code samajhna aasaan. Nuksaan: ek bhaari kaam sabko rok deta hai. Isiliye **Web Workers** (alag thread, alag memory) aur async patterns bane. Real project me 1 lakh rows ka heavy hisaab main thread par mat karo.`]],
  compare:{title:'Interpreter vs Compiler vs JIT', head:['','Interpreter','Compiler (jaise C)','JIT (JS engines)'], rows:[
   ['Kaise chalta','Line padho, turant chalao','Poora code pehle machine code me, phir chalao','Chalte-chalte hot hissa optimize'],
   ['Shuruaat','Turant','Compile ka intezaar','Turant (bytecode se)'],
   ['Speed','Dheemi','Tez','Tez, aur chalte-chalte aur tez'],
   ['Udaharan','Purane simple scripts','C, Rust, Go','V8, SpiderMonkey, JavaScriptCore']]},
  before:[['html-document-structure','[[script]] tag isi page me JS lata hai; browser HTML ke saath JS bhi chalata hai.'],['html5-apis-overview','Browser ke Web APIs (timer, storage, fetch) JS ke bahar ke "kaarigar" hain.']],
  after:[['variables-var-let-const','Ab pehla asli kadam: data ko naam dena.'],['hoisting','Execution context ki wajah se hoisting hoti hai.'],['closures','Closure bhi execution context se hi samajh aata hai.'],['event-loop','Event loop, microtasks, Promises — poori kahani.']] },

'variables-var-let-const': {
  deep:[
   ['var kyun problem hai?', `[[var]] function scope ka hota hai (block ka asar nahi), same naam dobara declare ho jata hai bina error ke, aur hoist hokar [[undefined]] deta hai. Browser ke normal script me top-level [[var x = 1]] [[window.x]] bhi ban jata hai, jabki [[let]] nahi banta. Loop me [[var]] closure ka bug bhi isi se aata hai (Closures topic).`],
   ['const kab, let kab? Real project me', `Real project me 80–90% variables [[const]] hote hain: API se aaya data, functions, config. [[let]] sirf counter, running total, flag jaise badalne wali cheezon ke liye. ESLint ka [[prefer-const]] rule apne aap batata hai ki kaun si [[let]] ko [[const]] hona chahiye.`]],
  compare:{title:'var vs let vs const', head:['','var','let','const'], rows:[
   ['Scope','Function','Block','Block'],
   ['Dobara declare','Haan','Nahi (SyntaxError)','Nahi (SyntaxError)'],
   ['Dobara assign','Haan','Haan','Nahi (TypeError)'],
   ['Hoisting','Haan, [[undefined]] ke saath','Haan, par TDZ me (error)','Haan, par TDZ me (error)']]},
  before:[['css-custom-properties','CSS variables ([[--naam]]) aur JS variables alag hain, par soch same: naam me value.'],['how-js-runs','Variables execution context ke andar rehte hain.']],
  after:[['primitive-types','Dabbe me kaun-kaun si value ja sakti hai.'],['scope','Dabba kahan tak dikhta hai.'],['hoisting','var/let/const ka asli farak yahin khulta hai.'],['selecting-elements','Page ke elements ko variables me pakadna.']] },

'primitive-types': {
  deep:[
   ['Primitive par methods kaise chalte hain?', `[["abc".toUpperCase()]] chalta hai, jabki primitive ke paas methods nahi hote. JS ek pal ke liye us primitive ka **wrapper object** (jaise [[String]]) banati hai, method chalati hai, aur fenk deti hai. Isko autoboxing kehte hain. [[new String("abc")]] khud mat likho — wo object ban jata hai aur [[=== "abc"]] false deta hai.`],
   ['Value aur reference — simple soch', `Primitive ki value seedhi variable ke andar hoti hai. Object badi jagah me rehta hai aur variable me sirf uska **"pata"** hota hai — Aadhaar number jaisa, ghar nahi. Isiliye copy karne par primitive ki nayi copy banti hai, aur object ka sirf pata copy hota hai (do variable, ek hi ghar).`]],
  compare:{title:'Primitive vs Object', head:['','Primitive','Object'], rows:[
   ['Copy karne par','Nayi value copy','Sirf reference copy (same object)'],
   ['Compare','Value se: [["a" === "a"]] true','Reference se: [[{} === {}]] false'],
   ['Badal sakte hain?','Nahi (immutable)','Haan (mutable)'],
   ['Udaharan','string, number, boolean...','array, function, date, object']]},
  before:[['variables-var-let-const','Variable ke andar yahi values rakhi jati hain.']],
  after:[['typeof-operator','Type ko pakadne ka tareeka.'],['type-coercion','Types aapas me badalte kaise hain.'],['strings','Sabse zyada use hone wala primitive.'],['numbers','Number ki khaasiyat (0.1 + 0.2).'],['array-creation','Non-primitive values: array aur object.']] },

'typeof-operator': {
  deep:[
   ['typeof null bug ki kahani', `JS ke pehle version me har value ke aage ek chhota type-tag hota tha; object ka tag 0 tha, aur null ko "null pointer" (saare bits zero) maana gaya — isliye null ko bhi object ka tag mil gaya. Baad me ise sudhaarne ka prastav aaya par bahut purani websites toot jaati, isliye ise hamesha ke liye chhod diya gaya. Ye "web compatibility" ka nishaan hai.`],
   ['Real project me type check kaise karte hain', `Primitive ke liye [[typeof]], array ke liye [[Array.isArray]], null ke liye [[=== null]], aur kisi class ka object ho to [[instanceof]] (Prototypes chapter me). Aur zyada gehra: [[Object.prototype.toString.call(x)]] → [["[object Date]"]]. TypeScript aane par bahut se checks compile time par hi ho jate hain.`]],
  compare:{title:'Type check ke tareeke', head:['Tareeka','Kab','Ek galti'], rows:[
   ['[[typeof x]]','Primitive aur function','null aur array ko [["object"]] dikhata hai'],
   ['[[Array.isArray(x)]]','Array pakadna','Sirf array ke liye'],
   ['[[x === null]]','null pakadna','Sirf null; undefined alag hai'],
   ['[[x instanceof Date]]','Kisi class ka object','Alag iframe/window ke object par fail ho sakta hai']]},
  before:[['primitive-types','typeof 7 primitives ki pehchaan karta hai.']],
  after:[['type-coercion','Type badal jaaye to kya hota hai.'],['falsy-values','Value true/false me kaise badalti hai.'],['functions','Function ka typeof "function" kyun.'],['prototype-chain','instanceof aur prototype chain.']] },

'type-coercion': {
  deep:[
   ['Object ko primitive kaise banate hain (ToPrimitive)?', `Jab object ko primitive chahiye hota hai to JS pehle [[valueOf()]] ya [[toString()]] bulati hai. Array ka [[toString()]] items ko comma se jodta hai: [[[1, 2] + ""]] → [["1,2"]]. Aur [[{}]] ka toString [["[object Object]"]] deta hai; isiliye [[[] + {}]] → [["[object Object]"]]. [[Symbol.toPrimitive]] se tum ye behaviour khud badal bhi sakte ho.`],
   ['Explicit hamesha behtar kyun?', `Jahan type badalna hai wahin [[Number(...)]] likho. Padhne wale ko turant dikhta hai ki yahan conversion ho raha hai. Implicit coercion sirf aisi jagah theek hai jahan sab ko pata ho: template literal me number, ya [[if (x)]] me truthiness.`]],
  compare:{title:'== vs ===', head:['','== (loose)','=== (strict)'], rows:[
   ['Type badalta hai?','Haan, pehle','Kabhi nahi'],
   ['[[0 == "0"]]','true','false'],
   ['[[null == undefined]]','true','false'],
   ['Bharosa','Yaad rakhne ke bahut se niyam','Seedha aur predictable']]},
  before:[['primitive-types','Coercion ek primitive ko doosre me badalta hai.'],['typeof-operator','Pehle type pehchano, phir convert karo.'],['form-input-types','Form ki value hamesha string hoti hai.']],
  after:[['falsy-values','Boolean me coercion ke 8 falsy values.'],['numbers','Number(), parseInt, parseFloat ka fark.'],['operators','[[&&]], [[||]], [[??]] bhi values return karte hain.'],['new-keyword','Object se primitive banane ke niyam.']] },

'falsy-values': {
  deep:[
   ['-0 aur 0n kyun list me hain?', `Number me [[+0]] aur [[-0]] alag hote hain (IEEE-754), par [[0 === -0]] true hai. [[0n]] BigInt ka zero hai. Roz ke kaam me inka dikhna kam hai, par list me hain isliye interview me poochhe jate hain: "kitne falsy values hain?" — jawab: 8.`],
   ['Default value dene me || aur ?? ka chunav', `[[x || d]] — x falsy ho to default. [[x ?? d]] — sirf null/undefined par default. Config me [[0]], [[false]], [[""]] valid ho sakte hain → [[??]]. Form validation me "khaali string = missing" chahiye to [[||]] chal jata hai. Soch kar chuno.`]],
  compare:{title:'Alag-alag values par check', head:['Value x','[[if (x)]] chalega?','[[x ?? "d"]] kya dega?'], rows:[
   ['[[0]]','Nahi (falsy)','0'],
   ['[[""]]','Nahi (falsy)','"" (khaali string)'],
   ['[[null]]','Nahi (falsy)','"d"'],
   ['[[[]]]','Haan (truthy)','[] (wahi array)']]},
  before:[['type-coercion','Falsy/truthy coercion ka hi hissa hai.'],['form-attributes-validation','Khaali field ki jaanch ka HTML tareeka.']],
  after:[['operators','[[||]], [[&&]], [[??]] — short-circuit.'],['conditionals','if/else me falsy ka asli upyog.'],['optional-chaining','null/undefined se bachne ka naya tareeka.']] },

'strings': {
  deep:[
   ['Emoji aur lambai ka dhokha', `JS strings **UTF-16** me store hoti hain. Jo characters bade hote hain (emoji, kuch rare symbols) wo 2 units lete hain, isliye [[length]] 2 aati hai. Devanagari me bhi dikhne wale akshar aur [[length]] alag ho sakte hain: [["नमस्ते".length]] → 6, jabki dikhte 3 akshar hain. User ko akshar ginke dikhane ho to [[Intl.Segmenter]] dekho.`],
   ['Chain karna aur kab dhyan dena', `Methods ko jod sakte ho: [[s.trim().toLowerCase().split(" ")]]. Har step nayi string banata hai, par chhote text par farak nahi padta. Bahut bade text par baar-baar naye-naye copies se bacho; modern engines [[+=]] ko achhe se sambhalte hain.`]],
  compare:{title:'slice vs substring', head:['','slice(a, b)','substring(a, b)'], rows:[
   ['Negative index','Aakhir se ginta hai: [["abcdef".slice(-3)]] → [["def"]]','0 maan leta hai: [["abcdef".substring(-3)]] → [["abcdef"]]'],
   ['a > b ho to','Khaali string','Dono ko aapas me badal deta hai'],
   ['Aaj ki salaah','Ise use karo','Purane code me milega'],
   ['[[substr()]]','—','Purana (legacy) — naye code me mat likho']]},
  before:[['html-entities','Special characters text me kaise likhte hain.'],['text-hierarchy','HTML ka text, ab JS me us text par kaam.']],
  after:[['template-literals','Strings jodne ka behtar tareeka.'],['numbers','Number se string aur string se number.'],['array-join-concat-indexof-vs-includes','[[split]] aur [[join]] ka array se rishta.'],['content-textcontent-innerhtml-innertext','Page ka text [[textContent]] se badalna.']] },

'template-literals': {
  deep:[
   ['Tagged template andar se kaise chalta hai?', `[[tag\`a \${x} b \${y} c\`]] ko JS is tarah bulati hai: [[tag(["a ", " b ", " c"], x, y)]]. Text ke tukde hamesha values se ek zyada hote hain. Isi se styled-components CSS ko JS me likhne dete hain, aur lit-html HTML templates. Tum khud ek "safeHtml" tag bana sakte ho jo har value ko escape kare.`],
   ['Kab template literal, kab normal string?', `Jahan variable jodna ho ya multiline chahiye wahan template literal. Sirf fixed text ho to normal quotes theek hain. Dhyan: backtick ke andar jo space/indent likhoge wo string me shamil honge — multiline string ko code me indent karoge to extra spaces aa jayenge.`]],
  compare:{title:'Concatenation (+) vs Template literal', head:['','[[+]] se jodna','Template literal'], rows:[
   ['Padhna','Tukde-tukde, quotes ki bheed','Ek saaf line'],
   ['Multiline','[[\\n]] ya [[+]] ki chain','Seedha Enter'],
   ['Quote ke andar quote','Escape karna padta hai','Backtick ke andar dono quotes chalte hain'],
   ['Tagged function','Nahi ho sakta','Ho sakta hai']]},
  before:[['strings','Template literal bhi ek string hi banata hai.']],
  after:[['numbers','[[toFixed]] se amount dikhana.'],['content-textcontent-innerhtml-innertext','[[innerHTML]] me template literal se HTML banana (XSS dhyan se).'],['css-in-react','styled-components jaisi cheezein is soch par.']] },

'numbers': {
  deep:[
   ['Floating point andar se', `Number 64 bit me bantta hai: 1 bit sign, 11 bit exponent, 52 bit mantissa. 0.1 binary me 0.000110011... anant tak jata hai aur 52 bit par kat jata hai — thoda sa galat store hota hai. Ye har language ke double (Python ka float, Java ka double) ka haal hai, sirf JS ka nahi.`],
   ['Paise ka hisaab kaise karein?', `Rupaye ko paise me badlo: Rs 49.50 → 4950 (integer). Jodna-ghatana integers par karo, aakhir me 100 se bhaag karke dikhao. Ya decimal.js jaisi library use karo. Kabhi bhi decimal par seedha barabari ka check mat karo.`]],
  compare:{title:'Number() vs parseInt vs parseFloat', head:['Input','[[Number(x)]]','[[parseInt(x, 10)]]','[[parseFloat(x)]]'], rows:[
   ['[["42"]]','42','42','42'],
   ['[["42px"]]','NaN','42','42'],
   ['[["3.9"]]','3.9','3','3.9'],
   ['[[""]]','0','NaN','NaN']]},
  before:[['primitive-types','Number ek primitive hai; BigInt uska bada bhai.'],['type-coercion','Text se number banane ke niyam.']],
  after:[['math','Round, random, max/min.'],['operators','Number par arithmetic aur [[%]].'],['~Intl API (tarikh/paise formatting) — aage','[[Intl]] se tarikh aur paise ki formatting.']] },

'math': {
  deep:[
   ['floor, trunc, round — negative ka chakkar', `[[floor]] hamesha number line par neeche (chhote number ki taraf) jata hai; [[trunc]] zero ki taraf; [[round]] sabse paas wale par, aur .5 par upar (+∞ ki taraf). Isiliye [[Math.round(2.5)]] = 3 par [[Math.round(-2.5)]] = -2. Bill/GST me kaun sa rounding chahiye ye pehle tay karo.`],
   ['Random ka sach', `[[Math.random()]] pseudo-random hai: ek formula se aise numbers nikalta hai jo random jaise dikhte hain. Games, UI, shuffle ke liye theek. OTP, password, token ke liye [[crypto.getRandomValues]] ya [[crypto.randomUUID()]] lo. Aur shuffle ke liye [[sort(() => Math.random() - 0.5)]] galat hai (bias aata hai) — Fisher-Yates use karo.`]],
  compare:{title:'Round ke 4 tareeke', head:['x','[[floor]]','[[ceil]]','[[round]]','[[trunc]]'], rows:[
   ['[[4.7]]','4','5','5','4'],
   ['[[4.5]]','4','5','5','4'],
   ['[[-4.7]]','-5','-4','-5','-4'],
   ['[[-4.5]]','-5','-4','-4','-4']]},
  before:[['numbers','Math ke methods number par hi chalte hain.'],['css-calc-min-max-clamp','CSS ke [[min()]] / [[max()]] / [[clamp()]] ka JS wala bhai.']],
  after:[['operators','Power aur remainder jaise operators.'],['loops','Random ke saath loops: dice 100 baar.'],['array-access','Array se random item uthana.']] },

'operators': {
  deep:[
   ['Short-circuit kaise kaam karta hai', `[[a && b]]: [[a]] falsy ho to [[a]] hi lautao aur [[b]] chalao hi mat. [[a || b]]: [[a]] truthy ho to [[a]] lautao aur [[b]] chalao hi mat. [[a ?? b]]: [[a]] null/undefined ho tabhi [[b]]. Isliye [[isLoggedIn && showMenu()]] me [[showMenu]] tabhi chalega jab pehla true ho.`],
   ['Ternary kab nahi', `Ternary ke andar ternary (nesting) padhna mushkil hota hai — if/else ya guard clause lo. Aur ternary ek **value dene wala expression** hai; sirf kuch chalane (side-effect) ke liye isse mat likho.`]],
  compare:{title:'|| vs ??', head:['Left value','[[left || "d"]]','[[left ?? "d"]]'], rows:[
   ['[[0]]','"d"','0'],
   ['[[""]]','"d"','"" (khaali string)'],
   ['[[false]]','"d"','false'],
   ['[[null]]','"d"','"d"']]},
  before:[['falsy-values','&&, ||, ?? sab truthy/falsy par chalte hain.'],['type-coercion','[[+]] ka text-vs-number niyam.']],
  after:[['optional-chaining','[[?.]] aur [[??]] ki jodi.'],['conditionals','Ternary aur logical operators ka bada bhai: if/switch.'],['default-rest-spread','Spread operator ki poori kahani.'],['array-slice-spread-copy','Spread se array/object copy aur merge.']] },

'optional-chaining': {
  deep:[
   ['Andar kya hota hai (desugar)', `[[a?.b]] ka matlab hai: [[a === null || a === undefined ? undefined : a.b]]. Poori chain ek hi unit hai: jahan shortcut laga, baaki chain skip. Isiliye [[a?.b.c.d]] me sirf [[a]] ki jaanch hoti hai — [[b]] khud missing hua to [[.c]] par error aayega.`],
   ['Kab use karo, kab nahi', `API response, optional config, DOM element jo shayad na mile ([[document.querySelector(".x")?.focus()]]) — yahan perfect. Required data par nahi: wahan galat/missing data par error aana chahiye taaki bug jaldi pakda jaye.`]],
  compare:{title:'&& chain vs ?. vs try/catch', head:['','[[&&]] chain','[[?.]]','try/catch'], rows:[
   ['Likhna','Lamba, repeat hota hai','Chhota','Bhaari block'],
   ['[[0]] ya [[""]] par','Chain tod deta hai (galat result)','Nahi todta','—'],
   ['Kya pakadta hai','Har falsy value','Sirf null/undefined','Har error'],
   ['Kab','Purana code','Roz ka optional access','Asli failure (network, JSON)']]},
  before:[['operators','[[??]] aur logical operators.'],['falsy-values','null/undefined ki pehchaan.']],
  after:[['conditionals','Guard clauses ke saath jodi.'],['optional-chaining-nullish-deep-access','Deep access patterns, destructuring defaults.'],['selecting-elements','[[querySelector(...)?.]] — element na mile to bhi safe.'],['fetch-api','API response ke optional fields.']] },
};

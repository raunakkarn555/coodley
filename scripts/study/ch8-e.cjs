// Stage 1.3 · Chapter c1-3-2 (Arrays & Objects — Daily Tools) · topics 20-25
module.exports = [
{ i:20, slug:'nested-destructuring-function-params', icon:'layers', title:'Nested destructuring and destructuring in function params',
  hook:`Courier se ek **bada carton** aaya. Carton ke andar ek chhota dabba, us dabbe ke andar ek packet, aur packet me tumhara phone. Tumhe seedha phone chahiye — to tum **teen dabbe ek saath khol** kar phone nikaal lete ho, beech ke dabbe fenk dete ho. **Nested destructuring** yahi hai: gehre object/array ke andar ki value seedha ek line me nikaalna. Aur function ke **parameters me hi** destructuring likh dena aisa hai jaise courier wale se kehna \"carton mat do, seedha phone hi pakda do\".`,
  points:[
    `**Nested object:** [[const { address: { city } } = user;]] — [[user.address.city]] ko [[city]] variable me nikaal liya. **Dhyan:** yahan [[address]] naam ka koi variable **nahi banta** — wo sirf raasta hai. Agar [[address]] bhi chahiye to alag se likho: [[const { address, address: { city } } = user;]].`,
    `**Rename aur default andar bhi:** [[const { address: { city: shehar = \"NA\" } } = user;]]. Har level par rename ([[:]]) aur default ([[=]]) lag sakta hai. Padhne me bhaari hone lagta hai — 2 level ke baad ruk jao.`,
    `**Nested array aur mixed:** @@const [first, [x, y]] = [1, [2, 3]];@@. Object ke andar array: [[const { tags: [firstTag] } = post;]]. Array ke andar object: [[const [{ id }] = users;]] — pehle user ki id.`,
    `**Beech ka hissa nahi hai to error:** [[const { address: { city } } = { name: \"A\" };]] → **TypeError** (undefined ko destructure nahi kar sakte). Bachne ke liye beech ke level par default do: **[[const { address: { city } = {} } = user;]]** — [[address]] na ho to khali object maan lo. [[null]] par ye default kaam nahi karta; wahan [[?.]]/[[??]] ka tareeka chalta hai.`,
    `**Function parameters me object destructuring:** [[function show({ name, age }) { ... }]] — caller [[show(user)]] bheje to function ke andar seedha [[name]], [[age]] mil gaye. Reader ko function ke signature me hi dikh jata hai ki ye function kya maangta hai.`,
    `**Options-object pattern:** [[function connect({ host = \"localhost\", port = 80, secure = false } = {}) { ... }]]. Do cheezein dekho: har field ka **default**, aur poore parameter ka default [[= {}]] — taaki caller bina argument ke [[connect()]] bhi bula sake. Ye [[= {}]] bhoologe to bina argument ke TypeError aayega.`,
    `**Loops aur callbacks me:** [[users.map(({ id, name }) => ...)]], [[for (const { id, title } of posts)]], [[for (const [key, { price }] of Object.entries(items))]]. Array ke methods ke callback me seedha destructure karna bahut aam hai, aur code chhota aur saaf ho jata hai.`,
    `**Rename ka bahut kaam aata hai:** do jagah ke objects ki same key ho to: [[const { id: userId } = user; const { id: orderId } = order;]]. Ya function me: [[function f({ id: userId })]]. React me props destructure karna isi pattern ka bada udaharan hai ([[function Card({ title, children })]]).`,
    `**Kab nahi:** 3-4 level ki destructuring (aur har level par rename/default) padhne me paheli ban jati hai. Aisi jagah pehle [[const { address } = user;]] phir [[const { city } = address ?? {};]] likho — do chhoti line ek bhaari line se behtar hain. Error message \"Cannot destructure property 'x' of 'undefined'\" ka seedha matlab: jis object se nikaal rahe ho wo hi nahi hai.`],
  code:{demo:false, src:`const user = {
  name: "Asha",
  address: { city: "Delhi", pin: 110001 },
  tags: ["js", "css"],
};

// nested object
const { address: { city, pin } } = user;
console.log(city, pin);          // "Delhi" 110001
// console.log(address);         // ReferenceError: address bana hi nahi

// rename + default andar
const { address: { city: shehar, state = "Delhi NCR" } } = user;
console.log(shehar, state);      // "Delhi" "Delhi NCR"

// object ke andar array
const { tags: [firstTag] } = user;
console.log(firstTag);           // "js"

// beech ka hissa nahi hai: default {} se bachao
const { address: { city: c2 } = {} } = { name: "Bilal" };
console.log(c2);                 // undefined (error nahi)

// function parameters me
function show({ name, age = 18 }) {
  return name + " (" + age + ")";
}
console.log(show({ name: "Asha" }));  // "Asha (18)"

// options pattern: = {} se bina argument bhi chalega
function connect({ host = "localhost", port = 80 } = {}) {
  return host + ":" + port;
}
console.log(connect());                  // "localhost:80"
console.log(connect({ port: 3000 }));    // "localhost:3000"

// callbacks me
const posts = [{ id: 1, meta: { likes: 5 } }, { id: 2, meta: { likes: 9 } }];
console.log(posts.map(({ id, meta: { likes } }) => id + ":" + likes)); // ["1:5", "2:9"]`, note:`**Beech ke dabbe ke liye [[= {}]]** aur **function ke poore parameter ke liye [[= {}]]** — ye do chhote default bahut saare TypeErrors bacha lete hain.`},
  mistakes:[
    `Nested destructuring me samajhna ki beech wala naam ([[address]]) bhi variable ban gaya. Wo sirf raasta hai; sirf aakhri naam ([[city]]) variable banta hai.`,
    `Options object wale function me poore parameter par [[= {}]] na likhna. Phir [[connect()]] (bina argument) [[undefined]] ko destructure karta hai aur TypeError aata hai.`],
  quiz:[
    {q:`[[const { a: { b } } = { a: { b: 7 } }]] ke baad kaun se variables bante hain?`, a:`Sirf [[b]] (= 7). [[a]] variable nahi banta, wo bas raasta hai.`},
    {q:`[[function f({ x = 1 } = {})]] me dono [[= 1]] aur [[= {}]] kya kaam karte hain?`, a:`[[= 1]] — agar object me [[x]] na ho to [[x]] ka default. [[= {}]] — agar function bina argument ke bulaya jaye to khali object maan lo, taaki destructuring error na de.`}],
  recap:`Nested destructuring me sirf aakhri naam variable banta hai; beech ke level par = {} do; function parameters me destructuring + defaults se options pattern banta hai; zyada gehra mat jao.`,
  can:[`Gehre objects/arrays se seedha ek line me value nikal sakte ho aur missing level par bachne ka default laga sakte ho`, `Function parameters me destructuring aur options-object pattern likh sakte ho`] },

{ i:21, slug:'spread-rest-in-objects', icon:'copy', title:'Spread and rest in objects — merge, clone, omit pattern',
  hook:`Maan lo tumhare paas **purani thali** hai: roti, daal, sabzi. Naye mehmaan ke liye tum thali ki **photocopy jaisi nayi thali** lagate ho (spread), usme ek item **badal** dete ho (daal ki jagah rajma), ya ek item **hata** dete ho (mirch-wali sabzi mat do). Purani thali waisi hi rehti hai. Object ke saath ye teeno kaam — **copy**, **merge/badlav**, **hata dena** — [[...]] se hote hain. Jahan ye object ke **bahar** (value ki jagah) ho wahan **spread** (phailana), aur jahan **destructuring ke andar** ho wahan **rest** (bachi hui sab ko ikattha karna).`,
  points:[
    `**Spread:** [[{ ...obj }]] — [[obj]] ki saari **apni, enumerable** properties naye object me daal deta hai. Result ek **naya object** hai. Ye **shallow** hai (nested objects ka pata hi copy hota hai).`,
    `**Merge — baad wala jeet-ta hai:** [[{ ...defaults, ...options }]] — dono ke keys naye object me aate hain; same key ho to **baad wali value** rakhi jati hai. Isiliye defaults pehle, user ke options baad me likhte hain.`,
    `**Badlav ek property me:** [[{ ...user, age: 22 }]] — poora user copy, sirf [[age]] naya. Ye \"original ko chhue bina update\" ka sabse aam tareeka hai (React state me roz).`,
    `**Nested update:** [[{ ...state, user: { ...state.user, city: \"Pune\" } }]]. Jis level par badalna hai us **har level** ko spread karo, warna wo level original ke saath share ho jayegi. Level badhne par ye lamba lagta hai — par aisa hi hota hai.`,
    `**Rest (omit pattern):** [[const { password, ...safeUser } = user;]] — [[password]] alag nikal li, aur **baaki sab** [[safeUser]] me. Seedha matlab: \"password ko chhodkar baaki saara\". Rest **hamesha aakhir me** hona chahiye, aur ek hi baar.`,
    `**Unused variable ki shikayat:** upar ke udaharan me [[password]] kahin use nahi hota; ESLint ye chetavni de sakta hai. Naam [[_password]] rakhne ya lint rule ko [[ignoreRestSiblings]] set karne se theek ho jata hai. Ya fir [[Object.fromEntries(Object.entries(obj).filter(...))]] se bhi omit ho sakta hai.`,
    `**Conditional property:** [[{ name, ...(isAdmin && { role: \"admin\" }) }]]. Agar [[isAdmin]] false hai to [[...false]] kuch nahi jodta (spread [[false]], [[null]], [[undefined]] ko chup-chaap chhod deta hai). Is tareeke se optional keys ko saaf likha jata hai.`,
    `**Spread vs [[Object.assign]]:** spread naya object banata hai aur setters ko nahi chalata; [[assign]] target ko badalta hai aur setters chalata hai. **Spread vs rest** ek line me: spread = bikherna (value side), rest = sameitna (destructuring side).`,
    `**Chhote jaal:** (1) Order important hai — [[{ age: 18, ...user }]] me [[user.age]] default ko hara dega, aur ulta [[{ ...user, age: 18 }]] me 18 hamesha jeetega. (2) Array ko object me spread karoge to index keys aati hain ([[{ ...[\"a\", \"b\"] }]] → [[{ 0: \"a\", 1: \"b\" }]]). (3) Class ke object ko spread karoge to prototype/method kho jata hai — sirf data copy hota hai.`],
  code:{demo:false, src:`const defaults = { theme: "dark", size: 14 };
const options  = { size: 18, lang: "hi" };

console.log({ ...defaults, ...options });
// { theme: "dark", size: 18, lang: "hi" }

const user = { name: "Asha", age: 21, password: "secret", address: { city: "Delhi" } };

// ek property badalna (original safe)
const older = { ...user, age: 22 };
console.log(older.age, user.age);     // 22 21

// omit pattern (rest)
const { password, ...safeUser } = user;
console.log(safeUser);
// { name: "Asha", age: 21, address: { city: "Delhi" } }

// nested update: har level spread
const moved = { ...user, address: { ...user.address, city: "Pune" } };
console.log(moved.address.city, user.address.city);  // "Pune" "Delhi"

// shallow jaal
const copy = { ...user };
copy.address.city = "Goa";
console.log(user.address.city);       // "Goa"  <- andar ka object share tha

// conditional property
const isAdmin = false;
console.log({ name: "Asha", ...(isAdmin && { role: "admin" }) }); // { name: "Asha" }

// order ka khel
console.log({ ...{ age: 1 }, age: 18 }); // { age: 18 }
console.log({ age: 18, ...{ age: 1 } }); // { age: 1 }`, note:`**Object ke bahar [[...]] = spread (phailao), destructuring ke andar [[...]] = rest (baaki sameto).**`},
  mistakes:[
    `Spread se nested object ki bhi copy ban gayi samajhna. [[{ ...user }]] ke andar [[address]] wahi purana object hai; ek me badla to dono me dikhega. Nested level ko bhi alag spread karo ya [[structuredClone]] use karo.`,
    `Rest ko beech me ya do baar likhna ([[const { ...a, b } = obj]] ya [[{ ...a, ...b } = obj]]). Rest sirf **aakhri** position par aur **ek hi** baar aa sakta hai.`],
  quiz:[
    {q:`[[const { id, ...rest } = { id: 1, a: 2, b: 3 }]] ke baad [[rest]] kya hai?`, a:`[[{ a: 2, b: 3 }]] — [[id]] ko chhodkar baaki sab keys.`},
    {q:`[[{ ...user, age: 22 }]] aur [[{ age: 22, ...user }]] me kya fark hai?`, a:`Pehle me [[age]] hamesha 22 rahegi (baad wali jeet-ti hai). Doosre me [[user]] me jo [[age]] hai wahi jeet-ti hai, aur 22 sirf tab bachti hai jab [[user]] me [[age]] ho hi na.`}],
  recap:`Spread {...obj} shallow copy/merge karta hai (baad wala jeet-ta hai); {...obj, key: v} se update; rest {a, ...baaki} se omit; nested update me har level spread karo.`,
  can:[`Objects ko copy, merge aur ek-do properties badal kar naya object bana sakte ho`, `Rest se kisi key ko hatakar baaki object nikal sakte ho aur conditional property jod sakte ho`] },

{ i:22, slug:'optional-chaining-nullish-deep-access', icon:'shield', title:'Optional chaining ?. and nullish coalescing ?? — deep access patterns',
  hook:`Ek dak-khane me tum **chitthi ka pata** dhundh rahe ho: \"Rajesh ke ghar > dusri manzil > bedroom > almari\". Agar raaste me kahin bhi **koi dwar band** mila (ghar hi nahi, manzil hi nahi), to tum aage nahi jaoge — wapas aake bologe \"nahi mila\" (undefined). Ye hai [[?.]]. Aur \"nahi mila\" milne par tumhara koi **default plan** ho (\"to phir saaf-safai ka kapda utha lo\") — wo hai [[??]]. Pichhle chapter me tumne dono ka alag-alag basic seekha tha; yahan hum **real data par gehre rasto** par unka sahi aur ghalat use dekhenge.`,
  points:[
    `**Ek line me yaad (pichhle topic se):** [[a?.b]] ka matlab \"agar [[a]] [[null]]/[[undefined]] hai to seedha [[undefined]], warna [[a.b]]\". [[a ?? b]] ka matlab \"agar [[a]] [[null]]/[[undefined]] hai to [[b]], warna [[a]]\". Basic wahin dekho (Optional chaining topic). Yahan **deep patterns** hain.`,
    `**Teen roop:** property [[obj?.key]], index [[arr?.[0]]], aur function call [[fn?.()]]. Aise API-data me mix hota hai: [[res?.data?.items?.[0]?.name]]. Agar zanjeer me kahin bhi [[null]]/[[undefined]] mila, **baaki poori zanjeer chhod di jati hai** (short-circuit) aur nateeja [[undefined]] hota hai.`,
    `**[[??]] se default:** [[res?.data?.items?.[0]?.name ?? \"Naam nahi mila\"]]. Poori zanjeer ke baad [[??]] lagao, taaki \"na mila\" ke case me ek bharosemand default mile.`,
    `**[[??]] vs [[||]] — sabse bada fark:** [[||]] **sab falsy values** par default deta hai ([[0]], [[\"\"]], [[false]] bhi). [[??]] sirf [[null]]/[[undefined]] par. Count 0 hai ya khali string hai (jo asli value hai) to [[count || 10]] galat 10 de deta hai; [[count ?? 10]] sahi 0 deta hai. Jahan 0, \"\" ya false **valid** ho wahan [[??]] hi lagao.`,
    `**Destructuring default vs [[??]]:** [[const { age = 18 } = user]] sirf [[undefined]] par 18 deta hai, [[null]] par nahi. [[user.age ?? 18]] [[null]] par bhi 18 deta hai. API se [[null]] aata ho to [[??]] zyada surakshit hai.`,
    `**Methods aur arrays ke saath:** [[users.find(u => u.id === 7)?.name]] — [[find]] nahi mila to [[undefined]], aur [[?.]] error se bacha leta hai. [[arr?.at(-1)]], [[str?.trim()]], [[callback?.(data)]] (callback diya ho to hi chalao) — ye sab daily patterns hain.`,
    `**Do cheezein jo kaam nahi karti:** [[a?.b = 1]] (optional chain par **assign** nahi kar sakte — SyntaxError). Aur [[(a?.b).c]] — bracket zanjeer ko tod deta hai: agar [[a?.b]] [[undefined]] aaya to [[.c]] par error aayega. Brackets me mat lapeto.`,
    `**[[??]] ko [[||]] / [[&&]] ke saath bina brackets mat milao:** [[a ?? b || c]] SyntaxError hai. Brackets lagao: [[(a ?? b) || c]].`,
    `**Apna chhota helper:** [[const get = (obj, path, fallback) => path.split(\".\").reduce((o, k) => o?.[k], obj) ?? fallback;]] — [[get(user, \"address.city\", \"NA\")]]. Path string se gehre rasto par jaana ho (form fields, config) to kaam aata hai.`,
    `**Overuse mat karo:** har jagah [[?.]] laga doge to jahan data **hona hi chahiye** tha wahan bhi galti chhup jayegi (bug 5 function door jakar dikhega). Jo field zaroori hai uske missing hone par saaf error aana behtar hai. [[?.]] sirf wahan lagao jahan \"hai bhi sakta hai, nahi bhi\" sach me ho.`],
  code:{demo:false, src:`const res = {
  data: { items: [{ name: "Chai", qty: 0 }], note: "" },
};

console.log(res?.data?.items?.[0]?.name);     // "Chai"
console.log(res?.data?.items?.[5]?.name);     // undefined (5 number wala item hi nahi)
console.log(res?.meta?.page);                 // undefined (meta hi nahi)

// default ke saath
console.log(res?.meta?.page ?? 1);            // 1

// ?? vs ||
const qty = res.data.items[0].qty;            // 0 (asli value)
console.log(qty || 10);                       // 10  (galat: 0 bhi falsy hai)
console.log(qty ?? 10);                       // 0   (sahi)
console.log(res.data.note || "koi note nahi"); // "koi note nahi" ("" bhi falsy)
console.log(res.data.note ?? "koi note nahi"); // ""  ("" asli value hai)

// destructuring default vs ??
const { age = 18 } = { age: null };
console.log(age);                             // null (default undefined par hi lagta hai)
console.log({ age: null }.age ?? 18);         // 18

// methods / callbacks
const users = [{ id: 1, name: "Asha" }];
console.log(users.find(u => u.id === 9)?.name ?? "user nahi mila"); // "user nahi mila"
function load(onDone) { onDone?.("data"); }   // callback na ho to bhi safe
load();

// path helper
const get = (obj, path, fallback) =>
  path.split(".").reduce((o, k) => o?.[k], obj) ?? fallback;
console.log(get(res, "data.items.0.name", "NA")); // "Chai"
console.log(get(res, "data.zzz.0.name", "NA"));   // "NA"`, note:`**Zanjeer ke liye [[?.]], default ke liye [[??]]** — aur 0, \"\" ya false valid ho to [[||]] nahi, [[??]].`},
  mistakes:[
    `Count/price/quantity jaise numbers par [[||]] se default lagana: [[qty || 1]] me asli [[0]] bhi 1 ban jata hai. [[??]] use karo.`,
    `Har property par bina soche [[?.]] laga dena. Jo data hona hi chahiye tha wo na mile to bug chhup jata hai aur door kahin phootta hai. Sirf wahan lagao jahan missing hona sach me normal ho.`],
  quiz:[
    {q:`[[0 || 5]], [[0 ?? 5]] aur [[null ?? 5]] ke answer kya hain?`, a:`[[5]], [[0]], [[5]]. [[||]] 0 par bhi default deta hai, [[??]] sirf null/undefined par.`},
    {q:`[[user?.address?.city ?? \"NA\"]] kab \"NA\" deta hai?`, a:`Jab [[user]] ya [[address]] [[null]]/[[undefined]] ho (zanjeer toot jaye), ya [[city]] khud [[null]]/[[undefined]] ho. Khali string [[\"\"]] ya 0 par \"NA\" nahi aata.`}],
  recap:`?. zanjeer ko toot-ne par undefined deta hai (property, [0], ()), ?? sirf null/undefined par default deta hai. 0, "" aur false valid ho to ?? — aur ?. ko overuse mat karo.`,
  can:[`API-data jaise gehre objects me safe access aur sahi default ek hi line me likh sakte ho`, `?? aur || me, aur destructuring default aur ?? me farak bata sakte ho`] },

{ i:23, slug:'shallow-vs-deep-copy', icon:'cube', title:'Shallow vs deep copy — JSON.parse(JSON.stringify()), structuredClone()',
  hook:`Google Drive me ek **document** ka tum do tarah se saajha kar sakte ho. (1) Dost ko **link** bhej do — dono ek hi document khologe, kisi ne badla to dono ko dikhega. (2) **\"Make a copy\"** karke ek naya document do — ab dono ke apne alag documents hain. Variable me object rakhna **link** rakhne jaisa hai (document nahi, uska pata). **Shallow copy** upar-upar ka naya document banati hai, par uske **andar ke linked documents** (nested objects) wahi purane rehte hain. **Deep copy** andar tak saare documents ka naya copy bana deti hai. Bug yahin se aate hain: tumne socha tha \"copy kar liya\", par andar ke dibbe ab bhi share the.`,
  points:[
    `**Assignment copy nahi hai:** [[const b = a;]] object/array ke case me sirf **pata (reference)** copy karta hai. [[a]] aur [[b]] **ek hi object** ko dekhte hain. [[b.x = 5]] karoge to [[a.x]] bhi 5 dikhega. Primitives (number, string) me ye dikkat nahi hoti, kyunki unki value copy hoti hai.`,
    `**Shallow copy:** sirf **upar ki level** ka naya object/array banta hai; andar ke nested objects/arrays ke **pate** copy hote hain. Tareeke: [[{ ...obj }]], [[[...arr]]], [[Object.assign({}, obj)]], [[arr.slice()]], [[Array.from(arr)]]. Flat data (sirf numbers, strings) ke liye ye poori tarah kaafi hai.`,
    `**Shallow ka bug dekho:** [[const copy = { ...user };]] ke baad [[copy.address.city = \"Goa\"]] karoge to [[user.address.city]] bhi \"Goa\" ho jayega. Upar ka level alag hai, par [[address]] dono ke liye **ek hi object** hai. Isse **mutation bug** kehte hain.`,
    `**Deep copy:** **har level** par naya object/array — nayi copy ko badlo to original par asar nahi. Teen aam tareeke: **[[structuredClone(value)]]**, **[[JSON.parse(JSON.stringify(value))]]**, aur library ka **[[_.cloneDeep]]** (lodash).`,
    `**[[JSON.parse(JSON.stringify(x))]] ki seemaye:** object ko string banakar phir wapas object. Is raaste me: **Date** → string ban jati hai; **undefined**, **function**, **Symbol** values wali keys gum ho jati hain (array me [[null]] ban jati hain); **NaN/Infinity** → [[null]]; **Map/Set** → khali [[{}]]; **BigInt** par TypeError; **circular reference** (object khud ko hi point kare) par TypeError. Sirf simple \"JSON jaisa\" data ke liye theek.`,
    `**[[structuredClone(x)]]:** aaj ka built-in tareeka (browsers 2022 se, Node 17+). **Date, Map, Set, RegExp, typed arrays, nested objects aur circular references** ko sambhal leta hai. **Seemaye:** **function** ya DOM node clone nahi hote (DataCloneError fenkta hai); class ke instance **plain object** ban jate hain (prototype/methods kho jate hain); getters ki **value** copy hoti hai, getter nahi.`,
    `**Kaun sa kab:** flat data → spread. Nested simple data → [[structuredClone]]. Purane browsers/Node me → [[JSON]] trick (seemaye jaante hue) ya lodash. Function/class wale objects → deep clone mat karo; unhe sirf data wale hisse me alag karo.`,
    `**Deep copy asal me kam chahiye:** poora data clone karna **mehenga** hota hai (memory aur time). Smarter tareeka: sirf us **raaste** ko naya karo jo badla — [[{ ...state, user: { ...state.user, city } }]]. Baaki hissa purane objects se share hota hai (ise \"structural sharing\" kehte hain), aur kuch bhi galat nahi hota kyunki tum kabhi unhe mutate nahi karte.`,
    `**Kaise test karo ki copy deep hai:** nested value ko copy me badlo aur dekho ki original badla ya nahi; ya [[copy.address === original.address]] check karo — [[true]] aaye to wo share hai (shallow), [[false]] aaye to alag hai (deep).`],
  code:{demo:false, src:`const user = {
  name: "Asha",
  address: { city: "Delhi" },
  joined: new Date("2024-01-15"),
};

// 1) assignment: copy nahi, sirf pata
const same = user;
same.name = "Bilal";
console.log(user.name);                 // "Bilal"

// 2) shallow copy: upar naya, andar share
const shallow = { ...user };
shallow.name = "Chitra";                // alag hai
shallow.address.city = "Goa";           // share hai!
console.log(user.name, user.address.city);   // "Bilal" "Goa"
console.log(shallow.address === user.address); // true

// 3) JSON trick: Date string ban gayi
const viaJson = JSON.parse(JSON.stringify(user));
console.log(typeof viaJson.joined);     // "string"  (Date nahi rahi)
console.log(viaJson.address === user.address); // false (deep ho gaya)

// 4) structuredClone: Date bhi bachti hai
const deep = structuredClone(user);
deep.address.city = "Pune";
console.log(user.address.city);         // "Goa"  (original safe)
console.log(deep.joined instanceof Date); // true

// structuredClone ki seema: function nahi chalta
// structuredClone({ f: () => 1 });     // DataCloneError

// JSON trick me kya gum hota hai
console.log(JSON.parse(JSON.stringify({ a: undefined, b: () => 1, c: NaN })));
// { c: null }`, note:`**Flat → spread. Nested → structuredClone.** Aur hamesha pooch lo: kya sach me deep copy chahiye, ya sirf ek raasta naya karna kaafi hai?`},
  mistakes:[
    `Spread ya [[slice()]] ko deep copy samajhna aur nested object badal dena. Original bhi badal jata hai. Nested ho to [[structuredClone]] ya sirf badalne wale raaste ko spread karo.`,
    `[[JSON.parse(JSON.stringify(x))]] ko \"hamesha safe\" maan kar Date, Map, Set, [[undefined]] ya function wale data par chalana. Date string ban jati hai, baaki cheezein gayab ya [[null]] ho jati hain, aur circular par error aata hai.`],
  quiz:[
    {q:`[[const b = { ...a }; b.inner.x = 1;]] ke baad [[a.inner.x]] kya hoga aur kyun?`, a:`[[1]] — spread shallow hai, [[inner]] dono ke liye ek hi object hai. Isliye [[b]] me badlav [[a]] me dikhta hai.`},
    {q:`[[structuredClone]] aur [[JSON.parse(JSON.stringify())]] me ek bada fark batao.`, a:`[[structuredClone]] Date, Map, Set aur circular references ko sambhalta hai; JSON trick me Date string ban jati hai, Map/Set khali ho jate hain, aur circular par error aata hai. Dono function ko clone nahi kar pate.`}],
  recap:`Assignment sirf pata copy karta hai; spread/slice shallow hain (andar share); deep ke liye structuredClone (Date/Map/Set ok, function nahi) ya JSON trick (limited). Aksar sirf badalne wale raaste ko naya karna kaafi hai.`,
  can:[`Shallow aur deep copy ka farak ek udaharan se samjha sakte ho`, `Sahi tareeka chun sakte ho: spread, structuredClone, JSON ya sirf nested spread`] },

{ i:24, slug:'practice-implement-map-filter-reduce', icon:'wrench', title:'Practice: implement map, filter, reduce from scratch',
  hook:`Cricket seekhne wala bachcha pehle kisi ka **khel dekhta** hai, phir **khud bat uthakar** wahi shot khelta hai — tabhi use samajh aata hai ki wicket kitna chhota hai. Tumne [[map]], [[filter]], [[reduce]] roz **dekhe** hain. Ab inhe **khud likh kar** dekho — andar se wahi ek simple [[for]] loop nikalega. Jab tum inhe khud bana loge, tab ye kabhi \"jaadu\" nahi lagenge, aur interview ka sabse mashhoor machine-coding sawal bhi tumhare liye khel ho jayega.`,
  points:[
    `**Kaam:** teen functions likho — [[myMap(arr, fn)]], [[myFilter(arr, fn)]], [[myReduce(arr, fn, ...init)]]. Kisi built-in ke upar bharosa nahi karna (pure [[for]] loop, aur [[push]] jaisi simple cheezein chalegi).`,
    `**Pehle sochkar likho — [[myMap]]:** (1) khali [[result]] array banao. (2) [[for]] loop se har index par [[fn(arr[i], i, arr)]] bulao (teen cheezein: item, index, array). (3) jo mile use [[result]] me daalo. (4) [[result]] lautao. Dhyan: [[map]] original ko nahi badalta aur **length same** rehti hai.`,
    `**[[myFilter]]:** [[myMap]] jaisa hi dhaancha, par callback ka jawab **truthy** ho tabhi [[arr[i]]] ko [[result]] me daalo. Daalte waqt item **badalna nahi**, wahi rakhna. Length kam ya barabar ho sakti hai.`,
    `**[[myReduce]]:** [[acc]] aur starting index tay karo. Agar user ne [[initialValue]] diya (hum [[...init]] se pata lagayenge ki argument aaya ya nahi — [[init.length]]) to [[acc = init[0]]] aur index 0 se shuru. Nahi diya to [[acc = arr[0]]] aur index 1 se. Khali array + bina initialValue = [[TypeError]] fenko. Loop me [[acc = fn(acc, arr[i], i, arr)]].`,
    `**Khali slots (holes):** asli [[map]]/[[filter]]/[[reduce]] sparse array ke khali slots par callback nahi chalate. Isko dikhane ke liye loop me [[if (i in arr)]] check lagao. Beginners ke liye optional — par interviewer poochhe to ye bonus point hai.`,
    `**Test cases jo zaroor chalao:** (1) [[myMap([1,2,3], x => x * 2)]] → [[[2,4,6]]]. (2) [[myFilter([1,2,3,4], x => x % 2 === 0)]] → [[[2,4]]]. (3) [[myReduce([1,2,3], (a, b) => a + b, 0)]] → [[6]]. (4) bina initialValue: [[myReduce([1,2,3], (a, b) => a + b)]] → [[6]]. (5) khali array + initialValue → initialValue lautna chahiye. (6) khali array bina initialValue → error. (7) original array **badla nahi**.`,
    `**Bonus (khud karo):** [[myFind]], [[mySome]], [[myEvery]], [[myFlat]]. Aur [[myFilter]] ko [[reduce]] ke upar likhne ki koshish karo — tab tumhe samajh aayega ki reduce sabka \"baap\" kyun kehlata hai.`,
    `**Advanced bonus:** inhe [[Array.prototype.myMap = function (fn) { ... }]] ki tarah likho aur [[this]] ko array ki tarah use karo. **Dhyan:** production code me built-in prototypes me kuch mat jodo (doosri libraries se takraav ho sakta hai); ye sirf practice ke liye hai. Prototype ki poori kahani Prototypes chapter me.`,
    `**Checklist (khud ko dekho):** (a) teeno bina built-in method ke bane. (b) callback ko 3 arguments mil rahe hain. (c) original array nahi badla. (d) reduce ke initialValue ke dono case chale. (e) khali array ka case chal gaya. (f) jawab ko ek dost ko bina dekhe samjha sakte ho.`],
  code:{demo:false, src:`function myMap(arr, fn) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (i in arr) result.push(fn(arr[i], i, arr));
  }
  return result;
}

function myFilter(arr, fn) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (i in arr && fn(arr[i], i, arr)) result.push(arr[i]);
  }
  return result;
}

function myReduce(arr, fn, ...init) {
  let acc, start;
  if (init.length > 0) { acc = init[0]; start = 0; }
  else {
    if (arr.length === 0) throw new TypeError("Reduce of empty array with no initial value");
    acc = arr[0]; start = 1;
  }
  for (let i = start; i < arr.length; i++) {
    if (i in arr) acc = fn(acc, arr[i], i, arr);
  }
  return acc;
}

console.log(myMap([1, 2, 3], x => x * 2));            // [2, 4, 6]
console.log(myFilter([1, 2, 3, 4], x => x % 2 === 0)); // [2, 4]
console.log(myReduce([1, 2, 3], (a, b) => a + b, 0));  // 6
console.log(myReduce([1, 2, 3], (a, b) => a + b));     // 6
console.log(myReduce([], (a, b) => a + b, 10));        // 10
// myReduce([], (a, b) => a + b);                      // TypeError

const original = [1, 2, 3];
myMap(original, x => x * 10);
console.log(original);                                 // [1, 2, 3]  (safe)`, note:`Pehle apne se likho, phir ye dekho. Andar se teeno ek simple [[for]] loop hain — bas **result kya jama karna hai** ka farak.`},
  mistakes:[
    `[[myReduce]] me [[initialValue]] diya hai ya nahi ye [[if (init)]] se check karna. Agar user ne [[0]] diya to wo falsy hai aur galat branch chal jata hai. Argument aaya ya nahi — [[...init]] ki [[length]] se check karo.`,
    `[[myMap]] me original array ko hi badal dena ([[arr[i] = fn(arr[i])]]) ya [[myFilter]] me callback ka result push kar dena (item ki jagah). [[map]] naya array deta hai; [[filter]] **original item** hi rakhta hai, callback ka result nahi.`],
  quiz:[
    {q:`[[map]], [[filter]] aur [[reduce]] teeno me common cheez kya hai aur farak kahan hai?`, a:`Teeno array par loop chalate hain aur callback ko (item, index, array) dete hain. Farak: [[map]] har callback ka result naye array me jama karta hai (length same), [[filter]] truthy wale **original items** jama karta hai (length kam), [[reduce]] sab kuch ek accumulator me sameit-ta hai.`},
    {q:`[[reduce]] me initialValue na do to pehla round kaise alag hota hai?`, a:`[[acc = arr[0]]] ban jata hai aur loop index 1 se shuru hota hai, yani callback ek baar kam chalta hai. Khali array par TypeError aata hai.`}],
  recap:`map = result me fn ka nateeja, filter = result me truthy wale original items, reduce = acc me sameitna. Teeno ek for loop ke upar bane hain; reduce me initialValue ka argument-aaya-ya-nahi check ...init.length se hota hai.`,
  can:[`Teeno methods ko bina built-in ke, sahi edge cases ke saath khud likh sakte ho`, `Interview me inhe whiteboard par samjha kar bana sakte ho`] },

{ i:25, slug:'interview-shallow-vs-deep-copy-structuredclone-vs-spread', icon:'mic', title:'Interview: Shallow copy vs deep copy. structuredClone vs spread.',
  hook:`Interview me interviewer ne tumhe ek chhota sa object diya aur poochha: \"isse copy karo aur batao ki copy karne se original par asar padega ya nahi\". Yahan wo **tumhare code ki nahi, tumhari soch ki** pariksha le raha hai. Wo dekhna chahta hai ki tumhe pata hai ki object ka **pata (reference)** hota hai, ki **spread upar-upar** hai, aur ki **deep copy ke alag-alag tareeko ki apni seemaye** hain. Is page par tumhe wo **zubani jawab ka dhaancha** milega jo 30-40 second me saaf bola ja sake, plus follow-up sawalon ke jawab.`,
  points:[
    `**Step 1 — 30 second ka jawab (ratt lo, phir apne shabdon me bolo):** \"JavaScript me objects **reference** se chalte hain. **Shallow copy** sirf upar ki level ka naya object banati hai, andar ke nested objects dono copies me **share** hote hain — spread aur [[Object.assign]] aisa karte hain. **Deep copy** har level ki nayi copy banati hai, isliye original par asar nahi padta — iske liye [[structuredClone]] use karte hain.\"`,
    `**Step 2 — 1 minute ka udaharan (board/editor par likho):** ek object lo jisme [[address]] nested ho. [[const a = { name: \"A\", address: { city: \"Delhi\" } }]]. [[const b = { ...a }; b.name = \"B\"; b.address.city = \"Goa\";]]. Dikhao ki [[a.name]] wahi rahi par [[a.address.city]] \"Goa\" ho gayi. Phir [[structuredClone]] se wahi karke dikhao ki ab original safe hai. Udaharan hi tumhara sabse bada jawab hai.`,
    `**Step 3 — [[structuredClone]] vs spread ki table (compare section dekho):** spread = shallow, fast, flat data ke liye, class-instance ka prototype nahi bachta par key-values aati hain. [[structuredClone]] = deep, Date/Map/Set/circular sambhalta hai, function aur DOM par error, class instance plain object ban jata hai.`,
    `**Follow-up 1: \"[[JSON.parse(JSON.stringify(x))]] se kya dikkat hai?\"** Jawab: Date string ban jati hai; [[undefined]], function, Symbol wali keys gum ho jati hain; [[NaN]]/[[Infinity]] [[null]] ban jate hain; Map/Set khali object ho jate hain; BigInt aur circular reference par error. Isliye ye sirf simple JSON-type data ke liye theek hai.`,
    `**Follow-up 2: \"[[structuredClone]] kab fail hoga?\"** Jab object me function ya DOM node ho (DataCloneError). Class instance clone hoga par wo plain object hoga — methods aur prototype chain kho jati hai. Aur purane browsers/Node me ye available nahi — compatibility check karo.`,
    `**Follow-up 3: \"React state me spread se kaam kyun chal jata hai?\"** Kyunki React sirf **reference change** dekhta hai. Hum sirf badalne wale raaste ko spread karke naya object banate hain ([[{ ...state, user: { ...state.user, city } }]]), baaki hissa share hota hai — ye sasta hai aur safe, kyunki hum kabhi purane object ko mutate nahi karte. Poora deep clone zaroori nahi.`,
    `**Follow-up 4: \"Khud deep clone likh sakte ho?\"** Haan — recursive function: primitive ya null to seedha lautao; Date ho to [[new Date(value)]]; array ho to @@[]@@ se shuru, object ho to [[{}]] se; har key ke liye apni hi function ko bulao. **Circular** reference ke liye ek WeakMap rakho jo yaad rakhe ki kaun sa object pehle clone ho chuka (neeche code me).`,
    `**Follow-up 5: \"Frozen object ko copy karoge to copy frozen hogi?\"** Nahi. Spread/clone se bani copy **frozen nahi** hoti — wo naya object hai. Isi tarah [[const]] bhi copy me nahi jata.`,
    `**Checklist (jawab dene se pehle):** (a) \"reference\" shabd bola. (b) udaharan likha ya bola. (c) structuredClone ki seema batayi. (d) JSON trick ki seema batayi. (e) \"zyadatar sirf raasta naya karna kaafi\" wali baat jodi.`],
  code:{demo:false, src:`// Tumhara interview example
const a = { name: "A", address: { city: "Delhi" } };

const b = { ...a };             // shallow
b.name = "B";
b.address.city = "Goa";
console.log(a.name, a.address.city);   // "A" "Goa"   <- andar ka share hua

const c = structuredClone(a);   // deep
c.address.city = "Pune";
console.log(a.address.city);           // "Goa"  <- original safe

// Follow-up 4: apna deepClone (circular safe)
function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== "object") return value; // primitive/function
  if (seen.has(value)) return seen.get(value);                   // pehle bana chuke hain
  if (value instanceof Date) return new Date(value);
  const copy = Array.isArray(value) ? [] : {};
  seen.set(value, copy);                                         // pehle yaad rakho, phir andar jao
  for (const key of Object.keys(value)) {
    copy[key] = deepClone(value[key], seen);
  }
  return copy;
}

const x = { n: 1, list: [1, { z: 2 }], when: new Date(0) };
x.self = x;                             // circular
const y = deepClone(x);
console.log(y.list[1] === x.list[1]);   // false (andar tak alag)
console.log(y.self === y);              // true  (circular bhi sahi)`, note:`[[WeakMap]] ko abhi ek **yaad-dasht wali dictionary** samjho (ES6+ chapter me poora padhoge): \"is object ki copy ye hai\".`},
  mistakes:[
    `Sirf \"deep copy poori copy hai, shallow adhoori\" bolkar ruk jana. Interviewer **reference** aur **nested object share hone** ka udaharan sunna chahta hai. Hamesha code ya udaharan ke saath bolo.`,
    `\"Deep copy hamesha behtar hai\" kehna. Deep copy mehenga hai aur kai baar zaroori hi nahi. Sahi jawab: zaroorat ke hisaab se — flat data me spread, nested me structuredClone, aur state updates me sirf badalne wala raasta naya.`],
  quiz:[
    {q:`30 second me bolo: shallow aur deep copy me kya fark hai?`, a:`Objects reference se chalte hain. Shallow copy sirf upar ki level ka naya object banati hai, nested objects dono me share hote hain (spread, Object.assign). Deep copy har level ki nayi copy banati hai, isliye original par asar nahi padta ([[structuredClone]]).`},
    {q:`[[structuredClone({ f: () => 1 })]] aur [[{ ...{ f: () => 1 } }]] ka kya hoga?`, a:`Pehla **DataCloneError** fenkega, kyunki [[structuredClone]] function ko clone nahi kar sakta. Doosra chalega — spread function ka **reference** hi naye object me rakh deta hai (shallow copy), koi error nahi.`}],
  recap:`Jawab ka dhaancha: reference → shallow (spread) share karta hai nested ko → deep (structuredClone) alag karta hai → seemaye (JSON trick, function, class) → aur kai baar sirf raasta naya karna kaafi. Udaharan hamesha saath.`,
  can:[`30-40 second me shallow vs deep copy aur structuredClone vs spread zubani samjha sakte ho`, `Follow-up sawalon (JSON limits, circular, React state) ke jawab de sakte ho aur apna deepClone likh sakte ho`] },
];

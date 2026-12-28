// Stage 1.4 · Chapter c1-4-1 (DOM Manipulation) · topics 0-4
module.exports = [
{ i:0, slug:'dom-tree', icon:'branch', title:'DOM tree — nodes, elements, text nodes, document, window',
  hook:`Shaadi ke card par kabhi **vanshavali (family tree)** dekhi hai? Sabse upar dada-dadi, unke neeche papa-chacha-bua, unke neeche bachche. Har insaan ek alag "ikai" hai, aur har ek ka rishta tay hai: kaun kiska **parent**, kaun **bachcha**, kaun **bhai-behen**. Jab browser tumhari HTML file padhta hai, to wo use sirf text ki tarah nahi rakhta — wo uski **aisi hi ek vanshavali memory me banata hai**. Har tag ek "sadasya" (object) ban jata hai. Is vanshavali ka naam hai **DOM** (Document Object Model). JavaScript is vanshavali me kisi ko dhoondh sakti hai, naya sadasya jod sakti hai, naam badal sakti hai ya hata sakti hai — aur screen par badlav **turant** dikhta hai. DOM ki ye tasveer dimaag me baith gayi to aage ka har topic ratta nahi, **samajh** ban jayega.`,
  points:[
    `**DOM kya hai (pura naam):** **D**ocument **O**bject **M**odel. Document = tumhara web page. Object = har tag ko JavaScript ke object me badalna. Model = un sab objects ka tree jaisa naksha. DOM **JavaScript ki bhasha ka hissa nahi hai** — ye browser ka diya hua ek **API (tools ka set)** hai, jise JS bulati hai. (Isiliye Node.js me [[document]] nahi hota.)`,
    `**HTML file aur DOM alag cheezein hain:** HTML file ek **likhi hui recipe** hai; DOM us recipe se **bana hua khana**. Browser pehle HTML ko padhta hai (**parsing**), phir DOM tree banata hai, phir usse screen par dikhata hai. JS **DOM** ko badalti hai, **file ko nahi**. Isiliye "View Source" original file dikhata hai, jabki DevTools ka **Elements** tab **abhi ka DOM** dikhata hai (JS ke badlav ke baad wala). Browser galtiyan bhi khud sudhar deta hai — jaise [[<table>]] me [[<tbody>]] apne aap jod deta hai.`,
    `**Tree ki bhasha (6 shabd):** **Node** = tree ki ek ikai. **Root** = sabse upar wala (yahan [[<html>]]). **Parent** = seedha upar wala. **Child** = seedha neeche wala. **Siblings** = ek hi parent ke bachche (bhai-behen). **Ancestor / Descendant** = upar ke saare purkhe / neeche ke saare vanshaj. Jaise [[<ul>]] ke andar 3 [[<li>]]: [[<ul>]] parent hai, teeno [[<li>]] ek-dusre ke siblings.`,
    `**Har cheez node hai, par har node element nahi:** DOM me kai **prakar ke node** hote hain. Sabse zaroori: **Element node** (tag, jaise [[<p>]]) — [[nodeType]] = **1**; **Text node** (tag ke andar ka likha hua) — **3**; **Comment node** ([[<!-- -->]]) — **8**; **Document node** (poora page) — **9**; **DocumentType** ([[<!DOCTYPE html>]]) — **10**; **DocumentFragment** (hawa me bana "kachcha dabba") — **11**. Attribute (jaise [[id="x"]]) ek **Attr node** hai, par wo tree me bachcha nahi, element ke andar ka hissa hai.`,
    `**Element aur Text node ka farak (sabse bada confusion):** [[<p>Hello <b>duniya</b></p>]] me [[<p>]] ke **do bachche** hain: ek **text node** ("Hello ") aur ek **element node** ([[<b>]]). Aur [[<b>]] ke andar "duniya" bhi ek **text node** hai. Yani **text bhi node hai**, sirf wo tag nahi hai. Aur **dhyan do:** tags ke beech ka **space aur nayi line bhi text node ban jata hai!** Isiliye [[childNodes]] me ajeeb "#text" dikhte hain, jabki [[children]] sirf elements deta hai (agle topics me).`,
    `**[[document]] — DOM ka pravesh dwar:** poore page ka root object. Uske through tum sab kuch tak pahunchte ho: [[document.documentElement]] ([[<html>]]), [[document.head]], [[document.body]], [[document.title]], [[document.URL]], aur selecting ke methods ([[querySelector]] wagairah). Ye **ek Document node (type 9)** hai, element nahi — [[<html>]] iska bachcha hai.`,
    `**[[window]] — browser tab ka sabse bada object:** [[window]] ek tab ka **global object** hai. Uske andar [[document]], [[location]] (URL), [[history]], [[localStorage]], [[innerWidth]], [[setTimeout]], [[fetch]], [[alert]] — sab kuch hai. Isiliye [[window.document]] aur [[document]] **ek hi cheez** hain. Fark yaad rakho: **window = poora browser tab ka mahaul; document = us tab me khula hua page**. (Script ke top-level par [[var]] aur function declarations [[window]] ki properties ban jate hain; [[let]]/[[const]] nahi.)`,
    `**Har tag ek khaas "type" ka object hai (inheritance):** [[<div>]] ka object [[HTMLDivElement]] hai, jo [[HTMLElement]] se, wo [[Element]] se, wo [[Node]] se, aur wo [[EventTarget]] se badhta hai. Isiliye [[div]] par [[addEventListener]] ([[EventTarget]] se), [[appendChild]] ([[Node]] se), [[classList]] ([[Element]] se) aur [[hidden]]/[[style]] ([[HTMLElement]] se) — sab chalte hain. Kisi element ki **saari properties dekhni ho** to console me [[console.dir(el)]] chalao ([[console.log(el)]] sirf uska HTML dikhata hai).`,
    `**JS tab chalao jab DOM ban chuka ho:** agar [[<script>]] [[<head>]] me hai aur element abhi parse hi nahi hua, to [[document.querySelector("#x")]] **[[null]]** deta hai. Teen aasaan hal: (1) script me **[[defer]]** lagao ([[<script src="app.js" defer>]]); (2) script **[[</body>]] ke bilkul pehle** rakho; (3) code ko [[document.addEventListener("DOMContentLoaded", ...)]] me daalo. **[[DOMContentLoaded]]** tab chalta hai jab HTML parse hokar DOM ban gaya (images wagairah ka intezaar nahi); **[[load]]** tab jab images/styles sab aa gaye.`],
  code:{demo:false, src:`// HTML:
// <body>
//   <h1 id="title">Namaste</h1>
//   <p>Hello <b>duniya</b></p>
// </body>

console.log(document.nodeType);                // 9   (Document)
console.log(document.documentElement.tagName); // "HTML"

const p = document.body.children[1];            // <p>  (children me sirf elements: h1, p)
console.log(p.nodeType, p.nodeName);            // 1 "P"
console.log(p.childNodes.length);               // 2   -> text "Hello " + element <b>
console.log(p.childNodes[0].nodeType);          // 3   (Text node)
console.log(p.childNodes[0].nodeValue);         // "Hello "
console.log(p.firstElementChild.tagName);       // "B"

console.log(window.document === document);      // true
console.log(typeof window.innerWidth);          // "number"`, note:`Dekho: [[<p>]] ke 2 bachche hain — ek **text**, ek **element**. Text bhi node hota hai.`},
  mistakes:[
    `Script ko [[<head>]] me bina [[defer]] rakhna aur phir [[document.querySelector("#btn")]] se **[[null]]** milne par "JS kharab hai" samajhna. Asli wajah: element abhi bana hi nahi tha. [[defer]] lagao ya script body ke end me rakho.`,
    `[[firstChild]] ya @@childNodes[0]@@ se **pehla tag** milne ki ummeed rakhna. HTML me nayi line/space bhi **text node** hota hai, isliye aksar pehla bachcha ek khali "#text" nikalta hai. Tag chahiye to [[firstElementChild]] / [[children]] use karo.`],
  quiz:[
    {q:`HTML file aur DOM me kya farak hai?`, a:`HTML file **likha hua text** hai; DOM us se banaya gaya, memory me rehne wala **objects ka tree**. JS DOM ko badalti hai (file ko nahi), aur screen DOM ke hisaab se dikhti hai.`},
    {q:`[[document]] aur [[window]] me kya farak hai? Aur kya [[<p>Hello <b>x</b></p>]] ka "Hello " bhi node hai?`, a:`**window** poora browser tab (global object) hai, **document** us tab me khula page (window ki ek property). Haan, "Hello " ek **text node** hai (nodeType 3); [[<b>]] ek **element node** (nodeType 1).`}],
  recap:`DOM = HTML ka bana hua objects ka tree. Har cheez node hai (element 1, text 3, comment 8, document 9). document page ka pravesh dwar, window poora tab. JS DOM tabhi chalao jab wo ban chuka ho (defer / DOMContentLoaded).`,
  can:[`DOM tree banate hue parent, child, sibling, ancestor ko pehchan sakte ho`, `Element node, text node aur document/window me farak samjha sakte ho`, `Script ko sahi jagah ya [[defer]] ke saath laga kar [[null]] wali galti se bach sakte ho`] },

{ i:1, slug:'selecting-elements', icon:'search', title:'Selecting — querySelector, querySelectorAll, getElementById, getElementsByClassName',
  hook:`Tum kirana dukaan par jaate ho aur bolte ho "**bhaiya, wo laal dabbe wala namak dena**". Dukaandaar poori dukaan me se **sahi dabba dhoondh kar** nikalta hai. DOM me bhi pehle **dhoondhna** padta hai: "page par wo button kahan hai jise badalna hai?" Dhoondhne ke kai tareeke hain — **ID se** (Aadhaar number jaisa, ek hi vyakti), **class se** (ek jaise kai log), ya **CSS selector se** (jaise "wo jo teesri line me, laal topi wala hai"). Is topic me seekhoge ki kaun sa tareeka kab lagana hai aur ek chhoti si baat jo bahut logon ko bhatkati hai: **kuch results "zinda" (live) hote hain, kuch "photo" (static)**.`,
  points:[
    `**[[document.getElementById("id")]]:** **ek hi** element lautata hai (jiski id match kare), warna [[null]]. Id me [[#]] **nahi** likhte. Sabse tez aur seedha tareeka, par sirf [[document]] par chalta hai (kisi element par nahi). Id page me **unique** honi chahiye.`,
    `**[[document.querySelector("selector")]]:** koi bhi **CSS selector** do ([[#id]], [[.class]], [[tag]], [[ul > li:first-child]], @@[data-id="3"]@@) — ye **pehla match** lautata hai, na mile to [[null]]. Aaj ka sabse zyada use hone wala tareeka, kyunki CSS jaisa hi likhte ho.`,
    `**[[document.querySelectorAll("selector")]]:** **saare matches** deta hai ek **NodeList** me (khali ho to khali list, [[null]] nahi). Ye **static (photo jaisa)** hai — baad me page me naya element aaye to list apne aap nahi badalti. [[NodeList]] par [[forEach]] aur [[for...of]] chalte hain, par [[map]]/[[filter]] **nahi** — uske liye [[Array.from(list)]] ya @@[...list]@@ banao.`,
    `**[[getElementsByClassName("btn")]] aur [[getElementsByTagName("li")]]:** purane tareeke jo **HTMLCollection** lautate hain. Ye **live (zinda)** hain — page badalte hi collection khud badal jati hai. Yahi inka sabse bada gotcha hai: loop me elements hatate/jodte waqt list beech me hi badal jati hai. Naye code me aam taur par [[querySelectorAll]] behtar hai. (Class naam me [[.]] nahi likhte: [[getElementsByClassName("btn")]].)`,
    `**[[getElementsByName("email")]]:** [[name]] attribute se dhoondhta hai (forms me radio buttons ke liye kaam ka). Ye ek **live NodeList** lautata hai. Aur forms ke liye shortcut: [[document.forms]], [[form.elements]].`,
    `**Sirf document par nahi, kisi bhi element par dhoondho (scope):** [[card.querySelector(".title")]] sirf [[card]] ke **andar** dhoondhta hai. Isse "poore page me galat title mil gaya" wali galti nahi hoti. Bade page par pehle bada dabba pakdo, phir uske andar dhoondho. (Dhyan: [[getElementById]] sirf [[document]] par hai.)`,
    `**Null ka dhyan rakho:** [[querySelector]] / [[getElementById]] na milne par **[[null]]** dete hain, aur [[null.textContent = "x"]] **crash** karta hai ("Cannot set properties of null"). Isliye ya to pehle check: [[if (el) {...}]], ya optional chaining: [[el?.classList.add("on")]]. Galat selector likhne par ([[querySelector("#")]]) **SyntaxError** aata hai.`,
    `**Special characters wali id/class:** CSS selector me [[#1box]] (number se shuru) ya [[.md:flex]] (colon wali Tailwind class) seedha nahi chalte — [[CSS.escape("1box")]] se bachao, ya [[getElementById("1box")]] use karo (usme escape ki zaroorat nahi).`,
    `**Kaun sa kab (seedha niyam):** ek element, id pata hai → [[getElementById]]. Kuch bhi aur → [[querySelector]] (ek) / [[querySelectorAll]] (kai). Live collection chahiye ho (kam hi) → [[getElementsBy...]]. Aur ek **purani aadat chhodo:** id wale elements ko seedha [[window.myId]] naam se use karna kaam to karta hai, par **bilkul bharose ka nahi** — hamesha [[getElementById]] / [[querySelector]] se pakdo.`],
  code:{demo:false, src:`// HTML:
// <ul id="menu">
//   <li class="item">Home</li>
//   <li class="item active">Courses</li>
//   <li class="item">About</li>
// </ul>

const menu  = document.getElementById("menu");            // ek element
const first = document.querySelector(".item");            // pehla .item -> "Home"
const all   = document.querySelectorAll(".item");         // NodeList (static), 3 items
const live  = document.getElementsByClassName("item");    // HTMLCollection (live)

console.log(all.length, live.length);                     // 3 3

// scope: sirf menu ke andar dhoondho
const active = menu.querySelector(".active");
console.log(active.textContent);                          // "Courses"

// NodeList par map nahi, pehle array banao
const names = Array.from(all).map((li) => li.textContent);
console.log(names);                                       // ["Home", "Courses", "About"]

// naya li jodo -> static vs live ka farak
const li = document.createElement("li");
li.className = "item";
menu.append(li);
console.log(all.length, live.length);                     // 3 4  (static 3, live 4)

console.log(document.querySelector(".nahi-hai"));         // null`, note:`Naya [[li]] jodne ke baad: **static NodeList 3 hi rahi**, **live HTMLCollection 4 ho gayi.**`},
  mistakes:[
    `[[getElementById("#menu")]] ya [[getElementsByClassName(".item")]] likhna (ye [[#]] aur [[.]] sirf **selector** wale methods me lagte hain). Ya [[querySelectorAll(".item").map(...)]] likhna — [[NodeList]] me [[map]] nahi hota, pehle [[Array.from]] karo.`,
    `[[getElementsByClassName]] ki **live list par loop chala kar usi se elements hatana**: list har hatne par chhoti hoti hai, to alternate elements chhoot jate hain. Pehle [[Array.from(list)]] ya [[querySelectorAll]] (static) se copy lo, phir hatao.`],
  quiz:[
    {q:`[[querySelector]] aur [[querySelectorAll]] me kya farak hai, aur na milne par kya milta hai?`, a:`[[querySelector]] **pehla match (ek element)** deta hai, na mile to **[[null]]**. [[querySelectorAll]] **saare matches ki static NodeList** deta hai, na mile to **khali list** (null nahi).`},
    {q:`Live aur static collection ka kya matlab hai?`, a:`**Live** (HTMLCollection) page badalte hi apne aap update hoti hai. **Static** (querySelectorAll ki NodeList) banate waqt ki ek **photo** hai — baad ke badlav nahi dikhati.`}],
  recap:`getElementById (ek, sabse seedha), querySelector (pehla, CSS selector), querySelectorAll (saare, static NodeList — Array.from se map/filter), getElementsBy... (live HTMLCollection). Null check karo, aur dhoondhna kisi bhi element ke andar scope karke karo.`,
  can:[`Sahi tareeka chun sakte ho: id, class, tag ya koi bhi CSS selector se element dhoondhna`, `Live HTMLCollection aur static NodeList ka farak samjha sakte ho`, `Null aur galat selector se hone wale crash se bach sakte ho`] },

{ i:2, slug:'dom-traversal', icon:'move', title:'Traversal — parentElement, children, firstElementChild, nextElementSibling, closest()',
  hook:`Maan lo tum **metro station** par ho aur tumhe sirf itna pata hai ki "main **Rajiv Chowk** par hoon." Ab poochha jaye: "agla station kaun sa?" ya "pichhla?" ya "is line ka pehla station?" — tumhe **poore map me se dhoondhna nahi padta**, bas apni **jagah se aage-peeche** dekhna hai. DOM traversal bhi yahi hai: jab tumhare paas **ek element** hai (jaise jis button par click hua), to uske **parent, bachche, bhai-behen** tak pahunchna, **poore page me dobara dhoondhe bina**. Aur ek jaadui method **closest()** hai: "meri taraf se upar chadhte jao, jo pehla [[.card]] mile wahi de do" — jaise metro me "sabse nazdeeki interchange kahan hai?"`,
  points:[
    `**Traversal kyun?** Kai baar tumhe pehle se pata nahi hota ki kaunsa element chahiye — sirf itna pata hota hai ki "jis [[Delete]] button par click hua, uska **card** badlo." Wahan button se shuru karke **aas-paas ke rishton** se card tak pahunchte hain. Ye aksar [[querySelector]] se **tez aur saaf** hota hai.`,
    `**Upar jao (parents):** [[el.parentElement]] — seedha parent **element** (na ho to [[null]]). [[el.parentNode]] — seedha parent **node** (ye [[<html>]] ke liye [[document]] deta hai, kyunki document ek node hai par element nahi). Roz ke kaam me [[parentElement]] hi kaafi hai.`,
    `**Neeche jao (children):** [[el.children]] — sirf **element bachche** (live HTMLCollection). [[el.childElementCount]] — kitne element bachche. [[el.firstElementChild]] / [[el.lastElementChild]] — pehla / aakhri element bachcha. Inke muqable [[childNodes]], [[firstChild]], [[lastChild]] **text/comment nodes bhi** deta hai (nayi line wale khali text bhi!) — isliye shuru me **[[...Element...]] wale hi use karo**.`,
    `**Bagal me jao (siblings):** [[el.nextElementSibling]] — agla bhai/behen **element**; [[el.previousElementSibling]] — pichhla. Aakhri/pehle par [[null]] milta hai. (Text wale versions: [[nextSibling]], [[previousSibling]] — aam taur par avoid.) Sab siblings chahiye ho to: [[Array.from(el.parentElement.children).filter((x) => x !== el)]].`,
    `**[[el.closest("selector")]] — upar ki taraf dhoondho:** khud element se shuru karke **parent, dada, pardada...** tak chadhte hue **pehla** aisa element deta hai jo selector se match kare (**khud element bhi check hota hai**). Na mile to [[null]]. Jaise [[btn.closest(".card")]] — button ka card. Ye **event delegation** ka sabse bada hathiyaar hai (agle topics me).`,
    `**[[el.matches("selector")]] aur [[a.contains(b)]]:** [[matches]] sawaal poochhta hai "kya **ye element** is selector se match karta hai?" (true/false). [[a.contains(b)]] poochhta hai "kya [[b]], [[a]] ke **andar** (ya khud [[a]]) hai?" Dono traversal ke saath ban-te hain: pehle [[closest]] se pakdo, phir [[contains]] se confirm karo ki wo sahi dabbe ke andar hai.`,
    `**Loop me chalna (poore tree par):** bachchon par [[for (const child of el.children)]]; upar ke saare purkhe dekhne ho to [[while (node = node.parentElement)]]. Ek element se uske sab siblings tak: [[el.parentElement.children]]. Table me [[tr.cells]], [[table.rows]] jaise special shortcuts bhi hain.`,
    `**Selector vs traversal kab:** page me kahin bhi ek khaas cheez chahiye → [[querySelector]]. **Kisi diye hue element ke rishtedar** chahiye → traversal. Dhyan: traversal **HTML ke dhaanche par nirbhar** hai ([[btn.parentElement.parentElement]] kal HTML badalne par tut jata hai). Isliye "kuch upar tak" ke liye lambi [[.parentElement.parentElement]] chain ki jagah **[[closest(".card")]]** zyada majboot hai.`],
  code:{demo:false, src:`// HTML:
// <ul id="list">
//   <li class="card" id="a">Alpha <button class="del">X</button></li>
//   <li class="card" id="b">Beta  <button class="del">X</button></li>
//   <li class="card" id="c">Gamma <button class="del">X</button></li>
// </ul>

const b = document.getElementById("b");
const list = b.parentElement;                          // <ul id="list">

console.log(list.children.length);                     // 3 (sirf elements)
console.log(list.firstElementChild.id);                // "a"
console.log(list.lastElementChild.id);                 // "c"
console.log(b.previousElementSibling.id);              // "a"
console.log(b.nextElementSibling.id);                  // "c"
console.log(b.nextElementSibling.nextElementSibling);  // null (c ke baad kuch nahi)

// button se uske card tak -> closest
const btn = b.querySelector(".del");
const card = btn.closest(".card");
console.log(card === b);                               // true
console.log(btn.closest("#nahi-hai"));                 // null

console.log(b.matches(".card"));                       // true
console.log(list.contains(btn));                       // true

// khud ke alawa sab siblings
const others = Array.from(list.children).filter((x) => x !== b);
console.log(others.map((x) => x.id));                  // ["a", "c"]`, note:`Button se [[closest(".card")]] — HTML ke andar ka dhaancha badle tab bhi sahi card milta hai.`},
  mistakes:[
    `Lambi chain likhna: [[btn.parentElement.parentElement.parentElement]]. HTML me ek wrapper [[<div>]] aaya aur chain **chup-chaap galat element** par pahunch gayi. Seedha [[btn.closest(".card")]] likho.`,
    `[[firstChild]] / [[nextSibling]] / [[childNodes]] se tag ki ummeed rakhna. Beech ki nayi line/space ke text nodes aate hain. Tags chahiye to hamesha [[firstElementChild]], [[nextElementSibling]], [[children]].`],
  quiz:[
    {q:`[[children]] aur [[childNodes]] me kya farak hai?`, a:`[[children]] sirf **element** bachche deta hai. [[childNodes]] me **text aur comment nodes bhi** hote hain (jaise tags ke beech ki nayi line).`},
    {q:`[[closest()]] kya karta hai aur [[parentElement]] se kaise alag hai?`, a:`[[closest(sel)]] **khud se shuru karke upar chadhte hue** pehla selector-match element deta hai (kitna bhi upar). [[parentElement]] sirf **seedha ek level upar** wala parent deta hai.`}],
  recap:`parentElement upar, children / firstElementChild / lastElementChild neeche, nextElementSibling / previousElementSibling bagal me. closest(selector) khud se upar chadhkar match deta hai. matches() aur contains() sawaal poochhte hain. "...Element..." wale versions use karo, text nodes se bachne ke liye.`,
  can:[`Kisi bhi element se uske parent, bachche aur bhai-behen tak pahunch sakte ho`, `[[closest]] se button/link se uske card ya row tak sahi tareeke se pahunch sakte ho`, `Text-node wali galti pehchan kar [[...Element...]] wale properties chun sakte ho`] },

{ i:3, slug:'creating-elements', icon:'cube', title:'Creating — createElement, createDocumentFragment, cloneNode(deep)',
  hook:`Tumne kabhi **mitti ke diye ya ganesh ji ki murti ka saancha (mould)** dekha hai? Pehle kaarigar **saanche me mitti bharta hai**, aur ek nayi murti bahar aati hai. Abhi wo murti **dukaan ke shelf par nahi** hai — sirf kaarigar ke haath me hai. Jab tak shelf par na rakho, customer ko dikhegi nahi. DOM me elements banana bhi aisa hi hai: [[document.createElement("li")]] ek **naya, khaali** [[<li>]] banata hai jo abhi **page par nahi hai**. Use bharo (text, class), aur jab taiyar ho, tab page me **rakho** (agla topic). Aur agar 100 murtiyan ek saath banani ho to **ek tokri (DocumentFragment)** me rakh kar ek hi baar shelf par le jaana samajhdari hai. Saanche se hi ek jaisi nakal banane ka kaam **cloneNode** karta hai.`,
  points:[
    `**[[document.createElement("tag")]]:** naya element banata hai (jaise [[div]], [[li]], [[button]]). Ye abhi **sirf memory me** hai, page par nahi. Uske [[textContent]], [[className]], [[classList]], [[setAttribute]], [[addEventListener]] — sab pehle se lagaa sakte ho. Tag ka naam chhote ya bade akshar me do, HTML ke liye farak nahi padta.`,
    `**Text banana:** zyadatar kaam [[el.textContent = "..."]] se ho jata hai. Alag se text node chahiye ho to [[document.createTextNode("Hello")]]. Aur [[el.append("text", otherEl)]] me seedha **string** bhi de sakte ho — wo apne aap text node ban jata hai (aur **safe** rehta hai, HTML ki tarah parse nahi hota).`,
    `**Banate waqt bharne ke tareeke:** (1) ek-ek property: [[li.textContent = "Dudh"]]; [[li.className = "item"]]; (2) ek saath bahut saari: [[Object.assign(li, { textContent: "Dudh", className: "item", title: "Roz ka" })]]; (3) [[setAttribute]] jahan property nahi hoti ([[li.setAttribute("data-id", "7")]]). Ek chhota **helper function** ([[el("li", { class: "item" }, "Dudh")]]) likh lo to code bahut saaf ho jata hai.`,
    `**SVG elements alag se:** SVG ka apna namespace hota hai, isliye [[document.createElement("circle")]] kaam **nahi** karta. Use [[document.createElementNS("http://www.w3.org/2000/svg", "circle")]] se banao. (Shuru me kam zaroorat padegi, par pata hona chahiye.)`,
    `**[[document.createDocumentFragment()]] — tokri:** ek **halka, bina-tag ka kachcha dabba** jisme tum kai elements ek saath jod sakte ho. Phir **ek hi baar** [[parent.append(fragment)]] karte ho. Fragment page me **kuch dikhata nahi**; insert hote hi uske bachche asli jagah chale jate hain aur **fragment khali** ho jata hai. Fayda: ek saath bahut saare nayi cheezein jodte waqt DOM ko baar-baar chhedna nahi padta (kam reflow). Modern browsers kaafi kuch khud smartly sambhalte hain, par 100+ items ke liye ye tareeka saaf aur surakshit hai.`,
    `**[[el.cloneNode(false)]] — sirf upar ka dabba:** wahi tag + uske **attributes**, par **bachche aur text nahi**. **[[el.cloneNode(true)]] (deep)** — pura **sab bachchon ke saath** nakal. Ye bar-bar dohraye jaane wale card/row ka "saancha" banane ke liye kaam ka hai.`,
    `**Clone ke 3 jaal (traps):** (1) **id bhi copy** hoti hai — page par ek jaisi **duplicate id** ban jati hai, to clone ki [[id]] badlo ya hata do. (2) [[addEventListener]] se lage **listeners copy nahi** hote (par HTML ke [[onclick="..."]] attribute copy ho jate hain). (3) Input me user ne **jo likha hai** wo (current value) kuch cases me copy nahi hota — sirf attribute wali default value hoti hai.`,
    `**[[<template>]] tag (saanche ka sahi tareeka):** HTML me [[<template id="card-tpl">...</template>]] likho — uska andar ka hissa **page par dikhta nahi** aur chalta nahi. JS me [[tpl.content.cloneNode(true)]] se uski nakal lo, bharo aur jodo. Repeating UI (cards, rows) ke liye ye string jodne se **zyada saaf aur surakshit** hai.`,
    `**Kab kaun sa:** 1-2 element → [[createElement]]. Bahut saare ek saath → loop me banao + [[DocumentFragment]] (ya ek baar [[append(...list)]]). Ek jaisa structure baar-baar → [[<template>]] + [[cloneNode(true)]]. **Bana lena kafi nahi — insert karna na bhoolo:** jab tak page me nahi jodte, screen par kuch nahi dikhta.`],
  code:{demo:false, src:`const list = document.querySelector("#shopping");   // <ul id="shopping"></ul>

// 1) ek element banao, bharo
const li = document.createElement("li");
li.textContent = "Dudh";
li.className = "item";
li.setAttribute("data-id", "1");
console.log(li.isConnected);                // false  (abhi page par nahi hai)
list.append(li);
console.log(li.isConnected);                // true

// 2) bahut saare -> tokri (fragment) me banao, ek baar me jodo
const names = ["Chawal", "Daal", "Namak", "Chai"];
const frag = document.createDocumentFragment();
names.forEach((n, idx) => {
  const item = document.createElement("li");
  item.textContent = n;
  item.dataset.id = String(idx + 2);
  frag.append(item);
});
list.append(frag);                           // ek hi baar DOM me
console.log(frag.childNodes.length);         // 0  (fragment khali ho gaya)
console.log(list.children.length);           // 5

// 3) clone: shallow vs deep
const card = document.createElement("div");
card.innerHTML = "<h3>Card</h3><p>Text</p>";
console.log(card.cloneNode(false).children.length);   // 0  (sirf div)
console.log(card.cloneNode(true).children.length);    // 2  (h3 + p bhi)`, note:`Bana hua element tab tak **page par nahi dikhta** jab tak [[append]] se jod na do. [[isConnected]] se check kar sakte ho.`},
  mistakes:[
    `Element bana kar insert karna **bhool jana** ([[createElement]] ke baad [[append]] nahi) aur sochna "screen par kyun nahi aaya?". Bana hua element sirf memory me hai — jab tak page ke kisi parent me nahi jodoge, kuch dikhega nahi.`,
    `[[cloneNode(true)]] karke clone ko page me jodna aur **duplicate [[id]]** ya "listener kaam nahi kar raha" ki shikayat karna. Clone ki id badlo (ya id ki jagah class lo), aur listeners clone par **dobara lagao** (ya parent par event delegation karo).`],
  quiz:[
    {q:`[[createElement]] se bana element screen par kyun nahi dikhta?`, a:`Wo sirf **memory me** hai. Page ke kisi parent me ([[append]], [[prepend]], [[before]]...) jodna zaroori hai tab hi dikhta hai.`},
    {q:`[[cloneNode(true)]] aur [[cloneNode(false)]] me kya farak hai? Clone me listeners aate hain?`, a:`**true (deep)** bachchon ke saath poori nakal deta hai; **false** sirf upar ka tag + attributes. [[addEventListener]] wale **listeners copy nahi** hote, aur [[id]] copy ho jati hai (duplicate se savdhan).`}],
  recap:`createElement naya (page par na dikhne wala) element banata hai; textContent/className/setAttribute se bharo, phir page me jodo. Bahut saare ek saath: DocumentFragment (ya ek baar append). cloneNode(true) sab bachchon ke saath nakal — par id copy hoti hai, listeners nahi. Repeating UI ke liye template tag.`,
  can:[`Naye elements banakar, bharakar page me jod sakte ho`, `Fragment se kai elements ek saath efficiently jod sakte ho`, `cloneNode (shallow/deep) aur uske jaal (duplicate id, listeners) samjha sakte ho`] },

{ i:4, slug:'inserting-elements', icon:'package', title:'Inserting — append, prepend, insertBefore, after, before, insertAdjacentHTML',
  hook:`Maan lo tumhari **railway train** me kai dabbe lage hain aur ek **naya dabba** jodna hai. Tum bol sakte ho: "**sabse peeche** jod do" (append), "**sabse aage engine ke baad** jod do" (prepend), "**is dabbe ke theek pehle**" (before), "**is dabbe ke theek baad**" (after). Ye saari jagahein alag-alag methods se milti hain. Ek aur baat: **ek dabba ek hi jagah ho sakta hai** — agar tum wahi dabba kisi aur jagah jodne ko kahoge to wo **purani jagah se hat kar** nayi jagah chala jayega (copy nahi, **move**). Is topic me ek-ek method ka kaam, aur **insertAdjacentHTML** ka chhota-par-bahut-kaam ka tareeka seekhte hain.`,
  points:[
    `**[[parent.append(...)]] — andar, sabse aakhir me:** ek ya **kai** elements/strings ek saath le sakta hai: [[ul.append(li1, li2, "text")]]. Strings **text** ban jati hain (HTML ki tarah parse **nahi** hoti — safe). Kuch lautata nahi ([[undefined]]). Aaj ka sabse zyada use hone wala method.`,
    `**[[parent.prepend(...)]] — andar, sabse pehle:** [[append]] jaisa hi, bas **shuruat me** jodta hai. Jaise list me sabse upar naya notice lagana.`,
    `**[[el.before(...)]] aur [[el.after(...)]] — bagal me (siblings):** [[el.before(x)]] [[el]] ke **theek pehle**, [[el.after(x)]] [[el]] ke **theek baad** [[x]] ko **same parent me** rakhta hai. Ye [[el]] ke **andar** nahi, **bahar** bagal me jodte hain. (Agar [[el]] ka koi parent hi nahi hai to kuch nahi hota.)`,
    `**Purane tareeke (pata hone chahiye, purane code me milenge):** [[parent.appendChild(node)]] — sirf **ek node**, string nahi; ye jodi hui node **lautata** hai. [[parent.insertBefore(newNode, referenceNode)]] — [[referenceNode]] se pehle jodta hai; [[referenceNode]] **[[null]]** ho to end me jodta hai. Naye code me [[append]] / [[prepend]] / [[before]] / [[after]] saaf hain.`,
    `**[[el.insertAdjacentHTML(position, htmlString)]]:** HTML ke string ko **parse karke** ek **khaas jagah** par jodta hai, aur **baaki elements ko chhedta nahi**. 4 jagahein: [[beforebegin]] (element ke bahar, pehle), [[afterbegin]] (element ke andar, sabse pehle), [[beforeend]] (element ke andar, sabse aakhir me), [[afterend]] (element ke bahar, baad me). Yaad rakhne ki trick: tag ko [[<p> ... </p>]] socho — [[beforebegin]] [[<p>]] se pehle, [[afterbegin]] [[<p>]] ke baad, [[beforeend]] [[</p>]] se pehle, [[afterend]] [[</p>]] ke baad.`,
    `**Iske do bhai:** [[insertAdjacentElement(position, element)]] (element jodta hai, [[element]] lautata hai) aur [[insertAdjacentText(position, text)]] (text jodta hai, safe). Ye bhi wahi 4 positions leti hain.`,
    `**[[insertAdjacentHTML]] vs [[innerHTML +=]]:** [[list.innerHTML += "<li>x</li>"]] puri list ko **dobara string banakar parse** karta hai — purane elements **naye ban jate hain**, unke listeners aur state (jaise input me likha text) **kho jate hain**, aur sust bhi hai. [[list.insertAdjacentHTML("beforeend", "<li>x</li>")]] sirf naya hissa jodta hai. Isiliye tracker me likha hai ki ye zyada tez hai.`,
    `**Security ki baat:** [[insertAdjacentHTML]] (aur [[innerHTML]]) string ko **HTML ki tarah chalate** hain. Agar string me user ka likha kuch bhi ho ([[<img src=x onerror=...>]]), to **XSS** hota hai. User ka data ho to [[append]] / [[insertAdjacentText]] / [[textContent]] use karo, ya HTML ko pehle escape/sanitize karo (aage ke topic me).`,
    `**Move, copy nahi:** jo node page me pehle se hai use [[append]] karoge to wo **purani jagah se nikal kar nayi jagah** jaata hai. Sirf nakal chahiye to [[cloneNode(true)]] karke jodo. Isi se **reorder** hota hai: [[list.append(list.firstElementChild)]] pehle item ko aakhir me bhej deta hai. Aur [[replaceChildren(...)]] se andar ka sab hata kar naye bhar sakte ho (agla topic).`],
  code:{demo:false, src:`// HTML:
// <ul id="train">
//   <li id="b">Dabba B</li>
// </ul>

const train = document.getElementById("train");
const b = document.getElementById("b");

function dabba(name) {
  const li = document.createElement("li");
  li.textContent = name;
  return li;
}

train.append(dabba("Dabba D"), dabba("Dabba E"));  // aakhir me (kai ek saath)
train.prepend(dabba("Engine"));                     // sabse pehle
b.before(dabba("Dabba A"));                         // B se theek pehle
b.after(dabba("Dabba C"));                          // B ke theek baad

console.log(Array.from(train.children).map((x) => x.textContent));
// ["Engine", "Dabba A", "Dabba B", "Dabba C", "Dabba D", "Dabba E"]

// HTML string ko ek khaas jagah par jodna (baaki kuch nahi chhedta)
train.insertAdjacentHTML("beforeend", "<li><strong>Guard</strong></li>");

// move: wahi element dobara jodo -> purani jagah se hat kar naye jagah aata hai
train.append(train.firstElementChild);              // "Engine" ab aakhir me
console.log(train.firstElementChild.textContent);   // "Dabba A"`, note:`[[append]] / [[prepend]] **andar**, [[before]] / [[after]] **bagal me**. Pehle se page par maujood element ko jodoge to wo **move** hota hai.`},
  mistakes:[
    `[[append("<li>naya</li>")]] me HTML string dena aur ummeed karna ki tag ban jayega. [[append]] string ko **text** banata hai, screen par [[<li>naya</li>]] **likha hua** dikhega. HTML string ke liye [[insertAdjacentHTML]] chahiye, ya [[createElement]] se banao.`,
    `Loop me [[list.innerHTML += "<li>..</li>"]] karna. Har baar poori list **dobara bani**, listeners/input ka text gayab, aur dheere bhi. [[insertAdjacentHTML("beforeend", ...)]] ya [[append]] (fragment ke saath) use karo.`],
  quiz:[
    {q:`[[append]] aur [[after]] me kya farak hai?`, a:`[[parent.append(x)]] [[x]] ko parent ke **andar, sabse aakhir me** jodta hai. [[el.after(x)]] [[x]] ko [[el]] ke **bahar, theek baad (sibling ki tarah)** jodta hai.`},
    {q:`[[insertAdjacentHTML]] ki 4 positions kaun si hain, aur [[innerHTML +=]] se ye behtar kyun?`, a:`[[beforebegin]], [[afterbegin]], [[beforeend]], [[afterend]]. [[innerHTML +=]] poori list dobara banata hai (listeners/state jaate hain, sust); [[insertAdjacentHTML]] sirf naya hissa jodta hai.`}],
  recap:`append (andar-end), prepend (andar-start), before / after (bagal me). Purane: appendChild, insertBefore. insertAdjacentHTML 4 positions par string jodta hai bina baaki chhede (par user-data par XSS). Maujooda node jodo to wo move hota hai.`,
  can:[`Sahi jagah par naya element jod sakte ho: andar-pehle, andar-aakhir, bagal-pehle, bagal-baad`, `[[insertAdjacentHTML]] ki 4 positions bata sakte ho aur [[innerHTML +=]] ki kamiyan samjha sakte ho`, `XSS ke khatre ko pehchan kar user-data ke liye safe tareeka chun sakte ho`] },
];

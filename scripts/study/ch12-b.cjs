// Stage 1.4 · Chapter c1-4-1 (DOM Manipulation) · topics 5-9
module.exports = [
{ i:5, slug:'removing-replacing', icon:'ban', title:'Removing — el.remove(), replaceWith()',
  hook:`Ghar me **purani almari** ho jo ab kaam ki nahi. Do tareeke hain: ya to **seedha uthao aur bahar fenk do** (remove), ya **uski jagah nayi almari rakh do** (replace). Purane zamaane me ye kaam aise hota tha: "pehle ghar ke **malik (parent)** ko bulao, phir malik se kaho ki is almari ko hata de" — yaani [[parent.removeChild(child)]]. Aaj ka browser sidha bolne deta hai: "**almari, tum khud hat jao**" — [[el.remove()]]. Ye chhota sa topic hai, par isme kuch jaal hain: hata hua element **kahan jata hai**, **memory me kya hota hai**, aur loop me hatate waqt **kaun si galti** hoti hai.`,
  points:[
    `**[[el.remove()]] — khud ko hata do:** element ko uske parent se nikal deta hai. Parent pata hona zaroori nahi. Kuch lautata nahi. Agar element pehle se page par nahi hai to bhi **error nahi** aata (kuch nahi hota). Aaj ka standard tareeka.`,
    `**Purana tareeka:** [[parent.removeChild(child)]] — **parent chahiye** aur child sach me us parent ka bachcha hona chahiye warna error. Ye hata hua node **lautata** hai. Naye code me [[remove()]] sasta aur saaf hai ([[el.parentElement.removeChild(el)]] likhne ki zaroorat nahi). Par purane code me ye bahut milega.`,
    `**[[el.replaceWith(...nodes)]] — meri jagah ye rakh do:** [[el]] ko hata kar uski **jagah** ek ya **kai** nodes/strings rakhta hai. Strings text ban jati hain. Purana tareeka: [[parent.replaceChild(newNode, oldNode)]] (dhyan do: **pehle naya, phir purana**, ulta samajh aa jata hai).`,
    `**Sab bachche ek saath hatana:** (1) **[[el.replaceChildren()]]** — bina argument ke sab bachche hata deta hai (modern, saaf). [[replaceChildren(a, b)]] hatake [[a]], [[b]] bhar bhi deta hai. (2) [[el.textContent = ""]] — bhi sab hata deta hai. (3) [[el.innerHTML = ""]] — chalta hai par string parse ka kharch aur galti ki jagah. Khali karne ke liye (1) ya (2) behtar.`,
    `**Hata hua element mar nahi jata:** [[remove()]] ke baad element **memory me jinda** rehta hai agar tumne usse kisi variable me pakad rakha hai. Tum use **dobara kahin bhi jod sakte ho** ([[otherParent.append(el)]]). Jab kisi ko reference nahi bachta tab browser ka **garbage collector** use hata deta hai. **Memory leak ka kaaran:** hata hua element kisi bade array/object/closure me **pakda reh gaya** — to wo kabhi saaf nahi hota.`,
    `**Listeners ka kya?** Element hatne par uske listeners tab tak jinda rehte hain jab tak element jinda hai (kisi variable me pakda ho). Agar sach me khatam karna hai to **sab reference chhodo** (variable ko [[null]] karo ya array se nikalo). **Document ya window par** lage listeners element hatne se **nahi hatte** — unhe khud [[removeEventListener]] karna padta hai (ya AbortController se).`,
    `**Loop me hatane ka jaal:** [[getElementsByClassName]] ya [[children]] ki **live** list par [[for]] chalake hatoge to list har baar chhoti hogi aur **ek chhod kar ek** elements chhoot jayenge. Safe tareeka: [[querySelectorAll(...).forEach((el) => el.remove())]] (static), ya [[Array.from(list).forEach(...)]], ya sab ko hatane ke liye [[replaceChildren()]]. Ya [[while (parent.firstChild) parent.firstChild.remove()]].`,
    `**Click par apna card hatana (sabse aam kaam):** button ke [[click]] me [[btn.closest(".card").remove()]]. Yaad rakho **kaunsa element hatana hai** — button ko nahi, uske **card** ko. Agar hata hua element ke saath data bhi hatana hai (array/localStorage me), to **data bhi** update karo, warna DOM aur data alag ho jayenge.`,
    `**Kab hatao, kab chhupao:** agar baad me dobara dikhana hai to hatane ki jagah [[hidden]] attribute ya CSS class se **chhupao** (state aur listeners bache rehte hain). Pakka hatana ho tabhi [[remove()]]. Aur animation ke saath hatana ho to pehle class lagao ("fade-out"), [[transitionend]] ke baad [[remove()]]. Accessibility: hatane ke baad **focus kahan jayega** wo tay karo (keyboard user kho na jaye).`],
  code:{demo:false, src:`// HTML:
// <ul id="list">
//   <li class="row"><span>Alpha</span> <button class="del">hatao</button></li>
//   <li class="row"><span>Beta</span>  <button class="del">hatao</button></li>
//   <li class="row"><span>Gamma</span> <button class="del">hatao</button></li>
// </ul>

const list = document.getElementById("list");

// 1) ek element khud ko hataye
list.firstElementChild.remove();
console.log(list.children.length);                 // 2

// 2) replaceWith: jagah par naya rakho
const old = list.firstElementChild;                // Beta
const fresh = document.createElement("li");
fresh.textContent = "Beta (naya)";
old.replaceWith(fresh);
console.log(list.firstElementChild.textContent);   // "Beta (naya)"
console.log(old.isConnected);                      // false (hat gaya, par variable me jinda hai)

// 3) hata hua element wapas jod sakte ho
list.append(old);                                  // purana Beta aakhir me aa gaya

// 4) delete button: card ko hatao (button ko nahi)
list.addEventListener("click", (e) => {
  const btn = e.target.closest(".del");
  if (btn) btn.closest(".row").remove();
});

// 5) sab bachche ek saath
list.replaceChildren();                            // list ab khali
console.log(list.children.length);                 // 0`, note:`Hatne ke baad bhi [[old]] variable me element **jinda** hai — dobara jod sakte ho. [[isConnected]] se pata chalta hai ki wo page par hai ya nahi.`},
  mistakes:[
    `Live list par loop chalake elements hatana: [[for (let i = 0; i < cards.length; i++) cards[i].remove()]] (jahan [[cards = getElementsByClassName(...)]]). Har hatne par list chhoti hoti hai, to **aadhe hi hat-te hain**. [[querySelectorAll]] ya [[Array.from]] se static copy lo, ya [[replaceChildren()]] use karo.`,
    `Delete button par [[this.remove()]] / [[e.target.remove()]] karna aur sochna ki card hat gaya. Is se **sirf button** hat-ta hai. Card hatana hai to [[btn.closest(".card").remove()]]. Aur DOM se hatane ke saath apne **data (array)** se bhi hatana na bhoolo.`],
  quiz:[
    {q:`[[el.remove()]] aur [[parent.removeChild(el)]] me kya farak hai?`, a:`Dono hatate hain. [[el.remove()]] me **parent ki zaroorat nahi** (naya, saaf). [[removeChild]] me parent chahiye aur wo hata hua node lautata hai (purana tareeka). Naye code me [[remove()]] use karo.`},
    {q:`List ke sab bachche ek saath kaise hataoge?`, a:`[[parent.replaceChildren()]] (modern) ya [[parent.textContent = ""]]. [[innerHTML = ""]] bhi chalta hai par behtar nahi.`}],
  recap:`remove() khud ko hata deta hai; replaceWith() apni jagah naya rakhta hai; replaceChildren() sab bachche hata deta hai. Hata hua element jab tak variable me hai, jinda hai (dobara jod sakte ho; leak ka kaaran bhi). Loop me live list par hatana galat — static copy lo. Card hatao, button nahi.`,
  can:[`[[remove()]], [[replaceWith()]], [[replaceChildren()]] sahi jagah laga sakte ho`, `Loop me hatane ki galti aur memory leak ka kaaran samjha sakte ho`, `Delete button se uska poora card (aur data) hata sakte ho`] },

{ i:6, slug:'content-textcontent-innerhtml-innertext', icon:'type', title:'Content — textContent (safe), innerHTML (XSS risk!), innerText (layout-aware)',
  hook:`Tum kisi ko **chitthi** likh rahe ho. Ek tareeka: tum **sirf shabd** likhte ho — jo likha wahi padha jayega. Dusra tareeka: tum chitthi me ek **jaadui parchi** daal dete ho, jise padhte hi kuch kaam chal padta hai. Agar chitthi tum khud likh rahe ho to koi dikkat nahi. Par maan lo chitthi ke andar ka **text koi anjaan insaan likh kar de gaya**, aur tumne use bina dekhe jaadui parchi ki tarah chalne diya — **tab wo kuch bhi bigaad sakta hai**. DOM me yehi kahani teen properties ki hai: [[textContent]] (sirf shabd, surakshit), [[innerHTML]] (parchi chalne wala, khatarnaak agar data anjaan ka ho) aur [[innerText]] (jo screen par **dikh raha hai** wahi).`,
  points:[
    `**[[el.textContent]] — sirf text, sabse surakshit:** **padhna:** element ke **andar ka saara text** (saare vanshajon ka) ek string me — chhupe hue elements ([[display:none]]) ka bhi, aur [[<script>]]/[[<style>]] ke andar ka bhi. **Likhna:** [[el.textContent = "x"]] element ke saare bachche hatakar **ek text node** rakh deta hai, aur [[<]] [[>]] jaisi cheezein **text hi rehti hain**, tag nahi banti. Isliye user ka diya data dikhane ke liye **pehli pasand**. Ye tez bhi hai (layout nahi chhedta).`,
    `**[[el.innerHTML]] — HTML string:** **padhna:** element ke andar ka **HTML markup** string me. **Likhna:** string ko **HTML ki tarah parse** karke naye elements bana deta hai (purane bachche hat jate hain). Isse tag ban jate hain: [[el.innerHTML = "<b>Namaste</b>"]]. Static, apna likha HTML jaldi banane ke liye kaam ka — par **user ke data ke saath khatarnaak** (neeche).`,
    `**[[el.innerText]] — jo screen par dikh raha hai:** (layout-aware) **padhna:** sirf wahi text jo **abhi dikhta hai** — [[display:none]] wale elements ka text **nahi** aata, [[<br>]] aur block elements ki jagah **nayi line** ([[\\n]]) aati hai, aur CSS ka [[text-transform]] bhi lagta hai. Isliye ye **dheere** hai (browser ko layout nikalna padta hai). **Likhna:** nayi line ([[\\n]]) ko [[<br>]] banata hai.`,
    `**XSS kya hai (aasaan bhasha me):** **X**SS = Cross-Site Scripting. Koi hacker apne **likhe hue code** ko tumhari site ke page me chalwa deta hai. Maan lo comment box me kisi ne likha [[<img src=x onerror="alert(1)">]] aur tumne [[box.innerHTML = comment]] kar diya — to wo **code chal jayega** (asli hamle me cookies/login chura sakta hai). [[textContent = comment]] karte to wo sirf **text ki tarah dikhta**, kuch nahi chalta.`,
    `**Ek galat fehmi:** "[[innerHTML]] me [[<script>]] likhne par wo chalta nahi, to safe hai." **Galat.** [[<script>]] to nahi chalta, par [[<img onerror=...>]], [[<svg onload=...>]], [[<a href="javascript:...">]] jaise **dusre raaste** chalte hain. Isliye niyam: **anjaan (user/URL/API) ka data kabhi seedha [[innerHTML]] me nahi.**`,
    `**Safe niyam (yaad rakhne layak):** (1) User/bahar ka data → **[[textContent]]** (ya [[createElement]] + [[append]]). (2) Apna likha, **bharose ka, tay string** → [[innerHTML]] chalega. (3) User ka HTML dikhana **hi** hai (jaise rich-text) → pehle **sanitize** (DOMPurify jaisi library, ya browser ki naya **Sanitizer / [[setHTML]]** API jo sab browsers me abhi nahi hai — **verify karo**), aur saath me **CSP** lagao.`,
    `**[[innerHTML +=]] ki do kamiyan:** poora purana HTML dobara parse hota hai (**sust**), aur purane elements **naye ban jate hain** — unke event listeners, input me likha text, focus sab **kho jate hain**. Sirf ek hissa jodna ho to [[insertAdjacentHTML]] ya [[append]]. ([[innerHTML = ""]] khali karne ke liye chalta hai par [[replaceChildren()]] saaf hai.)`,
    `**[[el.outerHTML]] aur form ki value:** [[outerHTML]] **khud element samet** poora HTML deta hai ([[innerHTML]] sirf andar ka). Aur input/textarea ka text [[textContent]] se nahi, **[[.value]]** se milta hai — [[<input>]] me bachche hi nahi hote. [[textarea]] me [[.value]] hi use karo.`,
    `**Kab kaun sa:** text dikhana/badalna → [[textContent]]. Screen par jo dikhta hai wahi chahiye (jaise copy karna) → [[innerText]] (kam use). Tay HTML ka tukda → [[innerHTML]] ya [[template]]. **Aadat banao:** pehle [[textContent]] socho; [[innerHTML]] tabhi jab sach me HTML tag chahiye aur data tumhara apna hai.`],
  code:{demo:false, src:`// HTML:
// <div id="box">Namaste <b>duniya</b><span style="display:none"> chhupa</span></div>

const box = document.getElementById("box");

console.log(box.textContent); // "Namaste duniya chhupa"   (chhupa text bhi aata hai)
console.log(box.innerText);   // "Namaste duniya"           (jo dikhta hai wahi)
console.log(box.innerHTML);   // 'Namaste <b>duniya</b><span style="display:none"> chhupa</span>'

// textContent likhna = surakshit
const userInput = '<img src=x onerror="alert(1)">';
box.textContent = userInput;
console.log(box.children.length);   // 0   (tag nahi bana, sirf text dikha)

// innerHTML likhna = khatarnaak (agar data anjaan ka hai)
// box.innerHTML = userInput;       // <img> ban jayega aur onerror chal jayega!

// tay HTML ke liye theek hai
box.innerHTML = "<b>Naya</b> content";
console.log(box.children.length);   // 1   (<b> ban gaya)

// safe tareeka user data ko HTML ke saath milane ka
const li = document.createElement("li");
const name = document.createElement("strong");
name.textContent = userInput;       // safe
li.append("Naam: ", name);          // HTML tay, data sirf text`, note:`Anjaan ka data hamesha **text ki tarah** daalo — [[textContent]] ya [[createElement]] + [[append]].`},
  mistakes:[
    `Comment, naam, search box ya URL ke data ko seedha [[el.innerHTML = data]] me daalna. Ye **XSS** ka sabse aam raasta hai. User/API ka data [[textContent]] se dikhao.`,
    `Hamesha [[innerHTML +=]] se list banate jana. Har baar poori list dobara bani: listeners gaye, input ka text gaya, dheere hue. Sirf naya hissa jodne ke liye [[insertAdjacentHTML]] ya [[append]].`],
  quiz:[
    {q:`[[textContent]], [[innerText]] aur [[innerHTML]] me teen-teen line me farak batao.`, a:`**textContent:** saara text (chhupa bhi), sabse tez aur safe. **innerText:** sirf dikhne wala text, CSS/layout ka dhyan rakhta hai, dheere. **innerHTML:** HTML markup padhta/likhta hai, tag banata hai — anjaan data ke saath **XSS khatra**.`},
    {q:`[[innerHTML = "<script>alert(1)</script>"]] nahi chalta, to kya [[innerHTML]] safe hai?`, a:`**Nahi.** [[<script>]] nahi chalta par [[<img onerror=...>]], [[<svg onload=...>]] jaise tareeke chal jate hain. Anjaan data [[textContent]] se dikhao; HTML dikhana hi ho to sanitize karo.`}],
  recap:`textContent = sirf text, tez, surakshit (user data ke liye). innerText = jo dikhta hai, layout-aware, dheere. innerHTML = HTML parse karta hai, tay string ke liye; anjaan data ke saath XSS. innerHTML += listeners/state tod deta hai. Value ke liye .value.`,
  can:[`Teen properties ka farak aur kab kaunsi, bata sakte ho`, `XSS kaise hota hai samjha sakte ho aur user data ko safe tareeke se dikha sakte ho`, `[[innerHTML +=]] ki jagah behtar tareeka chun sakte ho`] },

{ i:7, slug:'attributes-dataset', icon:'tag', title:'Attributes — getAttribute, setAttribute, removeAttribute, toggleAttribute, hasAttribute, dataset',
  hook:`Kisi **train ke ticket** par naam ke alawa chhoti-chhoti jaankari likhi hoti hai: PNR, seat number, coach, date. Ye sab ticket ke **"attributes"** hain — **tag ke saath chipke hue extra detail**. HTML me bhi aisa hi hai: [[<a href="/home" target="_blank">]] me [[href]] aur [[target]] attributes hain. JS se tum in attributes ko **padh sakte ho, badal sakte ho, hata sakte ho**. Aur ek khaas pocket hai **[[data-*]]**, jisme tum **apna khud ka data** ticket par chipka sakte ho (jaise [[data-user-id="42"]]) — use JS me **[[dataset]]** se aaram se padhte ho. Ek aur baat jo bahut logon ko ulajhati hai: **attribute aur property ek jaisi dikhti hain par alag hoti hain**.`,
  points:[
    `**[[el.getAttribute("name")]]:** attribute ki value **string** me deta hai; attribute na ho to **[[null]]**. HTML me jo likha tha wahi deta hai (jaise [[href="/home"]] ya [[href="#"]] — resolve hua poora URL nahi). Aur boolean attribute ([[disabled]]) ho to khali string [[""]] milta hai.`,
    `**[[el.setAttribute("name", value)]]:** attribute lagata hai ya badalta hai. Value hamesha **string ban jati hai** ([[setAttribute("data-n", 5)]] → [[ "5" ]]). Jaise [[img.setAttribute("alt", "Taj Mahal")]]. Aria attributes bhi aise lagte hain: [[btn.setAttribute("aria-expanded", "true")]].`,
    `**[[el.removeAttribute("name")]], [[el.hasAttribute("name")]]:** pehla attribute **hata deta hai**, doosra [[true/false]] batata hai ki attribute **hai ya nahi** (value kuch bhi ho). [[el.attributes]] me saare attributes ki list milti hai (kam kaam aati hai).`,
    `**[[el.toggleAttribute("name", force?)]]:** **boolean attributes** ([[disabled]], [[hidden]], [[required]], [[readonly]], [[open]]) ko chalu/band karta hai. Hai to hata deta hai, nahi hai to laga deta hai, aur **ab hai ya nahi** wo [[true/false]] lautata hai. [[force]] [[true]] → hamesha lagao; [[false]] → hamesha hatao. Dhyan: boolean attribute ka matlab uski **maujoodgi** hai, value nahi.`,
    `**Boolean attribute ka sabse bada jaal:** [[btn.setAttribute("disabled", "false")]] button ko **band hi rakhta hai**, kyunki [[disabled]] attribute **mojood** hai (value "false" koi matter nahi karti). Chalu karna ho to [[removeAttribute("disabled")]] ya property: [[btn.disabled = false]] ya [[toggleAttribute("disabled", false)]].`,
    `**Attribute vs Property (zaroori):** **Attribute** wo hai jo HTML me **likha hai** (shuruaati value). **Property** wo hai jo DOM object ki **abhi ki halat** hai. Input ka [[value]] attribute shuruaati text hai; user type karta hai to **property** [[input.value]] badalti hai, attribute wahi rehta hai. Isliye [[input.value]] (property) se **abhi ka** text milta hai, [[getAttribute("value")]] se **shuru ka**. Kai attributes ke naam bhi alag hain: [[class]] → [[className]], [[for]] → [[htmlFor]]. [[checked]], [[disabled]], [[value]], [[href]] ke liye aam taur par **property** hi use karo ([[a.href]] poora resolve kiya URL deta hai).`,
    `**[[el.dataset]] — apna khud ka data:** HTML me [[data-]] se shuru hone wale attributes ka **seedha raasta**. [[<li data-user-id="42" data-role="admin">]] → JS me [[li.dataset.userId]] ([[ "42" ]]) aur [[li.dataset.role]]. **Naam ka niyam:** [[data-user-id]] (kebab-case, chhote akshar) ↔ [[dataset.userId]] (camelCase). Likhna: [[li.dataset.userId = "7"]] — HTML me [[data-user-id="7"]] ban jata hai. Hatana: [[delete li.dataset.userId]]. Padhna: [[li.dataset.userId ?? "nahi hai"]].`,
    `**dataset ki khaas baatein:** (1) value hamesha **string** hoti hai — number chahiye to [[Number(el.dataset.price)]]; boolean ke liye [[el.dataset.open === "true"]]. (2) CSS me bhi kaam aata hai: @@li[data-role="admin"] { ... }@@ aur @@content: attr(data-role)@@. (3) Event delegation me action tay karne ke liye: [[<button data-action="delete" data-id="3">]]. (4) **Secret/sensitive data mat rakho** — page ka HTML har koi dekh sakta hai.`,
    `**Kab kaun sa:** state ko CSS se dikhana → **class** ([[classList]]). Element ke saath **data jodna** → **[[dataset]]**. Accessibility state → **aria-* [[setAttribute]]**. Boolean cheezein → **property** ([[el.disabled]], [[el.hidden]]) ya [[toggleAttribute]]. Bahut zyada data (objects/arrays) → JS ke **variable/array** me rakho, [[dataset]] me nahi.`],
  code:{demo:false, src:`// HTML:
// <a id="lnk" href="/home" target="_blank" data-user-id="42" data-role="admin">Home</a>
// <button id="go" disabled>Ja</button>

const a = document.getElementById("lnk");

console.log(a.getAttribute("href"));      // "/home"  (jo HTML me likha)
console.log(a.href);                      // "https://coodley.in/home" (property: poora URL)
console.log(a.getAttribute("nahi-hai"));  // null
console.log(a.hasAttribute("target"));    // true

a.setAttribute("rel", "noopener");        // lagaya
a.removeAttribute("target");              // hataya
console.log(a.hasAttribute("target"));    // false

// dataset: data-user-id  <->  dataset.userId
console.log(a.dataset.userId);            // "42"   (string!)
console.log(Number(a.dataset.userId) + 1);// 43
a.dataset.role = "student";               // data-role="student"
a.dataset.visits = "1";                   // naya data-visits="1"
delete a.dataset.userId;                  // data-user-id hat gaya

// boolean attribute ka jaal
const go = document.getElementById("go");
go.setAttribute("disabled", "false");     // ab bhi band! (attribute mojood hai)
go.toggleAttribute("disabled", false);    // hata diya -> button chalu
console.log(go.disabled);                 // false`, note:`[[dataset.userId]] **string** deta hai. Aur [[disabled]] jaise boolean attributes me **maujoodgi** matter karti hai, value nahi.`},
  mistakes:[
    `Button ko chalu karne ke liye [[setAttribute("disabled", "false")]] likhna. Button **band hi rehta hai**. Sahi: [[btn.disabled = false]] ya [[btn.removeAttribute("disabled")]].`,
    `[[dataset]] se mili value ko number samajhna: [[el.dataset.price + 10]] → [[ "50" + 10 = "5010" ]] (string jodna). Pehle [[Number(...)]] karo. Aur [[data-user-id]] ko @@dataset["data-user-id"]@@ likhna — sahi [[dataset.userId]] hai.`],
  quiz:[
    {q:`Attribute aur property me kya farak hai? Ek udaharan do.`, a:`Attribute HTML me **likhi hui shuruaati** value hai; property DOM object ki **abhi ki** halat. Input me user type kare to [[input.value]] (property) badalti hai par [[getAttribute("value")]] shuru wali hi rehti hai.`},
    {q:`[[<div data-user-id="9">]] ki value JS me kaise paoge, aur uska type kya hoga?`, a:`[[div.dataset.userId]] — type hamesha **string** ([[ "9" ]]). Number chahiye to [[Number(div.dataset.userId)]].`}],
  recap:`getAttribute / setAttribute / removeAttribute / hasAttribute / toggleAttribute attributes sambhalte hain (values string, na ho to null). Boolean attribute me maujoodgi matter karti hai. Attribute = HTML ki shuruaati, property = abhi ki halat. dataset: data-user-id ↔ dataset.userId, value string.`,
  can:[`Attributes ko padh, badal, hata aur toggle kar sakte ho`, `[[dataset]] ke naam ke niyam aur string-wali baat samjha sakte ho`, `Attribute vs property ka farak aur [[disabled="false"]] wala jaal samjha sakte ho`] },

{ i:8, slug:'classlist', icon:'toggle', title:'classList — add, remove, toggle, contains, replace',
  hook:`School me **ID card par ek chhota stamp** laga hota hai: "Library member", "Sports team", "Monitor". Stamp lagana ya hatana aasaan hai, aur **stamp ke hisaab se** school tay karta hai ki tumhe kahan jaane dena hai. **CSS class bhi bilkul aisa stamp hai.** Tum JS se bas element par stamp lagate-hatate ho (jaise [[active]], [[open]], [[hidden]]), aur **dikhne ka kaam CSS karti hai**. Ye JS aur CSS ke beech ka sabse saaf rishta hai: **JS state badle, CSS styling kare.** [[classList]] us stamp ko lagane-hatane ka sabse aasaan tareeka hai, aur [[toggle]] to jaise ek **light ka switch** hai.`,
  points:[
    `**Pehle: class kyun badlein, style kyun nahi?** Jab tum JS se ek button ko "active" dikhana chahte ho, to [[btn.style.background = "..."]] sau jagah likhne ki jagah **CSS me ek class** banao ([[.active { ... }]]) aur JS me sirf **class laga do**. Fayda: styling ek jagah (CSS me), JS chhota, aur dark mode/responsive CSS apne aap sambhal leti hai.`,
    `**[[el.classList.add("a", "b")]]:** ek ya **kai** classes lagata hai. Agar class pehle se hai to **dobara nahi** lagti (duplicate nahi banta). Kuch lautata nahi. Argument me **space wali ek string nahi** dena ([[add("a b")]] error deta hai) — alag-alag do: [[add("a", "b")]]. Khali string [[""]] bhi error deta hai.`,
    `**[[el.classList.remove("a", "b")]]:** classes hatata hai. Class na ho to bhi **error nahi**. Sab ek saath hatani ho: [[el.className = ""]].`,
    `**[[el.classList.toggle("a")]]:** class **hai to hata deta hai, nahi hai to laga deta hai**, aur ab **hai ya nahi** wo [[true/false]] lautata hai. Tracker ki bhasha me sabse zyada use hone wala method — menu kholna-band karna, dark mode, accordion. **Doosra argument (force):** [[toggle("open", isOpen)]] — [[isOpen]] true to lagao, false to hatao (condition ke hisaab se seedha).`,
    `**[[el.classList.contains("a")]]:** [[true/false]] — kya ye class lagi hai? Condition me use: [[if (card.classList.contains("selected")) {...}]]. (Ye sirf **exact class naam** dekhta hai.)`,
    `**[[el.classList.replace("old", "new")]]:** [[old]] ko hata kar [[new]] lagata hai (**ek hi jagah par**, order bacha rehta hai). Agar [[old]] class thi hi nahi to **kuch nahi karta** aur [[false]] lautata hai (nayi nahi lagti). Jaise theme badalna: [[body.classList.replace("light", "dark")]]. Do-state ke liye [[toggle]] aasaan hai; replace tab jab **dusri class se badalna** ho.`,
    `**[[classList]] vs [[className]]:** [[el.className]] ek **poori string** hai (jaise [[ "btn big active" ]]). Usme [[+=]] karoge to space ka dhyan rakhna padta hai, aur [[el.className = "x"]] **purani sab classes mita deta hai**. [[classList]] **ek-ek class ko chhoota hai**, baaki ko nahi chhedta — isliye safe. [[className]] sirf tab jab sab ek saath badalna ho.`,
    `**Aur kaam ke tareeke:** [[classList.length]] (kitni classes), [[classList.item(0)]] ya @@classList[0]@@ (pehli class), [[classList.value]] (string), aur [[for (const c of el.classList)]] (loop). Array se: [[el.classList.add(...["a", "b"])]]. [[querySelectorAll(".x").forEach((e) => e.classList.remove("x"))]] — sab se ek class hatana.`,
    `**State pattern + accessibility:** UI ki **halat ke naam** wali classes banao: [[is-open]], [[is-active]], [[is-loading]], [[has-error]]. CSS me unka asar likho, JS me sirf toggle. Par **sirf class kaafi nahi**: menu button ko screen reader ke liye [[aria-expanded]] bhi badlo ([[btn.setAttribute("aria-expanded", isOpen)]]). Dikhne ki class + aria dono saath chalne chahiye.`],
  code:{demo:false, src:`// HTML:
// <button id="menu-btn" class="btn" aria-expanded="false">Menu</button>
// <nav id="menu" class="menu">...</nav>
// CSS:  .menu{display:none}  .menu.is-open{display:block}  .btn.active{background:green}

const btn  = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

btn.classList.add("big", "active");           // kai ek saath
console.log(btn.className);                   // "btn big active"
btn.classList.remove("big");
console.log(btn.classList.contains("active"));// true

// toggle = switch (true/false lautata hai)
btn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("is-open");   // laga ya hata, aur ab ki halat
  btn.setAttribute("aria-expanded", String(isOpen)); // screen reader ko bhi batao
});

// replace: ek class ki jagah dusri
document.body.classList.add("light");
console.log(document.body.classList.replace("light", "dark"));  // true
console.log(document.body.classList.replace("nahi-thi", "x"));  // false (kuch nahi hua)

// force wala toggle (condition se)
const loggedIn = true;
document.body.classList.toggle("logged-in", loggedIn);          // laga

// galti: className se purani classes mit jati hain
// btn.className = "naya";      // "btn", "active" sab gaye!`, note:`[[toggle]] ki return value se pata chal jata hai ki **ab class lagi hai ya hati** — aria update karne me kaam aata hai.`},
  mistakes:[
    `[[el.className = "active"]] likhna aur sochna ki sirf ek class judi hai — **purani sab classes mit gayi**. Ek class jodna ho to [[el.classList.add("active")]].`,
    `[[classList.add("btn big")]] (space wali ek string) dena. Ye error deta hai. Alag-alag do: [[add("btn", "big")]]. Aur [[classList.add(".active")]] me [[.]] mat likho — class ka sirf naam likhte hain.`],
  quiz:[
    {q:`[[classList.toggle("open")]] kya karta hai aur kya lautata hai?`, a:`Class **hai to hata deta hai, nahi hai to laga deta hai**, aur [[true]] (ab lagi hai) ya [[false]] (ab hati hai) lautata hai. Doosra argument ([[force]]) dene par condition ke hisaab se laga/hata deta hai.`},
    {q:`[[classList]] [[className]] se behtar kyun hai?`, a:`[[className]] poori string hai: [[=]] se **sab classes mit jati hain**, [[+=]] me space ka dhyan rakhna padta hai. [[classList]] sirf us ek class ko chhoota hai jo tumne kaha, baaki ko nahi chhedta.`}],
  recap:`classList: add (kai ek saath), remove, toggle (laga/hata, true/false lautata hai, force option), contains (true/false), replace (ek ki jagah dusri, false agar purani thi hi nahi). className sab mita deta hai. JS class lagaye, CSS styling kare; aria bhi saath badlo.`,
  can:[`Pancho methods ([[add]], [[remove]], [[toggle]], [[contains]], [[replace]]) sahi jagah laga sakte ho`, `JS-state aur CSS-styling ko class se alag rakh sakte ho`, `Menu/accordion jaisa open-close toggle aria ke saath bana sakte ho`] },

{ i:9, slug:'style-getcomputedstyle', icon:'palette', title:'Style — el.style.property, getComputedStyle(), CSS variables via style.setProperty',
  hook:`Tum ek **dukaan ka board** badalna chahte ho. Do tareeke hain. Ek: board par **seedhe pen se likh dena** — "SALE 50%" (ye turant dikhega, par poore board ko hi isne ghere liya). Doosra: dukaan ka **rule-book** (CSS file) kholna aur wahan se badalna. JS me [[el.style]] pehla tareeka hai — **element par seedha inline style**. Aur agar tum jaanna chahte ho ki **board par aakhir me kya dikh raha hai** (rule-book + pen + browser ke default sab milakar), to **getComputedStyle** use karte ho — wo ek **inspector** ki tarah final answer deta hai. Aur teesri jaadui cheez **CSS variables** hain, jinhe JS se badal kar poore page ke rang ek hi jhatke me badle ja sakte hain.`,
  points:[
    `**[[el.style.property = value]] — inline style:** element par seedha style lagata hai ([[style="..."]] attribute me ban jata hai). Naam **camelCase** me: CSS ka [[background-color]] → [[el.style.backgroundColor]], [[font-size]] → [[fontSize]]. Value hamesha **string** hoti hai aur **unit ke saath**: [[el.style.width = "200px"]] (sirf [[200]] likhoge to nahi chalega). Hatana: [[el.style.width = ""]].`,
    `**[[el.style]] sirf inline padhta hai (bada jaal):** [[el.style.color]] se **sirf wahi** milta hai jo **inline** set kiya gaya ho. CSS file ya [[<style>]] se aayi value **nahi** milti — khali string [[""]] aata hai. Isliye "[[el.style.width]] khali kyun aa raha hai?" ka jawab hota hai: wo CSS file se aayi hai. Asli (final) value ke liye **[[getComputedStyle]]**.`,
    `**[[window.getComputedStyle(el)]] — final, asli style:** element par **sab kuch milakar** jo style **abhi lag raha hai** (CSS file + inline + browser default + inheritance) wo deta hai. Padhne ke liye: [[getComputedStyle(el).color]] ya [[getComputedStyle(el).getPropertyValue("margin-top")]]. Ye **read-only** hai (isse set nahi kar sakte). Values **resolved** aati hain: rang [[rgb(...)]] me, [[width: auto]] kai baar [[px]] me, [[2rem]] [[px]] me.`,
    `**Pseudo-element ki style:** [[getComputedStyle(el, "::before").content]] — dusra argument se [[::before]]/[[::after]] ki style padh sakte ho (inhe seedha JS se chhoo nahi sakte, sirf padh sakte ho; badalna ho to class badlo ya CSS variable).`,
    `**CSS variables ([[custom properties]]) JS se:** CSS me [[--brand: teal;]] likha hai aur [[color: var(--brand)]] use hua. JS me: **likhna:** [[el.style.setProperty("--brand", "tomato")]] (ye [[el]] aur uske **sab bachchon** par asar karta hai; poore page ke liye [[document.documentElement.style.setProperty(...)]]). **Padhna (inline):** [[el.style.getPropertyValue("--brand")]]. **Padhna (final):** [[getComputedStyle(el).getPropertyValue("--brand")]] (kabhi aage-peeche space aa sakta hai — [[.trim()]] lagao). **Hatana:** [[el.style.removeProperty("--brand")]]. Dhyan: variable ke liye @@el.style["--brand"]@@ **nahi** chalta, [[setProperty]] hi chahiye.`,
    `**[[setProperty]] ka format:** [[el.style.setProperty("background-color", "red")]] me **CSS wala naam (hyphen)** chalta hai (camelCase nahi). Teesra argument [[ "important" ]] de sakte ho: [[setProperty("color", "red", "important")]]. Ek saath bahut saari: [[el.style.cssText = "color: red; width: 100px"]] (purane inline sab mita deta hai) ya [[Object.assign(el.style, { color: "red", width: "100px" })]].`,
    `**Kab style, kab class:** **Bahut saari / sthayi (permanent) styling → class** ([[classList]]). **Aisi value jo har baar badalti hai aur pehle se pata nahi** (mouse ki position, progress ka %, random rang, drag ka transform) → **[[el.style]]** ya behtar **CSS variable** ([[el.style.setProperty("--x", e.clientX + "px")]]) — phir CSS use kare. Jahan class se kaam chal jaye wahan inline style mat do (specificity aur override me dikkat).`,
    `**Naap aur reflow ki savdhani:** [[getComputedStyle]] aur layout wali cheezein ([[offsetWidth]], [[getBoundingClientRect()]]) padhne par browser ko kabhi-kabhi **layout dobara nikalna** padta hai (**forced reflow**). Agar loop me **padhna aur likhna** milake karoge (padho-likho-padho-likho) to page dheere hoga (**layout thrashing**). Niyam: **pehle sab padho, phir sab likho.**`,
    `**Chhupana-dikhana:** [[el.style.display = "none"]] chhupata hai; wapas dikhane ke liye [[el.style.display = ""]] (khali karo, "block" mat likho — warna galat default ban sakta hai). Aur zyada saaf tareeka: [[el.hidden = true]] ya ek [[.hidden]] class. Accessibility: [[display:none]] screen reader se bhi chhupa deta hai (jo aksar chahiye).`],
  code:{demo:false, src:`// HTML:
// <p id="msg" class="note">Namaste</p>
// CSS:  .note { color: green; font-size: 1.5rem; }  :root { --brand: teal; }

const msg = document.getElementById("msg");

// inline style (camelCase + unit)
msg.style.backgroundColor = "lightyellow";
msg.style.padding = "12px";
console.log(msg.style.backgroundColor);        // "lightyellow"
console.log(msg.style.color);                  // ""  (color CSS file se aaya, inline nahi)

// asli final style
const cs = getComputedStyle(msg);
console.log(cs.color);                         // "rgb(0, 128, 0)"
console.log(cs.fontSize);                      // "24px" (1.5rem resolve hua, 16px root maan kar)
console.log(cs.getPropertyValue("padding-top"));// "12px"

// CSS variable ko JS se badalna (poore page par asar)
const root = document.documentElement;
console.log(getComputedStyle(root).getPropertyValue("--brand").trim()); // "teal"
root.style.setProperty("--brand", "tomato");
console.log(root.style.getPropertyValue("--brand"));  // "tomato"

// dynamic value: variable se, CSS use kare
msg.style.setProperty("--progress", "70%");    // CSS me: width: var(--progress)

// saaf karna
msg.style.removeProperty("padding");
msg.style.backgroundColor = "";`, note:`**inline** ke liye [[el.style]], **final asli** ke liye [[getComputedStyle]], aur **badalti values** ke liye CSS variable + [[setProperty]].`},
  mistakes:[
    `[[el.style.width]] se CSS file me likhi width padhne ki koshish karna aur [[""]] milne par ulajhna. [[el.style]] sirf **inline** padhta hai; asli value ke liye [[getComputedStyle(el).width]].`,
    `Value me unit bhoolna ([[el.style.width = 200]]) ya dot ke saath hyphen wala naam likhna ([[el.style.background-color]] JS me "minus" ban jata hai, galat). Sahi: [[el.style.width = "200px"]], [[el.style.backgroundColor]] (camelCase).`],
  quiz:[
    {q:`[[el.style.color]] aur [[getComputedStyle(el).color]] me farak batao.`, a:`[[el.style.color]] sirf **inline** set ki hui value padhta (aur likhta) hai. [[getComputedStyle]] **final asli** value (CSS file + inline + default + inheritance) deta hai, par ye **read-only** hai.`},
    {q:`CSS variable [[--brand]] JS se kaise badloge aur kaise padhoge?`, a:`Badalna: [[el.style.setProperty("--brand", "red")]] (poore page ke liye [[document.documentElement]] par). Padhna: [[getComputedStyle(el).getPropertyValue("--brand").trim()]].`}],
  recap:`el.style.camelCase = "value+unit" inline lagata hai (sirf inline padhta bhi). getComputedStyle(el) final asli style deta hai (read-only). CSS variable: style.setProperty("--x", v). Sthayi styling class se, badalti value variable/inline se. Padho-phir-likho, beech-beech me nahi.`,
  can:[`Inline style lagana aur [[getComputedStyle]] se asli value padhna`, `JS se CSS variable set/read/remove kar sakte ho`, `Class vs inline style ka sahi faisla le sakte ho`] },
];

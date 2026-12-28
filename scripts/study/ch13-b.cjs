// Stage 1.4 · Chapter c1-4-2 (Browser Storage & APIs) · topics 6-11
module.exports = [
{ i:6, slug:'url-api', icon:'link', title:'URL API — new URL(href), URLSearchParams — parse query strings',
  hook:`Tum kisi ko **ghar ka pata** bata rahe ho: "Flat 302, Shanti Apartments, Sector 5, Noida, 201301." Is pate ke **hisse** hain — flat, building, sector, sheher, pin. Agar kisi ne poora pata ek lambi line me likh diya ho to usme se **sirf pin code nikalna** mushkil hai, par agar pata **khano (form ke fields)** me bata ho to aasaan. **URL bhi aisa hi pata hai**: [[https://coodley.in:443/learn/js?topic=dom&page=2#intro]] ke andar **protocol, domain, port, path, query, hash** — sab hisse hain. Pehle log in hisson ko [[split("?")]] aur [[split("&")]] se haath se todte the (galtiyan hoti thi). **URL API** browser ka diya hua **taiyar pata-parhne wala** hai: [[new URL(...)]] poore URL ko khano me baant deta hai, aur **URLSearchParams** query wale hisse ([[?topic=dom&page=2]]) ko aasaani se padhne-likhne deta hai.`,
  points:[
    `**URL ke hisse (ek udaharan se):** [[https://user@coodley.in:8080/learn/js?topic=dom&page=2#intro]] — **protocol** [[https:]]; **host** [[coodley.in:8080]]; **hostname** [[coodley.in]]; **port** [[8080]]; **pathname** [[/learn/js]]; **search** [[?topic=dom&page=2]] (query string); **hash** [[#intro]]; **origin** [[https://coodley.in:8080]]. Query ke [[key=value]] jodon ko [[&]] se jodte hain. Page ka abhi ka URL [[location]] object me hai ([[location.href]], [[location.search]] wagairah) — wo bhi lagbhag aise hi hission me tuta hai.`,
    `**[[new URL(text, base)]]:** URL string ko **URL object** me badalta hai. Ek argument me **poora (absolute)** URL do: [[new URL("https://coodley.in/a?x=1")]]. Doosre argument [[base]] ke saath **relative** URL bhi chalta hai: [[new URL("/learn?x=1", "https://coodley.in")]] ya [[new URL("../img.png", location.href)]]. **Galat/adhura URL** par **[[TypeError]]** phenkta hai — isliye user ke diye text par [[try/catch]] ([[URL.canParse(text)]] naya shortcut hai — browser support **verify karo**).`,
    `**URL object ki properties:** [[href]] (poora), [[origin]], [[protocol]], [[host]], [[hostname]], [[port]], [[pathname]], [[search]], [[hash]], [[username]], [[password]], aur [[searchParams]] (neeche). Zyadatar **likh bhi sakte ho**: [[url.pathname = "/new"]], [[url.hash = "top"]] — [[url.href]] apne aap badal jata hai. [[url.toString()]] ya [[String(url)]] se text wapas.`,
    `**[[URLSearchParams]] — query ka manager:** [[new URLSearchParams("?q=js&page=2")]] (ya [[location.search]] seedha: [[new URLSearchParams(location.search)]]). **Padhna:** [[params.get("q")]] ([[ "js" ]], na ho to **[[null]]**); [[params.getAll("tag")]] (ek naam ki kai values ki array); [[params.has("q")]]. **Likhna:** [[params.set("page", 3)]] (badlo ya jodo — purani saari values hat jaati hain), [[params.append("tag", "dom")]] (jodo, purani rehti hain), [[params.delete("q")]]. **Dekhna:** [[for (const [k, v] of params)]], [[params.entries()]], [[params.keys()]], [[params.forEach]], [[params.toString()]], [[params.sort()]], [[params.size]] (naya).`,
    `**URL se jodkar use:** [[url.searchParams]] us URL ka **jeeta-jaagta [[URLSearchParams]]** hai — [[url.searchParams.set("page", 3)]] karte hi [[url.search]] aur [[url.href]] **apne aap badal jaate hain**. Isliye URL **haath se string jodne** ([[ "?q=" + text + "&page=" + n ]]) ki jagah [[searchParams.set]] se banao.`,
    `**Auto encoding (bada fayda):** URL me space, [[&]], [[=]], Hindi akshar jaisi cheezein seedhi nahi ja sakti — unhe **encode** karna padta hai ([[ "chai & coffee" ]] → [[chai+%26+coffee]]). [[searchParams.set("q", "chai & coffee")]] ye **khud sahi tareeke se encode** karta hai, aur [[get]] **decode karke** deta hai. Haath se string jodoge to [[&]] wali value poori query tod degi (aur security bug bhi: **URL injection**). Alag-alag hisson ke liye [[encodeURIComponent]] / [[decodeURIComponent]] bhi hain.`,
    `**Types ka dhyan:** [[get]] **hamesha string** (ya [[null]]) deta hai. Number chahiye to [[Number(params.get("page") ?? 1)]] (aur [[Number.isNaN]] check); boolean ke liye [[=== "true"]]; kai values ke liye [[getAll]]. **Default dena:** [[params.get("page") ?? "1"]]. [[Object.fromEntries(params)]] se plain object ban jata hai (par **duplicate keys me aakhri value bachti hai**).`,
    `**Real use cases:** (1) **Search/filter/pagination ka shareable URL:** page ka halat URL me rakho ([[?q=js&page=2]]), taaki link bhejne par wahi dikhe. Update par [[history.replaceState]] / [[pushState]] (pichhle topic ka jod). (2) **API ke URL banana:** [[const u = new URL("/api/courses", base); u.searchParams.set("level", "beginner"); fetch(u)]]. (3) **Link ke hisse jaanchna:** [[new URL(link.href).origin === location.origin]] — internal ya external? (4) **UTM/utm_source** padhna.`,
    `**Savdhaniyan:** (1) **User ke diye URL par bharosa nahi** — [[new URL(x).protocol]] jaanchlo ([[javascript:]] URL se **XSS**: sirf [[http:]] / [[https:]] ko maano) aur redirect karte waqt [[origin]] jaanchlo (**open redirect**). (2) Query me **secret/token na rakho** (history, logs aur referrer me dikhta hai). (3) [[URL]] object me [[hash]] server ko nahi jaata. (4) [[URLSearchParams]] spaces ko [[+]] bana deta hai (form-style) — ye normal hai. (5) Purane [[url.parse]]/haath ke regex ki jagah ye API.`],
  code:{demo:false, src:`const url = new URL("https://coodley.in:8080/learn/js?topic=dom&page=2#intro");

console.log(url.protocol);   // "https:"
console.log(url.hostname);   // "coodley.in"
console.log(url.port);       // "8080"
console.log(url.pathname);   // "/learn/js"
console.log(url.search);     // "?topic=dom&page=2"
console.log(url.hash);       // "#intro"
console.log(url.origin);     // "https://coodley.in:8080"

// query padhna
const p = url.searchParams;
console.log(p.get("topic"));          // "dom"
console.log(p.get("nahi-hai"));       // null
console.log(Number(p.get("page")));   // 2   (get hamesha string deta hai)
console.log(p.has("page"));           // true

// query badalna: url aur search apne aap update
p.set("page", 3);
p.append("tag", "events");
p.append("tag", "dom");
console.log(p.getAll("tag"));         // ["events", "dom"]
console.log(url.search);              // "?topic=dom&page=3&tag=events&tag=dom"
p.delete("topic");

// auto encoding
const q = new URLSearchParams();
q.set("q", "chai & coffee");
console.log(q.toString());            // "q=chai+%26+coffee"
console.log(q.get("q"));              // "chai & coffee"

// relative URL + base
console.log(new URL("/learn?x=1", "https://coodley.in").href);   // "https://coodley.in/learn?x=1"

// galat URL -> TypeError
try { new URL("yeh url nahi hai"); } catch (e) { console.log(e.name); }   // "TypeError"

// page ke abhi ke URL se query
// const id = new URLSearchParams(location.search).get("id");

// loop aur object
for (const [k, v] of new URLSearchParams("a=1&b=2")) console.log(k, v);
console.log(Object.fromEntries(new URLSearchParams("a=1&b=2")));  // { a: "1", b: "2" }`, note:`[[get]] hamesha **string ya null** deta hai. Query haath se jodne ki jagah [[searchParams.set]] — encoding apne aap sahi hoti hai.`},
  mistakes:[
    `Query string haath se jodna: [[ "?q=" + text ]]. Text me [[&]] ya space aayi to query tut jati hai (aur URL injection ka khatra). [[url.searchParams.set("q", text)]] use karo — encoding automatic.`,
    `[[params.get("page")]] ko number samajhna ([[get("page") + 1]] → [[ "21" ]]) aur [[null]] check na karna. Pehle [[Number(... ?? 1)]]. Aur user ke diye URL ko bina jaanche (protocol/origin) link ya redirect me use karna — [[javascript:]] URL se XSS ho sakta hai.`],
  quiz:[
    {q:`[[new URL(...)]] se kya milta hai aur galat URL par kya hota hai?`, a:`URL ke saare hisse ([[protocol]], [[hostname]], [[port]], [[pathname]], [[search]], [[hash]], [[origin]], [[searchParams]]). Galat/adhura URL par **TypeError** — isliye [[try/catch]] (ya relative URL ke saath [[base]] do).`},
    {q:`[[searchParams.set]], [[append]] aur [[get]] me kya farak/dhyan hai, aur haath se query jodna kyun galat?`, a:`[[set]] badalta (purani values hata deta), [[append]] jodta (purani rehti), [[get]] **string ya null** deta hai. Haath se jodne par special characters ([[&]], space) query tod dete hain; [[searchParams]] khud encode karta hai.`}],
  recap:`new URL(text, base) URL ko hisso me todta hai (protocol, hostname, port, pathname, search, hash, origin, searchParams); galat par TypeError. URLSearchParams: get (string/null), getAll, has, set, append, delete, toString, iterate; encoding auto. url.searchParams jeeta-jaagta. User ke URL ko jaanchlo (protocol/origin).`,
  can:[`URL ke hisse padh/badal sakte ho aur query string aasaani se parse kar sakte ho`, `Shareable search/filter URL banakar [[history]] se jod sakte ho`, `Auto-encoding aur user-URL ki suraksha (protocol/origin) samjha sakte ho`] },

{ i:7, slug:'clipboard-api', icon:'copy', title:'Clipboard API — navigator.clipboard.writeText/readText',
  hook:`Tumne kitni baar **"Copy" dabaya aur phir kisi aur jagah "Paste"** kiya hai — WhatsApp se code, kisi site se OTP, kisi se link. Ye jo **chhupi hui "tokri" (clipboard)** hai jisme copy kiya hua cheez rakhi jaati hai, wo tumhare **poore device ki** hai — sirf ek website ki nahi. Is tokri me tumne **bank ka OTP ya password** bhi copy kiya ho sakta hai. To socho: agar **koi bhi website jab chahe is tokri ko chupke se padh sake** to kya hoga? Isliye browser **likhne ki chhoot thodi aasani se** deta hai ("Copy" button — bahut kaam ka) par **padhne par kadi pabandi** rakhta hai (permission chahiye). **Clipboard API** isi niyam se chalti hai, aur "Copy code" ka button har coding site par isi se banta hai.`,
  points:[
    `**Clipboard API kya hai:** [[navigator.clipboard]] ek object hai jisse JS **device ke clipboard me text/images likh sakti hai aur (permission ke saath) padh sakti hai**. Ye **async (Promise-based)** hai, isliye [[await]] ya [[.then]] se chalti hai. Purana tareeka [[document.execCommand("copy")]] ab **deprecated** hai — naye code me [[navigator.clipboard]].`,
    `**Zaroori shartein (tracker ki line):** (1) **Secure context** — **HTTPS** (ya [[localhost]]); plain [[http://]] par [[navigator.clipboard]] [[undefined]] hota hai. (2) **User ka kaam (user gesture):** copy/paste aam taur par kisi **click/keypress ke andar** hi chalega — page khulte hi apne aap clipboard se khelne ki koshish **block** hogi. (3) Padhne ke liye **permission** aur page ka **focus me hona**. Ye shartein privacy ke liye hain, bug nahi.`,
    `**[[navigator.clipboard.writeText(text)]] — text copy karo:** ek **Promise** lautata hai (kaam hone par resolve, mana hone par **reject**). Sabse aam use: **"Copy" button**. Try/catch me rakho aur **user ko batao** ("Copy ho gaya"). Ye aam taur par **kisi click ke andar** chalane par bina permission-prompt ke chalta hai.`,
    `**[[navigator.clipboard.readText()]] — text paste karo:** clipboard ka text deta hai. Ye **zyada sakht** hai: browser (Chrome) **permission poochh sakta hai** ("Allow to see text and images copied to the clipboard?"), page **focus me** hona chahiye, aur Firefox/Safari me **user ke "Paste" action ke bina** limited/alag tareeke se. Ho sakta hai [[NotAllowedError]] aaye. Isliye **normal "paste" ke liye [[paste]] event** behtar: [[input.addEventListener("paste", (e) => { const text = e.clipboardData.getData("text"); ... })]] — isme permission nahi chahiye (user ne khud paste kiya).`,
    `**Images aur rich data — [[write()]] / [[read()]]:** [[navigator.clipboard.write([new ClipboardItem({ "image/png": blob })])]] — image/HTML copy karne ke liye (**ClipboardItem** me MIME type → Blob). [[read()]] se items wapas ([[item.types]], [[item.getType("image/png")]]). Support/limit browsers me alag hai (jaise kuch types allowed nahi) — **verify karo** aur fallback rakho.`,
    `**Copy button ka sahi tareeka:** (1) asli [[<button type="button">]] lo. (2) click par [[await navigator.clipboard.writeText(codeText)]]. (3) **feedback:** button ka text "Copy ho gaya" (2 second ke liye) ya ek **[[aria-live="polite"]]** message — **screen reader** user ko bhi pata chale. (4) [[try/catch]]: fail par "Haath se copy karo" (text select kar do) ka rasta. (5) **Kya copy ho raha hai** wo saaf rakho — code block ka [[textContent]].`,
    `**Purana fallback (jab zaroori ho):** purane browsers ya non-secure page ke liye: ek chhupa [[<textarea>]] banao, usme text daalo, [[select()]], [[document.execCommand("copy")]], phir hata do. Ye **deprecated** hai par abhi bhi kaam karta hai; **pehle [[navigator.clipboard]] ki jaanch** ([[if (navigator.clipboard?.writeText)]]) karo aur nahi mile to hi fallback.`,
    `**Events aur privacy ki baatein:** [[copy]], [[cut]], [[paste]] events par tum [[e.clipboardData]] se kaam kar sakte ho ([[e.preventDefault()]] + [[setData]] se copy hone wala text badal sakte ho — **user ko dhokha na do**: copy me chhupa link/spam jodna galat hai). **Padhne ka darr:** clipboard me password/OTP ho sakta hai — isliye **kabhi bina user ke kehne ke padhna mat** aur padhe hue data ko store/bhejo mat. Hamesha **user-triggered** raho.`],
  code:{demo:false, src:`// HTML: <pre><code id="snippet">npm install coodley</code></pre>
//       <button id="copy" type="button">Copy</button>   <span id="msg" aria-live="polite"></span>

const btn = document.getElementById("copy");
const msg = document.getElementById("msg");
const text = document.getElementById("snippet").textContent;

async function copyText(value) {
  if (navigator.clipboard?.writeText) {                 // HTTPS + support
    await navigator.clipboard.writeText(value);
    return;
  }
  // purana fallback (deprecated, par chal jata hai)
  const ta = document.createElement("textarea");
  ta.value = value;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.append(ta);
  ta.select();
  const ok = document.execCommand("copy");
  ta.remove();
  if (!ok) throw new Error("copy fail");
}

btn.addEventListener("click", async () => {             // user gesture ke andar
  try {
    await copyText(text);
    msg.textContent = "Copy ho gaya";                    // screen reader bhi sunega
  } catch {
    msg.textContent = "Copy nahi ho paya, haath se copy karo";
  }
  setTimeout(() => { msg.textContent = ""; }, 2000);
});

// paste: permission ke bina, user ke paste par
document.getElementById("code").addEventListener("paste", (e) => {
  const pasted = e.clipboardData.getData("text");
  console.log("paste hua:", pasted.trim());
});

// padhna (permission + focus chahiye, mana ho sakta hai)
async function readClip() {
  try { return await navigator.clipboard.readText(); }
  catch (e) { console.log(e.name); return null; }       // "NotAllowedError"
}`, note:`[[writeText]] ko **click ke andar** chalao aur feedback do. Padhne ke liye [[readText]] ki jagah **[[paste]] event** aksar behtar (permission nahi chahiye).`},
  mistakes:[
    `Page khulte hi ya timer se apne aap [[writeText]] / [[readText]] chalana. User ke click/keypress ke bina block hota hai (aur ye galat bhi hai). Aur plain [[http://]] page par [[navigator.clipboard]] ke [[undefined]] hone ko na jaanchna.`,
    `[[writeText]] ke [[Promise]] ko [[await]]/[[catch]] na karna aur "Copy ho gaya" turant dikha dena. Mana hone par bhi user ko jhoothi safalta dikhegi. Pehle [[await]], phir message. Aur [[readText]] ko bina permission-socha use karna — [[paste]] event lo.`],
  quiz:[
    {q:`Clipboard API ki zaroori shartein kya hain aur kyun?`, a:`**HTTPS (secure context)**, aur **user gesture** (click/keypress ke andar), padhne ke liye **permission + focus**. Kyunki clipboard me OTP/password jaisi private cheezein ho sakti hain — koi bhi site chupke se na padh sake.`},
    {q:`Copy button ke liye kya karoge, aur [[readText]] ki jagah kya behtar ho sakta hai?`, a:`Button ke click me [[await navigator.clipboard.writeText(text)]], [[try/catch]], aur feedback ([[aria-live]]). Paste ke liye aksar **[[paste]] event** ([[e.clipboardData.getData("text")]]) behtar — usme extra permission nahi chahiye.`}],
  recap:`navigator.clipboard (async, HTTPS, user gesture): writeText(text) copy, readText() paste (permission+focus), write/read ClipboardItem images ke liye. Copy button: click me await writeText + try/catch + feedback (aria-live). paste event se padhna aasaan. execCommand deprecated fallback. Privacy: user-triggered hi.`,
  can:[`"Copy" button banakar [[writeText]] ko sahi tareeke se chala sakte ho`, `Secure context, user gesture aur permission ka kaaran samjha sakte ho`, `[[paste]] event aur fallback ka sahi istemal bata sakte ho`] },

{ i:8, slug:'notifications-api', icon:'sparkles', title:'Notifications API — Notification.requestPermission()',
  hook:`Tumhare **phone me jab kisi ka message aata hai** to upar ek chhoti si **"ting"** ke saath notification aati hai — tum tab doosri app me ho tab bhi. Website bhi ye kar sakti hai (Gmail, WhatsApp Web, Swiggy ki "order aa gaya" alert). Par socho: agar **har website jab chahe tumhare screen par popup phenk sake** to kitna pareshan hoga? Isliye browser pehle **tumse poochhta hai: "Ye site notification bhejna chahti hai — allow?"** Bina tumhari ijazat ke ek bhi nahi. **Notifications API** isi poochhne-aur-bhejne ka tareeka hai. Aur ek zaroori seekh: ye **bahut soch kar** use karni chahiye — **galat samay par permission mangna** aur **bahut zyada notifications bhejna** users ko site se door kar deta hai.`,
  points:[
    `**Notifications API kya hai:** page ka JS **operating system ki native notification** (screen ke kone me popup) dikhane deta hai, chahe user usi tab me na ho. Ye alag cheez hai: **Notifications API** = notification **dikhana**; **Push API** = **server se bina page khule** message bhejna (Service Worker ke saath). Is topic me pehli.`,
    `**Permission ka system:** [[Notification.permission]] teen me se ek: **[[ "default" ]]** (abhi pucha hi nahi), **[[ "granted" ]]** (user ne haan kaha), **[[ "denied" ]]** (user ne mana kiya). **Pucha kaise:** [[await Notification.requestPermission()]] — browser ka prompt dikhta hai aur ek **Promise** (result string) lautata hai. **Ek baar [[denied]] hone par** site dobara prompt **nahi dikha sakti** — user ko browser ki site-settings me jaakar badalna padta hai. Isliye **pehla prompt sahi samay par** dena zaroori hai.`,
    `**Kab poochhein (sabse zaroori seekh):** page khulte hi permission **kabhi mat maango** — user ko pata nahi ki kyun, wo "Block" daba dega aur wapas kabhi nahi milega. **Tareeka:** pehle ek apna chhota **message/button** dikhao: "Order ka status jaanna hai? **Notifications chalu karo**" — **user ke click par** hi [[requestPermission()]] chalao (kai browsers bina user gesture ke prompt dikhate hi nahi). Kaam ka **fayda** pehle bataao.`,
    `**Notification dikhana:** [[new Notification("Title", { body: "Message", icon: "/icon-192.png", tag: "order-42" })]]. **Options:** [[body]] (detail text), [[icon]], [[image]] (bada), [[tag]] (ek hi tag ki nayi notification **purani ko badal** deti hai — spam se bachata hai), [[silent]], [[requireInteraction]] (jab tak user na hataye tabhi tak rahe), [[data]], [[lang]], [[dir]]. **Pehle jaanch:** [[if (Notification.permission === "granted")]] hi dikhao.`,
    `**Notification ke events:** [[n.onclick]] (user ne click kiya — aam taur par [[window.focus()]] aur sahi page kholo), [[n.onclose]], [[n.onerror]], [[n.onshow]]. [[n.close()]] se code se hata sakte ho. Click par page ko aage lana: [[n.onclick = () => { window.focus(); n.close(); }]].`,
    `**Secure context aur browsers ka alag vyavhaar:** sirf **HTTPS** (ya [[localhost]]) par. **Android Chrome** par seedha [[new Notification()]] **chalta hi nahi** ("Illegal constructor") — wahan **Service Worker ke [[registration.showNotification()]]** se dikhani padti hai. **iPhone (iOS)** par web notifications **sirf "Home Screen par add ki gayi" PWA** ke liye (iOS 16.4+). Isliye **feature-detect** karo ([[ "Notification" in window ]]) aur **verify karo** ki tumhare target browsers me kya chalta hai.`,
    `**Service Worker se (asli, bharose wali tarika):** [[const reg = await navigator.serviceWorker.ready; reg.showNotification("Title", { body, actions: [...] })]] — ye **page band hone par bhi** kaam karta hai (Push ke saath), mobile par chalta hai, aur **action buttons** de sakta hai. Service Worker agle topic me. Page-wala [[new Notification]] simple demos aur desktop ke liye theek.`,
    `**Accessibility aur achha vyavhaar:** (1) Notification **mahatvapurn aur samay par** ho (order ready, message aaya) — promotion nahi. (2) **Band karne ka tareeka** do (settings me opt-out). (3) **Bahut zyada nahi** bhejo, [[tag]] se jodo. (4) **Sirf notification par nirbhar mat raho** — wahi jaankari page ke andar bhi dikhao (kuch users ne mana kiya hoga ya OS "Do not disturb" par). (5) Text chhota aur saaf. (6) Kabhi **galat/dhokha dene wale** content (jaise "virus mila!") nahi — ye browser ke andar bhi blacklist hota hai.`,
    `**Aam errors:** (1) [[requestPermission()]] ko user gesture ke bina chalana (prompt nahi aata). (2) [[denied]] ke baad dobara poochhne ki koshish (kuch nahi hoga) — user ko settings ka rasta batao. (3) Permission check kiye bina [[new Notification]] (dikhegi nahi, error ho sakta hai). (4) Callback wale purane [[requestPermission(cb)]] aur Promise wale me confusion (aaj Promise use karo). (5) Mobile par constructor ka error.`],
  code:{demo:false, src:`// HTML: <button id="enable" type="button">Order ke alerts chalu karo</button>

const btn = document.getElementById("enable");

function supported() { return "Notification" in window; }

btn.addEventListener("click", async () => {            // user ke click par hi poochho
  if (!supported()) { alert("Is browser me notifications nahi hain"); return; }

  if (Notification.permission === "denied") {
    alert("Notifications band hain. Browser ki site settings se chalu karo.");
    return;
  }

  const result = await Notification.requestPermission();   // "granted" / "denied" / "default"
  console.log("user ne kaha:", result);

  if (result === "granted") {
    notify("Alerts chalu!", "Ab order ka status yahin milega.");
  }
});

function notify(title, body) {
  if (!supported() || Notification.permission !== "granted") return;

  try {
    const n = new Notification(title, {
      body: body,
      icon: "/icon-192.png",
      tag: "order-42",            // wahi tag: nayi notification purani ko badal degi
    });
    n.onclick = () => { window.focus(); n.close(); };     // click par app kholo
  } catch {
    // Android Chrome: constructor nahi chalta -> Service Worker se dikhao
    navigator.serviceWorker?.ready.then((reg) => reg.showNotification(title, { body: body }));
  }
}`, note:`Permission **user ke click par**, **fayda bata kar** maango. [[denied]] ke baad dobara prompt nahi aata. Mobile par asli tareeka [[registration.showNotification()]].`},
  mistakes:[
    `Page khulte hi [[Notification.requestPermission()]] chalana. User ko samajh nahi aata, wo "Block" dabata hai, aur phir dobara prompt kabhi nahi aata. Pehle apna button/message dikhao aur **user ke click** par hi permission maango.`,
    `Sirf [[new Notification]] par nirbhar rehna aur permission ya mobile ki jaanch na karna. Android Chrome par constructor error deta hai, iOS par sirf installed PWA me chalta hai. [[Notification.permission]] check karo aur mobile ke liye Service Worker ka [[showNotification]] lo; zaroori jaankari page me bhi dikhao.`],
  quiz:[
    {q:`[[Notification.permission]] ki teen values kya hain aur [[denied]] ke baad kya hota hai?`, a:`[[default]] (abhi pucha nahi), [[granted]] (user ne haan kaha), [[denied]] (mana kiya). [[denied]] ke baad site dobara prompt nahi dikha sakti — user ko browser settings se badalna padta hai.`},
    {q:`Permission kab aur kaise maangni chahiye?`, a:`**User ke click par**, pehle fayda samjha kar (apna button/message). Page khulte hi maangna galat — user block kar deta hai aur wo wapas nahi aata. Aur [[tag]] se spam kam rakho.`}],
  recap:`Notification.permission (default/granted/denied); Notification.requestPermission() Promise deta hai, user ke click par, fayda bata kar; denied ke baad dobara nahi. new Notification(title, { body, icon, tag }) + onclick; mobile par Service Worker ka registration.showNotification. HTTPS; iOS me installed PWA. Kam aur kaam ki.`,
  can:[`Permission ka poora flow (check, request, denied) sambhal sakte ho`, `Notification dikha kar [[tag]] aur [[onclick]] ka istemal kar sakte ho`, `Kab aur kaise maangni chahiye, aur mobile ki seema bata sakte ho`] },

{ i:9, slug:'web-workers', icon:'cpu', title:'Web Workers — offload heavy computation off main thread',
  hook:`Ek chhoti dukaan me **sirf ek hi aadmi (main thread)** hai jo grahak ko saaman bhi deta hai, paisa bhi leta hai, aur hisaab bhi likhta hai. Ek din ek grahak aaya aur bola "**poore saal ka hisaab nikal do — 10 lakh entries**." Dukaandaar hisaab me lag gaya, aur **baaki saare grahak line me khade ruk gaye** — koi serve nahi hua. Samajhdari ye hogi ki dukaandaar **ek helper (worker)** ko bahut-bada hisaab pakda de, aur khud grahakon ko dekhta rahe. Helper **alag kamre me** kaam karta hai, aur jab ho jaye to **parchi par jawab** bhej deta hai. **Web Worker** bilkul yahi hai: bhaari JavaScript kaam ko **alag thread me** chalana, taaki **page jam na ho** (scroll, click, animation chalte rahein).`,
  points:[
    `**Problem kya hai:** JavaScript ka kaam **ek hi main thread** par chalta hai (event loop wale chapter me padha). Wahi thread **screen draw bhi karta hai aur clicks bhi sambhalta hai**. Agar tumne ek **bhaari loop** (jaise 10 crore ka hisaab, bada JSON parse, image filter) chala diya to **page "freeze"** ho jata hai — scroll nahi, button nahi, animation ruk jata hai. Aise kaam (**long tasks**, 50 ms+) ko Web Worker me bhejna chahiye.`,
    `**Web Worker kya hai:** ek **alag JS file** jo browser **alag background thread** me chalata hai. Main page aur worker **ek doosre ka data seedha nahi chhu sakte** — dono **messages** bhejkar baat karte hain. Isse race-condition jaise dikkatein nahi aati.`,
    `**Banana:** [[const worker = new Worker("worker.js")]]. File **same origin** ki honi chahiye (Coodley jaisi site ki **CSP ([[script-src 'self']])** me bhi tabhi chalegi). Module style ke liye [[new Worker("worker.js", { type: "module" })]] ([[import]]/[[export]] ke saath). Page local file ([[file://]]) se kholne par kai browsers worker nahi chalne dete — [[http://localhost]] server se chalao.`,
    `**Baat-cheet: [[postMessage]] aur [[onmessage]]:** **Page se worker ko:** [[worker.postMessage(data)]]. **Worker ke andar sunna:** [[self.onmessage = (e) => { const data = e.data; ... }]] (ya [[addEventListener("message", ...)]]). **Worker se page ko:** [[self.postMessage(result)]]. **Page me sunna:** [[worker.onmessage = (e) => console.log(e.data)]]. Ye **message-passing** hi poora raasta hai.`,
    `**Data copy hota hai (structured clone):** [[postMessage]] me jo bhi bhejte ho wo **copy** hota hai (object, array, Date, Map, Blob — chalte hain; **functions, DOM nodes nahi**). Bahut bade data me copy mehnga hai — isliye **Transferable objects**: [[worker.postMessage(buffer, [buffer])]] — [[ArrayBuffer]] ka **malik badal jata hai** (copy nahi, turant), par bhejne ke baad page me wo buffer **khali (neutered)** ho jata hai.`,
    `**Worker ke andar kya NAHI milta:** **DOM nahi** — [[document]], [[window]], elements, [[alert]] kuch nahi (tracker ki line). **localStorage / sessionStorage nahi.** Kya **milta hai:** [[self]] (worker ka global), [[fetch]], [[setTimeout]]/[[setInterval]], [[indexedDB]], [[caches]], [[WebSocket]], [[crypto]], [[console]], [[importScripts()]] (purane) ya module [[import]], [[navigator]] (kuch hissa), [[URL]]. Isliye worker **calculation/data ka** kaam karta hai, **screen badalne ka kaam page ka**.`,
    `**Rokna aur errors:** page se [[worker.terminate()]] — turant maar do; worker ke andar se [[self.close()]]. **Errors:** [[worker.onerror = (e) => ...]] (worker me exception), [[worker.onmessageerror]] (clone fail). Hamesha [[terminate]] karo jab kaam khatam ho (nahi to thread memory kharch karta rahega). Ek worker ek baar me **ek hi kaam** karta hai, to kai kaam ke liye **kuch workers (pool)** chalte hain.`,
    `**Kab use karein, kab nahi:** **Karein:** bada data parse/sort/filter, image/video processing, encryption/hashing, bhaari calculation (maths, game physics, simulation), code highlighting/search index banana. **Mat karein:** chhote kaam ke liye (worker banana + message ka bhi kharcha hai), ya jo **DOM** chhoota hai. **Pehle naapo** ([[performance.now()]]) ki sach me kaam bhaari hai? Aur pehle algorithm sudhaarne ka socho (kai baar loop hi galat hota hai).`,
    `**Aur kisme:** **Dedicated Worker** (upar wala — ek page ka). **SharedWorker** (kai tabs ek worker se baat karein). **Service Worker** (network/offline ke liye — agla topic). **Worklets** (audio/paint). Aur **Comlink** library [[postMessage]] ko function-call jaisa bana deti hai. Aur agar tum UI frameworks me ho to worker ka natija state me aane par hi screen badalta hai — **page par hi screen badlao**.`],
  code:{demo:false, src:`// ---------- main.js (page) ----------
const worker = new Worker("worker.js");        // same-origin file

worker.onmessage = (e) => {                    // worker ka jawab
  console.log("jawab aaya:", e.data);          // { total: 49999995000000 }
  worker.terminate();                          // kaam khatam, thread band
};
worker.onerror = (e) => console.log("worker me galti:", e.message);

console.log("kaam bhej diya");
worker.postMessage({ n: 10000000 });           // data copy hokar jata hai
console.log("page abhi free hai (scroll/click chalenge)");

// ---------- worker.js (alag thread) ----------
// document / window yahan nahi hain!
self.onmessage = (e) => {
  const n = e.data.n;
  let total = 0;
  for (let i = 0; i < n; i++) total += i;      // bhaari loop (page nahi jamega)
  self.postMessage({ total: total });          // jawab wapas
};

// ---------- Transferable (bade data ke liye) ----------
// const buf = new ArrayBuffer(50_000_000);
// worker.postMessage(buf, [buf]);             // copy nahi, malik badla
// console.log(buf.byteLength);                // 0  (ab page ke paas khali)

// ---------- module worker ----------
// const w = new Worker("worker.js", { type: "module" });   // import/export chalenge`, note:`Worker me **DOM nahi**, aur data **message se copy** hota hai. Kaam khatam hote hi [[terminate()]] karo.`},
  mistakes:[
    `Worker ke andar [[document.getElementById]] ya [[localStorage]] chalane ki koshish karna. Worker me DOM aur localStorage nahi hote — "document is not defined". Worker sirf calculation kare aur natija [[postMessage]] se page ko de; screen page badlega.`,
    `Chhote kaam ke liye worker banana, ya kaam khatam hone par [[terminate()]] na karna. Worker banane aur message copy ka bhi kharch hai (chhota kaam to main thread par hi theek), aur band na kiya to thread memory khata rahega. Pehle [[performance.now()]] se naapo ki kaam sach me bhaari hai ya nahi.`],
  quiz:[
    {q:`Web Worker kyun chahiye aur wo main thread se kaise baat karta hai?`, a:`Bhaari JS main thread par chalegi to page freeze ho jata hai. Worker kaam **alag thread** me karta hai. Dono [[postMessage]] aur [[onmessage]] se **messages (copy hokar)** bhejkar baat karte hain.`},
    {q:`Worker ke andar kya nahi milta aur Transferable kya hai?`, a:`**DOM ([[document]]/[[window]]) aur localStorage nahi** milte. **Transferable** (jaise [[ArrayBuffer]]) ko copy karne ke bajaye **malik badal** dete hain — [[postMessage(buf, [buf])]] — bade data me turant, par bhejne ke baad page me wo khali ho jata hai.`}],
  recap:`Web Worker = alag thread me chalne wali JS file (new Worker("worker.js")), bhaari kaam page ko jamne se bachata hai. postMessage/onmessage se baat (structured clone copy; Transferable se malik badlna). Worker me DOM aur localStorage nahi; fetch, indexedDB, timers hain. terminate()/close(). Chhote kaam ke liye nahi.`,
  can:[`Bhaari kaam ko Worker me bhej kar page ko free rakh sakte ho`, `[[postMessage]] / [[onmessage]], structured clone aur Transferable samjha sakte ho`, `Kab worker chunna hai aur uski seemayein (no DOM) bata sakte ho`] },

{ i:10, slug:'service-workers', icon:'globe', title:'Service Workers — lifecycle (install, activate, fetch), offline, PWA',
  hook:`Maan lo tumhare **ghar aur sabzi mandi ke beech me ek bharosemand "dalaal (middleman)"** baitha hai. Tum jo bhi saaman mangwate ho, **pehle us dalaal ke paas jata hai**. Dalaal ke paas kuch cheezein **pehle se godown me rakhi hain**. Wo tay karta hai: "ye saaman godown me hai, seedha de deta hoon" ya "ye mandi se mangwata hoon" ya "mandi band hai, to godown ka purana de deta hoon". **Service Worker browser ke andar bithaya hua aisa dalaal hai**: tumhari site ki **har network request pehle uske paas se guzarti hai**, aur wo tay karta hai ki jawab **cache se do, network se laao, ya khud banao**. Isi se site **bina internet ke chalti hai (offline)** aur **app jaisi install** ho sakti hai (**PWA** — Progressive Web App). Ye thoda bada topic hai, par ek-ek kadam samjhenge.`,
  points:[
    `**Service Worker kya hai:** ek **alag JS file** jo browser tumhare page se **alag, background me** chalata hai (Web Worker ka ek khaas roop). Ye **network ke beech me baithta hai** (programmable proxy) aur request/response ko **rok sakta hai**. Page band ho tab bhi browser ise zarurat par jaga sakta hai — isi se **offline, push notifications aur background sync** sambhav hain. Ye **PWA ki neev** hai.`,
    `**Kuch zaroori niyam:** (1) **HTTPS** (ya [[localhost]]) zaroori — itni taakat sirf surakshit site ko milti hai. (2) **DOM nahi**, [[localStorage]] nahi (Web Worker jaisa); async APIs ([[caches]], [[fetch]], [[indexedDB]]). (3) **Event-driven**: kaam events par hota hai ([[install]], [[activate]], [[fetch]], [[push]]); beech me browser ise **band kar sakta hai** — isliye global variables par bharosa nahi. (4) **Scope**: ye sirf apne file ke path ke neeche ke pages control karta hai ([[/sw.js]] poori site, [[/app/sw.js]] sirf [[/app/]]) — isliye **root par rakho**.`,
    `**Register karna (page ke JS me):** [[if ("serviceWorker" in navigator) { window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js")); }]]. [[register]] ek **Promise** (registration) lautata hai. Dhyan: pehli baar page **us SW ke control me nahi** hota — SW install hota hai par page agli baar load par hi control me aata hai (jab tak [[clients.claim()]] na ho).`,
    `**Lifecycle — 3 charan (sabse zaroori):** **(1) install:** pehli baar ya naya [[sw.js]] milne par chalta hai. Yahan **zaroori files pehle se cache** me daalte hain (**precache**): [[event.waitUntil(caches.open("v1").then((c) => c.addAll([...])))]]. **(2) waiting → activate:** install ke baad naya SW **intezaar karta hai** jab tak purane SW ke saare pages band na ho (ya [[skipWaiting()]] ho). **activate** me **purane caches saaf** karte hain ([[caches.keys()]] + [[caches.delete]]). **(3) fetch (har request par):** SW active hone ke baad har request par [[fetch]] event chalta hai.`,
    `**[[fetch]] event — dalaal ka kaam:** [[self.addEventListener("fetch", (event) => { event.respondWith(...) })]]. [[respondWith]] ko ek **Promise<Response>** do — kya jawab dena hai. Aam strategies (Cache API wale topic se): **cache first** (static files), **network first** (taaza data), **stale-while-revalidate**. Offline fallback: [[fetch(...).catch(() => caches.match("/offline.html"))]]. Agar [[respondWith]] nahi bulate to request **normal tareeke se network** par jaati hai.`,
    `**[[event.waitUntil(promise)]]:** SW ko batata hai "mera kaam abhi chal raha hai (async), mujhe **band mat karna**" — [[install]] / [[activate]] / [[push]] me lagta hai taaki cache bharne jaisa kaam beech me na kate. Bina iske browser SW ko jaldi band kar sakta hai.`,
    `**Update kaise hota hai (bada jaal):** browser **har navigation par** [[sw.js]] ko network se maangkar **purani se byte-by-byte tulna** karta hai (kam se kam har 24 ghante). Farak mila to **naya SW install** hota hai par **waiting** me rehta hai jab tak purane tabs band na ho. Isliye users ko **purana app dikhta reh sakta hai**. Hal: [[self.skipWaiting()]] (turant active) + [[clients.claim()]], ya "Naya version aaya — refresh karo" ka button dikhana. **[[sw.js]] file ko lambe waqt ke liye HTTP-cache mat karne do** (header [[Cache-Control: no-cache]]), warna update hi nahi aayega.`,
    `**PWA aur aur kya:** PWA = (1) HTTPS, (2) **Web App Manifest** ([[site.webmanifest]] — naam, icons, [[display: standalone]]), (3) **Service Worker** (offline). Ye teen ho to browser "**Install app**" ka mauka deta hai. SW se aur: **Push notifications** ([[push]] event + [[showNotification]]), **Background Sync** ([[sync]] — offline me jo kaam chhoota use net aane par poora karna; browser support **verify karo**). **Workbox** (Google ki library) ye sab ko aasaan banati hai — production me aksar wahi lete hain.`,
    `**Debug aur savdhaniyan:** Chrome DevTools → **Application → Service Workers** (status, "Update on reload", "Offline" checkbox, unregister) aur **Cache Storage**. **Jaal:** (1) purana kharab SW users ko phasa sakta hai — ek "kill-switch" ka rasta rakho. (2) Cache me **personal/auth data** savdhani se. (3) Development me cache ki wajah se "badlav dikh nahi raha" — "Update on reload" lagao. (4) [[sw.js]] ko redirect ya galat scope nahi. (5) Ek saath bahut bade precache se pehli baar dheere. (6) Hamesha **jaanch** ki [[fetch]] sirf **GET** aur **apni origin** ki requests ko cache kare ([[event.request.method === "GET"]], [[url.origin === location.origin]]).`],
  code:{demo:false, src:`// ---------- main.js (page) ----------
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("/sw.js");   // scope: poori site
      console.log("SW register:", reg.scope);
    } catch (err) {
      console.log("SW fail:", err);
    }
  });
}

// ---------- /sw.js (root par rakho) ----------
const CACHE = "coodley-v1";
const PRECACHE = ["/", "/offline.html", "/styles.css", "/app.js", "/logo.png"];

// 1) INSTALL: zaroori files pehle se cache me
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE))
  );
  self.skipWaiting();                          // naya SW intezaar na kare
});

// 2) ACTIVATE: purane caches saaf
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== CACHE).map((n) => caches.delete(n)))
    ).then(() => self.clients.claim())         // abhi khule pages ko bhi control do
  );
});

// 3) FETCH: har request par
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;            // sirf GET
  if (new URL(req.url).origin !== self.location.origin) return;  // sirf apni site

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;                                     // cache first
      return fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match("/offline.html"));           // offline fallback
    })
  );
});`, note:`Lifecycle yaad rakho: **install** (precache) → **activate** (purane cache saaf) → **fetch** (har request). Aur [[sw.js]] ko HTTP-cache mat karne do, warna update nahi aayega.`},
  mistakes:[
    `Update na aane par ulajhna: [[sw.js]] ko lambi cache-expiry ke saath serve karna, ya naye SW ke "waiting" me atke rehne ko na samajhna. [[sw.js]] par [[Cache-Control: no-cache]], aur [[skipWaiting()]] + [[clients.claim()]] ya "refresh karo" ka button. DevTools me "Update on reload" lagao.`,
    `Har request (POST, doosri site, personal API) ko cache kar dena. Purana/galat data ya private jaankari phans jati hai. [[fetch]] me sirf **GET** aur **apni origin** ki static cheezein cache karo, aur [[install]]/[[activate]] me [[event.waitUntil]] lagao taaki kaam beech me na kate.`],
  quiz:[
    {q:`Service Worker ke lifecycle ke teen charan kaun se hain aur har ek me kya karte hain?`, a:`**install:** zaroori files precache. **activate:** purane caches saaf (aur [[clients.claim()]]). **fetch:** har network request par tay karna ki cache se do, network se laao ya offline page. Beech me naya SW "waiting" me ruk sakta hai.`},
    {q:`Service Worker aur Web Worker me kya farak hai, aur PWA ke 3 hisse?`, a:`Web Worker **bhaari calculation** ke liye hai (page se baat). Service Worker **network ke beech ka proxy** hai (offline, push), events par chalta hai. PWA = **HTTPS + Web App Manifest + Service Worker**.`}],
  recap:`Service Worker = browser me network ke beech ka programmable proxy (HTTPS, no DOM, scope, event-driven). register → install (precache, waitUntil) → waiting/activate (purane cache saaf, claim) → fetch (respondWith + cache strategies, offline fallback). Update me sw.js ko HTTP-cache nahi; skipWaiting. PWA = HTTPS + manifest + SW. Workbox.`,
  can:[`Service Worker register karke install/activate/fetch ka chhota offline-first setup likh sakte ho`, `Lifecycle, scope aur update ke jaal samjha sakte ho`, `PWA ke teen hisse aur Service vs Web Worker ka farak bata sakte ho`] },

{ i:11, slug:'performance-api', icon:'activity', title:'Performance API — performance.now(), performance.mark(), PerformanceObserver',
  hook:`Tum **100 metre ki daud** me hissa lete ho. Coach **stopwatch** se tumhara time naapta hai: "12.34 second." Phir wo **alag-alag hisse** bhi naapta hai: "pehle 30 metre me 4.5 s, beech me 5 s." Isse pata chalta hai ki **kaun si jagah par dheere ho**, aur tum sudhaar kar sakte ho. Website ke liye bhi **"bina naape sudhaar nahi ho sakta"**. **Performance API** browser ka diya hua **bahut baareek stopwatch** hai: tum apne code ka time naap sakte ho (**performance.now**), kisi hisse ko **mark/measure** kar sakte ho, aur browser ke apne **asli numbers** (page kitne ms me load hua, sabse bada hissa kab dikha, kisi click ka jawab kitne ms me aaya) **PerformanceObserver** se sun sakte ho. Ye **Core Web Vitals** (Google ki website sehat ke number) ki bhi neev hai.`,
  points:[
    `**Naapna kyun zaroori:** "mera page dheere hai" sirf ehsaas hota hai. **Pehle naapo, phir sudharo.** Bina naape optimize karne se kai baar galat cheez par mehnat lagti hai. Performance API **code ka waqt**, **page load ke steps** aur **user-experience ke numbers** dene ka standard tareeka hai.`,
    `**[[performance.now()]] — baareek stopwatch:** **milliseconds** me ek **bahut sahi (decimal wala)** time lautata hai, jo **page khulne ke waqt (time origin)** se gina jata hai. Do baar chalao aur **ghatao**: [[const t0 = performance.now(); kaam(); const ms = performance.now() - t0;]]. **[[Date.now()]] se behtar** kyunki ye (1) zyada sahi, (2) **monotonic** (ghadi badalne par bhi peechhe nahi jata). Security ke liye browsers precision **thodi kam (coarsen)** kar dete hain — isliye bahut chhote (microsecond) naap par bharosa mat karo, kai baar chalake **average** lo.`,
    `**[[console.time]] aur [[performance.mark]]/[[measure]]:** [[console.time("label")]] / [[console.timeEnd("label")]] — console me turant time (debug ke liye). **[[performance.mark("start")]]** — ek **naam wala nishaan** us waqt par. **[[performance.measure("kaam", "start", "end")]]** — do marks ke beech ka time (ek **entry** banata hai). Phir [[performance.getEntriesByName("kaam")[0].duration]] se padho. [[performance.clearMarks()]] / [[clearMeasures()]] se saaf. Fayda: ye naap **DevTools ke Performance tab ke Timings track me bhi dikhte hain**.`,
    `**Entries (naap ki list):** browser apne aap bhi kai naap rakhta hai: [[performance.getEntries()]] (sab), [[getEntriesByType("resource")]] (har file/image/API ka load time — **Resource Timing**), [[getEntriesByType("navigation")]] (page load ke steps — **Navigation Timing**: [[domContentLoadedEventEnd]], [[loadEventEnd]], [[responseStart]] (TTFB)), [[getEntriesByType("paint")]] (**first-paint**, **first-contentful-paint**), [[getEntriesByType("mark")]]/[["measure"]]. Purana [[performance.timing]] **deprecated** hai.`,
    `**[[PerformanceObserver]] — jab naap bane tab batao:** MutationObserver jaisa pattern: [[const po = new PerformanceObserver((list) => { for (const entry of list.getEntries()) {...} }); po.observe({ type: "largest-contentful-paint", buffered: true });]]. **[[type]]** wale options: [[largest-contentful-paint]], [[layout-shift]], [[longtask]], [[paint]], [[resource]], [[navigation]], [[mark]], [[measure]], [[event]] (interaction). **[[buffered: true]]** — jo naap **pehle ho chuke** wo bhi do. Band: [[po.disconnect()]]. Kaun sa type browser me chalta hai: [[PerformanceObserver.supportedEntryTypes]].`,
    `**Core Web Vitals (user ke mahatvapurn 3 number):** **LCP (Largest Contentful Paint)** — sabse bada hissa (hero image/heading) kab dikha (**achha: 2.5 s se kam**). **CLS (Cumulative Layout Shift)** — page ke hisse kitna **kud/khisak** gaye (**achha: 0.1 se kam**) — images ko [[width]]/[[height]] na dene se badhta hai. **INP (Interaction to Next Paint)** — click/tap ke baad screen kitni jaldi badli (**achha: 200 ms se kam**; purana FID iski jagah aaya). Ye **Google Search ranking** me bhi gine jaate hain. Numbers badal sakte hain — web.dev par **verify karo**.`,
    `**Long tasks aur jank pakadna:** [[observe({ type: "longtask" })]] 50 ms se lambe kaam batata hai (main thread jam hone ke saboot) — aise kaam ko Web Worker/tukdon me todna (pichhle topics). **Real users ka data (RUM):** apne users ke browsers me ye numbers jama karke server bhejo ([[navigator.sendBeacon(url, data)]] page band hote waqt bhi bhej deta hai) — tumhari apni laptop ka naap sabka haal nahi batata.`,
    `**Tools aur savdhaniyan:** **Lighthouse** (DevTools me, ek-click audit), **DevTools Performance tab** (frames, long tasks), **PageSpeed Insights / web-vitals library** (LCP/CLS/INP asaani se). **Jaal:** (1) **Naap khud kaam badhata hai** — bahut zyada [[mark]] production me mat chhodo. (2) Ek baar ka naap bharose ke layak nahi — kai baar chalake median lo (cache, CPU ka asar). (3) Dev machine tez hoti hai — **dheere phone/slow network** par bhi dekho (DevTools throttling). (4) [[performance.memory]] non-standard hai (sirf Chrome) — pakka bharosa mat. (5) Cross-origin resources ke detailed timing ke liye server par [[Timing-Allow-Origin]] header chahiye.`],
  code:{demo:false, src:`// 1) simple stopwatch: performance.now()
function slowSum(n) { let s = 0; for (let i = 0; i < n; i++) s += i; return s; }

const t0 = performance.now();
slowSum(5000000);
const ms = performance.now() - t0;
console.log("time:", ms.toFixed(2), "ms");        // jaise "time: 8.40 ms" (har baar thoda alag)

// 2) mark aur measure: kaam ke hisse ka naap (DevTools Timings me bhi dikhega)
performance.mark("filter-start");
const data = Array.from({ length: 200000 }, (_, i) => i).filter((x) => x % 3 === 0);
performance.mark("filter-end");

performance.measure("filter-kaam", "filter-start", "filter-end");
const m = performance.getEntriesByName("filter-kaam")[0];
console.log(m.name, m.duration.toFixed(2), "ms");
performance.clearMarks();
performance.clearMeasures();

// 3) page load ke asli numbers (navigation timing)
const nav = performance.getEntriesByType("navigation")[0];
console.log("TTFB:", Math.round(nav.responseStart), "ms");
console.log("DOM ready:", Math.round(nav.domContentLoadedEventEnd), "ms");

// 4) PerformanceObserver: LCP aur long tasks (buffered: pehle ke bhi do)
new PerformanceObserver((list) => {
  const entries = list.getEntries();
  const last = entries[entries.length - 1];            // sabse naya LCP candidate
  console.log("LCP:", Math.round(last.startTime), "ms", last.element);
}).observe({ type: "largest-contentful-paint", buffered: true });

new PerformanceObserver((list) => {
  list.getEntries().forEach((e) => console.log("lamba kaam:", Math.round(e.duration), "ms"));
}).observe({ type: "longtask", buffered: true });

// 5) kaun se types support hain
console.log(PerformanceObserver.supportedEntryTypes);   // ["longtask", "paint", ...]`, note:`Naap ek baar ka nahi — kai baar chalake dekho. [[performance.now()]] [[Date.now()]] se zyada sahi aur monotonic hai.`},
  mistakes:[
    `Do kaamo ka time [[Date.now()]] se naapna aur ek hi baar chalake faisla lena. [[Date.now()]] kam sahi hai (ghadi badal sakti hai), aur ek baar ka naap cache/CPU se badal jata hai. [[performance.now()]] use karo, kai baar chalao aur median/average lo.`,
    `Sirf apni tez laptop par naapna aur sochna "site tez hai". Asli users dheere phone aur slow network par hain. DevTools me throttling lagao, Lighthouse chalao aur real users ke numbers ([[PerformanceObserver]] + [[sendBeacon]]) jama karo. Aur [[observe]] me [[buffered: true]] bhoolna (pehle ke naap chhoot jate hain).`],
  quiz:[
    {q:`[[performance.now()]] [[Date.now()]] se behtar kyun hai?`, a:`Zyada sahi (decimal ms) aur **monotonic** (system ghadi badalne par bhi peechhe nahi jata); page ke time-origin se gina jata hai. (Security ke liye precision thodi kam hoti hai — kai baar chalake average lo.)`},
    {q:`[[mark]]/[[measure]] aur [[PerformanceObserver]] kya karte hain, aur Core Web Vitals ke 3 naam batao.`, a:`[[mark]] nishaan lagata, [[measure]] do nishaanon ka time deta hai. [[PerformanceObserver]] browser ke naap ([[largest-contentful-paint]], [[layout-shift]], [[longtask]]) bante hi batata hai. Core Web Vitals: **LCP, CLS, INP**.`}],
  recap:`Pehle naapo. performance.now() baareek monotonic stopwatch; mark/measure se hisse ka time (DevTools me dikhta); getEntriesByType (navigation, resource, paint); PerformanceObserver.observe({ type, buffered }) (LCP, layout-shift, longtask). Core Web Vitals: LCP, CLS, INP. Kai baar naapo, dheere device/network par bhi; real users ka data.`,
  can:[`[[performance.now()]] aur [[mark]]/[[measure]] se code ka time naap sakte ho`, `[[PerformanceObserver]] se LCP/long task jaise asli naap sun sakte ho`, `Core Web Vitals (LCP, CLS, INP) aur naap ke jaal bata sakte ho`] },
];

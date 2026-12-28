// Stage 1.1 · Chapter c1-1-2 (Accessibility) · topics 0-11
module.exports = [
{ i:0, slug:'why-accessibility', icon:'heart', title:'Why accessibility?',
  hook:`Socho ek **dukaan** jiski seedhiyaan hi seedhiyaan hain, ramp nahi. Wheelchair wala ya buzurg dadaji andar nahi aa sakte. Website bhi aisi ho sakti hai — jise sab use na kar sakein. Accessibility ka matlab: **darwaza sabke liye khula**.`,
  points:[
    `India me crore se zyada log kisi na kisi disability ke saath jeete hain — nabeena, kam sunne wale, haath na chalne wale, rang-andhta (color blindness).`,
    `Ye sirf disability nahi: dhoop me phone, toota haath, slow internet, dadi ka bada font — **sabko faayda**.`,
    `**Kaanooni:** kai deshon me (ADA, EU) ye zaroori hai; India ka RPwD Act bhi digital access ki baat karta hai. **SEO:** Google bhi semantic, alt-text wale page pasand karta hai.`,
    `Standard: **WCAG 2.1** — chaar usool (POUR): **P**erceivable (dikhe/sune), **O**perable (chala sakein), **U**nderstandable (samajh aaye), **R**obust (har tool par chale).`],
  code:{demo:false, src:`<!-- Accessible hone ka sabse sasta tareeka: sahi HTML -->
<button>Kharido</button>          <!-- keyboard + screen reader free -->
<div onclick="buy()">Kharido</div> <!-- ye dono nahi dega -->`},
  mistakes:[`"Hamare users me koi disabled nahi" soch lena.`, `Accessibility ko last me jodna — shuru se banana sasta padta hai.`],
  quiz:[{q:`WCAG ke 4 usool (POUR) ke naam batao.`, a:`Perceivable, Operable, Understandable, Robust.`}],
  recap:`Accessible = sabke liye kaam karne wali site. Sahi HTML = aadhi jang jeet li.`,
  can:[`Accessibility kyun zaroori hai, 3 wajah ke saath bata sakte ho`] },

{ i:1, slug:'aria-roles', icon:'shield', title:'ARIA roles',
  hook:`Natak me ek actor **raja ka role** nibhata hai — asli me wo raja nahi hota, par sab ko lagta hai ki wahi raja hai. ARIA [[role]] ek [[<div>]] ko bolta hai: "Tum screen reader ke liye ek **button** ho." Par yaad rakho: asli button ho to natak ki zaroorat hi nahi!`,
  points:[
    `**ARIA ka pehla niyam:** agar sahi HTML tag maujood hai ([[button]], [[nav]]), to ARIA mat lagao.`,
    `[[role="button"]] — div ko button bana diya (par keyboard Enter/Space aapko khud likhna padega!).`,
    `[[role="dialog"]] — popup box. [[role="alert"]] — zaroori sandesh, screen reader turant bol dega.`,
    `[[role="navigation"]] — menu ka group (aaj [[<nav>]] ye khud hai).`],
  code:{demo:false, src:`<!-- Achha: asli tag -->
<button>Save</button>

<!-- Sirf jab zaroori ho -->
<div role="alert">Aapka form save ho gaya</div>
<div role="dialog" aria-modal="true" aria-labelledby="t">
  <h2 id="t">Pakka delete karein?</h2>
</div>`},
  mistakes:[`Asli [[button]] ki jagah [[div role="button"]] lagana.`, `Role laga diya par keyboard support nahi diya — role sirf label hai, kaam nahi.`],
  quiz:[{q:`ARIA ka pehla niyam kya hai?`, a:`Jab native HTML tag mil sakta ho to ARIA mat use karo.`}],
  recap:`ARIA = naam-patti. Kaam (keyboard) tumhe khud karna hota hai.`,
  can:[`Kab ARIA role chahiye, kab nahi — bata sakte ho`] },

{ i:2, slug:'aria-attributes', icon:'sliders', title:'ARIA attributes',
  hook:`Role batata hai "tum kya ho". **ARIA attributes** batate hain "tumhari **halat** kya hai" — jaise bijli ke board par **ON/OFF** ka laal-hara bulb. Dropdown khula hai ya band? Popup chhupa hai? Ye sab screen reader ko attributes se pata chalta hai.`,
  points:[
    `[[aria-label]] — jab text dikhta nahi (sirf icon) tab naam: [[<button aria-label="Band karo">X</button>]].`,
    `[[aria-labelledby="id"]] — kisi doosre element ke text ko naam banao. [[aria-describedby]] — extra madad ka text.`,
    `[[aria-hidden="true"]] — screen reader se chhupao (sajawati icon). **Focus hone wale element par kabhi nahi!**`,
    `[[aria-expanded="true/false"]] — menu khula/band. [[aria-live="polite"]] — jo text badle use bol do (jaise "3 items cart me").`],
  code:{demo:true, src:`<button aria-label="Menu kholo" aria-expanded="false" id="m">Menu</button>
<p aria-live="polite" id="s">Cart: 0 items</p>
<button id="add">Add karo</button>
<script>
// (Preview me JS band hai; asli page me aise chalega)
</script>`, note:`Preview me sirf dikhta hai; asli kaam me JS [[aria-expanded]] ko true/false badalta hai.`},
  mistakes:[`Icon button ko bina [[aria-label]] chhodna — screen reader bolta hai "button" bas.`, `[[aria-expanded]] ko JS se update karna bhool jaana.`],
  quiz:[{q:`Sirf "X" (cross) icon wale button ko naam kaise doge?`, a:`[[aria-label="Band karo"]] lagakar.`}],
  recap:`Label = naam, expanded = khula/band, live = badalte sandesh, hidden = chhupao.`,
  can:[`Icon button aur toggle menu ko accessible bana sakte ho`] },

{ i:3, slug:'keyboard-navigation', icon:'keyboard', title:'Keyboard navigation & focus',
  hook:`Kayi log **mouse use hi nahi kar sakte** — wo sirf **Tab** key se chalte hain, jaise train me ek dibbe se doosre dibbe jaana. Tab dabane par "focus" agle button/link par jaata hai. Agar kisi cheez tak Tab pahunchta hi nahi, to wo cheez unke liye hai hi nahi.`,
  points:[
    `**Tab** = aage, **Shift+Tab** = peeche, **Enter/Space** = button dabao, **Esc** = popup band.`,
    `Asli [[button]], [[a]], [[input]] me ye sab free hai. [[div]] me nahi.`,
    `[[tabindex="0"]] — normal order me shamil karo. [[tabindex="-1"]] — Tab se nahi, par code se focus de sakte ho. **Positive number kabhi nahi.**`,
    `**Focus trap (modal):** popup khulne par Tab sirf popup ke andar ghume; Esc par band ho aur focus wapas us button par jaaye jisne popup kholi thi.`],
  code:{demo:false, src:`const modal = document.querySelector("#modal");
const opener = document.querySelector("#open");

function open() {
  modal.hidden = false;
  modal.querySelector("button").focus();   // focus andar bhejo
}
modal.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { modal.hidden = true; opener.focus(); } // wapas
});`},
  mistakes:[`[[div onclick]] banana jise Tab se reach hi nahi kar sakte.`, `Modal band hone par focus kho dena (user page ke top par pahunch jaata hai).`],
  quiz:[{q:`Modal band hone par focus kahan jaana chahiye?`, a:`Us button par jisne modal kholi thi.`}],
  recap:`Har kaam sirf keyboard se ho sake. Test: mouse hata ke Tab dabao!`,
  can:[`Apni page ko sirf keyboard se test kar sakte ho`] },

{ i:4, slug:'focus-styles', icon:'scan', title:'Focus styles — :focus-visible',
  hook:`Andheri raat me **torch ki roshni** dikhati hai ki tum kahan ho. Focus ring (neela/kaala dabba jo Tab dabane par dikhta hai) wahi torch hai. Kuch designers use "bhadda dikhta hai" bolkar hata dete hain — matlab keyboard user andhere me chhod diya gaya!`,
  points:[
    `**Kabhi mat likho:** [[outline: none]] — jab tak uske badle koi aur saaf nishaan na do.`,
    `[[:focus-visible]] — ring sirf tab dikhao jab keyboard se focus aaye (mouse click par nahi). Best of both worlds.`,
    `Achha ring: 2-3px, saaf rang, background se contrast, aur [[outline-offset]] se thoda gap.`],
  code:{demo:true, src:`<style>
  .btn { padding:10px 16px; border:0; background:#3de8b0; border-radius:8px }
  .btn:focus-visible { outline:3px solid #5b21b6; outline-offset:3px }
</style>
<button class="btn">Tab dabao mujhe</button>
<a href="#" class="btn" style="display:inline-block">Ya mujhe</a>`, note:`Preview ke andar click karo, phir Tab dabao — ring dikhegi.`},
  mistakes:[`Reset CSS me [[*{outline:0}]] likh dena.`, `Ring ka rang background jaisa rakhna (dikhta hi nahi).`],
  quiz:[{q:`[[:focus]] aur [[:focus-visible]] me kya fark hai?`, a:`[[:focus-visible]] sirf keyboard focus par dikhta hai, mouse click par nahi.`}],
  recap:`Outline mat hatao; sundar aur saaf ring banao.`,
  can:[`Custom, sundar focus ring bana sakte ho`] },

{ i:5, slug:'color-contrast', icon:'contrast', title:'Color contrast (WCAG AA / AAA)',
  hook:`Safed deewar par **halka peela** likh do to padhna mushkil. Dhoop me phone chalate waqt ye aur mushkil. **Contrast** matlab text aur background ke beech ka **fark**. Jitna zyada fark, utna aasaan padhna.`,
  points:[
    `**AA (minimum):** normal text par **4.5 : 1**. Bada text (18px bold ya 24px+) par 3 : 1.`,
    `**AAA (best):** normal text par **7 : 1**.`,
    `Kaise check karein: **WebAIM Contrast Checker** ya browser DevTools me color picker (AA/AAA ka tick dikhata hai).`,
    `Sirf rang se matlab mat batao (laal = galat, hara = sahi) — rang-andh log farak nahi dekhte. Saath me **icon ya text** do "Galat".`],
  code:{demo:true, src:`<p style="background:#fff;color:#bbb;padding:8px">(Galat) Halka grey — padhna mushkil (≈1.9:1)</p>
<p style="background:#fff;color:#595959;padding:8px">(Sahi) Gehra grey — AA pass (≈7:1)</p>
<p style="color:#c00">Galat (rang + text dono)</p>`},
  mistakes:[`Placeholder/disabled text ko bahut halka kar dena.`, `Sirf apni sunder screen par check karna, dhoop me nahi.`],
  quiz:[{q:`Normal text par AA ka minimum contrast ratio kitna hai?`, a:`4.5 : 1.`}],
  recap:`4.5:1 ya usse zyada. Rang ke saath saath icon/text bhi do.`,
  can:[`Kisi bhi rang-jodi ko tool se pass/fail check kar sakte ho`] },

{ i:6, slug:'skip-links-landmarks-headings', icon:'map', title:'Skip links, landmarks, heading structure',
  hook:`Metro station par **board** lage hote hain: "Gate 1", "Platform 2", "Exit". Screen reader user bhi page par **board padhkar** seedha jagah pahunchta hai — landmarks (nav, main) aur headings uske board hain. **Skip link** ek shortcut gate hai: "Menu chhodo, seedha main content par jao".`,
  points:[
    `**Skip link:** page ka sabse pehla link: [[<a href="#main" class="skip">Content par jao</a>]]. Normal me chhupa, Tab dabane par dikhe.`,
    `**Landmarks:** [[header]], [[nav]], [[main]], [[footer]], [[aside]] — screen reader ek key se inke beech kood sakta hai. Do [[nav]] ho to [[aria-label]] se naam do.`,
    `**Headings:** ek [[h1]], phir logical order. Screen reader users aksar sirf headings ki list padhkar page samajhte hain.`],
  code:{demo:false, src:`<a href="#main" class="skip">Seedha content par jao</a>
<header>...</header>
<nav aria-label="Mukhya menu">...</nav>
<main id="main" tabindex="-1">
  <h1>Page title</h1>
</main>

/* CSS */
.skip { position:absolute; left:-9999px }
.skip:focus { left:8px; top:8px; background:#fff; padding:8px }`},
  mistakes:[`Skip link ko [[display:none]] kar dena (tab me bhi nahi aata).`, `Heading ka istemal sirf bada font dikhane ke liye.`],
  quiz:[{q:`Skip link ka kya faayda hai?`, a:`Keyboard user ko har page par 20 menu links se guzre bina seedha main content par le jaata hai.`}],
  recap:`Skip link + landmarks + headings = page ka map.`,
  can:[`Ek page me skip link aur sahi landmarks laga sakte ho`] },

{ i:7, slug:'alt-text-best-practices', icon:'volume', title:'Alt text best practices',
  hook:`Radio par cricket commentary sunte ho na? Commentator **ye nahi kehta** "ek aadmi ne ek ball ko ek bat se maara". Wo **matlab** batata hai: "Kohli ka shaandaar cover drive, chauka!" Alt text bhi aisa — **photo kaisi dikhti hai** nahi, **kyun hai** wo batao.`,
  points:[
    `**Informative photo:** chhota, matlab wala: [[alt="Kohli cover drive maarte hue"]]. "Image of..." / "Photo of..." mat likho (screen reader khud "image" bolta hai).`,
    `**Sirf sajawat (decorative):** [[alt=""]] — khaali. Screen reader use chhod dega. (Alt hi na likhna galat hai.)`,
    `**Link/button me image:** alt me **kaam** likho ("Home par jao"), photo ka vivaran nahi.`,
    `**Complex image (chart/infographic):** chhota alt + paas me lamba vivaran ([[figcaption]] ya alag text).`],
  code:{demo:false, src:`<img src="kohli.jpg" alt="Kohli cover drive maarte hue">
<img src="line.svg" alt="">                     <!-- sirf sajawat -->
<a href="/"><img src="logo.png" alt="Coodley home"></a>
<figure>
  <img src="sales.png" alt="Saal bhar ki sales ka line chart">
  <figcaption>Sales Jan se Dec tak 3x badhi; sabse zyada Nov me.</figcaption>
</figure>`},
  mistakes:[`[[alt="photo"]] ya filename likhna.`, `Decorative image me bhi lamba alt likh dena (shor).`],
  quiz:[{q:`Sirf sajawati line ke liye alt kaisa hona chahiye?`, a:`Khaali: [[alt=""]].`}],
  recap:`Matlab batao, shakal nahi. Sajawat = khaali alt.`,
  can:[`Teen tarah ki images ke liye sahi alt likh sakte ho`] },

{ i:8, slug:'screen-reader-testing', icon:'headphones', title:'Screen reader testing basics',
  hook:`Khaana bana ke khud nahi chakhoge to kaise pata chalega namak kitna hai? Site bana ke **screen reader se khud sun kar** dekho. 10 minute ka test bhi aankhein khol deta hai.`,
  points:[
    `**NVDA** (Windows, free), **VoiceOver** (Mac/iPhone, built-in), **TalkBack** (Android, built-in), **JAWS** (Windows, paid).`,
    `**Mac VoiceOver:** [[Cmd + F5]] se on. Aage: [[Ctrl+Option + →]]. Headings list: [[Ctrl+Option+U]]. Band karne ke liye phir [[Cmd+F5]].`,
    `**NVDA:** [[Ctrl+Alt+N]] se shuru; [[H]] key = agla heading, [[D]] = agla landmark, [[Tab]] = agla link/button, [[Insert+Space]] browse/focus mode.`,
    `**Kya sunna hai:** Kya har button ka naam hai? Images ka alt thik hai? Heading order samajh aata hai? Form ke label bol rahe hain?`,
    `Chhota test: **screen band karke** (aankh band) apna login form bharne ki koshish karo.`],
  code:{demo:false, src:`Quick checklist (sunte hue ye puchho):
1. Page ka title/pehla heading kya bola?
2. Menu ke buttons ke naam bole ("Button" akela to nahi?)
3. Form me har field ka label bola?
4. Error aane par screen reader ne bola?
5. Popup khulne par focus andar gaya?`},
  mistakes:[`Sirf automatic tool (Lighthouse) par bharosa — wo sirf ~30-40% issues pakadta hai.`, `Screen reader ke shortcuts bina padhe sunna shuru kar dena.`],
  quiz:[{q:`Bina kharche ke Windows aur Mac par kaun se screen reader milte hain?`, a:`Windows: NVDA (free); Mac/iPhone: VoiceOver (built-in).`}],
  recap:`Tool + khud ka kaan = sachha accessibility test.`,
  can:[`VoiceOver ya NVDA se apna page test kar sakte ho`] },

{ i:9, slug:'accessible-forms', icon:'clipboard', title:'Accessible forms',
  hook:`Bank me counter par **clerk** poochta hai: "Naam?" — saaf sawal, ek-ek karke. Agar wo bas ek peele purje par sab bol ke gayab ho jaye to kaise bharoge? Accessible form wahi **saaf clerk** hai: har sawal ka label, galti ka saaf sandesh.`,
  points:[
    `**Visible label** har field ka: [[<label for>]]. Placeholder label nahi hai (type karte hi gayab).`,
    `**Required** ko text me batao: "Email (zaroori)" — sirf laal * kaafi nahi. [[required]] + [[aria-required]] (native me [[required]] hi kaafi).`,
    `**Error:** field ke paas saaf text ("Email me @ chahiye"), [[aria-invalid="true"]], aur [[aria-describedby]] se error ko field se jodo. Sirf laal border nahi.`,
    `Related options ko [[fieldset]] + [[legend]] me daalo (radio group).`],
  code:{demo:true, src:`<label for="e">Email (zaroori)</label><br>
<input id="e" type="email" required aria-invalid="true" aria-describedby="e-err">
<p id="e-err" style="color:#b00020">Dhyan do: Email me @ hona chahiye, jaise ravi@mail.com</p>
<fieldset><legend>Delivery</legend>
  <label><input type="radio" name="d"> Ghar</label>
  <label><input type="radio" name="d"> Office</label>
</fieldset>`},
  mistakes:[`Sirf [[placeholder]] ko label banana.`, `Error sirf laal rang se dikhana.`],
  quiz:[{q:`Error message ko input se kaise jodte hain taaki screen reader padhe?`, a:`[[aria-describedby]] se error ke [[id]] ko point karke (aur [[aria-invalid="true"]] lagakar).`}],
  recap:`Label, saaf error text, group = accessible form.`,
  can:[`Login/signup form poori tarah accessible bana sakte ho`] },

{ i:10, slug:'prefers-reduced-motion', icon:'activity', title:'Motion sensitivity — prefers-reduced-motion',
  hook:`Kuch logon ko **jhoolte hue ya ghoomte hue** screen dekhne se chakkar aate hain (vestibular disorder), migraine ya mirgi (epilepsy) tak ho sakti hai. Aise users apne phone me **"Reduce Motion"** on kar dete hain. Tumhari site ko is **darkhwast ka samman** karna chahiye.`,
  points:[
    `CSS media query: [[@media (prefers-reduced-motion: reduce) { ... }]] — jab user ne motion kam karne ko kaha ho.`,
    `Andar kya karein: bade animations, parallax, auto-slides **band** ya halke kar do ([[animation:none]], [[transition:none]]).`,
    `JS me bhi check: [[window.matchMedia("(prefers-reduced-motion: reduce)").matches]].`,
    `Niyam: **3 baar se zyada ek second me chamakne wali cheez kabhi nahi** (flash = seizure ka khatra).`],
  code:{demo:true, src:`<style>
  .ball { width:30px;height:30px;border-radius:50%;background:#3de8b0;animation:hop 1s infinite }
  @keyframes hop { 50% { transform: translateY(-30px) } }
  @media (prefers-reduced-motion: reduce) { .ball { animation:none } }
</style>
<div class="ball"></div>
<p>System me "Reduce motion" on karo — gend ruk jayegi.</p>`},
  mistakes:[`Sirf apni machine par test karna.`, `Motion ko poori tarah hata dena jab wo zaroori ho — halka (fade) alternative do.`],
  quiz:[{q:`CSS me user ki "motion kam karo" setting kaise pakadte hain?`, a:`[[@media (prefers-reduced-motion: reduce)]].`}],
  recap:`User ki setting ka samman karo; animation optional rakho.`,
  can:[`Kisi bhi animation ke liye reduced-motion fallback likh sakte ho`] },

{ i:11, slug:'interview-accessible-dropdown', icon:'mic', title:'Interview: Custom dropdown accessible kaise banaoge?',
  hook:`Interviewer ye sawal isliye puchta hai ki tumne **sab kuch ek saath** samjha hai ya nahi: HTML, ARIA, keyboard, focus. Jawab ek **kahani** jaise do: pehle sabse aasaan tareeka, phir agar zaroori ho to custom.`,
  points:[
    `**Step 0 (sabse achha):** pehle poocho — kya native [[<select>]] kaam nahi karega? Agar chal sake to wahi use karo (sab free milta hai).`,
    `**Custom banana ho to:** trigger ek asli [[<button>]] ho, [[aria-haspopup="listbox"]] + [[aria-expanded]] true/false.`,
    `List: [[role="listbox"]], har item [[role="option"]] aur chuna hua [[aria-selected="true"]]. Naam: [[aria-labelledby]].`,
    `**Keyboard:** Enter/Space/↓ khole; ↑/↓ items ke beech; Home/End pehla-aakhri; Esc band + focus wapas button par; type karke search (type-ahead).`,
    `**Focus:** [[aria-activedescendant]] ya roving tabindex; baahar click par band; contrast + focus ring; test: VoiceOver/NVDA.`],
  code:{demo:false, src:`<button id="b" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="l b">Sheher chuno</button>
<ul role="listbox" id="list" tabindex="-1" hidden aria-labelledby="l">
  <li role="option" id="o1" aria-selected="true">Delhi</li>
  <li role="option" id="o2">Mumbai</li>
</ul>`, note:`Zubani jawab: "Pehle native select, warna WAI-ARIA listbox pattern: button + listbox + options, poora keyboard support aur screen reader test."`},
  mistakes:[`Seedha ARIA me kood jaana, native [[select]] ka zikr hi na karna.`, `Mouse-only dropdown (Esc/arrow keys nahi).`],
  quiz:[{q:`Is sawal ke jawab ki pehli line kya honi chahiye?`, a:`"Pehle dekhunga ki native [[select]] chal sakta hai — warna custom listbox pattern."`}],
  recap:`Native first → ARIA listbox → keyboard → focus → test. Ye 5 words yaad rakho.`,
  can:[`Interview me is sawal ka 2-minute ka confident jawab de sakte ho`] },
];

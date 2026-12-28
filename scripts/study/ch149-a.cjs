// Stage 1.2 · Chapter c1-2-6 (CSS bilkul shuru se) · topics 0-6
module.exports = [
{ i:0, slug:'css-what-and-how-to-add', icon:'palette', title:'CSS kya hai aur HTML se jodne ke 3 tareeke',
  hook:`Ghar ban gaya (HTML), ab rang-rogan aur furniture ki jagah tay karni hai. Wahi kaam **CSS** ka hai.`,
  points:[
    `**CSS** = Cascading Style Sheets: page ka roop.`,
    `**External file** ([[style.css]]): sabse achha; ek file, kai pages.`,
    `**Jodne ko** [[<link rel="stylesheet" href="style.css">]] ko [[head]] me.`,
    `**Internal:** [[<style>]] tag, ek page ke liye.`,
    `**Inline:** [[style="..."]] attribute; kam se kam use.`,
    `**Takraav me** aam taur par inline bhaari padta hai.`,
    `**File na judi ho** to DevTools Network me 404 dekho.`,
    `**Pehla test:** [[body { background: yellow; }]] likh kar dekho judi ya nahi.`],
  code:{demo:false, src:`<!-- index.html -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>CSS jodna</title>
  <link rel="stylesheet" href="style.css">      <!-- 1. external -->
  <style> h2 { color: purple; } </style>        <!-- 2. internal -->
</head>
<body>
  <h1>Bahar ki file se rang</h1>
  <h2>Isi page ke style se</h2>
  <p style="color: brown;">Inline style</p>     <!-- 3. inline -->
</body>
</html>

/* style.css  (alag file, is me <style> tag NAHI likhte) */
h1 { color: teal; }
body { font-family: Arial, sans-serif; }`, note:`Upar do files dikhayi hain: [[index.html]] aur [[style.css]] ko ek hi folder me rakho.`},
  mistakes:[
    `[[.css]] file ke andar [[<style>]] tag likhna.`,
    `[[link]] me galat path ya [[rel="stylesheet"]] bhoolna.`],
  quiz:[
    {q:`Sabse achha tareeka aur kyun?`, a:`**External**: ek jagah badlo, sab pages badlein.`},
    {q:`[[link]] tag kahan?`, a:`[[head]] me.`}],
  recap:`External, internal, inline. External ko aadat banao.`,
  can:[`CSS file jod sakte ho.`, `Style na lagne par wajah jaanch sakte ho.`]},

{ i:1, slug:'css-syntax-basic-selectors', icon:'braces', title:'CSS ka syntax — selector, property, value aur class, id',
  hook:`Teacher kehti hai: "laal shirt wale bachche, khade ho jao." Pehle **kise** (selector), phir **kya karna hai** (property aur value).`,
  points:[
    `**Rule:** [[selector { property: value; }]].`,
    `**Element selector:** [[p]].`,
    `**Class:** [[.card]]; kai elements par.`,
    `**ID:** [[#menu]]; page me ek hi.`,
    `**Ek element par kai class:** [[class="card featured"]].`,
    `**Group:** [[h1, h2 { }]].`,
    `**Andar wala:** [[.card p]].`,
    `**Semicolon** har line ke baad.`,
    `**Comment:** [[/* ... */]].`,
    `**Zyadatar styling class se** karo.`],
  code:{demo:false, src:`<style>
  p        { color: #333; }              /* har paragraph */
  .note    { background: #fff6cc; }      /* class="note" wale */
  #title   { text-align: center; }       /* id="title" wala */
  h1, h2   { font-family: Georgia, serif; }
  .card p  { margin: 4px 0; }            /* card ke andar ke p */
</style>

<h1 id="title">Menu</h1>
<div class="card">
  <p>Chai</p>
  <p class="note">Aaj samosa free nahi hai</p>
</div>`, note:`Kai rules ek element par lag sakte hain; sab milkar uska roop banate hain.`},
  mistakes:[
    `CSS me class ke aage dot ya id ke aage [[#]] bhoolna.`,
    `HTML me [[class=".note"]] likhna; wahan dot nahi.`],
  quiz:[
    {q:`Class aur id me fark?`, a:`Class **kai** par, id **ek** par.`},
    {q:`[[.card p]] kise pakadta hai?`, a:`[[card]] ke **andar** ke paragraphs.`}],
  recap:`selector { property: value; } aur element, class, id.`,
  can:[`Sahi selector se element pakad sakte ho.`, `Saaf CSS rule likh sakte ho.`]},

{ i:2, slug:'css-first-styling-color-text', icon:'droplet', title:'Pehli sajawat — rang, font, size aur alignment',
  hook:`Shaadi ka card: rang, likhawat aur jagah badalte hi wahi shabd alag lagte hain.`,
  points:[
    `**[[color]]** text ka rang; **[[background-color]]** peeche ka.`,
    `**Rang:** naam, [[#0f766e]] ya [[rgb()]].`,
    `**[[font-family]]** ke aakhir me generic naam ([[sans-serif]]).`,
    `**[[font-size]]:** [[rem]] use karo; [[1rem]] aam taur par 16px.`,
    `**[[font-weight]]** mota; **[[line-height]] 1.5** padhna aasaan.`,
    `**[[text-align]]:** left, center, right.`,
    `**Padhne layak contrast** rakho.`,
    `**Do font aur teen-chaar rang** kaafi.`],
  code:{demo:false, src:`<style>
  body {
    font-family: system-ui, Arial, sans-serif;
    font-size: 1rem;
    line-height: 1.6;
    color: #1f2937;
    background-color: #f8fafc;
  }
  h1 { color: #0f766e; text-align: center; font-size: 2rem; }
  .price { font-weight: 700; color: rgb(180, 83, 9); }
  a { color: #1d4ed8; }
</style>

<h1>Sharma Dhaba</h1>
<p>Special thali <span class="price">Rs 120</span></p>
<a href="#">Poora menu dekho</a>`, note:`[[body]] par lagaya font aur rang andar ke zyadatar elements ko **virasat** me milta hai.`},
  mistakes:[
    `Halke peele par safed text jaisa kam contrast.`,
    `[[font-size]] me unit bhoolna ([[font-size: 18]]).`],
  quiz:[
    {q:`[[color]] aur [[background-color]]?`, a:`Text ka rang vs **peeche** ka rang.`},
    {q:`[[rem]] kiske hisaab se?`, a:`**Root** ([[html]]) ke font size ke.`}],
  recap:`color, background, font-family, size, line-height, align.`,
  can:[`Page ko padhne layak bana sakte ho.`, `Rang aur font sahi chun sakte ho.`]},

{ i:3, slug:'css-units-width-height-spacing', icon:'ruler', title:'Size aur jagah — px, %, rem, width, margin, padding',
  hook:`Kapda naapne ke liye inch bhi hota hai aur "mere haath jitna" bhi. CSS me bhi pakke aur tulna wale naap hain.`,
  points:[
    `**[[px]]** tay naap.`,
    `**[[%]]** parent ke hisaab se.`,
    `**[[rem]]** root font se; [[em]] apne font se.`,
    `**[[vw]] / [[vh]]** screen ke hisaab se.`,
    `**[[max-width]] + [[width: 100%]]** se chhoti screen par toot nahi.`,
    `**[[padding]]** andar ki jagah, **[[margin]]** bahar ki.`,
    `**[[margin: 0 auto]]** block ko beech me (width ho to).`,
    `**Text wale box** ki height fix mat karo.`,
    `Poora box model agle chapter me.`],
  code:{demo:false, src:`<style>
  * { box-sizing: border-box; }
  .page {
    width: 100%;
    max-width: 600px;     /* bade screen par bhi itna hi */
    margin: 0 auto;       /* beech me */
    padding: 1rem;        /* andar saans */
  }
  .box {
    border: 2px solid #0f766e;
    padding: 12px;
    margin-bottom: 16px;
  }
  .half { width: 50%; }
</style>

<div class="page">
  <div class="box">Poori chaudai</div>
  <div class="box half">Aadhi chaudai</div>
</div>`, note:`Browser window chhoti-badi karke dekho: [[max-width]] wala box sikudta hai.`},
  mistakes:[
    `Har cheez par tay [[width: 900px]].`,
    `Jagah ke liye [[<br>]] ki line lagana.`],
  quiz:[
    {q:`Andar ki jagah ke liye?`, a:`[[padding]].`},
    {q:`[[max-width]] kyun?`, a:`Badi screen par seema, chhoti par **sikud** jaaye.`}],
  recap:`px, %, rem, vw; padding andar, margin bahar; max-width.`,
  can:[`Sahi unit chun sakte ho.`, `Content ko beech me rakh sakte ho.`]},

{ i:4, slug:'css-debug-why-not-working', icon:'wrench', title:'"Meri CSS lag kyun nahi rahi" — DevTools se debugging',
  hook:`Bulb nahi jala to poora ghar nahi todte; switch, taar, bulb ek-ek jaanchte ho.`,
  points:[
    `**File save aur judi** hai?`,
    `**Selector** ki spelling; dot ya [[#]].`,
    `**Semicolon ya bracket** chhuta to aage ke rules bigadte hain.`,
    `**Inspect karo:** Styles panel me katee hui line matlab koi aur rule jeeta.`,
    `**Specificity:** id, class se aur class, element se bhaari.`,
    `**Barabar ho** to baad wala jeetta hai.`,
    `**Peeli chetavni** matlab galat value.`,
    `**[[!important]]** se jhagda mat suljhao.`,
    `**Cache:** hard refresh ([[Ctrl+Shift+R]]).`],
  code:{demo:false, src:`<style>
  #hero p   { color: red; }      /* id + element: sabse bhaari */
  .intro    { color: blue; }     /* class */
  p         { color: green; }    /* element */
  p         { colr: black; }     /* galat spelling: ignore */
</style>

<div id="hero">
  <p class="intro">Main kis rang ka hoon?</p>
</div>`, note:`Jawab: **red**. Inspect karke Styles panel me baaki rules kate hue dekho.`},
  mistakes:[
    `Har jagah [[!important]].`,
    `Bina inspect kiye code badalte rehna.`],
  quiz:[
    {q:`Katee hui property ka matlab?`, a:`Kisi **zyada bhaari ya baad wale** rule ne use haraya.`},
    {q:`Class vs element selector?`, a:`**Class** bhaari.`}],
  recap:`File, selector, syntax, specificity; DevTools se dekho.`,
  can:[`Style na lagne ki wajah dhoondh sakte ho.`, `Specificity ka saada niyam laga sakte ho.`]},

{ i:5, slug:'css-practice-profile-card', icon:'target', title:'Practice: profile card banao',
  hook:`Visiting card chhota hota hai par rang, jagah aur likhawat sab usme dikhta hai.`,
  points:[
    `**Card:** border, gol kone, padding.`,
    `**Photo** gol ([[border-radius: 50%]]).`,
    `**Beech me** [[margin: 0 auto]] aur [[text-align]].`,
    `**Halki chhaaya** [[box-shadow]].`,
    `**Button jaisa link**, hover par rang badle.`,
    `**Keyboard focus** dikhe ([[:focus-visible]]).`,
    `**Phone par** jaancho.`,
    `**Khud ke rang** se dobara banao.`],
  code:{demo:false, src:`<style>
  body { font-family: system-ui, sans-serif; background: #eef2f7; padding: 1rem; }
  .card {
    max-width: 280px; margin: 2rem auto; padding: 1.5rem;
    text-align: center; background: #fff; border-radius: 16px;
    box-shadow: 0 8px 24px rgb(0 0 0 / 0.1);
  }
  .card img { width: 96px; height: 96px; border-radius: 50%; object-fit: cover; }
  .btn {
    display: inline-block; padding: 8px 16px; border-radius: 8px;
    background: #0f766e; color: #fff; text-decoration: none;
  }
  .btn:hover { background: #115e59; }
  .btn:focus-visible { outline: 3px solid #f59e0b; }
</style>

<div class="card">
  <img src="asha.jpg" alt="Asha ki photo">
  <h2>Asha Sharma</h2>
  <p>Frontend seekh rahi hoon</p>
  <a class="btn" href="#">Contact</a>
</div>`, note:`Har property ko ek-ek karke hatao aur dekho kya badla; isi se seekhoge.`},
  mistakes:[
    `Hover hai par focus style nahi.`,
    `Image par tay width-height bina [[object-fit]]; photo khinch jaati hai.`],
  quiz:[
    {q:`Gol photo kaise?`, a:`Barabar width-height + [[border-radius: 50%]].`},
    {q:`[[object-fit: cover]]?`, a:`Photo **bina khiche** jagah bharti hai (thodi katti hai).`}],
  recap:`Card, radius, shadow, hover, focus.`,
  can:[`Saaf card design kar sakte ho.`, `Hover aur focus states jod sakte ho.`]},

{ i:6, slug:'css-learning-layout-roadmap', icon:'compass', title:'Aage ka raasta — box model, flexbox, grid kab seekhein',
  hook:`Cycle chalana aa gaya, ab traffic ke niyam. Har cheez ka apna samay hota hai.`,
  points:[
    `**Kram:** selectors aur text, phir **box model**.`,
    `**Display aur position** samjho.`,
    `**Flexbox:** ek line me (row ya column).`,
    `**Grid:** rows aur columns saath.`,
    `**Responsive:** media queries, mobile pehle.`,
    `**Tailwind/Sass** CSS pakki hone ke baad.`,
    `**Ratne ki zaroorat nahi**; MDN me dekhna aadat banao.`,
    `**Har chapter ke baad** ek chhota design copy karke banao.`],
  code:{demo:false, src:`<style>
  .row  { display: flex; gap: 12px; flex-wrap: wrap; }
  .grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); }
  .row div, .grid div { background: #ccfbf1; padding: 16px; border-radius: 8px; }
</style>

<h3>Flexbox ki jhalak</h3>
<div class="row"><div>Ek</div><div>Do</div><div>Teen</div></div>

<h3>Grid ki jhalak</h3>
<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>`, note:`Ye sirf jhalak hai; dono ke poore chapters isi course me hain.`},
  mistakes:[
    `Basics chhod kar seedha framework.`,
    `Layout ke liye har jagah [[position: absolute]].`],
  quiz:[
    {q:`Ek line me items?`, a:`**Flexbox**.`},
    {q:`Rows aur columns saath?`, a:`**Grid**.`}],
  recap:`Box model, display, flex, grid, responsive, phir tools.`,
  can:[`Apna CSS seekhne ka plan bana sakte ho.`, `Flex aur grid me chunav kar sakte ho.`]},
];

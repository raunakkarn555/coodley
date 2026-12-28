// Stage 1.1 · Chapter c1-1-4 (HTML bilkul shuru se) · topics 0-6
module.exports = [
{ i:0, slug:'web-how-it-works-beginner', icon:'globe', title:'Website kaise chalti hai — browser, server aur HTML, CSS, JS',
  hook:`Restaurant me tum order dete ho, waiter rasoi tak le jaata hai aur thali wapas laata hai. Web me **browser** tum ho, **server** rasoi, aur request-response wo waiter.`,
  points:[
    `**Browser** (Chrome, Firefox, Edge) wo app hai jo web page dikhata hai.`,
    `**Server** ek computer hai jo hamesha on rehta hai aur files bhejta hai.`,
    `**URL** pata hai: [[https://example.com/about]].`,
    `**Request** jaati hai, **response** me files aati hain.`,
    `**HTML** = dhancha (kya-kya hai).`,
    `**CSS** = sajawat (kaisa dikhta hai).`,
    `**JavaScript** = harkat (click par kya ho).`,
    `**Frontend** wo jo browser me chalta hai; **backend** wo jo server par.`,
    `HTML programming language nahi, **markup language** hai: cheezon par label lagati hai.`],
  code:{demo:false, src:`<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="UTF-8">
  <title>Teen dost</title>
  <style> h1 { color: green; } </style>        <!-- CSS: sajawat -->
</head>
<body>
  <h1>Namaste</h1>                             <!-- HTML: dhancha -->
  <button id="btn">Dabao</button>
  <script>
    document.getElementById('btn').onclick = function () {   // JS: harkat
      alert('Button dab gaya!');
    };
  </script>
</body>
</html>`, note:`Abhi har line samajhna zaroori nahi. Bas dekho ki teeno ka kaam alag hai.`},
  mistakes:[
    `HTML, CSS, JS ek saath ratne ki koshish; pehle HTML pakka karo.`,
    `Browser aur search engine (Google) ko ek samajhna.`],
  quiz:[
    {q:`Button ka rang badalna kiska kaam hai?`, a:`**CSS**.`},
    {q:`Server kya karta hai?`, a:`Browser ki request par **files ya data bhejta** hai.`}],
  recap:`Browser maangta hai, server deta hai. HTML dhancha, CSS roop, JS harkat.`,
  can:[`Website khulne ka safar apne shabdon me bata sakte ho.`, `HTML, CSS aur JS ka fark bata sakte ho.`]},

{ i:1, slug:'html-setup-first-page', icon:'monitor', title:'Setup aur pehla page — VS Code, file banana, browser me kholna',
  hook:`Padhai se pehle copy aur pen chahiye. Coding me copy hai **editor** aur jaanchne wala hai **browser**.`,
  points:[
    `**VS Code** install karo (muft). Notepad se bhi chalega, par editor madad karta hai.`,
    `**Folder banao** ([[meri-website]]) aur VS Code me File, Open Folder se kholo.`,
    `**Nayi file** ka naam [[index.html]]; aakhir me [[.html]] zaroori.`,
    `**[[!]] likhkar Tab** dabao: poora dhancha ban jaata hai.`,
    `**Save** karo: [[Ctrl+S]] (Mac par [[Cmd+S]]).`,
    `**File par double click** karo; browser me khul jaayegi.`,
    `**Badlav dekhne** ko save karke browser refresh ([[F5]]).`,
    `**Live Server** extension se save karte hi page khud refresh hota hai.`,
    `**Windows me** "File name extensions" chalu rakho, warna [[index.html.txt]] ban sakti hai.`,
    `**Phone par** ho to online editor (jaise CodePen) se shuru kar sakte ho.`],
  code:{demo:false, src:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Meri pehli website</title>
</head>
<body>
  <h1>Hello, main Asha hoon</h1>
  <p>Aaj maine apna pehla web page banaya.</p>
</body>
</html>`, note:`[[title]] browser ke tab me dikhta hai, page ke andar nahi. Page par wahi dikhta hai jo [[body]] me hai.`},
  mistakes:[
    `Save kiye bina refresh karna.`,
    `File ka naam [[.txt]] reh jaana.`],
  quiz:[
    {q:`Home page ki file ko aam taur par kya naam dete hain?`, a:`[[index.html]].`},
    {q:`Badlav browser me nahi dikha, pehle kya jaanchoge?`, a:`File **save** hui? Sahi file khuli hai? **Refresh** kiya?`}],
  recap:`Folder, index.html, save, browser, refresh. Live Server se aur aasaan.`,
  can:[`Apne computer par HTML file bana kar khol sakte ho.`, `Badlav karke turant dekh sakte ho.`]},

{ i:2, slug:'html-tags-elements-attributes', icon:'tag', title:'Tag, element, attribute aur nesting — HTML ka vyakaran',
  hook:`Dabbe ke andar dabba: sabse andar wala pehle band hota hai, phir bahar wala. HTML me tags bhi aise hi band hote hain.`,
  points:[
    `**Tag:** [[<p>]] kholta hai, [[</p>]] band karta hai.`,
    `**Element** = opening tag + content + closing tag.`,
    `**Kuch tags akele** hote hain: [[<img>]], [[<br>]], [[<input>]], [[<meta>]].`,
    `**Attribute** extra jankari hai: [[name="value"]], opening tag me.`,
    `**Nesting:** jo baad me khula, wo pehle band.`,
    `**Heading** [[<h1>]] se [[<h6>]]; page me ek mukhya [[<h1>]].`,
    `**Extra space aur nayi line** browser ek space maan leta hai.`,
    `**Comment:** [[<!-- yaad rakhne ki baat -->]].`,
    `**Indentation** se code padhna aasaan hota hai.`],
  code:{demo:false, src:`<h1>Mera tiffin menu</h1>

<p>Aaj ka <strong>special</strong>: <em>rajma chawal</em></p>

<!-- link: href attribute batata hai kahan jaana hai -->
<a href="https://example.com" target="_blank" rel="noopener">Poora menu</a>

<br>

<img src="thali.jpg" alt="Rajma chawal ki thali" width="300">`, note:`[[href]], [[src]], [[alt]] attributes hain. [[img]] ka closing tag nahi hota.`},
  mistakes:[
    `Ulta band karna: [[<b><i>x</b></i>]].`,
    `Closing tag bhoolna.`],
  quiz:[
    {q:`Attribute kahan likhte hain?`, a:`**Opening tag** me.`},
    {q:`Ek akela tag batao.`, a:`[[img]], [[br]] ya [[input]].`}],
  recap:`Tag kholo, content do, band karo. Attribute extra jankari. Nesting seedhi.`,
  can:[`Sahi nesting ke saath HTML likh sakte ho.`, `Tag, element aur attribute ka fark bata sakte ho.`]},

{ i:3, slug:'html-folders-file-paths', icon:'columns', title:'Folder aur file path — image aur page sahi jagah se jodna',
  hook:`Dost ko ghar ka pata galat doge to wo pahunchega nahi. Image na dikhne ki sabse badi wajah yahi galat pata hai.`,
  points:[
    `**Relative path** is file se shuru: [[images/photo.jpg]].`,
    `**[[../]]** matlab ek folder bahar.`,
    `**Absolute URL** poora pata: [[https://...]].`,
    `**Aage [[/]]** site ke root se; file double click karne par ye kaam nahi karta.`,
    `**Akshar mayne rakhte hain:** server par [[Photo.JPG]] aur [[photo.jpg]] alag.`,
    `**File naam** chhote akshar, space ki jagah [[-]].`,
    `**Apne computer ka path** ([[C:/Users/...]]) kabhi mat likho.`,
    `**Image na dikhe** to DevTools ke Network tab me 404 dekho.`],
  code:{demo:false, src:`<!--
meri-website/
  index.html
  about.html
  images/
    photo.jpg
  blog/
    post.html
-->

<!-- index.html se -->
<img src="images/photo.jpg" alt="Meri photo">
<a href="about.html">Mere baare me</a>
<a href="blog/post.html">Blog</a>

<!-- blog/post.html se (ek folder bahar aana padega) -->
<img src="../images/photo.jpg" alt="Meri photo">
<a href="../index.html">Ghar</a>`, note:`Path hamesha **us file se** socho jisme likh rahe ho.`},
  mistakes:[
    `Computer ka poora path likhna; doosre ke yahan image toot jaayegi.`,
    `Naam ke chhote-bade akshar mel na khana.`],
  quiz:[
    {q:`[[blog/post.html]] se root ki image tak kaise?`, a:`[[../images/photo.jpg]].`},
    {q:`Space wale file naam se bachna kyun?`, a:`URL me wo [[%20]] ban jaata hai aur galtiyan hoti hain.`}],
  recap:`Relative path current file se; ../ bahar; akshar ka dhyan.`,
  can:[`Kai pages aur images jod sakte ho.`, `Tooti image ki wajah dhoondh sakte ho.`]},

{ i:4, slug:'html-devtools-validate-errors', icon:'search', title:'DevTools aur validator — apni galti khud pakdo',
  hook:`Doctor andar dekhne ke liye X-ray karta hai. Web page ka X-ray **DevTools** hai.`,
  points:[
    `**Kholo:** [[F12]] ya right click, Inspect.`,
    `**Elements tab** me browser ka bana hua HTML dikhta hai.`,
    `**Wahin text badal kar** dekho; refresh par wapas ho jaata hai.`,
    `**Browser galti chhupa kar** page dikha deta hai, isliye jaanch zaroori.`,
    `**W3C validator** ([[validator.w3.org]]) galtiyan line ke saath batata hai.`,
    `**Phone view** ke liye device toolbar.`,
    `**Network tab** me jo file nahi mili wo laal.`,
    `**Kisi bhi website** ka structure dekh kar seekho (copy karke apna mat batao).`],
  code:{demo:false, src:`<!-- Isme 3 galtiyan hain, dhoondho -->
<h1>Meri list</h2>
<ul>
  <li>Doodh
  <li>Bread</li>
<img src="list.png">

<!-- Sahi:
<h1>Meri list</h1>
<ul>
  <li>Doodh</li>
  <li>Bread</li>
</ul>
<img src="list.png" alt="Kharidari ki list">
-->`, note:`Galtiyan: heading galat tag se band, [[ul]] band nahi, [[img]] me [[alt]] nahi. Pehla [[li]] band na karna HTML me chalta hai, par band karna saaf aadat hai.`},
  mistakes:[
    `"Page dikh raha hai to sab sahi" maan lena.`,
    `DevTools me kiye badlav ko file me save samajhna.`],
  quiz:[
    {q:`DevTools me badla text refresh ke baad?`, a:`**Wapas** purana.`},
    {q:`HTML ki jaanch kahan?`, a:`**W3C validator** me.`}],
  recap:`F12, Elements, Network, validator.`,
  can:[`Page ka structure inspect kar sakte ho.`, `Validator se galtiyan theek kar sakte ho.`]},

{ i:5, slug:'html-project-about-me-page', icon:'target', title:'Project: "Mere baare me" page — list, link, image, table ek saath',
  hook:`Alphabet seekhne ke baad pehla apna paragraph. Ab chhote tukdon se poora page banao.`,
  points:[
    `**Heading** me apna naam.`,
    `**Photo** sahi [[alt]] ke saath.`,
    `**Do section:** "Mere baare me" aur "Seekh raha hoon".`,
    `**List** me hobbies; **table** me timetable.`,
    `**Links** GitHub ya email ([[mailto:]]) par.`,
    `**[[header]], [[main]], [[footer]]** se hisse banao.`,
    `**Doosra page** banao aur link karo.`,
    `**Validator** se jaancho.`,
    `**Abhi CSS nahi**; pehle dhancha sahi.`],
  code:{demo:false, src:`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Asha — Mere baare me</title>
</head>
<body>
  <header>
    <h1>Asha Sharma</h1>
    <img src="images/asha.jpg" alt="Asha muskura rahi hai" width="160">
  </header>
  <main>
    <section>
      <h2>Mere baare me</h2>
      <p>Main web development seekh rahi hoon.</p>
      <ul><li>Cricket</li><li>Kitaabein</li></ul>
    </section>
    <section>
      <h2>Padhai ka time</h2>
      <table>
        <tr><th>Din</th><th>Topic</th></tr>
        <tr><td>Somvaar</td><td>HTML</td></tr>
        <tr><td>Mangalvaar</td><td>CSS</td></tr>
      </table>
    </section>
  </main>
  <footer><a href="mailto:asha@example.com">Email karo</a></footer>
</body>
</html>`, note:`Public page par apna phone number ya ghar ka pata mat daalo.`},
  mistakes:[
    `Sirf copy karna; apni jankari se khud likho.`,
    `Table se page ka layout banana; table sirf data ke liye.`],
  quiz:[
    {q:`Email wala link kaise?`, a:`[[href="mailto:..."]].`},
    {q:`Table kab?`, a:`Jab **rows aur columns wala data** ho.`}],
  recap:`Semantic hisse, image, list, table, link: poora page.`,
  can:[`Khud se ek poora HTML page bana sakte ho.`, `Sahi tag chun sakte ho.`]},

{ i:6, slug:'html-publish-website-online', icon:'mail', title:'Apni website internet par daalo — GitHub Pages ya Netlify',
  hook:`Painting almari me rakhoge to koi nahi dekhega; deewar par lagao. Hosting wahi deewar hai.`,
  points:[
    `**Hosting** = files ko aise server par rakhna jo sab khol sakein.`,
    `**[[index.html]]** folder ke root me ho.`,
    `**Netlify Drop:** folder kheench kar chhodo, link mil jaata hai.`,
    `**GitHub Pages:** public repo me files daalo, Settings, Pages, "Deploy from a branch".`,
    `**Link** banne me kuch minute lag sakte hain.`,
    `**Phone par** link khol kar jaancho.`,
    `**Image toote** to path aur akshar dekho.`,
    `**Public matlab sabke liye**; private jankari mat daalo.`],
  code:{demo:false, src:`# GitHub Pages ke liye (Git seekh chuke ho to)
git init
git add .
git commit -m "Meri pehli website"
git branch -M main
git remote add origin https://github.com/TUMHARA-NAAM/meri-website.git
git push -u origin main
# Phir GitHub: Settings > Pages > Deploy from a branch > main > /(root)`, note:`Git abhi nahi aata to GitHub ki website par "Upload files" se bhi files daal sakte ho.`},
  mistakes:[
    `[[index.html]] ko kisi andar ke folder me rakh dena.`,
    `Password ya private data upload karna.`],
  quiz:[
    {q:`Home page ki file ka naam?`, a:`[[index.html]].`},
    {q:`Computer par image dikhti hai, online nahi. Kyun?`, a:`Galat path ya **chhote-bade akshar** ka fark.`}],
  recap:`index.html root me, host karo, link jaancho.`,
  can:[`Apni site online daal kar link bhej sakte ho.`, `Deploy ke baad ki aam galti theek kar sakte ho.`]},
];

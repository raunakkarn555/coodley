// Stage 1.1 · Chapter c1-1-1 · topics 9-16
module.exports = [
{ i:9, slug:'tables', icon:'table', title:'Tables',
  hook:`School ki **result sheet** yaad karo: upar column ke naam (Subject, Marks), neeche har bachche ki row. Table sirf aisa hi data dikhane ke liye hai — **layout banane ke liye kabhi nahi**.`,
  points:[
    `[[<table>]] poori sheet. [[<tr>]] ek row. [[<td>]] ek khana. [[<th>]] heading wala khana.`,
    `[[<thead>]] (upar ki heading), [[<tbody>]] (asli data), [[<tfoot>]] (total).`,
    `[[scope="col"]] / [[scope="row"]] — screen reader ko batata hai ye heading column ki hai ya row ki.`,
    `[[<caption>]] — table ka title. [[colspan]] / [[rowspan]] — khana kai column/row tak failana.`],
  code:{demo:true, src:`<table border="1" cellpadding="6">
  <caption>Result</caption>
  <thead><tr><th scope="col">Vishay</th><th scope="col">Ank</th></tr></thead>
  <tbody>
    <tr><th scope="row">Maths</th><td>92</td></tr>
    <tr><th scope="row">Hindi</th><td>88</td></tr>
  </tbody>
  <tfoot><tr><td>Kul</td><td>180</td></tr></tfoot>
</table>`},
  mistakes:[`Page ka layout banane ke liye table use karna (ye 1998 ka tareeka hai, CSS Grid/Flex use karo).`, `[[th]] ki jagah bold [[td]] lagana.`],
  quiz:[{q:`Table kab use karte hain?`, a:`Sirf tabular data (rows × columns) dikhane ke liye, layout ke liye nahi.`}],
  recap:`Table = data ki sheet. Heading = [[th scope]], title = [[caption]].`,
  can:[`Accessible data table bana sakte ho`] },

{ i:10, slug:'media-video-audio-iframe', icon:'film', title:'Media — video, audio, iframe',
  hook:`Pehle video chalane ke liye alag player (Flash) chahiye tha — jaise purane zamane ka VCR. Ab browser me **built-in TV** hai: bas [[<video>]] likho aur chal gaya!`,
  points:[
    `[[<video controls>]] — play/pause buttons ke saath. [[poster]] = chalne se pehle dikhne wali photo. [[muted]] + [[autoplay]] saath chalte hain (browser bina muted autoplay rokta hai). [[loop]] baar-baar chalaye.`,
    `[[<source src type>]] — kai formats do (mp4, webm); browser jo chal sake wo uthayega.`,
    `[[<track kind="captions" src="hi.vtt" srclang="hi">]] — subtitles (kaan se na sun paane waalon ke liye zaroori).`,
    `[[<audio controls>]] — gaana/podcast.`,
    `[[<iframe src>]] — doosri site ka page apne page me dikhana (YouTube/Map). [[title]] zaroor do. Bharosemand site hi embed karo.`],
  code:{demo:false, src:`<video controls poster="thumb.jpg" width="320">
  <source src="demo.mp4" type="video/mp4">
  <track kind="captions" src="hi.vtt" srclang="hi" label="Hindi">
  Aapka browser video support nahi karta.
</video>

<audio controls src="gaana.mp3"></audio>

<iframe src="https://example.com" title="Example site" loading="lazy"></iframe>`, note:`(Yahan file nahi hai isliye preview nahi; apni mp4 file rakhkar chalao.)`},
  mistakes:[`Bina [[muted]] ke autoplay ki ummeed rakhna.`, `Captions/[[title]] na dena — accessibility fail.`],
  quiz:[{q:`Autoplay video ko chalne ke liye aam taur par kaun sa attribute chahiye?`, a:`[[muted]] (autoplay ke saath).`}],
  recap:`video/audio = native player. iframe = khidki doosri site ki. Captions mat bhoolo.`,
  can:[`Captions ke saath video embed kar sakte ho`] },

{ i:11, slug:'meta-tags', icon:'tag2', title:'Meta tags — viewport, description, Open Graph',
  hook:`Jab tum WhatsApp par koi link bhejte ho to chhota sa **card** (photo + title) banta hai. Wo card meta tags se banta hai. Meta tag page ka **visiting card** hai — Google, WhatsApp, Twitter sab isi ko padhte hain.`,
  points:[
    `[[<meta charset="UTF-8">]] — Hindi/emoji sahi dikhe.`,
    `[[<meta name="viewport" content="width=device-width, initial-scale=1">]] — **mobile ke liye sabse zaroori**. Iske bina phone par site chhoti-chhoti dikhti hai.`,
    `[[<meta name="description" content="...">]] — Google ke result me title ke neeche ka 150-160 akshar ka vivaran.`,
    `[[og:title]], [[og:description]], [[og:image]] — WhatsApp/Facebook/LinkedIn preview card (Open Graph).`,
    `[[twitter:card]] — X (Twitter) ka card ka prakar ([[summary_large_image]]).`],
  code:{demo:false, src:`<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Coodley — Free Web Dev Seekho</title>
  <meta name="description" content="Hindi me free full-stack aur DSA seekho.">
  <meta property="og:title" content="Coodley">
  <meta property="og:description" content="India ka free coding platform">
  <meta property="og:image" content="https://coodley.in/og.png">
  <meta name="twitter:card" content="summary_large_image">
</head>`},
  mistakes:[`Viewport tag bhool jaana (mobile par site toot jaati hai).`, `Har page par same description copy-paste karna.`],
  quiz:[{q:`WhatsApp par link share karne par photo/title kis tag se aata hai?`, a:`Open Graph tags — [[og:image]], [[og:title]].`}],
  recap:`Meta = page ka visiting card. Viewport mobile ke liye, OG share ke liye, description Google ke liye.`,
  can:[`Ek page ka poora SEO + share head likh sakte ho`] },

{ i:12, slug:'html-entities', icon:'atSign', title:'HTML entities',
  hook:`Maan lo tumhare ghar me **"ye mat chhuo" wale** khaas dabbe hain — jaise [[<]] aur [[>]] HTML ke liye "tag ka ishara" hain. Agar tumhe sach me [[<]] screen par dikhana ho to **code-word** use karna padta hai. Wo code-word entity hai.`,
  points:[
    `[[&amp;]] → & &nbsp; [[&lt;]] → < &nbsp; [[&gt;]] → > `,
    `[[&nbsp;]] → "kabhi na tootne wala space" (do shabdon ko ek line me rakhne ke liye).`,
    `[[&copy;]] → © &nbsp; [[&mdash;]] → — &nbsp; [[&quot;]] → " `,
    `Format: **&naam;** ya number se [[&#8377;]] → ₹.`,
    `Security: user ka likha text page me daalne se pehle entities me badalna (escape) **XSS attack** se bachata hai.`],
  code:{demo:true, src:`<p>Tag likhne ke liye: &lt;h1&gt;Namaste&lt;/h1&gt;</p>
<p>Rate: &#8377;499 &mdash; sirf aaj!</p>
<p>&copy; 2026 Coodley &amp; Dost</p>`},
  mistakes:[`Bahut saare [[&nbsp;]] se spacing banana (CSS margin/padding use karo).`, `Sirf [[<]] likh dena — browser use tag samajhkar page tod deta hai.`],
  quiz:[{q:`Screen par [[<div>]] text dikhana ho to kaise likhein?`, a:`[[&lt;div&gt;]].`}],
  recap:`Special characters ke liye **&code;**. User ka text hamesha escape karo.`,
  can:[`Kisi bhi reserved character ko screen par dikha sakte ho`] },

{ i:13, slug:'global-attributes', icon:'globe', title:'Global attributes — id, class, data-*, tabindex ...',
  hook:`Har insaan ke paas **Aadhaar number (id)** hota hai jo sirf uska hai, aur **jati/school/class (class)** hoti hai jo kai logon ki same ho sakti hai. Har HTML tag par ye "pehchaan wale" attributes lag sakte hain — isliye inhe **global** kehte hain.`,
  points:[
    `[[id]] — sirf **ek** element ka naam, page me unique. [[class]] — kai elements ka common group naam (CSS/JS isi se pakadte hain).`,
    `[[style]] — seedha styling (kam use karo; CSS file behtar).`,
    `[[data-*]] — apna custom data: [[data-price="499"]]. JS me [[el.dataset.price]] se milta hai.`,
    `[[hidden]] — chhupa do. [[tabindex]] — Tab-key ka order ([[0]] = normal, [[-1]] = sirf code se focus). [[contenteditable]] — user text badal sakta hai. [[draggable]] — kheench sakte hain.`],
  code:{demo:true, src:`<p id="intro" class="note" data-lesson="5">Is text ko click karke badlo.</p>
<p contenteditable="true" style="border:1px dashed gray;padding:6px">Ye editable hai</p>
<p hidden>Mujhe koi nahi dekh sakta</p>`},
  mistakes:[`Ek hi [[id]] ko do jagah use karna.`, `[[tabindex="5"]] jaise positive numbers lagana (order bigad jata hai) — sirf 0 ya -1.`],
  quiz:[{q:`Apna custom data tag me rakhne ka sahi tareeka kya hai?`, a:`[[data-*]] attributes, jaise [[data-price="499"]].`}],
  recap:`id = ek, class = kai, data-* = apna data.`,
  can:[`id/class/data me fark samjha sakte ho`] },

{ i:14, slug:'html5-apis-overview', icon:'cpu', title:'HTML5 APIs — overview',
  hook:`Browser ek **swiss-army knife** hai. Sirf text dikhana uska ek chhota blade hai. Neeche wale APIs uske extra tools hain — abhi bas pata hona chahiye ki **ye tools maujood hain**, mastery baad me.`,
  points:[
    `**Geolocation** — user ki jagah (user ki permission ke baad hi). Maps/delivery apps.`,
    `**Drag & Drop** — cheez uthakar chhodna (Trello jaisa board).`,
    `**File API** — user ki chuni file padhna (preview dikhana, upload se pehle).`,
    `**History API** — page reload kiye bina URL badalna (React Router isi par chalta hai).`,
    `**Canvas** — code se chitra/game/chart banana. (Bonus: [[localStorage]], [[fetch]], Web Workers bhi aise APIs hain.)`],
  code:{demo:false, src:`// Geolocation (JS) — user se poochkar jagah lena
navigator.geolocation.getCurrentPosition(
  (pos) => console.log(pos.coords.latitude, pos.coords.longitude),
  (err) => console.log("User ne mana kar diya")
);

// History API — URL badlo bina reload ke
history.pushState({}, "", "/naya-page");`, note:`Ye JS hai — ise Stage 1.3 me detail me seekhoge.`},
  mistakes:[`Permission wale API (location/camera) bina user ko samjhaye maangna.`, `Sab APIs ek din me ratne ki koshish — bas jaano ki wo hain.`],
  quiz:[{q:`React Router jaisi libraries page reload kiye bina URL kaise badalti hain?`, a:`History API ([[pushState]]) se.`}],
  recap:`Browser ke andar bahut kuch free hai. Zaroorat padne par doondhna aana chahiye.`,
  can:[`5 browser APIs ka naam aur kaam bata sakte ho`] },

{ i:15, slug:'web-components-overview', icon:'cube', title:'Web Components — overview',
  hook:`**LEGO ke blocks** socho: ek baar ek khaas block (jaise pahiya) bana lo, phir kisi bhi khilone me laga lo. Web Components ka matlab: apna **khud ka HTML tag** banao, jaise [[<meri-card>]], aur har jagah use karo.`,
  points:[
    `**Custom Elements** — apna tag banana (naam me [[-]] hona zaroori: [[my-card]]).`,
    `**Shadow DOM** — tag ke andar ka CSS bahar ko bigade nahi, bahar ka andar ko nahi (ek band dabba).`,
    `**HTML Template** — [[<template>]] me HTML taiyaar rakho, jab chahiye tab copy karo.`,
    `React/Vue ye sab apne tareeke se karte hain — isliye ye topic frameworks ki **neev (foundation)** samajhne me madad karta hai.`],
  code:{demo:false, src:`class MeriCard extends HTMLElement {
  connectedCallback() {
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = "<style>div{border:1px solid;padding:8px}</style><div><slot></slot></div>";
  }
}
customElements.define("meri-card", MeriCard);

// HTML me:  <meri-card>Namaste</meri-card>`},
  mistakes:[`Custom tag ka naam bina [[-]] ke rakhna.`, `Samajhna ki React me Web Components bilkul wahi hain (similar idea, alag cheez).`],
  quiz:[{q:`Shadow DOM kya karta hai ek line me?`, a:`Component ka CSS/HTML andar band rakhta hai taaki bahar se takrao na ho.`}],
  recap:`Custom Element + Shadow DOM + Template = apne khud ke reusable tags.`,
  can:[`Web Components ke 3 hisse ek line me bata sakte ho`] },

{ i:16, slug:'build-semantic-resume', icon:'wrench', title:'Build: Semantic HTML resume (no CSS)',
  hook:`Ab **haath gande karne ka time**! Padhne se tairna nahi aata, paani me utarna padta hai. Apna resume sirf HTML se banao — koi rang nahi, koi design nahi. Sirf **sahi tag, sahi jagah**.`,
  points:[
    `**Step 1:** Doc structure likho (DOCTYPE, head me title+meta, body).`,
    `**Step 2:** [[<header>]] me naam ([[h1]]) aur ek line ka intro; [[<nav>]] me page ke andar ke links ([[#skills]], [[#projects]]).`,
    `**Step 3:** [[<main>]] me [[<section>]]: About, Skills ([[ul]]), Projects ([[article]] + link), Education (table ya [[dl]]).`,
    `**Step 4:** [[<footer>]] me email aur [[mailto:]] link. Photo hai to [[alt]] ke saath.`,
    `**Check:** Sirf ek [[h1]]? Headings ka order sahi? Har link ka matlab saaf? Browser me CSS ke bina bhi padhne layak lagta hai?`],
  code:{demo:true, src:`<header><h1>Rahul Sharma</h1><p>Aspiring Web Developer</p></header>
<nav><a href="#skills">Skills</a> | <a href="#projects">Projects</a></nav>
<main>
  <section id="skills"><h2>Skills</h2><ul><li>HTML</li><li>CSS</li></ul></section>
  <section id="projects"><h2>Projects</h2>
    <article><h3>Todo App</h3><p>Pehla project.</p></article></section>
</main>
<footer><a href="mailto:rahul@example.com">Email karo</a></footer>`, note:`Ye sirf dhaancha hai — ise apne hisaab se poora karo!`},
  mistakes:[`Shuru me hi CSS lagane lagna — pehle meaning, phir design.`, `Sab kuch [[div]] se bana dena.`],
  quiz:[{q:`Resume me skills ki list ke liye kaun sa tag?`, a:`[[<ul>]] (order important nahi hai).`}],
  recap:`Sahi tag lagane ki aadat = aadhi web development.`,
  can:[`Khud ka semantic page shuru se bana sakte ho — ye aapka pehla portfolio hai!`] },
];

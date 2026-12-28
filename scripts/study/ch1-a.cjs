// Stage 1.1 · Chapter c1-1-1 · topics 0-8  (order MUST match the tracker's CURRICULUM)
module.exports = [
{ i:0, slug:'html-document-structure', icon:'layout', title:'HTML5 document structure',
  hook:`Socho tum ek **chitthi (letter)** likh rahe ho. Upar likhte ho "Dear Papa", beech me baat, neeche "Tumhara beta". Har chitthi ka ek **dhaancha (format)** hota hai. HTML page ka bhi ek fixed dhaancha hai — aur browser usi dhaanche ko dekh kar samajhta hai ki kya kahan hai.`,
  points:[
    `[[<!DOCTYPE html>]] — sabse pehli line. Browser ko bolti hai: "Bhai, ye naya HTML5 hai, purane tareeke se mat padhna."`,
    `[[<html lang="hi">]] — poora page isi ke andar rehta hai. [[lang]] batata hai page ki bhasha (screen reader ke liye zaroori).`,
    `[[<head>]] — **page ke peeche ka kaam**: title, charset, CSS links. Ye screen par dikhta nahi. Jaise film ka "behind the scenes".`,
    `[[<body>]] — **jo kuch user ko dikhta hai**: text, photo, button — sab yahin.`],
  code:{demo:false, src:`<!DOCTYPE html>
<html lang="hi">
  <head>
    <meta charset="UTF-8" />
    <title>Mera Pehla Page</title>
  </head>
  <body>
    <h1>Namaste Duniya!</h1>
  </body>
</html>`, note:`Tab (browser tab) me jo naam dikhta hai wo [[<title>]] se aata hai. Page ke andar [[<h1>]] dikhta hai.`},
  mistakes:[`[[<head>]] ke andar visible content (jaise [[<h1>]]) daal dena — wo galat jagah hai.`, `[[<meta charset="UTF-8">]] bhool jana — Hindi/emoji text ulta-seedha (???) dikh sakta hai.`],
  quiz:[{q:`Browser tab me jo naam dikhta hai wo kis tag se aata hai, aur wo kahan likhte hain?`, a:`[[<title>]] se, aur wo [[<head>]] ke andar likhte hain.`}],
  recap:`DOCTYPE → html → head (peeche ka kaam) + body (jo dikhta hai). Bas ye 4 cheezein.`,
  can:[`Khali (empty) HTML page bina dekhe likh sakte ho`, `Head aur body ka fark kisi dost ko samjha sakte ho`] },

{ i:1, slug:'semantic-elements', icon:'blocks', title:'Semantic elements',
  hook:`Ghar me **rasoi, bedroom, bathroom** alag-alag hote hain, har kamre ka naam batata hai uska kaam. Agar sab kamre ko bas "kamra 1, kamra 2" bol do, to guest confuse ho jayega. Semantic tags = kamron ke **sahi naam**. Sirf [[<div>]] lagana = sab kamre ka ek hi naam.`,
  points:[
    `[[<header>]] — upar ka hissa (logo, title).`,
    `[[<nav>]] — menu / links ka group.`,
    `[[<main>]] — page ka **asli content**. Ek page me sirf ek.`,
    `[[<section>]] / [[<article>]] — section = ek topic ka hissa; article = akela padhne layak (blog post, news).`,
    `[[<aside>]] — side wali baat (ads, related links). [[<footer>]] — sabse neeche (copyright, contact).`],
  code:{demo:true, src:`<header><h1>Coodley Blog</h1></header>
<nav><a href="#">Home</a> | <a href="#">Blog</a></nav>
<main>
  <article>
    <h2>HTML kyun seekhein?</h2>
    <p>Kyunki web ki shuruaat yahin se hoti hai.</p>
  </article>
  <aside>Related: CSS basics</aside>
</main>
<footer>© 2026 Coodley</footer>`, note:`Dekhne me sab simple lagega — par screen reader aur Google ab har hisse ka matlab samajhte hain.`},
  mistakes:[`Har cheez [[<div>]] bana dena ("div soup") — Google aur screen reader kuch nahi samajhte.`, `Ek page me do [[<main>]] laga dena.`],
  quiz:[{q:`Blog post ke liye kaunsa tag sahi hai: [[section]] ya [[article]]?`, a:`[[<article>]] — kyunki wo akele bhi poora arth rakhta hai.`}],
  recap:`Tag ka **naam = uska kaam**. Div tab use karo jab koi sahi naam wala tag na mile.`,
  can:[`Ek page ka layout semantic tags se bana sakte ho`, `"Div soup" kya hota hai, bata sakte ho`] },

{ i:2, slug:'text-hierarchy', icon:'type', title:'Text hierarchy (h1–h6, p, strong, em ...)',
  hook:`Akhbaar (newspaper) uthao: sabse upar **bada headline**, uske neeche chhota sub-headline, phir paragraph. Headline se hi tum jaan jaate ho ki khabar kya hai. HTML me [[h1]] se [[h6]] bilkul yahi kaam karte hain.`,
  points:[
    `[[<h1>]] = page ka main title (**ek hi baar**). [[<h2>]] = bade section. [[<h3>]] = uske andar ke chhote hisse... aise [[<h6>]] tak.`,
    `[[<p>]] = paragraph. [[<strong>]] = zaroori (bold + arth). [[<em>]] = zor dekar bolna (italic + arth).`,
    `[[<blockquote>]] = kisi aur ka kaha hua. [[<code>]] = code ka tukda. [[<pre>]] = spacing jaisa likha waisa dikhao.`,
    `Heading ko **size ke liye mat chuno** — size CSS se hota hai. Heading ko **order ke liye chuno**.`],
  code:{demo:true, src:`<h1>Mera Bharat</h1>
<h2>Khaana</h2>
<p>Yahan ka <strong>dosa</strong> bahut <em>mazedaar</em> hai.</p>
<h3>South India</h3>
<blockquote>Atithi Devo Bhava</blockquote>
<p>Is command ko chalao: <code>npm start</code></p>`},
  mistakes:[`[[h1]] se seedha [[h4]] pe kood jaana (levels skip karna).`, `Bada text chahiye isliye [[h1]] laga dena — size ke liye CSS use karo.`],
  quiz:[{q:`Ek page me [[h1]] kitni baar hona chahiye?`, a:`Sirf ek baar — wo page ka main title hai.`}],
  recap:`Headings = page ka **index/rooprekha**. [[strong]]/[[em]] = arth, sirf styling nahi.`,
  can:[`Sahi heading order me page likh sakte ho`, `[[strong]] vs [[b]] ka fark bata sakte ho`] },

{ i:3, slug:'lists-ul-ol-dl', icon:'list', title:'Lists — ul, ol, dl',
  hook:`Kirana dukaan ki **saaman ki list** (koi order nahi) = bullet list. Recipe ke **steps** (pehle ye, phir wo) = numbered list. Dictionary (shabd: arth) = definition list. Teen tarah ki list, teen tag.`,
  points:[
    `[[<ul>]] — unordered (bullets). Menu, features, saaman. Order matter nahi karta.`,
    `[[<ol>]] — ordered (1,2,3). Steps, ranking. Order badla to matlab badla.`,
    `[[<dl>]] — [[<dt>]] (term) + [[<dd>]] (description). Key-value, FAQ, glossary.`,
    `Har item [[<li>]] me jaata hai ([[ul]]/[[ol]] ke andar sirf [[li]]).`,
    `Navigation menu bhi asal me **links ki ek [[ul]] list** hi hota hai.`],
  code:{demo:true, src:`<ul><li>Aata</li><li>Dal</li><li>Chai</li></ul>

<ol><li>Paani ubaalo</li><li>Patti daalo</li><li>Doodh milao</li></ol>

<dl>
  <dt>HTML</dt><dd>Page ka dhaancha</dd>
  <dt>CSS</dt><dd>Page ka shringaar</dd>
</dl>`},
  mistakes:[`Divs me "•" daal ke fake list banana.`, `[[ul]] ke andar seedha [[div]] ya text daalna (sirf [[li]] allowed).`],
  quiz:[{q:`"Chai banane ke 3 steps" ke liye [[ul]] ya [[ol]]?`, a:`[[<ol>]] — kyunki steps ka order zaroori hai.`}],
  recap:`Menu = ul, steps = ol, key-value = dl. List dikhao list tag se, div se nahi.`,
  can:[`Teeno list tags sahi jagah use kar sakte ho`] },

{ i:4, slug:'links-anchor-tag', icon:'link', title:'Links — href, target, rel, download',
  hook:`Link ek **darwaza** hai jo ek page se doosre page tak le jaata hai. [[href]] us darwaze ka **pata (address)** hai. Pata galat = darwaza band.`,
  points:[
    `[[<a href="https://coodley.in">Coodley</a>]] — text par click karo to address khulta hai.`,
    `[[target="_blank"]] — naye tab me kholo.`,
    `**Zaroori:** [[target="_blank"]] ke saath hamesha [[rel="noopener noreferrer"]] lagao — warna naya page tumhare page ko control kar sakta hai (security risk).`,
    `[[download]] — click par file khulne ki jagah download hogi.`,
    `[[href="#about"]] — isi page ke andar kisi [[id="about"]] tak scroll. [[mailto:]] aur [[tel:]] se email/call bhi khul jaata hai.`],
  code:{demo:true, src:`<a href="https://coodley.in" target="_blank" rel="noopener noreferrer">Coodley kholo</a><br>
<a href="mailto:hello@example.com">Email bhejo</a><br>
<a href="#neeche">Neeche jao</a>
<p id="neeche">Ye neeche wala hissa hai.</p>`},
  mistakes:[`Link text "yahan click karo" likhna — "Resume download karo" jaisa saaf text likho.`, `[[_blank]] ke saath [[rel]] bhool jaana.`],
  quiz:[{q:`External link naye tab me khole to kaun do attributes lagenge?`, a:`[[target="_blank"]] aur [[rel="noopener noreferrer"]].`}],
  recap:`[[a href]] = address. Naya tab = [[_blank]] + [[rel]] safety.`,
  can:[`Safe external link bana sakte ho`, `Page ke andar jump link bana sakte ho`] },

{ i:5, slug:'images-alt-srcset', icon:'image', title:'Images — alt, lazy, srcset, figure',
  hook:`Photo ek **shaadi ke album** jaisi hai. Agar album kharab ho jaye (internet slow), to neeche likha **"Dulha-Dulhan mandap me"** caption kaam aata hai. Wahi caption HTML me [[alt]] hai — aur nabeena (blind) user ke liye ye photo ki **awaaz** hai.`,
  points:[
    `[[<img src="chai.jpg" alt="Kulhad me garam chai">]] — [[src]] = photo ka pata, [[alt]] = photo ka text-vivaran.`,
    `[[loading="lazy"]] — photo tab load ho jab user scroll karke wahan pahunche. Page fast khulta hai.`,
    `[[width]] aur [[height]] do — page photo aane par idhar-udhar kood nahi karta.`,
    `[[srcset]] + [[sizes]] — browser ko bahut saari sizes do; wo phone par chhoti, laptop par badi photo chunega (data bachta hai).`,
    `[[<figure>]] + [[<figcaption>]] — photo + uska caption ek jodi me.`],
  code:{demo:true, src:`<figure>
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='90'%3E%3Crect width='160' height='90' fill='%233de8b0'/%3E%3Ctext x='80' y='52' font-size='18' text-anchor='middle'%3EChai%3C/text%3E%3C/svg%3E"
       alt="Hari background par Chai likha hai" width="160" height="90" loading="lazy">
  <figcaption>Figure 1: Meri pehli image</figcaption>
</figure>`},
  mistakes:[`[[alt]] khali chhod dena ya "image123.jpg" likhna.`, `Poori 5MB ki photo chhote box me lagana — srcset/compression use karo.`],
  quiz:[{q:`[[alt]] text kis kaam aata hai? (2 kaam)`, a:`Screen reader user ko photo batata hai, aur photo na khule to uski jagah dikhta hai (SEO me bhi madad).`}],
  recap:`Har photo: **src + alt + size + lazy**. Alt = photo ki awaaz.`,
  can:[`Sahi alt text likh sakte ho`, `srcset ka kaam ek line me bata sakte ho`] },

{ i:6, slug:'form-input-types', icon:'formInput', title:'Forms — saare input types',
  hook:`Form ek **sarkari application form** hai: naam ka box, tareekh ka box, haan/na ke gole. Agar tum sab jagah ek hi tarah ka khaali dabba do, to galti hogi. HTML 20+ alag [[type]] deta hai — phone par sahi keyboard bhi khulta hai!`,
  points:[
    `[[text]], [[email]], [[tel]], [[url]], [[search]], [[number]] — email type par phone par @ wala keyboard khulta hai.`,
    `[[password]] — characters chhup jaate hain.`,
    `[[date]], [[time]] — calendar/clock picker apne aap.`,
    `[[checkbox]] — kai chun sakte ho (tick wala dabba). [[radio]] — sirf ek (gola), same [[name]] ke saath.`,
    `[[file]] — upload. [[range]] — slider. [[color]] — rang chunne ka dabba.`],
  code:{demo:true, src:`<input type="text" placeholder="Naam"><br>
<input type="email" placeholder="Email"><br>
<input type="date"><br>
<input type="range" min="0" max="10"><br>
<input type="color" value="#3de8b0"><br>
<label><input type="checkbox"> Mujhe offers chahiye</label><br>
<label><input type="radio" name="g"> Ladka</label>
<label><input type="radio" name="g"> Ladki</label>`},
  mistakes:[`Radio buttons ko alag-alag [[name]] dena — tab ek se zyada select ho jayenge.`, `Sab jagah [[type="text"]] lagana jab [[email]]/[[tel]] available hai.`],
  quiz:[{q:`Radio buttons ko ek group me kaise baandhte hain?`, a:`Sabko same [[name]] attribute dekar.`}],
  recap:`Sahi **type** = sahi keyboard + free validation. Radio = ek, Checkbox = kai.`,
  can:[`Kisi bhi data ke liye sahi input type chun sakte ho`] },

{ i:7, slug:'form-elements-label-select', icon:'tag', title:'Form elements — label, select, textarea ...',
  hook:`Mandir ya school ke gate par dabbe ke upar **naam ki parchi** lagi hoti hai. Parchi nahi ho to pata nahi chalta kaun sa dabba kis cheez ka hai. [[label]] wo parchi hai — aur click karne par dabba apne aap select ho jaata hai!`,
  points:[
    `[[<label for="naam">Naam</label>]] + [[<input id="naam">]] — **for = id** ka jodi. Isse label par click karne par input focus hota hai.`,
    `[[<fieldset>]] + [[<legend>]] — related fields ka group, jaise "Pata" ka dabba.`,
    `[[<select>]] + [[<option>]] — dropdown. [[<optgroup>]] options ko group karta hai.`,
    `[[<textarea>]] — lamba text (message). [[<datalist>]] — type karte waqt suggestions. [[<output>]] — calculation ka result.`],
  code:{demo:true, src:`<fieldset>
  <legend>Aapki jaankari</legend>
  <label for="n">Naam</label> <input id="n"><br>
  <label for="c">Sheher</label>
  <select id="c">
    <optgroup label="North"><option>Delhi</option><option>Jaipur</option></optgroup>
    <optgroup label="South"><option>Chennai</option></optgroup>
  </select><br>
  <label for="m">Sandesh</label><br>
  <textarea id="m" rows="2"></textarea>
</fieldset>`},
  mistakes:[`[[label]] ka [[for]] aur input ka [[id]] match na karna.`, `Sirf [[placeholder]] ko label bana dena (typing shuru hote hi gayab).`],
  quiz:[{q:`Label click karne par input focus kyun hota hai?`, a:`Kyunki [[label for]] ki value input ke [[id]] se match karti hai.`}],
  recap:`Har input ka ek **label**. Group = fieldset. Dropdown = select.`,
  can:[`Ek poora, sahi label wala form bana sakte ho`] },

{ i:8, slug:'form-attributes-validation', icon:'checkSquare', title:'Form attributes & built-in validation',
  hook:`Gate par **guard** khada hai jo bolta hai: "ID dikhao, bina ID andar nahi!" HTML validation wahi guard hai — **bina ek line JavaScript** ke galat data ko rok deta hai.`,
  points:[
    `[[required]] — khaali nahi chhod sakte. [[disabled]] — band, click nahi hoga, submit me bhi nahi jaata. [[readonly]] — dikhta hai, badal nahi sakte, submit hota hai.`,
    `[[placeholder]] — halka hint. [[autocomplete]] — browser purani value suggest kare.`,
    `[[min]], [[max]], [[step]] — number/date ki seema. [[minlength]]/[[maxlength]] — text ki lambai.`,
    `[[pattern="[0-9]{10}"]] — regex se format check (jaise 10 digit mobile).`,
    `[[novalidate]] — form par laga do to browser ka validation band (jab khud JS se karna ho).`],
  code:{demo:true, src:`<form>
  <input type="tel" name="mob" pattern="[0-9]{10}" title="10 digit number" placeholder="Mobile" required>
  <input type="number" min="18" max="60" placeholder="Umar">
  <button>Bhejo</button>
</form>`, note:`Demo me galat/khaali bharke "Bhejo" dabao — browser khud error dikhayega.`},
  mistakes:[`Sirf browser validation par bharosa — **server par bhi check karna padta hai** (user HTML badal sakta hai).`, `[[disabled]] aur [[readonly]] ko same samajhna.`],
  quiz:[{q:`Kaun sa attribute value ko dikhata hai, badalne nahi deta, par submit me bhejta hai?`, a:`[[readonly]].`}],
  recap:`HTML validation = pehli deewar. Asli suraksha = server validation bhi.`,
  can:[`Required/pattern/min-max se form validate kar sakte ho`] },
];

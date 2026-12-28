// Stage 1.3 · Chapter c1-3-7 (JavaScript bilkul shuru se) · topics 0-7
module.exports = [
{ i:0, slug:'js-first-program-console', icon:'monitor', title:'JavaScript kya hai — pehla program, script tag aur console',
  hook:`Pankha laga hai (HTML), rang bhi hai (CSS), par **switch dabane par chalna** JavaScript ka kaam hai.`,
  points:[
    `**JavaScript** page me harkat aur logic laati hai.`,
    `**Console:** [[F12]], Console tab; yahin ek line likh kar Enter.`,
    `**File:** [[app.js]].`,
    `**Jodo:** [[<script src="app.js" defer></script>]].`,
    `**[[defer]]:** HTML padhne ke baad chalta hai.`,
    `**[[console.log]]** se jaanch.`,
    `**Akshar ka fark:** [[console]] sahi, [[Console]] galat.`,
    `**Java aur JavaScript alag** bhashayein hain.`,
    `**Upar se neeche** line by line chalta hai.`],
  code:{demo:false, src:`// index.html me:  <script src="app.js" defer></script>

// app.js
console.log('Namaste!');
console.log(2 + 3);
console.log('2' + 3);      // "23": text ke saath + jodta hai
console.log('Main', 'seekh', 'raha', 'hoon');`, note:`Page par kuch nahi dikhega; output **Console** me aata hai.`},
  mistakes:[
    `[[script]] me [[src]] ka path galat.`,
    `Output page par dhoondhna jabki wo console me hai.`],
  quiz:[
    {q:`[[defer]] kya karta hai?`, a:`Script ko **HTML parse hone ke baad** chalata hai.`},
    {q:`[['2' + 3]]?`, a:`[["23"]].`}],
  recap:`script tag + defer, console.log, F12.`,
  can:[`JS file jod kar chala sakte ho.`, `Console me code aazma sakte ho.`]},

{ i:1, slug:'js-values-variables-first-look', icon:'box', title:'Value aur variable — jankari ko naam dena',
  hook:`Rasoi ke dabbon par label: "cheeni", "chai patti". Variable bhi label wala dabba hai.`,
  points:[
    `**Text** quotes me (string): [['Asha']].`,
    `**Number:** [[25]]; bina quotes.`,
    `**Sahi/galat:** [[true]], [[false]].`,
    `**[[let]]** badal sakta hai; **[[const]]** dobara assign nahi.`,
    `**Pehle [[const]]**, zaroorat ho to [[let]].`,
    `**Naam** saaf: [[totalPrice]], na ki [[x]].`,
    `**Naam number se shuru nahi** hota, space nahi.`,
    `**[[=]]** matlab "rakho", barabar nahi.`,
    `**[[typeof]]** se type dekho.`],
  code:{demo:false, src:`const naam = 'Asha';
let umar = 20;
const student = true;

umar = umar + 1;
console.log(naam, umar, student);
console.log(typeof naam, typeof umar, typeof student);

// naam = 'Ravi';   // Error: const ko dobara assign nahi kar sakte`, note:`Aakhri line se comment hata kar error khud dekho aur padho.`},
  mistakes:[
    `Text ko quotes ke bina likhna.`,
    `Number ko quotes me rakh kar jodna.`],
  quiz:[
    {q:`[[let]] aur [[const]]?`, a:`[[let]] dobara assign ho sakta hai, [[const]] nahi.`},
    {q:`[[typeof "5"]]?`, a:`[["string"]].`}],
  recap:`string, number, boolean; const pehle, let jab badalna ho.`,
  can:[`Variable bana aur badal sakte ho.`, `Type pehchan sakte ho.`]},

{ i:2, slug:'js-input-output-basics', icon:'keyboard', title:'Input aur output — prompt, alert, page par likhna',
  hook:`ATM poochhta hai kitne paise, tum likhte ho, wo jawab deta hai. Program bhi **input** lekar **output** deta hai.`,
  points:[
    `**[[prompt]]** user se text maangta hai.`,
    `**Hamesha string** lautata hai; cancel par [[null]].`,
    `**[[Number()]]** se number banao.`,
    `**[[Number.isNaN()]]** se galat number pakdo.`,
    `**[[alert]]** message dikhata hai.`,
    `**Page par likhne** ko [[textContent]].`,
    `**Template string** me value jodna aasaan.`,
    `Asli website me [[prompt]] ki jagah form hota hai.`],
  code:{demo:false, src:`// HTML: <p id="out"></p>
const naam = prompt('Tumhara naam?') || 'dost';
const saal = Number(prompt('Janm ka saal?'));
const out = document.getElementById('out');

if (Number.isNaN(saal) || saal <= 0) {
  out.textContent = 'Saal sahi number me likho.';
} else {
  const umar = new Date().getFullYear() - saal;
  out.textContent = naam + ', tum lagbhag ' + umar + ' saal ke ho.';
}`, note:`[[innerHTML]] me user ka text mat daalo; [[textContent]] surakshit hai.`},
  mistakes:[
    `[[prompt]] ke jawab ko number maan lena.`,
    `Galat input ka socha hi nahi.`],
  quiz:[
    {q:`[[prompt]] kis type ka jawab deta hai?`, a:`**String** (ya null).`},
    {q:`[[Number("abc")]]?`, a:`[[NaN]].`}],
  recap:`prompt string deta hai, Number se badlo, textContent se dikhao.`,
  can:[`User se input le sakte ho.`, `Galat input sambhal sakte ho.`]},

{ i:3, slug:'js-if-loop-function-first-look', icon:'repeat', title:'Faisla, dohraana aur function — pehli jhalak',
  hook:`Maa ki recipe: "namak kam ho to daalo" (faisla), "teen baar gheeso" (dohraana), aur "tadka" ek naam wala kaam (function).`,
  points:[
    `**[[if / else]]** shart ke hisaab se.`,
    `**[[===]]** barabari jaanchta hai.`,
    `**[[&&]]** dono, **[[||]]** koi ek.`,
    `**[[for]] loop** ginti ke saath dohraata hai.`,
    `**Loop rukne ki shart** zaroori.`,
    `**Function:** kaam ko naam do, baar-baar bulao.`,
    `**Parameter** andar jaata, **[[return]]** bahar aata.`,
    `**Array** ek naam me kai values.`,
    `Har ek ki gehraai aage ke chapters me.`],
  code:{demo:false, src:`function grade(marks) {
  if (marks >= 75) return 'A';
  else if (marks >= 40) return 'B';
  return 'Fail';
}

const sabKeMarks = [82, 55, 30];

for (let i = 0; i < sabKeMarks.length; i++) {
  console.log('Student ' + (i + 1) + ': ' + grade(sabKeMarks[i]));
}`, note:`Array ki ginti [[0]] se shuru hoti hai.`},
  mistakes:[
    `[[==]] ya [[=]] se barabari jaanchna.`,
    `[[i <= length]] likh kar ek zyada ghoomna.`],
  quiz:[
    {q:`[[return]] kya karta hai?`, a:`Value **wapas** deta aur function khatam karta hai.`},
    {q:`Array ka pehla index?`, a:`**0**.`}],
  recap:`if se faisla, for se dohraana, function se naam wala kaam.`,
  can:[`Chhota logic likh sakte ho.`, `Function bana kar loop me bula sakte ho.`]},

{ i:4, slug:'js-read-errors-debug-beginner', icon:'warn', title:'Error padhna aur theek karna',
  hook:`Gaadi ki laal batti darane ke liye nahi, batane ke liye hai. Error message bhi madad hai.`,
  points:[
    `**Error ka naam** dekho: SyntaxError, ReferenceError, TypeError.`,
    `**File aur line number** saath hota hai.`,
    `**SyntaxError:** likhne me galti; bracket, quote.`,
    `**ReferenceError:** naam maujood nahi (spelling).`,
    `**TypeError:** galat cheez par galat kaam.`,
    `**Sabse pehla error** pehle theek karo.`,
    `**[[console.log]]** se beech ki values dekho.`,
    `**Message search** karna bhi hunar hai.`],
  code:{demo:false, src:`const price = 100;

try {
  console.log(prise);          // spelling galat
} catch (e) {
  console.log(e.name + ': ' + e.message);
}

try {
  const user = undefined;
  console.log(user.name);      // undefined par .name
} catch (e) {
  console.log(e.name + ': ' + e.message);
}

try {
  price = 200;                 // const badalna
} catch (e) {
  console.log(e.name + ': ' + e.message);
}`, note:`Yahan [[try/catch]] sirf isliye hai ki teeno errors ek saath dikh sakein.`},
  mistakes:[
    `Error padhe bina code badalna.`,
    `Laal rang dekh kar ghabra kar sab mita dena.`],
  quiz:[
    {q:`[[prise is not defined]] kaunsi error?`, a:`**ReferenceError**.`},
    {q:`undefined par [[.name]]?`, a:`**TypeError**.`}],
  recap:`Naam, message, line. Pehli error pehle.`,
  can:[`Aam errors pehchan sakte ho.`, `Line number se galti dhoondh sakte ho.`]},

{ i:5, slug:'js-problem-solving-thinking', icon:'bulb', title:'Code sochna kaise seekhein — steps, pseudocode aur 10 sawaal',
  hook:`Chai banane ko bhi steps chahiye. Code se pehle steps apni bhasha me likho.`,
  points:[
    `**Sawaal do baar padho.**`,
    `**Input kya, output kya** likho.`,
    `**Haath se ek example** hal karo.`,
    `**Pseudocode** Hinglish me.`,
    `**Phir code**, chhote hisson me.`,
    `**Ajeeb cases:** khaali list, 0, negative.`,
    `**Roz do sawaal**, bina copy kiye.`,
    `**Atko** to 20 minute koshish, phir hint.`],
  code:{demo:false, src:`// Sawaal: list me sabse bada number
// Input: [3, 9, 2]   Output: 9
// Steps: pehle ko bada maano; har number se tulna; bada mile to badlo

function sabseBada(nums) {
  if (nums.length === 0) return undefined;
  let bada = nums[0];
  for (const n of nums) {
    if (n > bada) bada = n;
  }
  return bada;
}
console.log(sabseBada([3, 9, 2]), sabseBada([-5, -1]), sabseBada([]));

// Khud karo:
// 1 even/odd   2 1 se 100 ka jod   3 table   4 string ulti
// 5 vowels gino   6 factorial   7 palindrome   8 FizzBuzz
// 9 duplicate hatao   10 average`, note:`[[let bada = 0]] likhte to negative numbers par galat jawab aata. Ajeeb case isiliye sochte hain.`},
  mistakes:[
    `Sawaal samjhe bina type karna.`,
    `Solution ratna.`],
  quiz:[
    {q:`Code se pehle kya?`, a:`Input, output aur **steps**.`},
    {q:`[[bada = 0]] se shuru karna kyun galat?`, a:`Saare **negative** hon to jawab 0 aata.`}],
  recap:`Samjho, example, steps, code, ajeeb cases.`,
  can:[`Sawaal ko steps me tod sakte ho.`, `Edge case soch sakte ho.`]},

{ i:6, slug:'js-first-dom-click-counter', icon:'pointer', title:'Pehli baar page badalna — button, click aur counter',
  hook:`Mandir ki ghanti: bajao to aawaaz. Button dabao to code chale: yahi **event** hai.`,
  points:[
    `**DOM** = page ka wo roop jise JS badal sakta hai.`,
    `**Element pakdo:** [[querySelector]].`,
    `**Sunno:** [[addEventListener('click', fn)]].`,
    `**Badlo:** [[textContent]], [[classList]].`,
    `**State** ek variable me rakho, phir screen update.`,
    `**Ek [[render()]] function** se saaf rehta hai.`,
    `**Element [[null]]** mile to selector ya script ki jagah dekho.`,
    `Poora DOM Stage 1.4 me.`],
  code:{demo:false, src:`<p id="count">0</p>
<button id="plus">+1</button>
<button id="reset">Reset</button>

<script>
  let count = 0;
  const out = document.querySelector('#count');

  function render() {
    out.textContent = count;
  }

  document.querySelector('#plus').addEventListener('click', () => {
    count++;
    render();
  });
  document.querySelector('#reset').addEventListener('click', () => {
    count = 0;
    render();
  });
</script>`, note:`[[script]] elements ke **baad** hai, isliye wo mil jaate hain.`},
  mistakes:[
    `[[addEventListener('click', render())]] likhna; function turant chal jaata hai.`,
    `Script elements se pehle, bina [[defer]].`],
  quiz:[
    {q:`Click par code kaise?`, a:`[[addEventListener]].`},
    {q:`[[querySelector]] ko kuch na mile to?`, a:`[[null]].`}],
  recap:`Pakdo, suno, state badlo, render.`,
  can:[`Button se page badal sakte ho.`, `Chhota counter bana sakte ho.`]},

{ i:7, slug:'js-project-guess-number-game', icon:'target', title:'Project: Number guessing game',
  hook:`Bachpan ka khel: "1 se 100 ke beech socha, batao kaunsa". Ab computer sochega.`,
  points:[
    `**Random number:** [[Math.floor(Math.random() * 100) + 1]].`,
    `**Form** se guess lo; Enter bhi chalega.`,
    `**Input jaancho:** khaali, range ke bahar.`,
    `**"Bada" ya "chhota"** batao.`,
    `**Koshishein gino.**`,
    `**Jeetne par** input band, "Phir khelo".`,
    `**Aage badhao:** best score [[localStorage]] me.`,
    `**Publish** karke dost ko bhejo.`],
  code:{demo:false, src:`<form id="f">
  <label>1 se 100: <input id="g" type="number" min="1" max="100" required></label>
  <button>Guess</button>
</form>
<p id="msg"></p>
<button id="again" hidden>Phir khelo</button>

<script>
  const input = document.querySelector('#g');
  const msg = document.querySelector('#msg');
  const again = document.querySelector('#again');
  let secret, tries;

  function start() {
    secret = Math.floor(Math.random() * 100) + 1;
    tries = 0;
    msg.textContent = '';
    input.value = '';
    input.disabled = false;
    again.hidden = true;
  }

  document.querySelector('#f').addEventListener('submit', (e) => {
    e.preventDefault();                 // page reload roko
    const guess = Number(input.value);
    tries++;
    if (guess === secret) {
      msg.textContent = 'Sahi! ' + tries + ' koshish me.';
      input.disabled = true;
      again.hidden = false;
    } else {
      msg.textContent = guess < secret ? 'Aur bada' : 'Aur chhota';
      input.select();
    }
  });
  again.addEventListener('click', start);
  start();
</script>`, note:`[[required]], [[min]], [[max]] browser se hi galat input rok dete hain.`},
  mistakes:[
    `[[preventDefault]] bhoolna; page reload ho jaata hai.`,
    `Input ki string ko number me na badalna.`],
  quiz:[
    {q:`1 se 100 ka random?`, a:`[[Math.floor(Math.random()*100)+1]].`},
    {q:`[[preventDefault]] yahan kya rokta hai?`, a:`Form submit par **page reload**.`}],
  recap:`State, form, shart, reset: poora chhota game.`,
  can:[`Khud se interactive game bana sakte ho.`, `State aur events saath chala sakte ho.`]},
];

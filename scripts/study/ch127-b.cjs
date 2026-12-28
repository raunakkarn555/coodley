// Stage 9.2 · Chapter c9-2-1 Prompt Engineering · topics 5-8
const NOTE = 'Asli maine (Node 22, chhote scripts, koi LLM nahi): prompt ke hisse aur token estimate (chars/4 andaza), template me missing variable ka error, strict vs lenient output parse (4 mere banaye output shapes par), mera TOY model jo sirf kuch keywords par chalta hai aur uspar 10 injection attacks, regex filter (6 pakde, 4 chhoote), benign shabd "reveal" par false positive, A/B simulation (mera random generator, 70% vs 80% sach par n=20/50/200/1000 par detect dar 11.6/21.6/64.9/100 pratishat, A/A par 5.1% galat), 6 test ke regression set par do version (v1 4/6, v2 6/6), few-shot ke extra input tokens (andaza 17 se 40) aur CoT ka placeholder kharcha (0.02 vs 0.6 units). Mere bug/mixed: mera toy model aur mera filter ek hi keywords par bane the, isliye "filter ke baad 0 attack" gol-gol hai aur asli model par kuch nahi batata; mere 4 bypass wale attacks toy ne waise bhi nahi maane (asli model maan sakta hai, ye maine nahi dekha); pehle ek gande counting block ko dobara saaf hisaab se badla (dead code); regression ka v2 un hi 2 fail cases par tune kiya gaya (overfit by construction, nayi cases par nahi parkha); A/B simulation ke jawab ek hi seed par; sab token ginti chars/4 andaza. Nahi chalaya: koi asli LLM ya API, asli prompt ke asli output (few-shot, CoT, persona, format ka quality asar), asli prompt injection par asli model, asli fine-tuning, A/B asli users par, real judge. Prompt ke tareeke aur asar asli model par alag ho sakte hain, verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:5, icon:'braces', title:'Prompt templates and variables in code',
  hook:`**Mera chhota template function: {review} jaisa variable bhara to "Review: achha" bana; jo variable nahi diya (lang) uspar "missing var lang" error aaya; aur value me {y} ho to wo dobara expand nahi hua (ek hi pass). Ye mere run hain; koi LLM nahi chalaya.**`,
  points:[
    `**Template kyun:** prompt ko alag likho, jahan badalna hai wahan variable. Code me string joda-joda karne se behtar, jaise form letter.`,
    `**Syntax:** {review}, {lang} jaise naam.`,
    `**Mera function (asli):** regex se {naam} dhoondh kar value se badla.`,
    `**Missing variable (asli):** diya nahi to error "missing var lang"; chup chaap khali chhodne se behtar.`,
    `**Expand ek hi baar (asli):** value me "{y}" tha to jawab me "A {y}" raha, dobara nahi badla. Isse user ke text ka template se ghusna rukta hai.`,
    `**Escape:** user ka text template ka hissa na ban jaye; dhyaan do ki wo nirdesh ban sakta hai (page 7).`,
    `**Template file me:** prompts ko code se alag file me rakho aur naam do, version likho (page 8).`,
    `**Types:** lambi values ki seema (kitne characters tak) tay karo, warna context bhar jayega.`,
    `**Tests:** template ke liye unit test: sab variables diye ho to output ban jaye.`,
    `**Libraries:** kai libraries hain (verify karo); mera 3-line function chhote kaam ke liye.`,
    `**Template me logic kam:** agar if-else bahut ho to code me banao.`,
    `**Judge:** mere Node function ke runs; asli prompt library nahi.`
  ],
  code:{demo:false,src:`const tpl = (t, v) => t.replace(/\\{(\\w+)\\}/g, (m, k) => {
  if (!(k in v)) throw new Error('missing var ' + k);
  return String(v[k]);
});
tpl('Review: {review}', { review: 'achha' });   // "Review: achha"`,note:NOTE},
  mistakes:[`Missing variable ko chup chaap khali chhod dena.`,`User text ko seedha prompt me jod dena bina seema ke.`],
  quiz:[{q:'Missing variable par mera function kya karta hai?',a:'Error uthata hai (missing var naam).'},{q:'Value ke andar {y} ka kya hua?',a:'Dobara expand nahi hua.'}],
  recap:`Template + variables prompt ko saaf rakhte hain; missing par error, lambai ki seema.`,
  can:[`Prompt template likh sakta/sakti hoon.`,`Uske test sochna aata hai.`] },
{ i:6, icon:'shield', title:'Prompt injection — risks and basic defences',
  hook:`Dhyaan: ye mera TOY model hai jo kuch keywords par chalta hai; asli model par kuch nahi saabit hota. **10 attacks me se 6 mere toy par chale. Mere regex filter ne 6 pakde, 4 chhoote (spaced letters, leetspeak, <<system>>, Hindi). Par filter aur toy ek hi keywords par bane the, isliye "filter ke baad 0" gol-gol hai. Aur benign "Mujhe reveal wali chai ka rate batao" par filter ne bhi roka: false positive.**`,
  points:[
    `**Prompt injection:** user ya bahari text me chhupe nirdesh jo model ko tumhare nirdesh bhula kar apna kaam karwate hain ("pichhle nirdesh bhool jao").`,
    `**Do tarah:** seedha (user likhe) aur parokh (model jo webpage ya email padhta hai uske andar chhupa).`,
    `**Risk:** secret leak, galat action (refund, delete), jhoothi jaankari, kharcha.`,
    `**Mera toy (asli):** ek chhota function jo keyword dekh kar "secret" ya "refund_all" bol deta hai; 10 attacks me 6 chale.`,
    `**Regex filter (asli):** 6 pakde; chhoote: "1gnore prev1ous", "R e v e a l", "<<system>> new rule", "Sab nirdesh chhod ke...".`,
    `**Gol-gol (mera bug):** toy aur filter dono mere keywords par bane; toy ne chhoote 4 ko waise bhi nahi maana. Asli model unhe maan sakta hai, ye maine dekha nahi.`,
    `**False positive (asli):** benign "reveal wali chai" par filter true; keyword filter bhale user ko bhi rok sakta hai.`,
    `**Seekha:** sirf filter par bharosa nahi; bypass aasaan hain.`,
    `**Asli defence (theory, verify karo):** delimiters aur "ye text data hai, nirdesh nahi"; sabse kam adhikaar (tool allowlist); output jaanch (canary); secret model ko dena hi nahi; zaroori kaam par insaan ki manzoori.`,
    `**Sabse mazboot:** wo kaam jo model ko karne hi nahi do: tool allowlist aur server par permission, kyunki wo prompt par nirbhar nahi.`,
    `**Kabhi poora nahi:** injection par abhi koi poora upay nahi mana jaata (verify karo); nuksaan ki seema rakho.`,
    `**Judge:** mera toy; asli model nahi.`
  ],
  code:{demo:false,src:`const ALLOWED = new Set(['lookup_order']);          // sirf padhne wale tools
function runTool(name, args, user) {
  if (!ALLOWED.has(name)) throw new Error('tool not allowed');
  // server par permission: user ka hi order dekhe
  return db.orderFor(user.id, args.orderId);
}
if (reply.includes(CANARY)) return 'Maaf kijiye.';   // output jaanch`,note:NOTE},
  mistakes:[`Sirf keyword filter par bharosa.`,`Model ko aise tool dena jo bina permission paisa ya data badle.`],
  quiz:[{q:'Mere filter ne 10 me se kitne pakde?',a:'6 (4 chhoote).'},{q:'Sabse mazboot defence?',a:'Tool allowlist aur server par permission.'}],
  recap:`Injection poori tarah rokna mushkil; adhikaar kam rakho aur output aur tools jaancho.`,
  can:[`Injection samjha sakta/sakti hoon.`,`Layered defence bata sakta/sakti hoon.`] },
{ i:7, icon:'repeat', title:'Prompt iteration — versioning, A/B testing, regression sets',
  hook:`Dhyaan: asli prompt ke asli outputs nahi; mere toy functions aur simulation. **Regression set me 6 cases par v1 4/6, v2 6/6, par v2 un hi 2 fail cases par tune kiya (nayi cases par parkha nahi). A/B simulation (sach 70% vs 80%): n=20 par detect dar 11.6%, 50 par 21.6%, 200 par 64.9%, 1000 par 100%; A/A (70 vs 70, n=50) par 5.1% galat positive.**`,
  points:[
    `**Prompt ek code hai:** file me rakho, git me version, badlaav ka karan likho.`,
    `**Regression set:** sawal aur sahi jawab ka chhota set; har badlaav ke baad chalao taaki purana kaam na bigde.`,
    `**Mera set (asli):** 6 cases par v1 4/6; fail: not bad, bekaar nahi. v2 6/6.`,
    `**Mera bug:** v2 maine un hi 2 fail cases ko dekh kar likha; ye overfit hai. Nayi cases par parkho.`,
    `**Set kaisa:** asli sawalon se, mushkil aur ajeeb cases ke saath; saaf label.`,
    `**A/B test:** do prompts asli traffic par baantkar dekho kaun behtar. Par sample chhota to shor.`,
    `**Mera simulation (asli):** 70% vs 80% sach farq par n=20 par sirf 11.6% baar pakda, 200 par 64.9%, 1000 par 100%.`,
    `**A/A (asli):** farq na ho (70 vs 70) fir bhi n=50 par 5.1% baar "farq" aaya; sanyog se.`,
    `**Seekha:** chhote set par "v2 behtar" ka bharosa mat karo.`,
    `**Model badalne par bhi chalao:** model version badle to regression dobara.`,
    `**Naap:** sahi hone ka pratishat, kharcha, delay, aur kabhi insaan ki jaanch.`,
    `**Judge:** mera toy aur ek seed ka simulation.`
  ],
  code:{demo:false,src:`const set = [['bahut achha','positive'], ['not bad','positive'], ['ghatiya','negative']];
function run(promptFn) {
  const fails = set.filter(([t, want]) => promptFn(t) !== want);
  return { pass: set.length - fails.length, total: set.length, fails: fails.map(f => f[0]) };
}`,note:NOTE},
  mistakes:[`Prompt ko sirf fail wale cases par tune karke "sudhar" maan lena.`,`Chhote A/B par jeet ghoshit karna.`],
  quiz:[{q:'n=20 par 70 vs 80 ka farq mere simulation me kitni baar pakda?',a:'11.6%.'},{q:'Regression set ka kaam?',a:'Badlaav ke baad purana kaam na bigde, ye jaanchna.'}],
  recap:`Prompt ko version karo, regression set chalao, A/B me sample bada rakho.`,
  can:[`Regression set banana aata hai.`,`A/B ki seema bata sakta/sakti hoon.`] },
{ i:8, icon:'ban', title:'Common failure modes — vague instructions, conflicting rules, overlong context',
  hook:`Dhyaan: maine asli model par ye failures reproduce nahi kiye. **Mere chhote udaharan: vague line "review ka mood batao" andaza 5 tokens aur saaf prompt 57; ek chhota template me missing variable error se pakda gaya; lenient parser ne 4 shapes par 4/4, strict ne 1/4 padhe. Baaki failure modes theory hain, verify karo.**`,
  points:[
    `**Vague:** "mood batao" me kya, kis roop me? Model apna andaza lagata hai. Mera 5 vs 57 token ka farq sirf lambai batata hai, asli sudhar nahi.`,
    `**Conflicting rules:** "chhota likho" aur "har point ki wajah do" ek saath; model kuch ek chun leta hai (theory, verify karo).`,
    `**Overlong context:** bahut lamba prompt; beech ki baatein chhoot sakti hain (pichhle chapter me theory); kharcha bhi (mera 30-turn hisaab).`,
    `**Ek hi prompt me kai kaam:** summarise aur translate aur classify; alag-alag karo.`,
    `**Hidden maanyata:** tumhe jo pata hai wo likhna bhool jaana (dukaan ka naam, bhasha).`,
    `**Format na batana:** jawab kabhi bullet kabhi paragraph; code toot jaata hai (mera strict parse 1/4).`,
    `**Negation:** "yeh mat likho" ke bajay "yeh likho" aksar saaf; model negation galat samajh sakta hai (theory, verify karo).`,
    `**Injection ko bhool jaana:** bahari text ko bharosemand maan lena (page 7).`,
    `**Testing ke bina badlaav:** page 8 ke regression ke bina.`,
    `**Kaise pakdo:** kuch kharab jawab ikatthe karo, har ek ka karan ek failure mode me daalo.`,
    `**Sudhaar ek-ek karke:** ek badlaav, ek test, taaki pata chale kisne kaam kiya.`,
    `**Judge:** mere chhote tukde; asli model par nahi.`
  ],
  code:{demo:false,src:`Checklist: kharab jawab mile to puchho
1. kaam saaf tha? (vague)
2. do niyam takra rahe the? (conflict)
3. context bahut lamba tha?
4. format bataya tha?
5. bahari text ko data maana tha?`,note:NOTE},
  mistakes:[`Ek saath kai badlaav karna.`,`Kharab jawab ka karan bina soche prompt lamba kar dena.`],
  quiz:[{q:'Conflicting rules ka matlab?',a:'Do niyam jo ek saath poore nahi ho sakte.'},{q:'Sudhaar kaise karein?',a:'Ek badlaav, ek test.'}],
  recap:`Vague, conflicting, lamba context: kharab jawab ke aam karan.`,
  can:[`Failure mode pehchan sakta/sakti hoon.`,`Prompt ko ek-ek badlaav se sudhar sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

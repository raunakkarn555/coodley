// Stage 9.3 · Chapter c9-3-2 AI-Assisted Coding Workflow · topics 0-4
const NOTE = 'Asli maine (Node 22, node:test, eslint, git 2.43, ek run): ek chhota JS file jisme maine khud 5 samasyaayein daali thi (hardcoded nakli key, page ka off-by-one, string jod kar SQL, == aur var, eval); ye AI ka asli output NAHI hai, meri banayi hui misaal hai. Uspar do test files (mazboot: 2 tests, kamzor: 2 tests), ek chhota eslint config (5 niyam), ek regex secret-scan, 5 haath se banaye mutants par mutation check, 16-commit ka local git repo par git bisect run, ek nakli prompt me nakli secrets ka redaction regex, is repo ke 29 direct dependencies ke licence ka ginti, aur ek chhoti AGENTS.md style file ka size. Mere bug/mixed: koi asli AI coding tool, chat assistant ya IDE copilot nahi chala, isliye "AI kab madad karta ya bigaadta hai" par koi naap nahi hai, sirf review aur test ke tareeke dikhaye; mazboot test ne off-by-one pakda par kamzor ne nahi; eslint ne 3 pakde (no-var, eqeqeq, no-eval) par off-by-one, SQL jodna aur secret chhoote; SQL jodna kisi bhi tool ne nahi pakda (security plugin install nahi tha); mutation me sirf 5 haath ke mutants (good 5/5, weak 0/5), chhota sample; bisect ka bug ek sidha-saada bad baad ke commits me; secret regex ke email rule ne DB URL ke andar ka hissa bhi galat pakda (2 email hit, ek false), aur naam, internal hostname jaise secrets nahi pakde; licence ginti sirf direct deps, package.json ke licence field se (asli licence ka kanooni arth nahi, verify karo); LEARNING_PAGE_PROMPT.md ka size sirf is repo ki file ka udaharan hai. Practice pages me maine koi AI ke saath feature nahi banaya aur koi prompt log nahi, na kisi purane project ka AI review kiya. Nahi chalaya: koi asli AI coding tool ya LLM, asli AI-generated code, asli prompt log, security linter (jaise eslint-plugin-security), asli SAST, company policy ya licence ka kanooni salah, real judge. Tools ke naam aur features verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'cpu', title:'AI coding tools overview — chat assistants, IDE copilots, CLI/agentic coding tools',
  hook:`Dhyaan: maine koi AI coding tool nahi chalaya; tools ke naam aur features badalte rehte hain, verify karo. **Is chapter ke saare numbers mere chhote local tests ke hain: ek file me meri daali 5 samasyaayein, test, eslint, mutation, git bisect, secret regex. Kisi AI ki quality ya speed naapi nahi.**`,
  points:[
    `**Chat assistant:** browser ya app me sawal-jawab; tum code copy-paste karte ho. Aasaan shuruaat, par tumhare project ka context nahi.`,
    `**IDE copilot (theory, verify karo):** editor ke andar suggestion aur chat; tumhari khuli file dekh sakta hai. Tez par asar ka dhyaan.`,
    `**CLI ya agentic tool (theory, verify karo):** terminal me, files padh kar badal sakta, commands chala sakta (pichhle chapter ka agent loop).`,
    `**Farq:** kitna context dekhta hai, kitna khud chalata hai, aur tum kitna dekhte ho.`,
    `**Jokhim badhta hai:** jitna zyada khud chalaye, utni zyada jaanch aur seemaayein (permissions, review).`,
    `**Kaun sa chuno:** kaam ka size aur apna anubhav. Seekhne me chat; roz ke kaam me editor; bade multi-file kaam me agentic (meri rai).`,
    `**Mera sach:** maine inme se koi nahi chalaya; is chapter me sirf jaanch ke tareeke (test, lint, review) dikhaye.`,
    `**Model badalte hain:** wahi tool alag model se alag behave kare; version dekho.`,
    `**Privacy:** kaun sa code tool ke server par jaata hai (page 11).`,
    `**Kharcha:** subscription ya tokens; apni team ki policy.`,
    `**Tool par nirbhar mat:** samajhna tumhara kaam.`,
    `**Judge:** koi naap nahi; sirf tarah-tarah ki shreniyan.`
  ],
  code:{demo:false,src:`Chunav ka sawal (meri rai):
seekhna / chhota sawal   -> chat assistant
roz ka coding, file khuli -> IDE copilot
bada multi-file kaam      -> agentic tool, seemaayein aur review ke saath`,note:NOTE},
  mistakes:[`Har kaam ke liye sabse khud-chalane wala tool.`,`Tool ke naam ko sachchai maan lena (badalte rehte hain).`],
  quiz:[{q:'Agentic tool me chat assistant se zyada kya?',a:'Wo files badal aur commands chala sakta hai.'},{q:'Is page ke tools maine chalaye?',a:'Nahi.'}],
  recap:`Chat, IDE copilot, CLI agentic: jitna khud-chalane wala, utni zyada jaanch.`,
  can:[`Teen tarah ke tools bata sakta/sakti hoon.`,`Apne kaam ke liye chun sakta/sakti hoon.`] },
{ i:1, icon:'zap', title:'When AI helps most — boilerplate, tests, refactors, docs, debugging, learning',
  hook:`Dhyaan: maine AI ki madad naapi nahi; ye meri rai hai, kisi data par nahi. **Jo maine chalaya: ek mazboot test ne mere seeded off-by-one ko pakda, aur 5 haath ke mutants me 5/5 maare; yaani tests ki jaanch AI ke likhe code par bhi kaam aayegi.**`,
  points:[
    `**Boilerplate:** dohrane wala code (form, CRUD, config). Galti ki sambhavna kam, jaanch aasaan. (Meri rai, naapa nahi.)`,
    `**Tests ka dhancha:** test ke cases ka khaka; par tests padhna zaroori (page 8).`,
    `**Refactor:** naam badalna, function todna; jab tests pehle se ho to surakshit.`,
    `**Docs aur comments:** README, comments ka pehla draft; tum sach jaancho.`,
    `**Debugging me sujhav:** hypotheses ka suggestion (page 9).`,
    `**Seekhna:** concept samajhna, udaharan maangna (page 10).`,
    `**Sabme saajha:** tum jaanch sakte ho; nateeja saaf aur chhota.`,
    `**Mera udaharan (asli):** mazboot test ne off-by-one pakda (1 fail), kamzor ne nahi. Jaanch ka tareeka AI ke saath bhi wahi.`,
    `**Kab sabse achha:** jahan galat nateeja turant dikh jaye (test ya compile fail).`,
    `**Maine naapa nahi:** kitna samay bacha ya kitni galtiyan; koi data nahi.`,
    `**Sunehra niyam (meri rai):** jo tum jaanch nahi sakte, use AI se mat likhwao.`,
    `**Judge:** meri rai aur ek chhota local test.`
  ],
  code:{demo:false,src:`// jahan jaanch aasaan: test likh ke chalao
node --test good_test.js        // mere seeded code par: 1 pass, 1 fail (off-by-one pakda)`,note:NOTE},
  mistakes:[`Aise kaam AI se karwana jinki jaanch tum nahi kar sakte.`,`"Samay bachega" ko bina naape maan lena.`],
  quiz:[{q:'Kin kaamon me AI ki madad jaanchna aasaan hai?',a:'Boilerplate, tests, refactor jahan tests maujood ho.'},{q:'Maine AI ki madad naapi?',a:'Nahi.'}],
  recap:`AI wahan madad karta jahan tum nateeja jaanch sako: boilerplate, tests, refactor, docs.`,
  can:[`Madad ke kaam pehchan sakta/sakti hoon.`,`Jaanch ko pehle rakh sakta/sakti hoon.`] },
{ i:2, icon:'warn', title:'When AI hurts — unfamiliar libraries, subtle bugs, security, architecture',
  hook:`**Mere seeded file me 5 samasyaayein thi. Mazboot test ne sirf off-by-one pakda; eslint (5 niyam) ne 3 pakde (no-var, eqeqeq, no-eval); regex secret-scan ne hardcoded key pakdi; string jodkar bana SQL kisi bhi tool ne nahi pakda. Ye mere likhe udaharan hain, asli AI output nahi.**`,
  points:[
    `**Anjaan library:** model purani ya galat API bana sakta hai; docs se milao (theory, verify karo).`,
    `**Subtle bugs:** sahi dikhne wala par galat code; mera off-by-one (page * size) turant sahi dikhta hai.`,
    `**Security:** SQL string jodna aur hardcoded secret dikhne me normal.`,
    `**Mera seeded file (asli):** 5 samasyaayein: secret, off-by-one, SQL concat, == aur var, eval.`,
    `**Kisne kya pakda (asli):** mazboot test: off-by-one; eslint: var, ==, eval; secret regex: key; SQL concat: koi nahi (security plugin install nahi tha).`,
    `**Seekha:** koi ek tool sab nahi pakadta; kai parte (layers) chahiye.`,
    `**Architecture:** model ko poora system nahi dikhta; chhote tukde thik par design ka bhaar tumhara.`,
    `**Sahi dikhna jaal:** saaf bhasha aur formatting se bharosa badhta, sachchai nahi.`,
    `**Bachav:** chhote kadam, tests, lint, review, security jaanch (pichhle pages).`,
    `**Kab mat karwao:** security-critical code jise tum samajh nahi pate.`,
    `**Mera sach:** ye nahi naapa ki AI kitni baar aisi galtiyan karta hai.`,
    `**Judge:** mere seeded udaharan.`
  ],
  code:{demo:false,src:`function paginate(items, page, size) {       // page 1-based; yeh galat hai (page 1 par pehle ke size chhoot jaate)
  return items.slice(page * size, page * size + size);
}`,note:NOTE},
  mistakes:[`Saaf dikhne wale code ko sahi maan lena.`,`Ek hi tool se saari samasyaayein pakadne ki ummeed.`],
  quiz:[{q:'SQL concat ko mere kis tool ne pakda?',a:'Kisi ne nahi.'},{q:'Eslint ne kaunse niyam pakde?',a:'no-var, eqeqeq, no-eval.'}],
  recap:`AI ka code sahi dikh kar galat ho sakta hai; kai tarah ki jaanch lagao.`,
  can:[`Jokhim wale kaam pehchan sakta/sakti hoon.`,`Layered jaanch bata sakta/sakti hoon.`] },
{ i:3, icon:'keyboard', title:'Writing good coding prompts — context, constraints, examples, acceptance criteria',
  hook:`Dhyaan: maine AI ko prompt nahi diye, to ye nahi naapa ki kaun sa prompt behtar. **Mere paas sirf ek tarika hai: acceptance criteria ko tests me badalna. Meri 2 criteria ("page 1 pehle 2 items de", "null ko chhodo") do tests bane; ek mere seeded code par fail (off-by-one), ek pass.**`,
  points:[
    `**Context:** kaun si file, kaun sa framework, kya pehle se hai.`,
    `**Constraints:** kya nahi karna: nayi dependency nahi, style, seema.`,
    `**Examples:** input aur chahiye hua output ek-do.`,
    `**Acceptance criteria:** kaam "poora" kab: jaanch yogya shartein.`,
    `**Criteria se test (asli):** "page 1 par pehle 2 items" aur "total null chhodta hai": 2 tests; seeded code par 1 pass, 1 fail.`,
    `**Seekha:** jab criteria test ban sake to prompt bhi saaf aur jaanch aasaan.`,
    `**Ek kaam ek prompt:** bade kaam ko chhote me (page 5).`,
    `**Jo pata hai wo likho:** purana code, error message poora.`,
    `**Galat ummeed:** "achha code likho" jaisa vague; kya achha, kis ke liye.`,
    `**Pehle yojana:** code se pehle approach likhwao aur jaancho.`,
    `**Mera sach:** kaun sa prompt behtar, maine nahi naapa.`,
    `**Judge:** mere 2 tests.`
  ],
  code:{demo:false,src:`Prompt ka dhancha (meri rai):
Context: Node 22, node:test, file seeded.js
Task: paginate(items, page, size) likho, page 1-based
Constraints: koi nayi dependency nahi
Acceptance: paginate([1,2,3,4,5],1,2) -> [1,2]; total([1,null,2]) -> 3`,note:NOTE},
  mistakes:[`Acceptance criteria ke bina "ho gaya" maan lena.`,`Poora error message chhod kar sirf "kaam nahi karta" likhna.`],
  quiz:[{q:'Acceptance criteria ka faayda?',a:'Poora hone ki shart saaf, aur test bana sakte hain.'},{q:'Mere 2 tests seeded code par?',a:'1 pass, 1 fail.'}],
  recap:`Context, constraints, examples, acceptance criteria: criteria ko test banao.`,
  can:[`Saaf coding prompt likh sakta/sakti hoon.`,`Criteria se test bana sakta/sakti hoon.`] },
{ i:4, icon:'repeat', title:'Working in small steps — plan, implement, test, review, commit',
  hook:`**16 commits ke mere local repo me kharab commit (c11) git bisect run se 4 test runs me mila (16 commits par ~log2). Chhote commits ne dhoondhna aasaan banaya; ek bada commit hota to bisect kuch nahi batata. Mera sidha-saada "bad" ek line ka tha.**`,
  points:[
    `**Chhote kadam:** plan, ek chhota hissa implement, test, review, commit; phir agla.`,
    `**Kyun:** galti jaldi pakdi jaati; AI ke bade badlaav ki jaanch mushkil.`,
    `**Mera bisect (asli):** 16 commits; baad ke (c11 se) kharab; bisect ne 4 test runs me c11 diya.`,
    `**Seekha:** chhote, ek-kaam wale commits kharabi ki jagah dhoondhne me madad karte hain.`,
    `**Mera seema:** meri "kharabi" ek hi line (grep) ka; asli bug itni saaf nahi.`,
    `**Plan:** kaam ko 3-5 steps me; har step ka test.`,
    `**Review har step:** diff padho, akela "ho gaya" nahi.`,
    `**Commit message:** kya aur kyun, saaf.`,
    `**Branch:** AI ke kaam ke liye alag branch, taaki laut sako.`,
    `**Rok kab:** test fail ya samajh na aaye to ruko, aage mat badho.`,
    `**Judge:** mera 16-commit bisect; AI nahi.`
  ],
  code:{demo:false,src:`git bisect start HEAD HEAD~15
git bisect run ./t.sh         # t.sh: grep -q good f.js
# -> 4 runs, first bad commit: c11`,note:NOTE},
  mistakes:[`Ek bade commit me sab kuch.`,`Test fail par bhi aage badhna.`],
  quiz:[{q:'Mere bisect ne 16 commits me kitne runs me kharab commit dhoondha?',a:'4.'},{q:'Chhote kadam kyun?',a:'Galti jaldi pakdi jaati aur review aasaan.'}],
  recap:`Plan, implement, test, review, commit: chhote kadam, alag branch.`,
  can:[`Chhote steps me kaam baant sakta/sakti hoon.`,`git bisect ka istemal bata sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

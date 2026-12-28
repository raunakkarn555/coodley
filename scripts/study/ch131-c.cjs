// Stage 9.3 · Chapter c9-3-2 AI-Assisted Coding Workflow · topics 10-14
const NOTE = 'Asli maine (Node 22, node:test, eslint, git 2.43, ek run): ek chhota JS file jisme maine khud 5 samasyaayein daali thi (hardcoded nakli key, page ka off-by-one, string jod kar SQL, == aur var, eval); ye AI ka asli output NAHI hai, meri banayi hui misaal hai. Uspar do test files (mazboot: 2 tests, kamzor: 2 tests), ek chhota eslint config (5 niyam), ek regex secret-scan, 5 haath se banaye mutants par mutation check, 16-commit ka local git repo par git bisect run, ek nakli prompt me nakli secrets ka redaction regex, is repo ke 29 direct dependencies ke licence ka ginti, aur ek chhoti AGENTS.md style file ka size. Mere bug/mixed: koi asli AI coding tool, chat assistant ya IDE copilot nahi chala, isliye "AI kab madad karta ya bigaadta hai" par koi naap nahi hai, sirf review aur test ke tareeke dikhaye; mazboot test ne off-by-one pakda par kamzor ne nahi; eslint ne 3 pakde (no-var, eqeqeq, no-eval) par off-by-one, SQL jodna aur secret chhoote; SQL jodna kisi bhi tool ne nahi pakda (security plugin install nahi tha); mutation me sirf 5 haath ke mutants (good 5/5, weak 0/5), chhota sample; bisect ka bug ek sidha-saada bad baad ke commits me; secret regex ke email rule ne DB URL ke andar ka hissa bhi galat pakda (2 email hit, ek false), aur naam, internal hostname jaise secrets nahi pakde; licence ginti sirf direct deps, package.json ke licence field se (asli licence ka kanooni arth nahi, verify karo); LEARNING_PAGE_PROMPT.md ka size sirf is repo ki file ka udaharan hai. Practice pages me maine koi AI ke saath feature nahi banaya aur koi prompt log nahi, na kisi purane project ka AI review kiya. Nahi chalaya: koi asli AI coding tool ya LLM, asli AI-generated code, asli prompt log, security linter (jaise eslint-plugin-security), asli SAST, company policy ya licence ka kanooni salah, real judge. Tools ke naam aur features verify karo. Sab outputs ek hi run ke.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:10, icon:'lock', title:'Ethics, licences and privacy — secrets and company code in prompts',
  hook:`Dhyaan: ye kanooni salah nahi, aur maine kisi company ya tool ki policy nahi padhi; verify karo. **Maine ek nakli prompt me nakli secrets par regex chalaya: api-key 1, aws 1, db-url 1, email 2 (ek email hit DB URL ke andar ka hissa tha: false); normal "sk-learn tips" aur 32-char hex id waise hi rahe. Naam aur internal hostname jaise secrets regex nahi pakadta. Is repo ke 29 direct dependencies me licence: MIT 24, Apache-2.0 3, ISC 1, BSD-3-Clause 1.**`,
  points:[
    `**Prompt me secret:** key, password, customer data ek baar tool ke server par chala gaya to waapis nahi aata. Pehle naam ya redact karo.`,
    `**Mera redactor (asli, nakli secrets):** api-key 1, aws 1, db-url 1, email 2 hit; "(REDACTED-...)" se badla.`,
    `**Galat pakda (asli):** email rule ne db-url ke andar "hunter2@10.0.0.5" ko bhi email maana (2 me se 1 galat).`,
    `**Chhoota/seema (asli):** "sk-learn" aur hex id sahi nahi chhede; par naam, internal hostname, business logic regex se nahi pakde jaate.`,
    `**Company code:** kaunsa code bahar ke tool ko bhejna mana hai, ye company ki policy; poocho (verify karo).`,
    `**Tool ki setting:** kuch tools data ko train ya store karte hain ya nahi; apne plan ki setting dekho (verify karo).`,
    `**Licence (asli, mera repo):** 29 direct deps: MIT 24, Apache-2.0 3, ISC 1, BSD-3-Clause 1; sirf package.json ke field se, kanooni arth nahi.`,
    `**AI ka code aur licence (theory, verify karo):** model ne kisi licensed code jaisa kuch diya ho sakta hai; bade tukde ho to sochkar, kanooni sawal vakeel se.`,
    `**Credit aur imandari:** college ya kaam me AI ke istemal ke niyam maano; kya bataana zaroori hai.`,
    `**Doosre ka data:** customers ya doston ke naam, photos prompt me mat daalo.`,
    `**Secret leak hua to:** key turant badlo (rotate), log dekho.`,
    `**Judge:** mere chhote regex aur licence ginti.`
  ],
  code:{demo:false,src:`const rules = [['api-key', /sk-[A-Za-z0-9_-]{16,}/g], ['aws', /AKIA[0-9A-Z]{16}/g],
  ['db-url', /[a-z]+:\\/\\/[^\\s:@]+:[^\\s@]+@[^\\s]+/g]];
let out = prompt;
for (const [n, r] of rules) out = out.replace(r, '[REDACTED-' + n + ']');`,note:NOTE},
  mistakes:[`Asli key ya customer data prompt me paste karna.`,`Regex redaction ko poora suraksha samajhna.`],
  quiz:[{q:'Mere redactor ne email me kya galat pakda?',a:'DB URL ke andar ka hissa.'},{q:'Is repo ke direct deps me sabse zyada licence?',a:'MIT (24 of 29).'}],
  recap:`Secrets aur company code prompt me mat bhejo, licence aur policy dekho; regex poora nahi.`,
  can:[`Redaction ki seema bata sakta/sakti hoon.`,`Prompt me kya nahi jaana chahiye, bata sakta/sakti hoon.`] },
{ i:11, icon:'clipboard', title:'Practice: build a small feature end to end with AI help, keeping a log of prompts and mistakes it made',
  hook:`Dhyaan: maine koi AI ke saath feature nahi banaya aur koi asli prompt log nahi hai. **Jo naap sakta tha: mere seeded code par 2 tests (1 pass, 1 fail), mutation 5/5 vs 0/5, aur 16 commits me bisect 4 runs. Log ka template tumhe diya, bharna tumhara kaam.**`,
  points:[
    `**Kaam:** ek chhota feature (jaise paginate ya kisi list ka filter) AI ki madad se banao aur har prompt aur AI ki galti ka log rakho.`,
    `**Mera sach:** maine ye nahi kiya; mere paas AI ke prompt ya galtiyon ka asli log nahi hai.`,
    `**Log ka dhancha:** prompt, AI ne kya diya, kya galat nikla, kaise pakda (test ya review), kaise sudhara.`,
    `**Pehle acceptance criteria:** 2-3 jaanchne layak shartein; unse tests (page 4).`,
    `**Chhote kadam:** plan, implement, test, review, commit (page 5); har kadam ke baad commit.`,
    `**Kuch pakdo (mere udaharan):** tests ne off-by-one pakda; lint ne ==; regex ne key; SQL concat sirf review se.`,
    `**Tests padho:** kamzor tests ko pehchano (page 8: 0/5 mutants).`,
    `**Galtiyon ki ginti:** kitni baar AI ne galat diya, kis tarah ki.`,
    `**Naya sikha:** aakhir me likho kya seekha aur kya khud nahi kar paate.`,
    `**Bina AI dobara:** wahi feature agle din bina AI ke, taaki skill jaanch ho (page 10).`,
    `**Secrets nahi:** prompt me kuch private mat daalo (page 11).`,
    `**Judge:** asli judge nahi chala; koi feature nahi banaya.`
  ],
  code:{demo:false,src:`Log ka dhancha (tumhare liye)
prompt | AI ka output | galti? | kaise pakdi | sudhaar
------ | ----------- | ------ | ----------- | ------
..., ..., ..., ..., ...`,note:NOTE},
  mistakes:[`Log na rakhna, to seekh nahi dikhti.`,`AI ke code ko bina test ke commit karna.`],
  quiz:[{q:'Log me kaunse 5 column?',a:'Prompt, output, galti, kaise pakdi, sudhaar.'},{q:'Maine ye practice kiya?',a:'Nahi, sirf template aur jaanch ke udaharan.'}],
  recap:`AI ke saath feature banao, prompt aur galtiyon ka log rakho, tests se jaancho.`,
  can:[`Log ka dhancha bana sakta/sakti hoon.`,`Feature ko chhote kadam me tod sakta/sakti hoon.`] },
{ i:12, icon:'eye', title:'Practice: ask AI to review one of your old projects and then verify each suggestion yourself',
  hook:`Dhyaan: maine kisi AI se review nahi karwaya. **Verify karne ka tareeka mere seeded file par dikhaya: 5 samasyaayein me test ne 1, eslint (5 niyam) ne 3 (var, ==, eval), regex ne 1 (key) pakdi; SQL concat kisi tool ne nahi; yaani har suggestion ko tool ya khud padh kar alag se jaancho.**`,
  points:[
    `**Kaam:** apne purane project par AI se review maango; har suggestion ko khud jaancho.`,
    `**Mera sach:** AI review nahi kiya; koi AI suggestion nahi.`,
    `**Verification ka dhancha:** har suggestion ko likho: sahi, galat, ya zaroori nahi; saboot (test, lint, docs).`,
    `**Mere seeded file ka hisaab (asli):** 5 samasyaayein: test 1, eslint 3, regex 1; SQL concat sirf insaani review se.`,
    `**Seekha:** AI ki sujhav suchi me bhi sab sahi nahi hota; aur kuch chhoot bhi sakta.`,
    `**Galat suggestion pehchano:** jo suggestion library ya function jisse docs me na mile.`,
    `**Zaroori nahi wale:** style ki rai jo team ke niyam se alag.`,
    `**Tests se pakka karo:** fix lagao to test pehle fail phir pass.`,
    `**Security wale suggestion:** do baar jaancho (docs aur doosre tool).`,
    `**Count rakho:** kitne sahi, kitne galat, kitne chhoot gaye (jo tumne khud dhoondhe).`,
    `**Seekha jo likhna:** AI par kitna bharosa, kahan nahi.`,
    `**Judge:** asli judge nahi chala; AI review nahi.`
  ],
  code:{demo:false,src:`Suggestion tracker (tumhare liye)
# | AI ne kaha | sahi/galat | saboot | fix kiya?
1 | ...        | ...        | test/lint/docs | ...`,note:NOTE},
  mistakes:[`AI ke har suggestion ko sahi maan kar lagana.`,`Verify kiye bina security fix merge karna.`],
  quiz:[{q:'Mere seeded SQL concat ko kisne pakda?',a:'Sirf insaani review (koi tool nahi).'},{q:'Har suggestion ke saath kya likhna?',a:'Saboot: test, lint ya docs.'}],
  recap:`AI review ke har suggestion ko saboot se jaancho; sab sahi nahi, aur kuch chhoot sakta.`,
  can:[`Suggestion tracker bana sakta/sakti hoon.`,`Verify karna jaanta/jaanti hoon.`] },
{ i:13, icon:'mic', title:'Interview: How do you use AI tools in your daily development workflow?',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi. **Mere chhote local tests se: tests ne seeded off-by-one pakda, kamzor tests 0/5 mutants, bisect 16 commits me 4 runs, redactor ne secrets pakde; maine asli AI tool nahi chalaya.**`,
  points:[
    `**Ek line:** AI mera assistant hai, faisla mera.`,
    `**Kaun se kaam:** boilerplate, tests ka khaka, docs ka draft, seekhna (meri rai).`,
    `**Kaun se nahi:** jis kaam ki jaanch main nahi kar sakta ya security-critical bina samjhe.`,
    `**Chhote kadam:** plan, implement, test, review, commit.`,
    `**Context file:** chhoti niyam file (mera udaharan 271 bytes).`,
    `**Review:** har line padhta hoon; tests padhta hoon (mera mutation: kamzor 0/5).`,
    `**Secrets:** prompt me kabhi nahi; redact.`,
    `**Seekhna:** pehle khud koshish, explain it back.`,
    `**Naap:** ye maine nahi naapa ki kitna samay bacha; imaandari se bolo.`,
    `**Pitfall:** "AI sab kar deta hai" ya "main AI use nahi karta" dono bandhe jawab.`,
    `**Example dene ke liye taiyar:** ek bug jo AI ne banaya aur tumne pakda.`,
    `**Judge:** mera tareeka.`
  ],
  code:{demo:false,src:`Jawab ka dhancha:
1. kaun se kaam AI se, kaun se nahi
2. chhote kadam + tests + review
3. secrets aur company code bahar nahi
4. seekhna na ruke; ek asli udaharan`,note:NOTE},
  mistakes:[`Ek bhi udaharan na dena.`,`AI par poori tarah nirbhar ya poori tarah inkaar ke bandhe jawab.`],
  quiz:[{q:'Faisla kiska?',a:'Mera, AI sirf assistant.'},{q:'Secrets ke liye kya niyam?',a:'Prompt me kabhi nahi; redact.'}],
  recap:`AI assistant hai: chhote kadam, tests, review, secrets bahar, seekhna jaari.`,
  can:[`Apna workflow bata sakta/sakti hoon.`,`Ek udaharan de sakta/sakti hoon.`] },
{ i:14, icon:'shield', title:'Interview: How do you make sure AI-generated code is safe to merge?',
  hook:`Dhyaan: ye mera tareeka hai, naapi hui cheez nahi; mere seeded udaharan, asli AI code nahi. **Mere 5 seeded issues me test ne 1, eslint 3, regex 1 pakda, SQL concat kisi tool ne nahi; kamzor tests 0/5 mutants. Isliye kai parte aur insaani review.**`,
  points:[
    `**Ek line:** AI ka code bhi kisi naye saathi ka PR hai: review, tests, scan, phir merge.`,
    `**Tests:** padho aur mutation jaisa jaancho (mere kamzor tests 0/5, mazboot 5/5).`,
    `**Lint aur type check:** eslint ne 3 pakde (var, ==, eval).`,
    `**Secret scan:** regex ne hardcoded key pakdi.`,
    `**Security review:** SQL injection mere tools ne nahi pakda; insaani review ya security linter aur parametrised queries.`,
    `**Chhota diff:** bade diff ka review nahi hota; chhote PR.`,
    `**Samajh na aaye to merge nahi:** har line.`,
    `**Dependencies:** nayi library ka licence aur maujoodgi dekho (mere repo ka licence count udaharan).`,
    `**CI:** test, lint, scan automatic.`,
    `**Rollout:** feature flag, monitoring, rollback.`,
    `**Pitfall:** "tests pass hain" ko kaafi kehna.`,
    `**Judge:** mera tareeka; seeded udaharan.`
  ],
  code:{demo:false,src:`Merge se pehle:
1. tests (padhe hue) + lint + secret scan chalte hain
2. diff chhota, har line samajh aayi
3. security review (SQL, secrets, input)
4. CI, feature flag, rollback ka raasta`,note:NOTE},
  mistakes:[`Sirf tests pass dekh kar merge.`,`Security ke liye sirf lint par bharosa.`],
  quiz:[{q:'Mere seeded SQL concat ko kisne pakda?',a:'Kisi tool ne nahi.'},{q:'Merge se pehle kam se kam kya?',a:'Padhe hue tests, lint, secret scan aur insaani review.'}],
  recap:`Tests, lint, scan, chhota diff, security review, CI aur rollback: tab merge.`,
  can:[`Merge checklist bana sakta/sakti hoon.`,`Seemaayein maan sakta/sakti hoon.`] }
].map(t=>({...t,slug:S(t.title)}));

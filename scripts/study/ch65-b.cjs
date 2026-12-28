// Stage 4.5 · Chapter c4-5-2 LeetCode Study Plan · topics 4-7
const NOTE = 'Ye sujhaya hua plan/salah hai; asar ya selection ka koi aankda mere paas nahi. Hisaab aur C++ I/O timings asli run (g++ 13.3 -O2); list/platform/price ki baatein verify karo.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:4, icon:'list', title:'NeetCode 150 + Blind 75 — cover all essential patterns',
  hook:`**Blind 75** aur **NeetCode 150** do mashhoor chuni hui problem-lists hain. Educative ke ek article ke mutabik Blind 75 ko **Yangshun Tay ne 75 problems chunkar** banaya (list ka source **verify karo**). NeetCode 150 neetcode.io par hai; kaun kaun si problems dono me common hain, ye **maine check nahi kiya, verify karo.** Yahan asli sirf **hisaab**: 150 problems 6 mahine me = **~5.77 per week**; Blind 75 ko 3 mahine me = **~5.77 per week**. Plan sujhaya hua hai; koi "isse selection pakka" jaisa aankda nahi.`,
  points:[
    `**Blind 75:** **75 chuni hui problems.** **Educative ke article ke mutabik Yangshun Tay ne chuni (naam/saal ke baare me page poora nahi batata, verify karo).**`,
    `**NeetCode 150:** **150 problems, neetcode.io par pattern-wise.** **Kaun banata hai aur kaunsi problems Blind 75 ke saath common, ye verify karo; maine nahi jaanchaa.**`,
    `**Kyon lists:** **LeetCode par hazaaron problems; ek chuni hui list se shuruaat ka raasta tay.**`,
    `**Hisaab (asli ginti):** **NeetCode 150 / 6 mahine = 150 / (6 * 52/12) = 5.77 per week.** **Blind 75 / 3 mahine = 5.77 per week.** **(Dono ka pace ek jaisa nikla.)**`,
    `**Kaunsi lo:** **time kam to Blind 75; time ho to NeetCode 150 (meri salah, list-wise sachchai nahi jaanchi).**`,
    `**Pattern-wise karna:** **arrays/hashing, two pointers, sliding window, stack, binary search, linked list, trees, heap, backtracking, tries, graphs, DP, greedy, intervals.** **(Ye is course ke chapters se milte-julte; neetcode.io par exact categories verify karo.)**`,
    `**Is course ka naata:** **har pattern ka reading-page Stages 4.3-4.4 me; list ke sawal wahi patterns dohrate.**`,
    `**Asli sabak (is course se):** **pattern ki shart jaanchni: sliding window negative numbers par 3000 me 1193 baar galat (asli, Ch1).** **List ka sawal "window jaisa" lage to bhi shart check karo.**`,
    `**Track:** **neetcode.io par tick karna ya apni sheet; kamzor pattern dubara.**`,
    `**Ratna nahi:** **list ke solutions yaad karne se naya sawal nahi chalta; soch ka dhancha (Ch1) zaroori.**`,
    `**Galtiyan:** (1) **Solution ratna.** (2) **Dono list ek saath karna bina pace soche.** (3) **Pattern ki shart jaanche bina laga dena.** (4) **List poori karne ko lakshya banakar samajh na badhana.** (5) **Source/overlap par bina jaanche bharosa.** (6) **Ek hi pattern par atak jaana.**`
  ],
  code:{demo:false, src:`# Asli hisaab (Python)
weeks = 52 / 12
print(round(150 / (6*weeks), 2))   # 5.77 per week  (NeetCode 150 in 6 months)
print(round(75  / (3*weeks), 2))   # 5.77 per week  (Blind 75 in 3 months)
# List ka source/overlap: verify karo (neetcode.io, Educative article)`, note:NOTE},
  mistakes:[
    `**List ke solutions ratna.** Naya sawal aane par soch ka dhancha (UMPIRE, brute se behtar) kaam aata, ratna nahi.`,
    `**Pattern pehchan kar shart na jaanchna.** Is course ke asli test me negative numbers par sliding window 3000 me 1193 baar galat tha.`],
  quiz:[
    {q:`Blind 75 me kitni problems?`, a:`**75 (list ka source verify karo).**`},
    {q:`150 problems 6 mahine me, per week?`, a:`**Lagbhag 5.77.**`}],
  recap:`Blind 75, NeetCode 150, kyon lists, hisaab (asli), kaunsi lo, pattern-wise, is course ka naata, asli sabak, track, ratna nahi, galtiyan.`,
  can:[`Dono lists me se apne liye chun sakte ho.`, `List ko pattern ke hisaab se karne ka plan bana sakte ho.`]},

{ i:5, icon:'terminal', title:'Codeforces for C++ practice — Div 3 and Div 4 contests',
  hook:`**Codeforces** par live contests hote; **Div. 3 aur Div. 4** naye/kam-rating wale participants ke liye maane jaate (rating seema ke baare me ek forum comment kehta Div. 4 "1400 se kam" ke liye, par wo **official rule nahi**, **verify karo codeforces.com par**). C++ practice me ek zaroori cheez **fast input/output.** Asli me **10 lakh integers padhna: cin (default) 290.8 ms, cin sync off 43.8 ms, scanf 57.3 ms; 10 lakh lines likhna endl se 159.3 ms (/dev/null par) ya 336.1 ms (file par), "\\n" se 30.1 ya 52.7 ms; output byte-for-byte same.**`,
  points:[
    `**Div. 3 / Div. 4:** **naye ya kam-rating wale participants ke liye rounds.** **Seema/niyam ke liye official page verify karo; ek forum comment ke siva mere paas pakka source nahi.**`,
    `**Kyon C++ practice:** **time limit tang hote (aksar 1-2 second, verify karo), isliye tez language aur sahi complexity.**`,
    `**Fast input (asli, 10 lakh ints, g++ -O2):** **cin default 290.8 ms; ios::sync_with_stdio(false) + cin.tie(nullptr) ke saath 43.8 ms; scanf 57.3 ms.** **Jod (sum) teeno me barabar: 499993677204304.**`,
    `**Fast output (asli, 10 lakh lines):** **endl: /dev/null par 159.3 ms, file par 336.1 ms.** **"\\n": 30.1 ms aur 52.7 ms.** **Dono tarah ki file cmp se bilkul barabar nikli.**`,
    `**Kyon endl dheema:** **har endl buffer flush karta.** **"\\n" me nahi.**`,
    `**Ye mashine par naapa;** **Codeforces ke judge par numbers alag honge, par dishaa wahi (maine wahan nahi chalaya).**`,
    `**Stress test (asli, pichhle page):** **apna solution brute se random inputs par milana; galat Kadane seed 2 par hi pakda gaya.** **Contest me submit se pehle yahi karo.**`,
    `**Contest me kya karein:** **problems ko aasaan se kathin padho; A, B pehle; sahi complexity socho (n 2e5 par O(n^2) nahi, asli: n = 1 lakh par 4273.0 ms).**`,
    `**Hacks/tests:** **galat submit par penalty; isliye edge cases pehle (n = 1, sab barabar, bahut bade).**`,
    `**Upsolving:** **contest ke baad chhute hue problems ko khud hal karo; editorial baad me.**`,
    `**Galtiyan:** (1) **cin/cout default sync par bade input.** (2) **endl se bahut output.** (3) **Stress test bina submit.** (4) **Rating ke peeche bhagna, seekhna chhod dena.** (5) **Contest ke baad upsolve na karna.** (6) **Official niyam/rating seema bina dekhe maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2, 1e6 integers
// input : cin default 290.8 ms | sync off + tie(nullptr) 43.8 ms | scanf 57.3 ms ; sum same
// output: endl 159.3 ms (/dev/null) / 336.1 ms (file) | "\\n" 30.1 ms / 52.7 ms ; files identical (cmp)

#include <bits/stdc++.h>
using namespace std;
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n; cin >> n;
    // ... solve ...
    cout << n << "\\n";          // endl nahi
}`, note:NOTE},
  mistakes:[
    `**Bade input par cin ko default sync ke saath chalana.** Asli 10 lakh ints par 290.8 ms vs sync off 43.8 ms.`,
    `**Bahut output par endl.** Har endl flush karta; asli 10 lakh lines par 159.3 ms (/dev/null) vs "\\n" 30.1 ms.`],
  quiz:[
    {q:`Fast I/O ke do kadam?`, a:`**ios::sync_with_stdio(false) aur cin.tie(nullptr).**`},
    {q:`endl dheema kyon?`, a:`**Har baar buffer flush karta.**`}],
  recap:`Div 3/4, kyon C++, fast input (asli), fast output (asli), endl, mashine, stress test, contest, hacks, upsolving, galtiyan.`,
  can:[`C++ me fast I/O set kar sakte ho.`, `Contest se pehle stress test chala sakte ho.`]},

{ i:6, icon:'building', title:'LeetCode Premium — company-specific questions (Google, Amazon, Meta, Microsoft)',
  hook:`**LeetCode Premium** ek paid plan hai jisme (mere jaankari ke mutabik) **company-wise question lists** milti hain. **Maine Premium login karke nahi dekha, na uska price/features check kiye;** ye sab **verify karo** leetcode.com par (price badalta rehta). Is page me koi "is company me ye aata" jaisi list nahi, aur koi asli aankda nahi. Jo **kaam ki baat** hai: company-list ko **ratna nahi, patterns pakke hone ke baad calibration** ke liye use karo. Hisaab (asli ginti): Months 3-8 ke 200 problems ka pace **~1.11 problems per din** tha; Month 9 ka pace plan me tay nahi (mock/timed practice pe zor).`,
  points:[
    `**Kya hai:** **paid plan; company tags aur frequency jaise features (mere jaankari ke mutabik).** **Maine nahi dekha, verify karo.**`,
    `**Price/features:** **badalte rehte hain; leetcode.com par dekho.** **Yahan koi price nahi likha.**`,
    `**Zaroori nahi:** **NeetCode 150 / Blind 75 aur free problems se bahut kuch ho jaata (meri raay, naapa nahi).** **Premium tab socho jab ek khaas company ki taiyaari ho.**`,
    `**Company-list ka sahi use:** **patterns pakke (Chapters 4.3-4.4) hone ke baad us company ke sawalon se calibrate karo ki kaunse pattern zyada.**`,
    `**List ratna kyon bekaar:** **companies sawal badalti rehti, list purani ho sakti, aur naya sawal aaya to ratne se kaam nahi chalta.**`,
    `**Frequency par bharosa:** **frequency dikhane wale aankde kitne bharosemand hain, maine nahi jaanchaa; seedhe bharosa mat karo.**`,
    `**Free vikalp:** **company-tag ke bina bhi pattern-wise practice (neetcode.io), apni mock interviews.**`,
    `**Interview ki taiyaari ka hissa:** **sirf coding nahi; system design aur behavioral bhi (agla page).**`,
    `**Hisaab (asli):** **Months 3-8 ke 200 problems ka pace ~1.11 per din tha; Month 9 me ginti ki jagah mock/timed practice par zor (plan ne ginti tay nahi ki).**`,
    `**Sahi sawal poochho:** **"is company ka interview kaisa hota" recruiter se pucho (kitne rounds, kaunsa format).** **List se behtar jaankari wahi.**`,
    `**Galtiyan:** (1) **Premium sirf list ratne ke liye lena.** (2) **Price/features bina jaanche maan lena.** (3) **Frequency aankde ko pakka maan lena.** (4) **Patterns pakke kiye bina company-list.** (5) **Recruiter se format na poochna.** (6) **Sirf coding par dhyan.**`
  ],
  code:{demo:false, src:`# Asli hisaab (Python)
print(round(200 / (6*30), 2))   # 1.11 problems per day (Months 3-8, 200 problems; Month 9 ka pace tay nahi)
# LeetCode Premium: price/features/company-lists maine check nahi kiye - leetcode.com par verify karo.
# Company-list = patterns pakke hone ke baad calibration; ratna nahi.`, note:NOTE},
  mistakes:[
    `**Premium sirf company-list ratne ke liye lena.** Companies sawal badalti rehti; ratna naye sawal par kaam nahi aata.`,
    `**Price ya features bina jaanche maan lena.** Maine Premium nahi dekha; leetcode.com par verify karo.`],
  quiz:[
    {q:`Company-list ka sahi use?`, a:`**Patterns pakke hone ke baad calibration ke liye, ratna nahi.**`},
    {q:`Premium ke baare me kya verify karein?`, a:`**Price, features, company tags; maine check nahi kiye.**`}],
  recap:`Kya hai, price/features, zaroori nahi, sahi use, ratna kyon bekaar, frequency, free vikalp, taiyaari ka hissa, hisaab, recruiter se poochho, galtiyan.`,
  can:[`Company-list ko calibration ke liye use kar sakte ho.`, `Premium ki zaroorat par khud faisla le sakte ho.`]},

{ i:7, icon:'users', title:'Interview: On-site: 2 coding + 1 system design + behavioral. Prepare all 3.',
  hook:`Syllabus ka kehna: **On-site me 2 coding + 1 system design + behavioral, teeno ki taiyaari karo.** **Ye ek aam format hai, har company ka alag; recruiter se verify karo** (maine kisi company ka asli format check nahi kiya). Coding ki taiyaari is course ke chapters me hui; **system design** aur **behavioral** ke liye alag taiyaari. Asli ek **ginti**: 10 lakh requests/din = **~11.57 per second (average)**, 10 crore/din = **~1157.4**, 100 crore/din = **~11,574** per second; ye system design me **andaza** lagane ki ginti hai (peak average se alag, zyada).`,
  points:[
    `**Format (syllabus ke mutabik):** **2 coding rounds + 1 system design + behavioral.** **Companies/roles ke hisaab se badalta; recruiter se verify karo.**`,
    `**Coding (2 rounds):** **Ch1 ka UMPIRE: samjho, brute, behtar, edge cases, test, complexity.** **Bolkar (think aloud).**`,
    `**System design:** **kuch bada (jaise URL shortener, chat) design karna: requirements, andaza (users, requests), data model, API, scale, trade-offs.** **Is course ke Stage 4.5 me iske pages alag se nahi; dusre stages/resources dekho.**`,
    `**Ginti (asli):** **requests per second = per din / 86,400.** **10 lakh/din = 11.57; 10 crore/din = 1157.4; 100 crore/din = 11,574.**`,
    `**Ginti ka dhyan:** **ye average hai; peak aksar kai guna zyada (kitna, system par depend, maine yahan koi guna tay nahi kiya).**`,
    `**Behavioral:** **"koi mushkil situation batao", "team me jhagda", "galti jo ki"; jawab ka ek dhancha jaise STAR (Situation, Task, Action, Result).** **STAR ek aam dhancha hai, verify karo; ye meri salah, naapi nahi.**`,
    `**Behavioral ki taiyaari:** **3-5 apni kahaniyan likho (project, galti, teamwork, deadline), har ek ko 2 minute me kehna practice karo.**`,
    `**Teeno ko samay:** **coding par sabse zyada (is course ka hissa), par baaki do ko bilkul chhodo mat.** **Ye meri salah.**`,
    `**Mock:** **coding, design aur behavioral teeno ke mock.** **(Month 9 wale mock page se judta.)**`,
    `**Sawal poochna:** **round ke ant me interviewer se sawal; taiyaar rakho.**`,
    `**Galtiyan:** (1) **Sirf coding ki taiyaari.** (2) **Behavioral ko halka lena.** (3) **System design me seedha solution (requirements pooche bina).** (4) **Format maan lena bina recruiter se pooche.** (5) **Behavioral kahaniyan yaad hi na rakhna.** (6) **Peak ko average maan lena.**`
  ],
  code:{demo:false, src:`# Asli ginti (Python): requests per second = per day / 86400
for per_day in (1_000_000, 100_000_000, 1_000_000_000):
    print(per_day, round(per_day / 86400, 2))
# 1000000 -> 11.57 ; 100000000 -> 1157.41 ; 1000000000 -> 11574.07  (average, peak alag aur zyada)
# On-site format (2 coding + 1 system design + behavioral): syllabus ke mutabik, recruiter se verify karo`, note:NOTE},
  mistakes:[
    `**Sirf coding ki taiyaari karna.** Syllabus ke mutabik system design aur behavioral bhi hote hain; teeno ki taiyaari karo.`,
    `**On-site ka format maan lena.** Har company ka alag; recruiter se pucho aur verify karo.`],
  quiz:[
    {q:`On-site ka (syllabus ke mutabik) format?`, a:`**2 coding + 1 system design + behavioral.**`},
    {q:`10 crore requests/din ka per second?`, a:`**Lagbhag 1157.4 (average).**`}],
  recap:`Format, coding, system design, ginti (asli), ginti ka dhyan, behavioral, behavioral taiyaari, samay, mock, sawal poochna, galtiyan.`,
  can:[`Teeno rounds ki taiyaari ka plan bana sakte ho.`, `Requests per second ka andaza nikal sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));

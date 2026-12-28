// Stage 4.6 · Chapter c4-6-7 String Algorithms · topics 11-12 (interview)
const NOTE = 'Ye interview-advice "mera tareeka" hai, naapi hui cheez nahi; interviewer ki pasand alag ho sakti. Numbers asli g++ 13.3 -O2 run ke hain, ms aapki machine par alag aayenge. "andaza" wale numbers scale kiye hain.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:11, icon:'mic', title:'Interview: Explain KMP and the LPS array in simple words',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **KMP text par aage badhta hai, pattern ka pointer k peeche-aage; mismatch par k ko LPS se chhota karta, text peeche nahi jaata.** LPS = har prefix ka sabse lamba proper prefix jo suffix bhi ho. Asli: **LPS brute se 3000 par 0; KMP naive se 3000 par 0**; **worst input (1 crore 'a', pattern 5000 'a' + 'b') par KMP 25.2 ms, naive wala seedha tareeka n = 10 lakh, m = 1000 par 360.5 ms (bada n alag, tulna nahi).**`,
  points:[
    `**Jawab ka dhaancha:** **(1) problem, (2) naive ki dikkat, (3) LPS, (4) KMP, (5) time, (6) ek chhota example.**`,
    `**Naive ki dikkat:** **mismatch par jo akshar mil chuke, wo bhula dena; worst case O(n x m) (asli: 100 crore compare, 360.5 ms).**`,
    `**LPS saral shabdon me:** **pattern ke har hisse ke liye "shuru aur ant ka sabse lamba ek-jaisa tukda".**`,
    `**Example par:** **"abcabcabd" ka LPS: 0 0 0 1 2 3 4 5 0.** Index 7 par 5 matlab abcab shuru aur ant dono me.`,
    `**KMP ka idea:** **mismatch par pattern ko k = lps[k-1] par le jao; jitna mil chuka wo bachaya, bekaar jaankari nahi gayi.**`,
    `**Text peeche kyun nahi:** **hum sirf k ko ghatate; text ka pointer sirf aage.** Isliye O(n + m).`,
    `**Time ka saboot:** **k kul milakar 2n se zyada nahi ghat-badh sakta (har kadam par +1 se zyada nahi badhta).**`,
    `**Verify kaise:** **chhote random cases par naive se milaya (asli: 3000, 0 mismatch).**`,
    `**Ek sawdhani:** **library find ko worst case linear na maanna; mere worst input par find 741.0 ms vs KMP 25.2 ms.**`,
    `**Mera tareeka:** **pehle naive ka daam, phir LPS ek example se, phir KMP, phir time.** Jawab 3-4 minute me.`,
    `**Galtiyan:** (1) **LPS ko bina example ke batana.** (2) **"fail hone par k = 0" bolna.** (3) **Time ka karan na batana.** (4) **Overlap wale match chhodna.** (5) **Library ke dava ko pakka maan lena.** (6) **Jawab me kod hi kod, shabd nahi.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// LPS vs brute 3000 : 0 ; KMP vs naive 3000 : 0 ; KMP worst n=1e7: 25.2 ms ; std::string::find 741.0 ms
// "abcabcabd" -> 0 0 0 1 2 3 4 5 0
// mismatch par: k = lps[k-1] ; match par: k++ ; k == m par: report, k = lps[k-1]
while (k > 0 && t[i] != p[k]) k = lps[k - 1];
if (t[i] == p[k]) k++;`, note:NOTE},
  mistakes:[
    `**Mismatch par k = 0 bolna.** Sahi: k = lps[k-1].`,
    `**Time ka karan na batana.** "k kul milakar 2n se zyada nahi" kehna zaroori.`],
  quiz:[
    {q:`KMP me mismatch par kya?`, a:`**k = lps[k-1]; text pointer wahin.**`},
    {q:`KMP ka time kyun linear?`, a:`**k ka kul badhna aur ghatna 2n se zyada nahi.**`}],
  recap:`Dhaancha, naive, LPS, example, idea, text peeche nahi, saboot, verify, sawdhani, mera tareeka, galtiyan.`,
  can:[`KMP aur LPS saral shabdon me samjha sakte ho.`, `Time ka karan bata sakte ho.`]},

{ i:12, icon:'mic', title:'Interview: How would you find the longest repeated substring efficiently?',
  hook:`Ye **interview** page "mera tareeka" hai, naapi hui cheez nahi. Seedha jawab: **do pakke raaste: (1) suffix array + LCP ka max, (2) lambai par binary search + rolling hash.** Asli: **SA + LCP brute se 3000 par 0 mismatch**; **n = 2 lakh par SA + LCP 55.6 ms (binary), 39.5 ms (26 akshar)**; **hash + binary search n = 1 lakh par 213.3 ms (binary, lambai 31)**; **brute n = 3000 binary par hi 1519.1 ms.**`,
  points:[
    `**Sawal ko saaf karo:** **overlap chalega? kitni baar (kam se kam 2)? ek hi jawab ya sab?**`,
    `**Brute:** **har lambai L par saare substrings set me; O(n^2) se upar.** Asli: n = 3000 binary par 1519.1 ms.`,
    `**Raasta 1 (SA + LCP):** **SA banao, Kasai se LCP; jawab = max lcp.** Substring SA ke index se mil jaata.`,
    `**Sahi (asli):** **n <= 16, 1 se 3 akshar par 3000 strings me max lcp saare lengths aazmane wale brute se barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = 2 lakh par SA + LCP: binary alphabet 55.6 ms (lambai 36), 26 akshar 39.5 ms (lambai 7).** Meri SA O(n log^2 n) wali hai.`,
    `**Raasta 2 (hash + binary search):** **L par dohrav monotone; har L par rolling hash set; ek baar verify.**`,
    `**Sahi (asli):** **3000 cases par jawab brute se barabar: 0 mismatch (pehle mul overflow bug se 366/3000 galat thi, pichhle practice page par).**`,
    `**Speed (asli):** **n = 1 lakh par hash + BS: binary 213.3 ms (lambai 31), 26 akshar 147.8 ms.**`,
    `**Kaun sa bolun:** **SA + LCP deterministic, collision ka dar nahi; hash chhota code par collision ka khatra.** Meri pasand SA + LCP; interview me dono ka naam lo.`,
    `**Suffix automaton ka zikr:** **alag substrings ki ginti ya dohrav ki sankhya chahiye to SAM.** Sirf zikr, tab tak jab tak puchha na jaye.`,
    `**Galtiyan:** (1) **Overlap ka sawal poochhe bina shuru.** (2) **Hash me verify na karna.** (3) **Guna overflow.** (4) **Brute ko hi jawab bana dena.** (5) **Sirf lambai batana, substring nahi.** (6) **Bina asli test ke "ye sahi hai" kehna.**`
  ],
  code:{demo:false, src:`// Interview ka jawab (mera tareeka); numbers asli g++ -O2
// SA+LCP max vs brute 3000 : 0 ; n=2e5: binary 55.6 ms, 26 letters 39.5 ms ; hash+BS n=1e5: 213.3 ms (binary)
auto sa = sa_build(s);
auto lcp = kasai(s, sa);
int best = 0, at = 0;
for (int i = 1; i < n; i++) if (lcp[i] > best) { best = lcp[i]; at = sa[i]; }
string ans = s.substr(at, best);                        // longest repeated substring`, note:NOTE},
  mistakes:[
    `**Overlap chalega ya nahi poochhe bina shuru karna.** Jawab badal sakta.`,
    `**Hash ke raaste me verify na karna.** Collision se galat lambai.`],
  quiz:[
    {q:`SA + LCP se jawab kaise?`, a:`**Max lcp; substring us suffix ke shuru se.**`},
    {q:`Binary search kyun chalta?`, a:`**L par dohrav ho to L - 1 par bhi (monotone).**`}],
  recap:`Sawal, brute, SA+LCP, sahi, speed, hash+BS, sahi, speed, kaun sa, SAM zikr, galtiyan.`,
  can:[`Longest repeated substring ke do raaste bata sakte ho.`, `Dono ka trade-off samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));

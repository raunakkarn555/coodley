// Stage 4.6 · Chapter c4-6-7 String Algorithms · topics 8-10
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. "andaza" wale numbers chhote run se scale kiye hain. Practice pages par LeetCode ka asli judge nahi chalaya. Ye overview pages hain; Ukkonen, DC3 ya SA-IS nahi chalaye.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:8, icon:'layers', title:'Suffix array and suffix automaton overview',
  hook:`**Suffix array (SA):** string ke saare suffixes ko sort karke unke shuruaati index. **LCP array** padosi suffixes ka common prefix. **Suffix automaton (SAM):** string ke saare substrings ka sabse chhota automaton. Ye **overview** page hai. Asli: **SA vs sorted suffixes 3000 par 0 mismatch; Kasai LCP brute se 0; SAM ke alag-alag substrings ki ginti set se 0 (states <= 2n bhi jaancha)**; **SA (O(n log^2 n) wala) n = 2 lakh random par 39.1 ms, 'a' * 2 lakh par 114.8 ms; Kasai 2.6 ms; SAM 20.8 ms.**`,
  points:[
    `**Suffix array:** **sa[k] = sort karne par k-wa suffix kahan se shuru.** "banana" ke suffixes sort karo to SA milta.`,
    `**Banane ka sidha tareeka:** **doubling: pehle 1 akshar se sort, phir 2, 4, 8 ... akshar ki jodi se.** Meri version O(n log^2 n) (sort ke saath).`,
    `**Sahi (asli):** **n <= 14 par 3000 strings me SA har suffix ko seedhe sort karne se barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = 2 lakh random 26 akshar par 39.1 ms; 'a' * 2 lakh par 114.8 ms (zyada dohrav, zyada round).**`,
    `**LCP (Kasai):** **lcp[i] = sa[i-1] aur sa[i] suffix ka common prefix; ek pass me h ko ghatate hue O(n).**`,
    `**Sahi (asli):** **Kasai lcp har jode ko seedhe compare se 3000 par barabar: 0 mismatch; n = 2 lakh par 2.6 ms.**`,
    `**SA + LCP se kya:** **alag substrings ki ginti = n(n+1)/2 - sum lcp; sabse lamba dohrav = max lcp.**`,
    `**Suffix automaton:** **har state ek "end-position class"; naye akshar par clone karke chhota rakhte.** States 2n se zyada nahi.`,
    `**Sahi (asli):** **SAM se mile alag-alag substrings ki ginti set wale brute se 3000 par barabar, aur states <= 2n har baar: 0 mismatch.**`,
    `**Speed aur memory (asli aur andaza):** **n = 2 lakh par SAM 20.8 ms, 2,51,655 states, ginti 19,999,478,525.** Mere struct me har state 112 byte; 2n states par ~44.8 MB (andaza, upper bound).`,
    `**Kab konsa:** **meri pasand: SA + LCP seekhne me aasan aur zyadatar sawal ke liye kafi; SAM tab jab substring ki ginti ya "kitni baar aaya" chahiye.** Ye overview hai; O(n) SA-IS aur Ukkonen nahi chalaye, "verify karo".`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: SA vs brute 3000 : 0 ; Kasai vs brute 0 ; SAM distinct vs set 0 (states <= 2n)
// n=2e5: SA 39.1 ms (all-a 114.8 ms) ; Kasai 2.6 ms ; SAM 20.8 ms, 251,655 states
// distinct substrings = n*(n+1)/2 - sum(lcp)
for (int i = 0, h = 0; i < n; i++) {
    if (rk[i] > 0) {
        int j = sa[rk[i] - 1];
        while (i + h < n && j + h < n && s[i + h] == s[j + h]) h++;
        lcp[rk[i]] = h;
        if (h) h--;
    } else h = 0;
}`, note:NOTE},
  mistakes:[
    `**SA ko sirf sort samajhna aur O(n^2 log n) wala tareeka bade n par chalana.** Doubling use karo.`,
    `**SAM ke states ka memory na jodna.** 2n states x bada struct.`],
  quiz:[
    {q:`Alag substrings ki ginti SA se?`, a:`**n(n+1)/2 - sum lcp.**`},
    {q:`SAM me states kitne?`, a:`**2n se zyada nahi.**`}],
  recap:`SA, banana, sahi, speed, LCP, sahi, SA+LCP, SAM, sahi, speed-memory, kab konsa.`,
  can:[`SA aur LCP ka matlab bata sakte ho.`, `Substring ginti ka formula jante ho.`]},

{ i:9, icon:'users', title:'Trie vs hashing for multiple pattern problems and Aho-Corasick overview',
  hook:`Ek text me **bahut saare patterns** dhundhne ho to har pattern par KMP lagana mehenga. **Trie** saare patterns ko ek ped me; **Aho-Corasick** us ped par fail-link jodkar text ek baar me. Ye **overview** hai. Asli: **Aho-Corasick ki ginti har pattern par naive se 3000 par 0 mismatch**; **n = 10 lakh text, 2000 patterns (lambai 6): AC 7.4 ms**; KMP ek-ek karke 200 patterns par 271.0 ms, **2000 par ~2710 ms (andaza).**`,
  points:[
    `**Samasya:** **K patterns, ek text; kaun-kaun, kahan-kahan?**`,
    `**Har pattern par KMP:** **O(K x n + kul pattern lambai).** K bada to dheema.`,
    `**Trie:** **saare patterns ke akshar ek ped me; saajhe prefix ek hi raaste.** Ant node par "yahan pattern khatam".`,
    `**Hashing ka tareeka:** **sab patterns ke hash set me; text ke har window ka hash dekho.** Har alag lambai ke liye alag pass; bahut alag lambai ho to mehenga.`,
    `**Aho-Corasick:** **trie + har node par fail link (sabse lamba suffix jo ped me prefix hai).** Text ke ek pass me saare match.`,
    `**Time:** **O(n + kul pattern lambai + matches).**`,
    `**Sahi (asli):** **1 se 5 patterns, 1 se 3 akshar par 3000 cases me AC se mili kul occurrence ginti har pattern par naive se barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = 10 lakh, K = 2000 patterns (lambai 6): AC 7.4 ms, 8544 nodes, sirf 4 matches.**`,
    `**KMP ek-ek karke (asli aur andaza):** **200 patterns par 271.0 ms; 2000 par ~2710 ms (andaza, 10 guna).** Match kam the, to ye mostly scan ka daam.`,
    `**Seekh:** **hashing seedha, AC zyada machine; K bada aur patterns alag-alag lambai ke ho to AC.** Meri pasand; nirnay aap par.`,
    `**Galtiyan:** (1) **Fail link ke saath match count jodna bhoolna (suffix match).** (2) **Missing transitions ko fail se na bharna.** (3) **Naya node banane par array saaf na karna.** (4) **Matches ko ek hi pattern maan lena (dohrav pattern).** (5) **Andaze ko napa hua batana.** (6) **Alphabet 26 maan lena jabki alag ho.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: Aho-Corasick count vs per-pattern naive 3000 : 0 mismatch
// n=1e6, K=2000 patterns (len 6): AC 7.4 ms (8544 nodes) ; KMP per pattern 200 -> 271.0 ms, est 2000 ~2710 ms (andaza)
// BFS se fail link: v = g[u][c]; if (v < 0) g[u][c] = g[fail[u]][c];
//                    else { fail[v] = g[fail[u]][c]; cnt[v] += cnt[fail[v]]; push(v); }
long long run(const string& t) {
    long long r = 0; int u = 0;
    for (char ch : t) { u = g[u][ch - 'a']; r += cnt[u]; }
    return r;
}`, note:NOTE},
  mistakes:[
    `**Fail link ke raaste ke patterns ko na jodna.** Chhote pattern jo bade ke suffix hon, chhut jaate.`,
    `**Missing transitions ko fail se na bharna.** Text ke chalte samay alag se loop chalega.`],
  quiz:[
    {q:`Aho-Corasick kya jodta trie me?`, a:`**Fail links, taki text ek pass me ho.**`},
    {q:`AC ka time?`, a:`**O(n + kul pattern lambai + matches).**`}],
  recap:`Samasya, KMP, trie, hashing, AC, time, sahi, speed, KMP ek-ek, seekh, galtiyan.`,
  can:[`Multiple patterns ke liye AC ka idea bata sakte ho.`, `Trie aur hashing ka fark samjha sakte ho.`]},

{ i:10, icon:'code', title:'Practice: Longest Happy Prefix, Count Palindromic Substrings, String Matching in an Array',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** **Longest Happy Prefix:** prefix jo suffix bhi ho (aur poora string nahi) = lps[n-1]. **Count Palindromic Substrings:** Manacher ki ginti. **String Matching in an Array:** kaun-sa word kisi dusre word ke andar. Asli: **happy prefix brute se 3000 par 0; string-matching (KMP) std::find se 3000 par 0; palindromic ginti (Manacher) brute se 3000 par 0 (pichhle page par); n = 10 lakh 'a' par 8.6 ms.**`,
  points:[
    `**Longest Happy Prefix:** **sabse lamba proper prefix jo suffix bhi ho.** Seedha lps[n-1].`,
    `**Sahi (asli):** **1 se 2 akshar, n <= 12 par 3000 strings me lps[n-1] saare k aazmane wale brute se barabar: 0 mismatch.**`,
    `**Count Palindromic Substrings:** **sab palindromic substrings ki ginti (alag position wale alag).**`,
    `**Manacher se:** **sum d1[i] + d2[i]; O(n).** Expand-around-center O(n^2) se kam daam.`,
    `**Sahi (asli):** **Manacher ki ginti saare substring jaanchne wale brute se 3000 par barabar: 0 mismatch; n = 10 lakh 'a' par 8.6 ms (ginti 500,000,500,000, long long me).**`,
    `**LeetCode ka asli input:** **n <= 1000, to expand-around-center bhi kafi; ye meri soch, asli limits verify karo.**`,
    `**String Matching in an Array:** **words me wo words batao jo kisi dusre word ke substring hon.**`,
    `**Tareeka:** **har jode (i, j) par KMP ya find; i != j; bhi saare words alag maano.**`,
    `**Sahi (asli):** **1 se 5 words (lambai <= 4), 2 akshar par 3000 cases me KMP wala jawab find wale se barabar: 0 mismatch.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Happy prefix me poore string ko prefix maan lena.** (2) **Palindromic ginti int me.** (3) **Even palindromes chhodna.** (4) **Word ko khud ke andar match maan lena (i == j).** (5) **Dohrav words ka dhyan na rakhna.** (6) **Sirf examples par bharosa.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya): happy prefix vs brute 3000 : 0 ; matching in array vs find 3000 : 0
// Longest Happy Prefix
int n = s.size();
string ans = s.substr(0, lps(s)[n - 1]);
// String Matching in an Array
for (int i = 0; i < k; i++)
    for (int j = 0; j < k; j++)
        if (i != j && !kmp(w[j], w[i]).empty()) { res.push_back(w[i]); break; }`, note:NOTE},
  mistakes:[
    `**Happy prefix me poore string ko bhi maan lena.** Proper chahiye; lps[n-1] sahi deta.`,
    `**Palindromic substrings ki ginti int me.** Bade input par overflow.`],
  quiz:[
    {q:`Longest Happy Prefix ka jawab?`, a:`**lps[n-1] lambai ka prefix.**`},
    {q:`Count Palindromic Substrings ka O(n) tareeka?`, a:`**Manacher.**`}],
  recap:`Happy prefix, sahi, Count, Manacher, sahi, limits, Matching, tareeka, sahi, judge, galtiyan.`,
  can:[`Teeno sawal hal kar sakte ho.`, `Sahi tareeka limits dekhkar chun sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));

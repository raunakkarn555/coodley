// Stage 4.6 · Chapter c4-6-7 String Algorithms · topics 0-3
const NOTE = 'Sab ginti/timing asli g++ 13.3 -O2 (2-core sandbox) par chali; ginti pakki hai, ms numbers aapki machine par alag aayenge. Practice pages par LeetCode ka asli judge nahi chalaya.';
const S=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
module.exports = [
{ i:0, icon:'search', title:'Naive pattern matching and its worst case',
  hook:`Sawal: bade text me chhota pattern kahan-kahan aata hai? **Naive tareeka:** text ki har position par pattern ko shuru se compare karo. Jaise **kitaab me ek shabd dhundhna, har panne par shuru se milana.** Random text par ye tez hai, par **worst case me O(n x m).** Asli run: **n = 10 lakh 'a', pattern 999 'a' + 'b' (m = 1000): naive me 99,80,01,999 (lagbhag 100 crore) compare, 360.5 ms; KMP 2.5 ms.** Random text par wahi naive sirf 39,789 compare, 1.0 ms.`,
  points:[
    `**Naive idea:** **har shuruaati position i par t ka i se m akshar p se milao; pehla farak milte hi agli i par jao.**`,
    `**Time:** **worst O(n x m), memory O(1).** Kitni baar milane ka kaam hota wo text aur pattern ki shakl par nirbhar.`,
    `**Random text (asli):** **n = 10 lakh, m = 1000, 26 akshar: sirf 39,789 compare, 1.0 ms.** Zyadatar position par pehla hi akshar galat nikalta.`,
    `**Worst case (asli):** **t = 10 lakh 'a', p = 999 'a' + 'b': 99,80,01,999 compare, 360.5 ms.** Har position par 999 akshar mil jaate aur aakhri par fail.`,
    `**Wahi input KMP par (asli):** **2.5 ms.** Dono ke jawab barabar (koi match nahi).`,
    `**Nuksaan kahan:** **bahut repeat wale texts (DNA, 'aaaa', 'abab') me naive dheema.** Isiliye KMP aur Z jaise algorithm.`,
    `**Naive ki asli samasya:** **jo akshar pehle mil chuke the, fail hone par unhe bhula dena.** Ye jankari bekaar jaati.`,
    `**Doosre tareeke ka idea:** **fail hone par pattern ke apne prefix-suffix ke dohrav ki jankari se peeche na jana.**`,
    `**Kab naive theek:** **chhote input, ek hi baar ka kaam, ya random text.** Seedhe naive likhna kam bug wala.`,
    `**Library ka note:** **std::string::find ka worst case linear hone ka vaada nahi (agle pages par asli number).** Verify karo apne compiler ke liye.`,
    `**Galtiyan:** (1) **Worst case ko random test se napna.** (2) **Pattern text se lamba ho to bhi loop chalana.** (3) **Loop ki seema i + m <= n bhoolna.** (4) **Compare ko O(1) maan lena jabki wo O(m).** (5) **Khaali pattern ka case.** (6) **Sirf ek test par bharosa.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: n=1e6, pattern = 999 'a' + 'b'
// naive: 998,001,999 compares, 360.5 ms | KMP 2.5 ms | random text naive: 39,789 compares, 1.0 ms
for (int i = 0; i + m <= n; i++) {
    int j = 0;
    while (j < m && t[i + j] == p[j]) j++;
    if (j == m) report(i);
}`, note:NOTE},
  mistakes:[
    `**Naive ko random text par napkar tez maan lena.** Worst input par 100 crore compare.`,
    `**Loop ki seema i + m <= n bhoolna.** Text ke bahar padhna hota.`],
  quiz:[
    {q:`Naive ka worst case?`, a:`**O(n x m), jaise 'aaa...a' text aur 'aaa...ab' pattern.**`},
    {q:`Naive kahan bekaar jaankari phenkta?`, a:`**Fail hone par pehle mile aksharon ko bhula deta.**`}],
  recap:`Naive idea, time, random, worst, KMP, nuksaan, samasya, doosra idea, kab theek, library note, galtiyan.`,
  can:[`Naive matching ka worst case bata sakte ho.`, `Dekh sakte ho kab dohrav dheema karta.`]},

{ i:1, icon:'columns', title:'Prefix function / LPS array — computing it',
  hook:`**LPS (prefix function):** string ke har prefix ke liye **sabse lamba proper prefix jo usi prefix ka suffix bhi ho.** Jaise "abcabcabd" ka LPS: 0 0 0 1 2 3 4 5 0. Ye KMP ka dil hai. Asli: **LPS har prefix ke liye alag brute se 3000 random strings par 0 mismatch**; **n = 1 crore binary string par 81.1 ms.**`,
  points:[
    `**Matlab:** **lps[i] = prefix s[0..i] ka sabse lamba proper (poora nahi) prefix jo suffix bhi hai.**`,
    `**Example (asli):** **"abcabcabd" ka LPS: 0 0 0 1 2 3 4 5 0.** Aur "aabaaab" ka: 0 1 0 1 2 2 3.`,
    `**Padhna:** **abcabcab (index 7) par 5 matlab abcab dono taraf (shuru aur ant) hai.**`,
    `**Banane ka idea:** **lps[i] ko lps[i-1] se badhao: agla akshar match to k + 1.**`,
    `**Match na ho to:** **k = lps[k-1] par jao (chhota prefix-suffix) aur dobara try karo, jab tak k = 0.**`,
    `**Time:** **O(n) amortised.** k kul milakar 2n se zyada nahi ghat-badh sakta, kyunki har i par k sirf +1 badhta.`,
    `**Sahi (asli):** **n <= 14, 1 se 3 akshar par 3000 random strings me LPS har prefix ke seedhe brute (saare k aazmao) se barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = 1 crore random binary string par 81.1 ms.**`,
    `**Seedha use:** **n - lps[n-1] chhoti se chhoti period hai (jahan dohrav sahi baithe).** Aage practice page par.`,
    `**Common soch ki galti:** **match na hone par k = 0 kar dena.** Ye galat; sahi k = lps[k-1].`,
    `**Galtiyan:** (1) **lps[0] ko 0 na rakhna.** (2) **while ki jagah if (sirf ek baar peeche).** (3) **k = 0 par seedha jana.** (4) **Proper ka matlab bhoolna (poora string khud ka prefix).** (5) **Index 1-based aur 0-based milana.** (6) **Haath se kuch example na chalana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: lps vs brute 3000 : 0 mismatch ; n=1e7 binary: 81.1 ms
// abcabcabd -> 0 0 0 1 2 3 4 5 0
vector<int> lps(const string& s) {
    int n = s.size();
    vector<int> p(n, 0);
    for (int i = 1; i < n; i++) {
        int k = p[i - 1];
        while (k > 0 && s[i] != s[k]) k = p[k - 1];
        if (s[i] == s[k]) k++;
        p[i] = k;
    }
    return p;
}`, note:NOTE},
  mistakes:[
    `**Match na hone par k = 0 kar dena.** Sahi k = lps[k-1], jab tak k = 0.`,
    `**while ki jagah if lagana.** Ek se zyada baar peeche jana pad sakta.`],
  quiz:[
    {q:`lps[i] kya hai?`, a:`**s[0..i] ka sabse lamba proper prefix jo suffix bhi hai.**`},
    {q:`Match fail par k kahan?`, a:`**k = lps[k-1].**`}],
  recap:`Matlab, example, padhna, idea, fail, time, sahi, speed, seedha use, soch ki galti, galtiyan.`,
  can:[`LPS haath se bhar sakte ho.`, `LPS ka code likh sakte ho.`]},

{ i:2, icon:'zap', title:'KMP search algorithm',
  hook:`**KMP:** pattern ka LPS pehle bana lo. Text par chalte hue **text ka pointer kabhi peeche nahi jaata**, sirf pattern ka k peeche kholta (LPS se). Time **O(n + m).** Asli: **KMP saare match naive se 3000 random cases par 0 mismatch**; **n = 1 crore binary, m = 20: 53.3 ms**; **worst (n = 1 crore 'a', pattern 5000 'a' + 'b'): KMP 25.2 ms, std::string::find 741.0 ms.**`,
  points:[
    `**Idea:** **text par aage badho; pattern ka k akshar match hai. Agla akshar match to k + 1; na ho to k = lps[k-1].**`,
    `**Text pointer peeche nahi:** **isi karan O(n + m).** k bhi kul 2n se zyada kam-zyada nahi hota.`,
    `**Poora match:** **k == m par jawab i - m + 1, phir k = lps[k-1] (overlapping matches ke liye).**`,
    `**Sahi (asli):** **n <= 29, pattern <= 5, 1 se 3 akshar par 3000 cases me KMP ke saare match positions naive ke barabar: 0 mismatch.**`,
    `**Speed (asli):** **n = 1 crore random binary, m = 20: 53.3 ms, 5 match.**`,
    `**Worst case (asli):** **n = 1 crore 'a', pattern 5000 'a' + 'b': KMP 25.2 ms.**`,
    `**Library ka numbers (asli):** **wahi worst input par std::string::find 741.0 ms, match nahi (npos).** Is libstdc++ me worst case linear nahi dikha; apne compiler par verify karo.`,
    `**Ek sawdhani:** **random input par find ka pehla match 0.05 ms me mila (jaldi mil gaya); wo KMP se barabari ka taula nahi.**`,
    `**Overlap:** **aaa me aa ke saare positions chahiye to k = lps[k-1] se aage badho.**`,
    `**Memory:** **O(m) LPS ke liye; text sirf ek baar padha.** Streaming ke liye bhi chalta.`,
    `**Galtiyan:** (1) **Match ke baad k = 0 kar dena (overlap miss).** (2) **Khaali pattern.** (3) **LPS galat.** (4) **Text pointer peeche karna.** (5) **Find ke worst case ko pakka linear maan lena.** (6) **Alag-alag input par tool ke ms ko barabar maan lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2: KMP vs naive (all occurrences) 3000 : 0 mismatch
// n=1e7 binary m=20: 53.3 ms | worst n=1e7 'a', m=5001: KMP 25.2 ms, std::string::find 741.0 ms
vector<int> kmp(const string& t, const string& p) {
    vector<int> res, f = lps(p);
    int k = 0;
    for (int i = 0; i < (int)t.size(); i++) {
        while (k > 0 && t[i] != p[k]) k = f[k - 1];
        if (t[i] == p[k]) k++;
        if (k == (int)p.size()) { res.push_back(i - k + 1); k = f[k - 1]; }
    }
    return res;
}`, note:NOTE},
  mistakes:[
    `**Match ke baad k = 0 kar dena.** Overlapping match chhut jaate; k = lps[k-1].`,
    `**std::string::find ko hamesha linear maan lena.** Mere worst input par 741.0 ms vs KMP 25.2 ms.`],
  quiz:[
    {q:`KMP ka time?`, a:`**O(n + m).**`},
    {q:`Poora match milne par?`, a:`**Position likho aur k = lps[k-1].**`}],
  recap:`Idea, pointer, poora match, sahi, speed, worst, library, sawdhani, overlap, memory, galtiyan.`,
  can:[`KMP likh sakte ho.`, `Library ke dava par andha bharosa nahi karte.`]},

{ i:3, icon:'code', title:'Practice: Find the Index of the First Occurrence in a String, Repeated Substring Pattern, Shortest Palindrome',
  hook:`Ye **practice** ka reading-page hai; **LeetCode ka asli judge NAHI chalaya.** Teen sawal, teeno LPS/KMP se. **First Occurrence:** KMP ka pehla match. **Repeated Substring Pattern:** lps[n-1] > 0 aur n % (n - lps[n-1]) == 0. **Shortest Palindrome:** s + "#" + reverse(s) ka LPS. Asli: **teeno apne brute se 3000 random par 0 mismatch (repeated 0, shortest palindrome 0, strStr 0).**`,
  points:[
    `**First Occurrence:** **KMP ka pehla match, na mile to -1; khaali needle par 0.**`,
    `**Sahi (asli):** **3000 random cases me KMP ka pehla index std::string::find ke barabar: 0 mismatch.**`,
    `**Repeated Substring Pattern:** **string kya kisi chhote tukde ko kai baar dohra kar bani?**`,
    `**LPS ka trick:** **p = lps[n-1]; jawab true jab p > 0 aur n % (n - p) == 0.** n - p sabse chhota possible tukda.`,
    `**Sahi (asli):** **1 se 2 akshar, n <= 12 par 3000 strings me ye shart har lambai l (jo n ko baante) aazmane wale brute se barabar: 0 mismatch.**`,
    `**Shortest Palindrome:** **s ke aage kam se kam akshar jodkar palindrome banao.**`,
    `**Trick:** **c = s + "#" + reverse(s), lps[last] = s ka sabse lamba palindromic prefix.** Jawab = reverse ka bacha hissa + s.`,
    `**Sahi (asli):** **3000 random strings me jawab ke string har k aazmane wale brute se barabar: 0 mismatch.**`,
    `**Separator zaroori:** **# ke bina lps s ke bahar nikal sakta; # ko aise akshar se lo jo s me nahi.**`,
    `**Judge:** **LeetCode ka asli judge nahi chalaya; accept ka dava nahi.**`,
    `**Galtiyan:** (1) **Repeated ke liye p > 0 ki shart bhoolna.** (2) **n % (n - p) jaanchna bhoolna.** (3) **Shortest Palindrome me separator na lagana.** (4) **reverse ka galat hissa jodna.** (5) **Khaali needle.** (6) **Sirf examples par bharosa.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2 (LeetCode ka asli judge nahi chalaya): repeated 0, shortest palindrome 0, strStr 0 mismatch / 3000
// Repeated Substring Pattern
int n = s.size(), p = lps(s)[n - 1];
bool ok = p > 0 && n % (n - p) == 0;
// Shortest Palindrome
string r(s.rbegin(), s.rend());
auto q = lps(s + "#" + r);
string ans = r.substr(0, n - q.back()) + s;`, note:NOTE},
  mistakes:[
    `**Repeated Substring me sirf p > 0 dekhna.** n % (n - p) == 0 bhi chahiye.`,
    `**Shortest Palindrome me separator ke bina lps.** Prefix s ke bahar nikal sakta.`],
  quiz:[
    {q:`Repeated Substring Pattern ki shart?`, a:`**lps[n-1] > 0 aur n % (n - lps[n-1]) == 0.**`},
    {q:`Shortest Palindrome ka trick?`, a:`**s + "#" + reverse(s) ka LPS.**`}],
  recap:`First Occurrence, sahi, Repeated, trick, sahi, Shortest Palindrome, trick, sahi, separator, judge, galtiyan.`,
  can:[`LPS se teeno sawal hal kar sakte ho.`, `Separator ka karan samjha sakte ho.`]},
].map(t=>({...t,slug:S(t.title)}));

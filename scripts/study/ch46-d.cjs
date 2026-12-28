// Stage 4.1 · Chapter c4-1-1 C++ for Competitive Programming · topics 12-14
const NOTE = 'Sab output asli g++ 13.3 (Ubuntu, x86-64) par -O2 -std=c++17 se chale (2-core sandbox, 10 lakh numbers ki input file). Timing aapki machine/judge par alag aayegi: verify karo.';
module.exports = [
{ i:12, slug:'templates-function-templates-class-templates-template-specialization', icon:'copy', title:'Templates — function templates, class templates, template specialization',
  hook:`Template = **ek hi saancha, kai type ke liye**, jaise **ek hi cookie-cutter se alag-alag aate ke biscuit**. Ek baar likho, [[int]], [[double]], [[string]] sab par chale. **STL (vector<int>, map<K,V>) khud templates se bana.** Asli me **function template, class template, specialization, compile-time factorial aur type mismatch ka error**.`,
  points:[
    `**Function template:** [[template<typename T> T mx(T a, T b){ return a>b?a:b; }]]. **Asli me:** [[mx(3,7)]]=7, [[mx(2.5,1.5)]]=2.5, [[mx<long long>(3,7LL)]]=7, [[mx(string("a"),string("b"))]]="b". **Compiler har type ke liye alag function banata (compile-time, instantiation).** **Runtime kharcha nahi.**`,
    `**Type deduce aur mismatch (asli me):** [[mx(3,2.5)]] **compile error: "no matching function for call to 'mx(int, double)'; deduced conflicting types for parameter 'T' ('int' and 'double')".** **Hal: [[mx<double>(3,2.5)]] (type batao) ya do template parameters.** **Contest me [[max(a,b)]] me bhi yahi (int aur long long mix na karo).**`,
    `**Do type parameters aur auto return:** [[template<typename T, typename U> auto addv(T a,U b) -> decltype(a+b)]]. **Asli me [[addv(1,2.5)]]=3.5, [[addv(string("a"),"b")]]="ab".** **C++14 me [[auto]] return seedha.**`,
    `**Class template:** [[template<typename T> struct Stack{ vector<T> d; void push(T x){...} T pop(){...} };]]. **Asli me [[Stack<int>]] aur [[Stack<string>]] dono chale** (pop ne 2 aur "x" diya). **Type hamesha batana padta ([[Stack<int>]]); C++17 me constructor se deduce bhi (verify karo).** **Competitive me segment tree/DSU/matrix ko template karna aam.**`,
    `**Template specialization (kisi type ke liye alag):** **class: [[template<> struct Name<int>{...}]]; function: [[template<> string kind<bool>(bool)]].** **Asli me:** [[Name<int>::get()]]="int special", [[Name<double>::get()]]="generic"; [[kind(5)]]="generic", [[kind(true)]]="bool special". **Standard me [[vector<bool>]] aisa hi special hai (bit-packed; proxy return karta, jaal: @@auto& x = v[0]@@ kaam nahi karta: docs; verify karo).**`,
    `**Non-type parameter aur compile-time hisaab (asli me):** [[template<int N> struct Fact{ static const long long v=N*Fact<N-1>::v; }; template<> struct Fact<0>{ static const long long v=1; };]] -> [[Fact<10>::v]]=**3628800 compile ke samay hi.** **Aadhunik: [[constexpr]] function simple (docs).** **Contest me aksar array size ya mod ko template parameter banate: [[template<int MOD> struct Mint]].**`,
    `**Mod ka class (contest me aam, asli me):** [[template<typename T> struct Mod{ T v; static const T M=1000000007; Mod(T x):v(((x%M)+M)%M){} Mod operator*(Mod o) const { return Mod(v*o.v); } }]]; [[Mod<long long>(123456789)*Mod<long long>(987654321)]] -> **259106859.** **Operator overloading + template milkar saaf code.**`,
    `**typename vs class:** [[template<typename T>]] aur [[template<class T>]] **barabar.** **Asli kaam: [[typename]] dependent type ke saath ([[typename T::value_type]]).**`,
    `**Error message lambe hote:** **template galti ka error bahut lamba aur darawna (asli me chhota sample me bhi); sabse upar ki pehli line padho ("no matching function ...", "deduced conflicting types").** **Debug: chhote type se (int) pehle chalao.**`,
    `**Template kahan likhein:** **definition header me (ya poori ek file me): compiler ko type pata hona chahiye banaate samay.** **Contest me single file, to koi dikkat nahi.** **Bade project me .h me, .cpp me nahi (linker error).**`,
    `**Concepts (C++20; docs, maine nahi chalaya):** [[template<typename T> requires integral<T>]]. **-std=c++20 chahiye; judge par verify karo.**`,
    `**Galtiyan:** (1) **do alag types ke saath same T (mx(3,2.5)).** (2) **Template ko .cpp me likh kar .h me sirf declaration (linker error).** (3) **Lambe error me ghabrana.** (4) **Specialization ke type ke bina dono me alag naam.** (5) **Class template ko type na dena.** (6) **vector<bool> ko aam vector samajhna.** (7) **Zarurat se zyada template (padhna mushkil).**`
  ],
  code:{demo:false, src:`template<typename T> T mx(T a,T b){ return a>b?a:b; }
mx(3,7); mx(2.5,1.5); mx<long long>(3,7LL); mx(string("a"),string("b"));   // 7 2.5 7 b
// mx(3,2.5);  -> error: deduced conflicting types for parameter 'T' ('int' and 'double')  (asli me)

template<typename T,typename U> auto addv(T a,U b)->decltype(a+b){ return a+b; }   // addv(1,2.5)=3.5

template<typename T> struct Stack{ vector<T> d; void push(T x){ d.push_back(x); } T pop(){ T x=d.back(); d.pop_back(); return x; } };
Stack<int> s; Stack<string> ss;

template<typename T> struct Name{ static const char* get(){ return "generic"; } };
template<> struct Name<int>{ static const char* get(){ return "int special"; } };   // specialization

template<int N> struct Fact{ static const long long v=N*Fact<N-1>::v; };
template<> struct Fact<0>{ static const long long v=1; };
Fact<10>::v;                                                  // 3628800 (compile-time)

template<typename T> struct Mod{ T v; static const T M=1000000007;
  Mod(T x):v(((x%M)+M)%M){} Mod operator*(Mod o) const { return Mod(v*o.v); } };`, note:NOTE},
  mistakes:[
    `**Alag types ke do argument ek hi T me dena (mx(3, 2.5)).** Type deduction conflict se compile error aata hai; type batao mx<double>(...) ya do parameters lo.`,
    `**Template ka definition .cpp me rakhna aur header me sirf declaration.** Compiler ko type banate samay poora body chahiye, warna linker error aata hai.`],
  quiz:[
    {q:`Template kya karta aur kharcha kya?`, a:`Ek code **kai types ke liye compiler se banwata (compile-time)**; runtime kharcha nahi, par code size/compile time badh sakta.`},
    {q:`Specialization kab?`, a:`Jab **kisi khaas type ke liye alag behaviour** chahiye (asli me Name<int> aur kind<bool>); baaki generic.`}],
  recap:`Function template, deduction/mismatch, do params, class template, specialization, non-type param (Fact), Mod class, typename vs class, lambe error, header me, concepts, galtiyan.`,
  can:[`Function aur class template likh kar kai types par chala sakte ho.`, `Specialization aur type-deduction ke error samajh sakte ho.`]},

{ i:13, slug:'time-complexity-and-measuring-clock-t-high-resolution-clock', icon:'clock', title:'Time complexity and measuring — clock_t, high_resolution_clock',
  hook:`**Kaun sa code kitna tez** ye do tareeke se jaanchte: **sochkar (time complexity, Big-O)** aur **napkar (clock/chrono)**. Contest ka sutra: **~10^8 simple operations/second.** Asli me **clock() aur chrono ne lagbhag barabar ~305 ms**, **sleep me clock() ~0**, **O(n^2) vs O(n log n) ka ginti-badhna**, aur **optimizer ne bekaar loop hi hata diya**.`,
  points:[
    `**Big-O:** **input n bada hone par operations kaise badhte.** **O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(2^n).** **Constants chhodte (2n aur 100n dono O(n))** par asli me constant bhi maayne rakhta.`,
    `**Contest ka sutra (andaza):** **~10^8 simple operations per second (1 second limit).** **n=10^5 me O(n log n) (~2 x 10^6) aaram se; O(n^2) = 10^10 TLE.** **n=10^3 me O(n^2) theek; n<=20 me O(2^n); n<=10 me O(n!).** **Ye andaza hai, judge ki machine se badalta: verify karo.**`,
    `**Asli ginti-badhna (O(n^2), asli me):** n = 1000, 2000, 4000, 8000 par **0.36, 1.43, 12.4, 63.0 ms** (n dugna karne par ~4 guna ya zyada: cache ka bhi asar). **Sort (O(n log n)) n = 10 lakh, 20 lakh, 40 lakh, 80 lakh: 82, 198, 393, 772 ms** (n dugna par ~2 guna se thoda zyada).`,
    `**clock() (<ctime>):** [[clock_t c0=clock(); ... ; clock_t c1=clock();]] **CPU time (tick), second me: [[(double)(c1-c0)/CLOCKS_PER_SEC]]** (asli me [[CLOCKS_PER_SEC]] = 1000000). **Asli me 30 karod volatile jod loop: ~305 ms.**`,
    `**chrono (aadhunik, behtar):** [[auto t0=chrono::steady_clock::now();]] ... [[chrono::duration<double,milli>(t1-t0).count()]] **ms me.** **Asli me wahi loop: ~305.5 ms (clock jaisa).** **Alag unit: [[duration_cast<milliseconds>]], [[microseconds]].**`,
    `**clock vs chrono (asli me):** **clock() = CPU samay (process ka)**; **chrono = deewar-ghadi samay (wall).** **Asli me 200 ms sleep: chrono 200 ms, par clock() sirf ~0.47 ms badla.** **Measurement ke liye aksar dono kaafi (CPU-bound code me barabar); I/O ya sleep me alag.**`,
    `**high_resolution_clock ka jaal (asli me):** [[is_steady]] = **0 aur steady_clock se alag type** (libstdc++ me ye system_clock hai: **ghadi badalne (NTP) se peeche/aage ja sakti**). **Napne ke liye [[steady_clock]] lo** (kabhi peeche nahi). **Yahi kaaran: contest me clock()/steady_clock.**`,
    `**Optimizer ka jaal (asli me):** **10^9 jodne wala loop jiska natija kahin use nahi hua: -O2 ne use hata diya: "5.3e-05 ms"!** **Isliye napne wale code ka natija chhapo ya [[volatile]] ya use karo.** **-O0 par wahi volatile loop ~258 ms (O2 par ~305 ms): volatile loop me farak nahi dikha, par aam code me -O0 kaafi dheema hota (maine alag nahi napa: verify karo); judge -O2 par chalata, isliye -O2 se hi napo.**`,
    `**Apne code ka napna (kaise):** (1) **input ka bada test (n max) khud banao (random).** (2) **-O2 se compile.** (3) **kai baar chalao, median.** (4) **sirf kaam ka hissa napo (input padhna alag).** (5) **ek hi baar nahi: pehla run cache garm karta.** **Ya sirf [[time ./a < in.txt]] se poora program.**`,
    `**TLE ka sochna:** **pehle complexity dekho (n, limit se andaza); phir constant (STL: endl, string concat, map vs unordered).** **Pichhle pages ke jaal: endl (7x), s=s+c (2500x), anti-hash (17 s), copy bhejna (3x).** **Asli me ek ek ki keemat napi ja chuki.**`,
    `**Space complexity:** **memory bhi O(...): 10^6 ints = 4 MB, 10^7 = 40 MB, 10^8 = 400 MB.** **Judge ki limit (aksar 256 MB) dekho.**`,
    `**Galtiyan:** (1) **-O0 se napna.** (2) **Natija use na karne wale loop ko napna (optimizer hata deta).** (3) **high_resolution_clock se napna (steady nahi).** (4) **Ek hi run ka bharosa.** (5) **Input padhne ka samay bhi andar napna.** (6) **Sirf Big-O dekhkar constant bhoolna (ya ulta).** (7) **10^8 ko pakka niyam maan lena.**`
  ],
  code:{demo:false, src:`#include <bits/stdc++.h>
using namespace std;
int main(){
  clock_t c0=clock();
  auto t0=chrono::steady_clock::now();
  volatile long long s=0; for(long long i=0;i<300000000;i++) s+=i;   // volatile: optimizer na hataye
  clock_t c1=clock();
  auto t1=chrono::steady_clock::now();
  cout<<1000.0*(c1-c0)/CLOCKS_PER_SEC<<" ms\\n";                       // ~305 ms (asli me)
  cout<<chrono::duration<double,milli>(t1-t0).count()<<" ms\\n";      // ~305 ms
  this_thread::sleep_for(chrono::milliseconds(200));                 // chrono 200 ms ; clock() ~0.47 ms
  // high_resolution_clock::is_steady = 0  (libstdc++)  -> steady_clock use karo
  // O(n^2) n=1000..8000: 0.36 1.43 12.4 63.0 ms ; sort 1e6..8e6: 82 198 393 772 ms
}`, note:NOTE},
  mistakes:[
    `**Aisa loop napna jiska natija use nahi hota.** -O2 usse poora hata deta hai (asli me 10^9 loop 0.00005 ms); natija chhapo ya volatile use karo.`,
    `**Napne ke liye high_resolution_clock lena.** libstdc++ me wo steady nahi (is_steady=0); steady_clock lo.`],
  quiz:[
    {q:`1 second me lagbhag kitne operations (contest sutra)?`, a:`**~10^8 simple operations** (andaza). n=10^5 par O(n log n) theek, O(n^2) TLE.`},
    {q:`clock() aur chrono me fark?`, a:`**clock() CPU samay; chrono wall-clock.** Asli me sleep 200 ms par chrono 200 ms, clock() ~0.47 ms. Napne ke liye steady_clock.`}],
  recap:`Big-O, 10^8 sutra, asli ginti-badhna, clock(), chrono, clock vs chrono, high_resolution_clock jaal, optimizer jaal, kaise napein, TLE sochna, space, galtiyan.`,
  can:[`Complexity se andaza laga kar chrono se apne code ka samay nap sakte ho.`, `Optimizer aur high_resolution_clock ke jaal pehchaan sakte ho.`]},

{ i:14, slug:'fast-i-o-ios-base-sync-with-stdio-false-cin-tie-null', icon:'ffwd', title:'Fast I/O — ios_base::sync_with_stdio(false); cin.tie(NULL)',
  hook:`Bade input par **cin sust hota** kyunki wo **scanf/printf se judaa (sync) aur har padhne se pehle cout khali (tie)** karta. **Do line** isse hata deti hain. Asli me **10 lakh numbers: cin 321 ms, do line ke baad 52 ms, scanf 80 ms, fread 17 ms**, aur **output: endl 525 ms, "\\n" 56 ms**. Par **jaal: scanf aur cin mila diya to input gayab, output ka kram ulta**.`,
  points:[
    `**Do line:** [[ios_base::sync_with_stdio(false);]] **C++ streams aur C (scanf/printf) ka sync tod deta**, [[cin.tie(NULL);]] **cin aur cout ka jod tod deta** (har cin se pehle cout flush nahi). **main ke shuru me ek baar likho.**`,
    `**Asli input timing (10 lakh numbers, ek file se):** **cin (default) ~321 ms**; **sync_with_stdio(false)+tie ke baad ~52 ms (~6 guna tez)**; **scanf ~80 ms**; **fread se khud parse ~17 ms (~19 guna).** **Sab ka jod barabar (499988528870506).** **Default cin sust kyun: C ke stdin se sync rehne ke liye har akshar par kharcha.**`,
    `**Asli output timing (10 lakh lines):** **cout<<i<<endl ~525 ms**; **"\\n" ~56 ms**; **"\\n" + sync off ~53 ms**; **ek bada string bana kar ek baar fputs ~32 ms.** **endl sabse bada gunahgaar (flush).** **Hamesha "\\n".**`,
    `**Jaal 1: sync off ke baad cin aur scanf mila dena (asli me):** [[cin>>a; scanf("%d",&b);]] ("1 2\\n3 4" par) -> **[[1 0]] chhapa (b kuch nahi mila; cin ne buffer me sab kheench liya)**. **Sirf ek tarah ke (cin/cout ya scanf/printf) use karo, mat milao.** **Mix karna ho to sync_with_stdio(false) mat likho.**`,
    `**Jaal 2: output ka kram ulta (asli me):** sync off ke baad [[printf("A "); cout<<"B "; printf("C\\n");]] -> **"B A C"** (alag buffers alag samay flush). **Isi tarah mix mat karo.**`,
    `**Jaal 3: interactive problem me tie/sync hatana.** **Pipe me mera sample theek chala ("Name? hi bob"), par asli interactive judge me har sawaal ke baad flush zaroori (cout<<flush ya endl), warna judge ko sawaal dikhta hi nahi aur program latak jaata.** **Interactive problem me endl/flush jaan-boojh kar lagao (ye maine asli judge par nahi chalaya: verify karo).**`,
    `**Kab asar bada?** **n ~10^5-10^6 numbers ke input/output.** **Chhote input par farak nagnya.** **Contest ka template me hamesha rakhte hain.**`,
    `**Input ko tez parse (fread, docs jaisa; asli me 17 ms):** [[fread]] se poora input ek buffer me, phir haath se number banana. **Aksar zaroorat nahi (sync off kaafi); bahut kadi limit me.** **Mere sample me ek 32 MB ka static buffer tha; input se bada hona chahiye (verify karo).**`,
    `**getline aur cin>>n ka mel:** [[cin>>n]] ke baad [[getline]] ko khaali line milti (basics page): [[cin>>ws]] ya [[cin.ignore()]].`,
    `**Input ki aadat:** **ek test case ke liye [[while(cin>>x)]] (EOF tak).** **t test cases: [[int t; cin>>t; while(t--)]].** **Kai test me arrays/vector reset karna.**`,
    `**Galtiyan:** (1) **sync off ke baad scanf/printf aur cin/cout mila dena.** (2) **Interactive me tie/sync tod dena aur flush bhoolna.** (3) **Bade output me endl.** (4) **Template ki do line bhool jaana (n=10^6 par TLE).** (5) **Sirf do line ko hi jaadu maan lena (algorithm ki complexity pehle).** (6) **Input padhne wala hissa napne me andar rakhna.**`
  ],
  code:{demo:false, src:`#include <bits/stdc++.h>
using namespace std;
int main(){
  ios_base::sync_with_stdio(false);      // C stdio se sync band
  cin.tie(NULL);                         // cin se pehle cout flush nahi
  int n; cin>>n; long long s=0;
  for(int i=0;i<n;i++){ int x; cin>>x; s+=x; }
  cout<<s<<"\\n";                         // endl nahi
}
// 10 lakh numbers input (asli me): cin default ~321 ms | sync off+tie ~52 | scanf ~80 | fread ~17
// 10 lakh lines output: endl ~525 ms | "\\n" ~56 ms
// jaal: sync off ke baad  cin>>a; scanf("%d",&b);   -> b kuch nahi (asli me "1 0")
// jaal: sync off ke baad  printf("A "); cout<<"B "; printf("C\\n");   -> "B A C"`, note:NOTE},
  mistakes:[
    `**sync_with_stdio(false) ke baad scanf/printf aur cin/cout mila dena.** Asli me input gayab ("1 0") aur output ka kram ulta ("B A C") hua; ek hi tarah ke I/O rakho.`,
    `**Bade output me endl lagana.** Har endl flush karta hai (asli me 10 lakh lines 525 ms vs 56 ms); "\\n" likho.`],
  quiz:[
    {q:`Do line kya karti aur kitna fayda?`, a:`**sync_with_stdio(false)** C-stdio sync tod deta, **cin.tie(NULL)** cin-cout ka flush-jod. Asli me 10 lakh numbers par cin 321 ms se ~52 ms.`},
    {q:`Inka khatra?`, a:`**cin/scanf mila dene par input/output kram gadbad** aur interactive problems me flush ka dhyan.`}],
  recap:`Do line, asli input timing, output timing, mix ka jaal, output kram jaal, tie aur interactive, kab asar, fread, getline mel, test case aadat, galtiyan.`,
  can:[`Contest template me fast I/O sahi tarah laga sakte ho.`, `Sync off ke jaal (mix, interactive) pehchaan kar bach sakte ho.`]},

{ i:15, slug:'practice-solve-20-easy-leetcode-problems-in-c', icon:'target', title:'Practice: Solve 20 easy LeetCode problems in C++',
  hook:`Ab **abhyas ki baari.** Pichhle 15 topics (vector, map, algorithm, string...) ko **20 aasaan LeetCode jaise sawalon** par lagate hain. **Har sawal ka idea, complexity aur asli g++ par chala kar result.** **Pehle khud likhne ki koshish karo**, phir mila lo. Imaandari se: **maine ye LeetCode ke asli judge par submit nahi kiye**; **mere apne examples (jo statement ke sample jaise hain) par chalaye** aur **C++ aur Java dono ke natije 20/20 line barabar aaye.**`,
  points:[
    `**Tarika (har sawal par):** (1) **input/output aur seema (n kitna?) padho.** (2) **pehle brute force soch**, uski complexity likho. (3) **jaal dhundho: hash, two pointers, XOR, sorting, DP.** (4) **chhote example par haath se chalao**, phir code. (5) **edge cases: khaali, ek element, negative, bada maan.** **Interview me bhi yahi ordering bolo.**`,
    `**Q1 Two Sum (hash map):** [[unordered_map<int,int>]] me **dekho (target - a[i]) pehle aaya kya**, phir a[i] daalo. **O(n) time, O(n) space.** **Asli me:** [[{2,7,11,15}, 9]] -> **[0,1]**; [[{3,2,4}, 6]] -> **[1,2]**; [[{3,3}, 6]] -> **[0,1]** (**pehle dekho phir daalo: wahi index do baar nahi aata**).`,
    `**Q2 Palindrome Number (aadhe digit ulta):** **negative ya (10 ka multiple, !=0) seedha false.** [[while(x > r){ r = r*10 + x%10; x /= 10; }]] aur [[x==r || x==r/10]] (**aadha hi ulta kiya: overflow nahi**). **O(log n), O(1).** **Asli me 121 -> true, -121 -> false, 10 -> false, 0 -> true, 1221 -> true.**`,
    `**Q3 Roman to Integer:** **chhota bade se pehle ho to ghatao, warna jodo** (IV = 4). **O(n).** **Asli me III=3, LVIII=58, MCMXCIV=1994.** **Q4 Valid Parentheses (stack):** **khulne par push, band hone par top se match.** **Aakhir me stack khaali ho.** **O(n).** **Asli me "()[]{}" true, "(]" false, "([)]" false, "{[]}" true, "(" false, "" true.**`,
    `**Q5 Merge Sorted Array (peeche se bharo):** **teen pointer (i=m-1, j=n-1, k=m+n-1), bada wala peeche rakho: bina extra jagah.** **O(m+n), O(1).** **Asli me [1,2,3,0,0,0] + [2,5,6] -> [1,2,2,3,5,6].** **Q6 Remove Duplicates (sorted):** **do pointer k aur i: a[i] != a[k-1] par a[k++]=a[i].** **Asli me k=5, [0,1,2,3,4].**`,
    `**Q7 Best Time to Buy/Sell Stock:** **ab tak ka sabse sasta (mn) rakho, har din x - mn se best.** **O(n), O(1).** **Asli me [7,1,5,3,6,4] -> 5; [7,6,4,3,1] -> 0.** **Q8 Valid Palindrome:** **do pointer, non-alphanumeric chhodo ([[isalnum]]), [[tolower]] se milao.** **Asli me "A man, a plan, a canal: Panama" true, "race a car" false, " " true.** **[[isalnum]] ko [[unsigned char]] cast karo (negative char par UB).**`,
    `**Q9 Single Number (XOR):** **a ^ a = 0, a ^ 0 = a: sab XOR karo to akela bachta.** **O(n), O(1).** **Asli me [4,1,2,1,2] -> 4.** **Q10 Majority Element (Boyer-Moore):** **ginti c; c==0 par naya cand; baaki +1/-1.** **O(n), O(1).** **Asli me [2,2,1,1,1,2,2] -> 2.** **(Maan ke chal rahe hain ki majority hamesha hai: sawal ki shart.)**`,
    `**Q11 Contains Duplicate:** [[unordered_set]] ka [[insert(v).second]] false to duplicate. **Asli me [1,2,3,1] true, [1,2,3,4] false.** **Q12 Valid Anagram:** **26 ki ginti array: ek string se ++, doosri se --, kisi ka < 0 to false.** **Asli me "anagram","nagaram" true; "rat","car" false.** **Seema sirf chhote angrezi akshar ho tab; unicode ho to map.**`,
    `**Q13 Move Zeroes:** **do pointer: non-zero ko k par [[swap(a[k++], a[i])]].** **Asli me [0,1,0,3,12] -> [1,3,12,0,0].** **Q14 Reverse String:** **i, j ek dusre ki taraf, swap.** **Asli me "hello" -> "olleh".** **Q15 FizzBuzz:** **15 se pehle jaancho (warna 3 ya 5 par ruk jaata).** **Asli me n=15: 1="1", 3="Fizz", 5="Buzz", 15="FizzBuzz".**`,
    `**Q16 Maximum Subarray (Kadane):** [[cur = max(a[i], cur + a[i]); best = max(best, cur)]]. **O(n), O(1).** **Asli me [-2,1,-3,4,-1,2,1,-5,4] -> 6; [5,4,-1,7,8] -> 23; [-3,-1,-2] -> -1** (**sab negative: shuru me cur = a[0] lo, 0 nahi**). **Q17 Climbing Stairs:** **f(n) = f(n-1) + f(n-2): do variable ka loop.** **Asli me n=2 -> 2, n=3 -> 3, n=45 -> 1836311903** (int me samaya, par 46 par fail).`,
    `**Q18 Plus One:** **peeche se: <9 to +1 aur return; 9 to 0 aur aage.** **Sab 9 ho to aage 1 jodo.** **Asli me [1,2,3] -> [1,2,4]; [9,9] -> [1,0,0]; [4,3,2,9] -> [4,3,3,0].** **Q19 Binary Search:** [[mid = lo + (hi - lo) / 2]]. **Asli me [-1,0,3,5,9,12], 9 -> index 4; 2 -> -1.** **Q20 Missing Number:** **0..n ka jod minus jod.** **Asli me [3,0,1] -> 2; [0,1] -> 2; [9,6,4,2,3,5,7,0,1] -> 8.** **Dusra tareeka: XOR.**`,
    `**C++ ke jaal jo in sawalon me kaate (asli me):** (1) **[[n*(n+1)/2]] int me n=100000 par overflow: 705082704 (sahi 5000050000)**: [[long long]] lo (Missing Number). (2) **[[(lo+hi)/2]] bade maan par ulat jaata (-397483648; sahi lo+(hi-lo)/2 = 1750000000):** Binary Search. (3) **unsigned jaal: khaali vector par [[v.size()-1]] = 18446744073709551615, aur [[s.size()-3 > 0]] true!** **[[(int)s.size()-3]] lo.** (4) **signed overflow C++ me UB hai (UB ka wrap maine unsigned se dikhaya).**`,
    `**Brute vs smart (asli me timing, n=1e5, -O2):** **Two Sum bina jawab ke: brute O(n^2) ~1724 ms, hash ~7 ms (~250 guna).** **Contains Duplicate: brute ~69 ms, sort ~7 ms, hash set ~19 ms.** **Anagram len 1e5: ginti-array ~0.5 ms, dono sort ~1.7 ms.** **Climb n=40: seedhi recursion ~815 ms, loop ~0 ms.** **Seekh: pehli complexity dekho, phir constant.**`,
    `**Patterns jo repeat honge:** **hash (Q1, Q11, Q12)**, **two pointers (Q2, Q5, Q6, Q8, Q13, Q14)**, **stack (Q4)**, **XOR/bit (Q9)**, **greedy/running min (Q7, Q10)**, **DP (Q16, Q17)**, **binary search (Q19)**, **maths (Q20, Q18).** **Agle stage me inhi ka gehra roop.**`,
    `**Galtiyan:** (1) **Sirf pass hone par ruk jaana: complexity bolna bhi.** (2) **Edge cases (khaali, ek, sab negative) na chalana.** (3) **int overflow aur unsigned size() ka dhyan na rakhna.** (4) **Pehle daal kar phir dekhna (Two Sum me same index).** (5) **Input ko badalna jab nahi chahiye.** (6) **Brute force ko hi final maan lena.** (7) **Bina khud likhe solution padh lena.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 (-O2 -std=c++17, ASan+UBSan ke saath bhi) par chale. Natije points me.
vector<int> twoSum(vector<int>& a,int t){ unordered_map<int,int> m;
  for(int i=0;i<(int)a.size();i++){ auto it=m.find(t-a[i]); if(it!=m.end()) return {it->second,i}; m[a[i]]=i; } return {}; }
bool isPal(int x){ if(x<0||(x%10==0&&x!=0)) return false; int r=0; while(x>r){ r=r*10+x%10; x/=10; } return x==r||x==r/10; }
bool validParen(string s){ vector<char> st; for(char c:s){ if(c=='('||c=='['||c=='{') st.push_back(c);
  else { if(st.empty()) return false; char o=st.back(); st.pop_back(); if((c==')'&&o!='(')||(c==']'&&o!='[')||(c=='}'&&o!='{')) return false; } } return st.empty(); }
void mergeSorted(vector<int>& a,int m,vector<int>& b,int n){ int i=m-1,j=n-1,k=m+n-1; while(j>=0){ if(i>=0&&a[i]>b[j]) a[k--]=a[i--]; else a[k--]=b[j--]; } }
int removeDup(vector<int>& a){ if(a.empty()) return 0; int k=1; for(int i=1;i<(int)a.size();i++) if(a[i]!=a[k-1]) a[k++]=a[i]; return k; }
int maxProfit(vector<int>& p){ int mn=INT_MAX,best=0; for(int x:p){ mn=min(mn,x); best=max(best,x-mn); } return best; }
int single(vector<int>& a){ int x=0; for(int v:a) x^=v; return x; }
int majority(vector<int>& a){ int c=0,cand=0; for(int v:a){ if(c==0) cand=v; c+=(v==cand)?1:-1; } return cand; }
bool anagram(string s,string t){ if(s.size()!=t.size()) return false; int f[26]={0}; for(char c:s) f[c-'a']++; for(char c:t) if(--f[c-'a']<0) return false; return true; }
void moveZeroes(vector<int>& a){ int k=0; for(int i=0;i<(int)a.size();i++) if(a[i]!=0) swap(a[k++],a[i]); }
int maxSub(vector<int>& a){ int cur=a[0],best=a[0]; for(int i=1;i<(int)a.size();i++){ cur=max(a[i],cur+a[i]); best=max(best,cur); } return best; }
int climb(int n){ int a=1,b=1; for(int i=2;i<=n;i++){ int c=a+b; a=b; b=c; } return b; }
vector<int> plusOne(vector<int> d){ for(int i=(int)d.size()-1;i>=0;i--){ if(d[i]<9){ d[i]++; return d; } d[i]=0; } d.insert(d.begin(),1); return d; }
int bsearch(vector<int>& a,int t){ int lo=0,hi=(int)a.size()-1; while(lo<=hi){ int mid=lo+(hi-lo)/2; if(a[mid]==t) return mid; if(a[mid]<t) lo=mid+1; else hi=mid-1; } return -1; }
int missing(vector<int>& a){ long long n=a.size(); long long s=n*(n+1)/2; for(int v:a) s-=v; return (int)s; }
// baaki (Roman, ValidPalindrome, ContainsDup, ReverseString, FizzBuzz) isi dhang ke chhote loops.
// Two Sum n=1e5 (jawab nahi): brute ~1724 ms | hash ~7 ms`, note:'Sab output asli g++ 13.3 par chale; Java me wahi 20 sawal chalaye aur natije 20/20 line barabar. LeetCode ke asli judge par submit nahi kiye: unke hidden tests/time-limit alag ho sakte hain, verify karo.'},
  mistakes:[
    `**Pehle sawal ko pass karake ruk jaana.** Brute force (asli me Two Sum ~1724 ms) aur smart (~7 ms) ka fark aur complexity bolna interview me zaroori hai.`,
    `**size() ko int samajh kar ghatana ya n*(n+1)/2 int me karna.** size_t wrap hota (v.size()-1 bada number) aur jod overflow (705082704); (int) cast aur long long lo.`],
  quiz:[
    {q:`Two Sum ko O(n) me kaise?`, a:`**Hash map**: har a[i] par dekho (target - a[i]) pehle aaya kya, phir a[i] daalo. O(n) time, O(n) space (asli me ~7 ms vs brute ~1724 ms).`},
    {q:`Single Number XOR se kyon chalta?`, a:`**a ^ a = 0 aur a ^ 0 = a**: jodiyan khatam, akela bachta. O(n), O(1).`}],
  recap:`Tarika, 20 sawal (hash, two pointers, stack, XOR, greedy, DP, binary search), asli natije, C++ jaal (overflow, size_t, mid), brute vs smart timing, patterns, galtiyan.`,
  can:[`Aasaan LeetCode sawalon ko brute se smart tak soch kar C++ me hal kar sakte ho.`, `Complexity bolkar aur edge/overflow jaal jaanch kar solution de sakte ho.`]},
];

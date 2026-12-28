// Stage 4.1 · Chapter c4-1-1 C++ for Competitive Programming · topics 4-7
const NOTE = 'Sab output asli g++ 13.3 (Ubuntu, x86-64) par -O2 -std=c++17 se chale. Timing aapki machine/judge par alag aayegi: verify karo.';
module.exports = [
{ i:4, slug:'arrays-stack-vs-heap-std-array-raw-arrays-2d-arrays', icon:'grid', title:'Arrays — stack vs heap, std::array, raw arrays, 2D arrays',
  hook:`Array = **lagataar rakhe dabbe**, jaise **ek line me lagi almariyan.** Par **kaunsi jagah (stack ya heap/global) me rakhi** isse faisla hota ki **program chalega ya crash.** Asli me **local me 12 MB ka array segmentation fault diya (stack limit 8 MB)**, par **global me 40 MB ka array theek**.`,
  points:[
    `**Raw array:** [[int a[5]={1,2,3,4,5}]]; **size compile-time par tay.** @@a[i]@@ se access. **Asli me:** [[sizeof(a)]] = **20**, ginti = [[sizeof(a)/sizeof(a[0])]] = **5.** **Index 0 se n-1; bahar jaana = undefined behaviour (error nahi, chupchaap galat/crash).**`,
    `**Initialize (asli me):** [[int b[5]={1,2}]] -> **1 2 0 0 0** (baaki 0). **Global/static array apne aap 0** (asli me 000). **Local array bina shuru kiye kachra maan rakhta (garbage).** **Contest me aksar global array se shuru: 0 se bhara milta.**`,
    `**Stack vs heap vs global:** **Stack: local variables; chhota, tez, seemit (asli me [[ulimit -s]] = 8192 KB = 8 MB).** **Heap: [[new]]/vector; bada (RAM tak), thoda dheema.** **Global/static: program ke saath, bada ho sakta.** **Asli me:** local @@int a[3000000]@@ (12 MB) **Segmentation fault (exit 139)**; global @@int G[10000000]@@ (40 MB) **theek**. **Judge par stack limit alag (Codeforces ~256 MB; verify karo).**`,
    `**Kya karein bade size ke liye:** **global array ya [[vector]] (heap).** **Gehri recursion bhi stack khaati (function page).** **Sutra: 10^6 se bade array local me mat banao.**`,
    `**Array function me "decay" (asli me):** [[sizeof(a)]] main me **20**, par function me [[int* p]] ka sizeof **8** (**sirf pointer, size kho jaata**). **Isliye size alag parameter se do ya vector/std::array lo.**`,
    `**std::array ([[array<int,5>]]):** **raw array ka surakshit roop: size type ka hissa, [[.size()]], [[.at(i)]], [[.begin()]], pura copy ho sakta, = se.** **Asli me:** [[st.size()]]=5, [[sizeof(st)]]=**20 (kharcha wahi)**, **[[st.at(7)]] -> out_of_range: "array::at: __n (which is 7) >= _Nm (which is 5)".** **Size compile-time par hi chahiye.**`,
    `**vector (agle containers page me):** **size runtime par, heap me, badhta.** **Competitive me sabse aam.** **Dynamic @@new int[n]@@ ke baad @@delete[]@@ zaroori (memory page); vector se bachta.**`,
    `**2D array:** @@int m[3][4]@@ = **48 bytes (3x4x4)**; **row-major: @@&m[1][0]-&m[0][0]@@ = 4** (ek row ke baad agli). **Vector se: [[vector<vector<int>> vv(3, vector<int>(4,0))]]**, [[vv[2][3]=9]] (asli me 9). **Bade 2D me vector ya global; DP table aksar global @@int dp[1005][1005]@@.**`,
    `**Bharna:** [[fill(a,a+5,-1)]] (**asli me -1**). **[[memset]] sirf byte bharta:** [[memset(a,-1,sizeof a)]] se int me **-1** aata (sab byte 0xFF), [[memset(a,0,...)]] se 0, par **[[memset(a,1,...)]] se har int 16843009 (0x01010101)**. **Isliye memset sirf 0 aur -1 ke liye; baaki me fill.** [[memset]] me [[sizeof a]] tabhi sahi jab a asli array ho (pointer nahi).`,
    `**Bounds ki jaanch (asli me):** [[g++ -fsanitize=address,undefined]]: @@a[7]@@ par **"runtime error: index 7 out of bounds for type 'int [5]'"**. [[-D_GLIBCXX_DEBUG]] se vector[5] par error message. **Contest ke pehle apne laptop par in flags se test karo.**`,
    `**Galtiyan:** (1) **Bada local array (stack overflow, segfault).** (2) **Index bound ke bahar (n tak chalna).** (3) **Function me sizeof(array) se size maanna.** (4) **memset(…,1,…) se 1 bharne ki ummeed.** (5) **Local array ko shuru kiye bina padhna.** (6) **Size 10^5 chahiye par 10^5 hi diya (+5 ka cushion nahi).** (7) **Test ke beech array reset bhoolna (multi-test).**`
  ],
  code:{demo:false, src:`int a[5]={1,2,3,4,5};
cout<<sizeof(a)<<" "<<sizeof(a)/sizeof(a[0])<<"\\n";         // 20 5
int b[5]={1,2};                                             // 1 2 0 0 0
int G[10000000];                                            // GLOBAL 40 MB: theek
int main(){
  // int L[3000000]; (local, 12 MB)  -> Segmentation fault (stack 8 MB, asli me exit 139)
  array<int,5> st{1,2,3,4,5}; cout<<st.size()<<" "<<st.at(2)<<"\\n";   // 5 3 ; st.at(7) -> out_of_range
  int m[3][4]; memset(m,0,sizeof m); m[1][2]=5;                        // 48 bytes
  vector<vector<int>> vv(3, vector<int>(4,0));
  int c[5]; fill(c,c+5,-1);
  memset(c,1,sizeof c);   // har int = 16843009 (galat ummeed)
}`, note:NOTE},
  mistakes:[
    `**Bada array local variable banana.** Stack ~8 MB par seemit hai (asli me 12 MB local array par segfault); global array ya vector lo.`,
    `**memset se 1 ya koi aur maan bharna.** memset byte bharta hai; int me 16843009 aata hai; sirf 0 aur -1 ke liye, baaki ke liye fill.`],
  quiz:[
    {q:`Local aur global array me bada fark?`, a:`Local **stack** me (~8 MB limit, bada array crash) aur kachra maan; global/static **bada ho sakta aur 0 se bhara**.`},
    {q:`Function me array ka size kyon kho jaata?`, a:`Array **pointer me decay** hota (asli me sizeof 20 se 8). Size alag do ya vector/std::array lo.`}],
  recap:`Raw array, initialize, stack/heap/global, bade ke liye global/vector, decay, std::array, vector, 2D, fill vs memset, sanitizer, galtiyan.`,
  can:[`Stack overflow se bachne ke liye sahi jagah array rakh sakte ho.`, `Raw array, std::array aur 2D array me se sahi chun sakte ho.`]},

{ i:5, slug:'strings-std-string-substr-find-replace-to-string-stoi-stol-stoll', icon:'quote', title:'Strings — std::string, substr, find, replace, to_string, stoi, stol, stoll',
  hook:`[[std::string]] **ek badhne-ghatne wala text ka dabba** hai, jise C ke char array se kahin aasan. Asli me **substr, find ki npos, replace, to_string, stoi ke teen error**, aur ek bada jaal: **s = s + c 2 lakh baar ~1 second, s += c sirf 0.4 ms**.`,
  points:[
    `**Basics:** [[string s="hello"]]; [[s.size()]], @@s[i]@@, [[s.empty()]], [[s.front()]], [[s.back()]], [[s+=" x"]], [[s==t]], [[s<t]] (shabdkosh kram). [[s.compare(t)]]: **asli me "abc" vs "abd" -> -1.**`,
    `**substr(pos, len):** **pos se len akshar.** **Asli me** [["hello world, hello cpp"]]: [[substr(6,5)]] = **world**, [[substr(6)]] = **"world, hello cpp"** (aakhir tak), [[substr(size)]] = **"" (khaali, theek)**. **[[substr(100)]] (pos > size) = exception "basic_string::substr: __pos (which is 100) > this->size() (which is 22)".** **substr nayi string banata (copy): loop me bhaari.**`,
    `**find:** [[s.find("hello")]] = **0**, [[s.find("hello",1)]] = **13** (1 se aage), [[s.rfind("hello")]] = 13, [[s.find_first_of("wc")]] = 6. **Na mile to [[string::npos]] (asli me 18446744073709551615, unsigned bada).** **Jaal: [[int bad = s.find("zzz")]] asli me -1 deta (int me npos kat kar -1 ban gaya); isse ghalat kaam na chale to hamesha [[== string::npos]] se jaanch karo, aur result ko size_t me rakho.**`,
    `**replace/erase/insert (asli me):** [[t.replace(0,5,"HOWDY")]] -> "HOWDY world, hello cpp"; [[t.replace(t.find("cpp"),3,"C++ rocks")]]. [[t.erase(0,6)]], [[t.insert(0,">> ")]]. **Pehle find se jagah lo, par npos ki jaanch (warna out_of_range).** **replace ek hi baar ki jagah par; sab badalne ke liye loop.**`,
    `**To_string (number se text):** **asli me** [[to_string(42)]]="42", [[to_string(-7)]], [[to_string(123456789012LL)]]="123456789012", **[[to_string(3.5)]] = "3.500000" (6 dashmlav; double ka text alag chahiye to stringstream/setprecision)**, [[to_string(1.0/3)]]="0.333333".`,
    `**stoi/stol/stoll/stod (text se number, asli me):** [[stoi("123")]]=123, [[stoi("  42abc")]]=**42** (shuru ke space chhodta, jahan tak number wahan tak padhta), [[stoi("ff",nullptr,16)]]=255, [[stoi("101",nullptr,2)]]=5, [[stoll("123456789012")]], [[stod("2.5e2")]]=250. **Teesra argument base.** **[[stoi]] 32-bit int; bada ho to [[stoll]].**`,
    `**stoi ke exception (asli me):** [["abc"]] aur [[""]] -> **invalid_argument ("stoi")**; [["99999999999"]] aur [["3000000000"]] -> **out_of_range ("stoi")**. **Kaam me user input par try/catch zaroori.** **[[size_t pos; stoi("12xy",&pos)]] -> pos = 2** (kitne akshar padhe) taaki "12xy" ko galat maan sako. **Contest me input saaf hota; kaam me nahi.**`,
    `**s += c vs s = s + c (asli me, bada jaal):** **2 lakh baar ek akshar jodna: [[s+='a']] ~0.4 ms, [[s = s + 'a']] ~1,006 ms (~2500 guna dheema).** **Kaaran: [[s + 'a']] poori string ki nayi copy banata (O(n)), isliye kul O(n^2).** **Hamesha [[+=]] ya [[push_back]]**. **Kai tukde jodne ke liye bhi pehle ek string me +=.**`,
    `**Lambi string ki copy mehengi:** **string ko value se function me mat bhejo (const string&).** **Bahut baar chhoti-chhoti substr lena bhi mehnga;** ya to index/[[string_view]] (docs; maine nahi chalaya) se kaam lo.`,
    `**Kaam ki ek-line baatein (asli me):** **lowercase: [[transform(u.begin(),u.end(),u.begin(),::tolower)]]** ("Hello" se "hello"); **ulta: [[reverse(...)]]**; **digit: [[s[i]-'0']]**; **split: [[stringstream]] + [[getline(ss,tok,',')]]** ("a,b,,c" se **4 tukde**, khaali bhi); **sum: [[while(ss>>v)]]** ("10 20 30" se 60). **[[string(3,'x')]]="xxx"**.`,
    `**C-string se jodna:** [["ab"s + "cd"]] (C++14 [[s]] suffix) ya [[string("ab")+"cd"]]; **sirf [["ab"+"cd"]] compile nahi hota (do pointers).**`,
    `**Galtiyan:** (1) **find ka naam int me rakhna / npos ki jaanch na karna.** (2) **s = s + c loop me (O(n^2)).** (3) **substr ke bahar index.** (4) **stoi me try/catch na lagana (user input).** (5) **stoi par bada number (stoll chahiye).** (6) **string ko value se function me.** (7) **Chhote akshar/bade me toupper/tolower ka dhyan na rakhna.**`
  ],
  code:{demo:false, src:`string s="hello world, hello cpp";
s.substr(6,5);                    // "world"
s.find("hello",1);                // 13
if (s.find("zzz")==string::npos) {}   // na mile: npos
string t=s; t.replace(0,5,"HOWDY");   // "HOWDY world, hello cpp"
to_string(42); to_string(3.5);    // "42"  "3.500000"
stoi("  42abc");                  // 42
stoi("ff",nullptr,16);            // 255
stoll("123456789012");
try{ stoi("abc"); }catch(invalid_argument&e){ /* "stoi" */ }
try{ stoi("3000000000"); }catch(out_of_range&e){ /* "stoi" */ }
string x,y;
for(int i=0;i<200000;i++) x+='a';        // ~0.4 ms   (asli me)
for(int i=0;i<200000;i++) y=y+'a';       // ~1006 ms  (O(n^2))
stringstream ss("a,b,,c"); string tok; while(getline(ss,tok,',')) {}   // 4 tukde`, note:NOTE},
  mistakes:[
    `**Loop me s = s + c likhna.** Har baar poori string ki nayi copy banti hai (asli me 2 lakh baar ~1 second vs += ~0.4 ms); += ya push_back lo.`,
    `**find ka natija bina npos jaanch ke use karna.** Na milne par bada number aata hai aur replace/substr exception de deta hai.`],
  quiz:[
    {q:`stoi kaun se exception de sakta?`, a:`**invalid_argument** (number nahi mila, jaise "abc" ya "") aur **out_of_range** (int me nahi samata, jaise 3000000000). Bada ho to stoll.`},
    {q:`s += c aur s = s + c me fark?`, a:`**+= wahi string me jodta (tezi se)**, s + c **nayi copy** banata: 2 lakh baar par asli me ~0.4 ms vs ~1006 ms.`}],
  recap:`Basics, substr, find/npos, replace/erase/insert, to_string, stoi family, exceptions, += vs s=s+c, copy ki keemat, kaam ki baatein, C-string, galtiyan.`,
  can:[`substr, find, replace, to_string aur stoi family ko sahi aur surakshit tareeke se use kar sakte ho.`, `String jodne me O(n^2) jaal pehchaan kar bach sakte ho.`]},

{ i:6, slug:'stl-containers-vector-deque-list-forward-list-set-multiset-map-multimap-unordered-map-unordered-set-stack-queue-priority-queue-pair-tuple', icon:'layers', title:'STL Containers — vector, deque, list, forward_list, set, multiset, map, multimap, unordered_map, unordered_set, stack, queue, priority_queue, pair, tuple',
  hook:`STL = **tayyar dabbe (containers) jinme data alag-alag tareeke se sajta hai**, jaise **alag-alag tarah ki almari (line, hash, sorted)**. **Kaunsa kab:** vector default, set/map sorted, unordered tez par jaal, priority_queue top-K. Asli me **10 lakh inserts: vector 6 ms, set 661, map 943, unordered_map 383 (reserve ke saath 143)** aur **anti-hash: 17 second!**`,
  points:[
    `**vector:** **badhta array, heap me, lagataar.** [[push_back]] (amortized O(1)), @@v[i]@@ O(1), beech me insert/erase O(n). **Asli me capacity badhna: 1 2 4 8 16 32 64 (dugna).** [[reserve(n)]] pehle se jagah (asli me cap 100, size 0). **10 lakh push_back: 6 ms.** **Default choice.**`,
    `**deque:** **dono siron par tez (push_front/back O(1)), v[i] O(1).** **Asli me 50000 front inserts: vector 126 ms, deque ~0 ms, list ~1 ms.** **Kaam: BFS queue, sliding window.**`,
    `**list (doubly linked) / forward_list (singly):** **beech me insert/erase O(1) (iterator mile to), par index nahi, cache ke liye bure.** **Contest me kam; kaam me aksar vector/deque behtar.** [[forward_list]] me size() nahi.`,
    `**set / multiset:** **sorted, unique (set) ya duplicate (multiset); balanced tree; insert/find/erase O(log n).** **Asli me** {5,1,3,3,9} -> set **1 3 5 9 (size 4)**; multiset size 5, [[count(3)]]=2. **Jaal: [[ms.erase(3)]] 3 ke sab hata deta (asli me 5 se 3); ek hi hatana ho to [[ms.erase(ms.find(3))]] (asli me 2 bacha).** [[lower_bound]]/[[upper_bound]] member me bhi.`,
    `**map / multimap:** **key->value, sorted by key (tree), O(log n).** **Jaal (asli me): @@m["x"]@@ sirf padhne par bhi key bana deta (size 0 se 1)**; [[count]]/[[find]] nahi banate. **Padhne ke liye find/count lo.** **[[for(auto& [k,v] : m)]] se v badal sakte (asli me map ke maan 10, 20 hue).** **[[auto kv : m]] (copy) se badlav asli me nahi.**`,
    `**unordered_map / unordered_set:** **hash table; ausat O(1) insert/find, par order tay nahi** (asli me 0..9 ulta 9 8 ... 0 aaya). **Asli me 10 lakh inserts: map 943 ms, unordered_map 383 ms, [[reserve]] ke saath 143 ms.** **Jaal: sirf ausat O(1), worst O(n).**`,
    `**Anti-hash jaal (asli me):** [[unordered_map<long long,int>]] me **1 lakh keys jo bucket_count (107897) ke multiples hon: ~17,042 ms (17 second!)** vs **normal keys ~5 ms**. **Kaaran: sab ek bucket me takraye.** **Codeforces par log jaan-boojh kar aise test dete (hack).** **Hal: custom hash (splitmix64 + random seed): asli me wahi keys ~9 ms**, ya [[map]] (O(log n) safe). **Contest me shak ho to map ya custom hash.**`,
    `**stack / queue / priority_queue (adaptors):** **stack LIFO ([[push, top, pop]])**, **queue FIFO ([[front, back]])** (asli me stack top 2, queue front 1 back 2). **priority_queue: default MAX-heap (asli me top 5)**; **min-heap: [[priority_queue<int, vector<int>, greater<int>>]] (top 1).** **Dijkstra/top-K me.** **Ye sab [[.empty()]] jaanch ke bina [[top()/pop()]] par UB.**`,
    `**pair / tuple:** [[pair<int,string> p={2,"b"}]]; [[p.first]], [[p.second]]; **structured binding: [[auto [a,b]=p]]** (asli me 2b). **Pair ki tulna pehle first phir second:** [[make_pair(1,9) < make_pair(2,0)]] = 1. **[[tuple]]: kai maan, [[get<1>(t)]]** (asli me 'x'). **Sort/set/priority_queue me seedha chalte.**`,
    `**Erase while iterating (asli me theek tareeka):** [[for(auto it=e.begin(); it!=e.end();){ if(cond) it=e.erase(it); else ++it; }]] ({1..6} se 1 3 5 bacha). **Seedha [[erase(it)]] ke baad [[++it]] kharab (invalid iterator).**`,
    `**Size (asli me):** vector 24 byte, set 48, map 48, deque 80 (object ka; data alag heap me).`,
    `**Chunav ka sutra:** **default vector; sorted/range/dedupe chahiye -> set/map; sirf lookup tez, order nahi -> unordered (par anti-hash dhyan); front-back dono -> deque; top ka element -> priority_queue.** **Complexity yaad: vector push O(1), set/map O(log n), unordered O(1) ausat.**`,
    `**Galtiyan:** (1) **map[key] se sirf check karna.** (2) **multiset.erase(value) se ek hi hatane ki ummeed.** (3) **unordered_map par anti-hash ka dhyan na rakhna.** (4) **top/pop khaali par.** (5) **pointer/iterator push_back ke baad purane maan lena.** (6) **list ko array jaisa samajhna.** (7) **priority_queue ko min-heap maan lena.** (8) **reserve na karna (badi ginti me).**`
  ],
  code:{demo:false, src:`vector<int> v; v.push_back(1); v.reserve(100);        // capacity 1 2 4 8 ... (dugna)
deque<int> d; d.push_front(1); d.push_back(2);
set<int> s={5,1,3,3,9};            // 1 3 5 9
multiset<int> ms={5,1,3,3,9}; ms.erase(3);               // 3 ke sab hate (size 5 -> 3)
multiset<int> m3={3,3,4}; m3.erase(m3.find(3));          // ek hi hata
map<string,int> m; int z=m["x"];   // key ban gayi (size 1)
m.count("y"); m.find("y");         // nahi banate
unordered_map<int,int> um; um.reserve(2000000);
priority_queue<int> mx; priority_queue<int,vector<int>,greater<int>> mn;   // max-heap, min-heap
auto [a,b]=pair<int,string>{2,"b"};
// 10 lakh inserts (asli me): vector 6 ms | set 661 | map 943 | unordered_map 383 | +reserve 143
// anti-hash: 1 lakh keys = multiples of bucket_count(107897): ~17042 ms vs normal 5 ms vs custom hash 9 ms`, note:NOTE+' Anti-hash number libstdc++ ke 107897 bucket par chala; aapke compiler me bucket ginti alag ho sakti.'},
  mistakes:[
    `**unordered_map par bharosa kar lena jabki keys adversarial ho sakti.** Asli me bucket ke multiples par 1 lakh inserts 17 second le gaye; custom hash ya map lo.`,
    `**map[key] se sirf check karna.** Ye key bana deta hai (size badh jaata); count ya find use karo.`],
  quiz:[
    {q:`set, map aur unordered_map me fark?`, a:`set/map **sorted (tree), O(log n)**; unordered **hash, ausat O(1), order nahi, worst O(n)** (anti-hash jaal).`},
    {q:`priority_queue me min-heap kaise?`, a:`Default **max-heap**. Min ke liye [[priority_queue<int, vector<int>, greater<int>>]].`}],
  recap:`vector, deque, list, set/multiset, map (m[k] jaal), unordered, anti-hash, stack/queue/priority_queue, pair/tuple, erase-while-iterate, sizes, chunav, galtiyan.`,
  can:[`Kaam ke hisaab se sahi container chun sakte ho.`, `map[key], multiset.erase aur unordered anti-hash jaise jaal pehchaan sakte ho.`]},

{ i:7, slug:'stl-algorithms-sort-reverse-binary-search-lower-bound-upper-bound-next-permutation-unique-fill-iota-accumulate-max-element-min-element-count-find', icon:'filter', title:'STL Algorithms — sort, reverse, binary_search, lower_bound, upper_bound, next_permutation, unique, fill, iota, accumulate, max_element, min_element, count, find',
  hook:`<algorithm> me **tayyar auzaar**: sort, search, count... **Ek line me wo kaam jo loop me 10 line lete.** Par har ek ka apna jaal: **unique bina sort ke adhoora, accumulate me 0 ka type, lower_bound unsorted par kachra.** Asli me sab chalakar dekha.`,
  points:[
    `**sort(begin, end):** **O(n log n).** **Asli me:** 1 2 5 5 6 9; **ulta: [[sort(v.rbegin(),v.rend())]] ya [[sort(..., greater<int>())]].** **Asli me 10 lakh ints ~82 ms, 80 lakh ~772 ms.** **Custom order: comparator ya lambda (aage).** **Stable chahiye to [[stable_sort]].**`,
    `**Sort comparator ka niyam (jaal):** **"strict weak ordering": [[a<b]] sahi, par [[a<=b]] galat (equal par true).** **Asli me [[<=]] se sort UB; mere -O2 sample (1 lakh barabar) me crash nahi hua, par [[-D_GLIBCXX_DEBUG]] ne turant pakda: "comparison doesn't meet irreflexive requirements, assert(!(a < a))".** **Dusre compilers/data par crash ya infinite loop ho sakta: hamesha strict < ya >.**`,
    `**reverse/rotate:** [[reverse(v.begin(), v.end())]]; [[rotate(m.begin(), m.begin()+1, m.end())]] (asli me 9293 se 2939).`,
    `**binary_search / lower_bound / upper_bound (sorted par):** **asli me v = {1,2,5,5,6,9}:** [[binary_search(...,6)]]=1; [[lower_bound(...,5)]] **pehla >= 5 (index 2)**; [[upper_bound(...,5)]] **pehla > 5 (index 4)**; **5 ki ginti = ub-lb = 2**; [[lower_bound(...,100)]] = **end (index 6)**. **Index = iterator - v.begin().** **O(log n).**`,
    `**Jaal: unsorted par lower_bound:** **asli me {5,1,4,2,3} me 2 ka index 2 aaya (asli 3): kachra, error nahi.** **Pehle sort ya set.** **[[std::lower_bound]] set/map par O(n) (iterator random access nahi): asli me 2000 baar ~36 ms vs member [[s.lower_bound(x)]] ~0 ms: set/map me hamesha member function.**`,
    `**unique:** **laga-tar duplicates hata kar aage khiskata, naya end lautata, size nahi badalta.** **Bina sort ke sirf paas-paas wale (asli me {1,1,2,2,2,3,1,1} se 1 2 3 1, size 4).** **Sahi pattern: [[sort]] + [[v.erase(unique(v.begin(), v.end()), v.end())]]** (asli me {3,1,2,1,3,2} se 1 2 3).`,
    `**next_permutation:** **agla lexicographic kram (true), aakhir par false aur pehla kram lauta deta.** **Asli me {1,2,3}: 123 132 213 231 312 321, phir loop ke baad wapas 123.** **Saare kram ke liye do-while; pehle sort karna zaroori (sab kram chahiye to).**`,
    `**fill / iota:** [[fill(a, a+5, 7)]] (sab 7); [[iota(v.begin(), v.end(), 10)]] = **10 11 12 13 14** ("0,1,2.." index list ke liye aam).`,
    `**accumulate (<numeric>) aur type ka jaal (asli me):** [[accumulate(v.begin(), v.end(), 0)]] **int me jodta**: teen 2 x 10^9 par **1705032704 (overflow)**; [[0LL]] se **6000000000**. **Aur doubles par [[0]] diya to: {0.5, 0.5} ka jod 0 aaya!; [[0.0]] se 1.** **Shuruaati maan ka type hi jod ka type.**`,
    `**max_element / min_element:** **iterator lautate (maan ke liye *):** asli me {3,9,2,9}: idx **1 (barabar me pehla)**, maan 9, min 2. **Index: it - v.begin().** [[max(a,b)]] ke dono argument same type (asli me [[max((long long)3, 4LL)]]).`,
    `**count / find:** [[count(first,last,9)]] = 2; [[find(first,last,2)]] iterator (**na mile to end**: asli me [[== m.end()]] = 1). [[count_if]], [[any_of]] lambda ke saath (asli me 3 aur 1). **O(n); sorted me binary search behtar.**`,
    `**Galtiyan:** (1) **comparator me <= likhna.** (2) **unsorted par lower_bound/binary_search.** (3) **unique bina sort/erase.** (4) **accumulate me 0 ka type galat (int overflow / double ke liye 0).** (5) **set par std::lower_bound.** (6) **find ka end jaanch bhoolna.** (7) **v.end() ko dereference.** (8) **next_permutation bina sort ke sab kram samajhna.**`
  ],
  code:{demo:false, src:`vector<int> v={5,2,9,1,5,6};
sort(v.begin(),v.end());                         // 1 2 5 5 6 9
sort(v.begin(),v.end(),greater<int>());          // ulta
binary_search(v.begin(),v.end(),6);              // sorted par
int lo=lower_bound(v.begin(),v.end(),5)-v.begin();   // pehla >= 5   (index 2)
int hi=upper_bound(v.begin(),v.end(),5)-v.begin();   // pehla >  5   (index 4) ; ginti = hi-lo = 2
vector<int> u={3,1,2,1,3,2};
sort(u.begin(),u.end()); u.erase(unique(u.begin(),u.end()),u.end());   // 1 2 3
vector<int> p={1,2,3}; do{ /* 123 132 213 231 312 321 */ }while(next_permutation(p.begin(),p.end()));
vector<int> big(3,2000000000);
accumulate(big.begin(),big.end(),0);     // 1705032704 (overflow)
accumulate(big.begin(),big.end(),0LL);   // 6000000000
vector<double> d={0.5,0.5};
accumulate(d.begin(),d.end(),0);         // 0 (!)     |  0.0 -> 1
*max_element(v.begin(),v.end()); count(v.begin(),v.end(),5); find(v.begin(),v.end(),2)!=v.end();
set<int> s; s.lower_bound(5);            // set par MEMBER function (std::lower_bound O(n))`, note:NOTE},
  mistakes:[
    `**Sort comparator me <= (ya sab barabar par true) lautana.** Strict weak ordering toot-ta hai, UB (crash/infinite loop) ho sakta hai; sirf < ya > lo.`,
    `**accumulate ke shuruaati maan ka type galat rakhna.** 0 (int) se int me jodta hai (overflow) aur doubles ka jod 0 ho jaata; 0LL ya 0.0 do.`],
  quiz:[
    {q:`lower_bound aur upper_bound me fark?`, a:`**lower_bound: pehla element >= x**, **upper_bound: pehla element > x**. Dono sorted par; ginti = ub - lb.`},
    {q:`vector me duplicates kaise hatayein?`, a:`**sort + v.erase(unique(v.begin(), v.end()), v.end())**: unique sirf paas-paas wale hatata aur size nahi badalta.`}],
  recap:`sort aur comparator niyam, reverse/rotate, lower/upper_bound, unsorted jaal, set par member, unique, next_permutation, fill/iota, accumulate type, max/min_element, count/find, galtiyan.`,
  can:[`sort, lower/upper_bound, unique aur accumulate ko sahi tarah laga sakte ho.`, `Comparator, accumulate aur unsorted-binary-search ke jaal pehchaan sakte ho.`]},
];

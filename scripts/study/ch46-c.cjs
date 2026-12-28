// Stage 4.1 · Chapter c4-1-1 C++ for Competitive Programming · topics 8-11
const NOTE = 'Sab output asli g++ 13.3 (Ubuntu, x86-64) par -O2 -std=c++17 se chale (leak/use-after-free -fsanitize=address se). Timing aapki machine par alag aayegi: verify karo.';
module.exports = [
{ i:8, slug:'iterators-begin-end-rbegin-rend-advance-distance-auto-keyword', icon:'pointer', title:'Iterators — begin, end, rbegin, rend, advance, distance, auto keyword',
  hook:`Iterator = **container ke andar ek "ungli"** jo ek element par rakhi hai aur aage-peeche khiskti hai, bilkul **kitaab me ungli rakh kar padhna**. Sab STL containers par ek hi tareeka. Asli me **begin/end, reverse, advance, distance, aur auto ke jaal (auto copy vs auto&)**.`,
  points:[
    `**begin() aur end():** [[v.begin()]] **pehle element par**, [[v.end()]] **aakhri ke ek AAGE (khaali jagah, dereference nahi)**. **Asli me {10..50}:** [[*v.begin()]]=10, [[*(v.end()-1)]]=50. **Range [begin, end) = "shuru shamil, ant nahi"**; STL algorithms isi range par.`,
    `**Loop:** [[for(auto it=v.begin(); it!=v.end(); ++it) cout<<*it;]] **ya aasan range-for [[for(int x : v)]].** **Iterator ko != se jaancho (< sirf random access me).**`,
    `**rbegin/rend (ulta):** [[rbegin()]] **aakhri par**, [[rend()]] **pehle ke ek peeche.** **Asli me ulta chalna:** 50 40 30 20 10; [[*v.rbegin()]]=50, [[*(v.rend()-1)]]=10. [[sort(v.rbegin(), v.rend())]] se ulta sort.`,
    `**advance aur distance (asli me):** [[advance(it,3)]] **iterator ko 3 aage khiskata (it badalta)**: 40 par; [[distance(v.begin(), it)]]=**3**. **[[next(it,n)]] / [[prev(it)]] naya iterator lautate** (asli me [[*next(v.begin(),2)]]=30, [[*prev(v.end())]]=50). **list par bhi [[advance]] chalta (it+2 nahi).**`,
    `**Iterator ke prakaar:** **random access (vector, deque, array): +n, -n, <, [] sab.** **bidirectional (list, set, map): ++ aur --.** **forward (forward_list, unordered): sirf ++.** **Isliye [[sort]] sirf random access par; list ka [[list.sort()]] alag.**`,
    `**distance ka jaal (asli me):** vector par O(1) ([[v.end()-v.begin()]]), par **set/map/list par O(n)**: [[distance(s.begin(), s.find(7))]]=3, par har baar chalana mehnga. **set me "kitne chhote hain" order-statistic chahiye to alag structure (pb_ds, GCC-only; docs; maine nahi chalaya).** **Pehla/aakhri element: [[*s.begin()]], [[*s.rbegin()]] ya [[*prev(s.end())]]** (asli me 1, 9, 9).`,
    `**auto keyword (asli me):** [[auto x=1]] int(4), [[auto y=1.5]] double(8), [[auto z='c']] char(1), [[auto w=5LL]] long long(8), **[[auto s="hi"]] = const char* (8 byte pointer, string nahi!)**, [[auto s2="hi"s]] = string (32). **Lambda aur lambe iterator type ke liye zaroori.**`,
    `**auto copy vs auto& (bada jaal, asli me):** [[for(auto kv : m) kv.second=0]] **copy badalta, map nahi (10 aur 20 waise hi)**; [[for(auto& [k,val] : m) val*=10]] **asli badalta.** **Bade elements (string, vector) par [[auto x : v]] har baar copy: [[const auto&]] lo.**`,
    `**lower_bound ka iterator (asli me):** [[auto lb=lower_bound(v.begin(), v.end(), 3)]], [[lb-v.begin()]]=1, [[*lb]]=3. **Na mile to end() jo dereference nahi hota: pehle [[!= v.end()]] jaancho.**`,
    `**Iterator invalid kab (UB):** (1) **vector me [[push_back]]/[[reserve]]/[[insert]] se realloc ho to purane iterator/pointer/reference sab bekaar** (asli me ye sample dikhaya nahi, kyonki UB hai; sanitizer/_GLIBCXX_DEBUG pakad lete). (2) **erase ke baad wahi iterator: [[it = v.erase(it)]] se naya lo.** (3) **end() ko dereference.** **List/set me sirf hataya hua element ka iterator bekaar; baaki surakshit.**`,
    `**String par iterator (asli me):** [[for(auto c=s.begin(); c!=s.end(); ++c) *c=toupper(*c)]] ne "abc" se "ABC".`,
    `**Galtiyan:** (1) **end() ko dereference.** (2) **erase ke baad purana iterator.** (3) **push_back ke baad purana iterator/reference.** (4) **auto se copy (kuch badalna ho to auto&).** (5) **auto s="hi" ko string samajhna.** (6) **set par distance baar-baar (O(n)).** (7) **!= ki jagah < sab par.**`
  ],
  code:{demo:false, src:`vector<int> v={10,20,30,40,50};
*v.begin();                 // 10
*(v.end()-1);               // 50   (end() dereference nahi hota)
for(auto it=v.rbegin(); it!=v.rend(); ++it) cout<<*it<<" ";   // 50 40 30 20 10
auto it=v.begin(); advance(it,3); cout<<*it<<" "<<distance(v.begin(),it);   // 40 3
*next(v.begin(),2); *prev(v.end());      // 30 50
set<int> s={1,3,5,7,9}; distance(s.begin(), s.find(7));        // 3  (O(n) !)
auto a="hi"; auto b="hi"s;               // const char*  |  string
map<string,int> m={{"a",1},{"b",2}};
for(auto& [k,val] : m) val*=10;          // asli badla
for(auto kv : m) kv.second=0;            // copy badla, map nahi
for(auto it=v.begin(); it!=v.end();){ if(*it%20==0) it=v.erase(it); else ++it; }`, note:NOTE},
  mistakes:[
    `**for(auto x : container) se element badalne ki koshish.** Ye copy deta hai (asli me map nahi badla); auto& ya const auto& lo.`,
    `**erase ya push_back ke baad purana iterator use karna.** Wo invalid ho jaata hai; erase ka lautaya hua iterator lo aur realloc ke baad dobara lo.`],
  quiz:[
    {q:`end() aur rend() kahan ishara karte?`, a:`**end(): aakhri ke ek aage; rend(): pehle ke ek peeche.** Dono dereference nahi hote.`},
    {q:`auto aur auto& me fark?`, a:`**auto copy** banata (badlav asli me nahi); **auto& asli ka alias** (badlav dikhta). Bade object par const auto&.`}],
  recap:`begin/end, loop, rbegin/rend, advance/distance/next/prev, iterator ke prakaar, distance ka O(n) jaal, auto (aur "hi"), auto copy vs auto&, lower_bound iterator, invalidation, string iterator, galtiyan.`,
  can:[`Iterators se container par aage-peeche chal sakte ho.`, `auto copy vs auto& aur iterator invalidation ke jaal pehchaan sakte ho.`]},

{ i:9, slug:'lambda-functions-capture-params-ret-body-and', icon:'zap', title:'Lambda functions — [capture](params)->ret{body}, [&], [=]',
  hook:`Lambda = **bina naam ka chhota function jo wahin likh do**, jaise **ek parchi par chhota nuskha**. **[capture]** bataata ki **aas-paas ke kaun se variables andar dikhein**. Asli me **[=] copy (jam jaata), [&] asli, mutable, recursion ke do tareeke, aur std::function 66 ms vs generic lambda 20 ms**.`,
  points:[
    `**Banaavat:** @@[capture](params) -> ret { body }@@. **Asli me:** [[auto add=[](int a,int b){ return a+b; }]] -> add(2,3)=5. **Turant chalao: @@[](int a){return a*a;}(7)@@=49.** **Return type aksar apne aap (compiler soch leta); alag-alag type lautane par [[->double]] likho** (asli me [[->double]] se 0.5).`,
    `**Capture by value [c] / [=] (asli me):** [[int c=10; auto f=[c](int x){return x+c;}; c=100;]] -> [[f(1)]]=**11** (lambda banate samay ki copy, baad ka badlav nahi dikha). **[=] saare variables ki copy.**`,
    `**Capture by reference [&c] / [&] (asli me):** [[auto g=[&c](int x){return x+c;}]] -> c=100 ke baad [[g(1)]]=**101** (asli dekhta). **[&] saare reference se.** **Competitive me aksar [&] (sabse aasan).** **Khatra: lambda function ke baahar chalaye (return kar diya) aur [&] ka variable mar gaya = dangling.**`,
    `**[&] se badalna (asli me):** [[int cnt=0; auto inc=[&]{cnt++;}; inc(); inc();]] -> **cnt=2**. **Ek chhota hissa: @@[&, x]@@ (baaki reference, x copy), @@[=, &y]@@.**`,
    `**mutable:** **by-value copy ko lambda ke andar badalne ke liye.** **Asli me:** [[auto m=[k]() mutable { k++; return k; }]] -> **1, 2** aur **bahar k=0 ka 0** (sirf andar ki copy badli). **Bina mutable copy badalne par compile error.**`,
    `**Sort me lambda (asli me):** [[sort(v.begin(), v.end(), [](auto& a, auto& b){ if(a.first!=b.first) return a.first>b.first; return a.second<b.second; })]] -> **2a 2b 1z** (pehle first ulta, phir second sidha). **Comparator strict < ya > (pichhla page).** **[[auto]] params (C++14) generic.**`,
    `**count_if aur dusre algorithms me:** [[count_if(v.begin(),v.end(),[](auto& p){return p.first==2;})]]=2. **Filter/find_if/any_of/transform sab me.**`,
    `**Recursion ke do tareeke (asli me, fib(30)=832040):** (1) **[[function<int(int)> fib=[&](int n)->int{...fib(n-1)...}]]** (std::function). (2) **generic self: [[auto fib2=[](auto self,int n)->int{... self(self,n-1) ...}; fib2(fib2,30)]].** **Tez: fib(32) teen baar: std::function ~66 ms, self-lambda ~20 ms (~3 guna).** **Contest me DFS/memo ke liye aksar std::function (aasan), tez chahiye to self-lambda ya normal function.**`,
    `**Lambda ko type dena:** [[decltype(cmp)]]. **Asli me:** [[auto cmp=[](int a,int b){return a>b;}; priority_queue<int,vector<int>,decltype(cmp)> pq(cmp)]] -> top **2** (min-heap); [[set<int,decltype(cmp)> st(cmp)]] -> **5 3 1** (ghatta kram).`,
    `**Capture ka aakar (asli me):** [[int]] capture wala lambda **4 byte**, bina capture wala **1 byte**. **Lambda lautana: [[auto make=[](int base){ return [base](int x){return x+base;}; }]]; [[make(5)(1)]]=6 (closure).**`,
    `**Init capture (C++14):** @@[y=x*10]@@ naya naam banaata (asli me 10). **Move-only cheez capture karne ke liye (@@[p=move(ptr)]@@).**`,
    `**Galtiyan:** (1) **[=] sochna ki badlav dikhega.** (2) **[&] lambda ko function se bahar le jaana (dangling).** (3) **mutable bhoolna.** (4) **sort me <= comparator.** (5) **std::function recursion ko bahut tez loop me.** (6) **Capture list me sab kuch ([=]/[&]) likhna aur kaun sa variable kya hai bhool jaana.** (7) **Lambda me return type alag-alag aane par bina ->ret.**`
  ],
  code:{demo:false, src:`auto add=[](int a,int b){ return a+b; };            // 5
int c=10;
auto byval=[c](int x){ return x+c; };               // c ki copy
auto byref=[&c](int x){ return x+c; };              // asli c
c=100; byval(1); byref(1);                           // 11  101
int cnt=0; auto inc=[&]{ cnt++; }; inc(); inc();     // cnt = 2
int k=0; auto m=[k]() mutable { k++; return k; };    // 1, 2 ; bahar k = 0
sort(v.begin(), v.end(), [](auto& a, auto& b){ return a.first>b.first; });

function<int(int)> fib=[&](int n)->int{ return n<2?n:fib(n-1)+fib(n-2); };
auto fib2=[](auto self,int n)->int{ return n<2?n:self(self,n-1)+self(self,n-2); };
fib2(fib2,30);                                       // 832040
// fib(32) x3 (asli me): std::function ~66 ms ; self-lambda ~20 ms
auto cmp=[](int a,int b){ return a>b; };
priority_queue<int,vector<int>,decltype(cmp)> pq(cmp);   // min-heap`, note:NOTE},
  mistakes:[
    `**Sochna ki [=] ya [c] capture karne ke baad variable ka naya maan lambda me dikhega.** Wo banate samay ki copy hoti hai (asli me 11 mila, 101 nahi); badlav dekhna ho to [&].`,
    `**[&] wale lambda ko function se bahar lautana.** Bahar ka variable mar chuka hota hai, dangling reference; by-value capture lo.`],
  quiz:[
    {q:`[=] aur [&] me fark?`, a:`**[=] copy (banate samay ka maan)**, **[&] asli variable (badlav dikhta, par dangling ka khatra)**.`},
    {q:`Lambda se recursion kaise?`, a:`**std::function** me rakho ([&] se khud ko pakdo) ya **generic self-lambda** (auto self); asli me self-lambda ~3 guna tez.`}],
  recap:`Banaavat, [c]/[=], [&]/[&], mutable, sort me lambda, count_if, recursion (std::function vs self), decltype, capture ka aakar, init capture, galtiyan.`,
  can:[`Capture ke sahi tareeke se lambda likh sakte ho.`, `Lambda ko sort, priority_queue aur recursion me laga sakte ho.`]},

{ i:10, slug:'struct-and-classes-struct-vs-class-default-access-constructors-operator-overloading', icon:'cube', title:'Struct and classes — struct vs class (default access), constructors, operator overloading',
  hook:`Struct/class = **apna khud ka naya type**, jaise **aadhar card (naam, umar, pata ek saath)**. Fark sirf **default access** ka. Asli me **padding se size badalta (12 vs 8 byte)**, **operator< se set/sort**, **constructor-copy-destructor ka kram**, aur **hash ke saath unordered_set**.`,
  points:[
    `**struct vs class (sirf ek fark):** **struct ka default access public, class ka private.** **Asli me:** [[struct P{int x,y;}]] se [[p.x]] seedha chala; [[class Q{int x; public: ...}]] me x private, [[get()]] se. **Baaki sab same (inheritance, methods).** **Convention: seedha data (struct), behavior+hidden data (class).** **Contest me aksar struct.**`,
    `**Data aur member function:** [[struct V{ int x,y; int sum() const { return x+y; } }]]. **[[const]] member = object nahi badalta.** [[this]] khud object ka pointer.`,
    `**Constructor:** **object banate samay chalta, naam class jaisa.** [[V(int a=0,int b=0):x(a),y(b){}]] **(initializer list: member ko seedha bhar deta, behtar).** **Default (bina argument) constructor tab nahi milta jab aapne koi constructor likh diya (isliye a=0,b=0 diya).** [[V a(1,2)]], [[V b{3,4}]]. **Struct me aggregate: [[P p{1,2}]] seedha.**`,
    `**Padding / size (asli me):** [[struct{char a; int b; char c;}]] = **12 byte**; **order badal kar [[{int b; char a; char c;}]] = 8 byte**; [[{char a; double d; char c;}]] = **24**. **Compiler members ko alignment par rakhta, beech me khaali jagah (padding).** **Bade array of struct me bada fark (memory/cache).** **Sutra: bade member pehle.**`,
    `**Operator overloading (asli me V se):** [[V operator+(const V& o) const]] -> **V(1,2)+V(3,4) = (4,6)**; [[bool operator<(const V& o) const]]; [[bool operator==(...)]]; **cout ke liye friend [[ostream& operator<<(ostream&, const V&)]].** **Nai chhapai: [[cout<<a+b]] se "(4,6)".** **Apni mann ki cheez na badlo (surprise): + ko jod hi rakho.**`,
    `**operator< se set/sort/map (asli me):** [[tie(x,y) < tie(o.x,o.y)]] **(tuple tulna, aasaan)**: [[set<V>]] -> (1,2)(1,5)(2,1); [[sort(vector<V>)]] -> (1,2)(1,9)(3,1). **Strict weak ordering ka dhyan (pichhla page).**`,
    `**priority_queue me struct (asli me):** [[struct E{int to,w; bool operator>(const E&o) const {return w>o.w;}}]]; [[priority_queue<E,vector<E>,greater<E>>]] -> top w=**3** (sabse chhota weight). **Dijkstra ka aam pattern.** **Ya lambda comparator.**`,
    `**unordered_set<V> ke liye hash (asli me):** [[struct Hs{ size_t operator()(const V& v) const { return hash<long long>()((long long)v.x*1000003+v.y); } }]]; [[unordered_set<V,Hs>]]; **dobara daale (1,2) se size 2.** **Saath me [[operator==]] zaroori.** **Anti-hash ka dhyan (containers page).**`,
    `**Constructor/copy/destructor ka kram (asli me, Ctr):** **[[{ Ctr c; Ctr d=c; }]] -> "ctor copy dtor dtor"** (banna, copy, phir ulte kram me dono nashth). **vector me [[push_back(Ctr())]] ne "ctor copy dtor" (temporary + copy/move)**, **[[emplace_back()]] ne seedha sirf "ctor" (copy nahi)**. **Bade object ke liye emplace_back / move.**`,
    `**Linked list/tree node (aam):** [[struct Node{int val; Node* next; Node(int v):val(v),next(nullptr){}}]]; asli me [[h->next=new Node(2)]] aur baad me [[delete]] (memory topic: smart pointers behtar).`,
    `**Rule of three/five (docs):** **agar aap khud destructor/copy likhte ho (heap memory sambhalte), to copy constructor aur copy assignment bhi likho (ya move bhi: rule of five). Aadhunik tareeka: vector/smart pointer lo, to kuch likhna nahi (rule of zero).** **Maine ye sample nahi chalaya; verify karo.**`,
    `**Galtiyan:** (1) **class me public bhoolna (compile error).** (2) **Constructor likhne ke baad default constructor gayab.** (3) **operator< me galat order (strict weak ordering toota).** (4) **Padding par dhyan na dena (bade array).** (5) **operator ko naye matlab dena.** (6) **const member function me const na lagana (const object par chalega nahi).** (7) **unordered_set<V> bina hash.**`
  ],
  code:{demo:false, src:`struct P{ int x,y; };                         // public
class Q{ int x; public: Q(int v):x(v){} int get() const { return x; } };   // x private
struct Pad {char a; int b; char c;};          // 12 byte
struct Pad2{int b; char a; char c;};          // 8 byte

struct V{
  int x,y;
  V(int a=0,int b=0):x(a),y(b){}
  V operator+(const V& o) const { return V(x+o.x,y+o.y); }
  bool operator<(const V& o) const { return tie(x,y) < tie(o.x,o.y); }
  bool operator==(const V& o) const { return x==o.x && y==o.y; }
  friend ostream& operator<<(ostream& os,const V& v){ return os<<"("<<v.x<<","<<v.y<<")"; }
};
V(1,2)+V(3,4);                                // (4,6)
set<V> s={{2,1},{1,5},{1,2}};                 // (1,2)(1,5)(2,1)

struct E{ int to,w; bool operator>(const E& o) const { return w>o.w; } };
priority_queue<E,vector<E>,greater<E>> pq;     // sabse chhota w upar
struct Hs{ size_t operator()(const V& v) const { return hash<long long>()((long long)v.x*1000003+v.y); } };
unordered_set<V,Hs> us;`, note:NOTE},
  mistakes:[
    `**Struct members ko bina socche order me rakhna.** Padding se asli me 12 byte vs 8 byte ban gaya; bade array me bade members pehle rakho.`,
    `**Apne type ko set/map/sort me dena par operator< na dena (ya galat dena).** Compile error ya galat order; strict weak ordering wala operator< likho (tie se aasan).`],
  quiz:[
    {q:`struct aur class me fark?`, a:`Sirf **default access: struct public, class private.** Baaki sab same.`},
    {q:`unordered_set me apna struct rakhne ke liye kya chahiye?`, a:`**operator== aur ek hash functor** (unordered_set<V,Hs>).`}],
  recap:`struct vs class, methods/const, constructor, padding, operator overloading, operator< se set/sort, priority_queue me struct, hash, ctor/copy/dtor kram, node, rule of three/five, galtiyan.`,
  can:[`Apna struct bana kar operator<, == aur hash ke saath STL me use kar sakte ho.`, `Padding aur constructor kram jaisi baatein pehchaan sakte ho.`]},

{ i:11, slug:'memory-new-delete-smart-pointers-unique-ptr-shared-ptr-weak-ptr-raii', icon:'cpu', title:'Memory — new/delete, smart pointers (unique_ptr, shared_ptr, weak_ptr), RAII',
  hook:`Heap memory **kiraye ka godown** hai: **new se lo, delete se lauta do.** Bhool gaye to **leak**; lauta kar phir chhua to **use-after-free**. Smart pointer **godown ka apne aap wapas dene wala munshi**. Asli me **AddressSanitizer ne leak aur use-after-free pakde**, **shared_ptr ka cycle leak**, aur **RAII exception me bhi band karta.**`,
  points:[
    `**new / delete:** [[int* p=new int(5)]] heap me ek int; [[delete p]] lautana. **Array: [[new int[3]{1,2,3}]] aur [[delete[] a]] (brackets zaroori).** **[[delete nullptr]] surakshit (asli me).** **Har new ka ek delete.**`,
    `**Leak (asli me, AddressSanitizer):** [[int* p=new int[10];]] **bina delete** -> **"ERROR: LeakSanitizer: detected memory leaks ... Direct leak of 40 byte(s) ... SUMMARY: 40 byte(s) leaked in 1 allocation(s)".** **Chalane ke liye [[g++ -g -fsanitize=address]].** **Chhoti contest me ignore chal jaata; lambe server me memory khatam.**`,
    `**Use-after-free aur double delete (asli me):** [[delete p; cout<<*p; delete p;]] -> **"ERROR: AddressSanitizer: heap-use-after-free"** (turant pakda). **Delete ke baad pointer ko [[nullptr]] kar do (phir delete nullptr safe).** **Ye UB hai: kabhi chal jaata, kabhi kharab data/crash.**`,
    `**RAII (Resource Acquisition Is Initialization):** **cheez constructor me lo, destructor me chhodo; scope khatam to apne aap.** **Asli me [[Res]] class (file kholna, destructor me band):** "open using caught **closed**" aur **exception ke baad bhi destructor chala ("open closed | exception, destructor still ran")**. **Isiliye vector/string/unique_ptr leak nahi karte.** **Sabse zaroori C++ idea: khud delete likhne se bacho.**`,
    `**unique_ptr (akela maalik):** [[auto u=make_unique<T>(1)]]; **scope khatam to apne aap delete (asli me "T1+ in scope T1-").** **Copy nahi, sirf move:** [[auto u2=move(u1)]] ke baad **u1 null (asli me 1)**, u2->id=2; [[u2.reset()]] se turant delete. **Kharcha: 8 byte (raw pointer jitna).** **Default choice.**`,
    `**shared_ptr (kai maalik):** [[make_shared<T>(3)]]; **ginti (reference count): ek aur copy se [[use_count()]]=2, scope khatam par 1 (asli me).** **Aakhri maalik jaate hi delete.** **16 byte (pointer + control block).** **Atomic ginti ke karan dheema (asli me 30 lakh alloc: shared ~54 ms; raw/unique ko compiler ne optimise kar diya, alag tulna nahi diya).** **Zaroorat ho tabhi.**`,
    `**weak_ptr (ginti nahi badhata):** [[weak_ptr<T> w=s1]]; [[w.use_count()]]=1, [[expired()]]=0; [[s1.reset()]] ke baad **expired()=1, [[w.lock()]] null (asli me)**. **Kaam: cycle todna, cache ("object hai to do").** **Use karne se pehle [[lock()]] se shared_ptr lo.**`,
    `**shared_ptr cycle leak (asli me):** A me shared_ptr<B> aur B me shared_ptr<A> **ek-doosre ko pakde: counts 2 aur 2, scope ke baad "A-"/"B-" chhapa hi nahi = leak.** **Hal: ek taraf weak_ptr.** **Tree me child ko shared, parent ko weak.**`,
    `**make_unique / make_shared kyon:** **exception-safe, ek hi allocation (shared me), saaf.** **[[new]] seedha shared_ptr(new T) se behtar make_shared.**`,
    `**Contest me kya karein:** **vector/string/array aur global use; [[new]] bahut kam.** **Linked list/tree me node: [[new]] likhte (contest me delete chhodna aam par bina-chhape) ya vector me index (arena) behtar aur tez.** **Interview me: unique_ptr/shared_ptr aur RAII ki baat.**`,
    `**Stack vs heap yaad:** **stack: local, tez, apne aap, seemit.** **Heap: bada, new/delete ya smart pointer/vector, dheema.** (arrays page).`,
    `**Galtiyan:** (1) **new ke baad delete bhoolna (leak).** (2) **delete[] ki jagah delete (ya ulta).** (3) **delete ke baad pointer use / double delete.** (4) **shared_ptr cycle.** (5) **Raw pointer ko do smart pointer me daalna (double free).** (6) **unique_ptr ko copy karna (compile error; move karo).** (7) **Exception ke raaste me delete chhoot jaana (RAII se bachta).** (8) **Bina sanitizer ke test.**`
  ],
  code:{demo:false, src:`int* p=new int(5); delete p; p=nullptr;                  // delete nullptr surakshit
int* a=new int[3]{1,2,3}; delete[] a;                    // brackets
// int* q=new int[10];   (delete nahi)  -> LeakSanitizer: 40 byte(s) leaked (asli me)
// delete p; cout<<*p;                    -> AddressSanitizer: heap-use-after-free (asli me)

struct Res{ FILE* f; Res(const char* n){ f=fopen(n,"w"); } ~Res(){ fclose(f); } };   // RAII
{ Res r("a.txt"); throw 1; }                              // exception me bhi band hota (asli me)

unique_ptr<T> u1=make_unique<T>(2); unique_ptr<T> u2=move(u1);   // u1 null
shared_ptr<T> s1=make_shared<T>(3); { shared_ptr<T> s2=s1; }     // use_count 2 -> 1
weak_ptr<T> w=s1; s1.reset(); w.expired(); w.lock();             // 1  null
struct B; struct A{ shared_ptr<B> b; }; struct B{ shared_ptr<A> a; };   // cycle: counts 2,2 -> leak
// sizeof: unique_ptr 8 | shared_ptr 16 | raw 8
// g++ -g -fsanitize=address a.cpp`, note:NOTE},
  mistakes:[
    `**new ke baad delete bhoolna.** Heap memory leak ho jaati hai (asli me LeakSanitizer ne pakda); unique_ptr/vector use karo ya sanitizer se test karo.`,
    `**Do shared_ptr ek-doosre ko pakde rakhna (cycle).** Ginti kabhi 0 nahi hoti, object delete nahi hota (asli me A-/B- nahi chhape); ek taraf weak_ptr.`],
  quiz:[
    {q:`unique_ptr, shared_ptr, weak_ptr me fark?`, a:`**unique: akela maalik, copy nahi, 8 byte.** **shared: ginti se kai maalik, 16 byte.** **weak: ginti nahi badhata, cycle todta, lock() se use.**`},
    {q:`RAII kya hai?`, a:`Cheez **constructor me lo, destructor me chhodo**: scope/exception par bhi apne aap (asli me exception ke baad bhi file band hui).`}],
  recap:`new/delete, leak (ASan), use-after-free, RAII, unique_ptr, shared_ptr, weak_ptr, cycle leak, make_*, contest me kya, stack vs heap, galtiyan.`,
  can:[`Leak aur use-after-free ko sanitizer se pakad sakte ho.`, `unique_ptr, shared_ptr, weak_ptr aur RAII sahi jagah laga sakte ho.`]},
];

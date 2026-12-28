// Stage 4.1 · Chapter c4-1-1 C++ for Competitive Programming · topics 0-3
const NOTE = 'Sab output asli g++ 13.3 (Ubuntu, x86-64) par -O2 -std=c++17 se chale. Timing aapki machine/judge par alag aayegi; Windows/MSVC par kuch sizes (jaise long) alag ho sakte hain: verify karo.';
module.exports = [
{ i:0, slug:'c-basics-data-types-int-long-long-double-char-bool-string-i-o-cin-cout-endl-vs-n', icon:'code', title:`C++ basics — data types (int, long long, double, char, bool, string), I/O (cin/cout), endl vs "\\n"`,
  hook:`C++ me har variable ka **type pehle batana padta hai**, jaise **dabbe par label: "sirf chai ka", "sirf namak ka"**. Galat dabba chuna to **number overflow ho jaata hai chupchaap.** Asli me **sizeof**, **INT_MAX ke baad kya hota**, **0.1+0.2**, **-7/2**, **cin ka line wala jaal**, aur **endl 129 ms vs "\\n" 17 ms (3 lakh lines)** sab chalakar dekha.`,
  points:[
    `**Types aur size (asli me, g++ 64-bit Linux):** [[int]] **4 byte**, [[long]] **8**, [[long long]] **8**, [[double]] **8**, [[long double]] **16**, [[char]] **1**, [[bool]] **1**, [[std::string]] **32** (sirf object; text heap me), pointer **8**. **Windows me [[long]] 4 byte hota**: isliye competitive me hamesha [[long long]] likho (verify karo apne judge par).`,
    `**int ki seema:** [[INT_MAX]] = **2147483647 (~2.1 x 10^9)**, [[LLONG_MAX]] = **9223372036854775807 (~9.2 x 10^18)**. **Sutra: agar jawab ya beech ka maan 2 x 10^9 se bada ho sakta hai to long long.** **Asli me:** 100000 x 100000 ko int me nahi, [[(long long)x*y]] se kiya to **10000000000** mila.`,
    `**Overflow chupchaap hota hai:** **signed int overflow = undefined behaviour** (C++ standard me; compiler kuch bhi kar sakta). **unsigned me wrap-around tay hai:** asli me [[(unsigned)INT_MAX+1u]] = **2147483648**; 10^5 x 10^5 ko unsigned se int me kiya to **1410065408** (galat, par error nahi). **Hal: type bada rakho; multiplication se pehle ek ko [[long long]] me cast: [[1LL*a*b]].**`,
    `**Integer division aur modulo (asli me):** [[7/2]] = **3**, [[-7/2]] = **-3** (0 ki taraf katta), [[-7%3]] = **-1** (**result ka chinh pehle number jaisa**), [[7/2.0]] = **3.5**. **Negative modulo ko dhyan se:** positive chahiye to [[((a%m)+m)%m]]. **Division me ek taraf double chahiye to .0 ya cast.**`,
    `**double ki galti (asli me):** [[0.1+0.2]] = **0.30000000000000004** aur [[0.1+0.2==0.3]] = **0 (false)**. **Hal: barabari ke liye [[fabs(a-b)<1e-9]]** (asli me 1). **Jahan ho sake integer use karo** (paise paise me). **[[int(3.99)]] = 3, [[int(-3.99)]] = -3 (katta, round nahi)**; [[round(3.5)]] = 4, [[round(-3.5)]] = -4.`,
    `**char asal me chhota number hai:** [[char c='a']]; [[c+1]] = **98** (int ban jaata), [[(char)(c+1)]] = **b**, [[c-'a']] = **0** (letter ka index). **Digit ko number me: [[ch-'0']]** (asli me [["7"[0]-'0']] = 7). [[int('A')]] = **65.**`,
    `**bool:** [[bool t=5]] = **1 (koi bhi non-zero true)**; [[cout<<t]] 1 chhapta, [[boolalpha]] ke baad **true**. **Condition me 0 = false, baaki sab true.**`,
    `**string:** [[string s="hello"]]; [[s.size()]] aur [[s.length()]] dono **5** (same). **C jaisi [[char*]] se behtar: copy, +, == sab chalte.** Poora topic agle string page par.`,
    `**Input/output:** [[cin>>n>>w]] **space ya newline par ruk kar** padhta (asli me "42 world" se n=42, w=world). [[cout<<x<<"\\n"]] likhta. **cin ke baad poori line chahiye to [[getline]]: par [[cin>>n]] ke baad newline buffer me bacha rehta, isliye pehla getline khaali line deta.** **Asli me do getline lagaye tab "rest of the line here" mila.** **Hal: [[cin>>ws]] ya [[cin.ignore()]]** pehle.`,
    `**endl vs "\\n" (asli me):** **[[endl]] = newline + flush (buffer turant khali)**, "\\n" sirf newline. **3 lakh lines file me: endl 129 ms, "\\n" 17 ms (~7.5 guna).** **Competitive/bulk output me hamesha "\\n"**; endl sirf tab jab turant dikhana ho (interactive problem). **10 lakh lines console/pipe me endl ~525 ms vs "\\n" ~56 ms.**`,
    `**Shuru ka dhaancha:** [[#include <bits/stdc++.h>]] + [[using namespace std;]] + [[int main(){ ... return 0; }]]. **Compile (asli me):** [[g++ -O2 -std=c++17 a.cpp -o a]]. **Judge par aksar yahi flags**; [[-O2]] optimization se tezi kaafi badhti.`,
    `**Galtiyan:** (1) **int me 10^10 jaisa maan.** (2) **a*b ka long long me store par ab bhi int*int karna** (pehle cast karo). (3) **double ko == se milana.** (4) **-7/2 ko -4 maan lena.** (5) **endl har line me.** (6) **cin>>n ke baad seedha getline.** (7) **char ko number samajh kar (c+1) ko char maan lena.**`
  ],
  code:{demo:false, src:`#include <bits/stdc++.h>
using namespace std;
int main(){
  cout<<sizeof(int)<<sizeof(long long)<<sizeof(double)<<sizeof(char)<<"\\n";     // 4 8 8 1 (asli me)
  cout<<INT_MAX<<" "<<LLONG_MAX<<"\\n";                          // 2147483647 9223372036854775807
  int x=100000,y=100000; cout<<1LL*x*y<<"\\n";                    // 10000000000  (int*int overflow se bacho)
  cout<<7/2<<" "<<-7/2<<" "<<-7%3<<" "<<7/2.0<<"\\n";            // 3 -3 -1 3.5
  cout<<setprecision(17)<<0.1+0.2<<" "<<(0.1+0.2==0.3)<<" "<<(fabs(0.1+0.2-0.3)<1e-9)<<"\\n";  // 0.30000000000000004 0 1
  char c='a'; cout<<c+1<<" "<<(char)(c+1)<<" "<<c-'a'<<"\\n";        // 98 b 0
  int n; string w; cin>>n>>w;                                    // "42 world"
  string line; getline(cin,line); getline(cin,line);             // pehla getline newline ka bacha hua hissa le leta
  // endl vs "\\n": 3 lakh lines file me -> endl 129 ms, "\\n" 17 ms (asli me)
}`, note:NOTE},
  mistakes:[
    `**int me 10^9 se bade ya a*b jaise maan rakhna.** Overflow chupchaap galat jawab deta hai; long long lo aur multiplication se pehle 1LL* lagao.`,
    `**Bulk output me endl lagana.** Har endl flush karta hai (asli me 129 ms vs 17 ms); "\\n" likho.`],
  quiz:[
    {q:`int kab chhodkar long long lein?`, a:`Jab maan ya beech ka result **~2 x 10^9 (INT_MAX 2147483647)** se bada ho sakta. Multiplication se pehle ek operand ko long long me cast (1LL*a*b).`},
    {q:`endl aur "\\n" me fark?`, a:`endl = newline **plus flush**, "\\n" sirf newline. Asli me 3 lakh lines par 129 ms vs 17 ms; bulk me "\\n".`}],
  recap:`Types aur size, INT_MAX/LLONG_MAX, overflow, integer division/modulo, double precision, char arithmetic, bool, string intro, cin/getline, endl vs "\\n", dhaancha, galtiyan.`,
  can:[`Sahi data type chun kar overflow aur double ki galtiyon se bach sakte ho.`, `cin/cout aur endl vs "\\n" ka sahi istemal kar sakte ho.`]},

{ i:1, slug:'variables-references-pointers-and-ref-ptr-ptr-arithmetic-nullptr', icon:'pointer', title:'Variables, references, pointers — &ref, *ptr, ptr arithmetic, nullptr',
  hook:`Variable = **ek dabba jiska address bhi hota hai.** **Reference = usi dabbe ka doosra naam** (jaise ghar ka nickname); **pointer = dabbe ka address likha parcha.** Asli me **reference badalne se asli variable badla**, **pointer arithmetic me 4 byte ka kadam**, aur **nullptr** ka dhyan.`,
  points:[
    `**Variable aur address:** [[int a=5]] memory me 4 byte ka dabba; [[&a]] uska **address**. **Address 8 byte ka (64-bit); asli me [[sizeof(int*)]] = 8.**`,
    `**Reference [[int& r=a]]:** **a ka doosra naam (alias).** **Asli me:** [[r=9]] karne se **a = 9**, aur [[&a==&r]] = **1 (address wahi)**. **Banate hi kisi se jodna zaroori; baad me badal nahi sakte; null reference nahi hota.** **Kaam: function me asli variable badalna, bade object ko copy kiye bina dena, [[for(auto& x: v)]].**`,
    `**Pointer [[int* p=&a]]:** **a ka address rakhta.** [[*p]] = **us address ka maan (dereference)**; [[*p=11]] se a = 11 (asli me). **Pointer ko badal sakte (doosre dabbe par), null ho sakta.**`,
    `**Reference vs pointer:** reference **seedha, null nahi, badalta nahi**; pointer **flexible (null, badalna, arithmetic)**. **Competitive me zyadatar reference (function params, loops); pointer linked list/tree me ([[Node* next]]).**`,
    `**Pointer arithmetic (asli me):** [[int arr[5]={10,20,30,40,50}; int* q=arr]]. [[*(q+2)]] = **30**, @@q[3]@@ = **40**, [[*(q+4)-*q]] = **40**. **[[q+1]] address me 4 byte (int ka size) aage badhata, 1 byte nahi:** asli me @@&arr[4]-&arr[0]@@ = **4 (elements)**, par bytes me **16**. **Array ka naam ~ pehle element ka pointer.**`,
    `**nullptr:** **"kisi par nahi" pointer.** [[int* np=nullptr]]; [[np==nullptr]] = 1. **Purane [[NULL]]/0 se behtar (type-safe; overload me ambiguity nahi).** **Null ko dereference (*np) = crash/UB.** **Hamesha pointer ko nullptr se shuru karo aur use se pehle jaanch lo.**`,
    `**Pointer ka pointer:** [[int** pp=&p]]; [[**pp]] = a ka maan (asli me 3). **Kam kaam ka, par 2D dynamic array, linked list me milta.**`,
    `**const ke saath (padhne ka tareeka: daayen se baayen):** [[const int* pc]] = **maan badal nahi sakte, pointer badal sakte**; [[int* const cp]] = **pointer fixed, maan badal sakte** (asli me [[*cp=8]] chala). **[[const int&]] = padho-sirf reference** (bade object ke liye).`,
    `**Dangling aur kharab pointer (UB):** (1) **local variable ka address function se lauta dena.** (2) **delete ke baad use.** (3) **vector ke badhne (realloc) ke baad purana pointer/reference.** (4) **bina shuru kiye pointer.** **Asli me address sanitizer** ([[-fsanitize=address]]) **ye pakadta hai (memory topic).**`,
    `**swap aur out-parameters:** [[swap(m,n)]] ne asli me 1,2 ko 2,1 kiya (reference se). **Ek function se kai maan lautane ke liye reference params ya pair/tuple.**`,
    `**Galtiyan:** (1) **reference ko dobara bind karne ki koshish (wo assignment hai).** (2) **pointer ko nullptr/jaanch ke bina dereference.** (3) **p+1 ko 1 byte samajhna.** (4) **local ka address lautana.** (5) **const ke chinh ka ulta padhna.** (6) **vector ke push_back ke baad purane pointer/reference par bharosa.**`
  ],
  code:{demo:false, src:`int a=5; int& r=a; r=9;                     // a = 9 ; &a==&r -> 1 (asli me)
int* p=&a; *p=11;                            // a = 11
int arr[5]={10,20,30,40,50}; int* q=arr;
cout<<*(q+2)<<" "<<q[3]<<"\\n";               // 30 40
cout<<(&arr[4]-&arr[0])<<" "<<((char*)&arr[4]-(char*)&arr[0])<<"\\n";   // 4 elements, 16 bytes
int* np=nullptr; cout<<(np==nullptr)<<"\\n";  // 1
const int c=7; const int* pc=&c; int x=3; int* const cp=&x; *cp=8;     // pc se maan nahi badla ja sakta
int** pp=&p; cout<<**pp<<"\\n";`, note:NOTE},
  mistakes:[
    `**Nullptr ya kharab pointer ko dereference karna.** Crash ya undefined behaviour; use se pehle jaanch lo aur address sanitizer se pakdo.`,
    `**Pointer arithmetic ko byte me sochna.** q+1 element ke size (int me 4 byte) se aage badhta hai.`],
  quiz:[
    {q:`Reference aur pointer me mukhya fark?`, a:`Reference **alias hai: null nahi, dobara bind nahi**. Pointer **address rakhta: null ho sakta, badal sakta, arithmetic.** Reference function params/loops me, pointer nodes me.`},
    {q:`q+1 kitna aage?`, a:`**Element ke size ke hisaab se** (int* me 4 byte), asli me &arr[4]-&arr[0]=4 elements par 16 bytes.`}],
  recap:`Address, reference (alias), pointer (*, &), reference vs pointer, pointer arithmetic, nullptr, pointer-to-pointer, const, dangling, swap, galtiyan.`,
  can:[`Reference aur pointer ka sahi istemal kar sakte ho.`, `Pointer arithmetic, nullptr aur const ko samajh kar UB se bach sakte ho.`]},

{ i:2, slug:'include-bits-stdc-h-competitive-programming-header', icon:'package', title:'#include <bits/stdc++.h> — competitive programming header',
  hook:`Ek line me **poori C++ standard library** laane wala header, jaise **"sab auzaar ek thaile me"** (har cheez ke liye alag header dhundhna nahi). **Asli me iska kharcha: compile ~1403 ms vs 395 ms (sirf 3 header).** Aur **ye standard nahi hai**: sab compilers me nahi chalta.`,
  points:[
    `**Kya hai:** [[#include <bits/stdc++.h>]] **GCC ka "sab ek saath" header**: vector, map, algorithm, iostream, string, cmath, chrono... **sab.** **Faayda: ek line, kuch bhoolne ka darr nahi, contest me samay bachta.**`,
    `**Standard nahi (portability):** **ye GCC (libstdc++) ka internal header.** **Asli me (g++ 13.3)** [[/usr/include/x86_64-linux-gnu/c++/13/bits/stdc++.h]] par mila. **MSVC (Visual Studio) aur Apple Clang (macOS) me aksar nahi milta** (error: file not found). **Isliye: contest/judge (GCC) me chalega, kaam ke project me nahi.** Judge ke compiler ki jaankari verify karo.`,
    `**Kitne header kheenchta (asli me):** [[g++ -H -fsyntax-only]] se **~515 header files** ki list mili. **Sab ko compile karna padta.**`,
    `**Compile time (asli me, -O2, 2-core sandbox):** **bits/stdc++.h wala chhota program ~1403 ms**, **sirf [[<vector> <algorithm> <iostream>]] wala ~395 ms (~3.5 guna tez).** **Competitive me ek hi bar compile, isliye farak nagnya; par badi project ya kai files me dheema.** **Precompiled header (PCH) se kam hota (docs; maine nahi chalaya).**`,
    `**Sirf zaroori header (achha tareeka):** [[#include <vector>]], [[<algorithm>]], [[<iostream>]], [[<string>]], [[<map>]], [[<set>]], [[<queue>]], [[<cmath>]], [[<numeric>]] (accumulate, iota), [[<chrono>]] (time). **Interview me ya project me inhi ko likhna sahi**; interviewer bits/stdc++.h par bhaunh chadha sakta.`,
    `**using namespace std:** **[[std::]] baar baar likhne se bachata.** **Contest me theek; badi project me naam takraav (jaise apna [[count]] aur std::count): header me kabhi nahi.** **Chhota sa sutra: .cpp file me theek, .h me kabhi nahi.**`,
    `**Template (contest me aam):** [[#include <bits/stdc++.h>]] + [[using namespace std;]] + [[#define ll long long]] + [[ios_base::sync_with_stdio(false); cin.tie(NULL);]] + [[int main()]]. **Define se bachein:** [[using ll = long long;]] **zyada surakshit (typedef type ke naam ke liye).**`,
    `**Sanitizer/debug flags:** [[-fsanitize=address,undefined]] (asli me out-of-bounds aur leak pakadte), [[-D_GLIBCXX_DEBUG]] (vector[5] par error message aaya). **Contest ke pehle apne laptop par in flags ke saath chalao.**`,
    `**Judge par kya?** **Codeforces, LeetCode, AtCoder, CodeChef: GCC (bits/stdc++.h chalta).** **Kuch college judge/Windows MinGW par bhi chalta.** **LeetCode me khud header lagao nahi; unke pehle se hain.** **Kis standard (-std=c++17/20) par kaam hota: judge ki setting dekho (verify karo).**`,
    `**Galtiyan:** (1) **Apne project/production code me bits/stdc++.h.** (2) **Header file (.h) me using namespace std.** (3) **MSVC/macOS par chalane ki koshish me "file not found" par ghabrana** (alag headers likho). (4) **Judge ke compiler/standard ka dhyan na rakhna.** (5) **Sab headers ke bharose par sochna ki koi cheez standard hai** (kuch GCC-khaas).`
  ],
  code:{demo:false, src:`// contest template (GCC)
#include <bits/stdc++.h>
using namespace std;
using ll = long long;
int main(){
  ios_base::sync_with_stdio(false); cin.tie(NULL);
  // ...
}

// portable (project/interview) -- sirf jo chahiye
#include <iostream>
#include <vector>
#include <algorithm>

// compile time (asli me): bits/stdc++.h ~1403 ms  vs  teen header ~395 ms
// g++ -H -fsyntax-only : ~515 header files
// debug: g++ -g -fsanitize=address,undefined -D_GLIBCXX_DEBUG a.cpp`, note:NOTE},
  mistakes:[
    `**Project ya production code me bits/stdc++.h use karna.** Ye standard nahi, MSVC/macOS par nahi milta aur compile dheema; zaroori headers alag likho.`,
    `**Header file me using namespace std likhna.** Isse har us file me naam takraav ban sakta jo use include kare.`],
  quiz:[
    {q:`bits/stdc++.h ke fayde aur nuksaan?`, a:`**Fayda:** ek line me sab. **Nuksaan:** standard nahi (GCC-only), compile dheema (asli me 1403 ms vs 395 ms). Contest me theek, project me nahi.`},
    {q:`Kab alag headers likhein?`, a:`Project, interview aur MSVC/macOS ke liye: sirf zaroori ([[<vector>]], [[<algorithm>]] ...).`}],
  recap:`bits/stdc++.h kya, standard nahi, header ginti, compile time, zaroori header, using namespace, template, sanitizer flags, judge, galtiyan.`,
  can:[`Contest template likh kar bits/stdc++.h ki seema bata sakte ho.`, `Portable code ke liye sirf zaroori headers include kar sakte ho.`]},

{ i:3, slug:'functions-parameters-by-value-by-reference-by-pointer-default-args-overloading', icon:'fx', title:'Functions — parameters by value, by reference, by pointer, default args, overloading',
  hook:`Function ko cheez **photocopy (value)** ya **asli (reference/pointer)** dono tarah de sakte ho. **Value me copy banti: bade vector par mehengi.** Asli me **vector ko value se 20 baar bheja ~83 ms, const reference se ~27 ms**, **default arguments**, aur **overloading me int/double/char ka chunav.**`,
  points:[
    `**By value ([[void f(int x)]]):** **copy jaati; function ke andar badlav bahar nahi dikhta.** **Asli me:** [[byval(z)]] ke baad z waisa hi (1). **Chhote types (int, double, char) ke liye theek.**`,
    `**By reference ([[void f(int& x)]]):** **asli variable par kaam; badlav bahar dikhta.** **Asli me [[byref(z)]] se z 1 se 2.** **Faayda: copy nahi, badal sakte.**`,
    `**By pointer ([[void f(int* p)]]):** **address dete, [[*p]] se badalte.** **Asli me [[byptr(&z)]] se z = 3.** **Null ho sakta (jaanch karo); C-style ya optional argument; arrays pass karte.** **Aadhunik C++ me reference zyada pasand (saaf, null nahi).**`,
    `**const reference ([[const vector<int>& v]]):** **bade object ko bina copy kiye, par badalne ki ijazat nahi.** **Asli me:** 50 lakh elements ke vector par **20 baar sum: by value ~83 ms, const reference ~27 ms (~3 guna).** **Competitive/interview me vector, string, map ko hamesha const& (ya &) se do.** **Galti: vector ko value me bhejna aur har call par copy** (kabhi TLE).`,
    `**Return:** **value se lautana aam aur theek (compiler copy bacha leta: RVO/move).** **Local variable ka reference/pointer kabhi mat lautao** (dangling). **Bade result ke liye reference parameter ya seedha value return.**`,
    `**Default arguments:** [[int f(int a, int b=10, int c=100)]]. **Asli me:** [[f(1)]] = **111**, [[f(1,2)]] = **103**, [[f(1,2,3)]] = **6**. **Default sirf daayen (peeche ke) parameters ko; ek bar declaration me tay.** **Beech ka chhodkar daayen wala nahi de sakte.**`,
    `**Overloading:** **ek hi naam, alag parameter types/ginti.** [[g(int)]], [[g(double)]], [[g(const char*)]]. **Asli me:** [[g(1)]] -> int, [[g(1.5)]] -> double, [[g("x")]] -> cstr, **[[g('a')]] -> int (char promote hokar), [[g(1.5f)]] -> double.** **Sirf return type se overload nahi.** **Ambiguity (do barabar achhe) to compile error.**`,
    `**Recursion aur global:** **function khud ko bula sakta (base case zaroori).** **Zyada gehri recursion = stack overflow (agla arrays page: stack 8 MB).** **Contest me global arrays aam hain par function ko parameters dena saaf.**`,
    `**Function pointer / lambda:** **function ko argument me dena ([[sort]] ka comparator)**: lambda page me. **[[inline]], [[constexpr]]** (compile-time ke kaam; docs).`,
    `**Prototype (declaration):** **function ko use karne se pehle batana**: [[int f(int);]] upar, definition neeche. **Mutual recursion me zaroori.**`,
    `**Galtiyan:** (1) **Bade vector/string ko value se bhejna.** (2) **Reference lagana bhool kar sochna ki badlav bahar dikhega.** (3) **Local ka reference/pointer lautana.** (4) **Default argument ko beech me chhodna.** (5) **Overload me ambiguous call (int vs double).** (6) **const na lagana** (chhoti galti se function ke andar asli data badal jaana).`
  ],
  code:{demo:false, src:`void byval(int x){ x++; }
void byref(int& x){ x++; }
void byptr(int* p){ (*p)++; }
int z=1; byval(z);   // z = 1
byref(z);            // z = 2
byptr(&z);           // z = 3

long long sumv(vector<int> v){...}              // copy banti
long long sumr(const vector<int>& v){...}       // copy nahi
// 50 lakh elements, 20 calls (asli me): by value ~83 ms ; const& ~27 ms

int f(int a, int b=10, int c=100){ return a+b+c; }
f(1);      // 111
f(1,2);    // 103
f(1,2,3);  // 6

void g(int); void g(double); void g(const char*);
g(1); g(1.5); g("x"); g('a'); g(1.5f);   // int double cstr int double (asli me)`, note:NOTE},
  mistakes:[
    `**Bade vector, string ya map ko value se function me bhejna.** Har call par poori copy banti hai (asli me ~3 guna dheema); const reference lo.`,
    `**Local variable ka reference ya pointer return karna.** Function khatam hote hi wo memory khatam; value return karo.`],
  quiz:[
    {q:`Value, reference aur pointer se bhejne me kya fark?`, a:`**Value: copy, badlav bahar nahi.** **Reference: asli par kaam, null nahi.** **Pointer: address, null ho sakta.** Bade object ko const& se do.`},
    {q:`Default argument ka niyam?`, a:`Sirf **daayen taraf ke parameters** ko; asli me f(1)=111, f(1,2)=103. Beech wale ko chhodkar daayen wala nahi de sakte.`}],
  recap:`By value/ref/pointer, const reference (3x tez), return, default args, overloading (g('a') -> int), recursion, function pointer, prototype, galtiyan.`,
  can:[`Sahi parameter-passing chun kar bade data par copy se bach sakte ho.`, `Default arguments aur overloading ke niyam samajh kar likh sakte ho.`]},
];

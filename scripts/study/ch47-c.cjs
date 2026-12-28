// Stage 4.1 · Chapter c4-1-2 Java for DSA & Interviews · topics 8-10
const NOTE = 'Sab output asli OpenJDK 21 (2-core sandbox) par chale. Timing JIT warm-up par nirbhar hai aur aapki machine par alag aayegi; stack depth JVM/flags par nirbhar: verify karo.';
module.exports = [
{ i:8, slug:'java-generics-list-t-extends-t-super-t-bounded-wildcards', icon:'braces', title:'Java generics — List<T>, ? extends T, ? super T, bounded wildcards',
  hook:`Generics = **"is dabbe me sirf T type ki cheez"** ka compile-time label, jaise **tiffin par "sirf dal" likha**. **Galat cheez daalo to compile me hi pakda jaata.** Par ek bada jaal: **List<Integer> ko List<Number> me nahi daal sakte** (asli me compile error), aur **wildcards (? extends / ? super) iska hal**. Aur **type erasure: runtime par T ka pata hi nahi.**`,
  points:[
    `**Kyon generics:** **pehle raw [[List]] me kuch bhi jaata, nikalte samay cast aur ClassCastException.** **Ab [[List<String>]]: galat type compile me hi pakda.** **Cast nahi chahiye.**`,
    `**Generic class/method:** [[class Box<T>{ T v; }]]; [[static <T extends Comparable<T>> T maxOf(List<T> l)]]. **Asli me [[maxOf(List.of(3,9,2))]] = 9 aur [[maxOf(List.of("b","z","a"))]] = "z".** **T ke upar shart: [[extends Comparable<T>]] (bounded type) taaki compareTo chale.** **Do bound: [[T extends Number & Comparable<T>]].**`,
    `**Invariance (bada jaal, asli me):** [[List<Number> ln = new ArrayList<Integer>();]] **compile error: "incompatible types: ArrayList<Integer> cannot be converted to List<Number>".** **Integer, Number ka bachcha hai par List<Integer>, List<Number> ka bachcha nahi.** **Kaaran: warna List<Number> me Double daal dete aur List<Integer> kharab ho jaati.** **(Array ulta: covariant, par runtime par ArrayStoreException: asli me [[Object[] o = new String[1]; o[0]=1]] ne ArrayStoreException.)**`,
    `**? extends T (upper bound, "producer", padhne ke liye):** [[double sum(List<? extends Number> l)]] **List<Integer> aur List<Double> dono le leta (asli me 6.0 aur 4.0).** **Aap isse padh sakte (Number milta), par naya add nahi (compiler type nahi jaanta).** **Yaad: "Producer Extends".**`,
    `**? super T (lower bound, "consumer", likhne ke liye):** [[int fillAll(List<? super Integer> dst, List<Integer> src)]] **List<Object>, List<Number>, List<Integer> sab me Integer daal sakte (asli me List<Object> me 3 add).** **Isse padhne par sirf Object milta.** **Yaad: "Consumer Super". Dono milkar PECS.**`,
    `**? (unbounded):** [[List<?>]] **koi bhi type ki list; sirf padho (Object), add nahi (null chhodkar).** **Jab type se matlab nahi (size, print).**`,
    `**Type erasure (asli me):** [[new ArrayList<String>().getClass() == new ArrayList<Integer>().getClass()]] = **true**. **Compile ke baad T mit jaata (raw/Object).** **Isiliye runtime par [[instanceof List<String>]] nahi, [[new T()]] nahi, @@new T[n]@@ nahi, primitive T nahi ([[List<int>]] nahi, Integer lo).**`,
    `**Raw type ka khatra (asli me heap pollution):** [[List raw = new ArrayList<String>(); raw.add(1); List<String> ls = raw; String s = ls.get(0);]] -> **ClassCastException (padhte samay)**: galti add ke samay nahi, door baad pakdi. **Raw types mat likho (warning ko gambhir lo).**`,
    `**Diamond aur type inference:** [[new ArrayList<>()]] (**<> se compiler type nikalta**). [[var]] (Java 10+) local me. **Generic method me type khud nikalta: [[maxOf(list)]].**`,
    `**DSA/interview me kaam:** [[Map<Integer, List<Integer>>]] (graph), [[PriorityQueue<int[]>]], [[Pair<A,B>]] class/record, [[List<List<Integer>>]] (subsets/permutations answer). **Generic array banana mana: @@List<Integer>[] g = new List[n]@@ (unchecked warning, par chalta) ya List<List<Integer>>.**`,
    `**Generic method me wildcard vs T:** **jab ek hi type kai jagah jodna ho ([[<T> void swap(List<T> l, int i, int j)]]) to T; sirf "kuch bhi" padhna ho to ?.**`,
    `**Galtiyan:** (1) **List<Integer> ko List<Number> maanna.** (2) **? extends list me add karne ki koshish.** (3) **raw type.** (4) **primitive ko type argument banana (List<int>).** (5) **new T()/new T[] likhna.** (6) **instanceof List<String>.** (7) **Array aur generics ko milana (generic array).** (8) **PECS ulta lagana.**`
  ],
  code:{demo:false, src:`static <T extends Comparable<T>> T maxOf(List<T> l){
  T m=l.get(0); for(T v: l) if(v.compareTo(m)>0) m=v; return m;
}
maxOf(List.of(3,9,2));                  // 9
maxOf(List.of("b","z","a"));            // z

// List<Number> ln = new ArrayList<Integer>();
//   -> error: incompatible types: ArrayList<Integer> cannot be converted to List<Number>

static double sum(List<? extends Number> l){ double s=0; for(Number n: l) s+=n.doubleValue(); return s; }   // producer
sum(List.of(1,2,3)); sum(List.of(1.5,2.5));                       // 6.0 4.0
static int fillAll(List<? super Integer> dst, List<Integer> src){ for(Integer i: src) dst.add(i); return dst.size(); }   // consumer

new ArrayList<String>().getClass()==new ArrayList<Integer>().getClass();   // true (erasure)
List raw=new ArrayList<String>(); raw.add(1);
List<String> ls=raw; String s=ls.get(0);                          // ClassCastException`, note:NOTE},
  mistakes:[
    `**List<Integer> ko List<Number> ka bachcha maanna.** Compiler isse rokta hai (asli me incompatible types); List<? extends Number> use karo.`,
    `**Raw type (bina <>) use karna.** Galat type chupchaap ghus jaata aur ClassCastException door padhte samay aata hai (asli me).`],
  quiz:[
    {q:`PECS kya hai?`, a:`**Producer Extends, Consumer Super**: padhne ke liye ? extends T, likhne ke liye ? super T.`},
    {q:`Type erasure ka matlab?`, a:`Compile ke baad **T ka type mit jaata**: runtime par ArrayList<String> aur ArrayList<Integer> ek hi class (asli me true), isliye new T() ya instanceof List<String> nahi.`}],
  recap:`Kyon generics, generic class/method, bounded T, invariance error, ? extends, ? super, ?, erasure, raw heap pollution, diamond/var, DSA use, T vs ?, galtiyan.`,
  can:[`Bounded generic method likh kar PECS se wildcard chun sakte ho.`, `Invariance, erasure aur raw type ke jaal pehchaan sakte ho.`]},

{ i:9, slug:'recursion-in-java-base-cases-stack-frames-stack-overflow-prevention', icon:'repeat', title:'Recursion in Java — base cases, stack frames, stack overflow prevention',
  hook:`Recursion = **function khud ko bulata**, jaise **do aaine saamne rakhne par aaine me aaina**. **Base case (ruk jaane ki shart) zaroori; har call ek stack frame leti.** Java me **default stack ~10,000 se kuch zyada gehrai par StackOverflowError** (asli me sumTo(10000) theek, 20000 fail). Hal: **loop, memo, ya bada stack wala Thread (512 MB me sumTo(1e6) chala).**`,
  points:[
    `**Base case + recursive case:** [[long fact(int n){ return n<=1 ? 1 : n * fact(n-1); }]]. **Base case na ho ya kabhi na pahunche to bekaar gehrai tak: StackOverflowError.** **Har recursion me poocho: (1) base kya? (2) chhota problem kaise? (3) kya hamesha base tak pahunchta?**`,
    `**Stack frame:** **har call ke liye (parameters, local variables, return jagah) ek frame stack par.** **Wapas aane par hatta.** **Isiliye gehri recursion me memory = depth x frame size.**`,
    `**Default depth (asli me):** [[static void rec(){ depth++; rec(); }]] ne **~10,729 tak jaakar StackOverflowError** diya (message null). **[[sumTo(5000)]] aur [[sumTo(10000)]] theek; [[sumTo(20000)]], 50000, 100000 SOE.** **Ye gehrai frame ke size aur JVM par nirbhar (JIT se badal sakti): ~10^4 ka andaza, bharosa nahi: verify karo.** **LeetCode/judge par aksar bada stack; apni machine par nahi.**`,
    `**Hal 1: loop me badlo (iterative):** [[for (int i=0;i<100000;i++) sum+=i]] (asli me 704982704 (int overflow, long chahiye)). **Seedhi recursion (tail) ko loop banana aasan.** **DFS ke liye apna [[ArrayDeque]] stack.**`,
    `**Hal 2: bada stack wala Thread (asli me):** [[new Thread(null, () -> { res[0] = sumTo(1000000); }, "big", 512L*1024*1024)]] -> **512 MB stack me sumTo(1e6) = 500000500000 chala.** **Contest me gehre DFS ke liye aam tareeka. Ya JVM flag [[-Xss512m]] (judge par nahi chalega).** **Java me tail-call optimization nahi.**`,
    `**Hal 3: gehrai kam rakho:** **divide and conquer (n/2 par ghatne wali recursion: gehrai log n).** **Merge sort/binary search/quick sort me gehrai chhoti.**`,
    `**Overlapping subproblems: memoization (asli me fib(40)):** **seedhi [[fibSlow]]: ~591 ms (O(2^n) calls)**; **[[fibMemo(n, memo)]]: ~33 microseconds.** **Pehle table check, nahi to nikalo aur table me rakho.** **DP ka mool.**`,
    `**Recursion ke aam pattern:** **factorial/power; fibonacci; subsets/permutations (backtracking); tree traversal (DFS); binary search; merge sort; gcd.** **Backtracking: choose, explore, un-choose (list me add, recurse, remove).**`,
    `**Overflow bhi sochein (asli me):** [[fact(20)]] = 2432902008176640000, [[fact(21)]] = **-4249290049419214848 (long overflow)**. **Recursion ka maan bada ho to BigInteger/mod.**`,
    `**Recursion vs iteration kab:** **tree/graph/divide-conquer/backtracking me recursion saaf.** **Seedhi sankhya (sum, fib) me loop tez aur surakshit.** **Gehrai 10^4 se zyada ho sakti to dhyan.**`,
    `**Debug:** **gehri recursion me print se ghabrao mat; chhote input par haath se traceable (call tree banao).** **StackOverflowError ek [[Error]] hai (Exception nahi); pakadne ki jagah gehrai kam karo.**`,
    `**Galtiyan:** (1) **Base case bhoolna ya galat.** (2) **Parameter chhota hi na karna (infinite).** (3) **Memo ke bina overlapping recursion (exponential).** (4) **Gehri recursion bina stack ka sochke (n=10^5).** (5) **Result int me overflow.** (6) **Backtracking me un-choose bhoolna.** (7) **Static/global state ko recursion me badalna aur reset bhoolna.**`
  ],
  code:{demo:false, src:`static int depth=0;
static void rec(){ depth++; rec(); }
try{ rec(); }catch(StackOverflowError e){ System.out.println(depth); }   // ~10729 (asli me)

static long sumTo(int n){ return n==0 ? 0 : n + sumTo(n-1); }
sumTo(10000);        // theek
sumTo(20000);        // StackOverflowError

long[] res=new long[1];
Thread t=new Thread(null,()->{ res[0]=sumTo(1000000); },"big",512L*1024*1024);
t.start(); t.join();                                   // 500000500000

static int fibSlow(int n){ return n<2 ? n : fibSlow(n-1)+fibSlow(n-2); }        // fib(40) ~591 ms
static int fibMemo(int n,int[] memo){
  if(n<2) return n; if(memo[n]!=0) return memo[n];
  return memo[n]=fibMemo(n-1,memo)+fibMemo(n-2,memo);                              // ~33 microseconds
}
fact(20)=2432902008176640000 ; fact(21) overflow = -4249290049419214848`, note:NOTE},
  mistakes:[
    `**Gehri recursion (n ~10^5) bina stack ka dhyan rakhe chalana.** Default stack ~10^4 gehrai par StackOverflowError deta (asli me sumTo(20000) fail); loop, apna stack ya bada-stack Thread lo.`,
    `**Overlapping subproblems par memo na lagana.** fib(40) asli me ~591 ms (exponential), memo ke saath ~33 microseconds.`],
  quiz:[
    {q:`StackOverflowError kaise roken?`, a:`**Base case sahi**, gehrai kam (divide and conquer), **loop ya apna ArrayDeque stack**, ya **bada stack wala Thread**.`},
    {q:`Memoization kya?`, a:`Pehle nikale **chhote subproblem ke jawab table me rakho** aur dobara na nikalo: fib(40) 591 ms se ~33 microseconds.`}],
  recap:`Base/recursive case, stack frame, default depth, loop hal, bada stack Thread, gehrai kam, memoization, patterns, overflow, recursion vs loop, debug, galtiyan.`,
  can:[`Sahi base case wali recursion likh sakte ho.`, `Stack overflow se bachne ke liye loop, memo ya bada-stack Thread chun sakte ho.`]},

{ i:10, slug:'java-streams-functional-filter-map-reduce-collect-tolist-groupingby', icon:'ffwd', title:'Java streams (functional) — filter, map, reduce, collect, toList, groupingBy',
  hook:`Stream = **data ki pipeline**, jaise **fruit ka belt: dhona (filter), kaatna (map), dabba bharna (collect)**. **Lazy: jab tak aakhri (terminal) kaam na ho, kuch nahi chalta (asli me 0 elements pe se guzre).** **Ek baar use ke baad band.** Asli me **filter/map/reduce, groupingBy, partitioningBy, joining, toMap, aur loop vs stream timing (boxed stream 169 ms vs 56 ms).**`,
  points:[
    `**Pipeline ke teen hisse:** **source ([[list.stream()]], [[Arrays.stream]], [[IntStream.range]]) -> intermediate (filter, map, sorted, distinct, limit: lazy) -> terminal (collect, sum, count, forEach, reduce: yahin chalta).**`,
    `**filter / map / reduce (asli me, 1..10):** [[filter(n -> n%2==0).map(n -> n*n).collect(Collectors.toList())]] -> **[4, 16, 36, 64, 100]**; [[mapToInt(Integer::intValue).sum()]] = **55**; [[reduce(0, Integer::sum)]] = 55; [[max(Integer::compare).get()]] = 10; [[average().getAsDouble()]] = 5.5; [[filter(n -> n>3).count()]] = 7.`,
    `**toList() vs collect(Collectors.toList()) (asli me):** [[stream.toList()]] (Java 16+) **immutable: add par UnsupportedOperationException**; [[collect(Collectors.toList())]] **badli ja sakti (add true).** **Badalna ho to collect ya new ArrayList<>(...).**`,
    `**groupingBy (asli me):** [[groupingBy(n -> n%2==0 ? "even" : "odd")]] -> **{even=[2,4,6,8,10], odd=[1,3,5,7,9]}.** **ginti: [[groupingBy(s -> s, TreeMap::new, Collectors.counting())]] -> {a=3, b=1, c=1}.** [[partitioningBy(n -> n>5)]] -> **{false=[1..5], true=[6..10]}** (do hisse).`,
    `**joining / sorted / limit / distinct / flatMap (asli me):** [[Collectors.joining(",", "[", "]")]] = "[x,y,z]"; [[sorted(Comparator.reverseOrder()).limit(3)]] = [10,9,8]; [[distinct()]] [1,2,3]; [[anyMatch]] true; [[flatMap(List::stream)]] **list-of-lists ko ek list**.`,
    `**toMap:** [[Collectors.toMap(s -> s, String::length)]] -> {aa=2, b=1}. **Duplicate key par IllegalStateException; teesra argument (merge function) do.**`,
    `**primitive streams:** [[IntStream]], [[LongStream]], [[DoubleStream]]: [[sum()]], [[max()]], [[average()]] seedhe; [[boxed()]] se Integer stream. **Array: [[Arrays.stream(a).sorted().toArray()]]** (asli me [3,5,8]). **List<Integer> se int[]: [[mapToInt(Integer::intValue).toArray()]].**`,
    `**Lazy hona (asli me):** [[nums.stream().peek(lz::add).filter(n -> n>100)]] banane par **0 elements guzre**; **[[count()]] par chalke 10 guzre (peeked 10).** **Terminal op ke bina kuch nahi hota.** **Debug ke liye peek.**`,
    `**Ek baar use (asli me):** [[once.count(); once.count();]] -> **IllegalStateException: "stream has already been operated upon or closed".** **Dobara chahiye to naya stream banao.**`,
    `**Tez ya dheema? (asli me, 50 lakh):** **simple for-loop ~56 ms; IntStream.range(...).mapToLong ~59 ms (barabar); [[boxed()]] wali stream ~169 ms (~3 guna).** **Boxed stream me Integer objects ka kharcha.** **Contest me tight loop ke liye plain loop/IntStream; readable code me stream.** **Timing JIT par nirbhar.**`,
    `**Kab stream: kaise padhna asaan (filter/map/group).** **Kab loop: break/continue/index chahiye, side effect (state badalna), ya performance-critical.** **Stream me lambda ke andar bahar ka variable badalna mana (effectively final).**`,
    `**Interview ke aam sawaal:** **sabse bada, doosra sabse bada (sorted + skip), anagram groupingBy, frequency map, flatMap, distinct, sum/average.**`,
    `**Galtiyan:** (1) **Stream ko dobara use.** (2) **Terminal op bhool jaana (kuch nahi chalta).** (3) **toList() ki list badalna.** (4) **toMap me duplicate key.** (5) **boxed stream ko tight loop me.** (6) **Lambda me bahar ka variable badalne ki koshish.** (7) **Chhote kaam ko bhi stream bana ke padhna kathin kar dena.** (8) **parallel() ko bina soche lagana (chhote data par dheema, state par galat).**`
  ],
  code:{demo:false, src:`List<Integer> nums=IntStream.rangeClosed(1,10).boxed().collect(Collectors.toList());
nums.stream().filter(n->n%2==0).map(n->n*n).collect(Collectors.toList());   // [4, 16, 36, 64, 100]
nums.stream().mapToInt(Integer::intValue).sum();                           // 55
nums.stream().reduce(0,Integer::sum);                                       // 55
nums.stream().collect(Collectors.groupingBy(n->n%2==0?"even":"odd"));
Stream.of("a","b","a","c","a").collect(Collectors.groupingBy(s->s,TreeMap::new,Collectors.counting()));   // {a=3,b=1,c=1}
nums.stream().collect(Collectors.partitioningBy(n->n>5));                  // {false=[1..5], true=[6..10]}
Stream.of("x","y","z").collect(Collectors.joining(",","[","]"));           // [x,y,z]
nums.stream().sorted(Comparator.reverseOrder()).limit(3).toList();         // [10, 9, 8]
nums.stream().toList().add(1);                                              // UnsupportedOperationException
Stream<Integer> once=nums.stream(); once.count(); once.count();             // IllegalStateException
// 50 lakh: for-loop ~56 ms | IntStream ~59 ms | boxed stream ~169 ms`, note:NOTE},
  mistakes:[
    `**Ek hi stream ko do baar terminal operation se chalana.** IllegalStateException aata hai (asli me); har baar naya stream banao.`,
    `**Stream.toList() ki list me add karna.** Wo immutable hai (UnsupportedOperationException); badalni ho to Collectors.toList() ya new ArrayList.`],
  quiz:[
    {q:`Stream lazy kyon kehte?`, a:`Intermediate operations (filter, map...) **terminal operation (count, collect) tak chalte hi nahi** (asli me peek se 0 elements guzre, count ke baad 10).`},
    {q:`groupingBy aur partitioningBy me fark?`, a:`**groupingBy: kisi bhi key se kai groups (Map).** **partitioningBy: sirf do groups (true/false).**`}],
  recap:`Pipeline, filter/map/reduce, toList vs collect, groupingBy/partitioningBy, joining/sorted/limit/flatMap, toMap, primitive streams, lazy, ek baar use, loop se timing, kab stream, interview, galtiyan.`,
  can:[`filter, map, reduce aur groupingBy se data pipeline likh sakte ho.`, `Stream ke jaal (lazy, ek baar, immutable toList) aur kharcha pehchaan sakte ho.`]},
];

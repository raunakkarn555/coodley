// Stage 4.1 · Chapter c4-1-2 Java for DSA & Interviews · topics 4-7
const NOTE = 'Sab output asli OpenJDK 21 (2-core sandbox) par chale. Timing JIT warm-up par nirbhar hai aur aapki machine par alag aayegi; Java ke purane versions me kuch API alag ho sakte hain: verify karo.';
module.exports = [
{ i:4, slug:'collections-utility-collections-sort-collections-reverse-collections-frequency-collections-swap-collections-min-max', icon:'wrench', title:'Collections utility — Collections.sort, Collections.reverse, Collections.frequency, Collections.swap, Collections.min/max',
  hook:`[[java.util.Collections]] (ek **s** ke saath) **List aur dusre collections par kaam ke tayyar auzaar** ka dabba hai, jaise **ek aam "toolbox"**. Alag hai [[Collection]] (interface) aur [[Arrays]] (array ke liye). Asli me **sort, reverse, frequency, swap, min/max, binarySearch, rotate, shuffle (seed ke saath), nCopies, unmodifiable** sab chalaye.`,
  points:[
    `**Collections vs Collection vs Arrays:** **[[Collection]] = interface (List/Set ka maa-baap); [[Collections]] = static helper class; [[Arrays]] = array ke helper.** **List ke liye Collections, array ke liye Arrays.**`,
    `**sort (asli me):** [[Collections.sort(l)]] -> **[2, 2, 2, 5, 7, 9]**. **Aaj ka tareeka: [[l.sort(null)]] ya [[l.sort(cmp)]].** **Stable (barabar ka kram nahi badalta: asli me parity-sort me {2,1,3,4} se [2,4,1,3]).** **Sirf List par (Set/Map par nahi).** **Natural ordering wali cheezein (Comparable) chahiye warna compile error; ya Comparator do.**`,
    `**reverse (asli me):** [[Collections.reverse(l)]] -> [9,7,5,2,2,2]. **Descending sort: [[l.sort(Collections.reverseOrder())]] ya [[sort + reverse]].**`,
    `**frequency (asli me):** [[Collections.frequency(l, 2)]] = **3** (kitni baar). **O(n).** **Ek hi value ki ginti ke liye; sab values ki ginti chahiye to HashMap (merge) ka tareeka.**`,
    `**swap (asli me):** [[Collections.swap(l, 0, 5)]] index 0 aur 5 badalta: [9,7,5,2,2,2] se [2,7,5,2,2,9]. **Array par swap ke liye apna temp chahiye (ya [[Collections.swap(Arrays.asList(boxed), i, j)]]).**`,
    `**min / max (asli me):** [[Collections.min(l)]]=2, [[Collections.max(l)]]=9; **comparator ke saath: [[Collections.max(l, Comparator.reverseOrder())]] = 2** (ulta order me "sabse bada" = chhota). **Khaali collection par NoSuchElementException.**`,
    `**binarySearch (asli me):** **sorted list par: [[Collections.binarySearch([1,3,5,7], 5)]] = 2; na mile to [[-(insertion point)-1]]: 4 ke liye -3.** **List sorted na ho to natija kachra.** **LinkedList par O(n) steps (index nahi): ArrayList par hi.**`,
    `**rotate, shuffle, fill (asli me):** [[Collections.rotate(l, 1)]]: [1,3,5,7] se [7,1,3,5] (ek kadam daayen). **[[Collections.shuffle(l, new Random(1))]] tay seed se hamesha wahi kram (asli me [5,7,1,3])**: **test me seed do taaki dobara wahi aaye.** [[Collections.fill(l, 0)]] sab 0.`,
    `**nCopies / emptyList / singletonList:** [[Collections.nCopies(3,"x")]] = [x,x,x] (**immutable**); [[Collections.emptyList()]]; [[Collections.singletonList(5)]]. **List ko ek maan se bharne ka aasan tareeka: [[new ArrayList<>(Collections.nCopies(n, 0))]].**`,
    `**unmodifiableList (asli me):** [[Collections.unmodifiableList(s2).add(1)]] -> **UnsupportedOperationException**. **Jaal: ye original ka "padho-sirf VIEW" hai: original badlo to view me dikhta.** **Surakshit nakal ke liye [[List.copyOf(l)]] (Java 10+).**`,
    `**Aur kaam ke:** [[Collections.addAll(l, a, b, c)]], [[Collections.emptyMap()]], [[Collections.reverseOrder()]] (comparator), [[Collections.disjoint(a,b)]] (koi common nahi?), [[Collections.synchronizedList]] (thread-safe, ab kam).`,
    `**Primitive array par jaal (asli me):** [[Arrays.asList(int[])]] = **List<int[]> size 1, List<Integer> nahi.** **Collections.sort/reverse/max ke liye Integer[] ya List<Integer> chahiye.** **int[] ko ulta karna: khud do pointer swap.**`,
    `**Galtiyan:** (1) **Collections.sort ko Set/Map par chalana.** (2) **Binary search unsorted/LinkedList par.** (3) **unmodifiableList ko poori tarah immutable maan lena.** (4) **Collections.min/max khaali par.** (5) **shuffle bina seed ke test me.** (6) **Arrays.asList(int[]) ko List<Integer> samajhna.** (7) **Collection aur Collections ka bhram.**`
  ],
  code:{demo:false, src:`List<Integer> l=new ArrayList<>(List.of(5,2,9,2,7,2));
Collections.sort(l);                               // [2, 2, 2, 5, 7, 9]
Collections.reverse(l);                            // [9, 7, 5, 2, 2, 2]
Collections.frequency(l,2);                        // 3
Collections.swap(l,0,5);                           // [2, 7, 5, 2, 2, 9]
Collections.min(l); Collections.max(l);            // 2 9
Collections.max(l, Comparator.reverseOrder());     // 2
List<Integer> s=new ArrayList<>(List.of(1,3,5,7));
Collections.binarySearch(s,5);                     // 2
Collections.binarySearch(s,4);                     // -3
Collections.rotate(s,1);                           // [7, 1, 3, 5]
Collections.shuffle(s,new Random(1));              // seed se tay kram
Collections.nCopies(3,"x");                        // [x, x, x]
Collections.unmodifiableList(s).add(1);            // UnsupportedOperationException
int[] prim={3,1,2}; Arrays.asList(prim).size();    // 1 (List<int[]>)`, note:NOTE},
  mistakes:[
    `**Arrays.asList(int[]) se List<Integer> banane ki ummeed.** Asli me size 1 ki List<int[]> mili; Integer[] ya stream se boxed list banao.`,
    `**unmodifiableList ko poori tarah surakshit maan lena.** Wo original ka view hai: original badalne par wahi badlav dikhta; List.copyOf se alag copy lo.`],
  quiz:[
    {q:`Collection aur Collections me fark?`, a:`**Collection interface** (List/Set ka base), **Collections static helper class** (sort, reverse, min, max...).`},
    {q:`Collections.sort kis par chalta?`, a:`Sirf **List** par; stable hai aur elements Comparable hone chahiye ya Comparator do.`}],
  recap:`Collections vs Collection vs Arrays, sort, reverse, frequency, swap, min/max, binarySearch, rotate/shuffle/fill, nCopies, unmodifiable view, aur helpers, primitive array jaal, galtiyan.`,
  can:[`Collections ke helper sahi tarah laga sakte ho.`, `Unmodifiable view aur asList(int[]) ke jaal pehchaan sakte ho.`]},

{ i:5, slug:'comparator-and-comparable-natural-ordering-vs-custom-sort', icon:'sliders', title:'Comparator and Comparable — natural ordering vs custom sort',
  hook:`Sort karne ke liye Java ko batana padta ki **kaun pehle, kaun baad me.** **Comparable = cheez ki apni "pehchaani" kram (natural)**, jaise **school ka roll number order**; **Comparator = bahar se diya alag kram**, jaise **kabhi umar se, kabhi naam se line lagana**. Asli me **chaining, reverse, stable sort, TreeSet me comparator se dedupe, aur (a,b)->a-b ka overflow jaal.**`,
  points:[
    `**Comparable (natural order):** **class khud [[implements Comparable<S>]] aur [[int compareTo(S o)]] likhe.** **Asli me:** [[class S implements Comparable<S>{ public int compareTo(S o){ return Integer.compare(id,o.id); } }]] -> [[Collections.sort(list)]] -> [1a, 2b, 3c]. **String, Integer, Double already Comparable.** **Ek hi natural kram.**`,
    `**Comparator (bahar se):** [[int compare(T a, T b)]]. **Negative = a pehle, 0 = barabar, positive = b pehle.** **Lambda: [[(a,b) -> Integer.compare(a.age, b.age)]].** **Kai tareeke ek hi class ke liye.**`,
    `**compareTo/compare ka contract:** **a<b to b>a (ulta mel)**, **transitive (a<b, b<c to a<c)**, **0 ka matlab barabar (aur lagbhag equals se mel)**. **Tootne par "Comparison method violates its general contract!" ya galat kram.**`,
    `**Subtraction jaal (asli me):** [[Arrays.sort(ob, (a,b) -> a-b)]] **{MAX, -5, 3} par [2147483647, -5, 3] (GALAT, overflow)**; **[[Integer::compare]] se sahi [-5, 3, 2147483647].** **Hamesha [[Integer.compare]]/[[Long.compare]]/[[Double.compare]]**; a-b sirf chhote safe maan par.`,
    `**Comparator.comparing chain (asli me, record P(name, age)):** [[Comparator.comparingInt(P::age)]] -> umar badhte kram. **Ulta + dusra niyam: [[comparingInt(P::age).reversed().thenComparing(P::name)]]** -> age 30 (Meera, Ravi), 25, 22 (**umar ghatte, barabar umar me naam badhte**). **Naam phir umar: [[comparing(P::name).thenComparingInt(P::age)]].** **Yahi kaam ki sabse aasan padhne laayak jhalak.**`,
    `**Ulta / natural / null:** [[Comparator.reverseOrder()]], [[Comparator.naturalOrder()]], [[Collections.reverseOrder()]]; **[[nullsFirst]]/[[nullsLast]] null ke liye.** **Strings: [[String.CASE_INSENSITIVE_ORDER]]; [[Comparator.comparing(String::length).thenComparing(Comparator.naturalOrder())]] (pehle lambai).** **Asli me natural sort ["Apple","apple","banana","cherry"] (bade akshar pehle: ASCII)**.`,
    `**Stable sort (asli me):** **object sort stable: barabar wale ka asal kram bachta.** **{2,1,3,4} ko parity se sort: [2, 4, 1, 3] (2 pehle 4 se, 1 pehle 3 se).** **Isliye multi-key sort me ek ek key se sort kar sakte (aakhri key pehle).** **Primitive int[] stable nahi (zaroorat bhi nahi).**`,
    `**TreeSet/TreeMap me comparator ka jaal (asli me):** [[new TreeSet<>(Comparator.comparingInt(String::length))]] me "aa", "bb", "c" daale: **[c, aa] ("bb" gayab)**: **comparator 0 = "barabar" = duplicate.** **Isliye comparator me sab pehchaan (tie-break: naam/id) jodo, warna data kho jaata.** **Yahi HashMap-equals ke mel ka sawaal: compareTo equals se match rakho.**`,
    `**2D/pairs sort (asli me):** @@int[][]@@ par [[Arrays.sort(iv, (p,q)-> p[0]!=q[0] ? Integer.compare(p[0],q[0]) : Integer.compare(p[1],q[1]))]] -> [[1,2],[1,9],[3,4]]. **Intervals, meeting rooms, k-closest sab me yahi.** **Arrays.sort(int[][], Comparator) chalta kyunki int[] ek object.**`,
    `**PriorityQueue me comparator:** **[[new PriorityQueue<int[]>((a,b)->Integer.compare(a[0],b[0]))]]** (asli me poll [2,9] pehle). **Dijkstra/top-K me aam; agla PQ page.**`,
    `**Comparable vs Comparator kab:** **ek hi swaabhaavik kram (id, ek key) -> Comparable. Kai kram ya class badal nahi sakte (library class) -> Comparator.** **Aadhunik code me aksar Comparator.comparing(...) (kam likhna).**`,
    `**Galtiyan:** (1) **(a,b)->a-b se overflow.** (2) **Comparator me tie-break na dena TreeSet/Map me (data gayab).** (3) **compareTo me galat tulna (contract todna).** (4) **int[] par comparator/reverseOrder.** (5) **Chain me reversed() ka dayra galat samajhna (poori chain ulti hoti jo pehle se juri).** (6) **String ko == ya compare se alag-alag sochna.** (7) **Comparator me null ka dhyan na rakhna.**`
  ],
  code:{demo:false, src:`class S implements Comparable<S>{
  int id; String n; S(int i,String n){ id=i; this.n=n; }
  public int compareTo(S o){ return Integer.compare(id,o.id); }
}
Collections.sort(list);                         // natural: id ke hisaab se

record P(String name,int age){}
ps.sort(Comparator.comparingInt(P::age));                                  // umar badhte
ps.sort(Comparator.comparingInt(P::age).reversed().thenComparing(P::name)); // umar ghatte, phir naam
ps.sort(Comparator.comparing(P::name).thenComparingInt(P::age));

// GALAT: subtraction overflow
Arrays.sort(boxed,(a,b)->a-b);          // {MAX,-5,3} -> [2147483647, -5, 3]
Arrays.sort(boxed,Integer::compare);    // [-5, 3, 2147483647]

TreeSet<String> bad=new TreeSet<>(Comparator.comparingInt(String::length));
bad.add("aa"); bad.add("bb"); bad.add("c");   // [c, aa]   "bb" gayab (0 = barabar)

int[][] iv={{3,4},{1,9},{1,2}};
Arrays.sort(iv,(p,q)->p[0]!=q[0]?Integer.compare(p[0],q[0]):Integer.compare(p[1],q[1]));`, note:NOTE},
  mistakes:[
    `**Comparator me (a, b) -> a - b likhna.** Bade ya negative maan par overflow se galat kram (asli me {MAX,-5,3} galat sort hua); Integer.compare lo.`,
    `**TreeSet ya TreeMap ke comparator me sirf ek key se tulna.** Comparator 0 ka matlab barabar = duplicate, isliye asli me "bb" gayab ho gaya; tie-break jodo.`],
  quiz:[
    {q:`Comparable aur Comparator me fark?`, a:`**Comparable: class ka apna natural kram (compareTo, ek hi).** **Comparator: bahar se diya alag kram (compare, kai).**`},
    {q:`(a,b)->a-b kyon khatarnak?`, a:`**Integer overflow** se kram galat ho sakta (asli me {MAX,-5,3} galat). Integer.compare use karo.`}],
  recap:`Comparable, Comparator, contract, subtraction jaal, comparing chain, reverse/natural/null, stable sort, TreeSet ka dedupe jaal, 2D sort, PQ comparator, kab kaunsa, galtiyan.`,
  can:[`Comparable aur Comparator likh kar kisi bhi kram me sort kar sakte ho.`, `Subtraction overflow aur TreeSet dedupe jaal pehchaan sakte ho.`]},

{ i:6, slug:'hashmap-operations-put-get-getordefault-containskey-remove-entryset-keyset-computeifabsent-merge-putifabsent', icon:'table', title:'HashMap operations — put, get, getOrDefault, containsKey, remove, entrySet, keySet, computeIfAbsent, merge, putIfAbsent',
  hook:`HashMap = **key se seedha maan (jaise phone book: naam se number)**. Operations ke **chhote-chhote jaal** hain: **put purana maan lautata, putIfAbsent purana rakhta, int[] key kaam nahi karta, bina equals/hashCode ke class key bekaar.** Asli me **getOrDefault vs merge vs computeIfAbsent**, **iterate karte samay remove = CME**, aur **1e6 counting: merge 97 ms vs get+put 201 ms**.`,
  points:[
    `**put / get / remove (asli me):** [[put(k,v)]] **purana maan lautata (naya key to null)**: [[m.put("a",7)]] ne **3** lauta diya. [[get(k)]] maan ya **null**. [[remove(k)]] **hataya hua maan** (asli me 5), na ho to null. **Ausat O(1).**`,
    `**containsKey vs get null:** **get(missing) = null; par maan null ho tab bhi null** (asli me [[get(1)]] null par [[containsKey(1)]] true). **Isliye "hai ki nahi" ke liye containsKey.** [[containsValue]] O(n).`,
    `**getOrDefault (ginti ka aam pattern, asli me):** [[m.put(t, m.getOrDefault(t, 0) + 1)]] -> "a b a c b a" se **{a=3, b=2, c=1}.**`,
    `**merge (sabse chhota):** [[m.merge(t, 1, Integer::sum)]] -> wahi {a=3,b=2,c=1}. **Key na ho to 1 rakhta; ho to function se milata.** **Function null lautaye to key hat jaati.** **Asli me 10 lakh baar ginti: merge ~97 ms, get+put ~201 ms (~2 guna; JIT par nirbhar).**`,
    `**computeIfAbsent (grouping, asli me):** [[g.computeIfAbsent(t.charAt(0), k -> new ArrayList<>()).add(t)]] -> apple, avocado, banana se **{a=[apple, avocado], b=[banana]}.** **Key na ho to value banata (ek baar) aur lautata; graph adjacency list ka pakka pattern.** [[computeIfPresent]], [[compute]] (naya maan = function(k, purana)): asli me [[compute("b", (k,v) -> v==null ? 1 : v*10)]].`,
    `**putIfAbsent (asli me):** [[putIfAbsent("a", 100)]] **purana 3 lauta, badla nahi**; nayi key ("z") par **null** lautaya aur daal diya. **Jaal: value ke roop me ghatiya object bar-bar banta (computeIfAbsent lazy hai, ye nahi).**`,
    `**Iteration (asli me):** [[for (Map.Entry<String,Integer> e : m.entrySet()) e.getKey(), e.getValue()]] **sabse tez (ek hi pass)**; [[keySet()]] sirf keys; [[values()]] sirf maan (jod: [[m.values().stream().mapToInt(i->i).sum()]] = 10). **entry.setValue seedha badal deta.** **HashMap ka kram tay nahi; kram chahiye to TreeMap/LinkedHashMap.**`,
    `**Iterate karte samay badalna (asli me):** [[for (String k : m.keySet()) if (k.equals("a")) m.remove(k)]] -> **ConcurrentModificationException.** **Hal: [[m.entrySet().removeIf(e -> e.getValue() > 5)]]** (asli me chala), ya iterator.remove(), ya [[m.replaceAll((k,v) -> v+1)]].`,
    `**Key kaisi ho (bada jaal, asli me):** **@@int[]@@ key se get(naya int[]{1,2}) = null** (array ka equals/hashCode identity par). **[[List<Integer>]] key theek: get(Arrays.asList(1,2)) = 1** (List ka equals/hashCode maan par). **[[record]] key theek: 1.** **Apni class ko key banana ho to equals aur hashCode dono likho: bina likhe asli me [[get(new K(1))]] null.** **Aur key ko badalna mana (hash badal jaati, kho jaata).**`,
    `**Key = String/Integer/record/List (immutable) sabse surakshit.** **Pair/coordinate: [[record Pt(int x,int y)]] ya string "x,y" ya (x*N + y) long.** **Mutable object key na banao.**`,
    `**Null aur capacity:** **HashMap ek null key aur null value le leta (Hashtable/ConcurrentHashMap nahi).** **Default capacity 16, load factor 0.75: badhne par dugna aur rehash.** **Pehle se pata ho to [[new HashMap<>(n * 2)]].** **Java 8+ me ek bucket me bahut takraav par tree bana leta (worst case O(log n)): C++ ke 17-second wale anti-hash jaal se zyada surakshit.**`,
    `**Galtiyan:** (1) **get null ko "key nahi" maan lena.** (2) **int[] ya mutable/bina-equals class ko key banana.** (3) **iterate karte samay m.remove/put.** (4) **put ka purana-maan lautana na jaanna.** (5) **putIfAbsent se lazy bananay ki ummeed (computeIfAbsent lo).** (6) **ginti me get+put (merge behtar).** (7) **HashMap ke order par bharosa.** (8) **keySet se get har key par (entrySet behtar).**`
  ],
  code:{demo:false, src:`Map<String,Integer> m=new HashMap<>();
for(String t: "a b a c b a".split(" ")) m.merge(t,1,Integer::sum);   // {a=3, b=2, c=1}
m.put("a",7);                    // purana 3 lautata
m.putIfAbsent("a",100);          // purana rakha
m.getOrDefault("zz",0);          // 0
m.containsKey("a");

Map<Character,List<String>> g=new TreeMap<>();
for(String t: List.of("apple","avocado","banana")) g.computeIfAbsent(t.charAt(0),k->new ArrayList<>()).add(t);

for(Map.Entry<String,Integer> e: m.entrySet()) System.out.println(e.getKey()+"="+e.getValue());
m.entrySet().removeIf(e->e.getValue()>5);          // safe
// for(String k: m.keySet()) m.remove(k);          // ConcurrentModificationException

Map<int[],Integer> bm=new HashMap<>(); bm.put(new int[]{1,2},1);
bm.get(new int[]{1,2});          // null  (array equals identity)
// 10 lakh counting: merge ~97 ms ; get+put ~201 ms`, note:NOTE},
  mistakes:[
    `**int[] ya bina equals/hashCode ki apni class ko HashMap key banana.** Asli me get(naya) null aaya; List, String, record jaisi value-equality wali key lo.`,
    `**Map ko iterate karte samay uska remove/put karna.** ConcurrentModificationException aata hai; entrySet().removeIf ya iterator.remove().`],
  quiz:[
    {q:`ginti ke liye sabse chhota tareeka?`, a:`**map.merge(key, 1, Integer::sum)** (ya getOrDefault + put). Asli me 10 lakh par merge ~97 ms vs get+put ~201 ms.`},
    {q:`computeIfAbsent kab?`, a:`Jab **key na ho to value (jaise list) banani ho** aur phir usme jodna ho: grouping/adjacency list.`}],
  recap:`put/get/remove, containsKey vs null, getOrDefault, merge, computeIfAbsent/compute, putIfAbsent, iteration, remove-in-loop, key ke niyam, immutable key, null/capacity, galtiyan.`,
  can:[`HashMap ke operations (merge, computeIfAbsent, getOrDefault) sahi laga sakte ho.`, `Key (int[], equals/hashCode) aur iterate-remove ke jaal pehchaan sakte ho.`]},

{ i:7, slug:'priorityqueue-min-heap-by-default-custom-comparator-for-max-heap', icon:'trend', title:'PriorityQueue — min-heap by default, custom comparator for max-heap',
  hook:`PriorityQueue = **hospital ki emergency line**: **jo sabse zaroori (default: sabse chhota) woh pehle nikle**, line me aane ka kram nahi. Andar **heap (array me tree)**. Asli me **default min-heap, max-heap kaise, toString kyon sorted nahi dikhta, int[] pairs ke saath, aur remove(Object) O(n).**`,
  points:[
    `**Kya deta:** [[add/offer]] **O(log n)**, [[peek]] **sabse chhota O(1)**, [[poll]] **sabse chhota nikalo O(log n)**, [[size]], [[isEmpty]]. **Dijkstra, top-K, merge K lists, scheduling.**`,
    `**Default min-heap (asli me):** [[new PriorityQueue<>(List.of(5,1,4,2))]] -> **poll kram 1 2 4 5.** **Chhota pehle.**`,
    `**Max-heap (asli me):** [[new PriorityQueue<>(Collections.reverseOrder())]] ya [[(a,b) -> b-a]] (**overflow jaal: Integer.compare(b,a) behtar**). **{5,1,4,2} par peek = 5, lambda se poll 9 ({3,9,1}).**`,
    `**toString/iteration sorted nahi (asli me):** max-heap [[5,1,4,2]] chhapa @@[5, 2, 4, 1]@@. **Sirf poll karne par kram sahi; print/for-each par heap ka andar ka kram.** **Sorted list chahiye to bar-bar poll ya TreeSet/sort.**`,
    `**Apni cheez / pairs (asli me):** [[PriorityQueue<int[]> pq = new PriorityQueue<>((a,b) -> Integer.compare(a[0], b[0]))]]; [[{5,1},{2,9},{7,3}]] me **poll = [2, 9].** **Ya [[Comparator.comparingInt(a -> a[1])]] (type batana: @@(int[] a) -> a[1]@@).** **Objects: Comparable/Comparator (Comparator page).**`,
    `**Dijkstra ka pattern (docs jaisa):** [[pq.offer(new int[]{node, dist})]], [[poll]], purani dist ho to skip. **Java PQ me "decrease-key" nahi: nayi entry daalo, purani skip.**`,
    `**top-K ka pattern:** **K bade chahiye to size K ka MIN-heap rakho (K se zyada ho to poll)**: aakhir me heap me top-K. **O(n log K), poore sort se behtar.** **K chhote chahiye to max-heap.**`,
    `**Heapify banaana:** [[new PriorityQueue<>(collection)]] **O(n)** (ek ek add karne ke O(n log n) se tez). [[addAll]] ek-ek jodta.`,
    `**remove(Object) O(n) (asli me):** 1 lakh me se 2000 elements [[q.remove(x)]] se hataye ~167 ms. **Lazy deletion: hata hua note karo (set) aur poll par skip.**`,
    `**Null nahi, thread-safe nahi:** **null add NPE.** **Barabar priority ka kram tay nahi (stable nahi): tie-break comparator me do (jaise id).** **Capacity apne aap badhti.**`,
    `**Java vs C++ (yaad):** **Java PQ default MIN; C++ priority_queue default MAX.** **Java me sorted-nikalna aur top-K; C++ me same par ulta.**`,
    `**Galtiyan:** (1) **Max-heap sochkar default min-heap use.** (2) **PQ ko print kar sorted samajhna.** (3) **(a,b)->b-a overflow.** (4) **remove(Object) bar-bar.** (5) **Barabar priority me kram ki ummeed.** (6) **Dijkstra me purani entry skip na karna.** (7) **top-K me galat heap (min vs max).** (8) **null daalna.**`
  ],
  code:{demo:false, src:`PriorityQueue<Integer> pq=new PriorityQueue<>(List.of(5,1,4,2));
while(!pq.isEmpty()) System.out.print(pq.poll()+" ");          // 1 2 4 5

PriorityQueue<Integer> mx=new PriorityQueue<>(Collections.reverseOrder());
mx.addAll(List.of(5,1,4,2));
mx.peek();                                                      // 5
System.out.println(mx);                                         // [5, 2, 4, 1]  (sorted nahi)

PriorityQueue<int[]> p2=new PriorityQueue<>((a,b)->Integer.compare(a[0],b[0]));
p2.add(new int[]{5,1}); p2.add(new int[]{2,9}); p2.add(new int[]{7,3});
p2.poll();                                                      // [2, 9]

// top-K bade: size K ka MIN-heap
PriorityQueue<Integer> topK=new PriorityQueue<>();
for(int v: data){ topK.offer(v); if(topK.size()>K) topK.poll(); }
// remove(Object) O(n): 1 lakh me 2000 hataye ~167 ms`, note:NOTE},
  mistakes:[
    `**PriorityQueue ko print ya for-each se sorted samajhna.** Andar heap ka kram hota hai (asli me [5, 2, 4, 1]); sirf poll sahi kram deta hai.`,
    `**Max-heap chahiye par default PriorityQueue use karna.** Java me default MIN-heap hai (C++ ke ulta); Collections.reverseOrder() ya Integer.compare(b, a) lo.`],
  quiz:[
    {q:`Top-K bade elements kaise?`, a:`**Size K ka MIN-heap**: add karo, size K se bada ho to poll (sabse chhota nikalo). O(n log K).`},
    {q:`PriorityQueue ki complexity?`, a:`**add/poll O(log n), peek O(1), remove(Object) O(n)**, heapify constructor O(n).`}],
  recap:`Operations, default min-heap, max-heap, toString jaal, int[]/object ke saath, Dijkstra pattern, top-K, heapify, remove O(n), null/tie-break, Java vs C++, galtiyan.`,
  can:[`Min/max heap bana kar top-K aur Dijkstra jaise pattern laga sakte ho.`, `PQ ke jaal (print kram, remove O(n)) pehchaan sakte ho.`]},
];

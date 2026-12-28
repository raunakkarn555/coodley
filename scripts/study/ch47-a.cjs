// Stage 4.1 · Chapter c4-1-2 Java for DSA & Interviews · topics 0-3
const NOTE = 'Sab output asli OpenJDK 21 (2-core sandbox) par chale. Timing JIT warm-up par nirbhar hai aur aapki machine par alag aayegi; Java ke purane versions (8/11/17) me kuch API alag ho sakte hain: verify karo.';
module.exports = [
{ i:0, slug:'java-basics-primitive-types-int-long-double-char-boolean-wrapper-classes-integer-long-autoboxing', icon:'code', title:'Java basics — primitive types (int, long, double, char, boolean), wrapper classes (Integer, Long), autoboxing',
  hook:`Java me **8 primitive types** hain (seedhe maan: int, long, double, char, boolean...) aur har ek ka **wrapper object** (Integer, Long...), jaise **paisa (primitive) aur paise ka lifafa (wrapper)**. Lifafa collections me chahiye, par **lifafe ko == se milaya to galat jawab: 127 barabar, 128 nahi!** Asli me sab chalakar dekha: **overflow wrap, Integer cache, null unboxing, remove(int) vs remove(Object)**.`,
  points:[
    `**Primitive types aur size (asli me):** [[int]] **4 byte**, [[long]] **8**, [[double]] **8**, [[char]] **2 (UTF-16; C++ me 1)**, [[short]] 2, [[byte]] 1, [[boolean]] true/false. **Size har machine par tay (C++ jaisa alag nahi).** [[float]] bhi hai (4 byte; kam use).`,
    `**Seema:** [[Integer.MAX_VALUE]] = **2147483647**, [[Integer.MIN_VALUE]] = **-2147483648**, [[Long.MAX_VALUE]] = **9223372036854775807**. **Contest/interview me 2 x 10^9 se bada ho sakta to [[long]].**`,
    `**Overflow (asli me): Java me chupchaap wrap, par kam se kam tay (C++ ke signed UB jaisa nahi):** [[Integer.MAX_VALUE + 1]] = **-2147483648**; [[100000 * 100000]] int me = **1410065408**, par [[1L * p * p]] = **10000000000**. **[[Math.addExact(MAX, 1)]] ne asli me "ArithmeticException: integer overflow" diya: jahan galat jawab se zyada achha crash ho wahan addExact/multiplyExact.** **Shift: [[1 << 40]] int me 256 (shift 32 se mod); [[1L << 40]] = 1099511627776.**`,
    `**Division/modulo (asli me):** [[-7/2]] = **-3**, [[-7%3]] = **-1** (chinh pehle number ka); [[Math.floorMod(-7, 3)]] = **2** (hamesha 0..m-1: circular index/mod me). [[7/2.0]] = 3.5. **int/0 = ArithmeticException ("/ by zero"); double 1/0.0 = Infinity, 0.0/0 = NaN (exception nahi).**`,
    `**double ki galti (asli me):** [[0.1+0.2]] = **0.30000000000000004**, [[== 0.3]] false. **Barabari: [[Math.abs(a-b) < 1e-9]]; paise ke liye int/long paisa-wise ya BigDecimal.** **Casting: [[(int)3.99]] = 3, [[(int)-3.99]] = -3 (katta); [[Math.round(3.5)]] = 4, [[Math.round(-3.5)]] = -3 (C++ se alag!).** **Narrowing cast chupchaap kaat deta: [[(int)3000000000L]] = -1294967296, [[(byte)200]] = -56.**`,
    `**char (asli me):** [[char c='a']]; [[c+1]] = **98 (int)**, [[(char)(c+1)]] = **b**, [[c-'a']] = **0**. [['a'+'b']] = **195 (jod!)**, par [[""+'a'+'b']] = **"ab"** (string se shuru). **Digit: [[ch-'0']]; [[Character.isDigit]], [[isLetter]], [[toUpperCase]].**`,
    `**Wrapper classes aur autoboxing:** [[Integer]], [[Long]], [[Double]], [[Character]], [[Boolean]]. **Collections me primitive nahi, wrapper chalta: [[List<Integer>]], [[Map<Integer,Integer>]].** **Autoboxing: int se Integer apne aap; unboxing: Integer se int apne aap.** **Kharcha: object (~16 byte) + heap, isliye int[] se kaafi dheema/bhaari (neeche timing).**`,
    `**Bada jaal 1: Integer == (asli me):** [[Integer a=127, b=127]] -> **a==b true**, par [[Integer c=128, d=128]] -> **c==d false**, [[c.equals(d)]] true. **Kaaran: -128..127 ke Integer cache me, baaki naye object.** **Wrappers ko hamesha .equals() ya int me badal kar compare karo.** **Ye interview ka pasandida sawaal.**`,
    `**Jaal 2: equals ka type (asli me):** [[Long L=5L; L.equals(Integer 5)]] = **false** (alag class), [[L.equals(5L)]] = true. **Jaal 3: null unboxing:** [[Integer n=null; int z=n;]] -> **NullPointerException**; [[Map.get(missing)]] null deta, int me daalte hi NPE.`,
    `**Jaal 4: List.remove ka overload (asli me):** [[list.remove(1)]] **index 1 hata deta** ([10,20,30] se [10,30]); [[list.remove(Integer.valueOf(10))]] **value 10 hata deta.** **List<Integer> par ye sabse aam galti.**`,
    `**Parse aur convert (asli me):** [[Integer.parseInt("123")]]=123, [[Integer.valueOf("45")]], [[Integer.toString(255,16)]]="ff", [[Integer.toBinaryString(10)]]="1010", [[Integer.bitCount(255)]]=8. **Galat: [[parseInt("abc")]] aur [[parseInt("3000000000")]] dono NumberFormatException ("For input string: ...")** (C++ stoi ki tarah 2 alag nahi). **[[Integer.compare(a,b)]], [[Long.parseLong]], [[Math.max(3L,5)]]=5 (long).**`,
    `**Math ke jaal:** [[Math.abs(Integer.MIN_VALUE)]] = **-2147483648 (positive nahi bana: overflow)**. **[[Math.floorDiv]], [[Math.pow]] double deta (long ke liye khud loop), [[Math.sqrt]], [[Math.max/min]].**`,
    `**Input/Output speed (asli me, 10 lakh numbers, JVM shuru ka samay ~40 ms shamil):** **Scanner ~744 ms**; **BufferedReader + StringTokenizer ~270 ms**. **Output: har baar [[System.out.println]] ~1013 ms (10 lakh lines)**; **PrintWriter(BufferedWriter) ~229 ms**; **StringBuilder me jod kar ek baar print ~147 ms.** **Contest me BufferedReader + PrintWriter/StringBuilder.**`,
    `**Galtiyan:** (1) **Integer ko == se milana.** (2) **int me overflow (10^9 x 10^9) bina long ke.** (3) **list.remove(int) vs remove(Object) ka bhram.** (4) **null Integer ko int me unbox.** (5) **double ko == se.** (6) **'a'+'b' ko string joda samajhna.** (7) **Scanner/println se bade input-output me TLE.** (8) **Long aur Integer ka equals.**`
  ],
  code:{demo:false, src:`int x=Integer.MAX_VALUE;
System.out.println(x+1);                       // -2147483648 (wrap)
int p=100000; System.out.println(p*p+" "+(1L*p*p));   // 1410065408 10000000000
Math.addExact(Integer.MAX_VALUE,1);            // ArithmeticException: integer overflow
System.out.println(-7/2+" "+-7%3+" "+Math.floorMod(-7,3));   // -3 -1 2
System.out.println(0.1+0.2);                   // 0.30000000000000004
System.out.println(Math.round(-3.5)+" "+Math.round(3.5));    // -3 4
System.out.println('a'+'b'+" "+(""+'a'+'b'));  // 195 ab

Integer a=127,b=127,c=128,d=128;
System.out.println((a==b)+" "+(c==d)+" "+c.equals(d));        // true false true
List<Integer> list=new ArrayList<>(List.of(10,20,30));
list.remove(1);                       // index 1 hata: [10, 30]
list.remove(Integer.valueOf(10));     // value 10 hata: [30]
Integer n=null; int z=n;              // NullPointerException
Integer.parseInt("3000000000");       // NumberFormatException: For input string`, note:NOTE},
  mistakes:[
    `**Integer ya Long objects ko == se milana.** -128..127 ke bahar naye object bante hain (asli me 128==128 false); .equals() ya primitive me badlo.`,
    `**List<Integer> par remove(1) se value 1 hatane ki ummeed.** Ye index 1 hata deta hai; value ke liye remove(Integer.valueOf(1)).`],
  quiz:[
    {q:`Integer 127 aur 128 me == ka fark kyon?`, a:`Integer **-128..127 cache** hote (wahi object), uske bahar naya object. Isliye 127==127 true, 128==128 false; equals() lo.`},
    {q:`Java me int overflow kaisa?`, a:`**Chupchaap wrap (tay)**, jaise MAX+1 = MIN. Error chahiye to Math.addExact; bade maan ke liye long.`}],
  recap:`Primitive size, seema, overflow/addExact, division/floorMod, double, round, char, wrapper/autoboxing, Integer cache, equals type, null unbox, remove overload, parse, Math jaal, fast I/O, galtiyan.`,
  can:[`Primitive aur wrapper ke jaal (cache, null, remove) pehchaan sakte ho.`, `Overflow se bachne ke liye long/addExact aur tez I/O chun sakte ho.`]},

{ i:1, slug:'strings-string-immutable-stringbuilder-mutable-string-format-split-trim-charat-substring', icon:'quote', title:'Strings — String (immutable), StringBuilder (mutable), String.format, split, trim, charAt, substring',
  hook:`Java ka [[String]] **badla nahi jaa sakta (immutable)**: "badlav" asal me **nayi string** banata. Isliye **loop me s += "a" 1 lakh baar ~1059 ms, StringBuilder ~1 ms** (asli me). **== se string milana galat, equals chahiye.** Asli me **split ke jaal ("a.b".split(".") khaali!), format, StringBuilder ke tareeke** sab chalaye.`,
  points:[
    `**Immutable (asli me):** [[String t=s; t.toUpperCase();]] ke baad **s waisi hi** ("Hello, World"). **Har method nayi string lautata; lautaya hua rakhna padta:** [[s = s.toUpperCase()]]. **Faayda: surakshit, hash/key ke liye bharosemand.**`,
    `**== vs equals (asli me):** [[String a="hello", b="hel"+"lo"]]: **a==b true** (literals ek hi "string pool" me); [[new String("hello")]] aur StringBuilder se bani: **== false**, [[equals]] **true**; [[.intern()]] pool wali de deta. **Hamesha [[equals]] (aur [[equalsIgnoreCase]]); == sirf galti se kabhi chal jaata.**`,
    `**Basic methods (asli me, "Hello, World"):** [[length()]]=12, [[charAt(4)]]='o', [[substring(7)]]="World", [[substring(0,5)]]="Hello" (**shuru shamil, ant nahi**), [[indexOf("o")]]=4, [[lastIndexOf('o')]]=8, **[[indexOf("zz")]] = -1**, [[contains]], [[toUpperCase]], [[replace('l','L')]], [[isEmpty()]], [[isBlank()]], [[repeat(3)]].`,
    `**Index galat (asli me):** [[charAt(50)]] -> **StringIndexOutOfBoundsException: "Index 50 out of bounds for length 12"**; [[substring(5,2)]] -> **"Range [5, 2) out of bounds for length 12".** **C++ ke ulta Java hamesha exception deta (kachra nahi).**`,
    `**trim aur strip:** [["  pad ".trim()]] = "pad". **[[strip()]] Unicode space bhi hatata (Java 11+).** **[[isBlank()]] sirf space wali string par true.**`,
    `**split (asli me, bada jaal-jhunda):** [["a,b,,c,,".split(",")]] = **[a, b, , c] (peeche ke khaali hat gaye, len 4)**; [[split(",", -1)]] se **len 6 (sab rakhe)**. [[" a  b ".split(" ")]] = **[, a, , b]** (shuru me khaali). **Behtar: [[trim().split("\\\\s+")]] = [a, b].** **Regex hai: [["a.b".split(".")]] ne asli me length 0 di** (. = koi bhi akshar!); [[split("\\\\.")]] se 2. **[["a|b".split("|")]] = [a, |, b]** (| regex ka OR); [[split("\\\\|")]] likho.`,
    `**String.format / printf (asli me):** [[String.format("%d|%5d|%-5d|%05d|%.2f|%8.3f|%s|%c|%x|%,d|%b|%%", 42,42,42,42,3.14159,3.14159,"hi",'z',255,1234567,true)]] -> [[42|   42|42   |00042|3.14|   3.142|hi|z|ff|1,234,567|true|%]]. **Yaad: %d int, %f double, %s string, %c char, %x hex, %,d hazaar-vibhajan.** **Bade output me format dheema; sirf zaroorat par.**`,
    `**Join, valueOf, compare (asli me):** [[String.join("-","a","b","c")]]="a-b-c"; [[String.valueOf(12)]]; [["abc".compareTo("abd")]] = **-1**, [["b".compareTo("a")]]=1, [["apple".compareTo("apple pie")]] = **-4 (lambai ka fark)**; [[compareToIgnoreCase]]. **Shabdkosh kram ke liye compareTo.**`,
    `**char array se kaam (asli me):** [["hey".toCharArray()]] ek array; badlo, phir [[new String(chars)]]. **Akshar sort: toCharArray + Arrays.sort + new String ("banana" se "aaabnn").** **Ginti: [[int[] f=new int[26]; f[ch-'a']++]] ("mississippi" se i4 m1 p2 s4).**`,
    `**Loop me jodna (asli me, 1 lakh baar):** [[x += "a"]] **~1059 ms** (har baar nayi string, O(n^2)); [[StringBuilder.append]] **~1 ms.** **Hamesha loop me StringBuilder.**`,
    `**StringBuilder ke tareeke (asli me):** [[append]] (kuch bhi: int, char, double), [[insert(0,"<<")]], [[reverse()]], [[length()]], [[charAt]], [[setCharAt]], [[deleteCharAt]], [[setLength(3)]]. **Chain: [[new StringBuilder("abcdef").append(1).append('x').append(2.5).insert(0,"<<").reverse()]] -> "5.2x1fedcba<<".** **Jaal: [[sb1.equals(sb2)]] = false (identity); text milane ke liye [[toString().equals]] ya [[contentEquals]] (true).** **Palindrome: [[new StringBuilder(s).reverse().toString().equals(s)]].** [[StringBuffer]] purana thread-safe, dheema; zaroorat nahi.`,
    `**null aur concatenation (asli me):** [[null.length()]] -> NullPointerException; [["x" + null]] = **"xnull"**; [[Objects.equals(a,b)]] null-surakshit. **Text block (Java 15+): [["""..."""]] kai lines ki string.**`,
    `**Galtiyan:** (1) **String ko == se milana.** (2) **s.toUpperCase() ka natija na rakhna.** (3) **split ko plain text maan lena (. aur | regex).** (4) **Loop me += se jodna.** (5) **split ke peeche ke khaali hat jaane ko na jaanna.** (6) **substring(end) ka ant shamil samajhna.** (7) **StringBuilder ko equals se milana.** (8) **null string par method.**`
  ],
  code:{demo:false, src:`String s="Hello, World";
s.toUpperCase();  System.out.println(s);          // Hello, World  (badla nahi)
String a="hello", c=new String("hello");
System.out.println((a==c)+" "+a.equals(c));        // false true
System.out.println(s.substring(7)+" "+s.indexOf("zz"));   // World -1
s.charAt(50);        // StringIndexOutOfBoundsException: Index 50 out of bounds for length 12

"a,b,,c,,".split(",");          // [a, b, , c]   (peeche ke khaali gaye)
"a,b,,c,,".split(",",-1);       // 6 tukde
"a.b".split(".");               // length 0  (. = regex koi bhi akshar)
"a.b".split("\\\\.");             // [a, b]
" a  b ".trim().split("\\\\s+");  // [a, b]

String.format("%5d|%-5d|%05d|%.2f|%,d", 42,42,42,3.14159,1234567);

String x=""; for(int i=0;i<100000;i++) x+="a";                       // ~1059 ms
StringBuilder sb=new StringBuilder(); for(int i=0;i<100000;i++) sb.append("a");   // ~1 ms
sb.reverse().toString();`, note:NOTE},
  mistakes:[
    `**Strings ko == se milana.** Literal pool ki wajah se kabhi true, new String ya StringBuilder se bani par false (asli me); hamesha equals.`,
    `**split ke argument ko aam text samajhna.** Wo regex hai: "a.b".split(".") ne asli me khaali array diya aur "|" bhi ulta chala; special akshar ko \\\\ se bachao.`],
  quiz:[
    {q:`Loop me string jodne ka sahi tareeka?`, a:`**StringBuilder.append** (asli me 1 lakh baar ~1 ms), s += ... nayi string banata (~1059 ms).`},
    {q:`split ke do jaal?`, a:`**Regex hai** ("." aur "|" sambhalke) aur **peeche ke khaali tukde hat jaate** (limit -1 se rakho).`}],
  recap:`Immutable, ==/equals, basic methods, index exceptions, trim/strip, split jaal, format, join/compare, char array, += vs StringBuilder, StringBuilder methods, null/concat, galtiyan.`,
  can:[`String ke jaal (==, split, +=) pehchaan kar bach sakte ho.`, `StringBuilder aur format ko sahi tareeke se laga sakte ho.`]},

{ i:2, slug:'arrays-declaration-initialization-arrays-sort-arrays-fill-arrays-copyof-system-arraycopy-2d-arrays', icon:'grid', title:'Arrays — declaration, initialization, Arrays.sort, Arrays.fill, Arrays.copyOf, System.arraycopy, 2D arrays',
  hook:`Java array **fixed lambai ka, heap me bana object** hai, jaise **gine-chune dabbon wali tray**. **Size baad me badalta nahi**; badhana ho to nayi tray. Asli me **default values, Arrays ke sab helper, 2D (jagged), shallow clone ka jaal, aur sort 10 lakh: int[] 320 ms vs Integer[] 644 ms**.`,
    points:[
    `**Declaration/initialization:** @@int[] a=new int[5]@@; [[int[] b={5,2,9}]]; [[new int[]{1,2,3}]]. **Size [[a.length]] (field, bracket nahi).** **Array ek object: heap me, variable sirf reference.** **C++ jaisa stack ka bada-array-segfault nahi; bade array ka khatra OutOfMemoryError (neeche).**`,
    `**Default values (asli me):** @@new int[5]@@ -> **[0, 0, 0, 0, 0]**; @@boolean[]@@ -> false; @@String[]@@ -> **null**; @@double[]@@ -> 0.0. **Hamesha shuru hote (C++ ke local jaisa kachra nahi).**`,
    `**Print:** [[System.out.println(arr)]] **"[I@..." jaisa pata chhapta (asli me)**; **[[Arrays.toString(arr)]] -> [5, 2, 9]**; 2D ke liye [[Arrays.deepToString]].`,
    `**Bound (asli me):** @@b[6]@@ (length 6) -> **ArrayIndexOutOfBoundsException: "Index 6 out of bounds for length 6"**; @@new int[-1]@@ -> **NegativeArraySizeException: -1**; @@new int[Integer.MAX_VALUE]@@ -> **OutOfMemoryError: "Requested array size exceeds VM limit"**.`,
    `**Arrays.sort (asli me):** [[Arrays.sort(s)]] se sorted (**original badalta: pehle clone lo**: [[b.clone()]]); **range: [[Arrays.sort(b,1,4)]] -> sirf index 1..3** ([5,1,2,9,5,6]). **int[] par dual-pivot quicksort, O(n log n); object array par stable merge-sort (TimSort).** **Asli me 10 lakh: int[] ~320 ms, Integer[] ~644 ms (~2 guna, JIT par nirbhar).**`,
    `**Ulta/custom sort:** **primitive @@int[]@@ par comparator nahi chalta**; @@Integer[]@@ par: [[Arrays.sort(boxed, Collections.reverseOrder())]] -> [3,2,1]. **2D/pairs: [[Arrays.sort(iv, (p,q) -> Integer.compare(p[0],q[0]))]]** (asli me @@[[1,2],[1,9],[3,4]]@@). **Comparator me @@p[0]-q[0]@@ mat likho (overflow: Comparator page).**`,
    `**Arrays.fill (asli me):** [[Arrays.fill(a,-1)]] -> sab -1; **range: [[Arrays.fill(f,1,3,7)]] -> [0,7,7,0,0]** (index 1..2). **2D me har row alag fill karni padti** ([[for(int[] r : g) Arrays.fill(r,-1)]]).`,
    `**copyOf / copyOfRange / arraycopy (asli me):** [[Arrays.copyOf(s,3)]] = pehle 3; **[[copyOf(s,8)]] = badi lambai (peeche 0)**; [[copyOfRange(s,2,5)]] = index 2..4. **[[System.arraycopy(src,sPos,dst,dPos,len)]]**: [[arraycopy(s,1,d,2,3)]] -> [0,0,2,5,5,0]. **Overlap theek (asli me [1,2,3,4,5] ko ek kadam daayen khiskaya: [1,1,2,3,4]).** **arraycopy sabse tez (native).**`,
    `**Barabari aur reference (asli me):** [[e1==e2]] false, [[e1.equals(e2)]] **false (identity!)**, **[[Arrays.equals(e1,e2)]] true**, [[Arrays.hashCode]] barabar. **[[int[] al=e1; al[0]=99]] ne e1 bhi badla (alias).** **Copy ke liye clone/copyOf.**`,
    `**binarySearch (asli me, sorted par):** mile to index (4); **na mile to [[-(insertion point)-1]]: 3 ke liye -3.** **Unsorted par kachra.**`,
    `**2D array (asli me):** @@int[][] g=new int[3][4]@@ -> **3 rows x 4 cols**, [[g.length]]=3, [[g[0].length]]=4. **Jagged: @@new int[3][]@@ phir har row alag lambai (@@[[0],[0,0],[0,0,0]]@@).** **Asal me "array of arrays".** **Jaal: [[g.clone()]] shallow: rows saajha (asli me copy badla to original me 9 dikha).** **Gahri copy: har row clone.**`,
    `**Kaam ke jaal:** **[[Arrays.asList(int[])]] = List<int[]> (size 1, asli me)**; [[Arrays.asList(Integer[])]] = size 3. **Stream: [[Arrays.stream(s).sum()]], [[.max().getAsInt()]].** **[[ArrayStoreException]]: [[Object[] o=new String[1]; o[0]=1]] (asli me).**`,
    `**Galtiyan:** (1) **arr.equals(arr2) se milana.** (2) **int[] par comparator se ulta sort.** (3) **arr = arr2 ko copy samajhna (alias).** (4) **2D clone ko gahri copy maanna.** (5) **Arrays.asList(int[]) se list.** (6) **println(arr) se print.** (7) **binarySearch unsorted par.** (8) **fill(2D) seedha.**`
  ],
  code:{demo:false, src:`int[] a=new int[5];                         // [0, 0, 0, 0, 0]
int[] b={5,2,9,1,5,6};
System.out.println(Arrays.toString(b));       // [5, 2, 9, 1, 5, 6]
// b[6] -> ArrayIndexOutOfBoundsException: Index 6 out of bounds for length 6
int[] s=b.clone(); Arrays.sort(s);            // [1, 2, 5, 5, 6, 9]  (b waisa hi)
Arrays.sort(b,1,4);                           // sirf index 1..3
Integer[] boxed={3,1,2}; Arrays.sort(boxed,Collections.reverseOrder());   // [3, 2, 1]
int[][] iv={{3,4},{1,9},{1,2}};
Arrays.sort(iv,(p,q)->Integer.compare(p[0],q[0]));
Arrays.fill(a,-1);
Arrays.copyOf(s,8);                           // peeche 0 bhare
int[] d=new int[6]; System.arraycopy(s,1,d,2,3);
int[] e1={1,2,3}, e2={1,2,3};
System.out.println(e1.equals(e2)+" "+Arrays.equals(e1,e2));   // false true
int[][] g=new int[3][4]; int[][] jag=new int[3][];
Arrays.binarySearch(s,3);                      // -3  (-(insertion)-1)
// sort 10 lakh: int[] ~320 ms ; Integer[] ~644 ms`, note:NOTE},
  mistakes:[
    `**arr.equals(other) ya == se arrays ki baraabari dekhna.** Dono sirf reference dekhte hain (asli me false); Arrays.equals ya deepEquals lo.`,
    `**int[] par Collections.reverseOrder ya comparator lagana.** Primitive array par comparator nahi chalta; Integer[] lo ya sort karke ulta karo.`],
  quiz:[
    {q:`Array copy karne ke tareeke?`, a:`**clone(), Arrays.copyOf/copyOfRange, System.arraycopy** (sabse tez). arr2 = arr sirf alias hai.`},
    {q:`2D array clone me kya jaal?`, a:`**Shallow copy**: rows saajha rehti hain; har row alag clone karo.`}],
  recap:`Declaration, default values, print, bound exceptions, sort (range/ulta/2D), fill, copyOf/arraycopy, equals/alias, binarySearch, 2D/jagged, shallow clone, asList jaal, galtiyan.`,
  can:[`Arrays ke helper (sort, fill, copyOf, arraycopy) sahi laga sakte ho.`, `Alias aur shallow copy ke jaal pehchaan sakte ho.`]},

{ i:3, slug:'collections-framework-list-arraylist-linkedlist-stack-queue-deque-arraydeque-set-hashset-treeset-map-hashmap-treemap-linkedhashmap-priorityqueue', icon:'layers', title:'Collections Framework — List, ArrayList, LinkedList, Stack, Queue, Deque, ArrayDeque, Set, HashSet, TreeSet, Map, HashMap, TreeMap, LinkedHashMap, PriorityQueue',
  hook:`Collections = **Java ke tayyar dabbe**, jaise **alag-alag tarah ki almari: line, sorted, hash, queue.** **Kaunsa kab:** ArrayList default, ArrayDeque stack/queue, HashMap lookup, TreeMap sorted, PriorityQueue top-K. Asli me **LinkedList.get(i) 50k par 1203 ms vs ArrayList 4 ms**, **front insert 1 lakh: ArrayList 450 ms, ArrayDeque 7 ms**, aur **remove in for-each = ConcurrentModificationException**.`,
  points:[
    `**Dhaancha:** [[Collection]] se [[List]] (kram, duplicate), [[Set]] (unique), [[Queue]]/[[Deque]]; [[Map]] alag (key->value). **Hamesha interface se declare: [[List<Integer> l = new ArrayList<>()]].**`,
    `**ArrayList (default List, asli me):** [[add]], [[get(i)]], [[set]], [[remove]], [[contains]], [[indexOf]], [[size]]. **get(i) O(1); beech me add/remove O(n).** **Bound: [[get(10)]] -> IndexOutOfBoundsException "Index 10 out of bounds for length 6".** **1 lakh front insert: ~450 ms (har baar khiskana).**`,
    `**LinkedList:** **beech me insert O(1) (iterator mile to), par [[get(i)]] O(n)**: **asli me 50k get(i): ArrayList 4 ms, LinkedList 1203 ms (~300 guna).** **Front insert 1 lakh: LinkedList 18 ms.** **Lagbhag kabhi LinkedList nahi: ArrayList ya ArrayDeque.**`,
    `**Stack ka jaal (asli me):** [[Stack]] **purana, Vector ka bachcha (synchronized, dheema): [[st instanceof Vector]] true.** **Aadhunik: [[Deque<Integer> st = new ArrayDeque<>()]], [[push]], [[pop]], [[peek]]** (asli me [2,1,3] me pop 2).`,
    `**Queue / Deque / ArrayDeque (asli me):** [[Queue<Integer> q=new ArrayDeque<>()]]: [[offer]], [[poll]] (**khaali par null**), [[peek]]; **[[remove()]] khaali par NoSuchElementException**. **Deque dono taraf: [[addFirst/addLast/pollFirst/pollLast/peekFirst/peekLast]].** **ArrayDeque null nahi leta (asli me NPE).** **1 lakh addFirst: ~7 ms.** **BFS/sliding window/stack sab ArrayDeque se.**`,
    `**HashSet / LinkedHashSet / TreeSet (asli me):** [[HashSet]] **unique, order tay nahi** (asli me [1,3,5]); [[LinkedHashSet]] **daalne ka kram** ([5,1,3]); [[TreeSet]] **sorted** ([1,3,5,9]). [[add(dup)]] **false lautata.** **Operations: Hash O(1) ausat, Tree O(log n).**`,
    `**TreeSet ke navigation (asli me {10,20,30,40}):** [[floor(25)]]=20 (<=), [[ceiling(25)]]=30 (>=), [[lower(20)]]=10 (<), [[higher(20)]]=30 (>), [[first]], [[last]], [[headSet(30)]]=[10,20], [[tailSet(30)]]=[30,40], [[pollFirst]], [[descendingSet]]; **na mile to null (floor(1))**. **C++ lower_bound ka Java roop.**`,
    `**HashMap / LinkedHashMap / TreeMap (asli me):** [[put]], [[get]], [[containsKey]], [[remove]]. **Order: HashMap tay nahi, LinkedHashMap daalne ka kram ({b,a,c}), TreeMap sorted by key.** **TreeMap navigation: [[floorKey(25)]]=20, [[ceilingEntry(25)]]=30=c, [[firstKey]], [[lastEntry]], [[headMap]], [[subMap(10,30)]].** **Null: HashMap ek null key/value le leta; [[TreeMap.put(null,..)]] -> NPE (asli me).**`,
    `**get ka jaal:** [[map.get(missing)]] **null**; par **maan hi null ho to bhi null (asli me [[get(1)]] null par [[containsKey(1)]] true).** **Isliye containsKey ya getOrDefault.**`,
    `**PriorityQueue (asli me):** **min-heap default: poll kram 1 2 4 5; max-heap: [[new PriorityQueue<>(Collections.reverseOrder())]] peek 5.** **[[toString]] sorted nahi dikhata ([5,2,4,1]); sirf poll kram sorted.** [[remove(Object)]] **O(n)**: asli me 100000 me se 2000 hataye ~167 ms.`,
    `**Remove in loop (asli me bada jaal):** [[for(Integer v : al) if(v==30) al.remove(v)]] -> **ConcurrentModificationException.** **Hal: [[removeIf(v -> ...)]] ya [[Iterator.remove()]]** (asli me [1,3,5] aur [1,5]). **Immutable: [[List.of(1,2).add(3)]] -> UnsupportedOperationException; [[Arrays.asList]] set theek par add nahi.**`,
    `**10 lakh inserts (asli me, JIT garm ke baad, ms):** **ArrayList 74, HashMap 330, HashSet 476, TreeMap 866, TreeSet 916.** **Chunav sutra: kram+index -> ArrayList; stack/queue -> ArrayDeque; unique/lookup -> HashSet/HashMap; sorted/range -> TreeSet/TreeMap; top-K -> PriorityQueue.**`,
    `**Galtiyan:** (1) **LinkedList me get(i) loop.** (2) **Stack class (legacy).** (3) **for-each me remove (CME).** (4) **ArrayDeque me null.** (5) **HashMap/HashSet ke order par bharosa.** (6) **map.get null ko "nahi hai" maan lena.** (7) **List.of/asList par add.** (8) **PriorityQueue ko print kar sorted samajhna.** (9) **Concrete class se declare (ArrayList<..> l).**`
  ],
  code:{demo:false, src:`List<Integer> al=new ArrayList<>(List.of(10,20,30,40,50)); al.add(1,99);
al.removeIf(v->v%20==0);                         // for-each me remove nahi (CME)
Deque<Integer> st=new ArrayDeque<>(); st.push(1); st.push(2); st.pop();   // stack
Queue<Integer> q=new ArrayDeque<>(); q.offer(1); q.poll(); q.peek();      // queue
Set<Integer> hs=new HashSet<>(); hs.add(3); hs.add(3);                    // 2nd add -> false
TreeSet<Integer> t=new TreeSet<>(List.of(10,20,30,40));
t.floor(25); t.ceiling(25); t.lower(20); t.higher(20);                    // 20 30 10 30
Map<String,Integer> hm=new HashMap<>(); hm.put("a",1);
TreeMap<Integer,String> tm=new TreeMap<>(); tm.put(10,"a"); tm.floorKey(25); tm.ceilingEntry(25);
PriorityQueue<Integer> pq=new PriorityQueue<>();                          // min-heap
PriorityQueue<Integer> mx=new PriorityQueue<>(Collections.reverseOrder()); // max-heap
// get(i) 50k (asli me): ArrayList 4 ms ; LinkedList 1203 ms
// 10 lakh insert: ArrayList 74 | HashMap 330 | HashSet 476 | TreeMap 866 | TreeSet 916 ms`, note:NOTE},
  mistakes:[
    `**List ko loop me for-each se badalna (remove) ya LinkedList me get(i) lagana.** Pehle se ConcurrentModificationException aata hai, doosre se asli me ~300 guna dheema; removeIf/iterator aur ArrayList lo.`,
    `**HashMap ya HashSet ke print kram par bharosa karna.** Kram tay nahi hota; kram chahiye to LinkedHashMap ya TreeMap.`],
  quiz:[
    {q:`Stack aur queue ke liye kaunsi class?`, a:`**ArrayDeque** dono ke liye (push/pop/peek aur offer/poll/peek). Stack class purani aur dheemi.`},
    {q:`HashMap, LinkedHashMap, TreeMap me fark?`, a:`**HashMap: order nahi, O(1)**; **LinkedHashMap: daalne ka kram**; **TreeMap: sorted by key, O(log n), floor/ceiling.**`}],
  recap:`Dhaancha, ArrayList, LinkedList, Stack jaal, Queue/Deque/ArrayDeque, Hash/Linked/TreeSet, TreeSet navigation, Maps, get null jaal, PriorityQueue, remove in loop, timings, galtiyan.`,
  can:[`Kaam ke hisaab se sahi collection chun sakte ho.`, `CME, null get aur LinkedList ke jaal pehchaan sakte ho.`]},
];

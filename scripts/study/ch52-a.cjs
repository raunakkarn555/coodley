// Stage 4.3 · Chapter c4-3-2 Hash Maps & Sets · topics 0-2
const NOTE = 'Sab ginti/timing asli g++ 13.3 (-O2, 2-core sandbox) par chali; probe/chain ki ginti pakki hai, ms numbers aapki machine par alag aayenge.';
module.exports = [
{ i:0, slug:'hash-map-internals-hash-function-collision-resolution-chaining-vs-open-addressing-load-factor', icon:'table', title:'Hash map internals — hash function, collision resolution (chaining vs open addressing), load factor',
  hook:`Hash map = **"naam se seedha almari ka number nikaalo."** Hash function **key ko number** deta hai; **collision** tab jab do keys ek hi khaane par aayein. Asli me **linear probing me load 0.5 par miss ke 2.49 probe, 0.95 par 195.62 probe**; **std::unordered_map 10 lakh keys par: buckets 14,47,153, load 0.691, sabse lambi chain 7**; aur **saari keys ek hi bucket me to 40,000 insert 2,370 ms (vs 0.77 ms).**`,
  points:[
    `**Hash map ka vaada:** **insert, find, erase average O(1).** **Andar ek array (buckets/slots) aur ek hash function.** **index = hash(key) % size.**`,
    `**Hash function ke gun:** **(1) wahi key => hamesha wahi hash.** **(2) alag keys => failey hue numbers (uniform).** **(3) tez.** **Kharab hash => sab ek jagah => O(n).**`,
    `**Collision:** **do alag keys ka ek hi index.** **Kabhi na kabhi hota (kabootar-khaane ka niyam: kabootar khaanon se zyada ho to ek khaane me do).** **Do tareeke: chaining aur open addressing.**`,
    `**Chaining (std::unordered_map, Java HashMap):** **har bucket me ek list (ya tree).** **Collision par list me jodo.** **Find: bucket me list ghoom kar.** **Pointer chase, cache ke liye achha nahi.**`,
    `**Open addressing (linear/quadratic probing, double hashing):** **sab kuch ek hi array me; slot bhara ho to agla slot dekho.** **Cache-friendly, par load badhne par bahut dheema, aur erase me "tombstone" chahiye.**`,
    `**Load factor = entries / buckets.** **Chaining me 1.0 tak theek (std max_load_factor = 1.0).** **Open addressing me 0.5-0.7 ke baad probes tezi se badhte.**`,
    `**Asli linear probing (M = 10,48,576 slot, random keys):** **load 0.25: hit 1.17, miss 1.39 probe.** **0.50: 1.49, 2.49.** **0.75: 2.51, 8.54.** **0.90: 5.47, 49.43.** **0.95: 10.42, 195.62.** **Yaani 0.9 ke baad miss ~50 probe, 0.95 par ~196: isliye resize pehle hi.**`,
    `**Asli std::unordered_map (10 lakh random int keys):** **size 999,887; buckets 1,447,153; load factor 0.691; sabse lambi chain 7; 50.1% bucket khaali.** **Average chain chhoti, par worst chain 7 tak gayi.**`,
    `**Rehash (resize):** **load max se upar jaate hi buckets badha kar sab keys dobara daalo: ek baar O(n), amortized O(1) per insert (pichhla chapter).** **Asli bucket_count: 13, 29, 59, 127, 257, 541, 1109, ... 14,47,153, 29,38,679 (lagbhag dugna, prime).** **Pehle se pata ho to reserve(n).**`,
    `**std::hash<int> identity hai (asli: hash(12345) = 12345).** **Isliye adversary (anti-hash test) keys ko ek bucket me daal sakta.** **Competitive me custom hash (splitmix64) pichhle C++ chapter me.**`,
    `**Sabse kharab hash (asli):** **hash = hamesha 0: sab keys ek bucket.** **n=10,000: 145.8 ms; n=20,000: 600.8 ms; n=40,000: 2,370.2 ms** **(~4 guna per n dugna: O(n²)).** **Achha hash isi n=40,000 par 0.77 ms.** **Yaani 3000 guna dheema.**`,
    `**Java HashMap:** **chaining + ek bucket 8+ entries hone par tree (O(log n) worst).** **C++ unordered_map me tree nahi.**`,
    `**Hash kab nahi:** **sorted order, floor/ceiling, range query chahiye to TreeMap/map (O(log n)).** **Keys ke mutable hone par (key badal jaaye to hash badle) bug.** **Floating-point key ka dhyan.**`,
    `**Galtiyan:** (1) **Hash ko hamesha O(1) maanna (worst O(n)).** (2) **Chhoti array jab key-range chhoti hai (akshar: array[26] hi achha).** (3) **Ghoomte hue map badalna (iterator invalidate).** (4) **Bahut load par bina reserve ke bhar kar baar-baar rehash.** (5) **Custom key ke liye hash/equality na dena.** (6) **Mutable object ko key banana.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// linear probing M=1,048,576 ; random keys ; avg probes
// load   hit    miss
// 0.25   1.17    1.39
// 0.50   1.49    2.49
// 0.75   2.51    8.54
// 0.90   5.47   49.43
// 0.95  10.42  195.62
// unordered_map n=999,887 : buckets=1,447,153 load=0.691 max_load=1.0 longest chain=7 empty=50.1%
// bucket_count growth: 13 29 59 127 257 541 1109 2357 5087 10273 ... 1447153 2938679
// std::hash<int>(12345) = 12345
// constant hash (sab collide) vs good hash: n=10000: 145.8 vs 0.22 ms ; 20000: 600.8 vs 0.35 ; 40000: 2370.2 vs 0.77

unordered_map<int,int> m;
m.reserve(n);                  // bar-bar rehash se bachao
cout << m.bucket_count() << ' ' << m.load_factor() << ' ' << m.max_load_factor();`, note:NOTE},
  mistakes:[
    `**Hash map ko hamesha O(1) maan lena.** Asli me saari keys ek bucket me jaane par 40,000 insert 2,370 ms lage (achhe hash par 0.77 ms): worst O(n).`,
    `**Open addressing me load 0.9+ tak bharna.** Asli linear probing me 0.9 par miss ke ~49 probe aur 0.95 par ~196 probe lage; resize pehle karo.`],
  quiz:[
    {q:`Chaining aur open addressing me farq?`, a:`**Chaining: har bucket me list (pointer chase); open addressing: sab ek array me, agla khaali slot (cache-friendly, par load badhne par bahut dheema).** Asli me linear probing load 0.95 par miss ~196 probe.`},
    {q:`Load factor kya aur rehash kab?`, a:`**Load factor = entries / buckets; limit paar hote hi buckets badha kar sab keys dobara daalte (amortized O(1)).** std max 1.0; asli 10 lakh keys par 0.691.`}],
  recap:`Hash map ka vaada, hash function ke gun, collision, chaining, open addressing, load factor, asli linear probing, asli unordered_map, rehash, std::hash identity, kharab hash, Java tree, kab nahi, galtiyan.`,
  can:[`Hash map ke andar ka kaam (hash, collision, load factor, rehash) samjha sakte ho.`, `Chaining aur open addressing ki tulna asli ginti ke saath kar sakte ho.`]},

{ i:1, slug:'frequency-counting-character-frequency-top-k-frequent-elements', icon:'filter', title:'Frequency counting — character frequency, top K frequent elements',
  hook:`**"Kaun kitni baar aaya?"** hash map ka sabse aam kaam. Chhoti key-range (akshar) ho to **array**, warna **map**; phir **top K** ke liye **heap ya bucket.** Asli me **5 million akshar: array[26] 2.99 ms, unordered_map 17.08 ms, map 116.67 ms**; **top-10 (n=40 lakh): heap 8.08 ms vs sort-all 42.3 ms.**`,
  points:[
    `**Frequency table:** **key -> ginti.** **map[x]++.** **Pehle ek pass me ginti, phir uspar sawal.**`,
    `**Akshar ki ginti:** **lowercase a-z ho to int c[26] (index = ch - 'a').** **ASCII ho to c[128] ya c[256].** **Array me hash/pointer nahi, bilkul O(1) seedha index.**`,
    `**Asli (5 million random a-z):** **array[26]: 2.99 ms.** **unordered_map: 17.08 ms.** **std::map: 116.67 ms.** **Yaani array ~6 guna tez unordered_map se, ~39 guna map se.** **(Maine result ko use kiya taaki compiler loop hata na de, aur tisri baar ki timing li; chhoti timing me noise ho sakta.)**`,
    `**Kab array, kab map:** **key-range chhoti aur pata (akshar, 0..n): array.** **Bade/failey hue ya negative/strings: unordered_map.** **Sorted key chahiye: map.**`,
    `**Top K Frequent Elements:** **sabse zyada aane wale k elements.** **Pehle ginti (O(n)), phir chunna.**`,
    `**Tareeke:** **(1) sab (distinct d) ko ginti se sort: O(d log d).** **(2) Min-heap size k: har ginti push, size > k par pop: O(d log k).** **(3) Bucket sort: ginti index (0..n) par bucket; bade se k lo: O(n).**`,
    `**Asli top-10 (values ek tarah ke "bhaari" distribution se; D = n/10):** **n=10 lakh (99,002 distinct): ginti 17.3 ms; sort-all 8.5 ms; heap 1.39 ms; bucket 6.77 ms.** **n=20 lakh (1,98,073 distinct): ginti 44.4; sort 19.5; heap 3.25; bucket 25.24 ms.** **n=40 lakh (3,96,049 distinct): ginti 108.3; sort 42.3; heap 8.08; bucket 51.84 ms.** **Teeno tareeko ki top ginti barabar.**`,
    `**Asli seekh:** **ginti banana (hash) sabse mehnga hissa; chunne me heap sabse tez (k chhota).** **Bucket sort "O(n)" hote hue bhi n+1 bucket banane ki wajah se yahan heap se dheema (memory/allocation ka kharcha).** **Isliye Big O ke saath constant dekho.**`,
    `**Tie ka niyam:** **ginti barabar ho to kaun? (chhota value pehle, ya koi bhi).** **Sawal padho. Heap me pair (ginti, -value) ya comparator.**`,
    `**Min-heap kyon (max-heap nahi):** **k bade rakhne hain, isliye sabse chhota bahar nikalna: min-heap, size k.**`,
    `**Doosre frequency sawal:** **First Unique Character (do pass: ginti, phir pehla jiski ginti 1), Sort Characters by Frequency, Valid Anagram (pichhla chapter), Ransom Note, Majority element.**`,
    `**Stream me top-K:** **poori ginti map me rakhni; heap + lazy update ya Count-Min Sketch (docs, bahut bade data).**`,
    `**Galtiyan:** (1) **Chhoti key-range par unordered_map (array kaafi).** (2) **Max-heap me sab daalna aur k baar pop (O(d log d)).** (3) **Tie-break na padhna.** (4) **Map ko loop me badalna jab ginti nikaal rahe ho (alag copy/pass).** (5) **Bucket me n+1 par bharosa kar lena (asli me dheema nikla).** (6) **Case/space ke bina saaf kiye ginti.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// char freq n=5e6 (a-z): array[26] 2.99 ms | unordered_map 17.08 ms | map 116.67 ms
// top-10 ; n = 1e6 / 2e6 / 4e6 (distinct 99,002 / 198,073 / 396,049)
//   ginti (hash):  17.3 / 44.4 / 108.3 ms
//   sort-all    :   8.5 / 19.5 /  42.3 ms
//   heap k=10   :  1.39 / 3.25 /  8.08 ms
//   bucket sort :  6.77 / 25.24 / 51.84 ms     (teeno ki top ginti barabar)

int c[26] = {};
for (char ch : s) c[ch - 'a']++;

unordered_map<int,int> cnt; for (int x : a) cnt[x]++;
priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;   // min-heap (ginti, value)
for (auto& [v, f] : cnt) { pq.push({f, v}); if ((int)pq.size() > k) pq.pop(); }`, note:NOTE},
  mistakes:[
    `**Top K ke liye sab distinct ginti ko sort karna jab k chhota ho.** Asli me n=40 lakh par sort-all 42.3 ms aur size-k min-heap 8.08 ms; heap O(d log k) hai.`,
    `**Akshar ki ginti ke liye unordered_map lagana.** Asli me 5 million akshar par array[26] 2.99 ms vs unordered_map 17.08 ms.`],
  quiz:[
    {q:`Top K frequent me kaunsi heap aur kitni badi?`, a:`**Min-heap, size k** (sabse chhoti ginti bahar). O(d log k); asli n=40 lakh par 8.08 ms vs sort-all 42.3 ms.`},
    {q:`Akshar ginti me array ya map?`, a:`**Chhoti known range par array (c[26])**: asli 2.99 ms vs unordered_map 17.08 ms vs map 116.67 ms.`}],
  recap:`Frequency table, akshar ginti, asli array vs map, kab kya, top K, tareeke, asli top-10, asli seekh, tie, min-heap kyon, aur sawal, stream, galtiyan.`,
  can:[`Frequency table banakar top K heap se nikaal sakte ho.`, `Array/map/bucket ka chunaav constant dekhkar kar sakte ho.`]},

{ i:2, slug:'hash-map-for-o-1-lookup-two-sum-group-anagrams-isomorphic-strings', icon:'target', title:'Hash map for O(1) lookup — two sum, group anagrams, isomorphic strings',
  hook:`Hash map ko **"pehle dekha tha kya?"** wali yaaddasht banao: **Two Sum (complement dhoondo), Group Anagrams (anagram ko ek hi key), Isomorphic Strings (do taraf ka naksha).** Asli me **Two Sum n=10 lakh par hash 1.3 ms vs sort + two pointers 89 ms**; **group anagrams n=4 lakh: sorted-key 29.2 ms vs count-key 19.0 ms**; aur **"sirf ek taraf ka map" 5000 me 564 jagah galat.**`,
  points:[
    `**Soch:** **brute me "baaki me ek aisa hai?" O(n) se dhoondhta.** **Map me daal kar woh O(1) ban jaata: kul O(n²) -> O(n).**`,
    `**Two Sum (indices):** **ek pass: har x par dekho map me (target - x) hai?** **Hai to jodi mil gayi; nahi to map[x] = index.** **Dhyan: map me daalne se PEHLE dekho (khud ko dobara na gino).** **O(n) average, O(n) space.**`,
    `**Asli Two Sum (n=10 lakh):** **hash 1.3 ms.** **sort + two pointers (pair<value, index> sort ke saath) 89.0 ms** **(pichhle chapter me).** **Hash ~68 guna tez.**`,
    `**Group Anagrams:** **anagram strings ko ek hi key do, phir map<key, list>.** **Key option: (a) sorted string O(L log L); (b) 26-ginti ka tuple/string O(L).**`,
    `**Asli group anagrams (len 8, alphabet 6):** **n=1 lakh: sorted-key 7.5 ms vs count-key 4.6 ms (1,251 groups dono).** **n=2 lakh: 14.7 vs 9.8 ms (1,271).** **n=4 lakh: 29.2 vs 19.0 ms (1,279).** **Dono tareeke ke group barabar.** **Count-key aksar tez, lambi string par aur zyada.**`,
    `**Count-key banate waqt separator:** **ginti 1 aur 11 ko "1","1" + "11" aadi se alag karne ke liye "," lagao (asli me char('0'+x) + ',').** **Warna "1,11" aur "11,1" ek jaise dikh sakte.**`,
    `**Isomorphic Strings:** **s ke har akshar ko t ka ek akshar milna (ek-se-ek, dono taraf).** **Do map ya do array: s->t aur t->s.** **Asli: egg/add haan; foo/bar nahi; paper/title haan; badc/baba nahi.**`,
    `**Sirf ek taraf ka map GALAT (asli):** **badc/baba par ek-taraf-wala jawab "true" deta (galat), sahi false.** **5000 random jodi (a-c, n <= 6) me 564 me galat.** **Kaaran: do alag akshar (b, d) ek hi (b) par ja sakte.**`,
    `**Tareeka (do array ka last-seen):** @@a[s[i]] != b[t[i]]@@ **to false; warna dono me i likh do.** **Ek hi pass, O(n), O(1) (256).**`,
    `**Word Pattern, Valid Anagram, Ransom Note, Subarray Sum K (pichhla chapter), Contains Duplicate:** **sab "pehle dekha?" yaaddasht.**`,
    `**Hash ki seema:** **average O(1), worst O(n).** **Memory O(n) (asli: Time & Space chapter me ~44 byte/entry).** **Sorted jawab chahiye to map/sort.** **Chhoti key-range ho to array.**`,
    `**Order ka dhyan:** **unordered_map me iteration kram tay nahi.** **Group Anagrams me jawab ka kram alag-alag ho sakta (judge aksar sab maanta).**`,
    `**Galtiyan:** (1) **Two Sum me map daal ke phir dekhna (khud ko jodna).** (2) **Isomorphic me ek-taraf ka map.** (3) **Count-key me separator na lagana.** (4) **Key me poori list/vector (bhari-bharkam copy).** (5) **Anagram key me case/spaces ka dhyan na rakhna.** (6) **Duplicate values par index overwrite ka asar na sochna.**`
  ],
  code:{demo:false, src:`// Asli g++ 13.3 -O2
// Two Sum n=1e6 : hash 1.3 ms ; sort + two pointers 89.0 ms
// Group anagrams (len 8, alphabet 6)    n      sorted-key ms | count-key ms | groups
//                                    100000      7.5       |    4.6      | 1251
//                                    200000     14.7       |    9.8      | 1271
//                                    400000     29.2       |   19.0      | 1279
// isomorphic: egg/add=1 foo/bar=0 paper/title=1 badc/baba=0 ; ek-taraf-map galat: 564/5000

unordered_map<int,int> pos;
for (int i = 0; i < n; i++) {
    auto it = pos.find(target - a[i]);
    if (it != pos.end()) return {it->second, i};
    pos[a[i]] = i;                               // dekhne ke BAAD daalo
}

unordered_map<string, vector<int>> g;
for (int i = 0; i < n; i++) {
    int c[26] = {}; for (char ch : w[i]) c[ch - 'a']++;
    string k; for (int x : c) { k += to_string(x); k += ','; }
    g[k].push_back(i);
}`, note:NOTE},
  mistakes:[
    `**Isomorphic Strings me sirf s->t ka map rakhna.** Asli me badc/baba par yeh true deta (galat, sahi false) aur 5000 random jodi me 564 me galat nikla; dono taraf ka mapping jaancho.`,
    `**Two Sum me pehle map[x] likh dena phir target - x dhoondna.** Tab target = 2x par x khud ko jod leta; pehle dhoondo, phir daalo.`],
  quiz:[
    {q:`Two Sum hash se kitne me aur kaise?`, a:`**O(n) average, O(n) space: har x par map me target - x dhoondo, phir x daalo.** Asli n=10 lakh par 1.3 ms vs sort + two pointers 89.0 ms.`},
    {q:`Group Anagrams ke do key tareeke?`, a:`**Sorted string (O(L log L)) ya 26-ginti (O(L)); asli n=4 lakh par 29.2 ms vs 19.0 ms.**`}],
  recap:`Soch, Two Sum, asli Two Sum, Group Anagrams, asli ginti, separator, Isomorphic, ek-taraf galat (asli), do-array tareeka, aur sawal, seema, order, galtiyan.`,
  can:[`Two Sum, Group Anagrams aur Isomorphic Strings hash map se likh sakte ho.`, `Dono taraf ke mapping aur key-separator jaisi galtiyon se bach sakte ho.`]},
];

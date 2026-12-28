// Beginner chapter for the DSA course (c4-1-5): read this before picking C++ or Java.
const L = (i, slug, icon, title, hook, points, deep, compare, src, mistake, q, a, recap) => ({ i, slug, icon, title, hook, points, deep,
  compare, code:{ demo:false, src }, mistakes:[mistake], quiz:[{ q, a }], recap, can:[recap] });

const list = [
L(0,'dsa-kya-hai','book','DSA kya hai aur kyun seekhein?',
 `Ek **library** me lakhon kitabein farsh par padi hon to ek kitab dhoondhne me din lag jaye. Shelf me line se hon to do minute. **Rakhne ka tareeka** aur **dhoondhne ka tareeka**, yahi DSA hai.`,
 [`**Data Structure** = data ko rakhne ka tareeka: array, stack, queue, map, tree, graph.`,
  `**Algorithm** = kaam karne ke saaf steps: search, sort, sabse chhota raasta.`,
  `Kyun: program tez aur kam memory wala banta hai, aur coding interviews me DSA aam taur par poochha jata hai.`,
  `Shuru karne ke liye bas itna chahiye: variables, if, loops, functions aur arrays. Bahut maths nahi.`],
 [['Seekhne ka order',`1) Ek language ki basics. 2) Big-O. 3) Arrays aur strings. 4) Hash map, stack, queue, linked list. 5) Sorting aur binary search. 6) Recursion. 7) Trees aur heaps. 8) Graphs aur DP. 9) Advanced patterns.`]],
 { title:'Roz ki zindagi se', head:['Structure','Jaisa','Kaam'], rows:[['Stack','Plate ka dher','Undo'],['Queue','Ticket line','Print jobs'],['Map','Phone contacts','Naam se number'],['Graph','Road map','Raasta dhoondhna']] },
`// Sawaal: list me sabse bada number?
arr = [4, 9, 2]
max = arr[0]
har x in arr:
    agar x > max: max = x
print max        // 9`,
 `Bina language basics ke seedha LeetCode shuru karna.`, `Data structure aur algorithm me fark?`, `Structure data rakhta hai, algorithm us par kaam karne ke steps hain.`,
 `DSA = data sahi tarah rakhna aur sahi steps se kaam karna`),
L(1,'dsa-kaunsi-language','globe','Kis language se shuru karein? Kya language matter karti hai?',
 `Gaadi chalana seekhna hai. Car koi bhi ho, **traffic ke niyam** same rehte hain. DSA ke niyam bhi har language me same hain.`,
 [`**Chhota jawab:** concept ke liye language matter **nahi** karti. Speed, library aur likhne ki mehnat me fark padta hai.`,
  `Jo language thodi bhi aati hai, **usi se shuru karo**.`,
  `Kuch nahi aata: coding contests pasand hain to **C++**, job me Java backend ya Android chahiye to **Java**, sabse aasaan syntax chahiye to **Python**, web developer ho to **JavaScript** chalega.`,
  `Is course ke language chapters aur examples **C++ aur Java** me hain, isliye yahan in dono me se ek lena sabse aasaan rahega.`],
 [['Kab matter karti hai',`Kuch online tests sirf chuni hui languages dete hain, to apply karne se pehle dekh lo. Contests me time limit tight ho to Python dheema pad sakta hai.`],
  ['Language mat badlo',`Beech me baar-baar badalne se time jata hai. Ek me patterns pakke karo; doosri baad me kuch hafton me aa jati hai.`]],
 { title:'Comparison', head:['Language','Achhi baat','Dhyan do'], rows:[
  ['C++','Tez, STL, contests me aam','Pointers, overflow'],['Java','Collections, saaf errors','Code lamba'],['Python','Chhota aur aasaan code','Chalne me dheema'],['JavaScript','Web wale already jaante hain','Heap built-in nahi, bade integers ke liye BigInt']] },
`// Same kaam: array ka sum
// C++
for (int x : a) sum += x;
// Java
for (int x : a) sum += x;
# Python
for x in a: total += x
// JavaScript
for (const x of a) sum += x;`,
 `"Best language" dhoondhne me hafton laga dena.`, `Interview me sabse zaroori kya hai?`, `Soch saaf samjhana aur sahi approach, language nahi.`,
 `Ek language chuno aur us par tike raho; concepts har jagah same hain`),
L(2,'dsa-big-o-zero-se','trend','Big-O bilkul zero se',
 `100 logon me kisi ko dhoondhna hai. Ek-ek se poochho to 100 sawaal. Naam ke order me khade hon to beech se aadhe hatate jao: lagbhag **7 sawaal**.`,
 [`Big-O batata hai ki input **badhne par** kaam kitni tezi se badhta hai. Seconds nahi ginta.`,
  `**O(1)** hamesha barabar, **O(log n)** har step me aadha, **O(n)** ek loop, **O(n log n)** achhi sorting, **O(n²)** loop ke andar loop.`,
  `Constants chhod dete hain: 2n + 5 bhi O(n) hai.`,
  `**Space complexity** = extra memory kitni lagi.`],
 [['Andaza kaise lagayein',`Mota niyam: ek second me lagbhag 10 crore (10^8) simple kaam. n = 1 lakh par O(n²) yani 10^10 kaam: bahut dheema. O(n log n) chalega. Ye andaza hai, machine aur language se badalta hai.`]],
 { title:'n = 1,000,000 par', head:['Big-O','Lagbhag steps','Example'], rows:[['O(1)','1','Array index'],['O(log n)','20','Binary search'],['O(n)','10 lakh','Ek loop'],['O(n²)','10^12','Har jodi check']] },
`for (i = 0; i < n; i++)        // O(n)
    sum += a[i];

for (i = 0; i < n; i++)        // O(n²)
    for (j = i+1; j < n; j++)
        check(a[i], a[j]);`,
 `Har do loop ko O(n²) maan lena; alag-alag loops O(n) hi rehte hain.`, `O(n) + O(n) kya hai?`, `O(n), kyunki constant hata dete hain.`,
 `Big-O = input badhne par kaam ka badhna`),
L(3,'dsa-pehla-problem','target','Pehla problem kaise solve karein',
 `Khana banane se pehle recipe **padhte** ho, saaman dekhte ho, phir gas jalate ho. Code bhi sabse **aakhir** me.`,
 [`**Samjho:** input, output aur limits apne shabdon me likho.`,
  `**Haath se chalao:** chhote example ko kaagaz par solve karo.`,
  `**Pehle seedha hal (brute force)**, phir socho kaunsa kaam baar-baar ho raha hai.`,
  `**Code aur test:** khali input, ek element, duplicates aur bade number.`],
 [['Atak jao to',`20-30 minute khud koshish karo, phir sirf hint dekho. Solution dekha to band karke khud dobara likho, aur 3 din baad phir se.`]],
 { title:'Two Sum: do tareeke', head:['Tareeka','Time','Extra space'], rows:[['Har jodi check','O(n²)','O(1)'],['Hash map me yaad rakho','O(n) average','O(n)']] },
`# Two Sum (Python jaisa, samajhne ke liye)
def two_sum(a, target):
    seen = {}                      # value -> index
    for i, x in enumerate(a):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i

print(two_sum([2, 7, 11, 15], 9))  # [0, 1]`,
 `Bina soche seedha type karna.`, `Brute force pehle kyun?`, `Sahi jawab pakka hota hai aur optimize karne ka raasta dikhta hai.`,
 `Samjho, haath se chalao, seedha hal, optimize, test`),
];
exports.topics = list.map(({ deep, compare, ...t }) => t);
exports.extras = Object.fromEntries(list.map((t, i) => [t.slug, { deep: t.deep, compare: t.compare,
  before: i ? [[list[i - 1].slug, 'Pichla step.']] : [],
  after: list[i + 1] ? [[list[i + 1].slug, 'Agla step.']] : [['cpp-first-program', 'C++ chuna to yahan se.'], ['java-first-program', 'Java chuna to yahan se.']] }]));

// Unit 11 · Python, zero se advance. P(slug, title, hook, points '|', code, deep, mistake, quizQ, quizA)
const P = (slug, title, hook, pts, src, deep, mistake, q, a) => ({ slug: `py-${slug}`, title, icon: 'layers', hook, points: pts.split('|'), deep: [['Gehrai se samjho', deep]], code: { demo: false, src: src.trim(), note: 'Ise file.py me likh kar chalao, phir values badal kar dekho ki output kaise badalta hai.' }, mistakes: [mistake], quiz: [{ q, a }], recap: pts.split('|')[0], can: [`${title.split(' — ')[0]}: khud code likh kar use kar sakte ho.`] });

const basics = [
P('setup', 'Python kya hai — install aur pehla program', `Computer ko hidayat dene ki **seedhi, padhne layak** bhasha.`, `**Python** web, automation, data aur AI me use hoti hai.|python.org se Python 3 install karo.|Code [[hello.py]] me likho, terminal me [[python hello.py]] (Mac/Linux par [[python3]]).|[[print]] screen par dikhata hai.|[[#]] wali line comment hai; chalti nahi.`, `
print("Namaste Python")
print(2 + 3)   # hisaab bhi
`, `Interpreter code ko upar se neeche chalata hai. Error aaye to **aakhri line** pehle padho; usme error ka naam aur wajah hoti hai.`, `Quotes band na karna.`, `[[print("2+3")]] kya dikhayega?`, `Text [[2+3]], jod nahi.`),
P('variables-types', 'Variables aur data types — int, float, str, bool', `Dabbe par **label** lagao, andar ki cheez yaad rakhne ki zaroorat nahi.`, `**Variable** value ka naam hai.|[[int]] poora number, [[float]] dashamlav.|[[str]] text, [[bool]] True/False.|[[type()]] se type dekho.|[[None]] matlab abhi koi value nahi.`, `
age = 20
price = 49.5
name = "Asha"
ok = True
print(type(age).__name__, type(price).__name__, type(name).__name__, ok)
`, `Python **dynamically typed** hai: type value ke saath hota hai, naam ke saath nahi. Float me chhoti galti hoti hai: [[0.1 + 0.2]] exactly 0.3 nahi.`, `[[true]] likhna; sahi [[True]].`, `[[type(5.0)]]?`, `float.`),
P('input-conversion', 'Input aur type conversion', `User jo bhi type kare, Python use **text** maanta hai.`, `[[input()]] hamesha str deta hai.|[[int()]], [[float()]], [[str()]] se badlo.|Galat text par [[int()]] error deta hai.|f-string me value [[{}]] me likho.`, `
text = "25"          # input("Umar? ") bhi aisa hi str deta hai
age = int(text)
print(text + text)
print(age + age)
print(f"Agle saal {age + 1}")
`, `Bahar se aaya data hamesha jaancho. [[text.isdigit()]] ya [[try/except]] (aage) se galat input sambhalte hain.`, `input ko bina int() jodna.`, `[["5" * 3]]?`, `[[555]].`),
P('operators', 'Operators — hisaab, tulna aur logic', `Har faisle ke peeche ek **tulna** hoti hai.`, `[[+ - * /]] aur [[**]] (power).|[[//]] poora bhaag, [[%]] shesh.|[[== != < >=]] True/False dete hain.|[[and or not]] shartein jodte hain.|[[in]] check karta hai ki cheez andar hai.`, `
print(17 / 5, 17 // 5, 17 % 5, 2 ** 10)
age = 20
print(age >= 18 and age < 60)
print("a" in "data")
`, `[[%]] se even/odd, last digit ([[n % 10]]) aur circular index banta hai; DSA me bahut kaam aata hai.`, `[[=]] aur [[==]] me gadbad.`, `[[7 % 2]]?`, `1.`),
P('strings', 'Strings — indexing, slicing aur methods', `Text **akshar ki line** hai, har akshar ka number hai.`, `Index **0** se; [[-1]] aakhri.|Slice [[s[start:stop:step]]]; stop shamil nahi.|String **immutable** hai: badalti nahi, nayi banti hai.|[[lower split strip replace join]] bahut kaam ke.`, `
s = "  Data Science  "
t = s.strip()
print(t[0], t[-1], t[:4], t[::-1])
words = t.lower().split()
print(words, "-".join(words))
`, `Loop me baar-baar [[+=]] karne se behtar: tukde list me jodo aur [[join]] karo. Palindrome check: [[s == s[::-1]]].`, `[[s[0] = "x"]] karna.`, `[["python"[1:3]]]?`, `[[yt]].`),
P('conditions', 'if, elif, else — faisle', `Barish ho to chhata, warna nahi.`, `Condition ke baad [[:]] aur andar **4 space**.|[[elif]] agli shart.|Upar se pehli sachchi shart chalti hai.|Khali string, 0, khali list, None **False** maane jate hain.`, `
marks = 72
if marks >= 90:
    grade = "A"
elif marks >= 60:
    grade = "B"
else:
    grade = "C"
print(grade)
`, `Indentation hi block banata hai. Ek line wala roop: [[x = "even" if n % 2 == 0 else "odd"]].`, `Indentation mix karna.`, `marks 95 par sirf kaunsi branch?`, `Pehli (A).`),
P('loops', 'Loops — for, while, range, break', `Ek hi kaam **baar-baar**, bina copy-paste.`, `[[for]] kisi sequence par ghoomta hai.|[[range(1, 5)]] deta hai 1 se 4.|[[while]] tab tak jab shart sach ho.|[[break]] roko, [[continue]] agla.|[[enumerate]] index aur value dono.`, `
for i in range(1, 4):
    print(i, end=" ")
print()
n = 1234
total = 0
while n > 0:
    total += n % 10
    n //= 10
print(total)
for i, ch in enumerate("ab"):
    print(i, ch)
`, `While me kuch badalna zaroori hai, warna loop kabhi nahi rukega. Loop ke andar loop patterns aur pairs ke liye hota hai, par kharch n × n.`, `range ka aakhri number shamil samajhna.`, `[[list(range(3))]]?`, `[0, 1, 2].`),
P('functions', 'Functions — def, parameters, return', `**Recipe** ek baar likho, jab chaho bulao.`, `[[def]] se function banta hai.|**Parameter** andar aane wali value.|[[return]] jawab wapas deta hai.|return na ho to [[None]].|Ek function, **ek saaf kaam**.`, `
def area(length, width=1):
    """Rectangle ka area."""
    return length * width

print(area(4, 3))
print(area(5))
`, `Print dikhata hai; return aage use karne ko deta hai. Docstring likho taaki baad me samajh aaye.`, `return ki jagah print.`, `return ke bina function kya deta hai?`, `None.`),
P('scope-args', 'Scope, default aur *args, **kwargs', `Kamre ke andar ki cheez bahar se nahi dikhti.`, `Function ke andar bana variable **local** hai.|[[*args]] kai values tuple me.|[[**kwargs]] naam wali values dict me.|Default me list mat rakho; [[None]] rakho.`, `
def add(*nums, **opts):
    return sum(nums) * opts.get("times", 1)

def push(x, box=None):
    box = [] if box is None else box
    box.append(x)
    return box

print(add(1, 2, 3, times=2))
print(push(1), push(2))
`, `Default value sirf **ek baar** banti hai, function define hote waqt. Isliye [[box=[]]] pichli calls ka data yaad rakhta hai.`, `Mutable default argument.`, `[[*args]] ka type?`, `tuple.`),
P('lists', 'Lists — sabse kaam ka collection', `**Shopping list**: jodo, hatao, badlo.`, `List badli ja sakti hai (**mutable**).|[[append insert pop remove]].|[[sort]] wahi badalta hai; [[sorted]] nayi deta hai.|Copy ke liye [[a[:]]]; [[b = a]] copy nahi.|2D list = list ke andar list.`, `
a = [5, 2, 8]
a.append(1)
print(sorted(a), a)
b = a
c = a[:]
a.pop()
print(b, c)
grid = [[0] * 3 for _ in range(2)]
grid[0][0] = 1
print(grid)
`, `[[append]] aur aakhri [[pop]] tez hain; shuru me insert/delete par baaki items khiskte hain (O(n)).`, `[[[[0]*3]*2]] se 2D banana: rows ek hi list hoti hain.`, `[[b = a]] ke baad a badlo to b?`, `b bhi badla dikhega.`),
P('tuples-sets', 'Tuples aur Sets', `Tuple **pakki** jodi, set **bina duplicate** thaila.`, `Tuple badalta nahi: [[(x, y)]].|Unpacking: [[a, b = b, a]] swap.|Set me duplicate nahi, order par bharosa nahi.|[[in]] set me aam taur par bahut tez.|[[& | -]] common, sab, fark.`, `
point = (3, 4)
x, y = point
print(x + y)
a = {1, 2, 2, 3}
b = {3, 4}
print(len(a), a & b, sorted(a | b))
`, `Duplicate dhoondhna: [[len(set(nums)) != len(nums)]]. Khali set [[set()]] hai; [[{}]] dict banata hai.`, `[[{}]] ko khali set samajhna.`, `[[len({1,1,1})]]?`, `1.`),
P('dicts', 'Dictionaries — key se value', `**Phonebook**: naam se number turant.`, `[[{key: value}]].|[[d.get(k, 0)]] key na ho to bhi error nahi.|[[items()]] se key-value par loop.|Keys unique aur immutable.|Lookup aam taur par **O(1)**.`, `
text = "banana"
count = {}
for ch in text:
    count[ch] = count.get(ch, 0) + 1
print(count)
for k, v in count.items():
    if v > 1:
        print(k, v)
`, `Frequency ginna DSA aur data analysis dono ki buniyaad hai. JSON data bhi Python me dict aur list banta hai.`, `Na hone wali key [[d[k]]] se padhna: KeyError.`, `[[{"a":1}.get("b", 9)]]?`, `9.`),
P('comprehensions', 'Comprehensions — chhota aur saaf', `Loop ko **ek line** me.`, `[[[x*x for x in nums]]].|Filter: [[if]] jodo.|Dict aur set comprehension bhi.|Bahut jatil ho to normal loop likho.`, `
nums = range(1, 7)
print([n * n for n in nums if n % 2 == 0])
print({w: len(w) for w in ["ai", "data"]})
print(sum(n for n in nums))
`, `Aakhri line **generator expression** hai: poori list banaye bina ek-ek value deta hai, memory bachti hai.`, `Ek line me teen loop thoons dena.`, `[[[i*2 for i in range(3)]]]?`, `[0, 2, 4].`),
P('errors', 'Errors aur exceptions — try, except, raise', `Gadde se girne ke bajay **rasta badlo**.`, `[[try]] me risky code.|[[except ValueError]] khaas error pakdo.|[[finally]] har haal me.|[[raise]] se apna error.|Khali [[except:]] se bacho.`, `
def safe_div(a, b):
    if b == 0:
        raise ValueError("b zero nahi ho sakta")
    return a / b

try:
    safe_div(1, 0)
except ValueError as e:
    print("Error:", e)
finally:
    print("done")
`, `Traceback neeche se padho: error ka naam, phir file aur line. Error chhupana nahi, sambhalna hai.`, `Har error ko chupchap pakad lena.`, `finally kab chalta hai?`, `Error ho ya na ho.`),
P('files-json-csv', 'Files, JSON aur CSV', `Program band ho to bhi data **bacha rahe**.`, `[[with open()]] file apne aap band karta hai.|Mode [[r]] padho, [[w]] likho (purana mitata hai), [[a]] jodo.|[[json]] dict/list ko text banata hai.|[[csv]] table jaisi file ke liye.|[[encoding="utf-8"]] do.`, `
import csv, json
with open("m.csv", "w", newline="", encoding="utf-8") as f:
    csv.writer(f).writerows([["name", "marks"], ["Asha", 90], ["Ravi", 70]])
with open("m.csv", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
print(sum(int(r["marks"]) for r in rows) / len(rows))
print(json.dumps(rows[0]))
`, `CSV se har value **str** aati hai; hisaab se pehle int/float me badlo.`, `[["w"]] se purani file mita dena.`, `[[json.loads]] kya karta hai?`, `JSON text ko Python data banata hai.`),
P('modules-venv', 'Modules, pip aur virtual environment', `Har project ka **apna toolbox**.`, `[[import math]] se ready code.|Apni [[.py]] file bhi module hai.|[[python -m venv .venv]] alag environment.|[[pip install pandas]] package lagata hai.|[[if __name__ == "__main__":]] direct chalane par hi.`, `
import math, random
random.seed(1)
print(math.sqrt(49), math.ceil(2.1))
print(random.randint(1, 1))
if __name__ == "__main__":
    print("direct chala")
`, `Activate: Windows [[.venv\\Scripts\\activate]], Mac/Linux [[source .venv/bin/activate]]. [[pip freeze > requirements.txt]] se versions likh lo.`, `Apni file ka naam [[random.py]] rakhna.`, `venv kyun?`, `Projects ke packages alag rakhne ko.`),
];

const advanced = [
P('oop-class', 'OOP — class, object, __init__', `**Naksha** ek, ghar kai.`, `[[class]] design hai, object asli cheez.|[[__init__]] shuruaati values.|[[self]] current object.|Method class ke andar ka function.|[[_naam]] matlab "andar ki cheez".`, `
class Account:
    def __init__(self, owner):
        self.owner = owner
        self._balance = 0
    def deposit(self, amt):
        if amt > 0:
            self._balance += amt
        return self._balance

a = Account("Asha")
print(a.owner, a.deposit(500))
`, `Data aur us par kaam saath rakhne se code samajhna aasan hota hai. Python me private sirf **convention** hai, zabardasti nahi.`, `[[self]] likhna bhoolna.`, `__init__ kab chalta hai?`, `Object bante waqt.`),
P('oop-advanced', 'Inheritance, dunder methods aur dataclass', `Parent se **virasat**, apna andaaz.`, `[[class Dog(Animal)]] inheritance.|[[super()]] parent ko bulata hai.|[[__str__]], [[__len__]] built-in jaisa vyavhaar.|[[@dataclass]] data wali class chhoti.|"has-a" me composition.`, `
from dataclasses import dataclass

class Animal:
    def sound(self): return "..."

class Dog(Animal):
    def sound(self): return "Bhau"

@dataclass
class Student:
    name: str
    marks: int = 0

for a in [Animal(), Dog()]:
    print(a.sound())
print(Student("Ravi", 80))
`, `Alag objects ek hi method naam par alag kaam karte hain: **polymorphism**. PyTorch jaise libraries me aap class inherit karke model banate ho.`, `Har jagah inheritance thopna.`, `dataclass kya deta hai?`, `__init__, __repr__, __eq__ apne aap.`),
P('lambda-sorting', 'lambda, sorted, map, filter', `Chhota **bina naam** ka function.`, `[[lambda x: x * 2]].|[[sorted(data, key=...)]].|Kai shart: tuple key.|[[map]] badlo, [[filter]] chhaanto.|[[max(..., key=)]].`, `
s = [("Asha", 90), ("Ravi", 70), ("Zoya", 90)]
print(sorted(s, key=lambda p: (-p[1], p[0])))
print(max(s, key=lambda p: p[1])[0])
print(list(map(str.upper, ["a", "b"])))
`, `Python ka sort **stable** hai: barabar key wale apna purana kram rakhte hain. Interview problems me tuple key bahut kaam aati hai.`, `[[a = a.sort()]] likhna: None milta hai.`, `key kya karta hai?`, `Batata hai kis cheez se tulna ho.`),
P('iterators-generators', 'Iterators aur generators — yield', `Poora samundar nahi, **ek-ek glass**.`, `[[for]] andar se [[next()]] bulata hai.|[[yield]] value dekar rukta hai.|Generator memory bachata hai.|Ek baar khatam to dobara nahi.`, `
def evens(limit):
    for i in range(0, limit, 2):
        yield i

g = evens(7)
print(next(g))
print(list(g))
print(list(g))
`, `Badi file line-by-line padhna bhi yahi idea hai. ML me data **batches** me isi tarah diya jata hai.`, `Khatam generator dobara use karna.`, `yield aur return?`, `yield rukkar aage chal sakta hai.`),
P('decorators-context', 'Decorators aur context managers', `Gift par **wrapper**: andar wahi, bahar kuch extra.`, `Decorator function ko lapetta hai.|[[@naam]] upar likhte hain.|[[functools.wraps]] asli naam bachata hai.|[[with]] setup aur safai sambhalta hai.`, `
from functools import wraps

def log(fn):
    @wraps(fn)
    def inner(*args, **kw):
        print("call:", fn.__name__)
        return fn(*args, **kw)
    return inner

@log
def square(x):
    return x * x

print(square(4))
`, `Web frameworks (route), caching ([[@lru_cache]]) aur testing me decorators har jagah dikhte hain.`, `inner se result return na karna.`, `[[@log]] ka matlab?`, `square = log(square).`),
P('typing-testing', 'Type hints aur testing', `Code ka **vaada** likho aur jaancho.`, `[[def f(x: int) -> str]].|Hints khud rokte nahi; tools jaanchte hain.|[[assert]] se jaldi check.|pytest me [[test_]] se shuru function.|Edge cases: khali, 0, negative.`, `
def average(nums: list[float]) -> float:
    return sum(nums) / len(nums) if nums else 0.0

def test_average():
    assert average([2, 4]) == 3
    assert average([]) == 0.0

test_average()
print("tests pass")
`, `[[pip install pytest]] phir [[pytest]] chalao. Test likhne se badlaav karte waqt darr kam hota hai.`, `Sirf sahi input test karna.`, `Type hint galat value rokta hai?`, `Nahi, runtime par nahi.`),
P('async-api', 'Async aur API — ek saath intezaar', `Chai ubalte waqt **bread sek lo**.`, `[[async def]] coroutine banata hai.|[[await]] intezaar me doosre kaam ko mauka.|[[asyncio.gather]] kai saath.|Network/file wait ke liye; bhaari hisaab tez nahi hota.|API keys environment me.`, `
import asyncio

async def fetch(name, sec):
    await asyncio.sleep(sec)   # network ki jagah
    return name

async def main():
    print(await asyncio.gather(fetch("a", 0.2), fetch("b", 0.1)))

asyncio.run(main())
`, `Result usi kram me aata hai jisme pass kiya, chahe koi pehle khatam ho. LLM API calls me yahi pattern samay bachata hai.`, `[[await]] bhoolna.`, `CPU wala kaam async se tez?`, `Nahi; multiprocessing dekho.`),
P('big-o-recursion', 'DSA ki taiyari — Big-O aur recursion', `Code chalta hai, par **bade data** par bhi?`, `**O(1), O(log n), O(n), O(n log n), O(n²)**.|Recursion: function khud ko bulaye.|**Base case** zaroori.|Memo se dohraya kaam bachao.|Python ki recursion seema hoti hai.`, `
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(50))
`, `Bina cache ye exponential hai; cache se har n ek hi baar, yaani O(n). Yahi **dynamic programming** ka pehla kadam hai.`, `Base case na likhna.`, `Nested do loops aam taur par?`, `O(n²).`),
P('dsa-toolbox', 'DSA toolbox — stack, queue, heap, binary search', `Sahi auzaar se mushkil sawal **aasan**.`, `Stack: list [[append/pop]].|Queue: [[deque.popleft()]].|[[Counter]], [[defaultdict]].|[[heapq]] sabse chhota upar.|[[bisect]] sorted list me binary search.`, `
from collections import deque, Counter, defaultdict
import heapq, bisect

q = deque([1, 2]); q.append(3)
print(q.popleft(), list(q))
print(Counter("aabac").most_common(1))
g = defaultdict(list); g["a"].append("b")
h = [5, 1, 4]; heapq.heapify(h)
print(dict(g), heapq.heappop(h))
print(bisect.bisect_left([10, 20, 30], 20))
`, `BFS me deque, top-k aur Dijkstra me heap, graph me defaultdict. Linked list aur tree aap class se banaoge. Practice ke liye DSA course ke patterns Python me likho.`, `Queue ke liye [[list.pop(0)]]: O(n).`, `Max-heap kaise?`, `Values ka minus daalo.`),
P('numpy', 'NumPy — data analysis aur ML ki neev', `Ek-ek ke bajay **poori array** par hisaab.`, `[[pip install numpy]].|Array me ek type ke numbers.|Vectorised hisaab loop se tez.|[[shape]] rows, columns batata hai.|[[axis=0]] column-wise.`, `
import numpy as np
a = np.array([[1, 2], [3, 4]])
print(a.shape)
print((a * 10).tolist())
print(a.mean(axis=0).tolist())
print((a @ a).tolist())
print(a[a > 2].tolist())
`, `[[@]] matrix multiplication hai, neural networks ka buniyaadi kaam. Boolean mask se filter karna pandas me bhi aata hai.`, `[[*]] ko matrix multiply samajhna.`, `shape (3, 2) matlab?`, `3 rows, 2 columns.`),
P('pandas', 'pandas — data analysis', `**Excel jaisi table**, code se.`, `[[pip install pandas]].|[[DataFrame]] table, [[Series]] column.|[[head info describe]] pehle dekho.|Missing: [[isna fillna dropna]].|[[groupby]] se hisaab.|Chart ke liye matplotlib.`, `
import pandas as pd
df = pd.DataFrame({"city": ["Delhi", "Pune", "Delhi"], "sales": [100, None, 300]})
print(df["sales"].isna().sum())
df["sales"] = df["sales"].fillna(0)
print(df[df["sales"] > 50])
print(df.groupby("city")["sales"].sum())
`, `Kaam ka kram: load → dekho → saaf karo → sawal pucho → chart. Missing ko 0 bharna har data me sahi nahi; pehle matlab samjho. File ke liye [[pd.read_csv]].`, `Data dekhe bina average nikalna.`, `groupby kya karta hai?`, `Ek jaisi values ka group banakar hisaab.`),
P('ml-first-step', 'AI/ML ki pehli seedhi — data se seekhna', `Ghante badhe to marks? Data se **line** khojo.`, `**Features** input, **label** jawab.|Data ko **train** aur **test** me baanto.|Model train data se seekhta hai.|Test par error napo.|Aage: scikit-learn, phir deep learning.`, `
import numpy as np
hours = np.array([1, 2, 3, 4, 5, 6])
marks = np.array([12, 22, 32, 42, 52, 62])
m, c = np.polyfit(hours[:4], marks[:4], 1)     # train
pred = m * hours[4:] + c                       # test
print(round(float(m), 1), round(float(c), 1))
print(np.abs(pred - marks[4:]).mean().round(2))
`, `Ye data jaan-boojhkar seedha hai, isliye error 0 ke paas hai. Asli data me shor hota hai. ML ke liye aage **statistics, probability aur linear algebra** bhi padhni hogi.`, `Test data par train karna.`, `Test set kyun?`, `Naye data par performance napne ko.`),
P('final-project', 'Final project — expense analyzer', `Seekha hua **jodo**.`, `CSV jaisa data padho.|Galat rows sambhalo.|Category-wise total.|Functions me baanto.|Aage: file, charts, tests, GitHub README.`, `
from collections import defaultdict

rows = ["food,120", "travel,80", "food,abc", "food,50"]

def analyze(lines):
    total, bad = defaultdict(int), 0
    for line in lines:
        try:
            cat, amt = line.split(",")
            total[cat] += int(amt)
        except ValueError:
            bad += 1
    return dict(total), bad

totals, bad = analyze(rows)
print(sorted(totals.items(), key=lambda p: -p[1]), "bad:", bad)
`, `Iske baad raasta chuno: **DSA** (patterns roz), **data** (SQL + pandas + statistics), **AI** (Gen AI, LLM and RAG course).`, `Saara code ek hi jagah likhna.`, `Galat row par program kyun nahi ruka?`, `try/except ne use gin kar chhod diya.`),
];
const num = (list) => list.map((t, i) => ({ i, ...t }));
module.exports = { basics: num(basics), advanced: num(advanced) };

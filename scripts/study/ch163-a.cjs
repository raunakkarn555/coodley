// Unit 11 · Stage 11.3 — concurrency, regex, FastAPI aur Django.
const P = (slug, title, hook, pts, src, deep, mistake, q, a) => ({ slug: `py-${slug}`, title, icon: 'layers', hook, points: pts.split('|'), deep: [['Gehrai se samjho', deep]], code: { demo: false, src: src.trim(), note: 'Ise file.py me likh kar chalao. Web wale demos test client se chalte hain, server start karne ki zaroorat nahi.' }, mistakes: [mistake], quiz: [{ q, a }], recap: pts.split('|')[0], can: [`${title.split(' — ')[0]}: khud code likh kar use kar sakte ho.`] });

module.exports = [
P('threads-basics', 'Multithreading — thread kya hai, start aur join', `Ek rasoiya daal chadha kar **intezaar ke beech** sabzi kaat leta hai.`, `**Thread** ek program ke andar chalne wala kaam.|Threads memory **share** karte hain.|[[start()]] shuru, [[join()]] khatam hone tak ruko.|**I/O** wale kaam (network, file, sleep) me fayda.|Chalne ka kram pakka nahi.`, `
import threading, time

results = {}

def download(name):
    time.sleep(0.2)            # network ki jagah
    results[name] = "done"

start = time.perf_counter()
threads = [threading.Thread(target=download, args=(n,)) for n in "abc"]
for t in threads: t.start()
for t in threads: t.join()
print(sorted(results), time.perf_counter() - start < 0.5)
`, `Ek ke baad ek karte to lagbhag 0.6 s lagta; saath me intezaar hone se lagbhag 0.2 s. **Concurrency** matlab kai kaam aage badhna; **parallelism** matlab sach me ek hi pal me chalna.`, `[[target=download("a")]] likhna; function turant chal jata hai.`, `join kyun?`, `Result istemal karne se pehle thread khatam ho.`),
P('threads-lock-pool', 'Race condition, Lock, GIL aur ThreadPoolExecutor', `Do log **ek hi khaate** me ek saath likhen to hisaab bigadta hai.`, `**Race condition:** shared data par ek saath badlaav.|[[with lock:]] ek baar me ek thread.|[[ThreadPoolExecutor]] threads sambhalta hai.|Standard CPython me **GIL** ek samay ek thread ka Python code chalata hai.|GIL ke hote hue bhi Lock zaroori ho sakta hai.`, `
import threading
from concurrent.futures import ThreadPoolExecutor

count = 0
lock = threading.Lock()

def add(_):
    global count
    for i in range(1000):
        with lock:
            count += 1

with ThreadPoolExecutor(max_workers=4) as pool:
    list(pool.map(add, range(4)))
    print(list(pool.map(len, ["ai", "data"])))
print(count)
`, `[[count += 1]] padhna, jodna aur likhna hai; beech me doosra thread aa sakta hai. Do locks ulte kram me lene se **deadlock** hota hai. Python ke free-threaded builds alag hain; unme bhi shared data ko lock se bachao.`, `Bina lock shared data badalna.`, `GIL se CPU wala pure Python code threads se tez?`, `Standard CPython me aam taur par nahi.`),
P('multiprocessing', 'Multiprocessing — kai CPU cores ka use', `Ek rasoi me bheed ke bajay **alag-alag rasoi**.`, `**Process** ki apni memory aur apna interpreter.|**CPU-bound** kaam (bhaari hisaab) ke liye.|[[ProcessPoolExecutor]] aasan tareeka.|[[if __name__ == "__main__":]] zaroori.|Data bhejne ka kharch hota hai.`, `
from concurrent.futures import ProcessPoolExecutor

def is_prime(n):
    return n > 1 and all(n % d for d in range(2, int(n ** 0.5) + 1))

def main():
    nums = [101, 102, 103, 104]
    with ProcessPoolExecutor(max_workers=2) as pool:
        print(list(pool.map(is_prime, nums)))

if __name__ == "__main__":
    main()
`, `Chhote kaam me process banane ka kharch fayde se bada ho sakta hai, isliye napo. **Niyam:** bahut intezaar → threads ya asyncio; bhaari Python hisaab → processes.`, `Guard bhoolna; Windows/macOS par error.`, `Global variable processes me share hota hai?`, `Nahi, har process ki apni copy.`),
P('processes-queue', 'Processes ke beech baat — Queue', `Do alag kamron ke beech **chitthi ka dabba**.`, `[[multiprocessing.Process]] khud process banao.|[[Queue]] se data bhejo aur lo.|[[join()]] se khatam hone do.|Pehle queue se padho, phir join.|Bheja gaya object **copy** hota hai.`, `
from multiprocessing import Process, Queue

def worker(nums, out):
    out.put(sum(n * n for n in nums))

if __name__ == "__main__":
    out = Queue()
    ps = [Process(target=worker, args=(part, out)) for part in ([1, 2], [3, 4])]
    for p in ps: p.start()
    total = out.get() + out.get()
    for p in ps: p.join()
    print(total)
`, `Results kisi bhi kram me aa sakte hain; jodne me fark nahi padta. Kram chahiye to [[pool.map]] use karo.`, `Bada data queue me bhejte hue join pehle karna.`, `Queue kis kaam ki?`, `Processes ke beech surakshit data bhejne ke liye.`),
P('regex-basics', 'Regex — text me pattern dhoondhna', `"10 ank wala number dhoondho" — **shakal** se khojna.`, `[[import re]].|[[\\d]] ank, [[\\w]] akshar/ank, [[\\s]] space.|[[+]] ek ya zyada, [[*]] zero ya zyada, [[?]] optional.|[[search]] pehla, [[findall]] sab.|Raw string [[r"..."]] likho.`, `
import re

text = "Order 45 aur 120 rupaye, id A7"
print(re.findall(r"\\d+", text))
m = re.search(r"\\d+ rupaye", text)
print(m.group() if m else None)
print(re.findall(r"\\b[A-Z]\\d\\b", text))
`, `[[.]] koi bhi akshar hai (nayi line chhod kar); asli dot ke liye [[\\.]]. [[search]] na mile to None deta hai, isliye pehle check karo.`, `None par [[.group()]] bulana.`, `[[\\d{3}]] ka matlab?`, `Theek 3 ank.`),
P('regex-groups', 'Regex groups, validation aur replace', `Pattern ke **hisse alag** nikaalo.`, `[[( )]] group banata hai.|[[(?P<naam>...)]] naam wala group.|[[fullmatch]] poora text jaanchta hai.|[[sub]] badalta hai.|[[compile]] se pattern dobara use.`, `
import re

m = re.search(r"(?P<d>\\d{2})-(?P<m>\\d{2})-(?P<y>\\d{4})", "DOB: 05-09-2004")
print(m["y"], m["m"])
mobile = re.compile(r"[6-9]\\d{9}")
print(bool(mobile.fullmatch("9876543210")), bool(mobile.fullmatch("12345")))
print(re.sub(r"\\s+", " ", "bahut    saari   space"))
`, `Regex sirf **shakal** jaanchta hai, sach nahi: 99-99-2004 bhi pattern me fit hai. Tarikh ke liye [[datetime]], email ke liye confirmation mail. Jatil pattern ek user input par bahut slow ho sakta hai; lambai ki seema rakho.`, `Validation me [[search]] use karna.`, `match aur fullmatch?`, `match shuru se; fullmatch poora text.`),
P('fastapi-first', 'FastAPI — pehli API', `**Waiter:** order le kar rasoi se jawab laata hai.`, `[[pip install "fastapi[standard]"]].|[[app = FastAPI()]].|[[@app.get("/")]] route.|Chalao: [[fastapi dev main.py]].|[[/docs]] par apne aap documentation.`, `
from fastapi import FastAPI
from fastapi.testclient import TestClient

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Namaste"}

client = TestClient(app)
r = client.get("/")
print(r.status_code, r.json())
`, `API data (aam taur par JSON) deti hai jise website ya app istemal karte hain. **GET** padhne, **POST** banane, **PUT/PATCH** badalne, **DELETE** hatane ke liye.`, `Apni file ka naam fastapi.py rakhna.`, `200 ka matlab?`, `Request safal.`),
P('fastapi-params', 'FastAPI — path, query parameters aur errors', `Dukaan me **shelf number** (path) aur **filter** (query).`, `[[/items/{item_id}]] path parameter.|Baaki arguments query parameter.|Type hint se apne aap validation.|Galat type par **422**.|Na mile to [[HTTPException(404)]].`, `
from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient

app = FastAPI()
items = {1: "pen", 2: "book"}

@app.get("/items/{item_id}")
def get_item(item_id: int, upper: bool = False):
    if item_id not in items:
        raise HTTPException(404, "item nahi mila")
    name = items[item_id]
    return {"name": name.upper() if upper else name}

c = TestClient(app)
for url in ["/items/1?upper=true", "/items/9", "/items/abc"]:
    r = c.get(url)
    print(r.status_code, r.json() if r.status_code != 422 else "invalid")
`, `Validation code likhe bina type hints se ho jata hai. Error me andar ki jankari (stack trace, password) mat bhejo.`, `Galti par bhi 200 bhejna.`, `404 aur 422?`, `404 nahi mila; 422 input galat.`),
P('fastapi-crud', 'FastAPI — Pydantic, POST aur SQLite CRUD', `Form bharne se pehle **jaanch**, phir register me likhna.`, `[[BaseModel]] request ka dhaancha.|[[Field]] se seema lagao.|POST par **201**.|SQL me [[?]] placeholders.|Data database me rakho, variable me nahi.`, `
import sqlite3
from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field

app = FastAPI()
db = sqlite3.connect(":memory:", check_same_thread=False)   # sirf demo
db.execute("CREATE TABLE notes (id INTEGER PRIMARY KEY, text TEXT)")

class Note(BaseModel):
    text: str = Field(min_length=1, max_length=200)

@app.post("/notes", status_code=201)
def create(note: Note):
    cur = db.execute("INSERT INTO notes (text) VALUES (?)", (note.text,))
    db.commit()
    return {"id": cur.lastrowid, "text": note.text}

@app.get("/notes")
def list_notes():
    return [r[0] for r in db.execute("SELECT text FROM notes")]

c = TestClient(app)
print(c.post("/notes", json={"text": "padhai"}).status_code)
print(c.post("/notes", json={"text": ""}).status_code)
print(c.get("/notes").json())
`, `SQL string me user input jodna **SQL injection** deta hai; placeholders use karo. Ek shared connection sirf demo ke liye hai; asli app me har request ka apna connection/session aur login bhi chahiye.`, `f-string se SQL banana.`, `Khali text par status?`, `422.`),
P('django-start', 'Django — project, app aur request ka safar', `Django **furnished flat** hai: admin, database, login pehle se.`, `[[pip install django]].|[[django-admin startproject mysite]].|[[python manage.py startapp blog]] aur INSTALLED_APPS me jodo.|[[urls.py]] URL ko **view** se jodta hai.|[[python manage.py runserver]].`, `
import django
from django.conf import settings
settings.configure(ROOT_URLCONF=__name__, SECRET_KEY="demo-only", ALLOWED_HOSTS=["testserver"])
django.setup()

from django.http import HttpResponse
from django.urls import path
from django.test import Client

def home(request, name):
    return HttpResponse(f"Namaste {name}", content_type="text/plain")

urlpatterns = [path("hello/<str:name>/", home)]

r = Client().get("/hello/asha/")
print(r.status_code, r.content.decode())
`, `Rasta: browser → URL → view → (model) → template → response. Ye demo seekhne ke liye ek file me hai; asli project upar wale commands se banta hai. **FastAPI** chhoti/API-first seva ke liye; **Django** poori website ke liye achha chunav.`, `SECRET_KEY GitHub par daalna.`, `View kya karta hai?`, `Request le kar response deta hai.`),
P('django-models', 'Django models, ORM aur migrations', `Python class likho, **table ban jaye**.`, `Model class = table, field = column.|[[makemigrations]] badlaav likhta hai.|[[migrate]] database par lagata hai.|[[objects.create/filter/get]] se ORM.|[[createsuperuser]] aur [[admin.site.register]] se admin panel.`, `
import django
from django.conf import settings
settings.configure(DATABASES={"default": {"ENGINE": "django.db.backends.sqlite3", "NAME": ":memory:"}})
django.setup()

from django.db import connection, models

class Post(models.Model):
    title = models.CharField(max_length=100)
    views = models.IntegerField(default=0)

    class Meta:
        app_label = "blog"

with connection.schema_editor() as s:     # asli project me: migrate
    s.create_model(Post)

Post.objects.create(title="Python", views=5)
Post.objects.create(title="Django", views=9)
print([p.title for p in Post.objects.filter(views__gt=6)])
print(Post.objects.order_by("-views").first().title)
`, `ORM Python ko SQL me badalta hai, phir bhi SQL samajhna zaroori hai. Loop me har row ke liye nayi query (N+1) se bacho: [[select_related]] / [[prefetch_related]].`, `Migration banaye bina model badalna.`, `migrate kya karta hai?`, `Database schema update.`),
P('django-templates-forms', 'Django templates, forms aur CSRF', `Template **khali form wali chitthi** hai; data bharo aur bhejo.`, `[[{{ var }}]] value, [[{% for %}]] loop.|Output apne aap **escape** hota hai.|[[forms.Form]] validation deta hai.|[[is_valid()]] ke baad [[cleaned_data]].|POST form me [[{% csrf_token %}]].`, `
import django
from django.conf import settings
settings.configure(TEMPLATES=[{"BACKEND": "django.template.backends.django.DjangoTemplates"}])
django.setup()

from django import forms
from django.template import Context, Template

t = Template("{% for n in names %}<li>{{ n }}</li>{% endfor %}")
print(t.render(Context({"names": ["Asha", "<script>"]})))

class Signup(forms.Form):
    name = forms.CharField(max_length=20)
    age = forms.IntegerField(min_value=13)

f = Signup({"name": "Ravi", "age": "10"})
print(f.is_valid(), list(f.errors))
`, `Escaping XSS se bachata hai; bharosa na ho to [[|safe]] mat lagao. CSRF token doosri site se chupke form submit hone se bachata hai.`, `[[is_valid()]] ke bina data use karna.`, `Errors kahan milte hain?`, `form.errors me.`),
P('web-deploy-project', 'Web project ko surakshit deploy karna', `Ghar ka darwaza **band karke** bahar jao.`, `Secrets environment variables me.|Django me [[DEBUG=False]] aur [[ALLOWED_HOSTS]].|HTTPS, login aur permission check.|Production server use karo, dev server nahi.|Tests aur logs rakho.|**Project:** Notes API (FastAPI) ya blog (Django).`, `
import os

def check(env):
    problems = []
    if env.get("DEBUG", "false").lower() == "true":
        problems.append("DEBUG on hai")
    if len(env.get("SECRET_KEY", "")) < 32:
        problems.append("SECRET_KEY chhoti ya gayab")
    return problems or ["ok"]

print(check({"DEBUG": "true"}))
print(check({"SECRET_KEY": os.urandom(32).hex()}))
`, `Django me [[python manage.py check --deploy]] chalao. Server: Django ke liye gunicorn jaisa WSGI server; FastAPI ke liye [[fastapi run]] (Uvicorn). Ye list shuruaat hai, poori security nahi.`, `Debug mode live chhodna.`, `Secret kahan rakhein?`, `Code ke bahar environment me.`),
].map((t, i) => ({ i, ...t }));

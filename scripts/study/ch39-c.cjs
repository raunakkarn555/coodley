// Stage 3.1 · Chapter c3-1-1 · topics 8-11
module.exports = [
{ i:8, slug:'aggregate-functions-count-sum-avg-min-max-string-agg-array-agg', icon:'calc', title:'Aggregate functions — COUNT(*), COUNT(col), SUM, AVG, MAX, MIN, STRING_AGG, ARRAY_AGG',
  hook:`Dukaan band hone par **galla ginte** ho: "kitne bill, kul kitna paisa, sabse bada bill, average kitna". **Aggregate function** ek **poori table (ya group) ko ek hi value me** sametta hai. Sabse badi galti: **NULL ke saath COUNT/AVG ka hisaab**. Asli PostgreSQL 16.15 par 8 users (ek ki age NULL) par sab chala kar dekha.`,
  points:[
    `**Aggregate kya:** bahut rows ko **ek value** me badalta. [[select count(*), sum(age), avg(age), min(age), max(age) from users]]. Bina GROUP BY ke **poori table ek group** maani jaati hai aur **result me ek hi row** aati hai.`,
    `**COUNT(*) vs COUNT(col):** [[count(*)]] **saari rows** ginta (NULL wali bhi). [[count(age)]] **sirf jinki age NULL nahi.** **Asli me:** 8 users me [[count(*)]] = **8**, [[count(age)]] = **7** (Sana ki age NULL). **Yaad:** **COUNT(col) NULL ko chhod deta hai.**`,
    `**SUM, AVG, MIN, MAX NULL ko skip karte hain.** **Asli me:** [[sum(age)]] = **208**, [[avg(age)]] = **29.7142857142857143** (208 / **7**, 8 nahi!), [[min]] = **22**, [[max]] = **40**. **Agar NULL ko 0 maanna ho** to [[avg(coalesce(age, 0))]] likho (**tab 208 / 8 = 26**). Kaunsa sahi? **Business sawal par.** Chup-chaap NULL skip hone se **galat average** aa sakta.`,
    `**Khaali table / koi row nahi:** [[count(*)]] = **0**, par [[sum(...)]] aur [[avg(...)]] = **NULL** (0 nahi). **Asli me:** koi match nahi to [[sum(amount)]] **NULL** aaya; [[coalesce(sum(amount), 0)]] se **0.** **Report me "NULL" dikhana kharab:** hamesha [[coalesce]] lagao.`,
    `**Round karna:** [[round(avg(age), 2)]] = **29.71**. **Dhyan:** integer column ka [[avg]] **numeric** deta (decimal sahi), par **integer / integer** (jaise [[sum(a) / count(*)]]) **integer division** karta (**fractional hissa gayab**); [[::numeric]] cast ya [[avg]] use karo.`,
    `**STRING_AGG:** group ki values ko **ek text me jodo**: [[string_agg(name, ', ' order by name)]]. **Asli me Pune** ke liye **"Asha, Dev, Meera"**. **[[order by]] andar likho** warna **order tay nahi**. **Kaam:** "ek user ke saare tags ek cell me".`,
    `**ARRAY_AGG:** values ka **array**: [[array_agg(name order by name)]] -> **Delhi {Ravi,Sana}**, **Mumbai {Isha,Kabir}**, **Pune {Asha,Dev,Meera}**, **NULL wale city ka {Om}** (NULL bhi ek group banta). **Fayda:** **ek query me parent + uski bachchon ki list** (API me seedha JSON jaisa). **Dhyan:** array_agg me **NULL values bhi aati**; hatane ko [[filter (where x is not null)]].`,
    `**FILTER (kaam ki cheez):** [[count(*) filter (where status = 'paid')]] -> **9**, [[count(*) filter (where status <> 'paid')]] -> **3**, [[sum(amount) filter (where status = 'paid')]] -> **10491**. **Ek hi query me kai shartein**; purana tareeka [[sum(case when ... then amount end)]] (**dono chalte**, FILTER **saaf**).`,
    `**DISTINCT ke saath:** [[count(distinct city)]] = **3** (NULL nahi ginta). **Aggregate ko WHERE me nahi laga sakte** (**HAVING** me, aage). **Aggregate ke andar aggregate** nahi ([[sum(count(*))]] error; **window ya subquery** se).`,
    `**Galtiyan:** (1) **count(*) aur count(col) ko ek maan lena.** (2) **AVG me NULL ka dhyan nahi.** (3) **SUM ko khaali par NULL milna, 0 ki ummeed.** (4) **Integer division.** (5) **string_agg/array_agg me ORDER BY na dena.** (6) **WHERE me aggregate.** (7) **Join ke baad count (fan-out) se gunita ginti** (aage joins).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15), 8 users (Sana ki age NULL)
select count(*) as all_rows, count(age) as with_age,
       sum(age), avg(age), round(avg(age),2) as avg2, min(age), max(age) from users;
--  8 | 7 | 208 | 29.7142857142857143 | 29.71 | 22 | 40

select sum(amount) as s, coalesce(sum(amount), 0) as s0 from orders where status = 'koi-nahi';
--  NULL | 0      <- koi row nahi to SUM NULL, coalesce se 0

select city, string_agg(name, ', ' order by name) as names, array_agg(name order by name) as arr
from users group by city order by city;
--  Delhi {Ravi,Sana} | Mumbai {Isha,Kabir} | Pune "Asha, Dev, Meera" | NULL {Om}

select count(*) filter (where status = 'paid')  as paid,
       count(*) filter (where status <> 'paid') as other,
       sum(amount) filter (where status = 'paid') as paid_total
from orders;                                   --  9 | 3 | 10491

select count(distinct city) from users;        --  3 (NULL nahi ginta)`, note:`Saare aankde asli PostgreSQL 16.15 par chale (8 users, 12 orders). Lekin NULL wali age ka AVG chhodna ek business faisla hai: apne sawal ke hisaab se tay karo.`},
  mistakes:[
    `**count(*) aur count(col) barabar samajhna.** NULL wali rows count(col) me nahi aati (8 ke bajay 7); jo ginna hai wahi likho.`,
    `**AVG me NULL ka asar na dekhna.** Average sirf non-NULL par banta (208/7); agar NULL ko 0 maanna hai to coalesce karo, aur report me bata do.`],
  quiz:[
    {q:`Khaali result par SUM aur COUNT kya dete?`, a:`**COUNT(*) = 0**, par **SUM = NULL** (0 nahi). Report me [[coalesce(sum(x), 0)]] lagao. Asli me koi row nahi par SUM NULL aaya.`},
    {q:`Ek hi query me paid aur non-paid ki ginti kaise?`, a:`**FILTER:** [[count(*) filter (where status = 'paid')]] aur doosra bina paid. Asli me **9 aur 3**; purana tareeka sum(case when ...) bhi chalta.`}],
  recap:`count(*) saari rows, count(col) non-NULL. SUM/AVG/MIN/MAX NULL skip. Khaali par SUM NULL, coalesce. avg ka numeric aur integer division. string_agg/array_agg ORDER BY ke saath. FILTER se conditional aggregate. count(distinct).`,
  can:[`COUNT(*), COUNT(col), SUM, AVG ko NULL ke asar samajhkar sahi chuna sakte ho.`, `STRING_AGG, ARRAY_AGG aur FILTER se ek query me report ke aankde nikaal sakte ho.`]},

{ i:9, slug:'group-by-and-having', icon:'layers', title:'GROUP BY — aggregate per group, HAVING filters groups after aggregation',
  hook:`Pichhle topic me **poori table ka ek hi jawab** mila. Par asli sawal hote: "**har sheher me kitne user**", "**har user ne kul kitna kharcha**", "**har hafte ki kamai**". Ye **GROUP BY** hai: rows ko **dibbon (groups)** me baanto, har dibbe par aggregate chalao. Aur **HAVING** wo hai jo **dibbon ko chhaant** ta hai. Sabse zyada poochha jaane wala fark: **WHERE vs HAVING**.`,
  points:[
    `**GROUP BY kaise sochein:** jaise **register ke bills ko sheher ke hisaab se alag dhero me rakh do**, phir har dhere ko **gino/jodo.** [[select status, count(*), sum(amount) from orders group by status]]. **Asli me:** **paid 9 / 10491**, **created 2 / 998**, **refunded 1 / 499.**`,
    `**Sunehra niyam:** **SELECT me jo bhi column hai wo ya to GROUP BY me ho, ya kisi aggregate ke andar.** **Asli me:** [[select name, count(*) from users group by city]] -> **ERROR: column "users.name" must appear in the GROUP BY clause or be used in an aggregate function.** Kyunki ek city me **kai naam**, database ko nahi pata **kaunsa dikhaye.** **Theek:** [[string_agg(name, ', ')]] ya [[name]] ko bhi group me daalo.`,
    `**Kai column se group:** [[group by user_id, status]] -> **har (user, status) jodi** ka dibba. **Group ki ginti = alag-alag combinations ki ginti.** [[group by 1, 2]] (**SELECT ka position**) chalta par **padhne me kharab**, naam likho.`,
    `**HAVING = groups par filter:** [[select user_id, sum(amount) from orders where status = 'paid' group by user_id having sum(amount) >= 1500]]. **Asli me:** **user 4 = 3497, user 2 = 1999, user 7 = 1999, user 1 = 1997.** **Aggregate ki shart sirf HAVING me** (WHERE me nahi: **WHERE group banne se pehle chalta**).`,
    `**Query ka asli chalne ka order (yaad karo):** **FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT.** Isi se: **WHERE** me **column ke alias ya aggregate nahi** chalte; **ORDER BY** me **SELECT ke alias chalte**. **Interview ka pasandida sawal.**`,
    `**WHERE vs HAVING (kab kaun):** **row ki shart** (status = 'paid', date range) -> **WHERE** (**pehle hi rows ghata deta, tez**, index bhi use ho sakta). **Group ki shart** (sum >= 1500, count > 1) -> **HAVING.** **Kabhi bhi row wali shart HAVING me mat daalo** (kaam zyada, par result wahi): pehle ghatao phir group karo.`,
    `**NULL ka apna group:** **asli me** [[group by city]] me **NULL wali city (Om) ka alag dibba** banaya (ginti 1). **Gina nahi jaata** aisa nahi hota, par **dikhta "khaali" jaisa**; [[coalesce(city, 'unknown')]] se naam do.`,
    `**Tarikh ke hisaab se group:** [[date_trunc('week', ordered_on)]] se **hafte ka shuruaati din** milta: **paid sum** -> **2026-09-28 = 1498**, **2026-10-05 = 6495**, **2026-10-12 = 2498.** **Din/mahina/saal:** [[date_trunc('day'|'month'|'year', ...)]]. **Dhyan:** **timestamptz ho to timezone** ([[at time zone 'Asia/Kolkata']]) pehle lagao, warna **raat 11 baje ka order agle din** ban sakta. **Asli me:** [[group by ordered_on having count(*) > 1]] se **2026-10-03 aur 2026-10-07** mile.`,
    `**Join ke saath dhyan (fan-out):** **orders ko items se join** karke [[sum(orders.amount)]] karoge to **har order uske items ki ginti jitni baar** jud jaata, **sum badh jaata.** **Hal:** **pehle alag subquery/CTE me aggregate** (ek row per order) phir join. **Asli me** orders (kul **11988**) ko jab doosri table se **kai-kai row** wale join ke baad jodte, to har order jitni baar dikhta utni baar jud jaata aur **total 11988 se zyada** aata (asli me orders ko users se **city par** jod diya to sum **27970** aaya, kyunki har order apne sheher ke sab users se jud gaya).`,
    `**GROUPING SETS / ROLLUP / CUBE (aage ke liye):** [[group by rollup (city, status)]] **subtotal + grand total** ek saath deta. **Report ke kaam ka**, par pehle simple GROUP BY pakka karo. **Version:** PostgreSQL me ye purane samay se hain (**verify karo** apne server par).`,
    `**Galtiyan:** (1) **SELECT me aisa column jo na group me na aggregate me.** (2) **Aggregate WHERE me.** (3) **Row ki shart HAVING me.** (4) **GROUP BY 1,2 se galat column dikhna.** (5) **NULL group ko na pehchanna.** (6) **Timezone bina date_trunc.** (7) **Join ke baad sum (fan-out).** (8) **Index na hone par bade group-by ka dheema hona** (aage: indexes aur EXPLAIN).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15), 12 orders
select status, count(*) as n, sum(amount) as total from orders group by status order by total desc;
--  paid 9 | 10491 ;  created 2 | 998 ;  refunded 1 | 499

-- galti: SELECT me name, par group me sirf city
select name, count(*) from users group by city;
--  ERROR: column "users.name" must appear in the GROUP BY clause or be used in an aggregate function

-- theek: har city ke naam jod do
select city, count(*) as n, string_agg(name, ', ' order by name) as names from users group by city;

-- WHERE (row filter, pehle) + HAVING (group filter, baad me)
select user_id, count(*) as orders, sum(amount) as total
from orders
where status = 'paid'                -- pehle sirf paid rows
group by user_id
having sum(amount) >= 1500           -- phir bade groups
order by total desc;                 --  4:3497, 2:1999, 7:1999, 1:1997

-- hafte ke hisaab se paid kamai
select date_trunc('week', ordered_on)::date as week, sum(amount) as total
from orders where status = 'paid' group by 1 order by 1;
--  2026-09-28 1498 | 2026-10-05 6495 | 2026-10-12 2498

-- ek din me ek se zyada order
select ordered_on, count(*) from orders group by ordered_on having count(*) > 1;   --  2026-10-03, 2026-10-07`, note:`Sab output asli PostgreSQL 16.15 se hain. date_trunc ke din par timezone ka asar timestamptz columns me alag aa sakta hai: apne data par verify karo.`},
  mistakes:[
    `**SELECT me bina group wala column rakhna.** Database ko nahi pata ek dibbe ke kai naamon me se kaunsa dikhaye; error aata hai. Aggregate lagao ya column group me daalo.`,
    `**Row wali shart HAVING me likhna.** Result wahi aata par pehle sab rows group hoti hain, kaam badhta; row filter WHERE me, group filter HAVING me.`],
  quiz:[
    {q:`WHERE aur HAVING me farak?`, a:`**WHERE group banne se pehle rows chhaantta**, **HAVING group banne ke baad dibbon ko** (aggregate ki shart yahin). Asli me status = 'paid' WHERE me, sum(amount) >= 1500 HAVING me.`},
    {q:`GROUP BY city karke name select karna error kyu deta?`, a:`Ek city me **kai naam** hote hain, database ko nahi pata kaunsa dikhaye. Asli error: **column "users.name" must appear in the GROUP BY clause or be used in an aggregate function.** string_agg ya name ko group me do.`}],
  recap:`GROUP BY rows ko dibbon me baantta. SELECT ka har column group me ya aggregate me. HAVING group filter, WHERE row filter. Query ka order FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY. NULL ka alag group. date_trunc se hafta/mahina. Join ke baad sum me fan-out se bacho (pehle aggregate phir join).`,
  can:[`GROUP BY aur HAVING se har sheher/user/hafte ki report likh sakte ho.`, `WHERE aur HAVING ka fark aur query ke chalne ka order interview me samjha sakte ho.`]},

{ i:10, slug:'subqueries-correlated-exists-in-scalar', icon:'search', title:'Subqueries — correlated vs non-correlated, IN, EXISTS, scalar subquery',
  hook:`Kabhi ek sawal ka jawab **doosre sawal ke jawab par** tikta hai: "**un users ko dikhao jinhone paid order kiya**", "**jinki age average se zyada hai**". Ek **query ke andar doosri query** = **subquery**. Teen roop yaad rakhne: **IN, EXISTS, scalar**; aur ek **sabse khatarnak jaal:** **NOT IN me NULL.** Sab asli PostgreSQL par chala kar dekha.`,
  points:[
    `**Subquery kya:** **bracket me likhi chhoti query**, jo **kisi bade query ke WHERE/SELECT/FROM** me baithti. **Non-correlated:** **akeli chal sakti** (bahar wali par nirbhar nahi), **ek baar chalti.** **Correlated:** **bahar wali ki har row ki value** istemaal karti, **conceptually har row ke liye ek baar** (par PostgreSQL aksar isko **join jaisa optimize** kar leta).`,
    `**IN (non-correlated):** [[select name from users where id in (select user_id from orders where status = 'paid')]]. **Asli me:** **Asha, Dev, Isha, Kabir, Ravi.** **Padho:** "id in ke is list me hai". Subquery **ek hi column** deni chahiye.`,
    `**EXISTS (correlated):** [[select name from users u where exists (select 1 from orders o where o.user_id = u.id and o.amount >= 1999)]]. **Asli me:** **Isha, Kabir, Ravi.** **EXISTS sirf "koi bhi row mili ya nahi" dekhta**, kya mili usse matlab nahi (isliye [[select 1]]). **Pehli match par ruk jaata**, bade data par **tez.**`,
    `**NOT EXISTS vs NOT IN (bada jaal):** **NOT EXISTS:** [[where not exists (select 1 from orders o where o.user_id = u.id)]] -> **Om, Sana** (jinke orders hi nahi). **NOT IN:** agar **subquery me ek bhi NULL** ho to **poora NOT IN koi row nahi deta.** **Asli me:** [[where age not in (select age from users)]] -> **0 rows** (kyunki age me NULL hai). **Aadat:** **NOT IN ki jagah NOT EXISTS** (ya [[left join ... where x is null]]).`,
    `**Scalar subquery:** **ek row, ek column** wali, kisi **value ki jagah** baithti. [[where age > (select avg(age) from users)]] -> **Ravi, Kabir, Om** (avg **29.71** se bade). **SELECT me:** [[(select count(*) from orders o where o.user_id = u.id) as n]] -> **Asha 3, Kabir 3, Dev 2, Ravi 2, Isha 1, Meera 1, Om 0, Sana 0.** **Asli me jab 1 se zyada row aayi:** **ERROR: more than one row returned by a subquery used as an expression.**`,
    `**Correlated example:** "**apne sheher ke average se zyada age**": [[where age > (select avg(age) from users u2 where u2.city = u.city)]] -> **Dev, Kabir, Meera.** **Bahar ki row ki city andar** (alias **u** aur **u2** alag rakho). **"Har user ka sabse bada order"** bhi aise ban sakta par **window function behtar** (aage).`,
    `**FROM me subquery (derived table):** [[select ... from (select user_id, sum(amount) t from orders group by user_id) x where x.t > 1000]]. **Alias zaruri** (x). **Jab ye lamba ho jaaye** to **CTE** (agla topic) saaf padhta.`,
    `**Kab kaun:** **"hai ya nahi"** -> **EXISTS** (tez, NULL se surakshit). **Chhoti fixed list** -> **IN.** **Ek value chahiye** (avg, max) -> **scalar.** **Dono taraf se data chahiye** -> **JOIN** (subquery se column nahi milta). **Dhyan:** **IN (subquery)** me duplicates se **farak nahi** padta (semi-join), par **JOIN** me **duplicate rows** aa sakti.`,
    `**ANY / ALL:** [[age > any (select age from ...)]] (kisi ek se bada), [[age > all (...)]] (sabse bada). **Padhne me kathin**, aksar **max/min ya EXISTS** saaf hote. **Performance:** **bade table par correlated scalar subquery SELECT me** (har row ke liye) **dheema** ho sakta; **join + group by** ya **lateral** (aage) try karo, **EXPLAIN dekho** (verify karo apne data par).`,
    `**Galtiyan:** (1) **NOT IN me NULL.** (2) **Scalar subquery se kai row aana.** (3) **Correlated me alias gadbad (u aur u2).** (4) **FROM subquery ka alias bhoolna.** (5) **EXISTS me bekaar select * / zaruri column ka bharam.** (6) **Har cheez subquery se karna jab join saaf hota.** (7) **Bade table par SELECT ke andar correlated subquery.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
-- IN : paid order wale users
select name from users where id in (select user_id from orders where status='paid') order by name;
--  Asha, Dev, Isha, Kabir, Ravi

-- EXISTS (correlated): 1999+ ka order
select name from users u
where exists (select 1 from orders o where o.user_id = u.id and o.amount >= 1999) order by name;   --  Isha, Kabir, Ravi

-- NOT EXISTS : jinka koi order nahi
select name from users u where not exists (select 1 from orders o where o.user_id = u.id);   --  Om, Sana

-- NOT IN ka jaal: subquery me NULL -> koi row nahi
select name from users where age not in (select age from users);   --  0 rows  (age me NULL hai)

-- scalar : avg se bade
select name from users where age > (select avg(age) from users);   --  Ravi, Kabir, Om

-- scalar subquery SELECT me : har user ke orders
select name, (select count(*) from orders o where o.user_id = u.id) as n from users u order by n desc, name;

-- correlated : apne sheher ke average se bade
select name from users u where age > (select avg(age) from users u2 where u2.city = u.city);   --  Dev, Kabir, Meera

-- galti: scalar subquery se kai row
select name, (select amount from orders o where o.user_id = u.id) from users u;
--  ERROR: more than one row returned by a subquery used as an expression`, note:`Sab output asli PostgreSQL 16.15 par chale (8 users, 12 orders). EXISTS aur join ka planner kaise optimize karta, ye data aur version par nirbhar hai: EXPLAIN se verify karo.`},
  mistakes:[
    `**NOT IN ke subquery me NULL aane dena.** Poora NOT IN koi row nahi deta (asli me 0 rows). NOT EXISTS ya left join ... where x is null use karo.`,
    `**Scalar subquery se ek se zyada row aana.** Error aata hai; limit 1, aggregate (max/count), ya join lagao.`],
  quiz:[
    {q:`NOT IN aur NOT EXISTS me bada fark kya?`, a:`Subquery me **NULL** ho to **NOT IN koi row nahi deta** (asli me age not in (select age ...) -> 0 rows); **NOT EXISTS NULL se surakshit.** Isliye NOT EXISTS prefer.`},
    {q:`Correlated aur non-correlated subquery me fark?`, a:`**Non-correlated** akeli chal sakti, **ek baar.** **Correlated** bahar ki row ki value (u.id) use karti, har row ke liye. Asli me EXISTS wali correlated thi, avg wali non-correlated.`}],
  recap:`Subquery: bracket me query. IN list ke liye, EXISTS hai-ya-nahi ke liye, scalar ek value ke liye (kai row aaye to error). NOT IN me NULL jaal, NOT EXISTS lo. Correlated bahar ki row use karti. FROM me derived table ko alias. Join se kab behtar.`,
  can:[`IN, EXISTS aur scalar subquery sahi jagah laga sakte ho.`, `NOT IN ke NULL wale jaal se bach kar NOT EXISTS ya left join anti-join likh sakte ho.`]},

{ i:11, slug:'ctes-with-clause-recursive-hierarchies', icon:'branch', title:'CTEs — WITH clause, named subqueries, recursive CTEs for hierarchies',
  hook:`Lambi query me subquery ke andar subquery ke andar subquery... **padhna mushkil.** **CTE (Common Table Expression)** ek **naam wali chhoti query** hai: pehle likho [[WITH naam AS (...)]], phir **us naam ko table ki tarah** use karo. Jaise **rasoi me pehle sabzi kaat ke alag katori me rakh lo**, phir pakate waqt uthao. Aur **recursive CTE** se **boss-ke-neeche-boss ka poora ped** (org chart, category tree) ek query me niklata hai. Asli me chala kar dekha, saath me **infinite loop ka khatra** bhi.`,
  points:[
    `**CTE kya:** [[with paid_totals as (select user_id, sum(amount) t from orders where status = 'paid' group by user_id) select u.name, p.t from paid_totals p join users u on u.id = p.user_id where p.t > 1900]]. **Asli me:** **Kabir 3497, Ravi 1999, Isha 1999.** **Fayda:** **upar se neeche padhne layak** (step-by-step), **ek hi CTE ko kai baar** use kar sakte. **Sirf us ek statement tak** zinda.`,
    `**Kai CTE ek saath:** [[with a as (...), b as (... from a ...) select ...]]. **Pichhla CTE agle me** dikhta. **Soch:** **step 1 (filter), step 2 (aggregate), step 3 (join)** jaise pipeline. **Naam achhe rakho** (paid_totals, active_users), **a/b/c nahi.**`,
    `**CTE vs subquery vs view:** **subquery** = anonymous, ek jagah. **CTE** = naam wala, **ek statement me.** **View** = **database me save** naam wali query (kai statements ke liye). **Temp table** = **asli table jaisi** (index lag sakta, kai statements). **Kab:** **padhne ki saafai** -> CTE; **baar-baar alag queries me** -> view; **bahut bada beech ka result, jise index chahiye** -> temp table.`,
    `**MATERIALIZED / NOT MATERIALIZED (PostgreSQL 12+):** purane version me **CTE ek "optimization fence"** thi (**ek baar chalke result rakh leti**, bahar ki shart andar nahi jaati). **Ab:** **ek baar use hui side-effect-free CTE inline** ho jaati. **Zabardasti:** [[with x as materialized (...)]] ya [[as not materialized]]. **Asli me [[as materialized]] chala.** **Fark kab:** **mehnge CTE ko kai baar use** karo to materialized behtar; **bahar ki shart se index use** chahiye to not materialized. **Verify karo EXPLAIN se.**`,
    `**Data badalne wali CTE (writable):** [[with moved as (delete from orders where status = 'created' returning *) insert into orders_archive (...) select ... from moved]]. **Ek statement me delete + archive** (atomic). **Dhyan:** **WITH me INSERT/UPDATE/DELETE** chalte aur [[returning]] se agle step ko data milta. **Archive/queue pick** me kaam ka.`,
    `**Recursive CTE (ped ke liye):** **do hisse, [[union all]] se jude:** (1) **anchor** (shuruaat ki row), (2) **recursive** (jo **khud CTE ke naam** se agli rows nikaale). **Rukta tab** jab **naya hissa khaali** ho. **Sabse chhota udaharan:** [[with recursive n(i) as (select 1 union all select i + 1 from n where i < 5) select sum(i) from n]] -> **15** (1+2+3+4+5).`,
    `**Org chart (asli me):** [[emp (id, name, boss_id)]] me **CEO ka boss_id NULL**. [[with recursive tree as (select id, name, boss_id, name::text as path from emp where boss_id is null union all select e.id, e.name, e.boss_id, tree.path || ' > ' || e.name from emp e join tree on e.boss_id = tree.id) select path from tree order by path]]. **Asli me 6 line:** **CEO**, **CEO > VP Eng**, **CEO > VP Eng > Dev A**, **CEO > VP Eng > Dev A > Intern**, **CEO > VP Eng > Dev B**, **CEO > VP Sales.** **Kaam:** **comment replies**, **category/sub-category**, **folder tree**, **referral chain.**`,
    `**Infinite loop ka khatra:** agar data me **chakkar** ho (A ka boss B, B ka boss A) to recursion **kabhi khatam nahi** hoti. **Asli me CEO ka boss_id** ko neeche wale par dekar chakkar banaya; **depth cap** ([[where d < 8]]) ke bina **chalta hi rehta**, cap ke saath [[count]] = **12** (ek hi log baar-baar). **Bachav:** (1) **depth column + cap**, (2) **visited ids ka array** ([[path_ids || e.id]], [[where not e.id = any(path_ids)]]), (3) **PostgreSQL 14+ ka [[CYCLE id SET is_cycle USING path]]** (**verify karo**), (4) [[limit]] **safety net** (asli me infinite CTE ke saath [[limit 3]] **chal gayi** kyunki PostgreSQL aage nahi badhta jab limit poori).`,
    `**Recursive ki dusri baatein:** **ORDER BY** ped ke order ke liye **path column** par. **Neeche se upar** (ek bachche ke saare maalik) bhi: **anchor = wo bachcha**, **recursive me boss_id ko id se jodo.** **Bade ped par index:** **boss_id par index** zaruri warna har level par poori table scan.`,
    `**Galtiyan:** (1) **CTE ko "performance trick" maan lena** (aksar inline hoti). (2) **Recursive me depth cap/cycle guard nahi.** (3) **UNION ki jagah UNION ALL ya ulta** (UNION duplicates hatata: **cycle me kuch bachav**, par **dheema**). (4) **boss_id par index nahi.** (5) **CTE ko doosre statement me use karne ki koshish** (sirf ek statement). (6) **a, b, c jaise naam.** (7) **Writable CTE me order ki ummeed** (sab ek snapshot dekhte).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
-- 1) saadi CTE
with paid_totals as (
  select user_id, sum(amount) as t from orders where status = 'paid' group by user_id
)
select u.name, p.t from paid_totals p join users u on u.id = p.user_id where p.t > 1900 order by p.t desc;
--  Kabir 3497 | Ravi 1999 | Isha 1999

-- 2) recursive : 1..5 ka jod
with recursive n(i) as (select 1 union all select i + 1 from n where i < 5)
select sum(i) from n;                                  --  15

-- 3) org chart ka ped (emp: id, name, boss_id ; CEO ka boss_id NULL)
with recursive tree as (
  select id, name, boss_id, name::text as path from emp where boss_id is null          -- anchor
  union all
  select e.id, e.name, e.boss_id, tree.path || ' > ' || e.name                         -- recursive
  from emp e join tree on e.boss_id = tree.id
)
select path from tree order by path;
--  CEO | CEO > VP Eng | CEO > VP Eng > Dev A | CEO > VP Eng > Dev A > Intern | CEO > VP Eng > Dev B | CEO > VP Sales

-- 4) chakkar ho to depth cap zaruri (asli me CEO ka boss_id=6 karke test kiya)
with recursive t as (
  select id, boss_id, 0 as d from emp where boss_id is null or id = 1
  union all
  select e.id, e.boss_id, t.d + 1 from emp e join t on e.boss_id = t.id where t.d < 8
)
select count(*) from t;                                --  12 (cap ke bina chalta hi rehta)

-- 5) materialized zabardasti (PG12+)
with x as materialized (select * from orders where status = 'paid') select count(*) from x;`, note:`Sab asli PostgreSQL 16.15 par chale. CYCLE clause aur materialized/inline ka asli asar apne version aur data par EXPLAIN se verify karo (maine in par plan nahi tulna).`},
  mistakes:[
    `**Recursive CTE me depth cap ya cycle guard na lagana.** Data me ek chakkar aate hi query hamesha chalti rehti; depth column, visited array ya CYCLE clause lagao.`,
    `**CTE ko performance ka jadu maan lena.** Naye PostgreSQL me aksar ye inline ho jaati hai, tez nahi hoti; asli faida padhne ki saafai hai, tez chahiye to EXPLAIN dekho.`],
  quiz:[
    {q:`Recursive CTE ke do hisse kaun se?`, a:`**Anchor** (shuruaat ki row, jaise CEO) aur **recursive hissa** (jo khud CTE se jud kar agli rows nikaale), dono **UNION ALL** se jude. Naya hissa khaali aaye to ruk jaata. Asli me 6 rows ka ped bana.`},
    {q:`Recursive CTE ko infinite loop se kaise bachaate?`, a:`**Depth cap** (where d < 8), **visited ids ka array**, ya **CYCLE clause (PG14+, verify)**. Asli me chakkar wale data par cap ke saath count 12 aaya.`}],
  recap:`WITH naam AS (...) se naam wali step-by-step query. Kai CTE, pichhla agle me. MATERIALIZED/NOT MATERIALIZED. Writable CTE (delete returning -> insert). Recursive = anchor + UNION ALL + recursive hissa. Org chart ka path. Chakkar se bachne ko depth cap, array ya CYCLE. boss_id par index.`,
  can:[`CTE se lambi query ko step-by-step saaf likh sakte ho.`, `Recursive CTE se org chart/category ped nikaal kar chakkar se bachne ke upaay laga sakte ho.`]},
];

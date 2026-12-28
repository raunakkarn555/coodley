// Stage 3.1 · Chapter c3-1-3 · topics 0-2
module.exports = [
{ i:0, slug:'postgresql-specific-types-uuid-array-jsonb-enum-range-tsvector', icon:'cube', title:'PostgreSQL-specific types — UUID, ARRAY, JSONB, ENUM, RANGE, TSVECTOR',
  hook:`Aam SQL me bas number, text, date. **PostgreSQL ke paas khaas dibbe** hain: **UUID** (alag-alag jagah banne wala unique id), **ARRAY** (ek column me list), **JSONB** (lacheela data), **ENUM** (fixed vikalp), **RANGE** (shuruaat se ant tak ka hissa) aur **TSVECTOR** (search ke liye tayyar text). Jaise **Swiss army knife**: har blade ka apna kaam. Par har blade **sahi jagah** lagani padti. Asli PostgreSQL 16.15 par chalaya.`,
  points:[
    `**UUID:** 128-bit ka id, **bina database se puchhe** (app ya database kahin bhi) ban jaata. [[gen_random_uuid()]] **PostgreSQL me built-in** (**13+**; purane me pgcrypto, **verify karo**). **Asli me** type [[uuid]] aaya; galat text par **ERROR: invalid input syntax for type uuid: "x".** **Fayda:** URL me guess nahi hota (**/orders/1, /orders/2 nahi**), **kai servers par bina takraav**. **Kharcha:** 16 byte (bigint 8), **random hone se B-tree index me bikhre insert** (**naya UUIDv7 time-sorted** behtar, **verify karo** apne version/library me). **Seedha niyam:** **andar ka PK bigint**, bahar dikhane ko **UUID alag column** bhi chalta.`,
    `**ARRAY:** ek column me **list**: [[tags text[]]]. **Asli me** '{a,b,c}': [[tags[1]]] = **a** (**index 1 se shuru**, 0 nahi!); [[tags[0]]] ya **range se bahar** par **error nahi, NULL.** **Operators:** [['b' = any(tags)]], [[tags @> '{a,b}']] (**dono hain?**), [[tags && '{z,c}']] (**koi ek common?**). **Functions:** [[array_length(tags,1)]], [[cardinality]], [[array_to_string(tags,'|')]], [[unnest(tags)]] (**array ko rows me**), [[array_agg(distinct t order by t)]] (**rows ko array me**).`,
    `**ARRAY kab, kab nahi:** **chhoti, fixed, bina-rishte wali list** (tags, phone numbers, permissions) -> theek. **Jin items par join/foreign key/alag-alag update** chahiye (**order ke items**) -> **alag table.** **Index:** array par **GIN** (agle topics me). **Dhyan:** **array ke andar se ek item badalna poori array likhna** (row dobara likhi jaati).`,
    `**ENUM:** fixed naam wali values: [[create type mood as enum ('sad','ok','happy')]]. **Asli me:** **order maayne rakhta** ([[ 'ok'::mood < 'happy'::mood ]] = **true**), [[enum_range(null::mood)]] = **{sad,ok,happy}**, galat value par **ERROR: invalid input value for enum mood: "angry".** **Badlav:** [[alter type mood add value 'ecstatic' after 'happy']] **chalta** (asli me {sad,ok,happy,ecstatic}); **value hatana ya naam badalna mushkil** (**verify karo**). **Behtar kab:** **kabhi na badalne wale** vikalp. **Aksar badalne wale** (status jo roz naya aaye) ke liye **CHECK constraint ya alag lookup table** halka.`,
    `**RANGE:** **shuruaat se ant tak ek hissa** ek value me: [[int4range]], [[numrange]], [[daterange]], [[tstzrange]]. **Asli me** [[daterange '[2026-10-01,2026-10-05)']]: [[lower]] = 1 Oct, [[upper]] = 5 Oct. **Bracket:** **[ band (shaamil)**, **( khula (shaamil nahi)**; **aam taur par [) half-open** (**pehle din shaamil, aakhri nahi**). **Isliye** [['2026-10-05'::date <@ range]] **false** (asli me **edge_in = f**): **5 Oct wale ka alag range** (**5 se 8**) **bina overlap ke** judta.`,
    `**RANGE ke operators:** [[<@]] (**andar hai**), [[@>]] (**shaamil karta**), [[&&]] (**overlap**), [[-|-]] (**bagal me**). **Asli me:** '2026-10-03' range 1-5 Oct me **true**, 4-6 Oct wale range se **overlap true.** **Kaam:** **hotel/room booking, shift, price validity**: **"do booking ek dusre par na chadhein"** ko **EXCLUDE constraint** (aage ke topic) se **database hi roke.** **Do alag [[start]], [[end]] columns** se ye **zyada saaf aur surakshit.**`,
    `**TSVECTOR:** text ka **search ke layak roop**: [[to_tsvector('english','Fast cars are running fast')]] -> **'car':2 'fast':1,5 'run':4** (**shabd ka mool roop, jagah**; "are" jaise **stop words hat gaye**). **Poora topic aage** (full-text search).`,
    `**JSON vs JSONB (bada fark):** **json** = **text jaisa jaisa diya waisa** rakhta (**space, order, duplicate key** sab). **jsonb** = **parsed binary**: **duplicate key me aakhri jeeti, key ka order badal jaata**, **index lag sakta.** **Asli me** '{"a":1,"a":2, "b": 3}' -> **json: waise ka waisa**, **jsonb: {"a": 2, "b": 3}.** **Chhote data me jsonb badi bhi dikha** (asli me **28 byte vs 11**), isliye **"hamesha chhota"** mat maano. **Aksar jsonb** (**index + operators**), json tab jab **bilkul original text** chahiye.`,
    `**Chunav ka niyam:** **jo cheez bar-bar filter/join/constraint me aati** use **normal column** me rakho; **JSONB** sirf **sach me lacheela/bahar se aaya data** ke liye. **Har kuch JSONB me daalna** = **SQL ke faide gaye** (type, FK, constraint).`,
    `**Galtiyan:** (1) **Array index 0 se shuru** maan lena. (2) **ARRAY me wo cheez jis par join chahiye.** (3) **ENUM me aksar badalne wale status.** (4) **RANGE ko [] se bana kar overlap ka jhanjhat** (half-open [) rakho). (5) **Random UUID ko bina soche clustered/bade index me.** (6) **Poora schema JSONB me.** (7) **json aur jsonb ko ek samajhna.** (8) **Type PostgreSQL-only hai, doosre database par jaana ho to portable nahi.**`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
select gen_random_uuid() is not null, pg_typeof(gen_random_uuid());     -- t | uuid
select 'x'::uuid;                       -- ERROR: invalid input syntax for type uuid: "x"

create type mood as enum ('sad','ok','happy');
select 'ok'::mood < 'happy'::mood, enum_range(null::mood);             -- t | {sad,ok,happy}
select 'angry'::mood;                   -- ERROR: invalid input value for enum mood: "angry"
alter type mood add value 'ecstatic' after 'happy';                    -- chalta

create table pt(id int generated always as identity primary key, tags text[], stay daterange, doc jsonb);
insert into pt(tags, stay) values ('{a,b,c}', '[2026-10-01,2026-10-05)');
select tags[1], array_length(tags,1), 'b' = any(tags), tags @> '{a,b}', tags && '{z,c}' from pt;   -- a | 3 | t | t | t
select tags[0] is null, tags[5] is null from pt;                       -- t | t  (error nahi, NULL)
select unnest(tags) from pt;                                           -- a, b, c (rows)

select lower(stay), upper(stay), '2026-10-03'::date <@ stay from pt;   -- 2026-10-01 | 2026-10-05 | t
select '[2026-10-01,2026-10-05)'::daterange @> '2026-10-05'::date;     -- f  (half-open)

select '{"a":1,"a":2, "b": 3}'::json, '{"a":1,"a":2, "b": 3}'::jsonb;
--  {"a":1,"a":2, "b": 3}  |  {"a": 2, "b": 3}
select pg_column_size('{"a":1}'::jsonb), pg_column_size('{"a":1}'::json);   -- 28 | 11

select to_tsvector('english','Fast cars are running fast');            -- 'car':2 'fast':1,5 'run':4`, note:`Sab output asli PostgreSQL 16.15 par chale. UUIDv7, ENUM value hatana/rename aur gen_random_uuid ka purane version me haal maine nahi chalaya: verify karo.`},
  mistakes:[
    `**Array ko 0 se index karna.** PostgreSQL array 1 se shuru hota hai; tags[0] error nahi balki chup-chaap NULL deta hai.`,
    `**Poora schema JSONB me rakh dena.** Type check, foreign key, constraint sab chhoot jaate; jo cheez filter/join me aati use normal column banao.`],
  quiz:[
    {q:`RANGE me [) half-open kyu pasand?`, a:`**Pehla din shaamil, aakhri nahi**, isliye agli booking (5 Oct se) **bina overlap** judti. Asli me '2026-10-05' ka [2026-10-01,2026-10-05) me hona **false** aaya.`},
    {q:`json aur jsonb me bada fark?`, a:`**json text jaisa ka waisa** (duplicate key bhi), **jsonb parsed binary** (duplicate me aakhri jeeti, order badalta, index lagta). Asli me {"a":1,"a":2,"b":3} jsonb me {"a": 2, "b": 3} bana.`}],
  recap:`UUID, ARRAY (1-index, @>, &&, unnest), ENUM (order, add value), RANGE (half-open, <@, &&), TSVECTOR, json vs jsonb. Har type sahi jagah; join wali cheez normal column.`,
  can:[`UUID, ARRAY, ENUM, RANGE sahi jagah chun kar chala sakte ho.`, `json aur jsonb ka fark aur array/range ke operators samjha sakte ho.`]},

{ i:1, slug:'jsonb-operations-arrow-contains-path-build-object-agg', icon:'braces', title:'JSONB operations — ->, ->>, @>, #>, jsonb_build_object, jsonb_agg',
  hook:`API ka response, event log, user settings: **shakal badalti rehti.** JSONB me daalo, aur SQL se **andar ki cheez nikalo, dhoondo, badlo**, bina table badle. Par ek jaal: **seedha text = '42' jaisa filter index use nahi karta**, jab tak sahi index na ho. Asli me 3 chhote documents aur 300,000 documents par chalaya.`,
  points:[
    `**Dikhne wale operators (3 event documents):** [[data->'user']] **jsonb me ek key** (-> **jsonb deta**), [[data->>'type']] **text me** (->> **text deta**), [[data#>'{user,city}']] **path se jsonb**, [[data#>>'{user,city}']] **path se text.** **Asli me** user.name -> "Asha" (jsonb, **quotes ke saath**) aur ->> se Asha (**text**). **Array ka item:** [[data->'tags'->0]] -> "a". **Chain:** [[data->'user'->>'name']] (**aakhri me ->>**).`,
    `**Missing aur NULL ka fark (jaal):** key **hai hi nahi** -> **SQL NULL** (asli me id 2 aur 3 ka [[data->'meta']]). Key hai par value **JSON null** -> **jsonb null** (SQL NULL nahi): asli me id 1 par [[data->'meta' is null]] = **false**, [[data->'meta' = 'null'::jsonb]] = **true.** **Pata karne ko** [[data ? 'meta']] (**key hai ya nahi**).`,
    `**Dhoondna: @> (contains):** [[data @> '{"type":"buy"}']] -> **id 2, 3.** **Gehra bhi:** [[data @> '{"user":{"city":"Pune"}}']] -> **id 1.** **Key ki maujoodgi:** [[data ? 'amount']], **array me item:** [[data->'tags' ? 'b']] -> **1, 2**, **kisi ek** ([[?|]]): [[data->'tags' ?| array['a','z']]] -> **1**, **sab** ([[?&]]). **@> index se tez** (neeche).`,
    `**Type ka dhyan:** [[jsonb_typeof(data->'amount')]] -> **number, number, string** (id 3 me amount **"999" text**). **Text se number:** [[(data->>'amount')::int]] **asli me 999** aaya, **par jo string number na ho to cast error**; **pehle jsonb_typeof se jaancho** ya **data saaf rakho.** **Jsonb me 1 aur 1.0 barabar** (asli me true).`,
    `**Banana (build):** [[jsonb_build_object('id',1,'name','Asha','tags',jsonb_build_array('a','b'))]] -> **{"id": 1, "name": "Asha", "tags": ["a", "b"]}.** **API ke liye seedha SQL se JSON:** [[jsonb_agg(jsonb_build_object('id',id,'type',data->>'type') order by id)]] -> **list of objects.** **Group ke saath:** [[select data->>'type', jsonb_agg(data->'user'->>'name' order by id) ... group by 1]] -> **buy: ["Ravi","Meera"]**, click: ["Asha"]. **Kaam:** **ek query me parent + bachche JSON** (N+1 se bachao).`,
    `**Badalna:** [[jsonb_set(data,'{user,city}','"Mumbai"')]] (**value JSON hoti, isliye text me ""**), [[data || '{"vip":true}']] (**merge, key jodna/overwrite**), [[data - 'meta' - 'tags']] (**key hatana**), [[#-]] (path se hatana). **Asli me** id 3 par [[jsonb_set(data,'{user,age}','30')]] ne **age jod di.** **Dhyan:** **poora document dobara likha jaata**, **bade documents me har chhote badlav se write bhaari.**`,
    `**Rows me kholna:** [[jsonb_each_text(data->'user')]] -> **(city,Pune), (name,Asha)**, [[jsonb_array_elements_text(data->'tags')]] -> **a, b, b** (**har tag ek row**), [[jsonb_pretty]] (**padhne layak**). **JSON path (SQL/JSON):** [[jsonb_path_query_array(data,'$.tags[*]')]] -> **["a","b"]**, [[data @? '$.user.city']] -> **t,t,f.**`,
    `**GIN index (300,000 documents):** [[data @> '{"uid":42}']] **bina index ~38.8 ms**, [[create index ... using gin (data)]] ke baad **~2.3 ms** (execution ~1.3 ms, 60 rows). **Plan me "Bitmap Index Scan" aur "Rows Removed by Index Recheck: 240"** (index ne 300 ka andaza diya, **asli 60**: **GIN lossy, heap par dobara jaanch**). **Index ka size:** table **36 MB**, GIN **6320 kB**, [[jsonb_path_ops]] wala GIN **5472 kB** (**chhota, par sirf @> jaisi queries**, ? aur ?| nahi; verify karo).`,
    `**Jaal: ->> ke barabar ka filter GIN se nahi chalta:** [[data->>'uid' = '42']] **asli me Parallel Seq Scan (~43 ms)** chahe GIN ho. **Sahi:** [[data @> '{"uid":42}']] **ya EXPRESSION INDEX** [[create index ... on evb ((data->>'uid'))]] -> **~0.7 ms (Bitmap Index Scan)**, **size sirf 2016 kB.** **Soch:** **ek-do key par bar-bar filter** hai to **expression index ya normal column**, **kai tarah ke @> sawal** hain to **GIN.**`,
    `**Galtiyan:** (1) **-> aur ->> ko ulta** (quotes wala jsonb ya text). (2) **Missing key aur JSON null ko ek samajhna.** (3) **->> se filter par GIN ki ummeed.** (4) **Text ko bina jaanche ::int cast.** (5) **Bade document ke chhote badlav bar-bar** (write bhaari). (6) **jsonb_set me value bina JSON quotes ke** ('"Mumbai"' chahiye). (7) **GIN se ? ya @> ke alag operator class ka dhyan na rakhna.** (8) **Sab kuch JSONB me** (pichhla topic).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15). ev(id, data jsonb), 3 rows
select data->'user' u, data->'user'->>'name' n, data->>'type' t,
       data->'tags'->0 first_tag, data#>>'{user,city}' city_txt from ev;

select data->'meta' is null as sql_null, data->'meta' = 'null'::jsonb as json_null, data ? 'meta' as has_key from ev;
--  id1: f | t | t   (JSON null)   ;   id2,3: t | NULL | f   (key hi nahi)

select id from ev where data @> '{"type":"buy"}';                 -- 2, 3
select id from ev where data->'tags' ? 'b';                       -- 1, 2
select jsonb_typeof(data->'amount') from ev;                      -- number, number, string

select jsonb_build_object('id',1,'name','Asha','tags',jsonb_build_array('a','b'));
select jsonb_agg(jsonb_build_object('id',id,'type',data->>'type') order by id) from ev;
select jsonb_set(data,'{user,city}','"Mumbai"')->'user' from ev where id=1;   -- {"city": "Mumbai", "name": "Asha"}
select data || '{"vip":true}' from ev where id=2;
select data - 'meta' - 'tags' from ev where id=1;
select id, e from ev, jsonb_array_elements_text(data->'tags') e;  -- 1 a | 1 b | 2 b

-- 300,000 documents (evb): GIN vs expression index
select count(*) from evb where data @> '{"uid":42}';              -- ~38.8 ms (seq)  -> ~2.3 ms after: create index evb_gin on evb using gin (data)
select count(*) from evb where data->>'uid' = '42';               -- ~43 ms, GIN use NAHI (Parallel Seq Scan)
create index evb_uid on evb ((data->>'uid'));                     -- ab ~0.7 ms (Bitmap Index Scan)
select pg_size_pretty(pg_relation_size('evb')), pg_size_pretty(pg_relation_size('evb_gin')), pg_size_pretty(pg_relation_size('evb_uid'));  -- 36 MB | 6320 kB | 2016 kB`, note:`Sab output asli PostgreSQL 16.15 par chale. Timing ek local run ka hai (apne data par EXPLAIN ANALYZE se verify karo). jsonb_path_ops ka size 5472 kB asli aaya; uske supported operators ki poori list verify karo.`},
  mistakes:[
    `**->> se likhe filter par GIN index ki ummeed rakhna.** data->>'uid' = '42' asli me seq scan hua; @> use karo ya us expression par alag index banao.`,
    `**Missing key aur JSON null ko ek maan lena.** Missing key SQL NULL deti hai, JSON null jsonb null; data ? 'key' se key ki maujoodgi jaancho.`],
  quiz:[
    {q:`-> aur ->> me fark?`, a:`**-> jsonb deta** (quotes ke saath "Asha"), **->> text deta** (Asha). Chain me aakhri me ->> lagate hain: data->'user'->>'name'.`},
    {q:`JSONB par @> filter tez kaise banate?`, a:`**GIN index** (create index ... using gin (data)). Asli me 300k documents par ~38.8 ms se ~2.3 ms. ->> wale barabari filter ke liye expression index.`}],
  recap:`-> jsonb, ->> text, #> path. @> contains, ? key. Missing key vs JSON null. jsonb_build_object/agg, jsonb_set, ||, - . jsonb_each_text, array_elements. GIN @> ke liye, expression index ->> ke liye. Bade document ke chhote badlav bhaari.`,
  can:[`JSONB se andar ki cheez nikaal, dhoondh aur badal sakte ho.`, `GIN aur expression index me se sahi chun kar JSONB query tez kar sakte ho.`]},

{ i:2, slug:'full-text-search-tsvector-tsquery-to-tsvector-gin-index', icon:'search', title:'Full-text search — TSVECTOR, TSQUERY, to_tsvector, to_tsquery, GIN index',
  hook:`[[ilike '%docker%']] **poori table padhta** (dheema) aur **"running" aur "run" ko alag** maanta. **Full-text search** text ko **shabdon ke mool roop** me todkar **index** banata: **"running", "runs", "run"** teeno ek. Google jaisa chhota version, **bina alag server ke**, PostgreSQL ke andar. Asli me 5 posts aur 200,000 documents par chalaya.`,
  points:[
    `**Do cheez:** **tsvector** = **document ka search roop**, **tsquery** = **sawal.** **Match:** [[tsvector @@ tsquery]]. **to_tsvector('english', 'The cars are running fast')** -> **'car':2 'fast':5 'run':4** (**asli me**): **stop words (the, are) hat gaye**, **shabd ka mool roop** (cars -> car, running -> run), **jagah ka number.** **'simple' config** me **sab shabd jaise ke taise** ('are', 'cars', 'running'): **stemming nahi.**`,
    `**Sawal banane ke 4 tareeke:** [[to_tsquery('english','running & fast')]] -> **'run' & 'fast'** (**khud operators likhne padte**: & | ! <->). [[plainto_tsquery('english','running fast cars')]] -> **'run' & 'fast' & 'car'** (**seedha text, sab shabd AND**). [[phraseto_tsquery('fast cars')]] -> **'fast' <-> 'car'** (**saath-saath, isi order me**). [[websearch_to_tsquery('english','"fast cars" -slow or docker')]] -> **'fast' <-> 'car' & !'slow' | 'docker'** (**Google jaisi syntax, user ke search box ke liye sabse surakshit**). **Jaal (asli me):** [[to_tsquery('english','fast cars')]] -> **ERROR: syntax error in tsquery: "fast cars"** (bina & ke do shabd). **User ka text to_tsquery me seedha mat daalo** (error/hamla): **websearch ya plainto.**`,
    `**Asli search (5 posts):** [[where to_tsvector('english', title||' '||body) @@ websearch_to_tsquery('english','run')]] -> **id 1 (Docker...run), 2 (Running fast), 4 (Run the pressure cooker)**; [[to_tsquery('english','run & docker')]] -> **sirf id 1.** **"Running" aur "run" ek mile** (stemming).`,
    `**Ranking aur highlight:** [[ts_rank(tsvector, query)]] -> **asli me 0.28893146** ("run fast" par post 2 **sirf wohi dono shabd wala**). **Sort:** [[order by ts_rank(...) desc]]. [[ts_headline('english', body, query, 'StartSel=<<,StopSel=>>')]] -> **"<<Docker>> containers run your apps anywhere. Learn to build <<images>>."** (**match shabd ko chamkana**; **bade text par dheema, sirf top result par**).`,
    `**Weights (title bhaari):** [[setweight(to_tsvector(title),'A') || setweight(to_tsvector(body),'B')]] -> **asli me 'full':2A 'postgr':1A ... 'document':6B.** **Title me mila shabd ranking me upar.** **Shabd ka stem** dhyan se ('postgres' -> **'postgr'**).`,
    `**Generated column (best practice):** [[alter table posts add column tsv tsvector generated always as (setweight(to_tsvector('english',coalesce(title,'')),'A') || setweight(to_tsvector('english',coalesce(body,'')),'B')) stored]]. **Har insert/update par khud bharta**, **query me dobara to_tsvector nahi chalana padta**, **index lagta.** **coalesce zaruri** (NULL title se poora vector NULL).`,
    `**GIN index (200,000 documents):** [[where tsv @@ to_tsquery('english','word42 & tail42')]] (200 rows) **bina index ~22.4 ms**, [[create index docs_gin on docs using gin(tsv)]] (**banne me ~1.1 sec**) ke baad **~0.45 se 0.9 ms.** **Plan: Bitmap Index Scan.** **Size: index 26 MB, table 48 MB.** **Seekh:** **index tabhi kaam karega jab query me wahi tsvector column/expression ho** (ya expression index wahi expression par).`,
    `**ILIKE vs FTS vs trigram:** [[body ilike '%word42%']] **asli me ~80.5 ms** (seq scan). **pg_trgm** extension + [[gin (body gin_trgm_ops)]] se **wahi ILIKE ~7 ms** (**Bitmap Index Scan**): **"beech ka koi bhi tukda" dhoondhne me kaam ka**, par **stemming/ranking nahi.** **Typo tolerance (asli me, kam!):** [[similarity('docker','dokcer')]] = **0.27**, aur [[% operator]] **false** (**default limit 0.3**): **chhoti typo bhi na pakde**, limit badhani/ghatani padti (**verify karo apne data par**).`,
    `**Hinglish/Hindi ka dhyan:** **'english' config angrezi stemming** karti hai. **Asli me** 'सीखना SQL' -> **'sql':2 'सीखना':1** (**Hindi shabd token ban gaya, par koi Hindi stemming nahi**). **Roman Hinglish ('seekhna', 'seekho')** ko **mool roop me nahi jodta.** **Kaam:** **'simple' config + trigram** ya **synonym/alag engine** (Elasticsearch/Meilisearch) jab **bahut bhasha-wali** search chahiye. **Accent:** [[unaccent('café résumé')]] -> **cafe resume** (extension).`,
    `**Prefix aur phrase:** [[to_tsquery('english','dock:*')]] -> **'dock':*** (**docker, docking**... **"search-as-you-type"**). **Phrase** [[<->]] **saath-saath.** **Kab FTS chhodein:** **bahut bada data, typo-tolerance, faceting, bahu-bhasha ranking** -> **Elasticsearch/OpenSearch/Meilisearch/Typesense** (**verify karo** apni zarurat par).`,
    `**Galtiyan:** (1) **ILIKE '%x%' bade table par.** (2) **User text seedha to_tsquery me.** (3) **coalesce ke bina NULL se vector NULL.** (4) **Query me tsvector dobara banana** (index na lagna). (5) **Galat config (english par Hindi).** (6) **Index ko "sab kuch" samajhna** (**typo/prefix** me alag tareeka). (7) **ts_headline poori result par.** (8) **Stemming ka natija na dekhna** (postgres -> postgr).`
  ],
  code:{demo:false, src:`-- Asli me chala (PostgreSQL 16.15)
select to_tsvector('english','The cars are running fast');          -- 'car':2 'fast':5 'run':4
select to_tsvector('simple','The cars are running fast');           -- 'are':3 'cars':2 'fast':5 'running':4 'the':1

select to_tsquery('english','running & fast'),                      -- 'run' & 'fast'
       plainto_tsquery('english','running fast cars'),              -- 'run' & 'fast' & 'car'
       phraseto_tsquery('english','fast cars'),                     -- 'fast' <-> 'car'
       websearch_to_tsquery('english','"fast cars" -slow or docker');   -- 'fast' <-> 'car' & !'slow' | 'docker'
select to_tsquery('english','fast cars');                           -- ERROR: syntax error in tsquery: "fast cars"

select id, title from posts
where to_tsvector('english', title||' '||body) @@ websearch_to_tsquery('english','run');   -- 1, 2, 4
select ts_headline('english', body, websearch_to_tsquery('english','docker images'), 'StartSel=<<,StopSel=>>') from posts where id=1;
--  <<Docker>> containers run your apps anywhere. Learn to build <<images>>.

alter table posts add column tsv tsvector generated always as (
  setweight(to_tsvector('english', coalesce(title,'')), 'A') || setweight(to_tsvector('english', coalesce(body,'')), 'B')) stored;

-- 200,000 documents
create index docs_gin on docs using gin(tsv);       -- ~1.1 s ; query ~22 ms -> ~0.5 ms ; index 26 MB, table 48 MB
create extension pg_trgm;
create index docs_trgm on docs using gin (body gin_trgm_ops);   -- ilike '%word42 %' ~80 ms -> ~7 ms
select similarity('docker','dokcer'), 'docker' % 'dokcer';      -- 0.27272728 | f   (limit 0.3)
select unaccent('café résumé');                                 -- cafe resume`, note:`Sab output asli PostgreSQL 16.15 par chale; timing ek local run ka. Hindi/Hinglish stemming aur bade data par ranking quality maine nahi parkhi: apne data par verify karo.`},
  mistakes:[
    `**User ke search box ka text seedha to_tsquery me daalna.** Do shabd bina operator ke error deta (asli me syntax error); websearch_to_tsquery ya plainto_tsquery use karo.`,
    `**Hinglish/Hindi par english config se stemming ki ummeed.** Asli me Hindi shabd token ban gaya par koi stemming nahi hui; simple config, trigram ya alag search engine dekho.`],
  quiz:[
    {q:`ILIKE '%x%' ki jagah FTS kyu?`, a:`ILIKE poori table padhta (asli me ~80 ms, 200k rows) aur shabd ke roop (run/running) nahi jaanta. FTS stem karta aur **GIN index** se ~0.5 ms me dhoondta.`},
    {q:`Generated tsvector column ka fayda?`, a:`**Har insert/update par khud bharta**, query me to_tsvector dobara nahi, aur us column par **GIN index** lag sakta. coalesce se NULL se bachao.`}],
  recap:`tsvector document, tsquery sawal, @@ match. to_tsvector stop words hata kar mool roop. websearch_to_tsquery user text ke liye. ts_rank, ts_headline, setweight. Generated tsvector + GIN (~22 ms -> ~0.5 ms). ILIKE vs pg_trgm. Hinglish/Hindi stemming nahi. Bade kaam ke liye alag engine.`,
  can:[`PostgreSQL me tsvector + GIN se full-text search bana sakte ho.`, `ILIKE, FTS aur trigram me sahi chunav aur Hinglish ki seemaayein samjha sakte ho.`]},
];

// Extra depth for Stage 3.1 · SQL Foundations · topics 8-14
module.exports = {
'aggregate-functions-count-sum-avg-min-max-string-agg-array-agg': {
  deep:[
    ['NULL ka asar', `count(*) 8, count(age) 7, avg(age) 29.71 (208/7). NULL ko 0 maanna ho to avg(coalesce(age,0)) = 26. Kaunsa sahi, business sawal tay karta.`],
    ['FILTER saaf hai', `Ek query me paid 9, baaki 3, paid total 10491: count(*) filter (where ...). case when se zyada padhne layak.`]],
  compare:{title:'COUNT ke roop', head:['Likha','Ginta'], rows:[
    ['count(*)','Saari rows'],
    ['count(col)','NULL chhodkar'],
    ['count(distinct col)','Alag-alag non-NULL values']]},
  before:[['filtering-and-or-in-between-like-ilike-is-null','Shartein.']],
  after:[['group-by-and-having','Ab group-wise.']] },
'group-by-and-having': {
  deep:[
    ['Query ka asli order', `FROM, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT. Isliye WHERE me alias ya aggregate nahi, ORDER BY me alias chalta.`],
    ['Fan-out', `Join ke baad sum karne par har row kai baar ginti, total phoola. Pehle subquery/CTE me aggregate, phir join. Asli me city par join karke sum 27970 aaya jabki asli 11988.`]],
  compare:{title:'WHERE vs HAVING', head:['','WHERE','HAVING'], rows:[
    ['Kab chalta','Group banne se pehle','Group banne ke baad'],
    ['Kis par','Row','Group'],
    ['Aggregate','Nahi','Haan']]},
  before:[['aggregate-functions-count-sum-avg-min-max-string-agg-array-agg','Aggregates.']],
  after:[['subqueries-correlated-exists-in-scalar','Query ke andar query.']] },
'subqueries-correlated-exists-in-scalar': {
  deep:[
    ['NOT IN ka jaal', `Subquery me ek bhi NULL ho to NOT IN koi row nahi deta (asli me 0 rows). NOT EXISTS ya left join anti-join lo.`],
    ['Kab join', `Dono table ke column chahiye to join; sirf hai-ya-nahi to EXISTS. Plan data par nirbhar: EXPLAIN se dekho.`]],
  compare:{title:'IN / EXISTS / scalar', head:['Roop','Kab'], rows:[
    ['IN','Chhoti list me hai'],
    ['EXISTS','Koi match hai ya nahi (tez, NULL safe)'],
    ['Scalar','Ek value chahiye (avg, max)']]},
  before:[['group-by-and-having','Group-wise.']],
  after:[['ctes-with-clause-recursive-hierarchies','Padhne layak step-by-step.']] },
'ctes-with-clause-recursive-hierarchies': {
  deep:[
    ['Recursive ka dhancha', `Anchor (shuruaat) UNION ALL recursive hissa (khud se jude). Naya hissa khaali to ruka. Asli me org chart ke 6 path nikle.`],
    ['Chakkar se bachav', `Data me chakkar ho to depth cap, visited array ya CYCLE clause (PG14+, verify). boss_id par index.`]],
  compare:{title:'CTE / View / Temp table', head:['','CTE','View','Temp table'], rows:[
    ['Kitni der','Ek statement','Hamesha','Session'],
    ['Index','Nahi','Nahi (base par)','Haan'],
    ['Kab','Padhne ki saafai','Baar-baar kaam','Bada beech ka result']]},
  before:[['subqueries-correlated-exists-in-scalar','Subquery.']],
  after:[['window-functions-over-partition-by-row-number-rank-lag-lead','Rows rakhkar hisaab.']] },
'window-functions-over-partition-by-row-number-rank-lag-lead': {
  deep:[
    ['Top-N per group', `row_number() over (partition by user_id order by amount desc, id) ko subquery me daalo, bahar rn = 1. Barabari par kya chahiye uske hisaab se rank ya row_number.`],
    ['WHERE me nahi', `Window WHERE ke baad chalti. Asli error: window functions are not allowed in WHERE.`]],
  compare:{title:'Barabar amount par', head:['Function','Result'], rows:[
    ['row_number','1,2,3,4... alag'],
    ['rank','1,1,1,4 (chhalaang)'],
    ['dense_rank','1,1,1,2 (bina chhalaang)']]},
  before:[['ctes-with-clause-recursive-hierarchies','CTE.']],
  after:[['window-functions-first-value-last-value-ntile-percent-rank-frames','Frame aur percentile.']] },
'window-functions-first-value-last-value-ntile-percent-rank-frames': {
  deep:[
    ['last_value jaal', `Default frame current row tak, isliye last_value apni hi value deta. Frame unbounded following tak badhao ya order ulta karke first_value lo.`],
    ['ROWS vs RANGE', `Barabar tarikh wali rows RANGE me peers (asli me 1997 dobara), ROWS me alag (1498). Moving window me ROWS.`]],
  compare:{title:'Frame', head:['','ROWS','RANGE'], rows:[
    ['Ginti','Row ke hisaab','Value ke hisaab'],
    ['Barabar value','Alag','Ek saath peers'],
    ['Zyadatar','Moving average','Tarikh ki window']]},
  before:[['window-functions-over-partition-by-row-number-rank-lag-lead','Window ki buniyaad.']],
  after:[['interview-inner-join-vs-left-join-with-example','Ab join ka sawal.']] },
'interview-inner-join-vs-left-join-with-example': {
  deep:[
    ['Jawab ka dhaancha', `Definition, chhota example, ginti 12 vs 14, anti-join (Om, Sana), WHERE vs ON ka jaal, count(*) vs count(col).`],
    ['FK par index', `PostgreSQL foreign key ki column par index khud nahi banata; join aur delete tez karne ko banao.`]],
  compare:{title:'INNER vs LEFT', head:['','INNER','LEFT'], rows:[
    ['Rows','Sirf match (12)','Left ke sab (14)'],
    ['Match nahi','Row nahi','Right ki columns NULL'],
    ['Kab','Sirf match chahiye','Jinka kuch nahi unhe bhi dikhana']]},
  before:[['window-functions-first-value-last-value-ntile-percent-rank-frames','Window.']],
  after:[['inner-join-rows-matching-in-both-tables','Agla: joins ka poora chapter.']] },
};

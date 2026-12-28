(function(){
var S='devpath-v3',T='coodley-study-theme',b=document.body;
try{var th=localStorage.getItem(T);if(th)document.documentElement.setAttribute('data-theme',th)}catch(e){}
function get(){try{return JSON.parse(localStorage.getItem(S)||'{}')}catch(e){return{}}}
var tg=document.getElementById('theme');
if(tg)tg.addEventListener('click',function(){var n=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem(T,n)}catch(e){}});
var done=document.getElementById('done'),tx=document.getElementById('done-txt');
if(done){var k='t-'+b.dataset.ch+'-'+b.dataset.ti;
 function paint(){var d=get()[k];tx.textContent=d?'Tracker me DONE hai (hatane ke liye dobara dabao)':'Maine samajh liya — tracker me tick lagao';done.classList.toggle('done',!!d)}
 paint();
 done.addEventListener('click',function(){var d=get();if(d[k])delete d[k];else d[k]=Date.now();try{localStorage.setItem(S,JSON.stringify(d))}catch(e){}paint()});}
var rows=document.querySelectorAll('.row[data-k]'),n=0;rows.forEach(function(r){if(get()[r.dataset.k]){r.classList.add('is-done');n++}});
var c=document.getElementById('count');if(c)c.textContent=n+' / '+rows.length+' topics poore';
})();
/* enrollment notice: reading stays open, this only informs. Keep COURSES in step with src/config/courses.js */
(function(){
var COURSES=[["full-stack","Full Stack Developer Course",["s1-1","s1-2","s1-3","s1-4","s1-5","s1-6","s1-7","s2-1","s2-2","s2-3","s2-4","s2-5","s3-1","s3-2","s3-3","s4-1","s4-2","s4-3","s4-4","s4-5","s4-6","s5-1","s5-2","s5-3","s5-4","s6-1","s6-2","s6-3","s6-4","s7-1","s7-2","s7-3","s7-4","s7-5","s8-1","s8-2","s8-3","s9-1","s9-2","s9-3","s9-4"]],["english","English for Work Course",["s10-0","s10-1","s10-2","s10-3","s10-4","s10-5","s10-6"]],["html-mastery","HTML Mastery Course",["s1-1"]],["css-mastery","CSS Mastery Course",["s1-2"]],["javascript-mastery","JavaScript Mastery Course",["s1-3"]],["typescript","TypeScript Course",["s1-7"]],["nodejs-express","Node.js and Express.js Course",["s2-1","s2-2","s2-3"]],["sql-mongodb","SQL and MongoDB Course",["s3-1","s3-2","s3-3"]],["react-nextjs","React and Next.js Course",["s1-5"]],["placement-crash","Placement Crash Course",["s4-1","s4-2","s4-3","s4-4","s4-5","s4-6","s7-1","s7-2","s7-3","s7-4","s7-5","s6-1","s6-2","s6-3","s6-4"]],["git-linux","Git and Linux Starter Course",["s7-4","s7-5"]],["frontend","Frontend Developer Course",["s1-1","s1-2","s1-3","s1-4","s1-5","s1-6","s1-7"]],["backend","Backend Developer Course",["s2-1","s2-2","s2-3","s2-4","s2-5","s3-1","s3-2","s3-3"]],["dsa","DSA Course",["s4-1","s4-2","s4-3","s4-4","s4-5","s4-6"]],["databases","Databases Course",["s3-1","s3-2","s3-3"]],["system-design","System Design Course",["s5-1","s5-2","s5-3","s5-4"]],["cs-fundamentals","CS Fundamentals Course",["s7-1","s7-2","s7-3","s7-4","s7-5"]],["lld","OOP and Low Level Design Course",["s8-1","s8-2","s8-3"]],["ai","AI for Developers Course",["s9-1","s9-2","s9-3","s9-4"]],["job-prep","Job Preparation Course",["s6-1","s6-2","s6-3","s6-4"]],["cpp","C++ Programming Course",["s4-1"]],["java","Java Programming Course",["s4-1"]],["docker","Docker Course",["s2-4"]],["redis","Redis Course",["s3-2"]],["oop-mastery","OOP Mastery Course",["s8-1","s8-2"]],["gen-ai-llm-rag","Gen AI, LLM and RAG Course",["s9-1","s9-2","s9-3","s9-4"]],["python","Python Programming Course",["s11-1","s11-2","s11-3"]],["devops-cloud","DevOps and Cloud Course",["s12-1","s12-2","s7-4","s7-5","s2-4"]],["aptitude-reasoning","Aptitude and Reasoning Course",["s13-1","s13-2","s13-3"]],["maths-for-ai","Maths for AI, ML and Data Analysis",["s14-1","s14-2","s14-3","s14-4"]],["english-grammar","English Grammar Practice Course",["s10-0","s10-1","s10-5"]],["communication-skills","Communication Skills Course",["s15-1"]],["confidence-body-language","Confidence and Body Language Course",["s15-2","s15-3"]],["react-native","React Native Mobile App Course",["s16-1","s16-2"]],["data-analytics","Data Analytics Course",["s3-1","s14-4","s11-1","s17-1","s17-2","s17-3","s17-4","s17-5","s17-6"]]];
var STAGES={"html-accessibility":"s1-1","css":"s1-2","javascript":"s1-3","dom-browser-apis":"s1-4","react-nextjs":"s1-5","frontend-engineering":"s1-6","typescript":"s1-7","nodejs":"s2-1","expressjs-rest-api":"s2-2","backend-testing":"s2-3","devops-deployment":"s2-4","production-backend":"s2-5","sql-postgresql":"s3-1","mongodb-redis":"s3-2","database-design":"s3-3","cpp-java-for-dsa":"s4-1","time-complexity-patterns":"s4-2","data-structures":"s4-3","algorithms":"s4-4","dsa-interview-practice":"s4-5","advanced-algorithms":"s4-6","system-design-basics":"s5-1","message-queues-realtime":"s5-2","microservices-kubernetes":"s5-3","system-design-interview":"s5-4","resume-portfolio":"s6-1","interview-preparation":"s6-2","full-stack-projects":"s6-3","placement-career-skills":"s6-4","operating-system":"s7-1","computer-networks":"s7-2","dbms":"s7-3","linux-bash":"s7-4","git-github":"s7-5","oop-solid":"s8-1","design-patterns":"s8-2","low-level-design":"s8-3","llm-api":"s9-1","prompt-engineering-rag":"s9-2","ai-agents":"s9-3","build-ai-feature":"s9-4","english-pronunciation-grammar":"s10-1","english-vocabulary-speaking":"s10-2","workplace-english":"s10-3","english-fluency-practice":"s10-4","python-basics":"s11-1","python-advanced":"s11-2","python-web-concurrency":"s11-3","devops-cloud-basics":"s12-1","cloud-kubernetes-terraform":"s12-2","quant-basics":"s13-1","quant-advanced":"s13-2","logical-reasoning":"s13-3","maths-foundations":"s14-1","linear-algebra":"s14-2","calculus":"s14-3","probability-statistics":"s14-4","english-from-zero":"s10-0","english-grammar-practice":"s10-5","english-advanced-speaking":"s10-6","communication-skills":"s15-1","body-language":"s15-2","confidence-building":"s15-3","react-native-basics":"s16-1","react-native-advanced":"s16-2","excel-for-data-analysis":"s17-1","pandas-data-cleaning":"s17-2","data-visualization":"s17-3","power-bi":"s17-4","business-analytics-projects":"s17-5","advanced-analytics":"s17-6"};
var m=location.pathname.match(/^\/study\/([a-z0-9-]+)\//),main=document.getElementById('main');
if(!m||!STAGES[m[1]]||!main)return;
function read(){return localStorage.getItem('coodley-signed-in')?JSON.parse(localStorage.getItem('coodley-enrolled')||'[]'):[]}
var u=STAGES[m[1]],mine=[];
try{mine=read()}catch(e){}
var has=COURSES.filter(function(c){return c[2].indexOf(u)>-1}).sort(function(a,b){return a[2].length-b[2].length});
function joined(){return (u==='s4-1'&&(mine.indexOf('cpp')>-1||mine.indexOf('java')>-1))||(u==='s2-4'&&mine.indexOf('docker')>-1)||(u==='s3-2'&&mine.indexOf('redis')>-1)||has.some(function(c){return mine.indexOf(c[0])>-1})}
if(!has.length||!Array.isArray(mine)||joined())return;
var box=document.createElement('aside');box.className='enn';box.setAttribute('aria-label','Course enrollment');box.lang='en';
box.innerHTML='<div><b>You are not enrolled in this course</b><p>This page is part of the '+has[0][1]+'. Enroll now to get access to more things like progress tracker, notes, ebooks and certificates too.</p><small>Certificates need the Orbit plan.</small></div><a class="btn" href="/courses/'+has[0][0]+'/">Enroll now</a>';
main.insertBefore(box,main.firstChild);
window.addEventListener('pageshow',function(){try{mine=read()}catch(e){}box.hidden=joined()});
})();
/* share button under the page title */
(function(){
var h=document.querySelector('#main h1');
if(!h)return;
var b=document.createElement('button'),t=0;
b.type='button';b.className='sharebtn';b.textContent='Share link';b.setAttribute('aria-live','polite');
function done(){b.textContent='Link copied';clearTimeout(t);t=setTimeout(function(){b.textContent='Share link'},2000)}
function copy(u){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u).then(done,function(){window.prompt('Copy this link',u)});else window.prompt('Copy this link',u)}
b.addEventListener('click',function(){
var u=location.origin+location.pathname;
if(navigator.share&&window.matchMedia('(pointer: coarse)').matches)navigator.share({title:h.textContent,url:u}).catch(function(e){if(!e||e.name!=='AbortError')copy(u)});
else copy(u)});
h.insertAdjacentElement('afterend',b);
})();

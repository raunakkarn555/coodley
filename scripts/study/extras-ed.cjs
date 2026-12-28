// Extra depth for Stage 7.4 · Text Processing, Pipes & Redirection · 11 topics
const T=[...require('./ch110-a.cjs'),...require('./ch110-b.cjs'),...require('./ch110-c.cjs')].map(t=>t.slug);
const P=require('./ch109-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['stdout','Normal output, fd 1.'],['stderr','Errors, fd 2.']],{title:'Mere redirection tests (asli)',head:H,rows:[['> f 2>&1','Dono f me'],['2>&1 > f','stderr pipe par, f me sirf stdout'],['sort d.txt > d.txt','File 0 bytes'],['noclobber','cannot overwrite existing file']]}],
 [[['Pipe','Ek ka stdout dusre ka stdin.'],['SIGPIPE','Padhne wala gaya to likhne wale ko.']],{title:'Mere pipe tests (asli)',head:H,rows:[['false | true','rc 0 (pipefail: 1)'],['yes | head','0.002 s, rc 141'],['Pipe capacity','65,536 bytes'],['grep bina --line-buffered','Teeno hit ek saath']]}],
 [[['BRE','+ sada akshar.'],['ERE / PCRE','+ quantifier / \\d, lazy.']],{title:'Mere grep tests (asli)',head:H,rows:[['-i error','2 lines'],['-v INFO','4 lines'],['Greedy vs lazy','Ek match vs do'],['(a+)+b python / grep','3.612 s (26 a) / 0.002 s']]}],
 [[['s///','Substitute.'],['-i','In-place, nayi inode.']],{title:'Mere sed tests (asli)',head:H,rows:[['/g vs /2','hi hi vs hello hi'],['sed -i inode','2293987 se 2294004'],['Hard link baad me','h1=r h2=q'],['sed -i symlink','Link regular file ban gaya']]}],
 [[['NR / NF','Line aur field ginti.'],['Array','Category-wise ginti.']],{title:'Mere awk tests (asli)',head:H,rows:[['Sum, avg','96, 32'],['5xx (300,000 lines)','11,303 in 0.151 s'],['awk -F, quoted CSV','NF=4 (sahi 3)'],['awk double quote','Shell ne $1 khaya']]}],
 [[['sort | uniq','Pair banta.'],['xargs','List se arguments.']],{title:'Mere tool tests (asli)',head:H,rows:[['uniq bina sort','68,740 run vs 9'],['sort vs sort -n','10 100 9 vs 9 10 100'],['cut vs awk double space','Khali vs b'],['xargs khali input','Bina -r ek baar chala']]}],
 [[['Glob','Shell ka *.py.'],['Regex','grep ka .*']],{title:'Mere regex tests (asli)',head:H,rows:[['BASH_REMATCH','A, 1001'],['a.b vs a\\.b','2 vs 1'],['Backtracking 18/22/24/26','0.017/0.26/0.863/3.612 s'],['C locale accent -i','0 match']]}],
 [[['-r','Raw string.'],['--arg','Safe variable.']],{title:'Mere jq tests (asli)',head:H,rows:[['.user.login','"alice" vs alice (-r)'],['Missing field','null'],['Bad JSON rc','5'],['Big int .n / .n+0','Sahi / ...567000']]}],
 [[['$1','IP.'],['$9','Status.']],{title:'Mera nakli log (asli)',head:H,rows:[['Top IP','10.0.0.1 36,483'],['Top URL','/ 82,002'],['5xx','11,303 (teen tareeke)'],['grep 500 vs $9==500','5,672 vs 5,666']]}],
 [[['select','Filter.'],['//','Default null par.']],{title:'Mera nakli GitHub-jaisa sample',head:H,rows:[['Open issues','31, 30, 28'],['bug label','31, 28'],['Max comments','#28, 7'],['Asli api.github.com','403, nahi liya']]}],
 [[['sort -S','Memory seema.'],['awk array','Counter ki tarah.']],{title:'Interview (mere 280 MB numbers)',head:H,rows:[['sort|uniq|sort whole-line','2.73 s, 467 MB'],['awk array whole-line','5.12 s, 58 MB'],['sort -S 10M','2.74 s, 18 MB'],['IP only: awk array','0.96 s, 13 MB']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Linux Basics & Filesystem.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch111-a.cjs')[0].slug,'Agla chapter: Bash Scripting & Automation.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

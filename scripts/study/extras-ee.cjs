// Extra depth for Stage 7.4 · Bash Scripting & Automation · 11 topics
const T=[...require('./ch111-a.cjs'),...require('./ch111-b.cjs'),...require('./ch111-c.cjs')].map(t=>t.slug);
const P=require('./ch110-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['Shebang','Kaun interpreter.'],['source','Isi shell me chalao.']],{title:'Mere script-run tests (asli)',head:H,rows:[['./a.sh bina +x','Permission denied'],['./d.sh vs . ./d.sh','X=orig vs X=set_in_script'],['CRLF shebang','required file not found'],['/bin/sh','dash, [[ ]] nahi']]}],
 [[['Quote','Space par na tootna.'],['$( )','Command ka output.']],{title:'Mere quoting tests (asli)',head:H,rows:[['ls $n vs "$n"','2 errors vs sahi'],['$((7/2)), $((1/3))','3, 0'],['$((08))','value too great for base'],['arr unquoted','[x][y][z][w]']]}],
 [[['if','Exit code dekhta.'],['[[ ]]','Bash ka behtar test.']],{title:'Mere test-command tests (asli)',head:H,rows:[['[ $e = x ] khali','unary operator expected'],['[ 10 -lt 9 ] vs string <','Jhootha vs sach'],['A && B || C','C bhi chala'],['[[ == "*.pdf" ]]','Literal']]}],
 [[['for','List par.'],['while read','Line-line.']],{title:'Mere loop tests (asli)',head:H,rows:[['for in $(ls lp)','a b.txt toota'],['Aakhri line bina newline','IFS= read -r ne chhodi'],['pipe | while counter','0 (subshell)'],['loop me cat','Baaki stdin kha gaya']]}],
 [[['"$@"','Har argument alag.'],['local','Function tak seema.']],{title:'Mere function tests (asli)',head:H,rows:[['"$@" / $* / "$*"','[p q][r] / [p][q][r] / [p q r]'],['exit 256 / -1','0 / 255'],['127 / 126 / 137 / 124','not found / not exec / SIGKILL / timeout'],['$? ke baad echo','Badal gaya']]}],
 [[['set -e','Fail par ruko.'],['trap','Safai.']],{title:'Mere safety tests (asli)',head:H,rows:[['cd fail bina -e','Script chalti rahi'],['(( i++ )) at 0 with -e','Script ruk gayi'],['trap EXIT kill -9','Nahi chala (137)'],['shellcheck bad.sh','SC2045 SC2086 SC2164 ...']]}],
 [[['cron','5 fields.'],['timer','OnCalendar.']],{title:'Mere cron lab (asli)',head:H,rows:[['PATH / pwd','/usr/bin:/bin / /root'],['crontab ke upar var','MYVAR mila'],['Bina escape %','Line chali hi nahi'],['systemd','offline, timer nahi chalaya']]}],
 [[['<<EOF','Expand hota.'],["<<'EOF",'Literal.']],{title:'Mere getopts/heredoc tests (asli)',head:H,rows:[['-v -n Asha -c 3 f1 f2','Sab sahi padha'],['file -v','v=0, positional ke baad ignore'],['--verbose getopts','unknown option'],['<<- tabs','Hataye']]}],
 [[['pipefail','Pipeline fail.'],['flock','Ek hi run.']],{title:'Mera backup lab (asli)',head:H,rows:[['Dump','1,092,488 bytes gz'],['Prune','8 files (touch -d se nakli)'],['Bina pipefail galat db','20 bytes jhootha backup'],['Restore','50,000 rows']]}],
 [[['Health check','Restart ke baad.'],['Rollback','git reset prev.']],{title:'Mera deploy lab (asli)',head:H,rows:[['v2 test fail','App chhui nahi'],['v3 crash','Rollback, v1 serve'],['v4','Ok, serving v4'],['Mera bug','flock fd app ne inherit kiya']]}],
 [[['-e -u','Fail aur unset.'],['pipefail','Pipeline.']],{title:'Interview (mere outputs)',head:H,rows:[['false','Script ruki rc=1'],['$NOPE','unbound variable'],['false | true','0 / pipefail 1'],['set -e gaps','if f, || true, local v=$(false), ((i++))']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Text Processing, Pipes & Redirection.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch112-a.cjs')[0].slug,'Agla chapter: Processes, Services, Networking & Servers on Linux.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

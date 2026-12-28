// Extra depth for Stage 7.4 · Processes, Services, Networking & Servers on Linux · 13 topics
const T=[...require('./ch112-a.cjs'),...require('./ch112-b.cjs'),...require('./ch112-c.cjs')].map(t=>t.slug);
const P=require('./ch111-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['PID','Process ka token number.'],['STAT','R S T Z D.']],{title:'Mere process tests (asli)',head:H,rows:[['nice 19, 2 CPU khali','Dono ~98%'],['nice 19, taskset 1 CPU','1.4% vs 97.5%'],['Zombie','Z jab tak parent wait na kare'],['pkill -f zzzmarker','Apne hi shell ko maara']]}],
 [[['SIGTERM','Pakda ja sakta.'],['SIGKILL','Nahi pakda jaata.']],{title:'Mere signal tests (asli)',head:H,rows:[['sleep ko TERM/INT/HUP','143 / 130 / 129'],['SIGKILL / SIGSTOP handler','Invalid argument'],['bash trap TERM','Lock hata kar rc 0'],['pty band, background child','Jinda raha (mixed)']]}],
 [[['unit','Service/timer/target.'],['journalctl','Logs (theory).']],{title:'Mera VM (asli)',head:H,rows:[['PID 1','process_api, systemd nahi'],['systemctl','Cannot operate'],['verify nodeapp.service','/usr/bin/node nahi mila'],['security --offline','8.7 EXPOSED']]}],
 [[['available','Asli bachi memory.'],['load','CPU se tulo.']],{title:'Mere monitoring numbers (asli)',head:H,rows:[['free -m available','7398 of 8023'],['load average','0.31 0.24 0.11 (2 CPU)'],['df / , df -i','70% , 3%'],['lsof +L1','50 MB (deleted) pakdi']]}],
 [[['logrotate','Rotate + compress.'],['copytruncate','Wahi inode.']],{title:'Mere logrotate tests (asli)',head:H,rows:[['rotate 3','Max 3 purani'],['delaycompress','.1 plain, .2 gz'],['create mode','Writer rotated file me likhta raha'],['copytruncate','Naya data naye log me']]}],
 [[['ss','Kaun sun raha.'],['curl -w','Timing.']],{title:'Mere network tests (asli)',head:H,rows:[['127.0.0.1 bind via VM ip','000 (refused)'],['0.0.0.0 bind','200'],['closed port / -f 404','rc 7 / rc 22'],['curl total (local)','0.000881 s']]}],
 [[['ProxyJump','Darbaan se andar.'],['rsync','Delta.']],{title:'Mere ssh/rsync tests (asli)',head:H,rows:[['5 ssh: no mux / ControlMaster','1.128 s / 0.046 s'],['rsync 2nd run','0 files'],['20 MB, 1 byte','Sent 22,464 bytes'],['Same size+mtime, new content','rsync -a skipped; -c sent']]}],
 [[['proxy_pass','Andar ka app.'],['HUP','Reload.']],{title:'Mere nginx tests (asli)',head:H,rows:[['App down / slow','502 / 504 in 2.006 s'],['XFF','1.2.3.4, 127.0.0.1'],['HUP during 40 requests','40 x 200'],['certbot','Nahi chalaya']]}],
 [[['tmux','Server alag process.'],['capture-pane','Output padho.']],{title:'Mere tmux tests (asli)',head:H,rows:[['tick1..3 DONE','capture-pane me mila'],['Windows/panes','0:bash 1, 1:logs 2'],['Client SIGHUP','Session + job jinda'],['screen','Nahi chalaya']]}],
 [[['loopback app','127.0.0.1:3000.'],['nginx','80/443.']],{title:'Mera deploy lab (asli)',head:H,rows:[['Asli VPS','Nahi'],['systemd unit','Offline verify only'],['App band -> wapas','502 -> 200'],['Port 80 non-root','EACCES']]}],
 [[['df -i','Inode jaanch.'],['/proc/PID/fd','Truncate trick.']],{title:'Mere disk/runaway tests (asli)',head:H,rows:[['rm chalte writer ke saath','df 99%, du 1.1M'],['truncate via /proc fd','11% (3.2M)'],['Inodes 2000','ENOSPC at 17% space'],['TERM ignored process','KILL se gayi']]}],
 [[['uptime','Load average.'],['USE','Util, Saturation, Errors.']],{title:'Interview (mere idle VM)',head:H,rows:[['uptime','0.31 0.24 0.11'],['free available','7398 MB'],['iostat r_await','2.63 ms'],['ss timewait','200 (curl ke baad)']]}],
 [[['ss -ltnp','PID dikhata.'],['TERM phir KILL','Graceful pehle.']],{title:'Interview (mere numbers)',head:H,rows:[['ss -ltnp :3000','node pid=351'],['2nd bind','EADDRINUSE'],['kill -TERM','SIGTERM: closing'],['non-root port 80','EACCES (limit 1024)']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Bash Scripting & Automation.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch113-a.cjs')[0].slug,'Agla stage 7.5: Git & GitHub Advanced — Git Internals & Branching Strategy.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

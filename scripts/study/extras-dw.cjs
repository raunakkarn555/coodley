// Extra depth for Stage 7.2 · Network Security & Troubleshooting · 10 topics
const T=[...require('./ch103-a.cjs'),...require('./ch103-b.cjs')].map(t=>t.slug);
const P=require('./ch102-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['C','Sirf haqdar padhe.'],['I','Badle nahi.']],{title:'Mere saboot (asli)',head:H,rows:[['Plaintext "new visitor"','App port 4 packets, ssh 2222 par 0'],['SHA-256 100 vs 900','133/256 bit alag'],['AES-GCM 1 bit','InvalidTag'],['Koi attack','Maine nahi chalaya']]}],
 [[['DROP','Timeout.'],['REJECT','Turant refused.']],{title:'Mera firewall lab (asli)',head:H,rows:[['DROP 8000','Timeout 3.004 s'],['REJECT / band port','Refused 0.000 s'],['Default-deny + ESTABLISHED + NEW 8000','8000 ok, 8001 timeout'],['Client bina state rule','Outbound connect fail']]}],
 [[['Forward proxy','Client ki taraf.'],['Reverse proxy','Server ke aage.']],{title:'Mera sandbox (asli)',head:H,rows:[['example.com via proxy','CONNECT 403'],['pypi.org cert issuer','Sandbox proxy ka'],['WireGuard','Unknown device type'],['ssh -D SOCKS','Chala']]}],
 [[['AES','Symmetric.'],['Ed25519','Signature.']],{title:'Mere crypto numbers (asli)',head:H,rows:[['AES-GCM 11 B','27 B (16 tag)'],['Ed25519 sig','64 B; tamper InvalidSignature'],['plain sha256','~2.2 million/s'],['PBKDF2 600000 / scrypt','0.096 s / 0.089 s']]}],
 [[['Host key','Server ki pehchan.'],['known_hosts','Yaad rakho.']],{title:'Mera OpenSSH (asli)',head:H,rows:[['Galat key','Permission denied'],['644 key','UNPROTECTED PRIVATE KEY FILE'],['Host key badli','HOST IDENTIFICATION HAS CHANGED'],['-L, -R, -D','Teeno chale']]}],
 [[['L4','IP/port.'],['L7','Path/header.']],{title:'Mera nginx LB (asli)',head:['Algo','Baant / total'],rows:[['Round robin','100/100/100, 0.70 s'],['least_conn','139/140/21, 0.35 s'],['B2 band','B1 30 + B3 30'],['Sab band','502']]}],
 [[['ss','Kaun sun raha.'],['curl -w','Hisse ka time.']],{title:'Mere tools (asli)',head:H,rows:[['Mile','ss, ip, iptables, nft, nc, wget, curl'],['Nahi mile','tcpdump, traceroute, nmap, mtr, dig'],['Use kiya','Mera Python capture/ping/traceroute']]}],
 [[['Timeout','Gira.'],['Refused','Band port.']],{title:'Mere 3 faults (asli)',head:['Fault','Lakshan'],rows:[['A DNS galat IP','exit 7 after 3.075 s'],['B app 127.0.0.1','exit 7 turant'],['C firewall DROP','exit 28 after 4.002 s'],['Sab fix ke baad','200 OK']]}],
 [[['-L','Apne taraf port.'],['-R','Server ke taraf.']],{title:'Mera SSH tunnel (asli)',head:H,rows:[['-L 18081','App ka jawab mila'],['-R 19090','/state mila'],['Forwarding band','curl exit 56'],['Cloudflare Tunnel','Nahi chalaya']]}],
 [[['Segment','Kaun kahan kab.'],['Hisse','dns, connect, ttfb, download.']],{title:'Interview: slow for some (mera lab)',head:H,rows:[['A slow link','/big 3.514 s, /small 0.0025 s'],['C slow DNS','dns 1.502 s'],['D SYN drop','connect ~1.01-1.03 s (4/4)'],['B 5% loss','Koi asar nahi dikha']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Application Layer — DNS, HTTP, HTTPS & TLS.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch104-a.cjs')[0].slug,'Agla stage 7.3: DBMS Fundamentals, ER Model & Normalization.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

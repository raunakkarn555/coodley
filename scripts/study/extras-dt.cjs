// Extra depth for Stage 7.2 · IP Addressing, Subnetting & Routing · 13 topics
const T=[...require('./ch100-a.cjs'),...require('./ch100-b.cjs'),...require('./ch100-c.cjs')].map(t=>t.slug);
const P=require('./ch99-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['Private','10/8, 172.16/12, 192.168/16.'],['Class','Aaj sirf padhai.']],{title:'Meri jaanch (Python)',head:H,rows:[['10.1.1.1','private True'],['172.15.0.1 / 172.32.0.1','False / False'],['100.64.0.1','False (CGNAT)'],['Mera eth0','192.0.2.2 (documentation range)']]}],
 [[['/n','Network bits.'],['Hosts','2^(32-n) - 2.']],{title:'Masks (mera Python)',head:H,rows:[['/26','255.255.255.192, 62 hosts'],['/20','255.255.240.0, 4094'],['/17','255.255.128.0, 32766'],['/30','255.255.255.252, 2']]}],
 [[['Block size','256 - mask octet.'],['Broadcast','Aakhri address.']],{title:'Subnetting (mera Python)',head:H,rows:[['192.168.10.77/26','net .64, bcast .127'],['172.16.45.130/20','net 172.16.32.0, bcast 172.16.47.255'],['200.1.1.200/25','net .128, bcast .255'],['10.5.5.5/30','net .4, bcast .7']]}],
 [[['NAT','Address badla.'],['PAT','Port bhi.']],{title:'Mera NAT lab (asli)',head:H,rows:[['Bina NAT','ping/TCP fail'],['NAT ke baad','ping ttl 62, TCP ok'],['Server ne dekha','203.0.113.1'],['Same port 50000 x2','50000 aur 28820']]}],
 [[['DORA','Discover, Offer, Request, Ack.'],['Ports','UDP 67/68.']],{title:'DHCP (mera DISCOVER)',head:H,rows:[['Packet maine banaya','244 byte, bheja nahi'],['Asli DHCP','Nahi chalaya']]}],
 [[['IPv6','128 bit.'],['::','Ek hi baar.']],{title:'IPv6 (mera Python)',head:H,rows:[['2^32 / 2^128','4294967296 / 340282366920938463463374607431768211456'],['/64','2^64 addresses'],['Compressed','2001:db8::ff00:42:8329'],['VM me IPv6','Nahi']]}],
 [[['LPM','Sabse lamba prefix.'],['Default','0.0.0.0/0.']],{title:'Mera LPM test (asli)',head:H,rows:[['10.9.9.9','/8 route'],['10.1.9.9','/16 route'],['10.1.2.7','/24 route'],['8.8.8.8','Network is unreachable']]}],
 [[['RIP','Hop count.'],['OSPF','Cost, Dijkstra.']],{title:'Mera toy graph',head:H,rows:[['OSPF jaisa A->E','Cost 4, A,B,D,E'],['RIP jaisa A->E','2 hops, A,B,E (cost 21)'],['Asli daemons','Nahi chalaye']]}],
 [[['TTL','Hop ginti.'],['ICMP 11','Time exceeded.']],{title:'Mera ping/traceroute (asli)',head:H,rows:[['ping 192.0.2.1','0.152 ms'],['Lab ping','ttl 62'],['Hop 1/2','192.168.1.1, 203.0.113.2 (type 11)'],['Hop 3','198.51.100.2 (type 3 code 3)']]}],
 [[['VLSM','Bade pehle.'],['Prefix','32 - k.']],{title:'VLSM (mera Python)',head:H,rows:[['100 hosts','/25 192.168.5.0'],['50 / 25 / 10','/26 .128, /27 .192, /28 .224'],['2 hosts','/30 .240'],['Judge','Nahi chalaya']]}],
 [[['Lab traceroute','Apna tool.'],['Internet','Nahi chala.']],{title:'Practice (mera lab)',head:H,rows:[['3 hops','0.094, 0.030, 0.016 ms'],['Manzil','type 3 code 3'],['Asli internet traceroute','Nahi chalaya']]}],
 [[['NAT','Source badla.'],['Table','State.']],{title:'Interview: NAT',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli data','Mera NAT lab']]}],
 [[['Per-hop','LPM, TTL, naya frame.'],['End','NAT, server.']],{title:'Interview: packet ka safar',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli data','ARP, ttl 62, 3 hops, NAT'],['DNS, TLS, BGP','Nahi chalaya']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Network Fundamentals & Layered Models.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch101-a.cjs')[0].slug,'Agla chapter: Transport Layer — TCP & UDP.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

// Extra depth for Stage 7.2 · Network Fundamentals & Layered Models · 12 topics
const T=[...require('./ch99-a.cjs'),...require('./ch99-b.cjs'),...require('./ch99-c.cjs')].map(t=>t.slug);
const P=require('./ch98-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['LAN','Chhota, apna.'],['WAN','Bada, ISPs.']],{title:'Mera LAN (asli)',head:H,rows:[['eth0','192.0.2.2/24'],['Gateway','192.0.2.1'],['Gateway MAC','02:fc:00:00:00:05'],['Bahar ke sites','Block (proxy 403)']]}],
 [[['Circuit','Raasta reserve.'],['Packet','Tukde, share.']],{title:'Mera hisaab (toy)',head:H,rows:[['1 Mbps / 100 kbps','Circuit: 10 users'],['Packet, 35 users','P(>10 active) = 0.0004'],['Maanyata','Users independent']]}],
 [[['L/R','Transmission.'],['d/s','Propagation.']],{title:'Delay (hisaab + asli)',head:H,rows:[['1500 B, 100 Mbps','120 us'],['1500 B, 1 Gbps','12 us'],['1000 km, 2e8 m/s','5.0 ms (speed andaza)'],['Loopback RTT','Median 4.1 us, p99 33.4 us']]}],
 [[['L2','Ethernet type.'],['L7','HTTP text.']],{title:'Mera capture (asli)',head:H,rows:[['L2','type 0x0800'],['L3','proto 6, ttl 64'],['L4','tcp 41358>8765'],['L7','GET /index.html HTTP/1.1']]}],
 [[['TCP/IP','4 layers.'],['Mapping','OSI 5-7 = Application.']],{title:'Mapping (mera capture)',head:H,rows:[['Link','Ethernet 0x0800'],['Internet','IP proto 6'],['Transport','TCP'],['Application','HTTP text']]}],
 [[['Header','Har layer ka.'],['Frame','Link ka naam.']],{title:'Frame sizes (asli)',head:H,rows:[['SYN','74 = 14+20+40'],['GET','153 = 14+20+32+87'],['Response','251 = 14+20+32+185'],['MTU','lo 65536, eth0 1400']]}],
 [[['Hub','Sabko.'],['Switch','MAC seekhta.']],{title:'Mera toy switch',head:H,rows:[['A->B pehli baar','Flood 1,2,3'],['B->A','Port 0'],['A->B dobara','Port 1'],['Asli hardware','Nahi chalaya']]}],
 [[['ARP','IP se MAC.'],['Broadcast','ff:ff:ff:ff:ff:ff.']],{title:'Mera ARP (asli)',head:H,rows:[['Request','02:fc:00:00:00:01 poochha 192.0.2.1'],['Reply','02:fc:00:00:00:05'],['Phir','TCP SYN, RST+ACK (port 9)']]}],
 [[['Parity','1 bit.'],['CRC','Polynomial.']],{title:'Error detection (mere tests)',head:H,rows:[['Parity','1-bit pakda, 2-bit nahi'],['Checksum','Words swap: miss'],['CRC32','0/20000 miss (1-bit, 2-bit)'],['Mera bug','Odd-length verify galat']]}],
 [[['Capture','Apna Python.'],['Wireshark','Nahi chalaya.']],{title:'Practice (asli, mera capture)',head:H,rows:[['Packets','12 unique, 24 lines'],['Handshake','S, SA, A'],['GET / response / body','87 / 185 / 6 B'],['Wireshark, judge','Nahi chalaya']]}],
 [[['OSI','7 layers.'],['Example','HTTP GET.']],{title:'Interview: OSI',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli data','Mera lo capture']]}],
 [[['Hub','L1.'],['Router','L3.']],{title:'Interview: hub/switch/router',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli data','Toy switch, VM gateway']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla stage ka chapter: File Systems, I/O & Disk Scheduling.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch100-a.cjs')[0].slug,'Agla chapter: IP Addressing, Subnetting & Routing.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

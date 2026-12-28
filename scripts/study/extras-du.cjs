// Extra depth for Stage 7.2 · Transport Layer — TCP & UDP · 14 topics
const T=[...require('./ch101-a.cjs'),...require('./ch101-b.cjs'),...require('./ch101-c.cjs')].map(t=>t.slug);
const P=require('./ch100-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['Port','16 bit.'],['4-tuple','Connection pehchan.']],{title:'Mera port test (asli)',head:H,rows:[['Server','10.9.0.2:7301'],['3 clients ke ports','43048, 43056, 43064'],['Double bind','Address already in use'],['Ephemeral range','32768-60999']]}],
 [[['UDP header','8 byte.'],['Guarantee','Koi nahi.']],{title:'Mera UDP test (asli)',head:H,rows:[['udplen','17 = 8 + 9'],['Frame','51 B'],['10% loss','903 of 1000'],['Mera bug','OUTPUT par rule: sendto EPERM']]}],
 [[['Seq','Byte ki ginti.'],['Ack','Agla chahiya byte.']],{title:'Mera capture (asli)',head:H,rows:[['SYN seq','1237431408'],['SYN-ACK ack','1237431409'],['5 byte ke baad ack','1237431414'],['Options','MSS 1460, SACK, TS, WS 10']]}],
 [[['3-way','S, SA, A.'],['4-way','FA, A, FA, A.']],{title:'Mera handshake/close (asli)',head:H,rows:[['TIME-WAIT','Server par (jisne pehle band kiya)'],['SYN 0.6 s dropped','connect 1.007 s'],['TIME_WAIT duration','Nahi naapi']]}],
 [[['Fast retransmit','3 dup ack.'],['RTO','~200 ms+.']],{title:'Retransmission (asli)',head:H,rows:[['5% loss, 2 MB','45 fast retransmit, 0 timeouts'],['ss rto','216 ms'],['Lab RTT','~0.1 ms (WAN nahi)']]}],
 [[['rwnd','Receiver ka window.'],['Zero window','Sender ruka.']],{title:'Mera flow test (asli)',head:H,rows:[['Receiver nahi padhe','Sender 14,336 B par ruka'],['ss','rwnd_limited 100%, Send-Q 7944'],['Baad me','14,336 B mile, kuch nahi khoya']]}],
 [[['cwnd','Network ka andaza.'],['AIMD','Dheere badho, aadha.']],{title:'Congestion (asli, tbf 20 Mbit)',head:['Algo','Mbit/s'],rows:[['reno','19.1'],['cubic','19.1'],['bbr','18.9'],['Bufferbloat connect','0.014 ms idle, 36.5 ms bulk'],['WAN delay','Emulate nahi hua']]}],
 [[['HOL','Ek kho gaya, sab ruke.'],['QUIC','UDP par streams.']],{title:'HOL test (asli, 5% loss)',head:['Proto','Latency'],rows:[['TCP (1000)','p50 0.16, p99 195.20, max 213.54 ms'],['UDP (942)','p50 0.14, p99 0.28, max 1.06 ms'],['Tulna','Barabar nahi']]}],
 [[['Backlog','Queue seema.'],['SYN cookies','State bina.']],{title:'Mera backlog test (asli, apna lab)',head:H,rows:[['listen(1), 6 connects','2 ok, 4 timeout'],['ListenOverflows/Drops','24 / 24'],['syncookies','1'],['Spoofed SYN flood','Nahi chalaya']]}],
 [[['Echo','Wahi lautao.'],['Byte-stream','Message sima nahi.']],{title:'Practice: echo (asli)',head:H,rows:[['Client ne','hello bheja, hello mila'],['Capture','S SA A PA A PA A FA A FA A'],['Node.js, judge','Nahi chalaya']]}],
 [[['UDP','Bina guarantee.'],['TCP','Sab milega.']],{title:'Practice: UDP vs TCP (asli)',head:H,rows:[['UDP 10% loss','903/1000'],['TCP 5% loss','1000/1000, p99 195.20 ms'],['UDP 5% loss','942/1000, p99 0.28 ms']]}],
 [[['TCP','Reliable.'],['UDP','8 byte header.']],{title:'Interview: TCP vs UDP',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli data','p99 195.20 vs 0.28 ms']]}],
 [[['SYN','Number sync.'],['ACK +1','SYN ek number kharch.']],{title:'Interview: handshake',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli data','1237431408 -> 1237431409 -> 3889073891']]}],
 [[['rwnd','Receiver.'],['cwnd','Network.']],{title:'Interview: flow vs congestion',head:H,rows:[['Mera tareeka','Naapi hui cheez nahi'],['Asli data','14,336 B stall; ~19 Mbit/s tbf']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: IP Addressing, Subnetting & Routing.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch102-a.cjs')[0].slug,'Agla chapter: Application Layer — DNS, HTTP, HTTPS & TLS.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

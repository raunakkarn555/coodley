// Extra depth for Stage 5.1 · Core System Design Concepts · 10 topics
const T=[...require('./ch74-a.cjs'),...require('./ch74-b.cjs'),...require('./ch74-c.cjs')].map(t=>t.slug);
const P=require('./ch73-d.cjs').slice(-1)[0].slug;
const X=[
 [[['Vertical','Ek machine bada.'],['Horizontal','Zyada machines.']],{title:'Amdahl (asli, 2 core)',head:['Serial hissa','Speedup'],rows:[['0%','1.94x'],['10%','1.73x'],['30%','1.53x']]}],
 [[['L4','IP aur port.'],['L7','HTTP dekhta.']],{title:'LB simulation (mera model)',head:['Algorithm','Mean / p99'],rows:[['Round-robin','34.6 / 231.1 ms'],['Random','49.7 / 291.6 ms'],['Least connections','12.7 / 78.4 ms'],['IP hash','63.0 / 383.3 ms']]}],
 [[['Stateless','State bahar.'],['Sticky','Ek user, ek server.']],{title:'Sticky (simulation)',head:['Cheez','Natija'],rows:[['Server girne par session gaya','9.6% users'],['Zipf par load max/avg','1.94']]}],
 [[['C','Latest data.'],['A','Har request ka jawab.']],{title:'Partition 3|2 (simulation)',head:['Type','Natija'],rows:[['CP','674 swikar, 326 mana'],['AP','1000 swikar, alag aakhri value']]}],
 [[['E','Latency vs consistency.'],['Quorum','R + W > N.']],{title:'Stale read (simulation)',head:['R, W','Stale'],rows:[['1, 1','28.81%'],['1, 2','14.35%'],['2, 1','8.19%'],['2, 2','0.00%']]}],
 [[['Atomicity','Poora ya kuchh nahi.'],['Durability','Commit pakka.']],{title:'SQLite commit (asli)',head:['Mode','Time (2000 commit)'],rows:[['FULL + DELETE','1654 ms'],['FULL + WAL','397 ms'],['NORMAL + WAL','28 ms']]}],
 [[['RYW','Apna likha dikhe.'],['Monotonic','Purana wapas nahi.']],{title:'Session guarantee (simulation)',head:['Padhna','RYW tuta','Monotonic tuta'],rows:[['Random replica','38.5%','12.72%'],['Sticky replica','38.4%','0.00%'],['Primary','0.0%','0.00%']]}],
 [[['Order','Kram maayne.'],['p99','Average nahi.']],{title:'Latency (asli, sandbox)',head:['Cheez','Time'],rows:[['Cache chase 16 KB','1.35 ns'],['Chase 512 MB','210.14 ns'],['Loopback TCP p50','34.2 us'],['4 KB write + fsync p50','196.0 us']]}],
 [[['Maanyata','Pehle likho.'],['Peak','Avg ka 3 guna.']],{title:'Udaharan (hisaab)',head:['Cheez','Natija'],rows:[['Read QPS avg','57,870'],['Storage 5 saal (1 copy)','91.2 TB'],['Peak egress','27.8 Gbit/s']]}],
 [[['Series','Guna.'],['Parallel','1 - (1-a)^n.']],{title:'Downtime (365 din)',head:['Uptime','Saal me'],rows:[['99.9%','8.76 ghante'],['99.99%','52.6 min'],['99.999%','5.3 min']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Intervals & Monotonic Stack/Queue.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch75-a.cjs')[0].slug,'Agla chapter: Caching Deep Dive.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

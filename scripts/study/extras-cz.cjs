// Extra depth for Stage 5.3 · Kubernetes & Cloud Basics · 8 topics
const T=[...require('./ch80-a.cjs'),...require('./ch80-b.cjs')].map(t=>t.slug);
const P=require('./ch79-b.cjs').slice(-1)[0].slug;
const X=[
 [[['Pod','Sabse chhoti ikai.'],['Secret','Base64, encryption nahi.']],{title:'Asli (offline python client)',head:['Cheez','Natija'],rows:[['Typo field + missing name','ValidationError (2 errors)'],['Secret decode','p@ssw0rd'],['Cluster/kubectl','Nahi chala']]}],
 [[['apply','Declarative.'],['Context','Galat cluster ka khatra.']],{title:'Ansible analog (asli, kubectl nahi)',head:['Run','changed'],rows:[['Run 1','2'],['Run 2','0'],['Drift --check','1'],['Apply ke baad','0']]}],
 [[['Readiness','Traffic dena ya nahi.'],['Liveness','Restart.']],{title:'Meri script, asli processes (Kubernetes nahi)',head:['Setup','Fail'],rows:[['Rolling, readiness OFF','97/326'],['Rolling, readiness ON','0/329'],['Recreate, OFF','94/140'],['Recreate, ON','103/148']]}],
 [[['ClusterIP','Andar ka pata.'],['LoadBalancer','Cloud LB.']],{title:'nginx round-robin (asli, kube-proxy nahi)',head:['Cheez','Natija'],rows:[['3000 requests, 3 backends','1000/1000/1000'],['Ek backend band','1000/1000 ok (nginx retry)']]}],
 [[['Ingress','Niyam.'],['Controller','Asli proxy.']],{title:'nginx 1.24 (asli, controller nahi)',head:['Request','Gaya'],rows:[['a.local/','web'],['a.local/api/x','api (round-robin)'],['b.local/','blog'],['SNI a.local / b.local','CN a.local / CN b.local']]}],
 [[['HPA','Formula.'],['Stabilization','Flapping rokta.']],{title:'Toy sim (HPA nahi chala)',head:['Stabilization','Changes','Overload s'],rows:[['0 s','36.0','49/1800'],['300 s','4.4','24/1800']]}],
 [[['S3','Object storage.'],['SQS','Visibility timeout.']],{title:'moto emulator (AWS nahi)',head:['Test','Natija'],rows:[['Versioning 2 writes','2 versions'],['Delete ke baad get','NoSuchKey, 2 versions'],['Visibility timeout','0 turant, 1 baad me'],['maxReceiveCount 2','DLQ 1']]}],
 [[['Plan','Kya badlega.'],['State','Record.']],{title:'Ansible + mera toy (Terraform nahi)',head:['Cheez','Natija'],rows:[['Ansible run 2','changed=0'],['Toy plan 2','khaali'],['Toy state lost','dobara create chahe']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Microservices Architecture.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch81-a.cjs')[0].slug,'Agla stage: System Design Practice.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

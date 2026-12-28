// Extra depth for Stage 7.5 · GitHub Collaboration & Automation · 12 topics
const T=[...require('./ch115-a.cjs'),...require('./ch115-b.cjs'),...require('./ch115-c.cjs')].map(t=>t.slug);
const P=require('./ch114-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['PR','Branch ko main me milane ki request.'],['Draft','Adhoora, feedback chahiye.']],{title:'PR (theory + local hissa)',head:H,rows:[['Asli PR','Nahi chalaya'],['feature branch push','Chala (local bare)'],['Squash merge','Padha hua'],['gh login','Nahi, kuch post nahi']]}],
 [[['feat','Minor.'],['feat!','Major.']],{title:'Mere commit toy (asli)',head:H,rows:[['6 commits','5 conventional, 1 skip'],['Bump','major (v2.0.0)'],['Trailers','Fixes #12 nikla'],['Sabse lamba subject','28 akshar']]}],
 [[['nit','Chhoti pasand.'],['blocking','Merge rokta.']],{title:'Review (meri rai)',head:H,rows:[['Code par baat','Insaan par nahi'],['Style','Linter CI me'],['Praise','Bhi likho'],['Asli review','Nahi chalaya']]}],
 [[['CODEOWNERS','Pattern aur owner.'],['Required check','Merge se pehle pass.']],{title:'Mere toys (asli)',head:H,rows:[['Direct push main','pre-receive declined'],['Force push','Bhi block'],['payments owners','2'],['Asli protection','Nahi chalaya']]}],
 [[['label','Chhoti list.'],['issue form','YAML template.']],{title:'Mere YAML checks (asli)',head:H,rows:[['bug.yml body[0]','textarea'],['dependabot.yml','dict parse ok'],['GitHub render','Nahi dekha'],['Projects/labels','Nahi chalaya']]}],
 [[['on','Trigger.'],['jobs','Parallel kaam.']],{title:'Mere CI steps (asli, local)',head:H,rows:[['npm ci, lint, test','rc 0, pass 1'],['Test tod kar','rc 1'],['Lint tod kar','2 errors, rc 1'],['Lockfile bina','EUSAGE']]}],
 [[['origin','Aapka fork.'],['upstream','Original.']],{title:'Mere fork test (local bare, asli)',head:H,rows:[['Behind','1 commit'],['merge --ff-only','Sync ho gaya'],['Rebase feature','Seedhi history'],['upstream me branch','Nahi gayi']]}],
 [[['tag','Version label.'],['changelog','Kya badla.']],{title:'Release (toy + theory)',head:H,rows:[['Next version toy','v1.0.0 se v2.0.0'],['Type ginti','fix 2, feat 2, docs 1'],['semantic-release','Nahi chalaya'],['GitHub Release','Nahi banaya']]}],
 [[['G','Achhi signature.'],['N','Signature nahi.']],{title:'Mere signing tests (asli)',head:H,rows:[['Signed / unsigned','G / N'],['verify-commit','Good git signature'],['amend (bina -S)','N'],['Doosri key','U']]}],
 [[['pull_request','Trigger.'],['npm ci','Lockfile se.']],{title:'Practice CI (asli, local)',head:H,rows:[['npm test','pass 1, rc 0'],['Tod kar','rc 1'],['eslint','2 problems'],['Judge/Actions','Nahi chala']]}],
 [[['template repo','Naye project ek jaise.'],['CODEOWNERS','Review owners.']],{title:'Build template (asli hissa)',head:H,rows:[['ci.yml','yamllint pass'],['bug.yml','parse ok'],['CODEOWNERS toy','Sahi owners'],['Template setting','Nahi chalaya']]}],
 [[['GitHub Flow','Chhoti branch + PR.'],['squash','Saaf history.']],{title:'Interview (mera tareeka)',head:H,rows:[['Branches','Chhoti, 1-2 din'],['Main','Protected'],['CI','Har PR par'],['Asli GitHub','Nahi chalaya']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Rewriting History & Power Tools.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch116-a.cjs')[0].slug,'Agla unit 8: OOP & Low Level Design — OOP Pillars & Core Concepts.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

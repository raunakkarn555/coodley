// Extra depth for Stage 7.5 · Git Internals & Branching Strategy · 14 topics
const T=[...require('./ch113-a.cjs'),...require('./ch113-b.cjs'),...require('./ch113-c.cjs')].map(t=>t.slug);
const P=require('./ch112-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['blob','File ka content.'],['tree','Folder ki list.']],{title:'Mere object tests (asli)',head:H,rows:[['hash-object vs sha1sum','Dono ce013625...'],['Same content 2 files','1 blob'],['Loose objects','95 se 5 (gc ke baad)'],['Ref file size','41 byte']]}],
 [[['index','Staging area.'],['HEAD','Pichhla commit.']],{title:'Mere staging tests (asli)',head:H,rows:[['add -p 9 line','Ek hunk, dono staged'],['add -p 60 line','Sirf line 3 staged'],['Status','MM'],['restore --staged','Unstage, badlav bacha']]}],
 [[['branch','41 byte ref.'],['HEAD','Branch ka pointer.']],{title:'Mere branch tests (asli)',head:H,rows:[['Naye branch (3)','0 naye objects'],['.git/HEAD','ref: refs/heads/feature'],['branch -d unmerged','Mana, -D se gaya'],['fsck','dangling commit dikha']]}],
 [[['fast-forward','Pointer aage.'],['three-way','2 parents.']],{title:'Mere merge tests (asli)',head:H,rows:[['Main peeche','Fast-forward, 1 parent'],['--no-ff','2 parents'],['Dono aage','Merge made by ort'],['--ff-only diverged','rc 128']]}],
 [[['<<<<<<<','Ours shuru.'],['>>>>>>>','Theirs ant.']],{title:'Mere conflict tests (asli)',head:H,rows:[['Status','UU'],['ls-files -u','3 stages'],['--ours / --theirs','green / red'],['merge --abort','Dirty 0']]}],
 [[['fetch','Sirf laata.'],['pull','fetch + merge.']],{title:'Mere remote tests (bare repo, asli)',head:H,rows:[['Fetch ke baad','main 1, origin/main 2'],['Pull','Fast-forward'],['Diverged push','rejected fetch first'],['pull --ff-only','Fail']]}],
 [[['.gitignore','Untracked par.'],['--cached','Untrack.']],{title:'Mere ignore/config tests (asli)',head:H,rows:[['check-ignore -v','Rule line dikhi'],['Tracked cfg.local','Ignore ke baad bhi M'],['Global excludes','*.swp chhupi'],['show-origin','Local vs global']]}],
 [[['GitHub Flow','Chhoti branch + PR.'],['Trunk','Roz main.']],{title:'Strategies (theory, mera samajh)',head:H,rows:[['GitHub Flow','Web app, simple'],['Git Flow','Release-heavy'],['Trunk-based','Feature flags + CI'],['Asli team par','Nahi chalaya']]}],
 [[['annotated','Alag tag object.'],['SemVer','MAJOR.MINOR.PATCH.']],{title:'Mere tag tests (asli)',head:H,rows:[['Lightweight type','commit'],['Annotated type','tag'],['describe','v0.2.1-1-g6587c90'],['push bina --tags','0 tags']]}],
 [[['conflict','Ek line, do badlav.'],['abort','Wapas.']],{title:'Practice lab (asli)',head:H,rows:[['Merge A into B','CONFLICT app.cfg'],['Resolve','color=orange size=20'],['Markers bache','0'],['Judge','Nahi chalaya']]}],
 [[['cat-file','Object kholo.'],['ls-tree','Tree dekho.']],{title:'Practice .git (asli)',head:H,rows:[['cat-file -t HEAD','commit'],['ls-tree HEAD','blob a.txt, tree d'],['cat-file -s a.txt','6'],['Judge','Nahi chalaya']]}],
 [[['merge','2 parents.'],['rebase','Naye hash.']],{title:'Interview (mere numbers)',head:H,rows:[['Topic tip','a3482bf se c5cbf72'],['ORIG_HEAD','Purana tip'],['Rebase ke baad','Seedhi line'],['Rule','Push hue par rebase nahi']]}],
 [[['fetch','origin/main update.'],['pull','Working dir bhi.']],{title:'Interview (mere numbers)',head:H,rows:[['fetch','main wahin'],['pull','Fast-forward'],['Diverged','--ff-only fail'],['Stale status','Fetch tak purana']]}],
 [[['HEAD','Abhi ki jagah.'],['detached','Seedha commit.']],{title:'Interview (mere numbers)',head:H,rows:[['Detached','HEAD detached at e8d8402'],['Branch badlo','Chetavani: 1 commit peeche'],['Bachao','git branch rescue'],['reflog','Hash wapas']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla stage: Linux & Bash CLI — Processes, Services, Networking & Servers on Linux.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch114-a.cjs')[0].slug,'Agla chapter: Rewriting History & Power Tools.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

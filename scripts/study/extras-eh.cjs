// Extra depth for Stage 7.5 · Rewriting History & Power Tools · 16 topics
const T=[...require('./ch114-a.cjs'),...require('./ch114-b.cjs'),...require('./ch114-c.cjs')].map(t=>t.slug);
const P=require('./ch113-a.cjs')[0].slug;
const H=['Cheez','Natija'];
const X=[
 [[['amend','Pichhla commit badlo.'],['fixup','Purane ke liye.']],{title:'Mere amend tests (asli)',head:H,rows:[['amend --no-ff hash','d14fd41 se 704dbf5'],['reflog','commit (amend) purana bacha'],['fixup + autosquash','fixup! c1 c1 me ghusa'],['f1 content','n']]}],
 [[['soft','HEAD hi.'],['hard','Sab.']],{title:'Mere reset tests (asli)',head:H,rows:[['--soft','Status M, content bacha'],['--mixed','Status unstaged'],['--hard','Status khaali, a1'],['Unstaged edit','hard se gayi']]}],
 [[['revert','Ulta commit.'],['-m 1','Merge ke liye.']],{title:'Mere revert tests (asli)',head:H,rows:[['revert HEAD','Revert A2 naya commit'],['Commits','3'],['Merge bina -m','Error'],['Merge -m 1','Chala, s file gayi']]}],
 [[['squash','Message mila ke jodo.'],['drop','Hata do.']],{title:'Mere rebase -i test (asli)',head:H,rows:[['8 wip commits','3 commits'],['wip 5 drop','w5 gayab'],['Purana tip e94d97c','Abhi commit'],['reflog rebase lines','10']]}],
 [[['stash -u','Untracked bhi.'],['pop','Lagao + hatao.']],{title:'Mere stash tests (asli + mixed)',head:H,rows:[['push -m','stash@{0} wip a'],['Bina -u','untracked wahin'],['-u','Untracked hat gayi'],['apply/pop natija','Saaf nahi, claim nahi']]}],
 [[['-x','Source hash jodta.'],['--abort','Wapas.']],{title:'Mere cherry-pick tests (asli)',head:H,rows:[['Diverged','d71a42d se 3b3b96f'],['Same parent','Wahi hash'],['Dobara pick','Empty, --skip'],['Conflict','UU, abort dirty 0']]}],
 [[['reflog','Local diary.'],['HEAD@{1}','Pichhla ek.']],{title:'Mere reflog tests (asli)',head:H,rows:[['reset --hard HEAD~4','9 se 4 commits'],['reset --hard HEAD@{1}','Wapas 9'],['Delete branch','dangling commit'],['Unstaged edit','Nahi bachi']]}],
 [[['bisect run','Auto binary search.'],['reset','Khatam par.']],{title:'Mere bisect test (asli)',head:H,rows:[['Commits','17'],['Result','7c45682 first bad'],['Steps (Git)','roughly 3'],['reset -q','Invalid, meri galti']]}],
 [[['-S','Ginti badli.'],['-G','Diff regex.']],{title:'Mere blame/log tests (asli)',head:H,rows:[['log -S gamma','add gamma'],['log -G BETA','uppercase beta'],['log -L1,2','Line history'],['blame -w','Whitespace ignore']]}],
 [[['worktree','Ek repo kai folders.'],['submodule','Nested repo.']],{title:'Mere worktree test (asli)',head:H,rows:[['worktree add -b fix-x','Naya folder'],['.git file','gitdir: ...'],['list','2 entries'],['Submodule','Nahi chalaya']]}],
 [[['pre-commit','Commit se pehle.'],['--no-verify','Bypass.']],{title:'Mere hooks tests (asli)',head:H,rows:[['console.log commit','rc 1 roka'],['Bad message','rc 1'],['--no-verify','rc 0'],['Fresh clone','Hook nahi, commit chala']]}],
 [[['reword','Message.'],['squash','Jodo.']],{title:'Practice messy -> 3 (asli)',head:H,rows:[['Commits pehle','8'],['Baad','3'],['Dropped','wip 5'],['Judge','Nahi chalaya']]}],
 [[['reflog','Diary.'],['--hard','Khatarnak.']],{title:'Practice recover (asli)',head:H,rows:[['Pehle','9 commits'],['Reset ke baad','4'],['Recover ke baad','9'],['Judge','Nahi chalaya']]}],
 [[['good/bad','Range do.'],['run','Auto.']],{title:'Practice bisect (asli)',head:H,rows:[['Planted bug','1+1 se 1+2'],['First bad','7c45682'],['Steps','roughly 3'],['Judge','Nahi chalaya']]}],
 [[['rotate','Sabse pehle.'],['filter-repo','History se hatao.']],{title:'Interview secret (mere numbers, local)',head:H,rows:[['rm + commit','Secret history me 2'],['filter-repo','Secret 0, commits 4 se 2'],['Force push, gc se pehle','Purana object padha ja sakta'],['gc --prune=now','Object gaya']]}],
 [[['revert','Ulta commit.'],['-m 1','Merge parent.']],{title:'Interview revert (mere numbers)',head:H,rows:[['revert HEAD','Revert A2, 3 commits'],['Merge bina -m','Error'],['reset + force','History badalti'],['Asli GitHub','Nahi chalaya']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Git Internals & Branching Strategy.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch115-a.cjs')[0].slug,'Agla chapter: GitHub Collaboration & Automation.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

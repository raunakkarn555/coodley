// Extra depth for Stage 6.1 · Portfolio Website & GitHub · 7 topics
const T=[...require('./ch83-a.cjs'),...require('./ch83-b.cjs')].map(t=>t.slug);
const P=require('./ch82-b.cjs').slice(-1)[0].slug;
const X=[
 [[['Viewport meta','Mobile fit.'],['Compressed images','Tez load.']],{title:'Heavy vs light (asli, throttled 1.6 Mbps)',head:['Page','Size','Load','scrollWidth@375'],rows:[['Heavy (3 JPEG)','~8.5 MB','41.8 s','3616'],['Light (3 webp, lazy)','~229 KB','0.2 s','375']]}],
 [[['Project card','5 cheezein.'],['Screenshot','Chhoti, size ke saath.']],{title:'Link ka text (asli, resume PDF test)',head:['Tarika','URL text me'],rows:[['Sirf anchor text','Nahi'],['Text = URL','Haan']]}],
 [[['Commit message','Kya aur kyu.'],['Graph','Saboot nahi.']],{title:'Backdate test (asli, local git)',head:['Commit','Date'],rows:[['"fix" (GIT_AUTHOR_DATE set)','2024-03-01'],['"Add login validation..."','2026-11-25']]}],
 [[['README sections','Tech stack, install, usage.'],['Relative image','File commit karo.']],{title:'Mera README linter (toy)',head:['README','Missing','Code blocks','Images'],rows:[['Achha','0','2','1'],['Kharab','3','0','0'],['Broken path','demo.gif','-','1']]}],
 [[['Chhota PR','Ek kaam.'],['Bug report','Reproduce kadam.']],{title:'Local patch flow (asli, git)',head:['Cheez','Natija'],rows:[['Diff','1 file, 1+/1-'],['Patch size','457 bytes'],['git am upstream','README theek']]}],
 [[['Connections','Verify karo.'],['Resume se mel','Alag jaankari nahi.']],{title:'Kya maine napa',head:['Cheez','Status'],rows:[['LinkedIn ranking/connections','Nahi napa'],['Photo/headline','Meri rai'],['URL text','Resume test se']]}],
 [[['Dhaancha','Samasya-hal-seekh.'],['Sach','Jo chalaya wahi.']],{title:'Mera script (toy)',head:['Cheez','Natija'],rows:[['Front matter keys','title, tags'],['1000 words @200 wpm','5.0 min (andaza)']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Resume Crafting.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch84-a.cjs')[0].slug,'Agla chapter: Technical Interview Preparation.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

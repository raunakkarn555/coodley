// Extra depth for Stage 6.1 · Resume Crafting · 10 topics
const T=[...require('./ch82-a.cjs'),...require('./ch82-b.cjs')].map(t=>t.slug);
const P=require('./ch81-d.cjs').slice(-1)[0].slug;
const X=[
 [[['Single column','Sab extractors me sahi.'],['Image PDF','Text nahi.']],{title:'5 layout, 4 extractors (asli, Chromium PDF)',head:['Layout','Natija'],rows:[['Single column','7/7 headings, 6/6 bullets'],['Do-column','Kram badla; -layout 1/6 bullets'],['Table','Default 4/6, -layout 1/6'],['Image-only','0 characters'],['Icons','Text nikla']]}],
 [[['Anchor text','URL text me nahi.'],['Visible URL','Dono mile.']],{title:'Hyperlink test (asli)',head:['Tarika','Annotation','URL text me'],rows:[['Sirf "LinkedIn" shabd','2','Nahi'],['Text = URL','2','Haan'],['Plain URL','0','Haan']]}],
 [[['Pura naam','Exact match.'],['Abbreviation','Chhoot sakta.']],{title:'Mera toy matcher (asli ATS nahi)',head:['Resume','JD-A','JD-B','JD-C'],rows:[['Abbreviations, exact','3/10','3/8','2/9'],['Abbreviations + alias','5/10','4/8','7/9'],['Tailored','9/10','7/8','9/9']]}],
 [[['Metric','Context ke saath.'],['3 projects','Gehre.']],{title:'1 page ki jagah (asli, A4 Arial)',head:['Font/margin','Bullets'],rows:[['10 pt / 12 mm','24'],['10.5 pt / 14 mm','21'],['11 pt / 15 mm','21'],['12 pt / 20 mm','18']]}],
 [[['Action verb','Shuru me.'],['Quantify','Sach number.']],{title:'Mere 6+6 udaharan (study nahi)',head:['Style','Sankhya','Action verb','I/my'],rows:[['Mazboot','6/6','6/6','0'],['Kamzor','0/6','0/6','1']]}],
 [[['CGPA','Scale ke saath.'],['Certificates','Kaam ke.']],{title:'Certificate line (asli)',head:['Cheez','Natija'],rows:[['Text extraction','Normal'],['fi ligature toot','Nahi (Chromium/Arial)'],['Word/LaTeX fonts','Nahi parkhe']]}],
 [[['Image','0 text.'],['Docx table','Paragraphs me nahi.']],{title:'Parsing ke masle (asli)',head:['Cheez','Natija'],rows:[['Image PDF','0 characters'],['python-docx paragraphs','Table text miss'],['Do-column','Kram badla']]}],
 [[['Tailoring','Sach skills.'],['Alias','Naam ka asar.']],{title:'Pehle vs tailored (mera toy)',head:['JD','Pehle','Tailored'],rows:[['A backend','3/10','9/10'],['B frontend','3/8','7/8'],['C fullstack','2/9','9/9']]}],
 [[['Font','Ek family.'],['Margin','Content kam.']],{title:'Fit test (asli)',head:['Setting','Roles fit'],rows:[['10 pt/12 mm','8'],['10.5 pt/14 mm','7'],['11 pt/15 mm','7'],['12 pt/20 mm','6']]}],
 [[['Spellcheck','Typos pakde.'],['Real-word','Nahi pakda.']],{title:'pyspellchecker (asli)',head:['Cheez','Natija'],rows:[['Injected typos','9/9 pakde'],['Sahi tech terms','12/18 false flag'],['"manger"','Nahi pakda']]}],
];
const out={};
T.forEach((s,i)=>{
  out[s]={deep:X[i][0],compare:X[i][1],
    before:i===0?[[P,'Pichhla chapter: Classic System Design Problems.']]:[[T[i-1],'Pichhla page.']],
    after:i===T.length-1?[[require('./ch83-a.cjs')[0].slug,'Agla chapter: Portfolio Website & GitHub.']]:[[T[i+1],'Agla page.']]};
});
module.exports=out;

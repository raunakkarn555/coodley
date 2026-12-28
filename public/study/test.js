(function(){
var el=document.getElementById('qdata');if(!el)return;
var bank=JSON.parse(el.textContent),box=document.getElementById('test'),start=document.getElementById('start'),clock=document.getElementById('clock'),timer,qs;
var KEY='coodley-test-'+location.pathname;
function mix(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function add(p,tag,text){var n=document.createElement(tag);if(text)n.textContent=text;p.appendChild(n);return n}
try{var b=localStorage.getItem(KEY);if(b)document.getElementById('best').textContent='Best score: '+b+'%'}catch(e){}
start.addEventListener('click',function(){
 var all=bank.map(function(x){return x[1]}).filter(function(v,i,a){return a.indexOf(v)===i});
 qs=mix(bank.slice()).slice(0,20).map(function(x){return{q:x[0],a:x[1],o:mix([x[1]].concat(mix(all.filter(function(v){return v!==x[1]})).slice(0,3)))}});
 box.textContent='';start.hidden=true;
 qs.forEach(function(x,i){var f=add(box,'fieldset');f.className='card';add(f,'legend',(i+1)+'. '+x.q);
  x.o.forEach(function(o){var l=add(f,'label');l.style.cssText='display:flex;gap:10px;padding:8px 0';var r=add(l,'input');r.type='radio';r.name='q'+i;r.value=o;add(l,'span',o)})});
 var sub=add(box,'button','Test jama karo');sub.className='btn';sub.type='button';sub.addEventListener('click',finish);
 var end=Date.now()+qs.length*45000;
 function tick(){var s=Math.max(0,Math.round((end-Date.now())/1000));clock.textContent='Bacha time: '+Math.floor(s/60)+':'+('0'+s%60).slice(-2);if(!s)finish()}
 tick();timer=setInterval(tick,1000);
});
function finish(){
 clearInterval(timer);var score=0;
 qs.forEach(function(x,i){var f=box.children[i],c=f.querySelector('input:checked'),ok=c&&c.value===x.a;if(ok)score++;
  f.disabled=true;add(f,'p',ok?'Sahi':'Galat. Sahi jawab: '+x.a).style.color=ok?'var(--accent)':'var(--red)'});
 var pct=Math.round(score*100/qs.length);
 clock.textContent='Score: '+score+' / '+qs.length+' ('+pct+'%)'+(pct>=70?' - Pass':' - 70% chahiye, dobara try karo');
 try{if(pct>Number(localStorage.getItem(KEY)||0))localStorage.setItem(KEY,pct)}catch(e){}
 box.lastElementChild.remove();start.hidden=false;start.textContent='Naya test do';clock.scrollIntoView();
}
})();

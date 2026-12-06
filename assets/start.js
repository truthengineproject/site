(function(){
var KEY='te-start';function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
var me=document.currentScript,C=me&&me.getAttribute('data-counter');
var hf=document.querySelector('form[action="search.html"]');if(hf)hf.addEventListener('submit',function(ev){var v=(document.getElementById('q')||{}).value||'';ev.preventDefault();window.location.href='search.html#q='+encodeURIComponent(v)});
function count(k){if(!C)return;var f='te-counted-'+k;try{if(localStorage.getItem(f))return;localStorage.setItem(f,'1')}catch(e){return}
try{fetch(C+'/count',{method:'POST',body:k,mode:'cors',credentials:'omit',keepalive:true,referrerPolicy:'no-referrer'}).catch(function(){})}catch(e){}}
var tot=document.getElementById('totals');if(tot&&C){fetch(C+'/totals',{credentials:'omit',referrerPolicy:'no-referrer'}).then(function(r){return r.json()}).then(function(j){
var names={news:'Checking a claim',learn:'Learning a topic',course:'Studying for a course',research:'Researching or teaching',author:'Author, supervisor or editor',review:'Reviewing the engine',browse:'Just browsing'};
tot.textContent='Totals so far: '+Object.keys(names).map(function(k){return names[k]+' '+(j[k]||0)}).join(' · ')}).catch(function(){tot.textContent='Totals could not be loaded.'})}
function set(v){try{localStorage.setItem(KEY,v)}catch(e){}}
var btns=document.querySelectorAll('.choice');if(!btns.length)return;
var note=document.getElementById('start-note');
var where={search:'search.html',concepts:'concepts.html',methods:'methods.html',authors:'about.html#authors',home:null};
function mark(k){btns.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.choice===k?'true':'false')})}
var cur=get();if(cur)mark(cur);
btns.forEach(function(b){b.addEventListener('click',function(){set(b.dataset.choice);mark(b.dataset.choice);count(b.dataset.choice);
var to=where[b.dataset.start];if(to){window.location.href=to}else if(note){note.textContent='Saved on this device. Explore from here.'}})});
})();
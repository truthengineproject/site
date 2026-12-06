(function(){
var q=document.getElementById('q'),go=document.getElementById('go'),out=document.getElementById('results');var data=null;
var kind={concept:'Concept',effect:'Finding',paper:'Paper',empirical:'Claim (paper-level)'};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function load(cb){if(data)return cb();fetch('data/index.json').then(function(r){return r.json()}).then(function(j){data=j;cb()})}
function run(){var t=(q.value||'').trim().toLowerCase();if(!t){out.innerHTML='';return}
load(function(){var words=t.split(/\s+/);var hits=data.filter(function(r){var hay=(r.t+' '+r.c+' '+r.r+' '+r.d).toLowerCase();
return words.every(function(w){return hay.indexOf(w)>=0})});
hits.sort(function(a,b){var o={concept:0,paper:1,effect:2,empirical:3};return (o[a.k]-o[b.k])});
if(!hits.length){out.innerHTML='<p><strong>Not assessed.</strong> Nothing in this snapshot matches. The engine adds nothing from general knowledge.</p>';return}
out.innerHTML='<p class="note">'+hits.length+' match'+(hits.length===1?'':'es')+(hits.length>100?'; showing the first 100':'')+'</p>'+
hits.slice(0,100).map(function(r){return '<div class="result"><a href="claims/'+esc(r.id)+'.html">'+esc(r.t)+'</a><div class="meta">'+esc(kind[r.k]||r.k)+(r.s?' · '+esc(r.s):'')+(r.c?' · concept: '+esc(r.c):'')+'</div></div>'}).join('')})}
go.addEventListener('click',run);var fm=document.getElementById('search-form');if(fm)fm.addEventListener('submit',function(ev){ev.preventDefault();run()});q.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();run()}});
var p=new URLSearchParams(location.search).get('q')||new URLSearchParams(location.hash.slice(1)).get('q');if(p){q.value=p;run()}
})();
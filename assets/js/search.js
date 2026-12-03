(function(){
var f=document.querySelector('.sitesearch');if(!f)return;
var inp=f.querySelector('input'),box=f.querySelector('.ss-results'),btn=f.querySelector('.ss-toggle'),pf=null,t=null,items=[],cur=-1;
function load(){if(!pf)pf=import('/pagefind/pagefind.js').then(function(m){m.init&&m.init();return m;});return pf;}
function close(){box.hidden=true;inp.setAttribute('aria-expanded','false');cur=-1;}
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]});}
function show(rows,q){
 box.innerHTML='';items=[];cur=-1;
 if(!rows.length){box.innerHTML='<p class="ss-none">No pages found for &ldquo;'+esc(q)+'&rdquo;. Try a shorter word, such as &ldquo;CCPA&rdquo; or &ldquo;SOC 2&rdquo;.</p>';}
 rows.forEach(function(d,i){var a=document.createElement('a');a.href=d.url;a.id='ss-opt-'+i;a.setAttribute('role','option');
  a.innerHTML='<strong>'+esc(d.meta.title||d.url)+'</strong><span>'+d.excerpt+'</span>';box.appendChild(a);items.push(a);});
 box.hidden=false;inp.setAttribute('aria-expanded','true');}
function run(){var q=inp.value.trim();if(q.length<2){close();return;}
 load().then(function(m){return m.search(q);}).then(function(r){return Promise.all(r.results.slice(0,6).map(function(x){return x.data();}));})
 .then(function(rows){if(inp.value.trim()===q)show(rows,q);}).catch(function(){box.innerHTML='<p class="ss-none">Search is not available right now.</p>';box.hidden=false;});}
inp.addEventListener('focus',load);
inp.addEventListener('input',function(){clearTimeout(t);t=setTimeout(run,150);});
inp.addEventListener('keydown',function(e){
 if(e.key==='Escape'){close();inp.blur();return;}
 if(!items.length)return;
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();cur=(cur+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;
  items.forEach(function(a,i){a.classList.toggle('on',i===cur);});inp.setAttribute('aria-activedescendant',items[cur].id);items[cur].scrollIntoView({block:'nearest'});}
 if(e.key==='Enter'){e.preventDefault();(items[cur>=0?cur:0]).click();}});
f.addEventListener('submit',function(e){e.preventDefault();});
document.addEventListener('click',function(e){if(!f.contains(e.target))close();});
if(btn)btn.addEventListener('click',function(){var o=f.classList.toggle('open');btn.setAttribute('aria-expanded',o);if(o)inp.focus();});
})();

(function(){
var K='cl-cookie-choice',bar=document.getElementById('cookiebar');if(!bar)return;
function get(){try{return localStorage.getItem(K);}catch(e){return null;}}
function set(v){try{localStorage.setItem(K,v);}catch(e){}window.dispatchEvent(new CustomEvent('cl-cookie-choice',{detail:v}));}
function hide(){bar.hidden=true;}
bar.addEventListener('click',function(e){var c=e.target.getAttribute&&e.target.getAttribute('data-choice');if(c){set(c);hide();}});
var sb=document.getElementById('cookie-settings');if(sb)sb.addEventListener('click',function(){bar.hidden=false;var b=bar.querySelector('button');if(b)b.focus();});
if(!get()){if(navigator.globalPrivacyControl){set('necessary');}else{bar.hidden=false;}}
})();

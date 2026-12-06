(function(){
  // Unduh otomatis: file rilis GitHub bernama persis SakuToolbox.apk
  var REPO = 'Mindsetmot/sakutoolbox-site';
  var DOWNLOAD_URL = 'https://github.com/' + REPO + '/releases/latest/download/SakuToolbox.apk';
  var d=document.documentElement,k='saku-lang',l=null;
  try{l=localStorage.getItem(k)}catch(e){}
  if(!l)l=(navigator.language||'id').toLowerCase().indexOf('id')===0?'id':'en';
  function set(v){d.setAttribute('data-lang',v);d.lang=v;try{localStorage.setItem(k,v)}catch(e){}}
  set(l);
  document.addEventListener('click',function(e){var b=e.target.closest('[data-set]');if(b)set(b.getAttribute('data-set'))});
  document.querySelectorAll('[data-dl]').forEach(function(a){a.href=DOWNLOAD_URL});
  var v=document.querySelector('[data-ver]');
  if(v&&window.fetch){fetch('https://api.github.com/repos/'+REPO+'/releases/latest').then(function(r){return r.ok?r.json():null}).then(function(j){
    if(j&&j.tag_name){v.textContent=j.tag_name+' · '}}).catch(function(){})}
})();

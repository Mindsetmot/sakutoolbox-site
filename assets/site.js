(function(){
  // === ISI INI: link unduh APK (mis. GitHub Releases) ===
  var DOWNLOAD_URL = '#';
  var d=document.documentElement,k='saku-lang',l=null;
  try{l=localStorage.getItem(k)}catch(e){}
  if(!l)l=(navigator.language||'id').toLowerCase().indexOf('id')===0?'id':'en';
  function set(v){d.setAttribute('data-lang',v);d.lang=v;try{localStorage.setItem(k,v)}catch(e){}}
  set(l);
  document.addEventListener('click',function(e){var b=e.target.closest('[data-set]');if(b)set(b.getAttribute('data-set'))});
  document.querySelectorAll('[data-dl]').forEach(function(a){a.href=DOWNLOAD_URL});
})();

(function(){
  var REPO = 'Mindsetmot/sakutoolbox-site';
  var DOWNLOAD_URL = 'https://github.com/' + REPO + '/releases/latest/download/SakuToolbox.apk';
  var d=document.documentElement,k='saku-lang',l=null,info=null;
  try{l=localStorage.getItem(k)}catch(e){}
  if(!l)l=(navigator.language||'id').toLowerCase().indexOf('id')===0?'id':'en';
  function render(){
    var v=document.querySelector('[data-ver]');
    if(!v||!info||!info.version)return;
    var p=['v'+info.version];
    if(info.release_date){var dt=new Date(info.release_date+'T00:00:00');
      if(!isNaN(dt))p.push(dt.toLocaleDateString(d.lang==='id'?'id-ID':'en-US',{day:'numeric',month:'short',year:'numeric'}))}
    if(info.file_size>0)p.push((info.file_size/1048576).toFixed(1)+' MB');
    v.textContent=p.join(' · ')+' · ';
  }
  function set(x){d.setAttribute('data-lang',x);d.lang=x;try{localStorage.setItem(k,x)}catch(e){}render()}
  set(l);
  document.addEventListener('click',function(e){var b=e.target.closest('[data-set]');if(b)set(b.getAttribute('data-set'))});
  document.querySelectorAll('[data-dl]').forEach(function(a){a.href=DOWNLOAD_URL});
  if(window.fetch&&document.querySelector('[data-ver]')){
    fetch('/version.json?t='+Date.now()).then(function(r){return r.ok?r.json():null}).then(function(j){
      if(!j||!j.latest_version)return;
      info=j.latest_version;
      if(info.download_url)document.querySelectorAll('[data-dl]').forEach(function(a){a.href=info.download_url});
      render();
    }).catch(function(){});
  }
})();

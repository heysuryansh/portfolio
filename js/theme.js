/* Theme: light by default, toggled by the user, remembered across pages. */
(function(){
  var KEY='sx-theme';
  try{ if(localStorage.getItem(KEY)==='dark') document.documentElement.setAttribute('data-theme','dark'); }catch(e){}
  function wire(){
    var b=document.querySelectorAll('.tsw');
    if(!b.length)return;
    b.forEach(function(btn){
      btn.setAttribute('aria-pressed', document.documentElement.getAttribute('data-theme')==='dark');
      btn.addEventListener('click',function(){
        var dark=document.documentElement.getAttribute('data-theme')==='dark';
        if(dark){document.documentElement.removeAttribute('data-theme')}
        else{document.documentElement.setAttribute('data-theme','dark')}
        try{localStorage.setItem(KEY,dark?'light':'dark')}catch(e){}
        document.querySelectorAll('.tsw').forEach(function(x){x.setAttribute('aria-pressed',String(!dark))});
      });
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire();
})();

/* Theme: every page opens in light. The switch changes it, and that choice is remembered.
   Some viewers mark the page dark by themselves (Claude does when the app is dark).
   Only the switch decides here, so any other change to the mark is put back. */
(function(){
  if(window.siteTheme)return; /* loaded twice by mistake: the first one is enough */
  var KEY='theme-choice',root=document.documentElement,want='light';
  try{ if(localStorage.getItem(KEY)==='dark') want='dark'; }catch(e){}
  function put(){ if(root.getAttribute('data-theme')!==want) root.setAttribute('data-theme',want); }
  put();
  new MutationObserver(put).observe(root,{attributes:true,attributeFilter:['data-theme']});
  function say(){ document.querySelectorAll('.tsw').forEach(function(b){ b.setAttribute('aria-pressed',String(want==='dark')); }); }
  window.siteTheme={
    get:function(){ return want; },
    set:function(t){ want=t==='dark'?'dark':'light'; put(); say(); try{ localStorage.setItem(KEY,want); }catch(e){} }
  };
  function wire(){
    say();
    document.querySelectorAll('.tsw').forEach(function(b){ b.addEventListener('click',function(){ window.siteTheme.set(want==='dark'?'light':'dark'); }); });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',wire);else wire();
})();

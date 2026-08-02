// script.js — small interactions: nav toggle and answer reveal
document.addEventListener('DOMContentLoaded',function(){
  // nav toggle for small screens
  const btn = document.querySelector('.nav-toggle');
  const toc = document.getElementById('toc');
  if(btn && toc){
    btn.addEventListener('click',function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      toc.style.display = expanded ? 'none' : 'block';
    });
    // close TOC when a link is clicked (mobile)
    toc.addEventListener('click',function(e){if(e.target.tagName==='A' && window.innerWidth<880){toc.style.display='none';btn.setAttribute('aria-expanded','false')}})
  }

  // answer toggles
  const toggles = document.querySelectorAll('.answer-toggle');
  toggles.forEach(function(t){
    t.addEventListener('click',function(){
      const next = this.nextElementSibling;
      if(!next) return;
      const shown = next.style.display === 'block';
      next.style.display = shown ? 'none' : 'block';
      this.setAttribute('aria-expanded', String(!shown));
    })
  })
});

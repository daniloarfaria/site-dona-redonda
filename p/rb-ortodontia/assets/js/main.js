(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window && !reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.15});
    rv.forEach(function(el){io.observe(el)});
  } else { rv.forEach(function(el){el.classList.add('on')}); }

  var sec=document.querySelector('.caminho');
  if(!sec) return;
  var dentes=[].slice.call(sec.querySelectorAll('.dentes i'));
  var passos=[].slice.call(sec.querySelectorAll('.passos li'));
  // desalinhamento fixo (sem aleatório, para ser igual em todo carregamento)
  var rot=[-16,11,-9,14,-12,8,-7,13,-14,9,-11,15];
  var dy=[18,-14,22,-10,16,-20,12,-18,20,-12,14,-16];
  var dx=[-10,8,-6,10,-8,6,-9,7,-10,8,-6,9];
  function set(p){
    var k=1-Math.min(1,Math.max(0,(p-.08)/.7));
    dentes.forEach(function(d,i){
      d.style.transform='translate('+(dx[i]*k)+'px,'+(dy[i]*k)+'px) rotate('+(rot[i]*k)+'deg)';
    });
    var a=p<.34?0:(p<.67?1:2);
    passos.forEach(function(li,i){li.classList.toggle('ativo',i===a)});
    sec.classList.toggle('alinhado',k===0);
  }
  if(reduce){ set(1); passos.forEach(function(li){li.classList.add('ativo')}); return; }
  function onScroll(){
    var r=sec.getBoundingClientRect();
    var total=r.height-window.innerHeight;
    set(total>0?Math.min(1,Math.max(0,-r.top/total)):1);
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  onScroll();
})();

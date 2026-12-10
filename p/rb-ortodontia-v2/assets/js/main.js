(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rv=document.querySelectorAll('.rv');
  if('IntersectionObserver' in window && !reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.15});
    rv.forEach(function(el){io.observe(el)});
  } else { rv.forEach(function(el){el.classList.add('on')}); }

  var mb=document.querySelector('.menu-btn');
  if(mb){
    mb.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Fechar menu':'Abrir menu')});
    document.querySelectorAll('.menu a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu-open');mb.setAttribute('aria-expanded',false)})});
  }
  var lb=document.getElementById('lb');
  document.addEventListener('click',function(e){
    var z=e.target.closest&&e.target.closest('.zoom');
    if(z&&lb&&lb.showModal){lb.querySelector('img').src=z.getAttribute('data-src');lb.querySelector('img').alt=z.querySelector('img').alt;lb.showModal();}
    if(lb&&(e.target===lb||e.target.classList.contains('lb-x')))lb.close();
  });
  var fm=document.getElementById('form-contato');
  if(fm){fm.addEventListener('submit',function(e){
    e.preventDefault();
    var g=function(n){return fm.elements[n].value.trim()};
    var er=fm.querySelector('.erro');
    if(!g('nome')||!g('email')||!g('msg')){er.hidden=false;return}
    er.hidden=true;
    var t='Olá! Meu nome é '+g('nome')+'.\n'+g('msg')+'\nE-mail: '+g('email')+(g('zap')?'\nWhatsApp: '+g('zap'):'')+(g('tel')?'\nTelefone: '+g('tel'):'');
    window.open('https://api.whatsapp.com/send?phone=5531998940964&text='+encodeURIComponent(t),'_blank','noopener');
  });}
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

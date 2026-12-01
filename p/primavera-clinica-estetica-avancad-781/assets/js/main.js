(function () {
  'use strict';
  document.documentElement.classList.add('js');

  // navegacao: fica solida ao rolar
  var nav = document.querySelector('.nav');
  function onScroll() { if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // revelar ao rolar
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // formulario: monta a mensagem e abre o WhatsApp da loja
  var form = document.getElementById('form-whats');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var nome = (form.nome.value || '').trim();
      var msg = (form.msg.value || '').trim();
      if (!nome || !msg) { (nome ? form.msg : form.nome).focus(); return; }
      var texto = 'Oi! Aqui é ' + nome + '. ' + msg;
      window.open('https://wa.me/5531983971977?text=' + encodeURIComponent(texto), '_blank', 'noopener');
    });
  }
})();

/* Movimento suave. Tudo se desliga com "Sem animações" ou quando o sistema pede menos movimento. */
(function (CM) {
  'use strict';
  function limite(v, a, b) { return Math.max(a, Math.min(b, v)); }
  var parado = CM.semMov;

  /* rolagem macia com a roda do mouse; trackpad e toque seguem nativos */
  var alvo = 0, atual = 0, rodando = false, ultimo = 0, t0 = 0;
  function passo(t) {
    if (!rodando) { return; }
    var dt = Math.min(60, t - t0 || 16); t0 = t;
    if (Math.abs(window.scrollY - ultimo) > 4) { rodando = false; return; }
    atual += (alvo - atual) * (1 - Math.exp(-dt / 125));
    if (Math.abs(alvo - atual) < .6) { atual = alvo; rodando = false; }
    window.scrollTo(0, atual); ultimo = window.scrollY;
    if (rodando) { requestAnimationFrame(passo); }
  }
  function rolavel(el) {
    while (el && el !== document.body && el !== document.documentElement) { var o = getComputedStyle(el).overflowY; if ((o === 'auto' || o === 'scroll') && el.scrollHeight > el.clientHeight + 2) { return true; } el = el.parentElement; }
    return false;
  }
  if (window.matchMedia && matchMedia('(pointer: fine)').matches) {
    window.addEventListener('wheel', function (e) {
      if (parado() || e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY)) { return; }
      var d = e.deltaMode === 1 ? e.deltaY * 34 : e.deltaY;
      if ((e.deltaMode === 0 && Math.abs(d) < 60) || rolavel(e.target)) { return; }
      e.preventDefault();
      if (!rodando) { atual = ultimo = window.scrollY; alvo = atual; }
      alvo = limite(alvo + d, 0, document.documentElement.scrollHeight - window.innerHeight);
      if (!rodando) { rodando = true; t0 = performance.now(); requestAnimationFrame(passo); }
    }, { passive: false });
  }
  ['keydown', 'pointerdown', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, function () { rodando = false; }, { passive: true }); });

  CM.deslizar = function (el, depois) {
    var y0 = window.scrollY, y1 = limite(el.getBoundingClientRect().top + y0 - 76, 0, document.documentElement.scrollHeight - window.innerHeight);
    rodando = false;
    if (parado()) { window.scrollTo(0, y1); if (depois) { depois(); } return; }
    var d = limite(Math.abs(y1 - y0) * .5, 650, 1500), ini = performance.now(), vivo = true;
    function corta() { vivo = false; }
    window.addEventListener('wheel', corta, { once: true, passive: true }); window.addEventListener('touchstart', corta, { once: true, passive: true });
    (function q(t) {
      if (!vivo) { return; }
      var p = limite((t - ini) / d, 0, 1), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo(0, y0 + (y1 - y0) * e);
      if (p < 1) { requestAnimationFrame(q); } else if (depois) { depois(); }
    })(ini);
  };

  /* cabeçalho: fundo ao rolar, some ao descer, volta ao subir */
  var yAnt = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY, c = document.querySelector('.cab:not(.cab-min)'); if (!c) { return; }
    c.classList.toggle('cab-fixo', y > 40);
    if (Math.abs(y - yAnt) > 6) { c.classList.toggle('cab-some', y > yAnt && y > 500 && !c.contains(document.activeElement)); yAnt = y; }
  }, { passive: true });

  /* revelações discretas */
  var ITENS = 'h1,h2,h3,p,li,.btn,figure,details,article,fieldset,.card,.foto,.caixa,.ref-caixa,.indice,.g-bloco,.resumo';
  CM.revelar = function (app) {
    if (parado() || !window.IntersectionObserver) { return function () {}; }
    var obs = new IntersectionObserver(function (l) {
      var n = 0;
      l.forEach(function (x) {
        if (!x.isIntersecting) { return; }
        var el = x.target; obs.unobserve(el); el.style.setProperty('--d', Math.min(n, 7) * 75 + 'ms'); n++; el.classList.add('visto');
        setTimeout(function () { el.classList.remove('rv', 'visto'); el.style.removeProperty('--d'); }, 1700 + n * 75);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: .04 });
    CM.$$('[data-rev]', app).forEach(function (b) {
      CM.$$(ITENS, b).forEach(function (el) {
        if (el.parentElement.closest('.rv') || el.closest('[data-norev],[hidden],summary')) { return; }
        el.classList.add('rv'); obs.observe(el);
      });
    });
    return function () { obs.disconnect(); };
  };

  /* paralaxe com inércia, dentro de molduras */
  CM.paralaxe = function (app) {
    var els = CM.$$('[data-par]', app).map(function (el) { return { el: el, k: parseFloat(el.dataset.par), v: 0, ini: true }; }), vivo = true, ag = false;
    if (!els.length || parado()) { return function () {}; }
    function q() {
      ag = false; if (!vivo) { return; }
      var vh = window.innerHeight, mexe = false;
      els.forEach(function (o) {
        var r = o.el.parentElement.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) { return; }
        var a = ((r.top + r.height / 2) - vh / 2) * o.k; if (o.ini) { o.v = a; o.ini = false; }
        o.v += (a - o.v) * .12; if (Math.abs(a - o.v) > .15) { mexe = true; }
        o.el.style.setProperty('--py', o.v.toFixed(2) + 'px');
      });
      if (mexe) { ped(); }
    }
    function ped() { if (!ag) { ag = true; requestAnimationFrame(q); } }
    window.addEventListener('scroll', ped, { passive: true }); ped();
    return function () { vivo = false; window.removeEventListener('scroll', ped); };
  };

  /* liga um valor 0..1 ao avanço da seção na tela, com inércia */
  CM.aoRolar = function (sec, fn) {
    var v = 0, ag = false, vivo = true, ini = true;
    function q() {
      ag = false; if (!vivo) { return; }
      var r = sec.getBoundingClientRect(), vh = window.innerHeight, tot = r.height - vh, a = tot > 0 ? limite(-r.top / tot, 0, 1) : limite((vh - r.top) / (vh + r.height), 0, 1);
      if (ini || parado()) { v = a; ini = false; } else { v += (a - v) * .16; }
      if (r.bottom > -200 && r.top < vh + 200) { fn(v); }
      if (Math.abs(a - v) > .0015) { ped(); }
    }
    function ped() { if (!ag) { ag = true; requestAnimationFrame(q); } }
    window.addEventListener('scroll', ped, { passive: true }); window.addEventListener('resize', ped); ped();
    return function () { vivo = false; window.removeEventListener('scroll', ped); window.removeEventListener('resize', ped); };
  };

  CM.contar = function (el, ate, dur) {
    if (parado()) { el.textContent = ate; return; }
    var ini = performance.now();
    (function q(t) { var p = limite((t - ini) / (dur || 1500), 0, 1), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(ate * e); if (p < 1 && el.isConnected) { requestAnimationFrame(q); } })(ini);
  };

  CM.trocarTexto = function (els, aplicar, dir) {
    if (parado() || !els[0].animate) { aplicar(); return; }
    var dx = (dir || 1) * 14;
    var a = els.map(function (e) { return e.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(' + -dx + 'px)' }], { duration: 170, easing: 'ease-in', fill: 'forwards' }); });
    a[0].onfinish = function () {
      aplicar(); a.forEach(function (x) { x.cancel(); });
      els.forEach(function (e) { e.animate([{ opacity: 0, transform: 'translateX(' + dx + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }); });
    };
  };
})(window.CM);

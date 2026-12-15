/* Estado, rotas, pedras em desenho e peças comuns. */
(function (CM) {
  'use strict';
  var raiz = document.documentElement;
  CM.$ = function (s, el) { return (el || document).querySelector(s); };
  CM.$$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  CM.esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
  CM.semMov = function () { return raiz.classList.contains('sem-animacao') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };

  /* ---- pedra em desenho (SVG) ---- */
  function contorno(r, sem, sq, amp) {
    var n = 14, pts = [], i; sq = sq || 1.13; if (amp === undefined) { amp = 1; }
    for (i = 0; i < n; i++) {
      var th = i / n * Math.PI * 2, R = r * (1 + amp * (.07 * Math.sin(2 * th + sem) + .045 * Math.sin(3 * th + sem * 2.3)));
      pts.push([R * Math.cos(th), R * Math.sin(th) / sq]);
    }
    var d = 'M' + pts[0].map(function (v) { return v.toFixed(2); }).join(' ');
    for (i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += 'C' + [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]].map(function (v) { return v.toFixed(2); }).join(' ');
    }
    return d + 'Z';
  }
  CM.contorno = contorno;
  CM.anel = function (r, k, passo, sem) { return contorno(r + k * passo, sem, 1.13 - .10 * Math.min(1, k * passo / (r * 2.2 + 1)), 1 / (1 + k * passo / (r * .8))); };
  CM.pedrinha = function (sem, cls) { return '<svg class="pedrinha ' + (cls || '') + '" viewBox="-12 -12 24 24" aria-hidden="true"><path d="' + contorno(10, sem) + '"/></svg>'; };
  CM.pedraOpcao = function (i, sem) {
    var r = 11 + i * 3.1, o = '';
    for (var k = 4; k >= 1; k--) { o += '<path class="po-anel" style="--k:' + k + '" d="' + CM.anel(r, k, 8.4, sem) + '"/>'; }
    return '<svg viewBox="-64 -64 128 128" aria-hidden="true"><path class="po-limpo" d="' + CM.anel(r, 4.6, 8.4, sem) + '"/>' + o + '<path class="po-pedra" d="' + contorno(r, sem) + '"/></svg>';
  };

  /* ---- estado: só nesta aba ---- */
  var CH = 'concept-mind-3:', mem = {};
  function ler(k) { try { return JSON.parse(sessionStorage.getItem(CH + k)); } catch (e) { return null; } }
  function gravar(k, v) { try { sessionStorage.setItem(CH + k, JSON.stringify(v)); } catch (e) { /* segue só em memória */ } }
  CM.sessao = function (id) { if (!mem[id]) { mem[id] = ler(id) || { r: [], pos: 0, pago: false }; } return mem[id]; };
  CM.salvar = function (id) { gravar(id, mem[id]); };
  CM.zerar = function (id) { mem[id] = { r: [], pos: 0, pago: false }; gravar(id, mem[id]); };
  CM.respondidas = function (av) { return CM.sessao(av.id).r.filter(function (x) { return x != null; }).length; };
  CM.completo = function (av) { return CM.respondidas(av) >= av.itens.length; };

  /* ---- sem animações ---- */
  CM.calmo = function (v) {
    if (v === undefined) { return raiz.classList.contains('sem-animacao'); }
    raiz.classList.toggle('sem-animacao', v);
    try { localStorage.setItem(CH + 'calmo', v ? '1' : ''); } catch (e) { /* segue sem guardar */ }
    CM.$$('[data-calmo]').forEach(function (x) { x.setAttribute('aria-pressed', v); });
  };
  try { if (localStorage.getItem(CH + 'calmo')) { raiz.classList.add('sem-animacao'); } } catch (e) { /* segue sem guardar */ }
  CM.botaoCalmo = function () { return '<button type="button" class="chave-b" aria-pressed="' + CM.calmo() + '" data-calmo><span class="chave" aria-hidden="true"></span>Sem animações</button>'; };
  document.addEventListener('click', function (e) { if (e.target.closest('[data-calmo]')) { CM.calmo(!CM.calmo()); } });

  /* ---- peças ---- */
  CM.logo = function (ate) { return '<picture><source media="(max-width: ' + (ate || 860) + 'px)" srcset="assets/img/logo-reforcado-principal.svg"><img src="assets/img/logo-principal.svg" width="204" height="32" alt="Concept Mind"></picture>'; };
  CM.cabecalho = function () {
    return '<header class="cab"><div class="cab-i"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a>' +
      '<nav class="nav" aria-label="Principal"><a href="#/" data-ir="testes-v">Testes</a><a href="#/como-funcionam">Como nossos testes funcionam</a><a href="#/" data-ir="referencias">Referências</a><a href="#/" data-ir="duvidas">Dúvidas</a></nav>' +
      '<a class="btn btn-p" href="#/" data-ir="testes">Começar</a></div></header>';
  };
  CM.cabMinimo = function (dir) { return '<header class="cab cab-min"><div class="cab-i"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a><div class="cab-dir">' + (dir || '') + '</div></div></header>'; };
  CM.rodape = function () {
    return '<footer class="rodape"><div class="miolo"><div class="rod-g"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a>' +
      '<div class="rod-t"><p>Os testes mostram sinais. Eles não dão diagnóstico e não substituem a avaliação de um profissional.</p><p><strong>Precisa conversar agora? Ligue <a href="tel:188">188</a>.</strong> O CVV atende 24 horas, de graça. Em emergência, ligue <a href="tel:192">192</a>.</p></div>' +
      '<nav class="rod-n" aria-label="Rodapé"><a href="#/" data-ir="testes">Testes</a><a href="#/" data-ir="referencias">Referências</a><a href="#/" data-ir="duvidas">Dúvidas</a><a href="#/termos">Termos de uso</a><a href="#/privacidade">Privacidade</a>' + CM.botaoCalmo() + '</nav></div>' +
      '<p class="rod-p">Protótipo para validação interna. Perguntas, preços e pagamentos são demonstrativos. As fotos foram geradas por inteligência artificial.</p></div></footer>';
  };

  /* referências e créditos: sempre em destaque */
  CM.refsLista = function (av) {
    return '<ul class="refs">' + av.refs.map(function (r) {
      return '<li><strong>' + r.s + '</strong><span>' + r.t + '</span><span class="refs-c">' + r.c + '</span><a href="' + r.u + '" target="_blank" rel="noopener">Ver publicação<span class="so-voz"> de ' + r.s + ', abre em outra aba</span></a></li>';
    }).join('') + '</ul>';
  };
  CM.refsNomes = function (av) { var l = av.refs.map(function (r) { return r.s; }); return l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1]; };
  CM.refsCaixa = function (av, aberta, curta) {
    if (curta) {
      return '<details class="ref-caixa ref-curta"' + (aberta ? ' open' : '') + '><summary><span class="ref-s"><strong>De onde vêm as perguntas e as respostas</strong><span>Baseado em ' + CM.refsNomes(av) + '</span><span class="ref-v">Ver as referências</span></span></summary>' +
        '<div class="ref-d"><ul class="refs">' + av.refs.map(function (r) { return '<li><strong>' + r.s + '</strong><span class="refs-c">' + r.c + '</span><a href="' + r.u + '" target="_blank" rel="noopener">Ver publicação<span class="so-voz"> de ' + r.s + ', abre em outra aba</span></a></li>'; }).join('') + '</ul><p class="ref-n">As frases foram escritas para este site a partir dessas referências e ainda não passaram por validação clínica.</p></div></details>';
    }
    return '<details class="ref-caixa"' + (aberta ? ' open' : '') + '><summary><span class="ref-s"><strong>De onde vêm as perguntas e as respostas</strong><span>Baseado em ' + CM.refsNomes(av) + '</span></span></summary>' +
      '<div class="ref-d">' + CM.refsLista(av) + '<p>' + av.baseResumo + '</p><p class="ref-n">As frases foram escritas para este site a partir dessas referências. Elas não são a versão oficial das escalas e ainda não passaram por validação clínica.</p></div></details>';
  };

  /* ---- rotas ---- */
  CM.telas = {};
  var app, sair = null, primeira = true, alvo = null;
  CM.irPara = function (h) { if (location.hash === h) { rota(); } else { location.hash = h; } };
  function rolarAte(id) { var el = document.getElementById(id); if (el) { CM.deslizar(el, function () { var h = CM.$('h2', el); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }); } }
  document.addEventListener('click', function (e) {
    if (e.target.closest('#pular')) { e.preventDefault(); var m = document.getElementById('conteudo'); if (m) { m.setAttribute('tabindex', '-1'); m.focus(); } return; }
    var a = e.target.closest('[data-ir]'); if (!a) { return; }
    e.preventDefault(); alvo = a.getAttribute('data-ir');
    if (/^\/?$/.test(location.hash.replace('#', ''))) { var x = alvo; alvo = null; rolarAte(x); } else { location.hash = '#/'; }
  });
  function rota() {
    var p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean), tela = 'inicio', av = null;
    if (p[0] === 'termos' || p[0] === 'privacidade' || p[0] === 'como-funcionam') { tela = p[0]; }
    else if (p[0] === 'exemplo') { av = CM.achar(p[1]) || CM.avaliacoes[0]; tela = 'relatorio'; }
    else if (p[0] === 'teste') {
      av = CM.achar(p[1]); tela = !av ? 'inicio' : (p[2] || 'apresentacao');
      if (av && av.validado) { var ir = CM.vPortao(av, p[2] || 'pagina'); if (ir) { location.replace(ir); return; } tela = p[2] === 'pagamento' ? 'pagamento' : 'v-' + (p[2] || 'pagina'); }
      else {
      if (av && ['dados', 'analise', 'oferta', 'pagamento', 'relatorio', 'sem-relatorio'].indexOf(tela) >= 0 && !CM.completo(av)) { location.replace('#/teste/' + av.id + (CM.respondidas(av) ? '/perguntas' : '')); return; }
      if (av && ['analise', 'oferta', 'pagamento', 'relatorio', 'sem-relatorio'].indexOf(tela) >= 0 && !CM.sessao(av.id).lead) { location.replace('#/teste/' + av.id + '/dados'); return; }
      if (av && tela === 'relatorio' && !CM.sessao(av.id).pago) { location.replace('#/teste/' + av.id + '/oferta'); return; }
      }
    }
    if (!CM.telas[tela]) { tela = 'inicio'; }
    if (sair) { try { sair(); } catch (e) { /* tela anterior já saiu */ } sair = null; }
    function troca() {
      var r = CM.telas[tela]({ av: av, exemplo: p[0] === 'exemplo' });
      document.body.className = 'tela-' + tela; app.innerHTML = r.html; document.title = r.titulo + ' | Concept Mind';
      window.scrollTo(0, 0);
      var fins = [r.ligar ? r.ligar(app) : null, CM.revelar(app), CM.paralaxe(app)];
      sair = function () { fins.forEach(function (f) { if (f) { f(); } }); };
      if (!primeira && !alvo) { var h = CM.$('h1', app); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
      if (alvo) { var x = alvo; alvo = null; setTimeout(function () { rolarAte(x); }, 380); }
      primeira = false;
      document.dispatchEvent(new CustomEvent('cm:rota', { detail: { tela: tela, av: av } }));
    }
    if (!primeira && document.startViewTransition && !CM.semMov() && !document.hidden) { var vt = document.startViewTransition(troca), nada = function () {}; vt.ready.catch(nada); vt.finished.catch(nada); } else { troca(); }
  }
  CM.iniciar = function () { app = CM.$('#app'); window.addEventListener('hashchange', rota); rota(); };

  CM.aoVer = function (el, fn, margem) {
    if (!el) { return function () {}; }
    if (!window.IntersectionObserver) { fn(el); return function () {}; }
    var o = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) { o.disconnect(); fn(x.target); } }); }, { rootMargin: margem || '0px 0px -12% 0px', threshold: el.offsetHeight > 600 ? 0 : .12 });
    o.observe(el); return function () { o.disconnect(); };
  };
  CM.avisar = function (t) { var v = CM.$('#voz'); if (v) { v.textContent = ''; setTimeout(function () { v.textContent = t; }, 40); } };
  CM.maius = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
})(window.CM);

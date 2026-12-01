/* Uma pergunta por vez, sem pausas. Referências no topo, pedras em desenho. */
(function (CM) {
  'use strict';
  CM.telas.perguntas = function (ctx) {
    var av = ctx.av, S = CM.sessao(av.id), N = av.itens.length;
    if (S.pos >= N) { S.pos = N - 1; }
    var html = '<div class="qz"><header class="qz-cab"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a><p class="qz-nome">' + av.nome + '</p><div class="cab-dir">' + CM.botaoCalmo() + '<a class="link" href="#/teste/' + av.id + '">Parar</a></div></header>' +
      '<main id="conteudo" class="qz-m"><h1 class="so-voz">' + av.nome + '</h1>' + CM.refsCaixa(av, S.pos === 0 && !CM.respondidas(av) && window.matchMedia('(min-width: 761px) and (min-height: 740px)').matches, true) +
      '<div class="prog"><div class="prog-t"><span data-n></span><span data-min></span></div><div class="prog-l" role="progressbar" aria-valuemin="0" aria-valuemax="' + N + '" aria-label="Progresso"><span class="prog-f"></span><span class="prog-p">' + CM.pedrinha(1.4) + '</span>' + [1, 2, 3, 4].map(function (i) { return '<i style="left:' + i * 20 + '%"></i>'; }).join('') + '</div><p class="prog-a" data-a></p></div>' +
      '<form class="qz-f"><div class="qz-g" role="radiogroup" aria-labelledby="qz-i qz-p"><div class="qz-q"><p class="qz-i" id="qz-i">' + av.instrucao + '</p><h2 class="qz-p" id="qz-p"></h2></div><div class="ops">' +
      CM.escala.map(function (t, i) { return '<label class="op"><input type="radio" name="r" value="' + i + '"><span class="op-s">' + CM.pedraOpcao(i, i * 1.9 + .4) + '</span><span class="op-t">' + t + '</span></label>'; }).join('') + '</div></div>' +
      '<div class="qz-n"><button type="button" class="btn btn-v" data-volta>Voltar</button><p class="qz-k">Teclas 1 a 5 respondem. Enter avança.</p><button type="submit" class="btn">Avançar</button></div></form></main></div>';
    return { html: html, titulo: av.nome, ligar: function (app) { return ligar(app, av, S, N); } };
  };

  function ligar(app, av, S, N) {
    var form = CM.$('.qz-f', app), prog = CM.$('.prog', app), bar = CM.$('.prog-l', prog), bt = CM.$('[type=submit]', form), volta = CM.$('[data-volta]', form), tx = CM.$('.qz-p', form), ins = CM.$$('input', form), cx = CM.$('.ref-caixa', app);
    var tmr = null, trava = false, vivo = true, escolheu = false;

    function progresso() {
      var q = S.pos, f = CM.respondidas(av), a = av.itens[q].a;
      bar.setAttribute('aria-valuenow', f); bar.setAttribute('aria-valuetext', 'Pergunta ' + (q + 1) + ' de ' + N);
      prog.style.setProperty('--p', (q / N).toFixed(4));
      CM.$('[data-n]', prog).textContent = 'Pergunta ' + (q + 1) + ' de ' + N;
      CM.$('[data-min]', prog).textContent = (/minutos$/.test(CM.minutos(av, N - q)) ? 'Faltam ' : 'Falta ') + CM.minutos(av, N - q);
      CM.$('[data-a]', prog).textContent = 'Parte ' + (a + 1) + ' de ' + av.areas.length + ': ' + av.areas[a].nome;
    }
    function mostrar(dir) {
      if (!vivo) { return; }
      var q = S.pos, m = S.r[q];
      function por() {
        tx.textContent = av.itens[q].t;
        ins.forEach(function (x, i) { x.checked = i === m; });
        bt.disabled = m == null; bt.textContent = q === N - 1 ? 'Terminar' : 'Avançar'; volta.hidden = q === 0;
      }
      progresso();
      if (dir) { CM.trocarTexto([tx], por, dir); } else { por(); }
    }
    function foco() {
      setTimeout(function () { var i = CM.$('input:checked', form) || ins[0]; if (i && vivo) { i.focus({ preventScroll: true }); } }, CM.semMov() ? 0 : 200);
      CM.avisar('Pergunta ' + (S.pos + 1) + ' de ' + N + '. ' + av.itens[S.pos].t);
    }
    function responder(v) {
      S.r[S.pos] = v; S.pago = false; S.lead = false; CM.salvar(av.id); bt.disabled = false; bar.setAttribute('aria-valuenow', CM.respondidas(av));
      if (!escolheu) { escolheu = true; if (cx.open) { setTimeout(function () { cx.open = false; }, 500); } }
    }
    function avancar() {
      var q = S.pos; if (S.r[q] == null || trava) { return; }
      trava = true; setTimeout(function () { trava = false; }, 230);
      if (q === N - 1) {
        for (var i = 0; i < N; i++) { if (S.r[i] == null) { S.pos = i; CM.salvar(av.id); mostrar(-1); foco(); return; } }
        CM.irPara('#/teste/' + av.id + '/analise'); return;
      }
      S.pos = q + 1; CM.salvar(av.id); mostrar(1); foco();
    }
    form.addEventListener('change', function (e) { responder(+e.target.value); });
    CM.$$('.op', form).forEach(function (l) {
      l.addEventListener('pointerup', function () { var q = S.pos; if (q === N - 1) { return; } clearTimeout(tmr); tmr = setTimeout(function () { if (vivo && S.r[q] != null && S.pos === q) { avancar(); } }, 560); });
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(tmr); avancar(); });
    volta.addEventListener('click', function () { clearTimeout(tmr); if (S.pos > 0) { S.pos--; CM.salvar(av.id); mostrar(-1); foco(); } });
    function tecla(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) { return; }
      var n = parseInt(e.key, 10);
      if (n >= 1 && n <= 5) { clearTimeout(tmr); ins[n - 1].checked = true; ins[n - 1].focus({ preventScroll: true }); responder(n - 1); }
      if (e.key === 'Enter' && e.target && e.target.type === 'radio') { e.preventDefault(); clearTimeout(tmr); avancar(); }
    }
    document.addEventListener('keydown', tecla);
    mostrar(0);
    return function () { vivo = false; clearTimeout(tmr); document.removeEventListener('keydown', tecla); };
  }
})(window.CM);

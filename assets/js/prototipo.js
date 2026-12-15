/* Painel de apresentação: preenche respostas e pula etapas.
   Para tirar do site, remova este script do index.html. */
(function (CM) {
  'use strict';
  var el = document.createElement('div'); el.className = 'prot so-tela';
  el.innerHTML = '<button type="button" class="prot-b" aria-expanded="false" aria-controls="prot-p">Protótipo</button><div class="prot-p" id="prot-p" hidden><p>Atalhos para a apresentação. Preenchem respostas fictícias. Só o formulário de e-mail envia para a planilha.</p><label>Teste<select data-t></select></label><label>Respostas fictícias<select data-p></select></label><div class="prot-a" data-a></div><p class="prot-s" data-s></p></div>';
  document.body.appendChild(el);
  var b = CM.$('.prot-b', el), p = CM.$('.prot-p', el), st = CM.$('[data-t]', el), sp = CM.$('[data-p]', el), ac = CM.$('[data-a]', el);
  var ANT = '<option value="poucos">Poucas frequentes</option><option value="alguns">Algumas frequentes</option><option value="varios" selected>Várias frequentes</option><option value="muitos">Muitas frequentes</option>';
  var VAL = '<option value="exemplo" selected>Exemplo resolvido da seção 6</option><option value="baixo">Respostas baixas</option><option value="medio">Respostas médias</option><option value="alto">Respostas altas</option><option value="risco">Com alerta de risco (PHQ-9 e DASS-21)</option>';
  var AA = '<button type="button" data-v="ultima">Última pergunta</button><button type="button" data-v="analise">Cálculo</button><button type="button" data-v="oferta">Oferta</button><button type="button" data-v="relatorio">Resumo</button><button type="button" data-v="zerar">Limpar tudo</button>';
  var AV = '<button type="button" data-v="ultima">Última pergunta</button><button type="button" data-v="resultado">Resultado</button><button type="button" data-v="oferta">Oferta</button><button type="button" data-v="relatorio">Relatório</button><button type="button" data-v="refacao">Relatório com refação</button><button type="button" data-v="zerar">Limpar tudo</button>';
  st.innerHTML = '<optgroup label="Testes científicos">' + CM.validados.map(function (a) { return '<option value="' + a.id + '">' + a.sigla + '</option>'; }).join('') + '</optgroup><optgroup label="Questionários em análise">' + CM.avaliacoes.map(function (a) { return '<option value="' + a.id + '">' + a.curto + '</option>'; }).join('') + '</optgroup>';
  function modo() { var v = !!CM.acharV(st.value); sp.innerHTML = v ? VAL : ANT; ac.innerHTML = v ? AV : AA; }
  st.addEventListener('change', modo); modo();
  var ps = CM.$('[data-s]', el), PL = { nao: 'Planilha: não conectada.', pronto: 'Planilha: conectada.', enviando: 'Planilha: enviando.', ok: 'Planilha: último envio gravado.', falha: 'Planilha: o envio falhou. O site tenta de novo.' };
  function planilha() { ps.textContent = PL[CM.envio]; }
  document.addEventListener('cm:envio', planilha); planilha();
  function abre(v) { p.hidden = !v; b.setAttribute('aria-expanded', v); }
  b.addEventListener('click', function () { abre(p.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) { abre(false); b.focus(); } });
  document.addEventListener('cm:rota', function (e) { if (e.detail.av && st.value !== e.detail.av.id) { st.value = e.detail.av.id; modo(); } });

  /* respostas fictícias para os testes validados */
  function ficticiasV(av, perfil, sem) {
    var s = { r: [], pre: av.exemploPre ? JSON.parse(JSON.stringify(av.exemploPre)) : {} };
    av.pre.forEach(function (q) { if (s.pre[q.id] == null) { s.pre[q.id] = 0; } });
    if (perfil === 'exemplo' && av.exemplo) { s.r = av.exemplo.slice(); }
    else {
      var alvo = { baixo: .12, medio: .5, alto: .88, risco: .2, exemplo: .5 }[perfil];
      av.itens.forEach(function (it, i) {
        var l = av.opcoes[it.o], pts = l.map(function (o) { return o.p; }), mx = Math.max.apply(null, pts), mn = Math.min.apply(null, pts);
        var x = Math.sin((i + 1) * 127.1 + sem * 311.7) * 43758.5453, a = Math.max(0, Math.min(1, alvo + (x - Math.floor(x) - .5) * .4));
        var quer = mn + a * (mx - mn), k = 0; l.forEach(function (o, j) { if (Math.abs(o.p - quer) < Math.abs(l[k].p - quer)) { k = j; } });
        s.r[i] = k;
      });
    }
    if (perfil === 'risco') { if (av.id === 'phq-9') { s.r[8] = 1; } if (av.id === 'dass-21') { s.r[20] = 3; } }
    CM.vVisiveis(av, s).forEach(function (it) { if (s.r[it.i] == null) { s.r[it.i] = 0; } });
    av.itens.forEach(function (it) { if (CM.vVisiveis(av, s).indexOf(it) < 0) { s.r[it.i] = null; } });
    return s;
  }

  p.addEventListener('click', function (e) {
    var v = e.target.dataset.v; if (!v) { return; }
    if (v === 'zerar') { CM.avaliacoes.concat(CM.validados).forEach(function (a) { CM.zerar(a.id); }); CM.esquecerContato(); abre(false); CM.irPara('#/'); return; }
    var av = CM.achar(st.value), sem = Math.round(Math.random() * 900);
    CM.zerar(av.id); var s = CM.sessao(av.id);
    if (av.validado) {
      var f = ficticiasV(av, sp.value, sem), agora = new Date().toISOString(), vis = CM.vVisiveis(av, f);
      s.consent = { dados: agora, idade: agora, marketing: null }; s.pre = f.pre; s.r = f.r; s.pos = vis[vis.length - 1].i;
      s.email = v === 'relatorio' || v === 'refacao' ? 'teste@exemplo.com' : null; s.pago = v === 'relatorio' || v === 'refacao'; s.apoioVisto = v !== 'resultado' && v !== 'ultima';
      if (v === 'ultima') { s.r[s.pos] = null; }
      if (v === 'refacao') { var a = ficticiasV(av, sp.value === 'alto' ? 'medio' : 'alto', sem + 7); s.anterior = { evol: av.corrigir(CM.vPontos(av, a), a.pre, a.r).evol, data: av.refacaoMeses ? 'há ' + av.refacaoMeses + ' meses' : 'há 30 dias' }; }
      CM.salvar(av.id); abre(false); CM.irPara('#/teste/' + av.id + '/' + (v === 'ultima' ? 'perguntas' : v === 'refacao' ? 'relatorio' : v));
      return;
    }
    s.r = CM.ficticias(av, sp.value, sem); s.pos = av.itens.length - 1; s.pago = v === 'relatorio'; s.lead = v !== 'ultima';
    if (v === 'ultima') { s.r[s.r.length - 1] = null; }
    CM.salvar(av.id); abre(false); CM.irPara('#/teste/' + av.id + '/' + (v === 'ultima' ? 'perguntas' : v));
  });
})(window.CM);

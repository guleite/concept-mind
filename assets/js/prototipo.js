/* Painel de apresentação: preenche respostas e pula etapas.
   Para tirar do site, remova este script do index.html. */
(function (CM) {
  'use strict';
  var el = document.createElement('div'); el.className = 'prot so-tela';
  el.innerHTML = '<button type="button" class="prot-b" aria-expanded="false" aria-controls="prot-p">Protótipo</button><div class="prot-p" id="prot-p" hidden><p>Atalhos para a apresentação. Preenchem respostas fictícias. Só o formulário de nome e e-mail envia para a planilha.</p><label>Teste<select data-t></select></label><label>Respostas fictícias<select data-p><option value="poucos">Poucas frequentes</option><option value="alguns">Algumas frequentes</option><option value="varios" selected>Várias frequentes</option><option value="muitos">Muitas frequentes</option></select></label><div class="prot-a"><button type="button" data-v="ultima">Última pergunta</button><button type="button" data-v="analise">Cálculo</button><button type="button" data-v="oferta">Oferta</button><button type="button" data-v="relatorio">Resumo</button><button type="button" data-v="zerar">Limpar tudo</button></div><p class="prot-s" data-s></p></div>';
  document.body.appendChild(el);
  var b = CM.$('.prot-b', el), p = CM.$('.prot-p', el), st = CM.$('[data-t]', el), sp = CM.$('[data-p]', el);
  st.innerHTML = CM.avaliacoes.map(function (a) { return '<option value="' + a.id + '">' + a.curto + '</option>'; }).join('');
  var ps = CM.$('[data-s]', el), PL = { nao: 'Planilha: não conectada.', pronto: 'Planilha: conectada.', enviando: 'Planilha: enviando.', ok: 'Planilha: último envio gravado.', falha: 'Planilha: o envio falhou. O site tenta de novo.' };
  function planilha() { ps.textContent = PL[CM.envio]; }
  document.addEventListener('cm:envio', planilha); planilha();
  function abre(v) { p.hidden = !v; b.setAttribute('aria-expanded', v); }
  b.addEventListener('click', function () { abre(p.hidden); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !p.hidden) { abre(false); b.focus(); } });
  document.addEventListener('cm:rota', function (e) { if (e.detail.av) { st.value = e.detail.av.id; } });
  p.addEventListener('click', function (e) {
    var v = e.target.dataset.v; if (!v) { return; }
    var av = CM.achar(st.value);
    if (v === 'zerar') { CM.avaliacoes.forEach(function (a) { CM.zerar(a.id); }); CM.esquecerContato(); abre(false); CM.irPara('#/'); return; }
    CM.zerar(av.id); var s = CM.sessao(av.id);
    s.r = CM.ficticias(av, sp.value, Math.round(Math.random() * 900)); s.pos = av.itens.length - 1; s.pago = v === 'relatorio'; s.lead = v !== 'ultima';
    if (v === 'ultima') { s.r[s.r.length - 1] = null; }
    CM.salvar(av.id); abre(false); CM.irPara('#/teste/' + av.id + '/' + (v === 'ultima' ? 'perguntas' : v));
  });
})(window.CM);

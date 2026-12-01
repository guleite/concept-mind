/* Contato e etapa do teste: guarda na aba e envia para a planilha.
   Respostas e resultado nunca são enviados. */
(function (CM) {
  'use strict';
  var CH = 'concept-mind-3:', ORDEM = ['iniciou', 'concluiu', 'viu_oferta', 'comprou'], UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var mem = {}, enviando = false, timer = null, falhas = 0;
  function ler(k) { if (k in mem) { return mem[k]; } try { mem[k] = JSON.parse(sessionStorage.getItem(CH + k)); } catch (e) { mem[k] = null; } return mem[k]; }
  function gravar(k, v) { mem[k] = v; try { sessionStorage.setItem(CH + k, JSON.stringify(v)); } catch (e) { /* segue só em memória */ } }

  CM.emailValido = function (t) { return t.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t); };
  CM.contato = function (v) { if (v !== undefined) { gravar('contato', v); } return ler('contato'); };
  CM.esquecerContato = function () { gravar('contato', null); gravar('etapas', {}); gravar('fila', []); };

  /* origem da visita: só campanha e endereço público */
  (function () {
    if (ler('origem')) { return; }
    var o = { pagina: /^https?:$/.test(location.protocol) ? location.origin + location.pathname : 'arquivo local' };
    try { var q = new URLSearchParams(location.search); UTM.forEach(function (k) { if (q.get(k)) { o[k] = q.get(k).slice(0, 120); } }); } catch (e) { /* sem campanha */ }
    gravar('origem', o);
  })();

  /* registra a etapa; só avança, nunca volta */
  CM.etapa = function (id, etapa) {
    var c = CM.contato(), feitas = ler('etapas') || {}, n = ORDEM.indexOf(etapa);
    if (!c || CM.sessao(id).demo || n < 0 || (feitas[id] != null && feitas[id] >= n)) { return; }
    feitas[id] = n; gravar('etapas', feitas);
    if (!CM.conexao.url) { estado('nao'); return; }
    var d = { etapa: etapa, teste: id, nome: c.nome, email: c.email, aceite: c.aceite, versao: c.versao, mensagens: !!c.mensagens, ambiente: CM.conexao.ambiente }, o = ler('origem') || {};
    Object.keys(o).forEach(function (k) { d[k] = o[k]; });
    gravar('fila', (ler('fila') || []).concat([d])); enviar();
  };

  /* um envio por vez; se falhar, tenta de novo sem travar a pessoa */
  function enviar() {
    var fila = ler('fila') || [];
    if (enviando || !fila.length || !CM.conexao.url) { return; }
    enviando = true; clearTimeout(timer); estado('enviando');
    var fim = function (ok) {
      enviando = false;
      if (ok) { falhas = 0; gravar('fila', (ler('fila') || []).slice(1)); estado('ok'); enviar(); return; }
      falhas++; estado('falha'); if (falhas < 6) { timer = setTimeout(enviar, 3000 * falhas); }
    };
    fetch(CM.conexao.url, { method: 'POST', credentials: 'omit', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(fila[0]) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (!j.ok && window.console) { console.warn('Planilha recusou o envio:', j.erro); } fim(j.ok || j.recusado === true); })
      .catch(function () { fim(false); });
  }
  window.addEventListener('online', function () { falhas = 0; enviar(); });

  function estado(v) { CM.envio = v; document.dispatchEvent(new CustomEvent('cm:envio', { detail: v })); }
  document.addEventListener('cm:rota', function (e) {
    var av = e.detail.av; if (!av) { return; }
    if (e.detail.tela === 'perguntas') { CM.etapa(av.id, 'iniciou'); }
    if (e.detail.tela === 'analise') { CM.etapa(av.id, 'concluiu'); }
    if (e.detail.tela === 'oferta') { CM.etapa(av.id, 'viu_oferta'); }
  });
  CM.envio = CM.conexao.url ? 'pronto' : 'nao';
  setTimeout(enviar, 800);
})(window.CM);

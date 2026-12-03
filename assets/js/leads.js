/* Nome, e-mail e resultado geral: envia para a planilha depois da autorização.
   As 100 respostas nunca são enviadas. */
(function (CM) {
  'use strict';
  var CH = 'concept-mind-3:', mem = {}, enviando = false, timer = null, falhas = 0;
  function ler(k) { if (k in mem) { return mem[k]; } try { mem[k] = JSON.parse(sessionStorage.getItem(CH + k)); } catch (e) { mem[k] = null; } return mem[k]; }
  function gravar(k, v) { mem[k] = v; try { sessionStorage.setItem(CH + k, JSON.stringify(v)); } catch (e) { /* segue só em memória */ } }

  CM.emailValido = function (t) { return t.length <= 120 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t); };
  CM.contato = function (v) { if (v !== undefined) { gravar('contato', v); } return ler('contato'); };
  CM.esquecerContato = function () { gravar('contato', null); gravar('fila', []); };

  CM.enviarLead = function (av) {
    var c = CM.contato(), s = CM.sessao(av.id);
    if (!c || !c.aceite) { return; }
    if (!CM.conexao.url) { estado('nao'); return; }
    /* só nome, e-mail e o questionário respondido; respostas e contagens ficam na aba */
    gravar('fila', (ler('fila') || []).concat([{ nome: c.nome, email: c.email, teste: av.id, aceite: c.aceite, responsavel: !!s.responsavel }])); enviar();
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
  CM.envio = CM.conexao.url ? 'pronto' : 'nao';
  setTimeout(enviar, 800);
})(window.CM);

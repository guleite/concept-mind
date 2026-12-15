/* Motor dos testes validados (especificação "Concept Mind — testes validados para adultos", v1).
   Cada teste é uma configuração em assets/js/validados/<teste>.js: itens, opções com pontos,
   perguntas iniciais, regra de exibição, correção, faixas e textos. Os textos vêm do documento
   da responsável técnica e não devem ser reescritos aqui.

   Resposta guardada: o índice da opção marcada (s.r[i]). Os pontos saem da tabela de opções
   do item, já com a inversão quando a tabela é invertida (CBI T7 e IPIP-50 sentido −). */
window.CM = window.CM || {};
(function (CM) {
  'use strict';
  CM.validados = [];

  CM.validado = function (t) {
    t.validado = true;
    t.itens.forEach(function (it, i) { it.i = i; });
    t.pre = t.pre || [];
    CM.validados.push(t);
  };

  /* ---- textos fixos da aba "Comece aqui" ---- */
  CM.V = {
    selo: 'Teste de rastreio validado. Não é diagnóstico.',
    rastreio: 'Este é um rastreio, não um diagnóstico.',
    niveis: {
      N0: 'Se quiser conversar sobre isso, há psicólogos disponíveis',
      N1: 'Pode ajudar conversar com um profissional',
      N2: 'Recomendamos conversar com um profissional nas próximas semanas'
    },
    medico: ' e também com um(a) médico(a)',
    caminhos: {
      publica: 'Você também pode procurar a UBS ou o CAPS da sua cidade.',
      confianca: 'Leve este relatório para o profissional que você já conhece.'
    },
    reembolso: function (e) { return 'Se não ficar satisfeita(o), peça o reembolso em até 7 dias pelo e-mail ' + e.email + '. Devolvemos o valor integral, sem perguntas.'; },
    comoFunciona: function (e) { return 'Nossos testes são questionários científicos publicados por pesquisadores, de uso livre, com correção e pontos de corte oficiais. Eles indicam se vale procurar avaliação, mas não fazem diagnóstico. Todos os textos são revisados pela responsável técnica, ' + e.rt + ', CRP ' + e.crp + '.'; }
  };

  /* dados da empresa: preencher em config.js (CM.empresa). Entre colchetes até lá. */
  CM.emp = function () {
    var e = CM.empresa || {};
    return { nome: e.nome || '[Empresa]', cnpj: e.cnpj || '[número]', rt: e.rt || '[Nome]', crp: e.crp || '[número]', email: e.email || '[e-mail]' };
  };

  /* ---- números ---- */
  CM.arred = function (x, casas) { var f = Math.pow(10, casas); return Math.round(x * f + 1e-9) / f; };
  CM.num = function (x, min, max) {
    return x.toLocaleString('pt-BR', { minimumFractionDigits: min == null ? 0 : min, maximumFractionDigits: max == null ? (min || 0) : max });
  };
  CM.soma = function (l) { return l.reduce(function (s, x) { return s + x; }, 0); };
  CM.media = function (l) { return l.length ? CM.soma(l) / l.length : 0; };

  /* ---- sessão de um teste validado ---- */
  CM.vSessao = function (av) {
    var s = CM.sessao(av.id);
    if (!s.pre) { s.pre = {}; }
    if (!s.r) { s.r = []; }
    return s;
  };
  /* itens que aparecem com as respostas atuais (PHQ-9 pergunta 10; CBI T1 a T7) */
  CM.vVisiveis = function (av, s) {
    return av.itens.filter(function (it) { return !it.mostrar || it.mostrar(s.r, s.pre, av); });
  };
  CM.vPreOk = function (av, s) { return av.pre.every(function (p) { return s.pre[p.id] != null; }); };
  CM.vCompleto = function (av, s) {
    s = s || CM.vSessao(av);
    return CM.vPreOk(av, s) && CM.vVisiveis(av, s).every(function (it) { return s.r[it.i] != null; });
  };

  /* pontos por item: null quando o item não aparece ou não tem ponto */
  CM.vPontos = function (av, s) {
    var vis = CM.vVisiveis(av, s).map(function (it) { return it.i; });
    return av.itens.map(function (it) {
      var b = s.r[it.i];
      if (vis.indexOf(it.i) < 0 || b == null) { return null; }
      return av.opcoes[it.o][b].p;
    });
  };

  CM.vCorrigir = function (av, s) {
    s = s || CM.vSessao(av);
    var pts = CM.vPontos(av, s), cal = av.corrigir(pts, s.pre, s.r);
    cal.pts = pts;
    /* bloco 3 do relatório: itens marcados nos dois valores mais altos da própria tabela de pontos */
    cal.marcados = av.itens.filter(function (it) {
      if (it.foraDoPerfil || pts[it.i] == null) { return false; }
      var vals = av.opcoes[it.o].map(function (o) { return o.p; }).sort(function (a, b) { return b - a; });
      return pts[it.i] >= vals[1];
    }).map(function (it) { return { it: it, op: av.opcoes[it.o][s.r[it.i]].t }; });
    return cal;
  };

  /* faixa por tabela: [{ ate: número (inclusive), nome, texto }] */
  CM.faixa = function (tabela, valor) {
    for (var i = 0; i < tabela.length; i++) { if (valor <= tabela[i].ate) { return { k: i, nome: tabela[i].nome, texto: tabela[i].texto }; } }
    return { k: tabela.length - 1, nome: tabela[tabela.length - 1].nome, texto: tabela[tabela.length - 1].texto };
  };

  /* barras por grupo: média dos pontos das perguntas do grupo */
  CM.grupos = function (av, pts, ordem) {
    var nomes = [];
    av.itens.forEach(function (it) { if (it.g && !it.foraDoPerfil && nomes.indexOf(it.g) < 0) { nomes.push(it.g); } });
    var l = nomes.map(function (g, k) {
      var v = av.itens.filter(function (it) { return it.g === g && pts[it.i] != null; }).map(function (it) { return pts[it.i]; });
      return { k: k, nome: g, valor: CM.media(v), n: v.length };
    });
    if (ordem === 'desc') { l.sort(function (a, b) { return b.valor - a.valor || a.k - b.k; }); }
    return l;
  };

  /* pontos de força: as áreas mais baixas, quando há diferença entre a mais alta e a mais baixa */
  CM.maisBaixas = function (l) {
    if (!l.length) { return []; }
    var mn = Math.min.apply(null, l.map(function (x) { return x.valor; })), mx = Math.max.apply(null, l.map(function (x) { return x.valor; }));
    return mn < mx ? l.filter(function (x) { return x.valor === mn; }) : [];
  };

  CM.frase = function (t) { t = t.trim(); t = t.charAt(0).toUpperCase() + t.slice(1); return /[.!?]$/.test(t) ? t : t + '.'; };
  CM.acharV = function (id) { return CM.validados.filter(function (a) { return a.id === id; })[0]; };
  if (CM.achar) { var acharAntigo = CM.achar; CM.achar = function (id) { return acharAntigo(id) || CM.acharV(id); }; }

  /* portões do fluxo: devolve para onde a pessoa precisa ir, ou null se pode ficar */
  CM.vPortao = function (av, tela) {
    var s = CM.vSessao(av), b = '#/teste/' + av.id, ok = s.consent && s.consent.dados && s.consent.idade;
    if (tela === 'pagina' || tela === 'consentimento') { return null; }
    if (!ok) { return b + '/consentimento'; }
    if (tela === 'inicio') { return null; }
    if (!CM.vPreOk(av, s)) { return b + '/inicio'; }
    if (tela === 'perguntas') { return null; }
    if (!CM.vCompleto(av, s)) { return b + '/perguntas'; }
    var cal = CM.vCorrigir(av, s);
    if (tela !== 'apoio' && cal.risco === 'tela' && !s.apoioVisto) { return b + '/apoio'; }
    if (tela === 'pagamento' && !s.email) { return b + '/oferta'; }
    if (tela === 'relatorio' && !s.pago) { return b + '/oferta'; }
    return null;
  };
})(window.CM);

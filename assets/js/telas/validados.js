/* Telas dos testes validados, no fluxo da aba "Comece aqui" da especificação v1:
   página do teste → consentimento e idade → instrução → perguntas → (tela de apoio) →
   resultado grátis → e-mail → oferta → pagamento → relatório (12 blocos) → próximo passo. */
(function (CM) {
  'use strict';
  var V = CM.V;
  function base(av) { return '#/teste/' + av.id; }
  function url(av, t) { return base(av) + (t ? '/' + t : ''); }
  function selo() { return '<p class="v-selo">' + CM.pedrinha(1.4) + V.selo + '</p>'; }
  function ph(t) { return t.replace(/\[([^\]]+)\]/g, '<span class="v-ph">[$1]</span>'); }

  CM.rodapeV = function () {
    var e = CM.emp();
    return '<footer class="rodape"><div class="miolo"><div class="rod-g"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a>' +
      '<div class="rod-t"><p>' + ph(e.nome + ' · CNPJ ' + e.cnpj + ' · Responsável técnica: ' + e.rt + ', psicóloga, CRP ' + e.crp) + '</p><p>Os resultados deste site são para autoconhecimento e rastreio e não substituem avaliação profissional. <strong>Precisa conversar agora? CVV <a href="tel:188">188</a>.</strong></p></div>' +
      '<nav class="rod-n" aria-label="Rodapé"><a href="#/privacidade">Política de Privacidade</a><a href="#/termos">Termos de Uso</a><a href="#/como-funcionam">Como nossos testes funcionam</a>' + CM.botaoCalmo() + '</nav></div>' +
      '<p class="rod-p">Protótipo para validação interna. Pagamentos são simulados. Campos entre colchetes ainda precisam ser preenchidos pela empresa.</p></div></footer>';
  };

  /* barras: valor, mínimo, máximo, casas e faixa */
  function fmt(b) { return b.casas === 2 ? CM.num(b.valor, 1, 2) : b.casas === 1 ? CM.num(b.valor, 1) : CM.num(b.valor); }
  CM.vBarras = function (l) {
    return '<ul class="g-bar v-bar">' + l.map(function (b) {
      var v = Math.max(0, Math.min(100, (b.valor - b.min) / (b.max - b.min) * 100));
      return '<li' + (b.destaque ? ' class="v-dest"' : '') + '><div class="gb-t"><span>' + b.nome + (b.destaque ? ' <em class="v-tag">destaque</em>' : '') + '</span><span class="gb-v"><b>' + fmt(b) + '</b> de ' + CM.num(b.max) + (b.faixa ? ' · ' + b.faixa : '') + '</span></div><div class="gb-l"><i style="--v:' + v.toFixed(1) + '"></i><span class="gb-p" style="--v:' + Math.max(2, Math.min(98, v)).toFixed(1) + '">' + CM.pedrinha(1.4) + '</span></div></li>';
    }).join('') + '</ul>';
  };

  /* ---- encaminhamento: N0 a N3 e os 3 caminhos ---- */
  function caminhos(cal, destaque) {
    return '<ol class="v-cam' + (destaque ? ' v-cam-d' : '') + '">' +
      '<li class="v-psi"><h3>Psicólogo(a) da base</h3><p class="v-filtro">Lista filtrada por: ' + (cal.especialidade || 'Psicólogo(a) de adultos') + '</p>' +
      '<div class="v-psi-c">' + ph('<strong>[Nome completo]</strong><span>psicóloga(o) · CRP [número]</span><span>[Abordagem] · [Público atendido] · [Modalidade]</span>') + '</div>' +
      '<p class="v-nota">A base de profissionais ainda não está ligada a este protótipo.</p></li>' +
      '<li><h3>Rede pública</h3><p>' + V.caminhos.publica + '</p></li>' +
      '<li><h3>Profissional de sua confiança</h3><p>' + V.caminhos.confianca + '</p></li></ol>';
  }
  function apoioCurto() {
    return '<div class="v-apoio-b"><p><strong>Se você está em perigo agora:</strong> ligue <a href="tel:192"><strong>192 (SAMU)</strong></a> ou vá ao pronto-socorro mais próximo. <strong>Para conversar agora:</strong> ligue <a href="tel:188"><strong>188 (CVV)</strong></a>, gratuito e 24 horas, ou use o chat em <a href="https://cvv.org.br" target="_blank" rel="noopener">cvv.org.br</a>. <strong>Para cuidado contínuo:</strong> procure a UBS ou o CAPS da sua cidade, ou um psicólogo.</p></div>';
  }
  CM.vNivelTexto = function (cal) {
    if (cal.nivelTexto) { return cal.nivelTexto + '.'; }
    if (cal.nivel === 'N3') { return ''; }
    return V.niveis[cal.nivel] + (cal.nivel === 'N2' && cal.medico ? V.medico : '') + '.';
  };
  CM.vEncaminhar = function (av, cal) {
    var n = cal.nivel, h = '<div class="v-enc v-enc-' + n + '">';
    if (n === 'N3') {
      h += apoioCurto() + '<p class="v-enc-p">Depois, se quiser, estes caminhos também ajudam:</p>' + caminhos(cal, false);
    } else if (n === 'N0') {
      h += '<p class="v-enc-p v-enc-0">' + CM.vNivelTexto(cal) + '</p>';
    } else {
      h += '<p class="v-enc-p">' + CM.vNivelTexto(cal) + '</p>' + caminhos(cal, n === 'N2');
    }
    if (cal.sugestao && cal.sugestao.length) {
      h += '<p class="v-sug">Próximo teste sugerido: ' + cal.sugestao.map(function (id) { var t = CM.acharV(id); return '<a href="' + url(t) + '">' + t.sigla + '</a>'; }).join(' ou ') + '.</p>';
    }
    return h + '</div>';
  };

  /* ---- 1. página do teste ---- */
  CM.telas['v-pagina'] = function (ctx) {
    var av = ctx.av, e = CM.emp();
    var html = CM.cabecalho() + '<main id="conteudo" class="vp">' +
      '<section class="vp-a"><div class="miolo vp-g"><div class="vp-t">' + selo() + '<p class="vp-tema">' + av.tema + '</p><h1>' + av.titulo + '</h1><p class="vp-ch">' + av.chamada + '</p><p class="vp-sub">' + av.subtitulo + '</p>' +
      '<a class="btn btn-g" href="' + url(av, 'consentimento') + '">' + av.botao + '</a>' +
      '<ul class="apr-f"><li><strong>' + (av.itensTexto || CM.vVisiveis(av, { r: [], pre: {} }).length + ' perguntas') + '</strong></li><li><strong>' + av.minutos + ' minutos</strong></li><li><strong>Resultado grátis</strong></li></ul></div>' +
      '<div class="vp-s"><h2>Esse teste serve para:</h2><ul class="lista lista-g">' + av.serve.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div></div></section>' +
      '<section class="sec vp-b" data-rev><div class="miolo"><div class="vp-fixo">' +
      '<p><strong>O que é:</strong> ' + av.descricao + '. Leva cerca de ' + av.minutos + ' minutos.</p>' +
      '<p><strong>O que não é:</strong> não é diagnóstico. Só uma avaliação com profissional pode dizer se existe um transtorno.</p>' +
      '<p><strong>Seu resultado:</strong> a faixa sai na hora, de graça. O relatório completo custa R$15.</p>' +
      '<p><strong>Responsável técnica:</strong> ' + ph(e.rt + ', psicóloga, CRP ' + e.crp) + '.</p></div></div></section>' +
      '<section class="sec vp-c" data-rev><div class="miolo"><h2>Crédito e fontes</h2>' + creditos(av) + '</div></section></main>' + CM.rodapeV();
    return { html: html, titulo: av.titulo };
  };
  function creditos(av) {
    return '<p class="v-cred' + (av.creditoPendente ? ' v-pend' : '') + '">' + ph(av.credito) + '</p><ul class="v-fontes">' + av.fontes.map(function (f) {
      return '<li>' + (f.u ? '<a href="' + f.u + '" target="_blank" rel="noopener">' + f.t + '<span class="so-voz">, abre em outra aba</span></a>' : f.t) + '</li>';
    }).join('') + '</ul>';
  }

  /* ---- 2 e 3. consentimento e idade ---- */
  CM.telas['v-consentimento'] = function (ctx) {
    var av = ctx.av, e = CM.emp(), s = CM.vSessao(av), c = s.consent || {};
    var ERR = { dados: 'Sem esta autorização, o teste não começa.', idade: 'O teste é só para quem tem 18 anos ou mais.' };
    function marca(id, txt, ok) {
      return '<div class="dd-k"><label class="dd-m"><input type="checkbox" name="' + id + '"' + (ok ? ' checked' : '') + ' aria-describedby="er-' + id + '"><span class="dd-p">' + CM.pedrinha(id === 'dados' ? 1.4 : id === 'idade' ? 3 : 5) + '</span><span>' + txt + '</span></label><p class="dd-e" id="er-' + id + '" hidden></p></div>';
    }
    var html = '<div class="qz"><header class="qz-cab"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a><p class="qz-nome">' + av.sigla + '</p><div class="cab-dir">' + CM.botaoCalmo() + '<a class="link" href="' + url(av) + '">Voltar</a></div></header>' +
      '<main id="conteudo" class="qz-m"><form class="dd v-cons" novalidate><h1>Antes de começar</h1>' +
      marca('dados', ph('Concordo que a ' + e.nome + ', CNPJ ' + e.cnpj + ', use minhas respostas, que são dados sobre minha saúde, para gerar meu resultado e meu relatório. Ficam guardados meu e-mail, o teste, o resultado e a data, por 12 meses, para eu comparar quando refizer. Esses dados não são vendidos nem usados para publicidade de terceiros. Posso pedir a exclusão a qualquer momento em ' + e.email + '. Li a ') + '<a href="#/privacidade" target="_blank">Política de Privacidade</a>.', !!c.dados) +
      marca('idade', 'Tenho 18 anos ou mais.', !!c.idade) +
      marca('marketing', 'Quero receber e-mails com conteúdos e novidades. (Opcional.)', !!c.marketing) +
      '<button type="submit" class="btn btn-g">Continuar</button></form></main></div>';
    return {
      html: html, titulo: 'Antes de começar, ' + av.sigla,
      ligar: function (app) {
        var f = CM.$('.v-cons', app);
        function erro(id, ver) { var p = CM.$('#er-' + id, f); p.hidden = !ver; p.textContent = ver ? ERR[id] : ''; if (ver) { f.elements[id].setAttribute('aria-invalid', 'true'); } else { f.elements[id].removeAttribute('aria-invalid'); } }
        f.addEventListener('change', function (ev) { if (ERR[ev.target.name] && ev.target.checked) { erro(ev.target.name, false); } });
        f.addEventListener('submit', function (ev) {
          ev.preventDefault();
          var ruins = ['dados', 'idade'].filter(function (k) { var r = !f.elements[k].checked; erro(k, r); return r; });
          if (ruins.length) { f.elements[ruins[0]].focus(); CM.avisar(ruins.map(function (k) { return ERR[k]; }).join(' ')); return; }
          var agora = new Date().toISOString();
          s.consent = { dados: c.dados || agora, idade: c.idade || agora, marketing: f.elements.marketing.checked ? (c.marketing || agora) : null };
          CM.salvar(av.id); CM.irPara(url(av, 'inicio'));
        });
      }
    };
  };

  /* ---- 4. instrução e perguntas iniciais (CBI: trabalha; SAS-SV: sexo) ---- */
  CM.telas['v-inicio'] = function (ctx) {
    var av = ctx.av, s = CM.vSessao(av);
    var html = '<div class="qz"><header class="qz-cab"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a><p class="qz-nome">' + av.sigla + '</p><div class="cab-dir">' + CM.botaoCalmo() + '<a class="link" href="' + url(av) + '">Parar</a></div></header>' +
      '<main id="conteudo" class="qz-m"><form class="dd v-ini" novalidate><h1>' + (av.pre.length ? 'Uma pergunta antes' : 'Instrução') + '</h1>' +
      av.pre.map(function (p) {
        return '<fieldset class="v-pre"><legend>' + p.p + '</legend>' + (p.apoio ? '<p class="v-apoio-t">' + p.apoio + '</p>' : '') + '<div class="v-pre-o">' + p.o.map(function (t, k) { return '<label class="v-opc"><input type="radio" name="' + p.id + '" value="' + k + '"' + (s.pre[p.id] === k ? ' checked' : '') + '><span>' + t + '</span></label>'; }).join('') + '</div></fieldset>';
      }).join('') +
      (av.instrucao ? '<p class="v-instr">' + av.instrucao + '</p>' : '') +
      '<button type="submit" class="btn btn-g"' + (CM.vPreOk(av, s) ? '' : ' disabled') + '>Começar</button></form></main></div>';
    return {
      html: html, titulo: 'Instrução, ' + av.sigla,
      ligar: function (app) {
        var f = CM.$('.v-ini', app), b = CM.$('[type=submit]', f);
        f.addEventListener('change', function (ev) { s.pre[ev.target.name] = +ev.target.value; CM.salvar(av.id); b.disabled = !CM.vPreOk(av, s); });
        f.addEventListener('submit', function (ev) {
          ev.preventDefault(); if (!CM.vPreOk(av, s)) { return; }
          if (s.pos == null || CM.vVisiveis(av, s).every(function (it) { return it.i !== s.pos; })) { s.pos = CM.vVisiveis(av, s)[0].i; }
          s.pago = false; CM.salvar(av.id); CM.irPara(url(av, 'perguntas'));
        });
      }
    };
  };

  /* ---- 5. perguntas: uma por tela (IPIP-50: páginas de 10, na ordem da tabela) ---- */
  function depois(av, s) {
    var cal = CM.vCorrigir(av, s);
    CM.irPara(url(av, cal.risco === 'tela' && !s.apoioVisto ? 'apoio' : 'resultado'));
  }
  CM.telas['v-perguntas'] = function (ctx) {
    var av = ctx.av, s = CM.vSessao(av), pag = !!av.porPagina;
    var html = '<div class="qz"><header class="qz-cab"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a><p class="qz-nome">' + av.sigla + '</p><div class="cab-dir">' + CM.botaoCalmo() + '<a class="link" href="' + url(av) + '">Parar</a></div></header>' +
      '<main id="conteudo" class="qz-m' + (pag ? ' v-pag' : '') + '"><h1 class="so-voz">' + av.titulo + '</h1>' +
      '<div class="prog"><div class="prog-t"><span data-n></span><span></span></div><div class="prog-l" role="progressbar" aria-valuemin="0" aria-label="Progresso"><span class="prog-f"></span><span class="prog-p">' + CM.pedrinha(1.4) + '</span></div></div>' +
      '<form class="qz-f" novalidate><div data-corpo></div>' +
      '<div class="qz-n"><button type="button" class="btn btn-v" data-volta>Voltar</button><p class="qz-k" data-k></p><button type="submit" class="btn">Avançar</button></div></form></main></div>';
    return { html: html, titulo: av.titulo, ligar: function (app) { return pag ? ligarPagina(app, av, s) : ligarUma(app, av, s); } };
  };

  function opcoes(av, it, nome, marcada) {
    var l = av.opcoes[it.o];
    return '<div class="ops" style="--n:' + l.length + '">' + l.map(function (o, k) {
      return '<label class="op"><input type="radio" name="' + nome + '" value="' + k + '"' + (marcada === k ? ' checked' : '') + '><span class="op-s">' + CM.pedraOpcao(Math.round(k * 4 / Math.max(1, l.length - 1)), k * 1.9 + .4) + '</span><span class="op-t">' + o.t + '</span></label>';
    }).join('') + '</div>';
  }

  function ligarUma(app, av, s) {
    var form = CM.$('.qz-f', app), corpo = CM.$('[data-corpo]', form), prog = CM.$('.prog', app), bar = CM.$('.prog-l', prog), bt = CM.$('[type=submit]', form), volta = CM.$('[data-volta]', form);
    var vivo = true, tmr = null, trava = false;
    function vis() { return CM.vVisiveis(av, s); }
    function pos() { var l = vis(), k = l.map(function (it) { return it.i; }).indexOf(s.pos); if (k < 0) { k = 0; s.pos = l[0].i; } return k; }
    function mostrar(dir) {
      if (!vivo) { return; }
      var l = vis(), k = pos(), it = l[k], N = l.length, m = s.r[it.i];
      function por() {
        corpo.innerHTML = '<div class="qz-g" role="radiogroup" aria-labelledby="qz-i qz-p"><div class="qz-q">' + (av.instrucao && !it.semInstrucao ? '<p class="qz-i" id="qz-i">' + av.instrucao + '</p>' : '<p class="qz-i" id="qz-i" hidden></p>') + '<h2 class="qz-p" id="qz-p">' + it.t + '</h2></div>' + opcoes(av, it, 'r', m) + '</div>';
        bt.disabled = m == null; bt.textContent = k === N - 1 ? 'Terminar' : 'Avançar'; volta.hidden = k === 0;
        CM.$('[data-k]', form).textContent = 'Teclas 1 a ' + av.opcoes[it.o].length + ' respondem. Enter avança.';
      }
      bar.setAttribute('aria-valuemax', N); bar.setAttribute('aria-valuenow', k); bar.setAttribute('aria-valuetext', 'Pergunta ' + (k + 1) + ' de ' + N);
      prog.style.setProperty('--p', (k / N).toFixed(4)); CM.$('[data-n]', prog).textContent = 'Pergunta ' + (k + 1) + ' de ' + N;
      if (dir) { CM.trocarTexto([corpo], por, dir); } else { por(); }
    }
    function foco() {
      setTimeout(function () { var i = CM.$('input:checked', form) || CM.$('input', form); if (i && vivo) { i.focus({ preventScroll: true }); } }, CM.semMov() ? 0 : 220);
      var l = vis(), k = pos(); CM.avisar('Pergunta ' + (k + 1) + ' de ' + l.length + '. ' + l[k].t);
    }
    function responder(v) { s.r[s.pos] = v; s.pago = false; s.apoioVisto = false; CM.salvar(av.id); bt.disabled = false; }
    function avancar() {
      var l = vis(), k = pos(); if (s.r[s.pos] == null || trava) { return; }
      trava = true; setTimeout(function () { trava = false; }, 230);
      l = vis(); k = pos();
      if (k === l.length - 1) {
        var falta = l.filter(function (it) { return s.r[it.i] == null; })[0];
        if (falta) { s.pos = falta.i; CM.salvar(av.id); mostrar(-1); foco(); return; }
        depois(av, s); return;
      }
      s.pos = l[k + 1].i; CM.salvar(av.id); mostrar(1); foco();
    }
    form.addEventListener('change', function (e) { responder(+e.target.value); });
    form.addEventListener('pointerup', function (e) {
      if (!e.target.closest('.op')) { return; }
      var q = s.pos, l = vis(); if (pos() === l.length - 1) { return; }
      clearTimeout(tmr); tmr = setTimeout(function () { if (vivo && s.r[q] != null && s.pos === q) { avancar(); } }, 520);
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(tmr); avancar(); });
    volta.addEventListener('click', function () { clearTimeout(tmr); var l = vis(), k = pos(); if (k > 0) { s.pos = l[k - 1].i; CM.salvar(av.id); mostrar(-1); foco(); } });
    function tecla(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) { return; }
      var n = parseInt(e.key, 10), ins = CM.$$('input', form);
      if (n >= 1 && n <= ins.length) { clearTimeout(tmr); ins[n - 1].checked = true; ins[n - 1].focus({ preventScroll: true }); responder(n - 1); }
      if (e.key === 'Enter' && e.target && e.target.type === 'radio') { e.preventDefault(); clearTimeout(tmr); avancar(); }
    }
    document.addEventListener('keydown', tecla);
    mostrar(0);
    return function () { vivo = false; clearTimeout(tmr); document.removeEventListener('keydown', tecla); };
  }

  function ligarPagina(app, av, s) {
    var form = CM.$('.qz-f', app), corpo = CM.$('[data-corpo]', form), prog = CM.$('.prog', app), bar = CM.$('.prog-l', prog), bt = CM.$('[type=submit]', form), volta = CM.$('[data-volta]', form);
    var P = av.porPagina, total = Math.ceil(av.itens.length / P);
    if (s.pag == null) { s.pag = 0; }
    function itens() { return av.itens.slice(s.pag * P, s.pag * P + P); }
    function completa() { return itens().every(function (it) { return s.r[it.i] != null; }); }
    function mostrar() {
      var l = itens(), op = av.opcoes.op;
      corpo.innerHTML = '<p class="qz-i v-instr-p">' + av.instrucao + '</p><ol class="v-lista" start="' + (l[0].i + 1) + '">' + l.map(function (it) {
        return '<li><fieldset><legend><span class="v-num">' + (it.i + 1) + '.</span> ' + it.t + '</legend><div class="v-esc" style="--n:' + op.length + '">' + av.opcoes[it.o].map(function (o, k) {
          return '<label class="v-opc"><input type="radio" name="q' + it.i + '" value="' + k + '"' + (s.r[it.i] === k ? ' checked' : '') + '><span>' + o.t + '</span></label>';
        }).join('') + '</div></fieldset></li>';
      }).join('') + '</ol>';
      bar.setAttribute('aria-valuemax', total); bar.setAttribute('aria-valuenow', s.pag); bar.setAttribute('aria-valuetext', 'Página ' + (s.pag + 1) + ' de ' + total);
      prog.style.setProperty('--p', (s.pag / total).toFixed(4)); CM.$('[data-n]', prog).textContent = 'Página ' + (s.pag + 1) + ' de ' + total;
      bt.disabled = !completa(); bt.textContent = s.pag === total - 1 ? 'Terminar' : 'Avançar'; volta.hidden = s.pag === 0;
      CM.$('[data-k]', form).textContent = 'Responda as ' + l.length + ' frases para avançar.';
    }
    form.addEventListener('change', function (e) { s.r[+e.target.name.slice(1)] = +e.target.value; s.pago = false; CM.salvar(av.id); bt.disabled = !completa(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault(); if (!completa()) { return; }
      if (s.pag === total - 1) { depois(av, s); return; }
      s.pag++; CM.salvar(av.id); mostrar(); window.scrollTo(0, 0); var h = CM.$('legend', form); if (h) { CM.avisar('Página ' + (s.pag + 1) + ' de ' + total); }
    });
    volta.addEventListener('click', function () { if (s.pag > 0) { s.pag--; CM.salvar(av.id); mostrar(); window.scrollTo(0, 0); } });
    mostrar();
    return function () {};
  }

  /* ---- 6. tela de apoio (risco): tela inteira, antes do resultado, sem oferta ---- */
  CM.telas['v-apoio'] = function (ctx) {
    var av = ctx.av, s = CM.vSessao(av);
    s.apoioVisto = true; s.pausaMarketing = true; CM.salvar(av.id);
    var html = '<header class="cab cab-min"><div class="cab-i"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a></div></header>' +
      '<main id="conteudo" class="v-ap"><div class="miolo v-ap-g"><h1>Obrigado por responder com sinceridade.</h1>' +
      '<p class="v-ap-p">Você marcou que teve pensamentos de se machucar ou de que seria melhor não estar aqui. Você não precisa passar por isso sozinho(a).</p>' +
      apoioCurto() +
      '<div class="botoes"><a class="btn btn-g" href="tel:188">Ligar 188</a><a class="btn btn-v" href="' + url(av, 'resultado') + '">Ver meu resultado</a></div></div></main>';
    return { html: html, titulo: 'Apoio' };
  };

  /* ---- 7 e 8. resultado grátis e pedido do e-mail ---- */
  function visual(cal) {
    if (cal.principal) { return '<div class="vr-n"><p class="vr-v"><b>' + cal.principal.valor + '</b><span>de ' + cal.principal.de + '</span></p><p class="vr-fx">' + cal.principal.faixa + '</p></div>'; }
    if (cal.cartoes) { return '<ul class="vr-c">' + cal.cartoes.map(function (c) { return '<li' + (c.destaque ? ' class="vr-d"' : '') + '><span class="vr-cn">' + c.nome + '</span><b>' + c.valor + '</b><span class="vr-cd">de ' + c.de + '</span><span class="vr-fx">' + c.faixa + '</span></li>'; }).join('') + '</ul>'; }
    if (cal.tracos) {
      return '<ul class="g-bar v-bar vr-t">' + cal.tracos.map(function (t) {
        var v = (t.nota - 1) / 4 * 100;
        return '<li><div class="gb-t"><span>' + t.nome + '</span><span class="gb-v"><b>' + CM.num(t.nota, 1) + '</b> de 5 · ' + t.faixa + '</span></div><div class="gb-l"><i style="--v:' + v.toFixed(1) + '"></i><span class="gb-p" style="--v:' + Math.max(2, Math.min(98, v)).toFixed(1) + '">' + CM.pedrinha(1.4) + '</span></div><p class="vr-tf">' + t.frase + '</p></li>';
      }).join('') + '</ul>';
    }
    return '';
  }
  function faixaApoio(cal) { return cal.risco === 'faixa' ? '<div class="v-apoio-f" role="alert"><p>' + cal.riscoTexto.replace('CVV 188', 'CVV <a href="tel:188">188</a>').replace('ligue 192', 'ligue <a href="tel:192">192</a>') + '</p></div>' : ''; }
  function alertas(cal) { return (cal.alertas || []).map(function (a) { return '<p class="v-alerta">' + a + '</p>'; }).join(''); }

  CM.telas['v-resultado'] = function (ctx) {
    var av = ctx.av, s = CM.vSessao(av), cal = CM.vCorrigir(av, s), risco = !!cal.risco, c = CM.contato() || {};
    var html = CM.cabMinimo('<a class="link" href="#/">Página inicial</a>') + '<main id="conteudo" class="vr">' +
      '<section class="re-a"><div class="miolo vr-h">' + faixaApoio(cal) + selo() + '<p class="re-n">' + av.sigla + '</p><h1>Seu resultado</h1>' + visual(cal) +
      (cal.tracos ? '' : '<p class="vr-f">' + cal.frase + '</p>') + alertas(cal) + (av.semRastreio ? '' : '<p class="vr-r">' + V.rastreio + '</p>') +
      (av.id === 'ipip-50' ? '<button type="button" class="btn btn-v" data-comp>Compartilhar</button><div class="v-comp" hidden data-card></div>' : '') + '</div></section>' +
      '<section class="re-s" data-rev><div class="miolo"><h2>Próximo passo</h2>' + CM.vEncaminhar(av, cal) + '</div></section>' +
      '<section class="re-s" data-rev><div class="miolo vr-e"><h2>Receba seu resultado por e-mail</h2><form class="vr-ef" novalidate><label for="vr-em">E-mail</label><div class="vr-er"><input id="vr-em" name="email" type="email" autocomplete="email" maxlength="120" value="' + CM.esc(s.email || c.email || '') + '" aria-describedby="vr-ee"><button type="submit" class="btn">Guardar e-mail</button></div><p class="dd-e" id="vr-ee" hidden></p><p class="vr-ok" data-ok' + (s.email ? '' : ' hidden') + '>E-mail guardado. O envio do resultado por e-mail ainda não está ligado neste protótipo.</p></form></div></section>' +
      '<section class="re-s" data-rev><div class="miolo">' + (risco
        ? '<h2>Relatório completo</h2><p><a class="link" href="' + url(av, 'oferta') + '">Ver o que vem no relatório completo</a></p>'
        : '<div class="vr-of"><div><h2>Relatório completo, R$15</h2><p>Seu perfil por área, como isso aparece no dia a dia, o que ajuda, um plano de 7 dias e perguntas para levar a um profissional.</p></div><a class="btn btn-g" href="' + url(av, 'oferta') + '">Ver o relatório completo</a></div>') +
      '</div></section></main>' + CM.rodapeV();
    return {
      html: html, titulo: 'Seu resultado, ' + av.sigla,
      ligar: function (app) {
        var f = CM.$('.vr-ef', app), er = CM.$('#vr-ee', f), ok = CM.$('[data-ok]', f);
        f.addEventListener('submit', function (e) {
          e.preventDefault(); var v = f.elements.email.value.trim().toLowerCase();
          if (!CM.emailValido(v)) { er.hidden = false; er.textContent = 'Escreva um e-mail válido. Exemplo: nome@exemplo.com'; f.elements.email.setAttribute('aria-invalid', 'true'); f.elements.email.focus(); return; }
          er.hidden = true; f.elements.email.removeAttribute('aria-invalid');
          guardarEmail(av, s, v); ok.hidden = false; CM.avisar(ok.textContent);
        });
        var cb = CM.$('[data-comp]', app);
        if (cb) { cb.addEventListener('click', function () { compartilhar(app, cal); }); }
        var fins = [];
        CM.$$('.g-bar', app).forEach(function (el) { fins.push(CM.aoVer(el, function (x) { x.classList.add('viva'); })); });
        return function () { fins.forEach(function (x) { x(); }); };
      }
    };
  };
  function guardarEmail(av, s, v) {
    s.email = v; CM.salvar(av.id);
    var c = CM.contato() || {};
    CM.contato({ nome: c.nome || '', email: v, aceite: (s.consent && s.consent.dados) || new Date().toISOString() });
    /* a planilha recebe só e-mail, autorização e o teste respondido; pontuação e faixa não vão */
    if (!s.lead) { s.lead = true; CM.salvar(av.id); CM.enviarLead(av); }
  }
  /* IPIP-50: cartão de compartilhamento com os 5 nomes e as barras, só ao clicar */
  function compartilhar(app, cal) {
    var card = CM.$('[data-card]', app);
    card.innerHTML = '<p class="v-comp-h">Meus 5 grandes traços</p>' + CM.vBarras(cal.tracos.map(function (t) { return { nome: t.nome, valor: t.nota, min: 1, max: 5, casas: 1 }; })) + '<p class="v-comp-n">IPIP-50 · Concept Mind</p>';
    card.hidden = false; CM.$('.g-bar', card).classList.add('viva');
    var txt = 'Meus 5 grandes traços (IPIP-50): ' + cal.tracos.map(function (t) { return t.nome + ' ' + CM.num(t.nota, 1); }).join(', ') + '.';
    if (navigator.share) { navigator.share({ text: txt }).catch(function () {}); }
  }

  /* ---- 9. oferta ---- */
  function blocosDaOferta(av) {
    var l = ['Seu resultado em 1 frase', 'Seu perfil por área', 'O que apareceu em você', 'Como isso aparece no dia a dia', 'Seus pontos de força', 'O que ajuda'];
    if (av.id !== 'ipip-50') { l.push('Plano de 7 dias'); }
    l.push('Quando procurar ajuda');
    if (av.perguntasProf) { l.push('Perguntas para levar a um profissional'); }
    l.push('Sobre este teste', 'Próximo passo');
    return l;
  }
  CM.telas['v-oferta'] = function (ctx) {
    var av = ctx.av, s = CM.vSessao(av), e = CM.emp(), c = CM.contato() || {};
    var acao = s.pago ? '<a class="btn btn-g" href="' + url(av, 'relatorio') + '">Abrir o meu relatório</a>' : '<button type="submit" class="btn btn-g">Comprar o relatório</button>';
    var html = CM.cabMinimo('<a class="link" href="' + url(av, 'resultado') + '">Voltar ao resultado</a>') + '<main id="conteudo" class="of">' +
      '<section class="of-a"><div class="miolo of-h"><h1>Relatório completo, R$15</h1><p>' + av.titulo + '</p></div></section>' +
      '<section class="of-b"><div class="miolo of-g"><div class="of-l"><h2>O que vem no relatório</h2><ul>' + blocosDaOferta(av).map(function (b) { return '<li>' + CM.pedrinha(1.4) + '<div><h3>' + b + '</h3></div></li>'; }).join('') + '</ul><p>Página gerada na hora a partir dos textos revisados pela responsável técnica, com botão para baixar em PDF.</p></div>' +
      '<form class="caixa v-of" novalidate aria-labelledby="h-px"><h2 id="h-px">Relatório completo</h2><p class="preco"><span>R$</span>15<span>,00</span></p><p>Você paga uma vez. Não é assinatura.</p>' +
      (s.pago ? '' : '<div class="dd-c"><label for="of-em">E-mail para receber o relatório</label><input id="of-em" name="email" type="email" autocomplete="email" maxlength="120" value="' + CM.esc(s.email || c.email || '') + '" aria-describedby="of-ee"><p class="dd-e" id="of-ee" hidden></p></div>') +
      acao + '<p class="cx-n">' + ph(V.reembolso(e)) + '</p></form></div></section></main>' + CM.rodapeV();
    return {
      html: html, titulo: 'Relatório completo, ' + av.sigla,
      ligar: function (app) {
        var f = CM.$('.v-of', app); if (s.pago) { return; }
        f.addEventListener('submit', function (ev) {
          ev.preventDefault(); var v = f.elements.email.value.trim().toLowerCase(), er = CM.$('#of-ee', f);
          if (!CM.emailValido(v)) { er.hidden = false; er.textContent = 'Escreva um e-mail válido. O relatório também vai por e-mail.'; f.elements.email.setAttribute('aria-invalid', 'true'); f.elements.email.focus(); return; }
          guardarEmail(av, s, v); CM.irPara(url(av, 'pagamento'));
        });
      }
    };
  };

  /* ---- relatório de R$15: 12 blocos ---- */
  function bloco(n, titulo, corpo) { return '<section class="re-s v-bl" data-rev><div class="miolo"><p class="v-bl-n">' + n + '</p><h2>' + titulo + '</h2>' + corpo + '</div></section>'; }
  function lista(l, vazio) { return l.length ? '<ul class="v-it">' + l.map(function (x) { return '<li>' + (x.nome ? '<h3>' + x.nome + '</h3><p>' + CM.frase(x.texto) + '</p>' : x) + '</li>'; }).join('') + '</ul>' : '<p class="re-i">' + vazio + '</p>'; }

  CM.telas['v-relatorio'] = function (ctx) {
    var av = ctx.av, s = CM.vSessao(av), cal = CM.vCorrigir(av, s);
    var data = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' }), n = 0, h = '';
    function b(t, c) { n++; h += bloco(n, t, c); }

    b('Seu resultado em 1 frase', (cal.tracos ? '<ul class="v-it">' + cal.tracos.map(function (t) { return '<li><h3>' + t.nome + ' · ' + t.faixa + '</h3><p>' + t.frase + '</p></li>'; }).join('') + '</ul>' : visual(cal) + '<p class="vr-f">' + cal.frase + '</p>') + (cal.extra ? '<p class="re-i v-extra">' + cal.extra + '</p>' : '') + alertas(cal));
    b('Seu perfil por área', '<div class="g-bloco">' + CM.vBarras(cal.barras) + '</div><p class="v-nota">' + cal.notaBarras + '</p>');
    b('O que apareceu em você', cal.marcados.length ? '<ul class="v-it v-marc">' + cal.marcados.map(function (m) { return '<li>Você marcou “' + m.op + '” em: ' + m.it.t + '</li>'; }).join('') + '</ul>' : '<p class="re-i">Nenhuma pergunta foi marcada nos dois valores mais altos.</p>');
    if (cal.blocos) {
      b('Como isso aparece no dia a dia', '<ul class="v-it">' + cal.blocos.map(function (x) { return '<li><h3>' + x.nome + ' · ' + x.faixa + '</h3>' + (x.meio ? '<p>' + x.meio + '.</p>' : '<p><strong>Ponto forte:</strong> ' + x.forte + '.</p><p><strong>O que pode pesar:</strong> ' + x.pesa + '.</p>') + '</li>'; }).join('') + '</ul>' + (cal.combos.length ? '<h3 class="v-sub">Combinações</h3><ul class="v-it">' + cal.combos.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>' : ''));
      b('Seus pontos de força', lista(cal.forcas, 'Nos traços intermediários, você usa os dois lados conforme a situação.'));
      b('O que ajuda', '<ul class="v-it">' + cal.blocos.map(function (x) { return '<li><h3>' + x.nome + '</h3>' + x.dicas.map(function (d) { return '<p>' + CM.frase(d) + '</p>'; }).join('') + '</li>'; }).join('') + '</ul>');
    } else {
      b('Como isso aparece no dia a dia', lista(cal.dia, 'Nenhuma área se destacou nas suas respostas.'));
      b('Seus pontos de força', lista(cal.forcas, 'Nenhuma área ficou mais baixa que as outras.'));
      b('O que ajuda', lista(cal.ajuda, 'Nenhuma área se destacou nas suas respostas.'));
    }
    if (cal.plano) { b('Plano de 7 dias', '<ol class="v-plano">' + cal.plano.map(function (p, i) { return '<li><b>Dia ' + (i + 1) + '</b><span>' + p + '</span></li>'; }).join('') + '</ol>'); }
    b('Quando procurar ajuda', '<p class="vr-f">' + (cal.tracos ? '' : cal.frase + ' ') + CM.vNivelTexto(cal) + '</p>' + (cal.nivel === 'N3' ? apoioCurto() : ''));
    if (av.perguntasProf) { b('Perguntas para levar a um profissional', '<ul class="v-it">' + av.perguntasProf.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul>'); }
    b('Sobre este teste', creditos(av) + av.limites.map(function (l) { return '<p class="v-lim">' + l + '</p>'; }).join('') + (av.semRastreio ? '' : '<p><strong>' + V.rastreio + '</strong></p>'));
    if (s.anterior) { b('Sua evolução', evolucao(av, s.anterior, cal)); }
    b('Próximo passo', CM.vEncaminhar(av, cal));

    var html = CM.cabMinimo('<a class="link" href="#/">Página inicial</a><button type="button" class="btn btn-p btn-v so-tela" data-pdf>Baixar PDF</button>') + '<main id="conteudo" class="re vrel">' +
      '<section class="re-a"><div class="miolo re-ah">' + faixaApoio(cal) + selo() + '<p class="re-n">' + av.titulo + '</p><h1>Seu relatório</h1><p class="re-d">Respostas de ' + data + '.</p></div></section>' + h +
      '<section class="re-s"><div class="miolo"><div class="botoes so-tela"><button type="button" class="btn" data-pdf>Baixar PDF</button><a class="btn btn-v" href="#/" data-ir="testes-v">Fazer outro teste</a></div></div></section></main>' + CM.rodapeV();
    return {
      html: html, titulo: 'Relatório, ' + av.sigla,
      ligar: function (app) {
        var fins = [];
        CM.$$('[data-pdf]', app).forEach(function (x) { x.addEventListener('click', function () { window.print(); }); });
        CM.$$('.g-bar', app).forEach(function (el) { fins.push(CM.aoVer(el, function (x) { x.classList.add('viva'); })); });
        return function () { fins.forEach(function (f) { f(); }); };
      }
    };
  };
  function evolucao(av, ant, cal) {
    var linhas = cal.evol.map(function (d, k) {
      var a = ant.evol[k]; if (!a) { return ''; }
      var c = d.casas || 0, rot = av.evolucao(a, d);
      return '<tr><th scope="row">' + d.nome + '</th><td>' + CM.num(a.valor, c) + ' · ' + a.faixa + '</td><td>' + CM.num(d.valor, c) + ' · ' + d.faixa + '</td><td>' + rot + '</td></tr>';
    }).join('');
    var piora = av.pioraTexto && cal.evol.some(function (d, k) { return ant.evol[k] && av.evolucao(ant.evol[k], d) === 'piora importante'; });
    return '<div class="g-tab v-evo"><table><thead><tr><th scope="col"></th><th scope="col">Antes' + (ant.data ? ' (' + ant.data + ')' : '') + '</th><th scope="col">Agora</th><th scope="col">Mudança</th></tr></thead><tbody>' + linhas + '</tbody></table></div>' + (piora ? '<p class="v-alerta">' + av.pioraTexto + '</p>' : '');
  }

  /* ---- página "Como nossos testes funcionam" ---- */
  CM.telas['como-funcionam'] = function () {
    var e = CM.emp();
    var html = CM.cabecalho() + '<main id="conteudo" class="vp"><section class="vp-a"><div class="miolo vp-cf"><h1>Como nossos testes funcionam</h1><p class="vp-sub">' + ph(V.comoFunciona(e)) + '</p>' +
      '<div class="ref-g">' + CM.validados.map(function (av) { return '<details class="ref-a"><summary><h3>' + av.sigla + '</h3></summary><div class="ref-ab" data-norev>' + creditos(av) + '</div></details>'; }).join('') + '</div></div></section></main>' + CM.rodapeV();
    return { html: html, titulo: 'Como nossos testes funcionam' };
  };

  /* cartões da página inicial, agrupados por tema */
  CM.vCartoes = function () {
    var temas = [];
    CM.validados.forEach(function (av) { if (temas.indexOf(av.tema) < 0) { temas.push(av.tema); } });
    return temas.map(function (t) {
      return '<div class="v-tema"><h3>' + t + '</h3><div class="v-cards">' + CM.validados.filter(function (av) { return av.tema === t; }).map(function (av) {
        return '<a class="v-card" href="' + url(av) + '"><span class="v-card-s">' + av.sigla + '</span><span class="v-card-n">' + av.chamada + '</span><span class="v-card-d">' + av.minutos + ' minutos · resultado grátis</span></a>';
      }).join('') + '</div></div>';
    }).join('');
  };
})(window.CM);

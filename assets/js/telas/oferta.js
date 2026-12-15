/* Cálculo simulado, oferta, pagamento simulado e saída sem resumo */
(function (CM) {
  'use strict';
  function aneis(cls) { return '<svg class="' + cls + '" viewBox="-110 -110 220 220" aria-hidden="true">' + [6, 5, 4, 3, 2, 1].map(function (k) { return '<path class="an-a" style="--k:' + k + '" d="' + CM.anel(20, k, 14, 1.2) + '"/>'; }).join('') + '<path class="an-p" d="' + CM.contorno(20, 1.2) + '"/></svg>'; }

  CM.telas.analise = function (ctx) {
    var av = ctx.av, T = ['Organizando as suas ' + av.itens.length + ' respostas', 'Contando as ' + av.areas.length + ' partes', 'Montando o seu resumo'];
    return {
      html: '<main id="conteudo" class="ana">' + aneis('ana-s') + '<h1 class="ana-h" aria-live="polite">' + T[0] + '</h1><div class="ana-b" aria-hidden="true"><span></span></div></main>', titulo: 'Calculando',
      ligar: function (app) {
        var dur = CM.semMov() ? 1500 : 5200, vivo = true, ts = [], h = CM.$('.ana-h', app), b = CM.$('.ana-b', app);
        b.style.setProperty('--t', dur + 'ms'); requestAnimationFrame(function () { requestAnimationFrame(function () { b.classList.add('on'); }); });
        T.forEach(function (t, i) { if (i) { ts.push(setTimeout(function () { if (vivo) { CM.trocarTexto([h], function () { h.textContent = t; }); } }, dur * i / 3)); } });
        ts.push(setTimeout(function () { if (vivo) { location.replace('#/teste/' + av.id + '/oferta'); } }, dur + 300));
        return function () { vivo = false; ts.forEach(clearTimeout); };
      }
    };
  };

  CM.telas.oferta = function (ctx) {
    var av = ctx.av, pago = CM.sessao(av.id).pago;
    var acao = pago ? '<a class="btn btn-g" href="#/teste/' + av.id + '/relatorio">Abrir o meu resumo</a>' : '<a class="btn btn-g" href="#/teste/' + av.id + '/pagamento">Comprar o resumo</a>';
    var L = [
      ['Situações frequentes', 'Quantas frases você marcou como frequentes.'],
      ['Contagem das ' + av.areas.length + ' partes', av.areas.map(function (a) { return a.nome; }).join(', ') + '.'],
      ['Lista das frases frequentes', 'Para mostrar na consulta, se você quiser.'],
      ['Todas as suas respostas', 'As ' + av.itens.length + ' frases, com a resposta que você deu.'],
      ['O que fazer depois', 'Opções particulares e gratuitas, pelo SUS.']
    ];
    var html = CM.cabMinimo('<a class="link" href="#/">Página inicial</a>') + '<main id="conteudo" class="of">' +
      '<section class="of-a" aria-labelledby="h-of"><div class="miolo of-h">' + aneis('of-s') + '<h1 id="h-of">O seu resumo está pronto</h1><p>Você respondeu ' + av.itens.length + ' perguntas do ' + av.nome.charAt(0).toLowerCase() + av.nome.slice(1) + '.</p></div></section>' +
      '<section class="of-b" data-rev><div class="miolo of-g"><div class="of-l"><h2>O que vem no resumo</h2><ul>' + L.map(function (l) { return '<li>' + CM.pedrinha(1.4) + '<div><h3>' + l[0] + '</h3><p>' + l[1] + '</p></div></li>'; }).join('') + '</ul><a class="link" href="#/exemplo/' + av.id + '">Ver um resumo de exemplo</a></div>' +
      '<aside class="caixa" aria-labelledby="h-px"><h2 id="h-px">Resumo completo</h2><p class="preco"><span>R$</span>15<span>,00</span></p><p>Você paga uma vez. Não é assinatura.</p>' + acao + '<ul class="lista"><li>Abre na hora</li><li>Vem com PDF</li><li>Você tem 7 dias para desistir</li></ul><hr><p class="cx-n">Não quer comprar?</p><a class="link" href="#/teste/' + av.id + '/sem-relatorio">Continuar sem o resumo</a></aside></div></section>' +
      '<section class="sec of-d" data-rev><div class="miolo duv-g"><div><h2>Antes de decidir</h2>' + (av.essencial ? '<p class="essencial">' + av.essencial + '</p>' : '') + '</div><div class="duv-l"><details class="d-c"><summary>O resumo é um diagnóstico?</summary><p>Não. Ele mostra com que frequência você marcou cada situação. As frases não foram validadas cientificamente. Só um profissional de saúde pode avaliar.</p></details><details class="d-c"><summary>Posso decidir depois?</summary><p>Sim. O preço não muda. O resumo fica disponível enquanto esta aba estiver aberta.</p></details><details class="d-c"><summary>O que acontece se eu não comprar?</summary><p>Você pode ver de graça uma página com orientações e opções de atendimento.</p></details></div></div></section></main>' + CM.rodape();
    return { html: html, titulo: 'O seu resumo está pronto' };
  };

  CM.telas.pagamento = function (ctx) {
    var av = ctx.av, v = !!av.validado, prod = v ? 'Relatório completo do ' + av.sigla : 'Resumo completo do ' + av.nome.charAt(0).toLowerCase() + av.nome.slice(1);
    var html = CM.cabMinimo('<a class="link" href="#/teste/' + av.id + '/oferta">Voltar</a>') + '<main id="conteudo" class="pag"><div class="miolo pag-g"><form class="pag-f" novalidate><h1>Pagamento</h1>' +
      '<fieldset class="meios"><legend>Escolha como pagar</legend><label class="meio"><input type="radio" name="m" value="pix" checked>' + CM.pedrinha(1) + '<span><strong>Pix</strong><span>Aprovação na hora</span></span></label><label class="meio"><input type="radio" name="m" value="cartao">' + CM.pedrinha(3) + '<span><strong>Cartão de crédito</strong><span>Em uma vez</span></span></label></fieldset>' +
      '<div class="pag-c" data-c="pix"><div class="qr" role="img" aria-label="Desenho ilustrativo, não funciona como código Pix">' + qr() + '</div><p>Aqui apareceria o código Pix. Este desenho é só ilustrativo.</p></div>' +
      '<div class="pag-c" data-c="cartao" hidden><div class="campos">' + [['Nome no cartão', 'PESSOA EXEMPLO', 'c-t'], ['Número', '0000 0000 0000 0000', 'c-t'], ['Validade', '00/00', ''], ['Código', '000', '']].map(function (f, i) { return '<label class="campo ' + f[2] + '"><span>' + f[0] + '</span><input type="text" value="' + f[1] + '" readonly tabindex="-1" autocomplete="off" name="ficticio' + i + '"></label>'; }).join('') + '</div></div>' +
      '<button type="submit" class="btn btn-g">Simular pagamento de ' + CM.precoTexto + '</button></form>' +
      '<div class="pag-l"><aside class="resumo" aria-labelledby="h-rs"><h2 id="h-rs">O que você está comprando</h2><p>' + prod + '</p><dl><div><dt>Total</dt><dd>' + CM.precoTexto + '</dd></div></dl><p class="cx-n">Você paga uma vez. Não é assinatura.</p>' + (v ? '<p class="cx-n">' + CM.V.reembolso(CM.emp()) + '</p>' : '') + '</aside><p class="pag-av"><strong>Isto é uma simulação.</strong> Nada é cobrado. Os dados de pagamento desta página são fictícios e não são enviados.</p></div></div></main>' + (v ? CM.rodapeV() : CM.rodape());
    return {
      html: html, titulo: 'Pagamento simulado',
      ligar: function (app) {
        var f = CM.$('.pag-f', app), t = null;
        f.addEventListener('change', function (e) { if (e.target.name === 'm') { CM.$$('[data-c]', f).forEach(function (x) { x.hidden = x.dataset.c !== e.target.value; }); } });
        f.addEventListener('submit', function (e) {
          e.preventDefault(); var b = CM.$('[type=submit]', f); b.disabled = true; b.textContent = 'Simulando o pagamento'; CM.avisar('Simulando o pagamento');
          t = setTimeout(function () {
            CM.sessao(av.id).pago = true; CM.salvar(av.id);
            CM.$('.pag-g', app).innerHTML = '<div class="pag-ok">' + aneis('of-s') + '<h1>Pagamento simulado com sucesso</h1><p>' + (v ? 'O seu relatório está liberado.' : 'O seu resumo está liberado.') + '</p><a class="btn btn-g" href="#/teste/' + av.id + '/relatorio">' + (v ? 'Abrir o meu relatório' : 'Abrir o meu resumo') + '</a></div>';
            CM.$('.pag-ok a', app).focus({ preventScroll: true }); window.scrollTo(0, 0); CM.avisar('Pagamento simulado com sucesso. O seu ' + (v ? 'relatório' : 'resumo') + ' está liberado.');
          }, 1300);
        });
        return function () { clearTimeout(t); };
      }
    };
  };
  function qr() { var s = '<svg viewBox="0 0 130 130" aria-hidden="true">'; for (var y = 0; y < 11; y++) { for (var x = 0; x < 11; x++) { var n = Math.sin((x * 13 + y * 31 + 2) * 127.1 + 311.7) * 43758.5453, a = n - Math.floor(n); if (a > .42) { s += '<path transform="translate(' + (x * 11.4 + 8) + ' ' + (y * 11.4 + 8) + ')" d="' + CM.contorno(2.2 + a * 2.6, x + y) + '"/>'; } } } return s + '</svg>'; }

  CM.telas['sem-relatorio'] = function (ctx) {
    var av = ctx.av, inf = av.id === 'autismo-infantil';
    var html = CM.cabMinimo('<a class="link" href="#/teste/' + av.id + '/oferta">Voltar</a>') + '<main id="conteudo" class="sem"><div class="miolo sem-g"><div><h1>O que você pode fazer agora</h1><p class="sem-p">' + (inf ? 'Se você tem dúvidas sobre a criança, converse com o pediatra. Você não precisa do resumo para isso.' : 'Se você tem dúvidas, converse com um profissional. Você não precisa do resumo para isso.') + '</p>' +
      '<ol class="prox">' + av.passos.filter(function (p) { return p.t.indexOf('resumo') < 0; }).map(function (p) { return '<li><h3>' + p.t + '</h3><p>' + p.p + '</p></li>'; }).join('') + '</ol>' + (av.essencial ? '<p class="essencial">' + av.essencial + '</p>' : '') +
      '<p class="cx-n"><strong>Precisa conversar agora? Ligue <a href="tel:188">188</a>.</strong> O CVV atende 24 horas, de graça.</p><div class="botoes"><a class="btn" href="#/" data-ir="testes">Fazer outro teste</a><a class="btn btn-v" href="#/teste/' + av.id + '/oferta">Ver a oferta de novo</a></div></div><figure class="foto sem-f"><img src="assets/img/conversa.webp" width="1800" height="1200" alt="Duas pessoas conversando em um consultório claro"></figure></div></main>' + CM.rodape();
    return { html: html, titulo: 'O que você pode fazer agora' };
  };
})(window.CM);

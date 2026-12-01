/* Relatório completo, da sessão ou de exemplo */
(function (CM) {
  'use strict';
  CM.telas.relatorio = function (ctx) {
    var av = ctx.av, ex = ctx.exemplo, inf = av.id === 'autismo-infantil';
    var cal = CM.calcular(av, ex ? CM.ficticias(av, 'exemplo', 9) : CM.sessao(av.id).r), res = av.resultado[cal.faixa];
    var ordem = cal.areas.slice().sort(function (a, b) { return b.pct - a.pct; });
    var data = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    function sinal(x) { return '<li><span>' + av.itens[x.q].t + '</span><em>' + CM.escala[x.bruto] + '</em></li>'; }

    var html = CM.cabMinimo((ex ? '<a class="link" href="#/teste/' + av.id + '">Conhecer o teste</a>' : '<a class="link" href="#/">Página inicial</a>') + '<button type="button" class="btn btn-p btn-v so-tela" data-pdf>Salvar PDF</button>') +
      '<main id="conteudo" class="re">' +
      '<section class="re-a" aria-labelledby="h-re"><div class="miolo re-ah">' + (ex ? '<p class="re-ex">Exemplo com respostas fictícias</p>' : '') + '<p class="re-n">' + av.nome + '</p><h1 id="h-re">' + res.t + '</h1><p class="re-p">' + res.p + '</p><p class="re-d">Resultado de ' + data + '. Este relatório não é um diagnóstico.</p></div></section>' +

      '<section class="re-s" aria-labelledby="h-g" data-rev><div class="miolo g-bloco re-g1"><div><h2 id="h-g">Resultado geral</h2><p class="indice"><b data-conta="' + cal.total + '">' + cal.total + '</b><span>de 100</span></p><p>Quanto maior o número, mais sinais você marcou.</p></div><div>' + CM.graf.escala(cal.faixa) + '<p class="re-o">As faixas são ilustrativas neste protótipo.</p></div></div></section>' +

      '<section class="re-s" aria-labelledby="h-a" data-rev><div class="miolo"><h2 id="h-a">Resultado das 5 partes</h2><div class="re-g2"><div class="g-bloco">' + CM.graf.barras(cal.areas) + '</div><div class="g-bloco g-c">' + CM.graf.radar(cal.areas) + '</div></div>' + CM.graf.tabela(cal) + '</div></section>' +

      (cal.dominios.length ? '<section class="re-s" aria-labelledby="h-d" data-rev><div class="miolo"><h2 id="h-d">Os dois grupos de sinais</h2><p class="re-i">Os profissionais costumam olhar estes dois grupos.</p><div class="g-bloco">' + CM.graf.barras(cal.dominios) + '</div></div></section>' : '') +

      '<section class="re-s" aria-labelledby="h-l" data-rev><div class="miolo"><h2 id="h-l">O que cada parte mostra</h2><div class="leit">' + ordem.map(function (a) { var L = av.leituras[a.k]; return '<article class="leit-a"><div><h3>' + a.nome + '</h3><p class="leit-n">Nível ' + CM.nivelNome[a.nivel].toLowerCase() + ', ' + a.pct + ' de 100</p></div><div><p>' + L.n[a.nivel] + '</p><p class="leit-d"><strong>Dica:</strong> ' + L.d + '</p></div></article>'; }).join('') + '</div></div></section>' +

      '<section class="re-s" aria-labelledby="h-c" data-rev><div class="miolo"><h2 id="h-c">Os sinais que mais aparecem</h2><p class="re-i">' + (cal.fortes.length ? 'Mostre esta lista na consulta. Se puder, anote um exemplo de cada sinal.' + (cal.fortes.some(function (x) { return av.itens[x.q].inv; }) ? ' Algumas frases falam de coisas esperadas. Nelas, responder "nunca" ou "raramente" também conta como sinal.' : '') : 'Nenhum sinal apareceu com frequência.') + '</p>' + (cal.fortes.length ? '<ol class="sinais">' + cal.fortes.map(sinal).join('') + '</ol>' : '') + '</div></section>' +

      (inf && cal.leves.length ? '<section class="re-s" aria-labelledby="h-v" data-rev><div class="miolo"><h2 id="h-v">O que a criança já faz bem</h2><p class="re-i">Coisas que você marcou como frequentes.</p><ol class="sinais">' + cal.leves.map(sinal).join('') + '</ol></div></section>' : '') +

      '<section class="re-s" aria-labelledby="h-x" data-rev><div class="miolo re-g3"><div><h2 id="h-x">O que fazer depois</h2><ol class="prox">' + av.passos.map(function (p) { return '<li><h3>' + p.t + '</h3><p>' + p.p + '</p></li>'; }).join('') + '</ol>' + (av.essencial ? '<p class="essencial">' + av.essencial + '</p>' : '') + '</div><figure class="foto re-f"><img src="assets/img/conversa.webp" width="1800" height="1200" alt="Duas pessoas conversando em um consultório claro" loading="lazy"></figure></div></section>' +

      '<section class="re-s re-r" aria-labelledby="h-r" data-rev><div class="miolo"><h2 id="h-r">Todas as suas respostas</h2><div class="duv-l">' + cal.areas.map(function (a) { return '<details class="d-c"><summary>' + a.nome + ', 20 respostas</summary><ol class="sinais sinais-p">' + a.itens.map(sinal).join('') + '</ol></details>'; }).join('') + '</div></div></section>' +

      '<section class="re-s" aria-labelledby="h-q" data-rev><div class="miolo"><h2 id="h-q">Limites e referências</h2><div class="re-li"><div class="re-lt"><p>Este relatório não é diagnóstico, laudo ou parecer. Ele não substitui a avaliação de um profissional.</p><p>' + av.limite + '</p><p>' + av.baseResumo + ' A redação das frases é nossa e ainda não passou por validação clínica.</p><p><strong>Precisa conversar agora? Ligue <a href="tel:188">188</a>.</strong> O CVV atende 24 horas, de graça. Em emergência, ligue 192.</p></div>' + CM.refsLista(av) + '</div>' +
      '<div class="botoes so-tela">' + (ex ? '<a class="btn" href="#/teste/' + av.id + '">Começar este teste</a>' : '<button type="button" class="btn" data-pdf>Salvar PDF</button>') + '<a class="btn btn-v" href="#/" data-ir="testes">Fazer outro teste</a></div></div></section></main>' + CM.rodape();

    return {
      html: html, titulo: (ex ? 'Exemplo de relatório, ' : 'Relatório, ') + av.nome,
      ligar: function (app) {
        var fins = [];
        CM.$$('[data-pdf]', app).forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });
        CM.$$('[data-conta]', app).forEach(function (el) { fins.push(CM.aoVer(el, function () { CM.contar(el, +el.dataset.conta); })); });
        CM.$$('.g-esc, .g-bar, .g-rad', app).forEach(function (el) { fins.push(CM.aoVer(el, function (x) { x.classList.add('viva'); })); });
        function abre() { CM.$$('.re-r details', app).forEach(function (d) { d.open = true; }); }
        window.addEventListener('beforeprint', abre);
        return function () { fins.forEach(function (f) { f(); }); window.removeEventListener('beforeprint', abre); };
      }
    };
  };
})(window.CM);

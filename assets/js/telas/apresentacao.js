/* Apresentação do teste: para quem é, referências, como responder */
(function (CM) {
  'use strict';
  CM.telas.apresentacao = function (ctx) {
    var av = ctx.av, feitas = CM.respondidas(av), total = av.itens.length, meio = feitas > 0 && feitas < total, cta = meio ? 'Continuar o teste' : 'Começar o teste';
    var html = CM.cabecalho() + '<main id="conteudo" class="apr">' +
      '<section class="apr-a" aria-labelledby="h-apr"><div class="miolo apr-g"><div class="apr-t"><h1 id="h-apr">' + av.nome + '</h1><p class="apr-p">' + av.publico + '</p><p class="apr-ab">' + av.abertura + '</p>' +
      '<ul class="apr-f"><li><strong>100</strong> perguntas</li><li><strong>15</strong> minutos, em média</li><li><strong>Grátis</strong> para responder</li></ul>' +
      '<div class="botoes"><a class="btn btn-g" href="#/teste/' + av.id + '/perguntas">' + cta + '</a>' + (meio ? '<button type="button" class="btn btn-g btn-v" data-zerar>Recomeçar</button>' : '') + '</div>' +
      (meio ? '<p class="apr-n">Você já respondeu ' + feitas + ' de ' + total + ' perguntas.</p>' : '') + '</div>' +
      '<figure class="foto apr-foto"><img src="assets/img/' + av.foto + '.webp" width="1100" height="1370" alt="' + av.alt + '"></figure></div></section>' +
      '<section class="apr-r"><div class="miolo">' + CM.refsCaixa(av, false) + '</div></section>' +
      '<section class="sec apr-s" aria-labelledby="h-o" data-rev><div class="miolo apr-2"><h2 id="h-o">O que o teste pergunta</h2><ol class="partes">' + av.areas.map(function (a, i) { return '<li><b>Parte ' + (i + 1) + '</b><div><h3>' + a.nome + '</h3><p>' + a.desc + '</p></div><span>20 perguntas</span></li>'; }).join('') + '</ol></div></section>' +
      '<section class="sec apr-s" aria-labelledby="h-c" data-rev><div class="miolo apr-2"><h2 id="h-c">Como responder</h2><ul class="lista lista-g">' + av.antes.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '<li>Use as respostas: nunca, raramente, às vezes, frequentemente ou sempre.</li><li>Depois da última pergunta, escreva o seu nome e o seu e-mail.</li></ul></div></section>' +
      '<section class="sec apr-s" aria-labelledby="h-i" data-rev><div class="miolo apr-2"><h2 id="h-i">O que é importante saber</h2><ul class="lista lista-g"><li>O teste não dá diagnóstico.</li><li>' + av.limite + '</li><li>Quando terminar, você decide se quer comprar o relatório completo.</li></ul></div>' +
      (av.essencial ? '<div class="miolo"><p class="essencial">' + av.essencial + '</p></div>' : '') + '</section>' +
      '<section class="apr-fim" data-rev><div class="miolo"><a class="btn btn-g" href="#/teste/' + av.id + '/perguntas">' + cta + '</a></div></section></main>' + CM.rodape();
    return {
      html: html, titulo: av.nome,
      ligar: function (app) { var z = CM.$('[data-zerar]', app); if (z) { z.addEventListener('click', function () { CM.zerar(av.id); CM.irPara('#/teste/' + av.id + '/perguntas'); }); } }
    };
  };
})(window.CM);

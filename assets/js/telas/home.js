/* Página inicial */
(function (CM) {
  'use strict';
  function cartao(av) {
    return '<a class="card" href="#/teste/' + av.id + '"><span class="card-f"><img src="assets/img/' + av.foto + '.webp" width="1100" height="1370" alt="' + av.alt + '" loading="lazy"></span>' +
      '<span class="card-t"><span class="card-n">' + av.nome + '</span><span class="card-p">' + av.publico + '</span><span class="card-d">100 perguntas, ' + CM.minutos(av) + '</span><span class="btn btn-v">Ver este teste</span></span></a>';
  }
  var AJUDA = ['se cansa em lugares cheios', 'esquece compromissos', 'se incomoda com barulhos', 'tem dificuldade para começar tarefas', 'não entende indiretas', 'perde o foco com facilidade', 'precisa de rotina', 'fala antes de pensar'];
  var PASSOS = [
    ['Escolha o teste', 'São três testes. Cada um mostra para quem ele é.'],
    ['Responda às perguntas', 'São 100 frases. Aparece uma por vez. Você escolhe com que frequência ela acontece.'],
    ['Veja o seu relatório', 'Quando terminar, você decide se quer comprar o relatório completo.'],
    ['Converse com um profissional', 'Leve o relatório em PDF para a consulta, se quiser.']
  ];
  var DUVIDAS = [
    ['O resultado é um diagnóstico?', 'Não. O teste mostra sinais. Só um profissional de saúde pode dar um diagnóstico.'],
    ['Quanto custa?', 'Responder é grátis. O relatório completo custa R$ 15,00, em pagamento único, e é opcional. Não há assinatura.'],
    ['Quanto tempo leva?', 'Cerca de 15 minutos. Você pode parar e continuar depois, se deixar esta aba aberta.'],
    ['Preciso me cadastrar?', 'Não precisa criar conta nem senha. Pedimos só o seu nome e o seu e-mail depois da última pergunta.'],
    ['Alguém vê as minhas respostas?', 'Não. As respostas ficam só nesta aba e somem quando você fecha a aba. O seu nome, o seu e-mail e o resultado geral do teste ficam em uma planilha privada da Concept Mind.'],
    ['As perguntas são validadas?', 'As perguntas foram escritas a partir de escalas científicas, citadas em cada teste. A nossa redação ainda não passou por validação clínica.']
  ];

  function tela(i) {
    if (i === 0) { return '<p class="t-h">Escolha um teste</p>' + CM.avaliacoes.map(function (a) { return '<span class="t-l"><img src="assets/img/' + a.foto + '.webp" alt="" loading="lazy"><span>' + a.curto + '</span></span>'; }).join(''); }
    if (i === 1) { return '<p class="t-m">Pergunta 12 de 100</p><span class="t-b"><i></i></span><p class="t-q">Evito alimentos por causa da textura.</p>' + CM.escala.map(function (e, k) { return '<span class="t-o' + (k === 3 ? ' on' : '') + '">' + CM.pedrinha(k * 1.9) + e + '</span>'; }).join(''); }
    if (i === 2) { return '<p class="t-h">Seu relatório</p>' + CM.avaliacoes[0].areas.map(function (a, k) { return '<span class="t-g"><span>' + a.nome + '</span><i style="--v:' + [46, 62, 78, 70, 55][k] + '"></i></span>'; }).join('') + '<p class="t-n">Exemplo com dados fictícios</p>'; }
    return '<span class="t-f"><img src="assets/img/conversa.webp" alt="" loading="lazy"></span><p class="t-h">Relatório em PDF</p><span class="t-x"></span><span class="t-x"></span><span class="t-x c"></span>';
  }

  CM.telas.inicio = function () {
    var html = CM.cabecalho() + '<main id="conteudo">' +
      '<section class="hero" aria-labelledby="h-hero"><div class="hero-f"><picture data-par="-.10"><source media="(max-aspect-ratio: 4/5)" srcset="assets/img/topo-cel.webp"><img src="assets/img/topo.webp" width="2400" height="1600" alt="Jardim zen com areia rastelada em círculos em volta de uma pedra, ao amanhecer" fetchpriority="high"></picture></div>' +
      '<div class="nevoa" aria-hidden="true"><i></i><i></i></div>' +
      '<div class="hero-t"><h1 id="h-hero">Testes online de autismo e TDAH</h1><p>Responda 100 perguntas simples e entenda quais sinais aparecem no seu dia a dia.</p><a class="btn btn-g" href="#/" data-ir="testes">Escolher um teste</a></div></section>' +

      '<section class="fatos" aria-label="Resumo"><div class="miolo"><ul><li><strong>Grátis para responder</strong><span>Nome e e-mail só no final</span></li><li><strong>Cerca de 15 minutos</strong><span>Uma pergunta por vez</span></li><li><strong>Não é diagnóstico</strong><span>Mostra sinais para você conversar com um profissional</span></li></ul></div></section>' +

      '<section class="frase" aria-label="O que é"><div class="miolo"><p class="frase-t">' + 'Muitas pessoas chegam à vida adulta sem saber que têm autismo ou TDAH. Nossos testes mostram, em linguagem simples, quais sinais você tem e o que fazer depois.'.split(' ').map(function (w) { return '<span>' + w + '</span>'; }).join(' ') + '</p></div></section>' +

      '<section class="sec" id="testes" aria-labelledby="h-testes" data-rev><div class="miolo"><div class="sec-h"><h2 id="h-testes">Escolha um teste</h2><p>Clique no teste para ver como ele funciona antes de começar.</p></div><div class="cards">' + CM.avaliacoes.map(cartao).join('') + '</div></div></section>' +

      '<section class="como" id="como" aria-labelledby="h-como"><div class="moldura como-m"><div class="como-i"><div class="como-c"><h2 id="h-como">Como funciona</h2><ol class="passos-l">' +
      PASSOS.map(function (p, i) { return '<li class="passo" data-i="' + i + '"><button type="button" class="passo-b"><span class="passo-n">' + CM.pedrinha(i * 1.6 + .4) + '<b>' + (i + 1) + '</b></span><span><span class="passo-h">' + p[0] + '</span><span class="passo-p">' + p[1] + '</span></span></button></li>'; }).join('') +
      '</ol></div><div class="fone" aria-hidden="true"><div class="fone-t">' + [0, 1, 2, 3].map(function (i) { return '<div class="fone-s" data-s="' + i + '">' + tela(i) + '</div>'; }).join('') + '</div></div></div></div></section>' +

      '<section class="ajuda" aria-labelledby="h-ajuda"><div class="ajuda-x"><div class="moldura ajuda-m"><picture class="ajuda-f"><source media="(max-width: 860px)" srcset="assets/img/varanda-cel.webp"><img src="assets/img/varanda.webp" width="2200" height="1242" alt="Homem sentado em uma varanda de madeira, com uma xícara, de frente para um jardim de areia" loading="lazy"></picture>' +
      '<div class="ajuda-t"><h2 id="h-ajuda">Os testes podem ajudar se você:</h2><ul>' + AJUDA.map(function (a) { return '<li>' + CM.pedrinha(1.4) + a + '</li>'; }).join('') + '</ul></div></div></div></section>' +

      '<section class="sec" id="referencias" aria-labelledby="h-ref" data-rev><div class="miolo"><div class="sec-h"><h2 id="h-ref">De onde vêm as perguntas</h2><p>As perguntas foram escritas a partir de escalas científicas e guias de saúde. Veja as referências e os créditos de cada teste.</p></div><div class="ref-g">' +
      CM.avaliacoes.map(function (av) { return '<article class="ref-a"><h3>' + av.curto + '</h3>' + CM.refsLista(av) + '</article>'; }).join('') + '</div><p class="ref-n">A redação das perguntas é nossa. Ela não é a versão oficial das escalas e ainda não passou por validação clínica.</p></div></section>' +

      '<section class="sec rel" id="relatorio" aria-labelledby="h-rel" data-rev><div class="miolo rel-g"><figure class="foto"><img data-par="-.05" src="assets/img/conversa.webp" width="1800" height="1200" alt="Duas pessoas conversando em um consultório claro" loading="lazy"></figure><div class="rel-t"><h2 id="h-rel">O que vem no relatório</h2><ul class="lista"><li>O seu resultado geral</li><li>O resultado de cada uma das 5 áreas</li><li>Os sinais que mais aparecem</li><li>Dicas simples para o dia a dia</li><li>O que fazer depois</li></ul><a class="btn btn-v" href="#/exemplo/' + CM.avaliacoes[0].id + '">Ver um exemplo</a></div></div></section>' +

      '<section class="sec duv" id="duvidas" aria-labelledby="h-duv" data-rev><div class="miolo duv-g"><h2 id="h-duv">Dúvidas frequentes</h2><div class="duv-l">' + DUVIDAS.map(function (d) { return '<details class="d-c"><summary>' + d[0] + '</summary><p>' + d[1] + '</p></details>'; }).join('') + '</div></div></section>' +

      '<section class="fim" aria-labelledby="h-fim" data-rev><div class="miolo fim-t"><h2 id="h-fim">Comece quando quiser</h2><p>Você pode responder pelo celular, em casa.</p><a class="btn btn-g" href="#/" data-ir="testes">Escolher um teste</a></div><div class="moldura fim-f"><img data-par="-.06" src="assets/img/sofa.webp" width="2000" height="1333" alt="Mulher sentada no sofá, respondendo pelo celular" loading="lazy"></div></section>' +
      '</main>' + CM.rodape();
    return { html: html, titulo: 'Testes online de autismo e TDAH', ligar: ligar };
  };

  function ligar(app) {
    var fins = [], hero = CM.$('.hero', app);
    requestAnimationFrame(function () { hero.classList.add('pronto'); });

    /* a frase se lê junto com a rolagem */
    var fr = CM.$('.frase', app), ws = CM.$$('.frase-t span', fr);
    fins.push(CM.aoRolar(fr, function (v) {
      var r = fr.getBoundingClientRect(), vh = window.innerHeight, p = Math.max(0, Math.min(1, (vh * .86 - r.top) / (vh * .55 + r.height * .35)));
      if (CM.semMov()) { p = 1; }
      ws.forEach(function (w, i) { w.style.setProperty('--o', Math.max(0, Math.min(1, p * (ws.length + 5) - i)).toFixed(2)); });
    }));

    /* como funciona: o celular acompanha o passo */
    var como = CM.$('.como', app), ps = CM.$$('.passo', como), ss = CM.$$('.fone-s', como), at = -1, celular = matchMedia('(max-width: 860px)');
    function ir(i) { if (i === at) { return; } at = i; ps.forEach(function (p, k) { p.classList.toggle('on', k === i); p.classList.toggle('feito', k < i); }); ss.forEach(function (s, k) { s.classList.toggle('on', k === i); s.classList.toggle('antes', k < i); }); }
    ir(0);
    fins.push(CM.aoRolar(como, function (v) { ir(Math.max(0, Math.min(3, Math.floor(v * 3.999)))); }));
    ps.forEach(function (p, i) {
      CM.$('button', p).addEventListener('click', function () {
        var tot = como.offsetHeight - window.innerHeight;
        if (tot < 50 || CM.semMov()) { ir(i); if (tot > 50) { window.scrollTo(0, como.offsetTop + tot * ((i + .5) / 4)); } return; }
        window.scrollTo({ top: como.offsetTop + tot * ((i + .5) / 4), behavior: 'smooth' });
      });
    });

    /* em quais situações ajuda */
    var aj = CM.$('.ajuda', app), li = CM.$$('.ajuda-t li', aj);
    fins.push(CM.aoRolar(aj, function (v) { var k = CM.semMov() ? -1 : Math.min(li.length - 1, Math.floor(v * 1.06 * li.length)); li.forEach(function (x, i) { x.classList.toggle('on', k < 0 || i <= k); x.classList.toggle('agora', i === k); }); }));
    return function () { fins.forEach(function (f) { f(); }); };
  }
})(window.CM);

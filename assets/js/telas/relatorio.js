/* Resumo das respostas, da sessão ou de exemplo. Só contagens: sem faixas nem interpretação. */
(function (CM) {
  'use strict';
  CM.telas.relatorio = function (ctx) {
    var av = ctx.av, ex = ctx.exemplo, inf = av.id === 'autismo-infantil';
    var cal = CM.calcular(av, ex ? CM.ficticias(av, 'exemplo', 9) : CM.sessao(av.id).r);
    var data = new Date().toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
    function sinal(x) { return '<li><span>' + av.itens[x.q].t + '</span><em>' + CM.escalaDe(av)[x.bruto] + '</em></li>'; }
    var fortes = cal.areas.reduce(function (l, a) { return l.concat(a.itens.filter(function (x) { return x.v >= .75; })); }, []);
    var inv = fortes.some(function (x) { return av.itens[x.q].inv; });

    var html = CM.cabMinimo((ex ? '<a class="link" href="#/teste/' + av.id + '">Conhecer o questionário</a>' : '<a class="link" href="#/">Página inicial</a>') + '<button type="button" class="btn btn-p btn-v so-tela" data-pdf>Salvar PDF</button>') +
      '<main id="conteudo" class="re">' +
      '<section class="re-a" aria-labelledby="h-re"><div class="miolo re-ah">' + (ex ? '<p class="re-ex">Exemplo com respostas fictícias</p>' : '') + '<p class="re-n">' + av.nome + '</p><h1 id="h-re">Resumo das suas respostas</h1>' +
      '<p class="re-p">Este resumo mostra com que frequência você marcou cada situação. Ele não diz se ' + (inf ? 'a criança tem' : 'você tem') + ' ou não uma condição.</p>' +
      '<p class="re-av"><strong>Não é diagnóstico.</strong> As frases não vêm de um instrumento validado e não existe ponto de corte para elas. Só um profissional de saúde pode avaliar.</p>' +
      '<p class="re-d">Respostas de ' + data + '.</p></div></section>' +

      '<section class="re-s" aria-labelledby="h-g" data-rev><div class="miolo g-bloco re-g1"><div><h2 id="h-g">Situações frequentes</h2><p class="indice"><b data-conta="' + cal.freq + '">' + cal.freq + '</b><span>de ' + cal.n + ' frases</span></p></div><div class="re-gx"><p>São as frases em que você marcou "frequentemente" ou "sempre".' + (inv ? ' Nas frases que falam de uma facilidade, contamos "nunca" ou "raramente".' : '') + '</p><p>O número não é uma nota e não tem faixa de risco.</p></div></div></section>' +

      '<section class="re-s" aria-labelledby="h-a" data-rev><div class="miolo"><h2 id="h-a">Situações frequentes em cada parte</h2><div class="g-bloco">' + CM.graf.contagem(cal.areas) + '</div></div></section>' +

      (cal.dominios.length ? '<section class="re-s" aria-labelledby="h-d" data-rev><div class="miolo"><h2 id="h-d">Os dois grupos de situações</h2><p class="re-i">Os profissionais costumam conversar sobre estes dois grupos.</p><div class="g-bloco">' + CM.graf.contagem(cal.dominios) + '</div></div></section>' : '') +

      '<section class="re-s" aria-labelledby="h-c" data-rev><div class="miolo"><h2 id="h-c">Frases que você marcou como frequentes</h2><p class="re-i">' + (fortes.length ? 'Se quiser, mostre esta lista na consulta e anote um exemplo de cada situação.' : 'Nenhuma frase foi marcada como frequente.') + '</p>' + (fortes.length ? '<ol class="sinais">' + fortes.map(sinal).join('') + '</ol>' : '') + '</div></section>' +

      (inf && cal.leves.length ? '<section class="re-s" aria-labelledby="h-v" data-rev><div class="miolo"><h2 id="h-v">O que a criança já faz bem</h2><p class="re-i">Coisas que você marcou como frequentes.</p><ol class="sinais">' + cal.leves.map(sinal).join('') + '</ol></div></section>' : '') +

      '<section class="re-s" aria-labelledby="h-x" data-rev><div class="miolo re-g3"><div><h2 id="h-x">O que fazer depois</h2><ol class="prox">' + av.passos.map(function (p) { return '<li><h3>' + p.t + '</h3><p>' + p.p + '</p></li>'; }).join('') + '</ol>' + (av.essencial ? '<p class="essencial">' + av.essencial + '</p>' : '') + '</div><figure class="foto re-f"><img src="assets/img/conversa.webp" width="1800" height="1200" alt="Duas pessoas conversando em um consultório claro" loading="lazy"></figure></div></section>' +

      '<section class="re-s re-r" aria-labelledby="h-r" data-rev><div class="miolo"><h2 id="h-r">Todas as suas respostas</h2><div class="duv-l">' + cal.areas.map(function (a) { return '<details class="d-c"><summary>' + a.nome + ', ' + a.n + ' respostas</summary><ol class="sinais sinais-p">' + a.itens.map(sinal).join('') + '</ol></details>'; }).join('') + '</div></div></section>' +

      '<section class="re-s" aria-labelledby="h-q" data-rev><div class="miolo"><h2 id="h-q">Limites e referências</h2><div class="re-li"><div class="re-lt"><p>Este resumo não é diagnóstico, laudo, relatório psicológico nem parecer. Ele não substitui a avaliação de um profissional de saúde.</p><p>' + av.limite + '</p><p>' + av.baseResumo + ' A redação das frases é nossa. Ela não é a versão oficial das escalas e não passou por validação científica.</p><p><strong>Precisa conversar agora? Ligue <a href="tel:188">188</a>.</strong> O CVV atende 24 horas, de graça. Em emergência, ligue 192.</p></div>' + CM.refsLista(av) +
      '<div class="botoes so-tela">' + (ex ? '<a class="btn" href="#/teste/' + av.id + '">Começar este questionário</a>' : '<button type="button" class="btn" data-pdf>Salvar PDF</button>') + '<a class="btn btn-v" href="#/" data-ir="testes">Fazer outro teste</a></div></div></div></section></main>' + CM.rodape();

    return {
      html: html, titulo: (ex ? 'Exemplo de resumo, ' : 'Resumo, ') + av.nome,
      ligar: function (app) {
        var fins = [];
        CM.$$('[data-pdf]', app).forEach(function (b) { b.addEventListener('click', function () { window.print(); }); });
        CM.$$('[data-conta]', app).forEach(function (el) { fins.push(CM.aoVer(el, function () { CM.contar(el, +el.dataset.conta); })); });
        CM.$$('.g-bar', app).forEach(function (el) { fins.push(CM.aoVer(el, function (x) { x.classList.add('viva'); })); });
        function abre() { CM.$$('.re-r details', app).forEach(function (d) { d.open = true; }); }
        window.addEventListener('beforeprint', abre);
        return function () { fins.forEach(function (f) { f(); }); window.removeEventListener('beforeprint', abre); };
      }
    };
  };
})(window.CM);

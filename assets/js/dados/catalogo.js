/* Catálogo de avaliações.
   Para incluir uma nova: copie um arquivo desta pasta, troque o conteúdo e
   adicione o <script> no index.html. Cada área tem 20 frases; a frase que
   começa com "-" conta ao contrário (descreve facilidade). */
window.CM = window.CM || {};
(function (CM) {
  'use strict';
  CM.preco = 15;
  CM.precoTexto = 'R$ 15,00';
  CM.escala = ['Nunca', 'Raramente', 'Às vezes', 'Frequentemente', 'Sempre'];
  CM.avaliacoes = [];
  CM.avaliacao = function (a) {
    a.itens = [];
    a.areas.forEach(function (ar, k) {
      ar.frases.forEach(function (f) {
        var inv = f.charAt(0) === '-', t = inv ? f.slice(1).trim() : f;
        a.itens.push({ a: k, inv: inv, t: (a.prefixo ? a.prefixo + t : t) + '.' });
      });
    });
    CM.avaliacoes.push(a);
  };
  CM.achar = function (id) { return CM.avaliacoes.filter(function (a) { return a.id === id; })[0]; };
  CM.proximas = ['Ansiedade', 'Depressão', 'Estresse', 'Sono'];

  /* Sem faixas, níveis ou pontos de corte: as frases não vêm de um instrumento
     validado, então nenhuma classificação teria base científica. Só contamos. */

  CM.calcular = function (av, respostas) {
    var max = CM.escala.length - 1;
    var itens = av.itens.map(function (it, i) {
      var b = respostas[i]; if (b == null) { return null; }
      var v = b / max; return { q: i, bruto: b, v: it.inv ? 1 - v : v, area: it.a };
    }), feitos = itens.filter(Boolean);
    function frequente(x) { return x.v >= .75; }
    function media(l) { return l.length ? Math.round(l.reduce(function (s, x) { return s + x.v; }, 0) / l.length * 100) : 0; }
    var areas = av.areas.map(function (ar, k) {
      var l = feitos.filter(function (x) { return x.area === k; }), p = media(l);
      return { k: k, nome: ar.nome, desc: ar.desc, pct: p, freq: l.filter(frequente).length, n: l.length, itens: l };
    });
    var total = media(feitos);
    var dom = (av.dominios || []).map(function (d) { var l = feitos.filter(function (x) { return d.areas.indexOf(x.area) >= 0; }); return { nome: d.nome, pct: media(l), freq: l.filter(frequente).length, n: l.length }; });
    return {
      itens: itens, areas: areas, total: total, freq: feitos.filter(frequente).length, n: feitos.length, dominios: dom,
      fortes: feitos.slice().sort(function (a, b) { return b.v - a.v || a.q - b.q; }).filter(function (x) { return x.v >= .75; }).slice(0, 8),
      leves: feitos.slice().sort(function (a, b) { return a.v - b.v || a.q - b.q; }).filter(function (x) { return x.v <= .25 && av.itens[x.q].inv; }).slice(0, 8)
    };
  };

  /* respostas fictícias para o exemplo e para a apresentação */
  function acaso(s) { var x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
  CM.ficticias = function (av, perfil, sem) {
    var alvo = { poucos: .16, alguns: .38, varios: .60, muitos: .84, exemplo: .58 }[perfil] || .5, pesos = av.exemplo || [1, 1, 1, 1, 1], max = CM.escala.length - 1;
    return av.itens.map(function (it, i) {
      var a = alvo * (perfil === 'exemplo' ? pesos[it.a] : 1) + (acaso(i * 5 + (sem || 3)) - .5) * .5;
      var v = Math.max(0, Math.min(1, a)); if (it.inv) { v = 1 - v; }
      return Math.round(v * max);
    });
  };
  CM.minutos = function (av, restantes) {
    var s = (restantes == null ? av.itens.length : restantes) * 9;
    return s < 60 ? 'menos de 1 minuto' : 'cerca de ' + Math.max(1, Math.round(s / 60)) + (Math.round(s / 60) <= 1 ? ' minuto' : ' minutos');
  };
})(window.CM);

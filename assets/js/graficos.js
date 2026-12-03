/* Gráficos do resumo: só contagens, rótulo e número sempre à vista */
(function (CM) {
  'use strict';
  var G = CM.graf = {};
  /* contagem: quantas frases de cada parte foram marcadas como frequentes */
  G.contagem = function (l) {
    return '<ul class="g-bar">' + l.map(function (a) { var v = Math.round(a.freq / a.n * 100); return '<li><div class="gb-t"><span>' + a.nome + '</span><span class="gb-v"><b>' + a.freq + '</b> de ' + a.n + '</span></div><div class="gb-l"><i style="--v:' + v + '"></i><span class="gb-p" style="--v:' + Math.max(2, Math.min(98, v)) + '">' + CM.pedrinha(1.4) + '</span></div></li>'; }).join('') + '</ul>';
  };
  G.barras = function (l) {
    return '<ul class="g-bar">' + l.map(function (a) { return '<li><div class="gb-t"><span>' + a.nome + '</span><span class="gb-v"><b data-conta="' + a.pct + '">' + a.pct + '</b> de 100</span></div><div class="gb-l"><i style="--v:' + a.pct + '"></i><span class="gb-p" style="--v:' + Math.max(2, Math.min(98, a.pct)) + '">' + CM.pedrinha(a.pct * .07 + 1) + '</span></div></li>'; }).join('') + '</ul>';
  };
})(window.CM);

/* Gráficos do relatório: uma cor só, rótulo e número sempre à vista */
(function (CM) {
  'use strict';
  var G = CM.graf = {};
  G.escala = function (faixa) {
    return '<ol class="g-esc" aria-label="Resultado: ' + CM.faixas[faixa].nome + '">' + CM.faixas.map(function (f, i) {
      return '<li class="' + (i === faixa ? 'on' : '') + '"' + (i === faixa ? ' aria-current="true"' : '') + '><svg viewBox="-44 -44 88 88" aria-hidden="true">' + (i === faixa ? [3, 2, 1].map(function (k) { return '<path class="ge-a" style="--k:' + k + '" d="' + CM.anel(15, k, 8, 1.2 + i) + '"/>'; }).join('') : '') + '<path class="ge-p" d="' + CM.contorno(i === faixa ? 15 : 10, 1.2 + i) + '"/></svg><span>' + f.nome + '</span></li>';
    }).join('') + '</ol>';
  };
  G.barras = function (l) {
    return '<ul class="g-bar">' + l.map(function (a) { return '<li><div class="gb-t"><span>' + a.nome + '</span><span class="gb-v"><b data-conta="' + a.pct + '">' + a.pct + '</b> de 100</span></div><div class="gb-l"><i style="--v:' + a.pct + '"></i><span class="gb-p" style="--v:' + Math.max(2, Math.min(98, a.pct)) + '">' + CM.pedrinha(a.pct * .07 + 1) + '</span></div></li>'; }).join('') + '</ul>';
  };
  G.radar = function (areas) {
    var n = areas.length, R = 150, s = '<svg class="g-rad" viewBox="-270 -205 540 410" role="img" aria-label="' + areas.map(function (a) { return a.nome + ': ' + a.pct + ' de 100'; }).join('. ') + '">';
    function pt(i, r) { var t = -Math.PI / 2 + i * 2 * Math.PI / n; return [r * Math.cos(t), r * Math.sin(t)]; }
    [.25, .5, .75, 1].forEach(function (k) { s += '<path class="gr-g" d="M' + areas.map(function (_, i) { return pt(i, R * k).map(function (v) { return v.toFixed(1); }).join(' '); }).join('L') + 'Z"/>'; });
    areas.forEach(function (_, i) { var p = pt(i, R); s += '<path class="gr-g" d="M0 0L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + '"/>'; });
    s += '<g class="gr-v"><path class="gr-a" d="M' + areas.map(function (a, i) { return pt(i, R * Math.max(.04, a.pct / 100)).map(function (v) { return v.toFixed(1); }).join(' '); }).join('L') + 'Z"/>';
    areas.forEach(function (a, i) { var p = pt(i, R * Math.max(.04, a.pct / 100)); s += '<path class="gr-p" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')" d="' + CM.contorno(8, i * 1.7) + '"/>'; });
    s += '</g>';
    areas.forEach(function (a, i) {
      var p = pt(i, R + 24), an = Math.abs(p[0]) < 12 ? 'middle' : p[0] > 0 ? 'start' : 'end', w = a.nome.split(' '), m = Math.ceil(w.length / 2), l = a.nome.length > 13 ? [w.slice(0, m).join(' '), w.slice(m).join(' ')] : [a.nome];
      s += '<text class="gr-t" x="' + p[0].toFixed(1) + '" y="' + (p[1] + (p[1] < -100 ? -6 : 4) - (l.length - 1) * 8).toFixed(1) + '" text-anchor="' + an + '">' + l.map(function (x, k) { return '<tspan x="' + p[0].toFixed(1) + '" dy="' + (k ? 19 : 0) + '">' + x + '</tspan>'; }).join('') + '</text>';
    });
    return s + '</svg>';
  };
  G.tabela = function (cal) {
    return '<details class="d-c g-tab"><summary>Ver em tabela</summary><table><thead><tr><th scope="col">Parte</th><th scope="col">Resultado</th><th scope="col">Nível</th></tr></thead><tbody>' + cal.areas.map(function (a) { return '<tr><th scope="row">' + a.nome + '</th><td>' + a.pct + ' de 100</td><td>' + CM.nivelNome[a.nivel] + '</td></tr>'; }).join('') + '</tbody></table></details>';
  };
})(window.CM);

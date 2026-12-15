/* Casos de teste da especificação "Concept Mind — testes validados para adultos" (v1),
   seção 12 de cada aba e exemplos resolvidos da seção 6.
   Rodar: node testes/casos-validados.js  (sem dependências) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const raiz = path.join(__dirname, '..', 'assets', 'js');
const ctx = { window: {}, console };
ctx.window.CM = { sessao: function () { return {}; } };
vm.createContext(ctx);
['validados/motor.js', 'validados/phq9.js', 'validados/gad7.js', 'validados/dass21.js', 'validados/cbi.js', 'validados/sassv.js', 'validados/ipip50.js']
  .forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f }); });
const CM = ctx.window.CM;

let ok = 0, falhas = 0;
function rodar(id, r, pre) {
  const av = CM.acharV(id), s = { r: r.slice(), pre: pre || {} };
  if (!CM.vCompleto(av, s)) { throw new Error(id + ': respostas incompletas no caso de teste'); }
  return CM.vCorrigir(av, s);
}
function igual(nome, obtido, esperado) {
  const a = JSON.stringify(obtido), b = JSON.stringify(esperado);
  if (a === b) { ok++; } else { falhas++; console.log('FALHOU  ' + nome + '\n   esperado ' + b + '\n   obtido   ' + a); }
}
const rep = (n, v) => Array(n).fill(v);
const barras = c => c.barras.map(b => CM.arred(b.valor, 2));

/* ---- PHQ-9: índices 0..3; pergunta 10 respondida quando aparece ---- */
function phq(l) { const r = l.slice(0, 9); if (r.some(x => x !== 0)) { r[9] = 0; } return r; }
let c;
c = rodar('phq-9', phq(rep(9, 0))); igual('PHQ-9 todas Nenhuma vez', [c.total, c.faixa.nome, c.nivel, c.risco], [0, 'Mínimos', 'N0', null]);
igual('PHQ-9 pergunta 10 escondida quando tudo é Nenhuma vez', CM.vVisiveis(CM.acharV('phq-9'), { r: rep(9, 0), pre: {} }).length, 9);
c = rodar('phq-9', phq(rep(8, 1).concat([0]))); igual('PHQ-9 1 a 8 Vários dias', [c.total, c.faixa.nome, c.nivel, c.risco], [8, 'Leves', 'N1', null]);
c = rodar('phq-9', phq(rep(8, 0).concat([1]))); igual('PHQ-9 só pergunta 9', [c.total, c.faixa.nome, c.nivel, c.risco], [1, 'Mínimos', 'N3', 'tela']);
c = rodar('phq-9', phq([1, 2, 3, 2, 0, 1, 2, 0, 0])); igual('PHQ-9 exemplo seção 6', [c.total, c.faixa.nome, c.nivel, c.risco], [11, 'Moderados', 'N2', null]);
igual('PHQ-9 exemplo barras (Humor, Corpo, Como você se vê, Ritmo)', ['Humor e prazer', 'Corpo', 'Como você se vê e foco', 'Ritmo'].map(n => CM.arred(c.barras.find(b => b.nome === n).valor, 2)), [1.5, 1.67, 1.5, 0]);
c = rodar('phq-9', phq(rep(9, 3))); igual('PHQ-9 todas Quase todos os dias', [c.total, c.faixa.nome, c.nivel, c.risco], [27, 'Graves', 'N3', 'tela']);
c = rodar('phq-9', phq([3, 3, 3, 3, 3, 0, 0, 0, 0])); igual('PHQ-9 15 pontos pede médico', [c.total, c.nivel, c.medico], [15, 'N2', true]);

/* ---- GAD-7 ---- */
c = rodar('gad-7', rep(7, 0)); igual('GAD-7 todas 0', [c.total, c.faixa.nome, c.nivel], [0, 'Mínimos', 'N0']);
c = rodar('gad-7', rep(7, 1)); igual('GAD-7 todas Vários dias', [c.total, c.faixa.nome, c.nivel], [7, 'Leves', 'N1']);
c = rodar('gad-7', [2, 3, 3, 1, 0, 2, 1]); igual('GAD-7 exemplo seção 6', [c.total, c.faixa.nome, c.nivel], [12, 'Moderados', 'N2']);
igual('GAD-7 exemplo barras na ordem do relatório', c.barras.map(b => [b.nome, CM.arred(b.valor, 2)]), [['Preocupação', 3], ['Irritação e medo', 1.5], ['Tensão', 1]]);
c = rodar('gad-7', rep(7, 2)); igual('GAD-7 todas Mais da metade', [c.total, c.faixa.nome, c.nivel], [14, 'Moderados', 'N2']);
c = rodar('gad-7', rep(7, 3)); igual('GAD-7 todas Quase todos', [c.total, c.faixa.nome, c.nivel], [21, 'Graves', 'N2']);

/* ---- DASS-21 ---- */
const dassG = { E: [1, 6, 8, 11, 12, 14, 18], A: [2, 4, 7, 9, 15, 19, 20], D: [3, 5, 10, 13, 16, 17, 21] };
function dass(set, v) { const r = rep(21, 0); set.forEach(n => { r[n - 1] = v; }); return r; }
const notas = c => c.escalas.map(e => e.nota), faixas = c => c.escalas.map(e => e.faixa);
c = rodar('dass-21', rep(21, 0)); igual('DASS-21 todas 0', [notas(c), faixas(c), c.nivel, c.risco], [[0, 0, 0], ['Normal', 'Normal', 'Normal'], 'N0', null]);
c = rodar('dass-21', dass(dassG.E, 2)); igual('DASS-21 estresse = 2', [notas(c), c.escalas[2].faixa, c.nivel], [[0, 0, 28], 'Grave', 'N2']);
c = rodar('dass-21', dass(dassG.A, 1)); igual('DASS-21 ansiedade = 1', [notas(c), c.escalas[1].faixa, c.nivel], [[0, 14, 0], 'Moderado', 'N2']);
c = rodar('dass-21', CM.acharV('dass-21').exemplo); igual('DASS-21 exemplo seção 6', [notas(c), faixas(c), c.destaque, c.nivel, c.risco], [[14, 6, 26], ['Moderado', 'Normal', 'Grave'], 'Estresse', 'N2', null]);
c = rodar('dass-21', dass([21], 3)); igual('DASS-21 pergunta 21 = 3', [notas(c), faixas(c), c.risco, c.nivel], [[6, 0, 0], ['Normal', 'Normal', 'Normal'], 'faixa', 'N0']);
c = rodar('dass-21', dass(dassG.D, 3)); igual('DASS-21 depressão extremamente grave pede médico', [c.escalas[0].faixa, c.nivel, c.medico], ['Extremamente grave', 'N2', true]);
igual('DASS-21 plano tem 7 ações', c.plano.length, 7);

/* ---- CBI: índices na ordem das opções do documento (Sempre..Nunca; Muito..Muito pouco) ---- */
const SIM = { trabalha: 0 }, NAO = { trabalha: 1 };
c = rodar('cbi', rep(12, 4).concat([0]), SIM); igual('CBI todas no mínimo, T7 Sempre', [c.pessoal, c.trabalho, c.faixas, c.nivel], [0, 0, ['Baixo', 'Baixo'], 'N0']);
c = rodar('cbi', rep(12, 0).concat([0]), SIM); igual('CBI todas no máximo, T7 Sempre', [c.pessoal, c.trabalho, c.faixas, c.nivel], [100, 85.7, ['Muito alto', 'Alto'], 'N2']);
c = rodar('cbi', rep(6, 2), NAO); igual('CBI P1 a P6 Às vezes, não trabalha', [c.pessoal, c.trabalho, c.faixas[0], c.nivel, c.barras.length], [50, null, 'Moderado', 'N1', 1]);
igual('CBI não trabalha: T1 a T7 não aparecem', CM.vVisiveis(CM.acharV('cbi'), { r: [], pre: NAO }).length, 6);
c = rodar('cbi', CM.acharV('cbi').exemplo, SIM); igual('CBI exemplo seção 6', [c.pessoal, c.trabalho, c.faixas, c.nivel], [58.3, 75, ['Moderado', 'Alto'], 'N2']);
igual('CBI exemplo, texto', c.frase, 'Seu esgotamento pessoal está moderado (58,3 de 100) e o esgotamento ligado ao trabalho está alto (75,0 de 100).');

/* ---- SAS-SV: índice = pontos − 1; sexo 0 Feminino, 1 Masculino, 2 Prefiro não informar ---- */
const F = { sexo: 0 }, M = { sexo: 1 }, X = { sexo: 2 };
c = rodar('sas-sv', rep(10, 0), F); igual('SAS-SV todas Discordo totalmente, feminino', [c.total, c.faixaNome, c.nivel], [10, 'Uso equilibrado', 'N0']);
c = rodar('sas-sv', rep(10, 2), M); igual('SAS-SV todas Discordo um pouco, masculino', [c.total, c.faixaNome, c.nivel], [30, 'Atenção', 'N1']);
const r31 = rep(10, 2); r31[8] = 3;
c = rodar('sas-sv', r31, M); igual('SAS-SV 31 masculino', [c.total, c.faixaNome, c.nivel], [31, 'Acima do ponto de corte', 'N1']);
c = rodar('sas-sv', r31, F); igual('SAS-SV 31 feminino', [c.total, c.faixaNome, c.nivel], [31, 'Atenção', 'N1']);
c = rodar('sas-sv', r31, X); igual('SAS-SV 31 não informado usa corte 31', [c.total, c.faixaNome], [31, 'Acima do ponto de corte']);
c = rodar('sas-sv', CM.acharV('sas-sv').exemplo, F); igual('SAS-SV exemplo seção 6, feminino', [c.total, c.faixaNome, c.nivel, c.alertas.length], [35, 'Acima do ponto de corte', 'N2', 0]);
igual('SAS-SV exemplo, destaques', c.barras.filter(b => b.destaque).map(b => b.nome), ['Rotina e foco', 'Mente ocupada']);
c = rodar('sas-sv', rep(10, 4), F); igual('SAS-SV todas Concordo (feminino)', [c.total, c.faixaNome, c.nivel], [50, 'Acima do ponto de corte', 'N2']);
c = rodar('sas-sv', rep(10, 4), M); igual('SAS-SV todas Concordo (masculino)', [c.total, c.faixaNome, c.nivel], [50, 'Acima do ponto de corte', 'N2']);
const rDor = rep(10, 1); rDor[2] = 5;
c = rodar('sas-sv', rDor, M); igual('SAS-SV aviso de dor', [c.total, c.alertas.length], [24, 1]);

/* ---- IPIP-50: índice = resposta − 1 ---- */
const ip = c => c.tracos.map(t => t.nota), ipf = c => c.tracos.map(t => t.faixa);
c = rodar('ipip-50', rep(50, 2)); igual('IPIP-50 todas Mais ou menos', [ip(c), c.nivel], [[3, 3, 3, 3, 3], 'N0']);
c = rodar('ipip-50', rep(50, 4)); igual('IPIP-50 todas Tem tudo a ver', [ip(c), ipf(c), c.nivel], [[3, 3.4, 3.4, 1.8, 3.8], ['Intermediário', 'Intermediário', 'Intermediário', 'Mais baixo', 'Mais alto'], 'N1']);
c = rodar('ipip-50', rep(50, 0)); igual('IPIP-50 todas Não tem nada a ver', [ip(c), ipf(c), c.nivel], [[3, 2.6, 2.6, 4.2, 2.2], ['Intermediário', 'Intermediário', 'Intermediário', 'Mais alto', 'Mais baixo'], 'N0']);
const rE = rep(50, 2);
[[1, 4], [6, 3], [11, 5], [16, 2], [21, 4], [26, 1], [31, 3], [36, 4], [41, 2], [46, 4]].forEach(x => { rE[x[0] - 1] = x[1] - 1; });
c = rodar('ipip-50', rE); igual('IPIP-50 exemplo seção 6 (Extroversão)', [c.tracos[0].nota, c.tracos[0].faixa], [3.4, 'Intermediário']);

console.log('\n' + ok + ' verificações certas, ' + falhas + ' com falha.');
process.exit(falhas ? 1 : 0);

/* DASS-21 (depressão, ansiedade e estresse). Texto da aba "DASS-21" da especificação v1. */
(function (CM) {
  'use strict';
  var NOMES = ['Normal', 'Leve', 'Moderado', 'Grave', 'Extremamente grave'];
  /* limite superior de cada faixa, nota já multiplicada por 2 */
  var CORTES = { 'Depressão': [9, 13, 20, 27, 42], 'Ansiedade': [7, 9, 14, 19, 42], 'Estresse': [14, 18, 25, 33, 42] };
  var ORDEM = ['Depressão', 'Ansiedade', 'Estresse'];
  var R8 = {
    'Estresse': ['Irritar-se com interrupções; sensação de estar no limite; não relaxar nem com tempo livre', 'Listar as 3 maiores fontes de pressão e uma ação pequena para cada; pausas de 5 minutos a cada 90 minutos; dizer um "não" por semana'],
    'Ansiedade': ['Coração acelerado sem motivo; medo de passar mal em público; tremor ou boca seca', 'Respiração lenta; atividade física regular; menos cafeína; enfrentar aos poucos o que você tem evitado'],
    'Depressão': ['Falta de iniciativa; nada empolga; sensação de pouco valor', 'Uma atividade prazerosa pequena por dia; contato com alguém de confiança; horário fixo para acordar']
  };
  var OP = [
    { t: 'Não se aplicou de maneira alguma', p: 0 },
    { t: 'Aplicou-se em algum grau, ou por pouco tempo', p: 1 },
    { t: 'Aplicou-se em um grau considerável, ou por uma boa parte do tempo', p: 2 },
    { t: 'Aplicou-se muito, ou na maioria do tempo', p: 3 }
  ];
  var ITENS = [
    ['Achei difícil me acalmar', 'Estresse'],
    ['Senti minha boca seca', 'Ansiedade'],
    ['Não consegui vivenciar nenhum sentimento positivo', 'Depressão'],
    ['Tive dificuldade em respirar em alguns momentos (ex.: respiração ofegante, falta de ar, sem ter feito nenhum esforço físico)', 'Ansiedade'],
    ['Achei difícil ter iniciativa para fazer as coisas', 'Depressão'],
    ['Tive a tendência de reagir de forma exagerada às situações', 'Estresse'],
    ['Senti tremores (ex.: nas mãos)', 'Ansiedade'],
    ['Senti que estava sempre nervoso', 'Estresse'],
    ['Preocupei-me com situações em que eu pudesse entrar em pânico e parecesse ridículo(a)', 'Ansiedade'],
    ['Senti que não tinha nada a desejar', 'Depressão'],
    ['Senti-me agitado', 'Estresse'],
    ['Achei difícil relaxar', 'Estresse'],
    ['Senti-me depressivo(a) e sem ânimo', 'Depressão'],
    ['Fui intolerante com as coisas que me impediam de continuar o que eu estava fazendo', 'Estresse'],
    ['Senti que ia entrar em pânico', 'Ansiedade'],
    ['Não consegui me entusiasmar com nada', 'Depressão'],
    ['Senti que não tinha valor como pessoa', 'Depressão'],
    ['Senti que estava um pouco emotivo/sensível demais', 'Estresse'],
    ['Sabia que meu coração estava alterado mesmo não tendo feito nenhum esforço físico (ex.: aumento da frequência cardíaca, disritmia cardíaca)', 'Ansiedade'],
    ['Senti medo sem motivo', 'Ansiedade'],
    ['Senti que a vida não tinha sentido', 'Depressão']
  ];

  /* plano de 7 dias: 4 ações da escala mais alta e 3 da segunda, da coluna "O que ajuda".
     Quando a escala tem menos ações do que o pedido, completa com a próxima escala da ordem. */
  function plano(ordem) {
    var l = [], pega = [4, 3, 7];
    ordem.forEach(function (e, k) {
      var acoes = R8[e.nome][1].split('; '), quer = Math.min(pega[k], 7 - l.length);
      if (k === 1) { quer = 7 - l.length; }
      acoes.slice(0, quer).forEach(function (a) { l.push(CM.frase(a)); });
    });
    return l.slice(0, 7);
  }

  CM.validado({
    id: 'dass-21', sigla: 'DASS-21', tema: 'Humor e ansiedade', minutos: 5,
    foto: 'conversa', alt: 'Duas pessoas conversando em um consultório claro',
    titulo: 'Teste de estresse, ansiedade e depressão (DASS-21)',
    chamada: 'É estresse, ansiedade ou desânimo? Veja os três de uma vez.',
    subtitulo: '21 perguntas de um questionário científico usado no mundo todo. O resultado separa as três áreas.',
    serve: ['entender qual dos três está pesando mais agora;', 'ver se o que você sente é mais tensão, mais medo ou mais desânimo;', 'acompanhar a evolução refazendo depois.'],
    botao: 'Fazer o teste gratuito',
    descricao: 'Ver, num teste só, como estão três estados emocionais na última semana: depressão, ansiedade e estresse',
    instrucao: 'Por favor, leia cuidadosamente cada uma das afirmações abaixo e marque o número que indique o quanto ela se aplicou a você durante a última semana.',
    opcoes: { dass: OP },
    itens: ITENS.map(function (x, i) { return { n: String(i + 1), t: x[0], o: 'dass', g: x[1] }; }),
    corrigir: function (pts) {
      var av = this;
      var esc = ORDEM.map(function (nome, k) {
        var soma = CM.soma(av.itens.filter(function (it) { return it.g === nome; }).map(function (it) { return pts[it.i]; }));
        var nota = soma * 2, rank = 0;
        while (nota > CORTES[nome][rank]) { rank++; }
        return { k: k, nome: nome, soma: soma, nota: nota, rank: rank, faixa: NOMES[rank] };
      });
      var ord = esc.slice().sort(function (a, b) { return b.rank - a.rank || b.nota - a.nota || a.k - b.k; }), dest = ord[0];
      var maxRank = ord[0].rank, dep = esc[0];
      function f(e) { return e.faixa.toLowerCase(); }
      var acima = ord.filter(function (e) { return e.rank >= 1; });
      return {
        cartoes: ord.map(function (e) { return { nome: e.nome, valor: CM.num(e.nota), de: '42', faixa: e.faixa, destaque: e === dest }; }),
        destaque: dest.nome, escalas: esc,
        frase: 'Na última semana, suas respostas mostram sintomas de depressão em nível ' + f(esc[0]) + ', de ansiedade em nível ' + f(esc[1]) + ' e de estresse em nível ' + f(esc[2]) + '.',
        risco: pts[20] === 3 ? 'faixa' : null,
        riscoTexto: 'Você marcou que sentiu que a vida não tinha sentido na maior parte do tempo. Você não precisa passar por isso sozinho(a): CVV 188, gratuito e 24 horas. Em perigo imediato, ligue 192.',
        nivel: maxRank >= 2 ? 'N2' : maxRank === 1 ? 'N1' : 'N0', medico: dep.rank >= 3, especialidade: 'Psicólogo(a) de adultos',
        barras: ord.map(function (e) { return { nome: e.nome, valor: e.nota, min: 0, max: 42, casas: 0, faixa: e.faixa }; }),
        notaBarras: 'Nota final de cada escala (soma × 2), de 0 a 42, com a faixa do manual oficial do DASS.',
        dia: acima.map(function (e) { return { nome: e.nome, texto: R8[e.nome][0] }; }),
        ajuda: acima.slice(0, 1).map(function (e) { return { nome: e.nome, texto: R8[e.nome][1] }; }),
        forcas: ord.filter(function (e) { return e.rank === 0; }).map(function (e) { return e.nome + ': nível normal (' + e.nota + ' de 42)'; }),
        plano: plano(ord),
        evol: esc.map(function (e) { return { nome: e.nome, valor: e.nota, faixa: e.faixa, rank: e.rank }; })
      };
    },
    perguntasProf: ['Qual dessas áreas devo cuidar primeiro?', 'Isso pode estar ligado ao trabalho, ao sono ou à saúde física?', 'Que acompanhamento faz sentido?'],
    evolucao: function (a, d) { return d.rank < a.rank ? 'melhorou' : d.rank > a.rank ? 'piorou' : 'estável'; },
    credito: 'DASS-21 – Lovibond & Lovibond (1995), questionário em domínio público. Tradução brasileira: Vignola & Tucci (2014).',
    fontes: [
      { t: 'Site oficial: DASS, UNSW', u: 'https://www2.psy.unsw.edu.au/dass/' },
      { t: 'Tradução brasileira no site oficial: Vignola-Tucci', u: 'https://www2.psy.unsw.edu.au/dass/Portuguese/Vignola-Tucci%20Brazilian%20Portuguese.htm' },
      { t: 'Estudo brasileiro: Vignola & Tucci (2014)', u: 'https://pubmed.ncbi.nlm.nih.gov/24238871/' }
    ],
    limites: ['A multiplicação por 2 e as faixas são as do manual oficial do DASS (Lovibond e Lovibond, 1995). As faixas vêm do manual original australiano e não são normas brasileiras.', 'O período é a última semana.'],
    /* exemplo da seção 6 */
    exemplo: [2, 0, 1, 1, 2, 2, 0, 1, 1, 0, 2, 3, 1, 2, 0, 2, 0, 1, 1, 0, 1]
  });
})(window.CM);

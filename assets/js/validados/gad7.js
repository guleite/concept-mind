/* GAD-7 (ansiedade). Texto da aba "GAD-7 (ansiedade)" da especificação v1. */
(function (CM) {
  'use strict';
  var FAIXAS = [
    { ate: 4, nome: 'Mínimos', texto: 'Suas respostas não mostram sintomas importantes de ansiedade nas últimas 2 semanas.' },
    { ate: 9, nome: 'Leves', texto: 'Alguns sintomas de ansiedade apareceram com frequência. Vale observar e usar as estratégias do relatório.' },
    { ate: 14, nome: 'Moderados', texto: 'Os sintomas apareceram em boa parte dos dias. Esse nível costuma justificar uma conversa com um profissional.' },
    { ate: 21, nome: 'Graves', texto: 'Os sintomas estão intensos e frequentes. Recomendamos buscar avaliação profissional em breve.' }
  ];
  var R8 = {
    'Preocupação': ['A cabeça pula de um problema para outro; ensaiar conversas que nem aconteceram; não desligar na hora de dormir', '"Hora da preocupação": 15 minutos fixos por dia para anotar tudo; fora desse horário, adiar. Separar o que dá para resolver (vira tarefa) do que não dá'],
    'Tensão': ['Ombros e mandíbula duros; perna balançando; descanso que não descansa', 'Respiração lenta com expiração mais longa, 5 minutos, 2 vezes ao dia; atividade física regular; menos cafeína à tarde'],
    'Irritação e medo': ['Pavio curto com quem está perto; sensação de que algo ruim vai acontecer', 'Pausa de 10 minutos antes de responder; perguntar "qual a chance real disso acontecer?"']
  };

  CM.validado({
    id: 'gad-7', sigla: 'GAD-7', tema: 'Humor e ansiedade', minutos: 3,
    foto: 'topo-cel', alt: 'Jardim zen com areia rastelada em círculos em volta de uma pedra',
    titulo: 'Teste de sintomas de ansiedade (GAD-7)',
    chamada: 'Sua cabeça não desliga?',
    subtitulo: '7 perguntas usadas por profissionais de saúde no mundo todo para rastrear sintomas de ansiedade. Resultado na hora.',
    serve: ['entender se a preocupação e a tensão estão acima do comum;', 'ver em que parte a ansiedade pesa mais: preocupação, corpo ou irritação;', 'saber se vale procurar um profissional.'],
    botao: 'Fazer o teste gratuito',
    descricao: 'Rastrear a frequência de sintomas de ansiedade nas últimas 2 semanas',
    instrucao: 'Durante as últimas 2 semanas, com que frequência você foi incomodado/a pelos problemas abaixo?',
    opcoes: { freq: [{ t: 'Nenhuma vez', p: 0 }, { t: 'Vários dias', p: 1 }, { t: 'Mais da metade dos dias', p: 2 }, { t: 'Quase todos os dias', p: 3 }] },
    itens: [
      { n: '1', t: 'Sentir-se nervoso/a, ansioso/a ou muito tenso/a', o: 'freq', g: 'Tensão' },
      { n: '2', t: 'Não ser capaz de impedir ou de controlar as preocupações', o: 'freq', g: 'Preocupação' },
      { n: '3', t: 'Preocupar-se muito com diversas coisas', o: 'freq', g: 'Preocupação' },
      { n: '4', t: 'Dificuldade para relaxar', o: 'freq', g: 'Tensão' },
      { n: '5', t: 'Ficar tão agitado/a que se torna difícil permanecer sentado/a', o: 'freq', g: 'Tensão' },
      { n: '6', t: 'Ficar facilmente aborrecido/a ou irritado/a', o: 'freq', g: 'Irritação e medo' },
      { n: '7', t: 'Sentir medo como se algo horrível fosse acontecer', o: 'freq', g: 'Irritação e medo' }
    ],
    corrigir: function (pts) {
      var total = CM.soma(pts), f = CM.faixa(FAIXAS, total);
      var barras = CM.grupos(this, pts, 'desc').map(function (g) { return { nome: g.nome, valor: g.valor, min: 0, max: 3, casas: 2 }; });
      var altas = barras.filter(function (b) { return b.valor > 0; });
      return {
        principal: { valor: CM.num(total), de: '21', faixa: f.nome },
        faixa: f, frase: f.texto, total: total, risco: null,
        nivel: total <= 4 ? 'N0' : total <= 9 ? 'N1' : 'N2', especialidade: 'Psicólogo(a) de adultos',
        barras: barras, notaBarras: 'Média das perguntas de cada grupo, de 0 a 3. As barras não têm ponto de corte.',
        dia: altas.map(function (b) { return { nome: b.nome, texto: R8[b.nome][0] }; }),
        ajuda: altas.slice(0, 1).map(function (b) { return { nome: b.nome, texto: R8[b.nome][1] }; }),
        forcas: CM.maisBaixas(barras).map(function (b) { return b.nome + ': média ' + CM.num(b.valor, 1, 2) + ' de 3'; }),
        plano: ['Marcar a hora da preocupação na agenda.', 'Respiração lenta antes de dormir.', 'Cortar a cafeína depois das 14h.', 'Caminhar 20 minutos.', 'Listar 3 preocupações e separar em "resolvo" e "aceito".', 'Uma atividade sem tela por 30 minutos.', 'Refazer o GAD-7 depois de 2 semanas e comparar.'],
        evol: [{ nome: 'Total', valor: total, faixa: f.nome }]
      };
    },
    perguntasProf: ['Essa ansiedade pode estar ligada a sono, saúde física ou momento de vida?', 'Que técnicas posso treinar no dia a dia?', 'Como sei se preciso de acompanhamento contínuo?'],
    evolucao: function (a, d) { var dif = d.valor - a.valor; return dif <= -4 ? 'melhora importante' : dif >= 4 ? 'piora importante' : 'estável'; },
    credito: '[Copiar a nota da Pfizer do PDF oficial em português do Brasil (reprodução livre).]',
    creditoPendente: true,
    fontes: [
      { t: 'Original: Spitzer et al. (2006)', u: '' },
      { t: 'Estudo brasileiro: Moreno et al. (2016), Trends in Psychiatry and Psychotherapy', u: '' },
      { t: 'Formulário: phqscreeners.com', u: 'https://www.phqscreeners.com' }
    ],
    limites: ['As faixas de 0 a 21 são as oficiais do GAD-7 (Spitzer e colegas, 2006). As barras por grupo são do site, só para organizar o relatório.'],
    exemplo: [2, 3, 3, 1, 0, 2, 1]
  });
})(window.CM);

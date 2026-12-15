/* PHQ-9 (humor). Texto da aba "PHQ-9 (humor)" da especificação v1. */
(function (CM) {
  'use strict';
  var FREQ = [{ t: 'Nenhuma vez', p: 0 }, { t: 'Vários dias', p: 1 }, { t: 'Mais da metade dos dias', p: 2 }, { t: 'Quase todos os dias', p: 3 }];
  var FAIXAS = [
    { ate: 4, nome: 'Mínimos', texto: 'Suas respostas não mostram sintomas depressivos importantes nas últimas 2 semanas.' },
    { ate: 9, nome: 'Leves', texto: 'Alguns sintomas apareceram com frequência. Vale cuidar de sono, rotina e contato com pessoas, e refazer em 2 a 4 semanas.' },
    { ate: 14, nome: 'Moderados', texto: 'Os sintomas apareceram em boa parte dos dias. Esse nível costuma justificar uma conversa com psicóloga(o) ou médica(o).' },
    { ate: 19, nome: 'Moderadamente graves', texto: 'Os sintomas estão presentes na maior parte dos dias. É recomendável buscar avaliação profissional nas próximas semanas.' },
    { ate: 27, nome: 'Graves', texto: 'Os sintomas estão intensos e frequentes. Procure avaliação profissional o quanto antes. Se precisar de apoio agora, ligue 188.' }
  ];
  var R8 = {
    'Humor e prazer': ['O que antes animava perde a graça; o fim de semana chega e não dá vontade de nada', 'Uma atividade pequena e prazerosa por dia, marcada na agenda, mesmo sem vontade'],
    'Corpo': ['Acordar cansada(o) mesmo dormindo; comer sem fome ou esquecer de comer', 'Horário fixo para acordar; 20 a 30 minutos de caminhada na maioria dos dias; refeições em horário regular'],
    'Como você se vê e foco': ['Voz interna dura ("sou um fracasso"); ler a mesma página três vezes', 'Anotar o pensamento duro e responder como responderia a um amigo; tarefas em blocos curtos'],
    'Ritmo': ['Tudo mais lento, ou uma inquietação que não deixa parar', 'Começar o dia com uma tarefa fácil; movimento leve quando a inquietação aparecer']
  };

  CM.validado({
    id: 'phq-9', sigla: 'PHQ-9', tema: 'Humor e ansiedade', minutos: 3, itensTexto: '9 perguntas e 1 pergunta final',
    foto: 'varanda-cel', alt: 'Homem sentado em uma varanda de madeira, com uma xícara, de frente para um jardim',
    titulo: 'Teste de sintomas de depressão (PHQ-9)',
    chamada: 'Como andam seu ânimo e sua energia?',
    subtitulo: '9 perguntas usadas por profissionais de saúde no mundo todo para rastrear sintomas de depressão. Resultado na hora.',
    serve: ['perceber se desânimo, cansaço ou falta de prazer estão frequentes;', 'ter um número para acompanhar sua evolução ao longo das semanas;', 'saber se vale procurar um profissional.'],
    botao: 'Fazer o teste gratuito',
    descricao: 'Rastrear a frequência de sintomas depressivos nas últimas 2 semanas e acompanhar a evolução ao refazer',
    instrucao: 'Durante as últimas 2 semanas, com que frequência você foi incomodado/a por qualquer um dos problemas abaixo?',
    opcoes: {
      freq: FREQ,
      dif: [{ t: 'Nenhuma dificuldade', p: 0 }, { t: 'Alguma dificuldade', p: 0 }, { t: 'Muita dificuldade', p: 0 }, { t: 'Extrema dificuldade', p: 0 }]
    },
    itens: [
      { n: '1', t: 'Pouco interesse ou pouco prazer em fazer as coisas', o: 'freq', g: 'Humor e prazer' },
      { n: '2', t: 'Se sentir "para baixo", deprimido/a ou sem perspectiva', o: 'freq', g: 'Humor e prazer' },
      { n: '3', t: 'Dificuldade para pegar no sono ou permanecer dormindo, ou dormir mais do que de costume', o: 'freq', g: 'Corpo' },
      { n: '4', t: 'Se sentir cansado/a ou com pouca energia', o: 'freq', g: 'Corpo' },
      { n: '5', t: 'Falta de apetite ou comendo demais', o: 'freq', g: 'Corpo' },
      { n: '6', t: 'Se sentir mal consigo mesmo/a, ou achar que você é um fracasso ou que decepcionou sua família ou você mesmo/a', o: 'freq', g: 'Como você se vê e foco' },
      { n: '7', t: 'Dificuldade para se concentrar nas coisas, como ler o jornal ou ver televisão', o: 'freq', g: 'Como você se vê e foco' },
      { n: '8', t: 'Lentidão para se movimentar ou falar, a ponto das outras pessoas perceberem? Ou o oposto: estar tão agitado/a ou irrequieto/a que você fica andando de um lado para o outro muito mais do que de costume', o: 'freq', g: 'Ritmo' },
      { n: '9', t: 'Pensar em se ferir de alguma maneira ou que seria melhor estar morto/a', o: 'freq', foraDoPerfil: true },
      { n: '10', t: 'Se você assinalou qualquer um dos problemas, indique o grau de dificuldade que os mesmos lhe causaram para realizar seu trabalho, tomar conta das coisas em casa ou para se relacionar com as pessoas.', o: 'dif', foraDoPerfil: true, semInstrucao: true,
        mostrar: function (r) { for (var i = 0; i < 9; i++) { if (r[i] != null && r[i] !== 0) { return true; } } return false; } }
    ],
    corrigir: function (pts, pre, r) {
      var total = CM.soma(pts.slice(0, 9)), f = CM.faixa(FAIXAS, total), q9 = pts[8];
      var barras = CM.grupos(this, pts, 'desc').map(function (g) { return { nome: g.nome, valor: g.valor, min: 0, max: 3, casas: 2 }; });
      var nivel = total <= 4 ? 'N0' : total <= 9 ? 'N1' : 'N2', comDif = r[9] != null && pts[9] != null;
      var altas = barras.filter(function (b) { return b.valor > 0; });
      return {
        principal: { valor: CM.num(total), de: '27', faixa: f.nome },
        faixa: f, frase: f.texto, total: total,
        risco: q9 >= 1 ? 'tela' : null,
        nivel: q9 >= 1 ? 'N3' : nivel, medico: total >= 15, especialidade: 'Psicólogo(a) de adultos',
        extra: comDif ? 'Na pergunta sobre dificuldade para trabalhar, cuidar das coisas de casa ou se relacionar com as pessoas, você marcou: "' + this.opcoes.dif[r[9]].t + '".' : null,
        barras: barras, notaBarras: 'Média das perguntas de cada grupo, de 0 a 3. As barras não têm ponto de corte.',
        dia: altas.map(function (b) { return { nome: b.nome, texto: R8[b.nome][0] }; }),
        ajuda: altas.slice(0, 1).map(function (b) { return { nome: b.nome, texto: R8[b.nome][1] }; }),
        forcas: CM.maisBaixas(barras).map(function (b) { return b.nome + ': média ' + CM.num(b.valor, 1, 2) + ' de 3'; }),
        plano: ['Anotar 3 coisas que você gostava de fazer e escolher a mais fácil.', 'Fazer essa atividade por 15 minutos.', 'Acordar no mesmo horário por 3 dias seguidos.', 'Caminhar 20 minutos ao ar livre.', 'Mandar mensagem para uma pessoa de confiança.', 'Escrever um pensamento duro sobre si e uma resposta mais justa.', 'Anotar como foi a semana e refazer o PHQ-9 depois de 2 semanas.'],
        evol: [{ nome: 'Total', valor: total, faixa: f.nome }]
      };
    },
    perguntasProf: ['Esses sintomas podem ter alguma causa física que vale investigar?', 'Que tipo de acompanhamento faz sentido para o meu caso?', 'Como acompanho se estou melhorando?'],
    evolucao: function (a, d) {
      var dif = d.valor - a.valor;
      return dif <= -5 ? 'melhora importante' : dif >= 5 ? 'piora importante' : 'estável';
    },
    pioraTexto: 'Recomendamos conversar com um profissional nas próximas semanas.',
    credito: '[Copiar literalmente a nota do rodapé do PDF oficial em português do Brasil (phqscreeners.com).]',
    creditoPendente: true,
    fontes: [
      { t: 'Original: Kroenke, Spitzer e Williams (2001)', u: '' },
      { t: 'Estudo brasileiro: Santos et al. (2013), Cadernos de Saúde Pública', u: '' },
      { t: 'Formulário oficial: phqscreeners.com', u: 'https://www.phqscreeners.com' }
    ],
    limites: ['As faixas de 0 a 27 são as oficiais do PHQ-9 (Kroenke, Spitzer e Williams, 2001). As barras por grupo são do site, só para organizar o relatório.'],
    /* exemplo da seção 6; a pergunta 10 não está no exemplo do documento: aqui fica "Nenhuma dificuldade" */
    exemplo: [1, 2, 3, 2, 0, 1, 2, 0, 0, 0]
  });
})(window.CM);

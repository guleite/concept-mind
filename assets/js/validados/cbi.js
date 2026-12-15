/* CBI (esgotamento). Texto da aba "CBI" da especificação v1. */
(function (CM) {
  'use strict';
  var FREQ = [{ t: 'Sempre', p: 100 }, { t: 'Frequentemente', p: 75 }, { t: 'Às vezes', p: 50 }, { t: 'Raramente', p: 25 }, { t: 'Nunca ou quase nunca', p: 0 }];
  var FREQ_INV = [{ t: 'Sempre', p: 0 }, { t: 'Frequentemente', p: 25 }, { t: 'Às vezes', p: 50 }, { t: 'Raramente', p: 75 }, { t: 'Nunca ou quase nunca', p: 100 }];
  var GRAU = [{ t: 'Muito', p: 100 }, { t: 'Bastante', p: 75 }, { t: 'Em parte', p: 50 }, { t: 'Pouco', p: 25 }, { t: 'Muito pouco', p: 0 }];
  function faixa(n) { return n < 50 ? 'Baixo' : n < 75 ? 'Moderado' : n < 100 ? 'Alto' : 'Muito alto'; }
  function trabalha(r, pre) { return pre.trabalha === 0; }
  var R8 = {
    'Pessoal alto': ['Cansaço que o fim de semana não resolve; adoecer mais vezes; sensação de "modo sobrevivência"', 'Proteger o sono; um cuidado com a saúde agendado no mês; dividir tarefas de casa'],
    'Trabalho alto': ['Domingo à noite pesado; contar as horas; chegar em casa sem energia para ninguém', 'Horário para desligar notificações; pausas reais longe da tela; conversar com a liderança sobre carga, levando fatos'],
    'Pessoal alto, trabalho baixo': ['O cansaço vem também de outros lugares (cuidado com filhos ou familiares, sono, saúde)', 'Mapear o que drena e o que recarrega fora do trabalho'],
    'Os dois baixos': ['Energia preservada', 'Manter o que está funcionando']
  };
  /* "alto" na tabela de situações da seção 8: lido aqui como nota de 50 ou mais (corte de esgotamento relevante da seção 6) */
  var CORTE_SITUACAO = 50;

  CM.validado({
    id: 'cbi', sigla: 'CBI', tema: 'Trabalho e cansaço', minutos: 3,
    foto: 'tdah', alt: 'Homem na mesa de trabalho, com a mão no queixo, olhando para longe',
    titulo: 'Teste de esgotamento (burnout) – CBI',
    chamada: 'Cansaço que o fim de semana não resolve?',
    subtitulo: '13 perguntas de um questionário científico sobre esgotamento, estudado no Brasil com profissionais de saúde e professores.',
    serve: ['medir seu nível de esgotamento de 0 a 100;', 'separar o cansaço da vida em geral do cansaço que vem do trabalho;', 'acompanhar se as mudanças que você fizer estão funcionando.'],
    botao: 'Fazer o teste gratuito',
    descricao: 'Medir o nível de esgotamento (exaustão física e emocional), separando o cansaço geral do cansaço ligado ao trabalho',
    pre: [{ id: 'trabalha', p: 'Você trabalha atualmente (emprego, autônomo, estágio ou trabalho doméstico)?', o: ['Sim', 'Não'] }],
    instrucao: '',
    opcoes: { freq: FREQ, freqInv: FREQ_INV, grau: GRAU },
    itens: [
      { n: 'P1', t: 'Com que frequência você se sente cansada(o)?', o: 'freq', g: 'Esgotamento pessoal' },
      { n: 'P2', t: 'Com que frequência você se sente fisicamente exausta(o)?', o: 'freq', g: 'Esgotamento pessoal' },
      { n: 'P3', t: 'Com que frequência você se sente emocionalmente exausta(o)?', o: 'freq', g: 'Esgotamento pessoal' },
      { n: 'P4', t: 'Com que frequência você pensa: "não aguento mais"?', o: 'freq', g: 'Esgotamento pessoal' },
      { n: 'P5', t: 'Com que frequência você se sente esgotada(o)?', o: 'freq', g: 'Esgotamento pessoal' },
      { n: 'P6', t: 'Com que frequência você se sente fraca(o) e mais propensa(o) a ficar doente?', o: 'freq', g: 'Esgotamento pessoal' },
      { n: 'T1', t: 'Seu trabalho é emocionalmente desgastante?', o: 'grau', g: 'Esgotamento no trabalho', mostrar: trabalha },
      { n: 'T2', t: 'Você se sente esgotada(o) por causa do seu trabalho?', o: 'grau', g: 'Esgotamento no trabalho', mostrar: trabalha },
      { n: 'T3', t: 'Seu trabalho te frustra?', o: 'grau', g: 'Esgotamento no trabalho', mostrar: trabalha },
      { n: 'T4', t: 'Você se sente acabada(o) no fim do dia de trabalho?', o: 'freq', g: 'Esgotamento no trabalho', mostrar: trabalha },
      { n: 'T5', t: 'Você acorda exausta(o) só de pensar em mais um dia de trabalho?', o: 'freq', g: 'Esgotamento no trabalho', mostrar: trabalha },
      { n: 'T6', t: 'Você sente que cada hora de trabalho é cansativa?', o: 'freq', g: 'Esgotamento no trabalho', mostrar: trabalha },
      { n: 'T7', t: 'Você tem energia para família e amigos no seu tempo livre?', o: 'freqInv', g: 'Esgotamento no trabalho', mostrar: trabalha }
    ],
    corrigir: function (pts, pre) {
      var tr = pre.trabalha === 0;
      var pes = CM.arred(CM.soma(pts.slice(0, 6)) / 6, 1), tra = tr ? CM.arred(CM.soma(pts.slice(6, 13)) / 7, 1) : null;
      var fp = faixa(pes), ft = tr ? faixa(tra) : null, maior = Math.max(pes, tr ? tra : 0);
      var esc = [{ nome: 'Esgotamento pessoal', valor: pes, faixa: fp }].concat(tr ? [{ nome: 'Esgotamento no trabalho', valor: tra, faixa: ft }] : []);
      var pA = pes >= CORTE_SITUACAO, tA = tr && tra >= CORTE_SITUACAO, sit = [];
      if (pA) { sit.push('Pessoal alto'); }
      if (tA) { sit.push('Trabalho alto'); }
      if (pA && tr && !tA) { sit.push('Pessoal alto, trabalho baixo'); }
      if (!sit.length) { sit.push('Os dois baixos'); }
      function v(n) { return CM.num(n, 1); }
      return {
        cartoes: esc.map(function (e) { return { nome: e.nome, valor: v(e.valor), de: '100', faixa: e.faixa }; }),
        frase: tr ? 'Seu esgotamento pessoal está ' + fp.toLowerCase() + ' (' + v(pes) + ' de 100) e o esgotamento ligado ao trabalho está ' + ft.toLowerCase() + ' (' + v(tra) + ' de 100).' : 'Seu esgotamento pessoal está ' + fp.toLowerCase() + ' (' + v(pes) + ' de 100).',
        pessoal: pes, trabalho: tra, faixas: [fp, ft], risco: null,
        nivel: maior >= 75 ? 'N2' : maior >= 50 ? 'N1' : 'N0', especialidade: 'Psicólogo(a) de adultos',
        barras: esc.map(function (e) { return { nome: e.nome, valor: e.valor, min: 0, max: 100, casas: 1, faixa: e.faixa }; }),
        notaBarras: 'Nota de 0 a 100 (média das perguntas). Faixas: menor que 50, baixo; de 50 até 74,9, moderado; de 75 até 99,9, alto; 100, muito alto.',
        dia: sit.map(function (s) { return { nome: s, texto: R8[s][0] }; }),
        ajuda: sit.map(function (s) { return { nome: s, texto: R8[s][1] }; }),
        forcas: esc.filter(function (e) { return e.valor < 50; }).map(function (e) { return e.nome + ': baixo (' + v(e.valor) + ' de 100)'; }),
        plano: ['Anotar as tarefas da semana em "drena" e "recarrega".', 'Definir horário para desligar o trabalho.', 'Fazer uma pausa real de 15 minutos no expediente.', 'Dormir 30 minutos mais cedo.', 'Cortar ou delegar uma tarefa.', 'Uma atividade que recarrega.', 'Refazer o teste e comparar.'],
        evol: esc.map(function (e) { return { nome: e.nome, valor: e.valor, faixa: e.faixa, casas: 1 }; })
      };
    },
    perguntasProf: ['Meu cansaço pode estar ligado a outros fatores de saúde?', 'Como organizo limites no trabalho?', 'Quando devo me preocupar com o meu esgotamento?'],
    evolucao: function (a, d) { var dif = d.valor - a.valor; return dif <= -10 ? 'melhora importante' : dif >= 10 ? 'piora importante' : 'estável'; },
    credito: 'Baseado no Copenhagen Burnout Inventory (Kristensen et al., 2005), instrumento de domínio público.',
    fontes: [
      { t: 'Estudo brasileiro: Moser et al. (2023), acesso aberto', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10416248' },
      { t: 'CBI-Br com professores: Psicologia: Reflexão e Crítica, 2020', u: 'https://prc.springeropen.com/track/pdf/10.1186/s41155-020-00151-y' }
    ],
    limites: ['Pontos de 0 a 100 e nota pela média são a correção oficial do CBI (Kristensen e colegas, 2005). O corte de 50 é o mais usado nos estudos para esgotamento relevante.', 'A escala de "clientes" fica de fora porque não serve para todo mundo.'],
    /* exemplo da seção 6: trabalha = Sim */
    exemplo: [1, 2, 1, 2, 1, 3, 1, 0, 2, 0, 1, 2, 3], exemploPre: { trabalha: 0 }
  });
})(window.CM);

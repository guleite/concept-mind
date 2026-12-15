/* SAS-SV (uso do celular). Texto da aba "SAS-SV" da especificação v1. */
(function (CM) {
  'use strict';
  var R8 = {
    'Rotina e foco': ['Tarefas que escorregam para o dia seguinte; ler a mesma página três vezes', 'Celular em outro cômodo nos blocos de foco; modo foco programado'],
    'Corpo': ['Dor no punho, no polegar ou na nuca', 'Pausas a cada 30 minutos; celular na altura dos olhos'],
    'Falta do celular': ['Aflição quando a bateria acaba ou quando esquece o celular em casa', 'Treinar pequenos períodos sem celular, aumentando aos poucos'],
    'Mente ocupada': ['Pensar em notificações durante conversas ou refeições', 'Desligar notificações que não são de pessoas'],
    'Controle': ['"Só 5 minutos" que viram uma hora; rolar a tela antes de dormir', 'Limite de tempo nos apps que mais prendem; celular fora do quarto à noite'],
    'Redes e relações': ['Checar grupos o tempo todo; pessoas próximas reclamando', 'Horário combinado para responder mensagens; refeições sem celular']
  };
  var SEXO = ['Feminino', 'Masculino', 'Prefiro não informar'];

  CM.validado({
    id: 'sas-sv', sigla: 'SAS-SV', tema: 'Celular', minutos: 2,
    foto: 'sofa', alt: 'Mulher sentada no sofá, mexendo no celular',
    titulo: 'Teste de uso do celular (SAS-SV)',
    chamada: 'Você pega o celular sem perceber?',
    subtitulo: '10 frases de uma escala científica internacional para entender a sua relação com o celular.',
    serve: ['ver se o celular está tirando tempo, foco e sono de você;', 'descobrir em quais momentos ele mais pesa;', 'ter um ponto de partida e medir a mudança depois de 30 dias.'],
    botao: 'Fazer o teste gratuito',
    descricao: 'Ver o quanto o uso do celular está atrapalhando a rotina, o foco e o bem-estar',
    pre: [{ id: 'sexo', p: 'Sexo', o: SEXO, apoio: 'Usamos só para escolher o ponto de corte do estudo original.' }],
    instrucao: 'Marque o quanto você concorda com cada frase, pensando no seu uso do celular hoje.',
    opcoes: { conc: [{ t: 'Discordo totalmente', p: 1 }, { t: 'Discordo', p: 2 }, { t: 'Discordo um pouco', p: 3 }, { t: 'Concordo um pouco', p: 4 }, { t: 'Concordo', p: 5 }, { t: 'Concordo totalmente', p: 6 }] },
    itens: [
      { n: '1', t: 'Deixo de fazer tarefas que tinha planejado por causa do celular.', o: 'conc', g: 'Rotina e foco' },
      { n: '2', t: 'Tenho dificuldade de me concentrar nas aulas, nas tarefas ou no trabalho por causa do celular.', o: 'conc', g: 'Rotina e foco' },
      { n: '3', t: 'Sinto dor no punho ou na nuca quando uso o celular.', o: 'conc', g: 'Corpo' },
      { n: '4', t: 'Eu não aguentaria ficar sem celular.', o: 'conc', g: 'Falta do celular' },
      { n: '5', t: 'Fico impaciente e inquieta(o) quando não estou com o celular na mão.', o: 'conc', g: 'Falta do celular' },
      { n: '6', t: 'Fico pensando no celular mesmo quando não estou usando.', o: 'conc', g: 'Mente ocupada' },
      { n: '7', t: 'Eu não pararia de usar o celular mesmo que ele já estivesse atrapalhando muito a minha vida.', o: 'conc', g: 'Controle' },
      { n: '8', t: 'Fico checando o celular o tempo todo para não perder conversas nas redes sociais e nos grupos.', o: 'conc', g: 'Redes e relações' },
      { n: '9', t: 'Uso o celular por mais tempo do que eu pretendia.', o: 'conc', g: 'Controle' },
      { n: '10', t: 'As pessoas próximas dizem que eu uso o celular demais.', o: 'conc', g: 'Redes e relações' }
    ],
    corrigir: function (pts, pre) {
      var fem = pre.sexo === 0, total = CM.soma(pts), corte = fem ? 33 : 31, atencao = fem ? 24 : 22;
      var faixa = total >= corte ? 'Acima do ponto de corte' : total >= atencao ? 'Atenção' : 'Uso equilibrado';
      var grupos = CM.grupos(this, pts).map(function (g) { return { nome: g.nome, valor: g.valor, min: 1, max: 6, casas: 1, destaque: g.valor >= 4 }; });
      var dest = grupos.filter(function (g) { return g.destaque; });
      var nivel = faixa === 'Uso equilibrado' ? 'N0' : 'N1';
      if (faixa === 'Acima do ponto de corte' && (total >= 45 || pts[0] >= 5 || pts[1] >= 5)) { nivel = 'N2'; }
      return {
        principal: { valor: CM.num(total), de: '60', faixa: faixa },
        frase: 'Sua pontuação foi ' + total + ' de 60: ' + faixa + '.',
        total: total, faixaNome: faixa, corte: corte, sexo: SEXO[pre.sexo], risco: null,
        alertas: pts[2] >= 5 ? ['Dor frequente no punho ou na nuca merece avaliação de um(a) médico(a) ou fisioterapeuta.'] : [],
        nivel: nivel, especialidade: nivel === 'N2' ? 'Psicólogo(a) de adultos, de preferência com abordagem TCC' : 'Psicólogo(a) de adultos',
        barras: grupos, notaBarras: 'Média das perguntas de cada grupo, de 1 a 6. Grupos com média 4 ou mais ("concordo um pouco" para cima) aparecem em destaque.',
        dia: dest.map(function (g) { return { nome: g.nome, texto: R8[g.nome][0] }; }),
        ajuda: dest.map(function (g) { return { nome: g.nome, texto: R8[g.nome][1] }; }),
        forcas: CM.maisBaixas(grupos).map(function (g) { return g.nome + ': média ' + CM.num(g.valor, 1) + ' de 6'; }),
        plano: ['Ver o tempo de tela da semana nas configurações do celular.', 'Desligar as notificações que não vêm de pessoas.', 'Tirar o app que mais prende da tela inicial.', 'Fazer uma refeição sem celular.', 'Deixar o celular fora do quarto à noite.', 'Fazer um bloco de 1 hora de foco com o celular em outro cômodo.', 'Comparar o tempo de tela com o do dia 1.'],
        evol: [{ nome: 'Total', valor: total, faixa: faixa }]
      };
    },
    perguntasProf: ['O que eu estou evitando quando pego o celular?', 'Como reduzir o uso sem me sentir ansiosa(o)?', 'O uso do celular está atrapalhando o meu sono?'],
    evolucao: function (a, d) { var dif = d.valor - a.valor; return dif <= -5 ? 'melhora importante' : dif >= 5 ? 'piora importante' : 'estável'; },
    credito: 'Baseado na Smartphone Addiction Scale – Short Version (Kwon et al., 2013), publicada em acesso aberto sob licença Creative Commons Attribution (CC BY). Tradução própria; item 8 adaptado às redes atuais.',
    fontes: [{ t: 'Artigo original: Kwon M, Kim D-J, Cho H, Yang S. PLoS ONE, 2013', u: 'https://doi.org/10.1371/journal.pone.0083558' }],
    limites: ['Soma de 10 a 60 e pontos de corte 31 e 33 são os do artigo original (Kwon e colegas, 2013). A faixa "Atenção" e os grupos são do site.'],
    /* exemplo da seção 6, pessoa do sexo feminino */
    exemplo: [3, 4, 1, 2, 2, 3, 1, 3, 4, 2], exemploPre: { sexo: 0 }
  });
})(window.CM);

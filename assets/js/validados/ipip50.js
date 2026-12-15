/* IPIP-50 (personalidade). Texto da aba "IPIP-50" da especificação v1. */
(function (CM) {
  'use strict';
  var OP = [{ t: 'Não tem nada a ver comigo', p: 1 }, { t: 'Tem pouco a ver comigo', p: 2 }, { t: 'Mais ou menos', p: 3 }, { t: 'Tem a ver comigo', p: 4 }, { t: 'Tem tudo a ver comigo', p: 5 }];
  var INV = OP.map(function (o) { return { t: o.t, p: 6 - o.p }; });
  var TRACOS = { E: 'Extroversão', A: 'Amabilidade', C: 'Organização', EE: 'Estabilidade emocional', O: 'Abertura' };
  var ORDEM = ['E', 'A', 'C', 'EE', 'O'];
  var ITENS = [
    ['Sou a alegria da festa.', 'E', '+'], ['Me preocupo pouco com os outros.', 'A', '-'], ['Estou sempre preparada(o).', 'C', '+'], ['Fico estressada(o) com facilidade.', 'EE', '-'], ['Tenho um vocabulário rico.', 'O', '+'],
    ['Não falo muito.', 'E', '-'], ['Me interesso pelas pessoas.', 'A', '+'], ['Deixo minhas coisas espalhadas.', 'C', '-'], ['Fico relaxada(o) a maior parte do tempo.', 'EE', '+'], ['Tenho dificuldade de entender ideias abstratas.', 'O', '-'],
    ['Me sinto à vontade perto das pessoas.', 'E', '+'], ['Ofendo as pessoas.', 'A', '-'], ['Presto atenção aos detalhes.', 'C', '+'], ['Fico preocupada(o) com as coisas.', 'EE', '-'], ['Tenho uma imaginação fértil.', 'O', '+'],
    ['Fico em segundo plano.', 'E', '-'], ['Me compadeço do que os outros sentem.', 'A', '+'], ['Faço confusão com as coisas.', 'C', '-'], ['Raramente me sinto triste.', 'EE', '+'], ['Não me interesso por ideias abstratas.', 'O', '-'],
    ['Puxo conversa.', 'E', '+'], ['Não me interesso pelos problemas dos outros.', 'A', '-'], ['Faço as tarefas logo que aparecem.', 'C', '+'], ['Me abalo com facilidade.', 'EE', '-'], ['Tenho ideias excelentes.', 'O', '+'],
    ['Tenho pouco a dizer.', 'E', '-'], ['Tenho coração mole.', 'A', '+'], ['Esqueço com frequência de guardar as coisas no lugar.', 'C', '-'], ['Fico chateada(o) com facilidade.', 'EE', '-'], ['Não tenho muita imaginação.', 'O', '-'],
    ['Converso com muitas pessoas diferentes nas festas.', 'E', '+'], ['Não me interesso de verdade pelos outros.', 'A', '-'], ['Gosto de ordem.', 'C', '+'], ['Meu humor muda muito.', 'EE', '-'], ['Entendo as coisas rápido.', 'O', '+'],
    ['Não gosto de chamar atenção.', 'E', '-'], ['Tiro um tempo para os outros.', 'A', '+'], ['Fujo das minhas obrigações.', 'C', '-'], ['Tenho mudanças de humor frequentes.', 'EE', '-'], ['Uso palavras difíceis.', 'O', '+'],
    ['Não me importo de ser o centro das atenções.', 'E', '+'], ['Sinto as emoções dos outros.', 'A', '+'], ['Sigo uma agenda.', 'C', '+'], ['Me irrito com facilidade.', 'EE', '-'], ['Passo tempo refletindo sobre as coisas.', 'O', '+'],
    ['Fico quieta(o) perto de pessoas que não conheço.', 'E', '-'], ['Deixo as pessoas à vontade.', 'A', '+'], ['Sou caprichosa(o) e exigente no meu trabalho.', 'C', '+'], ['Me sinto triste com frequência.', 'EE', '-'], ['Sou cheia(o) de ideias.', 'O', '+']
  ];
  var FRASES = {
    E: ['Você tende a preferir ambientes calmos e grupos pequenos, e recarrega a energia sozinha(o).', 'Você transita entre momentos sociais e momentos mais recolhidos.', 'Você tende a ganhar energia com pessoas e movimento.'],
    A: ['Você tende a ser mais direta(o) e a priorizar a lógica e os seus objetivos.', 'Você equilibra cuidar dos outros e defender seus interesses.', 'Você tende a priorizar a harmonia e o cuidado com os outros.'],
    C: ['Você tende a ser mais espontânea(o) e pode precisar de apoio externo para se organizar.', 'Você se organiza quando precisa, com alguma flexibilidade.', 'Você tende a planejar, organizar e cumprir o que combina.'],
    EE: ['Você tende a sentir as emoções com intensidade e a se abalar com mais facilidade.', 'Você sente o impacto das situações difíceis, mas costuma se reequilibrar.', 'Você tende a manter a calma e a se recuperar rápido de situações difíceis.'],
    O: ['Você tende a preferir o concreto, o prático e o que já funciona.', 'Você combina curiosidade com preferência pelo que já conhece.', 'Você tende a buscar ideias novas, imaginação e reflexão.']
  };
  /* relatório: [ponto forte, o que pode pesar, dica prática]; índice 0 = baixa, 1 = alta */
  var R8 = {
    E: [['Escuta bem, concentração, profundidade', 'Ser vista(o) como distante; desgaste em eventos longos', 'Planejar pausas a sós em dias sociais'], ['Cria conexões rápido, anima grupos', 'Cansaço quando fica muito tempo só; falar antes de ouvir', 'Reservar momentos de escuta nas reuniões']],
    A: [['Objetividade, negocia bem, decide rápido', 'Conflitos por franqueza', 'Começar críticas pelo que concorda'], ['Empatia, colaboração, confiança', 'Dificuldade de dizer não; engolir incômodos', 'Treinar um "não" curto e gentil por semana']],
    C: [['Flexível, improvisa bem', 'Prazos e objetos perdidos', 'Lista única e lembretes no celular'], ['Confiável, entrega no prazo', 'Rigidez e autocobrança', 'Definir o "bom o suficiente" antes de começar']],
    EE: [['Sensibilidade, percebe riscos cedo', 'Preocupação, irritação, desgaste', 'Nomear a emoção e esperar 10 minutos antes de reagir'], ['Calma em crises, apoio para os outros', 'Subestimar sinais de cansaço', 'Checar o próprio corpo uma vez por semana']],
    O: [['Praticidade, constância', 'Desconforto com mudanças', 'Testar mudanças pequenas e com prazo'], ['Criatividade, aprende rápido', 'Começar muitas coisas e terminar poucas', 'Escolher uma ideia por mês para concluir']]
  };
  var COMBOS = [
    [['C', 2], ['EE', 0], 'Alta exigência com você mesma(o): entrega muito, mas pode se cobrar demais.'],
    [['E', 0], ['O', 2], 'Mundo interno rico: ideias fluem mais na calma do que em grupo.'],
    [['A', 2], ['EE', 0], 'Você pode absorver o que os outros sentem: cuidar de si também é cuidar deles.'],
    [['C', 0], ['O', 2], 'Muitas ideias e pouca estrutura: sistemas simples ajudam a concluir.']
  ];
  var FAIXAS = ['Mais baixo', 'Intermediário', 'Mais alto'];
  function faixa(n) { return n < 2.5 ? 0 : n <= 3.5 ? 1 : 2; }

  CM.validado({
    id: 'ipip-50', sigla: 'IPIP-50', tema: 'Personalidade', minutos: 7, porPagina: 10, semRastreio: true,
    foto: 'adulta', alt: 'Mulher sentada perto de uma janela, olhando para o lado',
    titulo: 'Teste de personalidade Big Five (50 perguntas)',
    chamada: 'Os 5 traços que explicam muito do seu jeito',
    subtitulo: 'O modelo de personalidade mais usado na pesquisa científica, em 50 frases rápidas.',
    serve: ['conhecer os seus 5 grandes traços;', 'entender seus pontos fortes e o que pode pesar no dia a dia;', 'entender por que você reage diferente de outras pessoas no trabalho e em casa.'],
    botao: 'Fazer o teste gratuito',
    descricao: 'Descrever a personalidade nos 5 grandes traços',
    instrucao: 'Descreva como você é hoje, de forma geral, e não como gostaria de ser. Compare-se com pessoas do mesmo sexo e de idade parecida.',
    opcoes: { op: OP, inv: INV },
    itens: ITENS.map(function (x, i) { return { n: String(i + 1), t: x[0], o: x[2] === '-' ? 'inv' : 'op', g: TRACOS[x[1]], traco: x[1] }; }),
    corrigir: function (pts) {
      var av = this;
      var tr = ORDEM.map(function (c) {
        var soma = CM.soma(av.itens.filter(function (it) { return it.traco === c; }).map(function (it) { return pts[it.i]; }));
        var nota = CM.arred(soma / 10, 1), k = faixa(nota);
        return { c: c, nome: TRACOS[c], nota: nota, k: k, faixa: FAIXAS[k], frase: FRASES[c][k] };
      });
      var por = {}; tr.forEach(function (t) { por[t.c] = t; });
      var ee = por.EE.nota;
      var blocos = tr.map(function (t) {
        if (t.k === 1) { return { nome: t.nome, faixa: t.faixa, meio: 'Você usa os dois lados conforme a situação', dicas: [R8[t.c][1][2], R8[t.c][0][2]] }; }
        var x = R8[t.c][t.k === 2 ? 1 : 0];
        return { nome: t.nome, faixa: t.faixa, forte: x[0], pesa: x[1], dicas: [x[2]] };
      });
      return {
        tracos: tr,
        frase: tr.map(function (t) { return t.frase; }).join(' '),
        risco: null,
        nivel: ee <= 2.0 ? 'N1' : 'N0',
        nivelTexto: ee <= 2.0 ? 'Se sentir as emoções com tanta intensidade está pesando, conversar com um(a) psicólogo(a) pode ajudar' : null,
        sugestao: ee <= 2.0 ? ['gad-7', 'dass-21'] : [],
        especialidade: 'Psicólogo(a) de adultos',
        barras: tr.map(function (t) { return { nome: t.nome, valor: t.nota, min: 1, max: 5, casas: 1, faixa: t.faixa }; }),
        notaBarras: 'Nota de 1 a 5 em cada traço. As faixas são do site, porque não há normas brasileiras. Não é percentil.',
        blocos: blocos,
        combos: COMBOS.filter(function (c) { return por[c[0][0]].k === c[0][1] && por[c[1][0]].k === c[1][1]; }).map(function (c) { return c[2]; }),
        forcas: blocos.filter(function (b) { return b.forte; }).map(function (b) { return b.nome + ': ' + b.forte; }),
        evol: tr.map(function (t) { return { nome: t.nome, valor: t.nota, faixa: t.faixa, casas: 1 }; })
      };
    },
    evolucao: function (a, d) { return Math.abs(CM.arred(d.valor - a.valor, 1)) >= 0.5 ? 'mudança importante' : 'estável'; },
    refacaoMeses: 6,
    credito: 'Itens do International Personality Item Pool (IPIP), de domínio público. Tradução própria.',
    fontes: [
      { t: 'Site oficial do IPIP: ipip.ori.org', u: 'https://ipip.ori.org/' },
      { t: 'Goldberg, L. R. (1992). The development of markers for the Big-Five factor structure. Psychological Assessment, 4, 26–42.', u: '' },
      { t: 'Goldberg, L. R. et al. (2006). The International Personality Item Pool and the future of public-domain personality measures. Journal of Research in Personality, 40, 84–96.', u: '' }
    ],
    limites: ['Soma com itens invertidos e divisão pela quantidade de itens é a correção oficial do IPIP (Goldberg, 1992). As faixas são do site, porque não há normas brasileiras.', 'Itens de domínio público e sem normas brasileiras, por isso o resultado é descritivo.']
  });
})(window.CM);

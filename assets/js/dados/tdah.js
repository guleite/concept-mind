CM.avaliacao({
  id: 'tdah',
  nome: 'Questionário de sinais de TDAH em adultos',
  curto: 'TDAH em adultos',
  foto: 'tdah', alt: 'Homem na mesa de trabalho, com a mão no queixo, olhando para longe',
  publico: 'Para pessoas com 18 anos ou mais.',
  resumo: 'Pergunta sobre atenção, na memória, na organização, no corpo e nas decisões.',
  abertura: 'Você diz com que frequência algumas situações acontecem na sua vida. No fim, vê quantas você marcou como frequentes. Isso pode ajudar você a decidir se vale procurar uma avaliação profissional.',
  instrucao: 'Com que frequência isso acontece com você?',
  antes: ['Pense nos últimos seis meses.', 'Responda como é de verdade, mesmo quando você se esforça para compensar.', 'Não existe resposta certa ou errada.'],
  exemplo: [1.22, 1.1, 1.14, .84, .74],
  dominios: [{ nome: 'Desatenção', areas: [0, 1, 2] }, { nome: 'Hiperatividade e impulsividade', areas: [3, 4] }],
  refs: [
    { s: 'ASRS-18', t: 'Escala de autoavaliação de TDAH em adultos, da Organização Mundial da Saúde', c: 'Kessler e colaboradores, 2005', u: 'https://doi.org/10.1017/S0033291704002892' },
    { s: 'ASRS-18 Brasil', t: 'Adaptação da escala para o português', c: 'Mattos e colaboradores, 2006', u: 'https://doi.org/10.1590/S0101-60832006000400004' },
    { s: 'CDC', t: 'Sinais e sintomas de TDAH em adultos', c: 'Centros de Controle e Prevenção de Doenças dos Estados Unidos', u: 'https://www.cdc.gov/adhd/articles/adhd-across-the-lifetime.html' }
  ],
  baseResumo: 'As áreas seguem os dois grupos de sinais da ASRS-18 (desatenção e hiperatividade com impulsividade), com as mesmas cinco frequências de resposta.',
  limite: 'Ansiedade, falta de sono e muita pressão podem gerar respostas parecidas. O diagnóstico também investiga a infância. O uso de informações do CDC não significa endosso; elas estão disponíveis de graça no site do órgão.',
  areas: [
    { nome: 'Atenção', desc: 'Manter o foco e voltar a ele.', frases: [
      'Perco a atenção em tarefas longas', 'Perco a atenção em tarefas repetitivas', 'Preciso reler o mesmo texto porque pensei em outra coisa', 'Cometo erros por falta de atenção', 'Deixo de ouvir parte do que a pessoa diz',
      'Paro o que estou fazendo por causa de barulhos', 'Paro o que estou fazendo por causa do celular', 'Começo a pensar em outra coisa no meio de uma conversa', 'Tenho dificuldade para prestar atenção em reuniões ou aulas', 'Tenho dificuldade para seguir instruções com muitos passos',
      'Deixo passar detalhes importantes', 'Tenho dificuldade para ler um livro até o fim', 'Tenho dificuldade para assistir a um filme inteiro', 'Evito tarefas que exigem concentração por muito tempo', 'Fico muito tempo em uma atividade de que gosto e esqueço o resto',
      '-Consigo voltar a atenção para a tarefa com facilidade', '-Consigo me concentrar em lugares com barulho', 'Preciso de muito esforço para manter a atenção', 'Perco o fio do que estava falando', 'Pulo partes de textos ou formulários sem perceber'] },
    { nome: 'Memória do dia a dia', desc: 'Compromissos, objetos e tarefas.', frases: [
      'Esqueço compromissos', 'Esqueço de pagar contas no prazo', 'Esqueço de responder mensagens', 'Esqueço o que ia fazer quando mudo de cômodo', 'Esqueço onde deixei objetos',
      'Perco chaves, celular ou carteira', 'Esqueço o nome de pessoas que acabei de conhecer', 'Esqueço o que me pediram para fazer', 'Esqueço datas importantes', 'Esqueço comida no fogão ou no forno',
      'Esqueço de beber água ou de comer', 'Preciso anotar para não esquecer', 'Esqueço onde fiz uma anotação', 'Esqueço tarefas simples da rotina', 'Esqueço de levar o que preciso ao sair de casa',
      'Esqueço o que acabei de ler', '-Lembro de compromissos sem precisar de alarme', 'Compro algo que já tinha porque esqueci', 'Esqueço de devolver o que peguei emprestado', '-Guardo objetos sempre no mesmo lugar'] },
    { nome: 'Organização e tempo', desc: 'Começar, planejar e terminar.', frases: [
      'Deixo tarefas para a última hora', 'Tenho dificuldade para começar uma tarefa', 'Tenho dificuldade para terminar o que comecei', 'Começo várias tarefas ao mesmo tempo', 'Deixo projetos parados quando falta pouco para terminar',
      'Calculo errado o tempo que uma tarefa vai levar', 'Chego com atraso', 'Tenho dificuldade para decidir o que fazer primeiro', 'Tenho dificuldade para manter a casa ou a mesa em ordem', 'Tenho dificuldade para planejar a semana',
      'Perco prazos', 'Fico sem saber por onde começar', 'Demoro muito em tarefas simples', 'Preciso de pressão para conseguir fazer uma tarefa', 'Deixo mensagens e e-mails acumularem',
      'Mudo de plano várias vezes no mesmo dia', '-Consigo seguir uma rotina', '-Termino uma tarefa antes de começar outra', 'Tenho dificuldade para controlar o dinheiro', 'Perco a noção do tempo'] },
    { nome: 'Inquietação', desc: 'Movimento do corpo e da mente.', frases: [
      'Mexo as mãos ou os pés quando preciso ficar em uma cadeira', 'Levanto em momentos em que deveria continuar no lugar', 'Tenho dificuldade para relaxar', 'Sinto a mente acelerada', 'Tenho dificuldade para ficar em silêncio',
      'Falo demais em conversas', 'Sinto vontade de estar sempre em movimento', 'Tenho dificuldade para esperar sem fazer nada', 'Mudo de posição muitas vezes', 'Faço tudo com pressa',
      'Sinto irritação quando preciso ficar sem me mexer', 'Tenho dificuldade para dormir porque não paro de pensar', 'Mexo em objetos, cabelo ou roupas sem perceber', 'Prefiro atividades com muito movimento', 'Sinto tédio com facilidade',
      'Faço outra coisa enquanto assisto a algo', '-Consigo ficar na mesa durante uma refeição inteira', '-Consigo descansar quando tenho tempo livre', 'Ando de um lado para o outro quando falo ao telefone', 'As pessoas dizem que tenho energia demais'] },
    { nome: 'Impulsividade', desc: 'Agir ou falar antes de pensar.', frases: [
      'Interrompo outras pessoas', 'Completo as frases dos outros', 'Respondo antes de ouvir a pergunta inteira', 'Tenho dificuldade para esperar a minha vez', 'Falo algo e me arrependo depois',
      'Decido sem pensar nas consequências', 'Compro por impulso', 'Como por impulso', 'Mudo de ideia de repente', 'Perco a paciência com facilidade',
      'Tenho reações fortes por motivos pequenos', 'Aceito compromissos sem pensar se consigo cumprir', 'Envio mensagens sem reler', 'Corro riscos sem necessidade', 'Atravesso a rua ou dirijo com pressa',
      'Conto segredos sem querer', 'Tenho dificuldade para guardar uma opinião', '-Penso antes de responder', '-Espero um dia antes de tomar uma decisão importante', 'Entro em discussões por impulso'] }
  ],
  resultado: [
    { t: 'Poucos sinais de TDAH', p: 'Você marcou poucos sinais de TDAH. Se a dúvida continuar, você ainda pode conversar com um profissional.' },
    { t: 'Alguns sinais de TDAH', p: 'Você marcou alguns sinais de TDAH. Observe em quais situações eles aparecem e se atrapalham o seu dia.' },
    { t: 'Vários sinais de TDAH', p: 'Você marcou vários sinais de TDAH. Vale conversar com um profissional.' },
    { t: 'Muitos sinais de TDAH', p: 'Você marcou muitos sinais de TDAH. Recomendamos procurar um profissional.' }
  ],
  leituras: [
    { n: ['Você costuma manter a atenção no que precisa fazer.', 'Você perde a atenção em algumas situações, como tarefas longas.', 'Manter a atenção exige muito esforço seu, principalmente em tarefas longas ou repetitivas.'], d: 'Trabalhe em blocos de 20 minutos, com o celular em outro cômodo.' },
    { n: ['Você costuma lembrar de compromissos e objetos.', 'Você esquece algumas coisas no dia a dia.', 'Você esquece com frequência compromissos, objetos ou tarefas.'], d: 'Use um lugar fixo para as chaves e alarmes com o nome da tarefa.' },
    { n: ['Você costuma começar e terminar tarefas no prazo.', 'Começar ou terminar tarefas é difícil em alguns momentos.', 'Começar, planejar e terminar tarefas é muito difícil para você.'], d: 'Divida a tarefa em passos pequenos e comece pelo mais fácil.' },
    { n: ['Você costuma conseguir ficar no lugar e descansar.', 'Você sente inquietação em alguns momentos.', 'Você sente muita necessidade de movimento, no corpo ou na mente.'], d: 'Faça uma caminhada curta antes de tarefas em que precisa ficar no lugar.' },
    { n: ['Você costuma pensar antes de agir ou falar.', 'Em alguns momentos, você age ou fala antes de pensar.', 'Você age ou fala antes de pensar com frequência.'], d: 'Antes de comprar ou responder, espere dez minutos.' }
  ],
  passos: [
    { t: 'Marque uma consulta', p: 'Procure psiquiatra, neurologista ou psicólogo com experiência em TDAH em adultos.' },
    { t: 'Leve este resumo, se quiser', p: 'Ele ajuda a lembrar das situações durante a consulta.' },
    { t: 'Anote como era na infância', p: 'A avaliação investiga sinais antes dos 12 anos.' },
    { t: 'Use o SUS, se precisar', p: 'Comece pela Unidade Básica de Saúde. O atendimento é gratuito.' }
  ]
});

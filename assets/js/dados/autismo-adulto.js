CM.avaliacao({
  id: 'autismo-adulto',
  nome: 'Questionário de sinais de autismo em adultos',
  curto: 'Autismo em adultos',
  foto: 'adulta', alt: 'Mulher sentada perto de uma janela, olhando para o lado',
  publico: 'Para pessoas com 18 anos ou mais.',
  resumo: 'Pergunta sobre convivência, na comunicação, na rotina e nos sentidos.',
  abertura: 'Você diz com que frequência algumas situações acontecem na sua vida. No fim, vê quantas você marcou como frequentes. Isso pode ajudar você a decidir se vale procurar uma avaliação profissional.',
  instrucao: 'Com que frequência isso acontece com você?',
  antes: ['Pense na sua vida em geral, desde a infância.', 'Escolha a primeira resposta que parecer verdadeira.', 'Não existe resposta certa ou errada.'],
  exemplo: [1.0, .78, 1.06, 1.24, 1.1],
  dominios: [{ nome: 'Convivência e comunicação', areas: [0, 1, 4] }, { nome: 'Rotina, interesses e sentidos', areas: [2, 3] }],
  refs: [
    { s: 'RAADS-R', t: 'Escala de diagnóstico de autismo e Asperger de Ritvo, revisada', c: 'Ritvo e colaboradores, 2011', u: 'https://doi.org/10.1007/s10803-010-1133-5' },
    { s: 'CAT-Q', t: 'Questionário de camuflagem de traços autistas', c: 'Hull e colaboradores, 2019', u: 'https://doi.org/10.1007/s10803-018-3792-6' },
    { s: 'RAADS-14', t: 'Versão curta da RAADS-R para triagem', c: 'Eriksson, Andersen e Bejerot, 2013', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3907126' }
  ],
  baseResumo: 'As cinco áreas seguem a RAADS-R (relações, linguagem, interesses e sentidos) e a CAT-Q (esforço para se adaptar).',
  limite: 'Outras condições, como ansiedade social, podem gerar respostas parecidas.',
  areas: [
    { nome: 'Relações sociais', desc: 'Conversar, fazer amigos e conviver.', frases: [
      'Tenho dificuldade para começar uma conversa', 'Tenho dificuldade para saber a hora de falar em um grupo', 'Fico sem saber o que dizer em conversas sobre assuntos comuns, como o clima', 'Sinto que os outros entendem regras sociais que eu não entendo', 'Tenho dificuldade para fazer amigos',
      'Tenho dificuldade para manter amizades por muito tempo', 'Prefiro fazer atividades sem companhia', 'Sinto cansaço depois de encontrar pessoas', 'Evito festas e encontros com muita gente', 'Tenho dificuldade para perceber o que a outra pessoa está sentindo',
      'Tenho dificuldade para olhar nos olhos enquanto converso', 'Fico sem saber como consolar alguém que está triste', 'As pessoas dizem que pareço distante', 'Tenho dificuldade para saber se o assunto interessa à outra pessoa', 'Tenho dificuldade para perceber quando alguém quer ir embora',
      '-Sinto facilidade para conversar com pessoas que acabei de conhecer', '-Entendo rapidamente como devo agir em um lugar novo', 'Fico com dúvida se alguém gosta de mim ou só está sendo educado comigo', 'Sinto desconforto quando preciso fazer um trabalho em grupo', '-Gosto de conhecer pessoas novas'] },
    { nome: 'Comunicação', desc: 'Entender e ser entendido.', frases: [
      'Entendo frases ao pé da letra', 'Demoro para perceber uma ironia', 'Tenho dificuldade para entender piadas', 'Tenho dificuldade para entender indiretas', 'Preciso que as instruções sejam claras e diretas',
      'Perco o fio da conversa quando o assunto muda de repente', 'Falo por muito tempo sobre o mesmo assunto sem perceber', 'As pessoas dizem que falo sempre no mesmo tom de voz', 'As pessoas dizem que falo de um jeito formal', 'As pessoas dizem que falo alto ou baixo demais',
      'As pessoas dizem que fui grossa ou grosso, mesmo sem essa intenção', 'Repito palavras ou frases que ouvi em filmes, vídeos ou músicas', 'Fico sem conseguir falar em momentos de muita tensão', 'Tenho dificuldade para conversar por telefone', 'Prefiro escrever em vez de falar',
      'Tenho dificuldade para explicar o que estou sentindo', 'Tenho dificuldade para entender expressões do rosto', '-Entendo o que a pessoa quer dizer mesmo quando ela não fala tudo', '-Percebo pelo tom de voz quando alguém está com raiva', 'Tenho dificuldade para conversar quando várias pessoas falam ao mesmo tempo'] },
    { nome: 'Interesses e rotina', desc: 'Planos, mudanças e assuntos preferidos.', frases: [
      'Gosto de fazer as coisas sempre na mesma ordem', 'Sinto irritação quando meus planos mudam de repente', 'Preciso saber com antecedência o que vai acontecer no dia', 'Uso o mesmo caminho para ir aos lugares', 'Como os mesmos alimentos quase todos os dias',
      'Pesquiso por muitas horas sobre um assunto de que gosto', 'Falo do meu assunto preferido sempre que posso', 'Percebo detalhes que outras pessoas não percebem', 'Percebo padrões em números, placas ou datas', 'Coleciono objetos ou informações sobre um tema',
      'Sinto incômodo quando alguém mexe nas minhas coisas', 'Tenho dificuldade para trocar de uma tarefa para outra', 'Tenho dificuldade para parar uma atividade que me interessa', 'Repito os mesmos filmes, músicas ou livros', 'Sinto ansiedade com mudanças em casa ou no trabalho',
      'Faço listas ou rotinas para me sentir melhor', '-Gosto de mudanças de última hora', '-Lido bem com dias sem planejamento', 'Sinto desconforto em viagens, por causa da mudança de rotina', 'Presto mais atenção nos detalhes do que no todo'] },
    { nome: 'Sentidos e corpo', desc: 'Sons, luzes, toques e movimentos.', frases: [
      'Sinto incômodo com sons comuns, como talheres, latidos ou secador', 'Sinto incômodo com luzes fortes', 'Sinto incômodo com cheiros que os outros quase não percebem', 'Sinto incômodo com etiquetas e tecidos de roupa', 'Evito alimentos por causa da textura',
      'Sinto incômodo quando alguém encosta em mim sem avisar', 'Preciso sair de lugares com muito barulho', 'Tenho dificuldade para ouvir uma pessoa quando há outros sons', 'Uso fones ou protetores para diminuir o barulho', 'Balanço o corpo, as pernas ou as mãos para me acalmar',
      'Mexo em objetos com os dedos para me acalmar', 'Demoro para perceber que estou com fome ou sede', 'Demoro para perceber frio, calor ou dor', 'Esbarro em móveis ou derrubo objetos', 'As pessoas dizem que meu jeito de andar ou de me mexer é diferente',
      'Sinto vontade de tocar ou cheirar certos objetos', 'Sinto muito cansaço depois de ir a shoppings, mercados ou festas', 'Choro ou fico sem reação quando há estímulos demais', '-Sinto conforto em lugares cheios e barulhentos', 'Percebo sons baixos que os outros não percebem'] },
    { nome: 'Esforço para se adaptar', desc: 'O que você faz para parecer igual aos outros.', frases: [
      'Ensaio na cabeça o que vou dizer antes de falar', 'Observo outras pessoas para aprender como agir', 'Copio gestos ou expressões de outras pessoas', 'Copio o jeito de falar de personagens ou de pessoas que conheço', 'Faço contato visual mesmo sentindo desconforto',
      'Penso na expressão que meu rosto deve ter durante a conversa', 'Controlo meus movimentos para ninguém notar', 'Escondo meus interesses para não parecer diferente', 'Sinto que estou representando um papel perto de outras pessoas', 'Preparo assuntos antes de encontrar alguém',
      'Lembro de toda a conversa depois que ela termina, para ver se errei', 'Finjo que entendi uma piada', 'Finjo interesse em conversas por educação', 'Preciso ficar sem companhia depois de me esforçar em público', 'Sinto que as pessoas não sabem como eu sou de verdade',
      'Mudo meu jeito de ser conforme o lugar', 'Uso frases prontas para conversar', 'Evito falar da minha rotina para não parecer diferente', '-Sinto que posso agir do meu jeito perto de outras pessoas', 'Sinto cansaço por tentar parecer igual aos outros'] }
  ],
  resultado: [
    { t: 'Poucos sinais de autismo', p: 'Você marcou poucos sinais de autismo. Se a dúvida continuar, você ainda pode conversar com um profissional.' },
    { t: 'Alguns sinais de autismo', p: 'Você marcou alguns sinais de autismo. Observe em quais situações eles aparecem e se atrapalham o seu dia.' },
    { t: 'Vários sinais de autismo', p: 'Você marcou vários sinais de autismo. Vale conversar com um profissional que atenda adultos.' },
    { t: 'Muitos sinais de autismo', p: 'Você marcou muitos sinais de autismo. Recomendamos procurar um profissional que atenda adultos.' }
  ],
  leituras: [
    { n: ['Conviver com pessoas parece ser fácil para você na maior parte do tempo.', 'Algumas situações sociais são difíceis para você, como grupos ou primeiras conversas.', 'Conviver com pessoas exige muito esforço seu. Grupos, conversas e amizades podem cansar.'], d: 'Depois de um encontro longo, reserve um tempo de descanso em silêncio.' },
    { n: ['Você costuma entender ironias, indiretas e mudanças de assunto.', 'Você entende bem o que é dito com clareza. Ironias e indiretas podem confundir.', 'Você precisa de frases claras e diretas. Ironias, indiretas e várias vozes juntas atrapalham.'], d: 'Quando tiver dúvida, pergunte: "isso é brincadeira ou é sério?".' },
    { n: ['Mudanças na rotina costumam incomodar pouco.', 'Você prefere saber o que vai acontecer. Mudanças de última hora incomodam.', 'Rotina e planejamento são muito importantes para você. Mudanças sem aviso podem desorganizar o dia.'], d: 'Deixe um horário livre por dia para imprevistos.' },
    { n: ['Sons, luzes e texturas costumam incomodar pouco.', 'Alguns sons, luzes ou tecidos incomodam você.', 'Sons, luzes, cheiros ou toques incomodam muito. Lugares cheios podem cansar.'], d: 'Leve protetor de ouvido ou fone para lugares barulhentos.' },
    { n: ['Você parece agir do seu jeito na maior parte do tempo.', 'Em algumas situações, você muda o seu jeito para se adaptar.', 'Você faz muito esforço para parecer igual aos outros. Esse esforço pode causar cansaço.'], d: 'Escolha uma pessoa de confiança com quem você possa agir sem se esforçar.' }
  ],
  passos: [
    { t: 'Marque uma consulta', p: 'Procure psicólogo, psiquiatra ou neurologista que atenda adultos autistas.' },
    { t: 'Leve este resumo, se quiser', p: 'Ele ajuda a lembrar das situações durante a consulta.' },
    { t: 'Anote exemplos', p: 'Escreva três situações da infância parecidas com o que você marcou.' },
    { t: 'Use o SUS, se precisar', p: 'Comece pela Unidade Básica de Saúde. O atendimento é gratuito.' }
  ]
});

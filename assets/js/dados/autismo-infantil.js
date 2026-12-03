CM.avaliacao({
  id: 'autismo-infantil',
  nome: 'Questionário de sinais de autismo em crianças',
  curto: 'Autismo em crianças',
  foto: 'infantil', alt: 'Pai e filho pequeno montando uma torre de blocos de madeira',
  publico: 'Para mães, pais e responsáveis por crianças de 2 a 6 anos.',
  resumo: 'Você responde sobre a criança: contato, fala, brincadeira, rotina e sentidos.',
  abertura: 'Você diz com que frequência algumas situações acontecem no dia a dia da criança. No fim, vê quantas você marcou como frequentes. Isso pode ajudar você a conversar com o pediatra.',
  instrucao: 'Com que frequência isso acontece?',
  antes: ['Pense nos últimos três meses.', 'Pense em como a criança é na maior parte do tempo.', 'Se a criança ainda fala pouco, considere gestos e olhares.'],
  prefixo: 'A criança ',
  exemplo: [1.08, .9, .96, 1.14, 1.0],
  dominios: [{ nome: 'Contato e comunicação', areas: [0, 1] }, { nome: 'Brincadeira, rotina e sentidos', areas: [2, 3, 4] }],
  refs: [
    { s: 'CDC', t: 'Sinais e sintomas do transtorno do espectro autista', c: 'Centros de Controle e Prevenção de Doenças dos Estados Unidos', u: 'https://www.cdc.gov/autism/signs-symptoms/index.html' },
    { s: 'M-CHAT-R/F', t: 'Teste de triagem de autismo para crianças pequenas', c: 'Robins, Fein e Barton, 2009', u: 'https://www.mchatscreen.com/mchat-rf/' },
    { s: 'SBP', t: 'Manual de triagem precoce para autismo', c: 'Sociedade Brasileira de Pediatria', u: 'https://www.sbp.com.br/fileadmin/user_upload/24331c-MO_Triagem_Perecoce_para_Autismo.pdf' }
  ],
  baseResumo: 'As cinco áreas seguem os sinais listados pelo CDC. O M-CHAT-R/F e o manual da SBP foram usados como referência de triagem.',
  limite: 'Crianças se desenvolvem em ritmos diferentes. O uso de informações do CDC não significa endosso; elas estão disponíveis de graça no site do órgão.',
  essencial: 'Se a criança parou de falar palavras ou de fazer algo que já fazia, procure o pediatra agora. Não espere o resultado deste teste.',
  areas: [
    { nome: 'Contato com as pessoas', desc: 'Olhar, responder e dividir momentos.', frases: [
      '-responde quando é chamada pelo nome', '-olha nos olhos durante a brincadeira', '-sorri de volta quando alguém sorri', '-mostra objetos que achou interessantes', '-traz brinquedos para brincar com você',
      '-percebe quando alguém está triste ou se machucou', '-procura outras crianças para brincar', '-entra em brincadeiras com outras crianças', '-gosta de colo, abraço ou carinho de quem conhece', 'parece não notar quando alguém chega ou sai',
      'prefere brincar sem companhia', 'evita olhar para o rosto das pessoas', 'usa a mão do adulto para pegar objetos, em vez de pedir', '-espera a vez em brincadeiras simples', '-imita o que outras pessoas fazem',
      '-procura você quando se machuca ou sente medo', '-olha para onde você aponta', 'fica distraída e não presta atenção nas pessoas em volta', '-divide brinquedos com a ajuda de um adulto', '-olha para você para ver a sua reação'] },
    { nome: 'Fala e gestos', desc: 'Apontar, falar e entender.', frases: [
      '-aponta para pedir algo', '-aponta para mostrar algo interessante', '-dá tchau com a mão', '-faz sim ou não com a cabeça', '-mostra no rosto alegria, surpresa ou raiva',
      '-entende pedidos simples, como "pegue a bola"', '-fala palavras ou frases esperadas para a idade', '-conta o que aconteceu com palavras ou gestos', '-responde a perguntas simples', '-faz perguntas',
      'repete palavras ou frases fora do contexto', 'repete falas de vídeos ou desenhos', 'fala com um tom de voz diferente, como cantado ou sem variação', 'troca "eu" por "você" ao falar de si', '-pede ajuda quando precisa',
      '-conversa sobre um assunto por alguns minutos', 'tem dificuldade para entender brincadeiras com palavras', 'faz sons repetidos sem querer comunicar algo', '-canta, dança ou faz gestos junto com músicas', 'chora ou grita em vez de mostrar o que quer'] },
    { nome: 'Brincadeira e imaginação', desc: 'Faz de conta, repetição e variedade.', frases: [
      '-brinca de faz de conta, como dar comida à boneca', '-finge ser outra pessoa ou um personagem', '-usa os brinquedos de formas variadas', '-inventa histórias na brincadeira', 'alinha brinquedos em fila',
      'separa objetos por cor, tamanho ou forma muitas vezes', 'fica incomodada quando alguém muda a ordem dos brinquedos', 'presta mais atenção em partes dos objetos, como as rodas', 'gira objetos muitas vezes', 'brinca sempre com a mesma coisa',
      'brinca sempre do mesmo jeito', 'assiste ao mesmo vídeo muitas vezes', 'abre e fecha portas ou gavetas muitas vezes', 'liga e desliga luzes ou botões muitas vezes', 'carrega o mesmo objeto para todo lugar',
      '-aceita novas brincadeiras', '-brinca com outras crianças seguindo regras simples', 'tem interesse muito forte por um só assunto', '-imita ações da casa, como varrer ou falar ao telefone', 'perde o interesse quando alguém entra na brincadeira'] },
    { nome: 'Rotina e mudanças', desc: 'Horários, novidades, sono e comida.', frases: [
      'fica irritada quando a rotina muda', 'precisa seguir a mesma ordem nas atividades do dia', 'quer fazer sempre o mesmo caminho', 'quer usar sempre a mesma roupa ou o mesmo copo', 'tem dificuldade para trocar de uma atividade para outra',
      'chora muito quando algo sai do planejado', 'demora para se acalmar depois de uma mudança', 'sente medo ou irritação em lugares novos', 'repete os mesmos gestos antes de dormir', 'aceita poucos alimentos',
      'recusa alimentos novos', 'tem dificuldade para dormir', 'acorda várias vezes à noite', '-aceita mudanças pequenas quando você avisa antes', '-se adapta bem a uma visita em casa',
      'fica irritada quando precisa parar uma brincadeira', 'faz a mesma pergunta muitas vezes', '-aceita ficar com outra pessoa conhecida', 'fica irritada quando objetos saem do lugar', '-aceita ir a lugares novos'] },
    { nome: 'Sentidos e movimento', desc: 'Sons, luzes, toques e corpo.', frases: [
      'tapa os ouvidos com sons comuns', 'fica irritada em lugares barulhentos', 'sente incômodo com luzes fortes', 'sente incômodo com etiquetas ou certos tecidos', 'recusa comida por causa da textura ou do cheiro',
      'evita sujar as mãos', 'evita ser tocada', 'cheira ou lambe objetos', 'olha por muito tempo para luzes ou objetos que giram', 'olha objetos pelo canto dos olhos',
      'balança as mãos quando está animada ou nervosa', 'balança o corpo para a frente e para trás', 'gira em volta de si mesma', 'anda na ponta dos pés', 'corre ou pula sem parar',
      'parece não sentir dor quando se machuca', 'não percebe perigos, como alturas ou carros', 'procura apertos fortes ou esbarrões', '-fica tranquila em lugares com muita gente', 'esbarra ou cai muitas vezes'] }
  ],
  resultado: [
    { t: 'Poucos sinais de autismo', p: 'Você marcou poucos sinais de autismo na criança. Se a sua dúvida continuar, converse com o pediatra.' },
    { t: 'Alguns sinais de autismo', p: 'Você marcou alguns sinais de autismo na criança. Conte ao pediatra na próxima consulta.' },
    { t: 'Vários sinais de autismo', p: 'Você marcou vários sinais de autismo na criança. Marque uma conversa com o pediatra.' },
    { t: 'Muitos sinais de autismo', p: 'Você marcou muitos sinais de autismo na criança. Marque uma conversa com o pediatra nas próximas semanas.' }
  ],
  leituras: [
    { n: ['A criança costuma olhar, responder e procurar as pessoas.', 'A criança procura as pessoas em alguns momentos. Em grupo pode ser mais difícil.', 'A criança procura pouco as pessoas. Isso não significa falta de carinho.'], d: 'Brinque por cinco minutos por dia com o que ela gosta, na altura dos olhos dela.' },
    { n: ['A criança usa gestos e palavras para se comunicar.', 'A criança se comunica, mas algumas situações são difíceis.', 'A criança tem dificuldade para mostrar o que quer com gestos ou palavras.'], d: 'Ofereça duas opções e espere dez segundos pela resposta.' },
    { n: ['A criança varia as brincadeiras e usa a imaginação.', 'A criança tem brincadeiras preferidas e aceita algumas novidades.', 'A criança repete muito as brincadeiras. O faz de conta aparece pouco.'], d: 'Entre na brincadeira dela e mude um detalhe de cada vez.' },
    { n: ['A criança costuma aceitar mudanças na rotina.', 'Algumas mudanças incomodam. Com aviso, costuma ser mais fácil.', 'Mudanças na rotina incomodam muito a criança.'], d: 'Avise a mudança antes, com uma frase curta ou um desenho.' },
    { n: ['Sons, luzes e toques costumam incomodar pouco.', 'Alguns sons, luzes ou tecidos incomodam a criança.', 'Sons, luzes ou toques incomodam muito. O corpo procura movimento para se acalmar.'], d: 'Reserve um canto tranquilo da casa, com pouca luz e pouco barulho.' }
  ],
  passos: [
    { t: 'Converse com o pediatra', p: 'Ele pode aplicar o teste oficial e indicar especialistas.' },
    { t: 'Leve este resumo, se quiser', p: 'Ele ajuda a lembrar das situações durante a consulta.' },
    { t: 'Entre 16 e 30 meses, faça o M-CHAT-R/F', p: 'É gratuito e está na Caderneta Digital da Criança, do Ministério da Saúde.' },
    { t: 'Use o SUS, se precisar', p: 'Comece pela Unidade Básica de Saúde. O atendimento é gratuito.' }
  ]
});

/* Termos de uso e política de privacidade.
   MINUTAS: dependem de revisão jurídica antes de qualquer uso com pessoas reais.
   Campos entre colchetes precisam ser preenchidos pela empresa. */
(function (CM) {
  'use strict';
  var AVISO = '<p class="lg-av"><strong>Minuta para revisão jurídica.</strong> Este texto ainda não vale como documento oficial. Os campos entre colchetes precisam ser preenchidos pela empresa.</p>';
  function pagina(titulo, secoes) {
    return CM.cabMinimo('<a class="link" href="#/">Página inicial</a>') + '<main id="conteudo" class="lg"><div class="miolo lg-m"><h1>' + titulo + '</h1>' + AVISO +
      secoes.map(function (s) { return '<section><h2>' + s[0] + '</h2>' + s[1].map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</section>'; }).join('') +
      '<p class="lg-d">Versão de [data]. Protótipo para validação interna.</p></div></main>' + CM.rodape();
  }

  CM.telas.termos = function () {
    return { titulo: 'Termos de uso', html: pagina('Termos de uso', [
      ['Quem somos', ['[Razão social], CNPJ [número], [endereço completo], e-mail [e-mail de atendimento]. Respondemos pelo canal de atendimento em até 5 dias.']],
      ['O que este site faz', ['O site oferece questionários on-line sobre situações do dia a dia. No fim, mostra com que frequência você marcou cada situação.', '<strong>O site não faz diagnóstico, avaliação psicológica, laudo nem relatório psicológico.</strong> O resultado não diz se você tem ou não uma condição de saúde e não substitui a consulta com um profissional de saúde.', 'As frases dos questionários foram escritas pela Concept Mind a partir de escalas científicas citadas em cada questionário. Elas não são as escalas oficiais e não passaram por validação científica. Por isso, o resultado não tem nota de corte nem classificação.']],
      ['Quem pode usar', ['Os questionários de adultos são para pessoas com 18 anos ou mais.', 'O questionário sobre crianças só pode ser respondido pela mãe, pelo pai ou por responsável legal. Não escreva o nome da criança.']],
      ['Em caso de crise', ['O site não atende emergências. Se você precisar conversar agora, ligue 188 (CVV, 24 horas, gratuito). Em emergência, ligue 192 (SAMU).']],
      ['Pagamento', ['[Só se houver cobrança, depois de parecer jurídico.] Antes de pagar, você vê o que está comprando, o preço e a forma de pagamento. Você pode desistir em até 7 dias e receber o valor de volta pelo mesmo meio de pagamento (Código de Defesa do Consumidor, art. 49, e Decreto 7.962/2013).']],
      ['Créditos', ['As referências científicas usadas como base estão listadas em cada questionário, com autores e links. O uso dessas referências não significa aprovação dos autores ou das instituições.']],
      ['Responsável técnico', ['[Nome do psicólogo ou médico responsável e número do registro no conselho, se houver.]']]
    ]) };
  };

  CM.telas.privacidade = function () {
    return { titulo: 'Política de privacidade', html: pagina('Política de privacidade', [
      ['Quem cuida dos seus dados', ['Controladora: [razão social], CNPJ [número]. Encarregado de dados: [nome], e-mail [e-mail do encarregado].']],
      ['O que fica só no seu navegador', ['As suas respostas e as contagens do resumo ficam guardadas só nesta aba do navegador. Elas somem quando você fecha a aba. A Concept Mind não recebe as suas respostas.']],
      ['O que a Concept Mind recebe', ['Se você autorizar no fim do questionário: o seu nome, o seu e-mail e qual questionário você respondeu.', 'Mesmo sem as respostas, saber qual questionário você respondeu pode revelar informação sobre saúde. Por isso, a lei trata esse dado como sensível (Lei Geral de Proteção de Dados, art. 5º, II).']],
      ['Para que usamos', ['Para falar com você sobre o resumo das suas respostas. Não usamos esses dados para anúncios, não vendemos e não compartilhamos com outras empresas para obter vantagem econômica (LGPD, art. 11, §4º).']],
      ['Base legal', ['O seu consentimento, dado de forma específica e destacada no fim do questionário (LGPD, art. 11, I). No questionário sobre crianças, o consentimento é dado pela mãe, pelo pai ou pelo responsável legal (LGPD, art. 14).']],
      ['Quem mais tem acesso', ['[Lista de operadores e o que cada um recebe: hospedagem do site, planilha Google, serviço de e-mail e, se houver, meio de pagamento.] O meio de pagamento não recebe o nome do questionário nem o resultado.']],
      ['Por quanto tempo guardamos', ['[Prazo de guarda a definir.] Depois disso, os dados são apagados. Registros de acesso ao site são guardados por 6 meses, como pede o Marco Civil da Internet (art. 15).']],
      ['Os seus direitos', ['Você pode pedir para ver, corrigir ou apagar os seus dados e pode retirar a sua autorização a qualquer momento, pelo e-mail [e-mail do encarregado] (LGPD, art. 18).']],
      ['Segurança', ['A planilha tem acesso restrito à equipe que precisa dela. Em caso de incidente de segurança, avisamos a Autoridade Nacional de Proteção de Dados e as pessoas afetadas (LGPD, art. 48).']]
    ]) };
  };
})(window.CM);

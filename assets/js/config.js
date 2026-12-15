/* Conexão com a planilha "Concept Mind | Leads".
   Cole em url o endereço do app da Web do Apps Script (termina em /exec).
   Vazio: o site funciona normalmente e não envia nada.
   Passo a passo: integracao/LEIA-ME.md */
window.CM = window.CM || {};
/* Dados da empresa e da responsável técnica (rodapé, consentimento e página do teste).
   Vazio: aparece entre colchetes no site. */
window.CM.empresa = { nome: '', cnpj: '', rt: '', crp: '', email: '' };
window.CM.conexao = {
  url: 'https://script.google.com/macros/s/AKfycbyJVaDpFmpUlayj-3TM7tUs62HDRu_84uV6Jrnglq_coY89SiE8eRr2L96oigKHSiSOoA/exec',
  ambiente: 'Teste interno'
};

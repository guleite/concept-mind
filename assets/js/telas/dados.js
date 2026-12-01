/* Antes de começar: nome, e-mail e autorização */
(function (CM) {
  'use strict';
  var VERSAO = '2026-12-01', ERROS = { nome: 'Escreva o seu nome.', email: 'Escreva um e-mail válido. Exemplo: nome@exemplo.com', aceite: 'Para continuar, marque esta autorização.' };
  CM.telas.dados = function (ctx) {
    var av = ctx.av, inf = av.id === 'autismo-infantil', c = CM.contato() || {}, teste = CM.conexao.ambiente === 'Teste interno';
    var larga = window.matchMedia('(min-width: 761px) and (min-height: 860px)').matches;
    function campo(id, rot, tipo, auto, val) {
      return '<div class="dd-c"><label for="dd-' + id + '">' + rot + '</label><input id="dd-' + id + '" name="' + id + '" type="' + tipo + '" autocomplete="' + auto + '" maxlength="' + (id === 'nome' ? 80 : 120) + '" value="' + CM.esc(val || '') + '" aria-describedby="er-' + id + '"><p class="dd-e" id="er-' + id + '" hidden></p></div>';
    }
    function marca(id, txt) {
      return '<div class="dd-k"><label class="dd-m"><input type="checkbox" name="' + id + '"' + (id === 'aceite' ? ' aria-describedby="er-aceite"' : '') + '><span class="dd-p">' + CM.pedrinha(id === 'aceite' ? 1.4 : 3) + '</span><span>' + txt + '</span></label>' + (id === 'aceite' ? '<p class="dd-e" id="er-aceite" hidden></p>' : '') + '</div>';
    }
    var html = '<div class="qz"><header class="qz-cab"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a><p class="qz-nome">' + av.nome + '</p><div class="cab-dir">' + CM.botaoCalmo() + '<a class="link" href="#/teste/' + av.id + '">Voltar</a></div></header>' +
      '<main id="conteudo" class="qz-m">' + CM.refsCaixa(av, larga, true) +
      '<form class="dd" novalidate><h1>Antes de começar</h1>' +
      '<p class="dd-t">' + (inf ? 'Escreva o seu nome e o seu e-mail. Não escreva o nome da criança.' : 'Escreva o seu nome e o seu e-mail.') + ' Depois começam as 100 perguntas.</p>' +
      (teste ? '<p class="dd-av"><strong>Teste interno.</strong> Use nome e <span style="white-space:nowrap">e-mail</span> fictícios.</p>' : '') +
      '<div class="dd-g">' + campo('nome', 'Nome', 'text', 'name', c.nome) + campo('email', 'E-mail', 'email', 'email', c.email) + '</div>' +
      '<div class="dd-x" aria-hidden="true"><label>Não preencha<input type="text" name="site" tabindex="-1" autocomplete="off"></label></div>' +
      marca('aceite', 'Autorizo a Concept Mind a guardar o meu nome, o meu e-mail, quais testes eu fiz e até que etapa eu fui.') +
      marca('mensagens', 'Quero receber mensagens sobre o relatório. (Opcional)') +
      '<button type="submit" class="btn btn-g">Começar as perguntas</button>' +
      '<p class="dd-n">Estes dados ficam em uma planilha privada da Concept Mind. <strong>As suas respostas e o seu resultado não vão para a planilha.</strong></p></form></main></div>';
    return {
      html: html, titulo: 'Antes de começar, ' + av.nome,
      ligar: function (app) {
        var f = CM.$('.dd', app);
        function erro(id, ver) {
          var p = CM.$('#er-' + id, f), i = f.elements[id]; p.hidden = !ver; p.textContent = ver ? ERROS[id] : '';
          if (ver) { i.setAttribute('aria-invalid', 'true'); } else { i.removeAttribute('aria-invalid'); }
        }
        function checar() {
          return { nome: f.elements.nome.value.trim().length < 2, email: !CM.emailValido(f.elements.email.value.trim()), aceite: !f.elements.aceite.checked };
        }
        /* o erro some assim que a pessoa corrige; nunca aparece enquanto ela digita */
        f.addEventListener('input', function (e) { var n = e.target.name, p = CM.$('#er-' + n, f); if (p && !p.hidden && !checar()[n]) { erro(n, false); } });
        f.addEventListener('submit', function (e) {
          e.preventDefault(); if (f.elements.site.value) { return; }
          var r = checar(), ruins = Object.keys(r).filter(function (k) { erro(k, r[k]); return r[k]; });
          if (ruins.length) { f.elements[ruins[0]].focus(); CM.avisar(ruins.map(function (k) { return ERROS[k]; }).join(' ')); return; }
          CM.contato({ nome: f.elements.nome.value.trim().replace(/\s+/g, ' '), email: f.elements.email.value.trim().toLowerCase(), aceite: new Date().toISOString(), versao: VERSAO, mensagens: f.elements.mensagens.checked });
          CM.etapa(av.id, 'iniciou'); CM.irPara('#/teste/' + av.id + '/perguntas');
        });
      }
    };
  };
})(window.CM);

/* Depois das 100 perguntas, antes do valor: nome, e-mail e autorização */
(function (CM) {
  'use strict';
  var ERROS = { nome: 'Escreva o seu nome.', email: 'Escreva um e-mail válido. Exemplo: nome@exemplo.com', aceite: 'Para continuar, marque esta autorização.', responsavel: 'Este teste só pode ser respondido pelo responsável legal.' };
  CM.telas.dados = function (ctx) {
    var av = ctx.av, inf = av.id === 'autismo-infantil', c = CM.contato() || {}, teste = CM.conexao.ambiente === 'Teste interno';
    function campo(id, rot, tipo, auto, val) {
      return '<div class="dd-c"><label for="dd-' + id + '">' + rot + '</label><input id="dd-' + id + '" name="' + id + '" type="' + tipo + '" autocomplete="' + auto + '" maxlength="' + (id === 'nome' ? 80 : 120) + '" value="' + CM.esc(val || '') + '" aria-describedby="er-' + id + '"><p class="dd-e" id="er-' + id + '" hidden></p></div>';
    }
    function marca(id, txt) {
      return '<div class="dd-k"><label class="dd-m"><input type="checkbox" name="' + id + '"' + ' aria-describedby="er-' + id + '"' + '><span class="dd-p">' + CM.pedrinha(id === 'aceite' ? 1.4 : 3) + '</span><span>' + txt + '</span></label>' + '<p class="dd-e" id="er-' + id + '" hidden></p>' + '</div>';
    }
    var html = '<div class="qz"><header class="qz-cab"><a class="marca" href="#/" aria-label="Concept Mind, página inicial">' + CM.logo() + '</a><p class="qz-nome">' + av.nome + '</p><div class="cab-dir">' + CM.botaoCalmo() + '<a class="link" href="#/teste/' + av.id + '/perguntas">Voltar</a></div></header>' +
      '<main id="conteudo" class="qz-m">' +
      '<form class="dd" novalidate><h1>Você terminou as perguntas</h1>' +
      '<p class="dd-t">' + 'Agora escreva o seu nome e o seu e-mail.' + (inf ? ' Não escreva o nome da criança.' : '') + '</p>' +
      (teste ? '<p class="dd-av"><strong>Teste interno.</strong> Use nome e <span style="white-space:nowrap">e-mail</span> fictícios.</p>' : '') +
      '<div class="dd-g">' + campo('nome', 'Nome', 'text', 'name', c.nome) + campo('email', 'E-mail', 'email', 'email', c.email) + '</div>' +
      '<div class="dd-x" aria-hidden="true"><label>Não preencha<input type="text" name="site" tabindex="-1" autocomplete="off"></label></div>' +
      (inf ? marca('responsavel', 'Sou mãe, pai ou responsável legal pela criança.') : '') +
      marca('aceite', 'Autorizo a Concept Mind a guardar o meu nome, o meu e-mail e qual teste eu respondi, para falar comigo sobre o resumo. Sei que posso pedir para apagar esses dados.') +
      '<button type="submit" class="btn btn-g">Continuar</button>' +
      '<p class="dd-n">Estes dados ficam em uma planilha privada da Concept Mind. <strong>As suas respostas e as contagens não vão para a planilha.</strong> <a href="#/privacidade" target="_blank">Política de privacidade</a></p></form></main></div>';
    return {
      html: html, titulo: 'Você terminou as perguntas, ' + av.nome,
      ligar: function (app) {
        var f = CM.$('.dd', app);
        function erro(id, ver) {
          var p = CM.$('#er-' + id, f), i = f.elements[id]; p.hidden = !ver; p.textContent = ver ? ERROS[id] : '';
          if (ver) { i.setAttribute('aria-invalid', 'true'); } else { i.removeAttribute('aria-invalid'); }
        }
        function checar() {
          var r = { nome: f.elements.nome.value.trim().length < 2, email: !CM.emailValido(f.elements.email.value.trim()) };
          if (inf) { r.responsavel = !f.elements.responsavel.checked; }
          r.aceite = !f.elements.aceite.checked; return r;
        }
        /* o erro some assim que a pessoa corrige; nunca aparece enquanto ela digita */
        f.addEventListener('input', function (e) { var n = e.target.name, p = CM.$('#er-' + n, f); if (p && !p.hidden && !checar()[n]) { erro(n, false); } });
        f.addEventListener('submit', function (e) {
          e.preventDefault(); if (f.elements.site.value) { return; }
          var r = checar(), ruins = Object.keys(r).filter(function (k) { erro(k, r[k]); return r[k]; });
          if (ruins.length) { f.elements[ruins[0]].focus(); CM.avisar(ruins.map(function (k) { return ERROS[k]; }).join(' ')); return; }
          CM.contato({ nome: f.elements.nome.value.trim().replace(/\s+/g, ' '), email: f.elements.email.value.trim().toLowerCase(), aceite: new Date().toISOString() });
          CM.sessao(av.id).lead = true; CM.sessao(av.id).responsavel = inf; CM.salvar(av.id); CM.enviarLead(av); CM.irPara('#/teste/' + av.id + '/analise');
        });
      }
    };
  };
})(window.CM);

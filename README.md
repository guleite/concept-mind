# Concept Mind

Protótipo de site com testes de rastreamento e autoconhecimento. Para apresentação e validação interna.

HTML, CSS e JavaScript, sem build: abra `index.html`. Pagamentos são simulados.

## Testes científicos (especificação "testes validados para adultos", v1)

PHQ-9, GAD-7, DASS-21, CBI, SAS-SV e IPIP-50. Cada teste é uma configuração em
`assets/js/validados/` (itens, opções com pontos, correção, faixas e textos do documento da
responsável técnica). O motor fica em `assets/js/validados/motor.js` e as telas em
`assets/js/telas/validados.js`.

Casos de teste do documento (seções 6 e 12 de cada aba):

    node testes/casos-validados.js

Dados da empresa e da responsável técnica: `assets/js/config.js` (`CM.empresa`). Enquanto
estiverem vazios, aparecem entre colchetes no site.

## Questionários em análise

Autismo em adultos, autismo infantil e TDAH (`assets/js/dados/`). As frases foram escritas
pela equipe e não passaram por validação clínica. Os testes não dão diagnóstico.

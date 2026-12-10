/* =========================================================
   pages / paracauari-apresentacao — Textos só desta página.

   A página é não listada e só em português: os textos dela
   ficam fora do dictionary.js (que todas as páginas carregam)
   e o inglês é desligado aqui, para o tradutor cair no pt.
   Carregar depois do dictionary.js e antes do translator.js.
   ========================================================= */
window.WA = window.WA || {};

(function () {
  'use strict';

  const dictionaries = window.WA.dictionaries;
  if (!dictionaries) return;

  dictionaries.pt['pres.doc.title'] = 'Paracauari — Apresentação do aplicativo · Wendel Alves';
  dictionaries.pt['pres.doc.desc'] = 'Apresentação do Paracauari (Guia do Marajó): funcionalidades, resultados e responsável técnico.';

  delete dictionaries.en;
})();

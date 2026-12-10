// Pages à une seule adresse (rejoindre, paiement) : texte en français ou en
// anglais selon les langues du navigateur, anglais à défaut. Chargé dans
// <head>, avant le premier affichage ; sans JavaScript, la page reste en
// français. data-title-en : titre anglais de la page.
(function () {
  var languages = navigator.languages || [navigator.language || 'en'];
  for (var i = 0; i < languages.length; i++) {
    var code = languages[i].slice(0, 2).toLowerCase();
    if (code === 'fr') return;
    if (code === 'en') break;
  }
  document.documentElement.lang = 'en';
  document.title = document.currentScript.dataset.titleEn;
})();

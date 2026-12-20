// « À propos » : d'où viennent les rangs et les images, ce que le site sait de ses visiteurs, à qui écrire.
// Les erreurs et les demandes de retrait passent par GitHub (choix de Nabil) : pas d'adresse personnelle affichée.
const CONTACT = 'https://github.com/nabsh/mixture/issues';
const PROPOS = {
  fr: [['Le classement', 'Chaque média publie ses meilleurs albums de l’année. Le premier d’un top 50 reçoit 50 points, le deuxième 49, et ainsi de suite ; on additionne. Au-delà de la cinquantième place, un album ne reçoit rien. Les magazines spécialisés ne comptent que dans leur genre.'],
    ['Les médias', 'Les citations sont courtes, signées, et mènent à la page d’origine. Mixture n’est lié à aucun des médias ni des services d’écoute cités, et ne touche rien sur les liens.'],
    ['Les pochettes', 'Elles appartiennent à leurs ayants droit et servent ici à reconnaître les disques. Elles proviennent de <a href="https://coverartarchive.org/" target="_blank" rel="noopener">Cover Art Archive</a>. Toute demande de retrait sera suivie.'],
    ['Vos données', 'Pas de cookie, pas de compte, pas de publicité. Les albums mis de côté restent dans votre navigateur. Les polices viennent de Google Fonts et les drapeaux de jsDelivr, qui reçoivent donc votre adresse IP.'],
    ['Citer Mixture', 'Avec plaisir : donnez le nom du site et un lien. En revanche, pas de copie du classement ni de collecte automatique, en particulier pour alimenter une intelligence artificielle, sans accord écrit.']],
  en: [['The ranking', 'Each publication names its best albums of the year. The first in a top 50 gets 50 points, the second 49, and so on; we add them up. Below fiftieth place, an album gets nothing. Specialist magazines only count within their genre.'],
    ['The publications', 'Quotes are short, credited, and link to the original page. Mixture is not affiliated with any of the publications or listening services named here, and earns nothing from the links.'],
    ['The covers', 'They belong to their rights holders and are used here to identify the records. They come from the <a href="https://coverartarchive.org/" target="_blank" rel="noopener">Cover Art Archive</a>. Any removal request will be honoured.'],
    ['Your data', 'No cookies, no account, no ads. The albums you set aside stay in your browser. Fonts come from Google Fonts and flags from jsDelivr, which therefore receive your IP address.'],
    ['Citing Mixture', 'Please do: give the site’s name and a link. But no copying of the ranking and no automated collection, especially to feed artificial intelligence, without written permission.']],
}[LANGUE];
const MESURE = { fr: ' Les visites sont comptées avec GoatCounter, sans cookie : des totaux par page, pays et navigateur, jamais une personne suivie.', en: ' Visits are counted with GoatCounter, without cookies: totals by page, country and browser, never an individual followed.' }[LANGUE];
const ECRIRE = { fr: ['Une erreur, un retrait, une idée :', 'écrivez-nous sur GitHub'], en: ['A mistake, a removal, an idea:', 'write to us on GitHub'] }[LANGUE];

function suivreApropos() {
  const d = $('apropos');
  if (ici() !== '#apropos') { if (d.open) d.close(); return; }
  d.innerHTML = `<div class="barre"><button class="fermer">${M.retour}</button></div><div class="fcorps"><h2 id="apropos-titre">${T.cond}</h2>
    ${PROPOS.map(([titre, texte], i) => `<h3>${titre}</h3><p>${texte}${i === 3 && COMPTEUR ? MESURE : ''}</p>`).join('')}
    <p>${ECRIRE[0]} <a href="${CONTACT}" ${dehors}>${ECRIRE[1]}</a>.</p></div>`;
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
$('apropos').addEventListener('close', () => { if (ici() === '#apropos') quitter(); });
$('apropos').addEventListener('click', x => { if (x.target === $('apropos') || x.target.closest('.fermer')) $('apropos').close(); });
addEventListener('hashchange', suivreApropos);
suivreApropos();

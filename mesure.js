// La mesure d'audience, avec GoatCounter : sans cookie, et seulement des totaux, jamais une personne suivie.
// Le compte : nabsh.goatcounter.com. Vider COMPTEUR suffit pour ne plus rien charger ni envoyer.
// GoatCounter ne compte pas les visites faites depuis localhost.
const COMPTEUR = 'nabsh';

const attente = []; // ce qui arrive avant que le compteur soit chargé
function compter(path, title, event = false) {
  if (!COMPTEUR) return;
  if (window.goatcounter?.count) window.goatcounter.count({ path, title, event });
  else attente.push([path, title, event]);
}
if (COMPTEUR) {
  window.goatcounter = { no_onload: true }; // on compte nous-mêmes, pour que chaque album ait sa ligne
  const s = Object.assign(document.createElement('script'), { async: true, src: 'https://gc.zgo.at/count.js' });
  s.dataset.goatcounter = `https://${COMPTEUR}.goatcounter.com/count`;
  s.onload = () => attente.splice(0).forEach(x => compter(...x));
  document.head.append(s);
}

// Les pages vues : l'accueil, la fiche d'un album, une liste. Le contenu d'une liste reçue n'est pas envoyé.
function compterPage() {
  const h = decodeURIComponent(ici().slice(1)), album = h.match(/^album\/(.+)/), a = album && tousAlbums.find(x => x.u === album[1]);
  if (a) compter(`/${LANGUE}/album/${a.u}`, `${a.a}, ${a.t}`);
  else if (/^liste/.test(h)) compter(`/${LANGUE}/${h.includes('=') ? 'liste-recue' : 'liste'}`, 'Liste');
  else if (h === 'apropos') compter(`/${LANGUE}/apropos`, 'À propos');
  else if (!h) compter(`/${LANGUE}/`, 'Accueil');
}
addEventListener('hashchange', compterPage);
compterPage();

// Les gestes : un genre, un média, une année, un départ vers un média ou un service d'écoute, un album mis de côté.
document.addEventListener('click', x => {
  const b = x.target.closest('button, a[target=_blank], a[data-service]'); if (!b) return;
  const { g, m, an } = b.dataset;
  if (g) compter(`genre/${g}`, TEXTES.fr.f[g], true);
  else if (m && +m >= 0) compter(`media/${S[+m].n}`, `Top affiché : ${S[+m].n}`, true);
  else if (an) compter(`annee/${an}`, `Année ${an}`, true);
  else if (b.dataset.cote) compter('mettre-de-cote', 'Album mis de côté ou retiré', true);
  else if (b.dataset.envoi) compter(`envoi/${b.dataset.envoi}`, 'Liste envoyée', true);
  else if (b.id === 'loupe') compter('recherche', 'Recherche ouverte', true);
  else if (b.dataset.service) compter(`ecouter/${b.dataset.service}`, `Vers ${b.dataset.service}`, true);
  else if (b.href) compter(`sortie/${new URL(b.href).hostname.replace(/^www\./, '')}`, 'Vers un autre site', true);
}, true); // avant que la page ne redessine le bouton cliqué

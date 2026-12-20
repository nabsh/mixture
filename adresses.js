// Le vrai site seulement (étape 18) : chaque album, chaque année et « À propos » ont une vraie adresse, /mixture/album/…/,
// qu'on peut partager et que les moteurs de recherche connaissent. La maquette, elle, se contente de #album/….
// À l'intérieur du site, les liens gardent leur forme courte (#album/…) : ce fichier les traduit au moment du clic.
const RACINE = '/mixture/', chezMoi = l => l === 'en' ? RACINE + 'en/' : RACINE;
const PROPOSE = { fr: 'a-propos/', en: 'about/' };
const accueilAnnee = (l, n) => chezMoi(l) + (n === derniereAnnee ? '' : n + '/');
const titreAccueil = () => (LANGUE === 'en' ? 'Mixture, the best albums of ' : 'Mixture, les meilleurs albums de ') + annee;

// Où sommes-nous ? Une adresse courte (#…) l'emporte ; sinon on lit le chemin.
ici = () => {
  if (location.hash) return location.hash;
  const p = decodeURIComponent(location.pathname), album = p.match(/\/album\/([^/]+)/);
  return album ? '#album/' + album[1] : /\/(a-propos|about)\//.test(p) ? '#apropos' : '';
};
// L'adresse réelle d'un lien court, dans une langue.
function reelle(court, l) {
  const album = court.match(/^#album\/(.+)/);
  return album ? `${chezMoi(l)}album/${encodeURIComponent(decodeURIComponent(album[1]))}/` : court === '#apropos' ? chezMoi(l) + PROPOSE[l] : accueilAnnee(l, annee) + (court.startsWith('#liste') ? court : '');
}
accueilDe = () => chezMoi(LANGUE);
quitter = () => { history.replaceState(0, '', accueilAnnee(LANGUE, annee)); aJour(); };
depart = (location.pathname.match(/\/(20\d\d)\//) || [])[1] || derniereAnnee;

// Le titre de l'onglet et le lien vers l'autre langue suivent la page affichée.
function aJour() {
  const c = ici(), u = (c.match(/^#album\/(.+)/) || [])[1], a = u && tousAlbums.find(x => x.u === decodeURIComponent(u));
  document.title = a ? `${a.a}, ${a.t} | Mixture` : c === '#apropos' ? `${T.cond} | Mixture` : titreAccueil();
  document.querySelectorAll('.langue a').forEach(x => { x.href = reelle(c, x.getAttribute('lang') || LANGUE); });
}
const suivre = () => dispatchEvent(new HashChangeEvent('hashchange'));
// Un clic sur un lien court. Avec Ctrl ou Maj, le navigateur ouvre l'onglet lui-même.
document.addEventListener('click', x => {
  const a = x.target.closest('a[href^="#"]');
  if (!a || x.ctrlKey || x.metaKey || x.shiftKey || x.altKey) return;
  x.preventDefault();
  const court = a.getAttribute('href');
  history.pushState(0, '', reelle(court, LANGUE));
  suivre();
  if (court === '#') scrollTo(0, 0);
});
addEventListener('popstate', suivre);
addEventListener('hashchange', () => {
  // Un ancien lien #album/… ou une adresse courte tapée à la main prend sa vraie forme.
  if (/^#(album|apropos)/.test(location.hash)) history.replaceState(0, '', reelle(location.hash, LANGUE));
  aJour();
});
// Changer d'année change l'adresse, sans recharger la page. (page.js, chargé ensuite, a déjà changé « annee » quand ceci s'exécute.)
document.addEventListener('click', x => { if (x.target.closest('[data-an]')) setTimeout(quitter); });
// Au premier affichage, une fois les autres fichiers chargés.
addEventListener('DOMContentLoaded', () => { if (/^#(album|apropos)/.test(location.hash)) history.replaceState(0, '', reelle(location.hash, LANGUE)); aJour(); });

// La fiche d'un album : le boîtier s'ouvre, le disque sort, et les médias qui l'ont choisi prennent la parole.
// Chaque album a son adresse (#album/…), qu'on peut partager.
const ordinal = M.ordinal;
// « Si vous aimez… » : des artistes cités en comparaison par les critiques, ou écoutés par les mêmes personnes selon ListenBrainz.
// À défaut, « Dans le même style » : d'autres artistes de nos bacs (source « style »).
// Si l'artiste a lui-même un disque dans les bacs, son nom y mène ; sinon on choisit où l'écouter.
const parArtiste = new Map([...tousAlbums].reverse().map(x => [x.a.toLowerCase(), x]));
const chevron = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 4 6 8.5 10.5 4" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
// Les services d'écoute, pour un album ou pour un artiste. Spotify reste en dernier et en petit.
const services = (texte, artiste) => {
  const q = encodeURIComponent(texte);
  return [['Deezer', `https://www.deezer.com/search/${q}${artiste ? '/artist' : ''}`], ['Qobuz', `https://www.qobuz.com/${M.qobuz}/search/${artiste ? 'artists' : 'albums'}/${q}`],
    ['Bandcamp', `https://bandcamp.com/search?item_type=${artiste ? 'b' : 'a'}&q=${q}`], ['SoundCloud', `https://soundcloud.com/search/${artiste ? 'people' : 'albums'}?q=${q}`], ['Spotify', `https://open.spotify.com/search/${q}/${artiste ? 'artists' : 'albums'}`]];
};
// Sur un téléphone, un lien sans nouvel onglet laisse l'app du service s'ouvrir, si elle est installée.
const telephone = matchMedia('(hover: none) and (pointer: coarse)').matches;
// Les liens directs vers l'album (étape 19), quand on les a ; sinon on garde la recherche.
// L'app Qobuz ne s'ouvre qu'avec open.qobuz.com ; sans l'app, cette adresse montre la page de l'album.
function liensDirects(a) {
  const { q, s, b } = a.e || {};
  return { Deezer: a.l, Bandcamp: b && `https://${b}`, Spotify: s && `https://open.spotify.com/album/${s}`,
    Qobuz: q && `https://open.qobuz.com/album/${q}` };
}
// Le logo de chaque service est rangé dans design/commun/logos/.
const LOGOS = { Deezer: 'deezer.png', Qobuz: 'qobuz.svg', Bandcamp: 'bandcamp.svg', SoundCloud: 'soundcloud.svg' };
const versService = ([nom, adresse]) => `<a href="${adresse}" data-service="${nom}" ${telephone ? 'rel="noopener"' : dehors}>${LOGOS[nom] ? `<img src="/mixture/commun/logos/${LOGOS[nom]}" alt="">` : ''}${nom}</a>`;
function siVousAimez(a) {
  if (!a.v || !a.v.length) return '';
  const noms = a.v.map(([n]) => {
    const x = parArtiste.get(n.toLowerCase());
    return x ? `<a href="#album/${x.u}" title="${e(M.sonDisque(n))}">${e(n)}</a>` : `<button data-ecouter="${e(n)}" aria-expanded="false">${e(n)}${chevron}</button>`;
  });
  const debut = noms.slice(0, -1).join(', '), qui = [...new Set(a.v.map(x => x[1]))], style = qui[0] === 'style';
  return `<div class="aimez">${style ? M.memeStyle : M.aimez} ${debut ? debut + T.et : ''}${noms[noms.length - 1]}<div class="ou" hidden></div>${style ? '' : `<small>${M.rapproche} ${qui.map(e).join(', ')}</small>`}</div>`;
}
function ficheAlbum(a) {
  const direct = liensDirects(a), ou = services(a.a + ' ' + a.t).map(([nom, recherche]) => [nom, direct[nom] || recherche]), spotify = ou.pop();
  const duGenre = a.f ? rayon(a.f).indexOf(a) + 1 : 0;
  // On parcourt les albums dans l'ordre affiché dans le bac.
  const l = classement().map(x => x.a), i = l.indexOf(a), avant = l[i - 1], apres = l[i + 1];
  const lien = (x, texte) => x ? `<a href="#album/${x.u}">${texte}</a>` : '<span></span>';
  // Un média qui a écrit sur l'album parle sur un post-it ; les autres sont nommés dessous. Personne n'apparaît deux fois.
  const rangDe = c => rangChez(a, S.indexOf(source(c[0])));
  const mots = [...a.q].sort((x, y) => rangDe(x) - rangDe(y)), aEcrit = mots.map(c => S.indexOf(source(c[0])));
  const autres = a.m.filter(m => !aEcrit.includes(m[0]));
  // Le disque prend les couleurs de la pochette : la même image, très agrandie et floutée.
  const encre = a.c ? `<img src="${a.c.replace(/^pochettes/, '/mixture/commun/pochettes')}" alt="">` : '';
  return `<div class="barre"><button class="fermer">${M.ranger}</button><span>${lien(avant, M.avant)}${lien(apres, M.apres)}</span></div>
  <div class="fcorps">
    <div class="ouvert"><div class="volet">${cd(a)}</div><div class="plateau"><div class="disque">${encre}<span><b>${e(a.a)}</b>${e(a.t)}</span></div></div></div>
    <h2 id="fiche-titre">${e(a.a)}</h2><p class="titre">${e(a.t)}</p>
    <p class="rangs">${[a.r && `${M.rang(`<b>${ordinal(a.r)}</b>`, annee)}, ${M.points(a.p)}`, duGenre && `${M.rang(`<b>${ordinal(duGenre)}</b>`, nomStyle(a))}${a.b ? `, ${M.avecSpecialises(total(a))}` : ''}`].filter(Boolean).join('<br>')}</p>
    ${siVousAimez(a)}
    <p class="decote">${boutonCote(a)}<a class="voir-liste" href="#liste" data-texte="${M.voirListe}" hidden></a></p>
    <div class="ecoute">${ou.map(versService).join('')}<small>${versService(spotify)}</small></div>
    <section class="voix"><h3>${M.choisiPar} ${a.m.length > 1 ? M.medias(a.m.length) : M.unMedia}</h3>
      ${a.q.length ? `<div class="mots">${mots.map(c => mot(a, c, ordinal(rangDe(c)))).join('')}</div>` : ''}
      ${autres.length ? `<ul>${autres.map(m => `<li><a href="${vers(S[m[0]], a)}" ${dehors}>${drapeau(S[m[0]])}<span>${e(S[m[0]].n)}</span><small>${ordinal(m[1])}</small>${fleche}</a></li>`).join('')}</ul>` : ''}</section>
  </div>`;
}
function suivreAdresse() {
  const u = (ici().match(/^#album\/(.+)/) || [])[1], d = $('fiche');
  // L'année affichée d'abord, puis les autres : une adresse envoyée ouvre la bonne année.
  const meme = x => x.u === decodeURIComponent(u), a = u && (A.find(meme) || tousAlbums.find(meme));
  if (a && anneeDe.get(a) !== annee) { changerAnnee(anneeDe.get(a)); dessiner(); }
  if (!a) { if (d.open) d.close(); return; }
  d.innerHTML = ficheAlbum(a);
  rafraichir();
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
// Fermer (bouton, touche Échap ou clic à côté) efface l'adresse sans bouger la page.
$('fiche').addEventListener('close', () => { if (/^#album/.test(ici())) quitter(); });
$('fiche').addEventListener('click', x => { if (x.target === $('fiche') || x.target.closest('.fermer')) $('fiche').close(); });
// Un artiste absent des bacs : son nom ouvre, ou referme, le choix du service.
$('fiche').addEventListener('click', x => {
  const b = x.target.closest('[data-ecouter]');
  if (!b) return;
  const ouvre = b.getAttribute('aria-expanded') === 'false', ou = $('fiche').querySelector('.ou');
  $('fiche').querySelectorAll('[data-ecouter]').forEach(n => n.setAttribute('aria-expanded', ouvre && n === b));
  ou.hidden = !ouvre;
  ou.innerHTML = `<span>${M.ecouter(e(b.dataset.ecouter))}</span>` + services(b.dataset.ecouter, true).map(versService).join('');
});
addEventListener('hashchange', suivreAdresse);
dessiner();
suivreAdresse();

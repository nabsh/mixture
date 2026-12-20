// Petits outils partagés par les trois versions.
const T = TEXTES[document.documentElement.lang], $ = i => document.getElementById(i);
// Une année par fichier (donnees-2025.js, donnees-2026.js...). Le site s'ouvre sur la plus récente qui a des albums.
// Les anciennes versions a, b et c n'ont qu'un seul jeu de données : DONNEES.
window.ANNEES ??= { [DONNEES.annee]: DONNEES };
const derniereAnnee = Object.keys(ANNEES).filter(n => ANNEES[n].albums.length).sort().pop();
let S, A; // les médias et les albums de l'année affichée
const ouvrirAnnee = n => { S = ANNEES[n].sources; A = ANNEES[n].albums; };
ouvrirAnnee(derniereAnnee);
const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const nomStyle = a => T.f[a.f] || T.style;

// Le boîtier CD vu de face, avec la copie locale de la pochette, ou un boîtier composé s'il n'y en a pas.
const cd = a => `<span class="cd"><span class="couv">${a.c
  ? `<img src="${a.c.replace(/^pochettes/, '/mixture/commun/pochettes')}" alt="${T === TEXTES.fr ? 'Pochette :' : 'Cover:'} ${e(a.a)}, ${e(a.t)}">`
  : `<span class="compo"><b>${e(a.a)}</b><i>${e(a.t)}</i></span>`}</span></span>`;

// Le post-it reprend la citation la plus courte, au mot près, et la signe du nom du média.
function postit(a) {
  if (!a.q.length) return '';
  const [media, texte] = [...a.q].sort((x, y) => x[1].length - y[1].length)[0];
  const s = S.find(x => x.n.toLowerCase() === media.toLowerCase());
  return `<span class="postit"><q>${e(texte)}</q><span class="sig"><img src="https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/${s.d}.svg" alt="${T.pays[s.d]}">${e(s.n)}</span></span>`;
}

// Une trame d'impression : des points de plus en plus petits. sens = 1 (dense en bas) ou -1 (dense en haut).
function trame(couleur, lignes, pas, sens = 1) {
  let points = '';
  for (let l = 0; l < lignes; l++) {
    const force = sens > 0 ? (l + 1) / lignes : 1 - l / lignes, r = (pas * .68 * Math.sqrt(force)).toFixed(2), y = (l + .5) * pas / 2;
    const x = l % 2 ? pas / 2 : 0;
    points += `<circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x + pas}" cy="${y}" r="${r}"/>`;
  }
  const h = lignes * pas / 2;
  return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${pas}" height="${h}"><g fill="${couleur}">${points}</g></svg>`)}")`;
}
// Une trame régulière, sans dégradé.
const points = (couleur, pas, r) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${pas}" height="${pas}"><g fill="${couleur}"><circle cx="${pas / 4}" cy="${pas / 4}" r="${r}"/><circle cx="${pas * .75}" cy="${pas * .75}" r="${r}"/></g></svg>`)}")`;
// Longueur de la citation la plus courte d'un album (0 s'il n'en a pas).
const longueur = a => a.q.length ? Math.min(...a.q.map(c => c[1].length)) : 0;
// Le grain de l'encre : de petits manques, comme sur un aplat riso.
const grain = `url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 -11 3.9"/></filter><rect width="260" height="260" filter="url(#g)" opacity=".28"/></svg>')}")`;
document.documentElement.style.setProperty('--grain', grain);

// Filtre par style : la version appelle filtres(dessiner), et dessiner reçoit la liste d'albums.
function filtres(dessiner, combien) {
  let choix = '';
  const maj = () => dessiner(A.filter(a => !choix || a.f === choix).slice(0, combien));
  $('styles').innerHTML = `<button data-f="" aria-pressed="true">${T.tous}</button>` + Object.entries(T.f).map(([c, n]) => `<button data-f="${c}" aria-pressed="false">${n}</button>`).join('');
  $('styles').onclick = x => {
    const b = x.target.closest('button'); if (!b) return;
    choix = b.dataset.f;
    for (const y of $('styles').children) y.setAttribute('aria-pressed', y === b);
    maj();
  };
  let largeur = innerWidth;
  addEventListener('resize', () => { if (innerWidth !== largeur) { largeur = innerWidth; maj(); } });
  maj();
}

// Textes communs : introduction du site d'origine et bas de page.
$('intro').innerHTML = T.intro(S.filter(s => !s.x)); // sans les magazines spécialisés, qui ne votent que dans leur rayon
// La date vient des données : elle change toute seule quand un classement est refait.
const maj = new Date(Object.values(ANNEES).map(x => x.maj || '').sort().pop() + 'T12:00');
const dateMaj = forme => maj.toLocaleDateString(T.dates, forme);
$('pied').innerHTML = `<div class="cadre"><span><span class="long">${T.maj} ${dateMaj({ day: 'numeric', month: 'long', year: 'numeric' })}</span><span class="court">${T.majCourt} ${dateMaj({ day: '2-digit', month: '2-digit', year: 'numeric' })}</span></span><a href="#apropos"><span class="long">${T.cond}</span><span class="court">${T.condCourt}</span></a><span>${T.signature}</span></div>`;

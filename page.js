// L'état de la page : une année, un genre ('' = tous), un média (-1 = tous).
let annee = depart, genre = '', media = -1;
ouvrirAnnee(annee);
document.body.style.setProperty('--trame', trame('#000', 12, 7));
const drapeau = s => !s.d ? '' : `<img class="dr" src="https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/${s.d}.svg" alt="">`;
// La petite flèche « vers un autre site », dessinée une fois pour toutes.
const fleche = '<svg class="fl" viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
const dehors = 'target="_blank" rel="noopener"';
const source = nom => S.find(s => s.n.toLowerCase() === nom.toLowerCase());
// Lien vers la page du média, positionné sur le nom de l'album quand le navigateur le permet.
const vers = (s, a) => s.url + '#:~:text=' + encodeURIComponent(a.t).replace(/-/g, '%2D');
// Un mot de média sur un post-it. La signature mène chez lui.
// « rang » (facultatif) : la place de l'album dans le top de ce média.
// Le mot garde sa langue d'origine, signalée aux lecteurs d'écran.
const langueDe = s => s.g;
const mot = (a, c, rang = '') => `<span class="postit"><q lang="${langueDe(source(c[0]))}">${e(c[1])}</q><a class="sig" href="${vers(source(c[0]), a)}" ${dehors}>${drapeau(source(c[0]))}${e(source(c[0]).n)}${rang && `<small>${rang}</small>`}${fleche}</a></span>`;
// Les magazines spécialisés (« x » : leur rayon) ne votent que dans les rayons. Les autres font le classement général.
const generaux = () => S.filter(s => !s.x);
const votes = a => genre || media >= 0 ? a.m : a.m.filter(m => !S[m[0]].x);
// L'ordre d'un rayon : les points de tous les médias, spécialisés compris (« b »).
const total = a => a.p + (a.b || 0);
const rayon = g => A.filter(a => a.f === g).sort((x, y) => total(y) - total(x) || (x.r || 1e4) - (y.r || 1e4));
const rangChez = (a, i) => (a.m.find(m => m[0] === i) || [])[1];

// ---------- Le classement affiché ----------
// Tous les médias : l'ordre du total des points. Un seul média : l'ordre de son propre top.
// Dès qu'un genre est choisi, on renumérote à partir de 1 ; l'ancien rang reste écrit en petit.
function classement() {
  let l = genre ? rayon(genre) : media >= 0 ? A : A.filter(a => a.r);
  if (media >= 0) l = l.filter(a => rangChez(a, media)).sort((a, b) => rangChez(a, media) - rangChez(b, media));
  return l.map((a, i) => {
    const origine = media >= 0 ? rangChez(a, media) : a.r;
    return { a, n: genre ? i + 1 : origine, note: genre ? (origine ? M.auTotal(M.ordinal(origine)) : '') : a.f ? nomStyle(a) : '' };
  });
}

// ---------- Un bac ----------
// Grand boîtier : le post-it est collé dessus. Petit boîtier : une languette dépasse, et ouvre le post-it.
const place = (x, grand) => {
  // Si un média est choisi et qu'il a écrit sur ce disque, c'est son mot qu'on affiche.
  const siennes = media < 0 ? [] : x.a.q.filter(c => c[0].toLowerCase() === S[media].n.toLowerCase());
  // Le mot le plus court ; on préfère l'anglais sur la page anglaise, le français ou l'anglais sur la page française.
  const lues = LANGUE === 'en' ? ['en'] : ['fr', 'en'], etranger = c => !lues.includes(langueDe(source(c[0])));
  const choix = [...(siennes.length ? siennes : x.a.q)].sort((c, d) => etranger(c) - etranger(d) || c[1].length - d[1].length)[0];
  const p = choix ? mot(x.a, choix) : '';
  return `<article class="place"><b class="rang">${x.n}</b><a class="ouvre" href="#album/${x.a.u}" tabindex="-1" aria-hidden="true">${cd(x.a, grand ? 500 : 250).replace('<img', '<img loading="lazy"').replace('class="couv"', () => `class="couv" data-nom="${e(x.a.a)}"`)}</a>${!p ? '' : grand ? p : `<button class="languette" aria-expanded="false" aria-label="${e(M.mot(x.a.t))}"></button>${p}`}</article>`;
};
// Le rang est une pastille collée sur le boîtier ; dessous, il ne reste que l'artiste, le titre, le genre et les médias.
const bac = (l, n, grand) => `<section class="bac ${grand ? 'grand' : ''}" style="--n:${n}"><div class="cadre disques">${l.map(x => place(x, grand)).join('')}</div>
  <div class="rebord"><div class="cadre">${l.map(x => `<div class="etq"><a href="#album/${x.a.u}"><strong>${e(x.a.a)}</strong><i>${e(x.a.t)}</i><small>${x.note && x.note + ', '}${M.medias(votes(x.a).length)}</small></a>${boutonCote(x.a, 'rond')}</div>`).join('')}</div></div></section>`;

// Quand un média est choisi, il se présente avant ses disques.
function presentation(s) {
  return `<section class="cadre media"><h2>${drapeau(s)}${e(M.topDe(s.n))}</h2><p>${e(s['histoire_' + LANGUE].replace(/'/g, '’'))}</p>
    <p class="liens"><a class="aller" href="${s.accueil}" target="_blank" rel="noopener">${e(M.lire(s.n))} ${fleche}</a>${s.soutenir && `<a class="aller soutien" href="${s.soutenir}" ${dehors}>${e(M.soutenir(s.n))} <small>(${M.modes[s.mode]})</small>${fleche}</a>`}<a href="${s.url}" target="_blank" rel="noopener">${M.sonTop(annee)}</a></p></section>`;
}

// ---------- Combien de disques à la fois ----------
// L'accueil montre le haut du classement, puis le début de chaque rayon.
// Un rayon, un média ou le classement complet montre une cinquantaine de disques, puis la suite au clic.
const PAR = 50;
let sortis = PAR, toutVoir = false; // le nombre de disques sortis ; le classement complet est-il ouvert ?
// La suite du bac : le haut des prochains disques dépasse du rebord. On clique n'importe où dessus pour les sortir.
const dessous = (l, action, texte) => `<button class="bac dessous" style="--n:${l.length}" ${action}><span class="cadre disques" aria-hidden="true">${l.map(x => `<span class="place">${cd(x.a, 250)}</span>`).join('')}</span><span class="rebord"><span class="cadre">${texte} ${chevronBas}</span></span></button>`;
const chevronBas = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 4 6 8.5 10.5 4" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
function ouvert(l, rangees, n) {
  // On termine toujours la dernière rangée : jamais de trou avant la suite.
  const g = innerWidth < 641 ? 1 : 3, plein = k => Math.min(l.length, g + Math.ceil((k - g) / n) * n);
  const fin = plein(sortis);
  return rangees(l.slice(0, fin), true) + (fin < l.length ? dessous(l.slice(fin, fin + n), 'data-suite', M.deA(fin + 1, plein(sortis + PAR)))
    : `<p class="cadre rien">${M.albums(l.length)}. ${M.fin}</p>`);
}
// Sur l'accueil : les trois premiers en grand et une rangée ; sur téléphone, le premier en grand et deux rangées.
const enHaut = n => innerWidth < 641 ? 5 : 3 + n;
function accueil(l, rangees, n) {
  const rayons = Object.keys(T.f).map(g => [g, rayon(g)]).sort((x, y) => y[1].length - x[1].length);
  return rangees(l.slice(0, enHaut(n)), true) + dessous(l.slice(enHaut(n), enHaut(n) + n), 'data-tout-voir', M.toutLe(l.length)) + rayons.map(([g, r]) => {
    genre = g; // les disques sont numérotés dans leur rayon
    const s = titreRayon(T.f[g], g, M.toutRayon(r.length)) + rangees(classement().slice(0, n));
    genre = '';
    return s;
  }).join('');
}
// Le nom du rayon, et à droite un lien vers un autre rayon ('' = l'accueil).
const titreRayon = (nom, vers, texte) => `<h2 class="cadre titre-rayon">${nom}<button data-g="${vers}">${texte}</button></h2>`;

function dessiner() {
  document.body.dataset.annee = annee;
  document.querySelectorAll('[data-an]').forEach(b => b.setAttribute('aria-pressed', b.dataset.an === annee));
  document.querySelectorAll('[data-g]').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === genre));
  document.querySelectorAll('[data-m]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.m === media));
  $('qui').innerHTML = media < 0 ? `<span>${M.choisiPar}</span> ${M.medias(S.filter(s => !s.x || s.x === genre).length)}` : `<span>${M.choisiPar}</span> ${drapeau(S[media])}${e(S[media].n)}`;
  // Le bouton de genre du mobile, et sa liste avec le nombre d'albums de chaque genre.
  const combien = g => A.filter(a => (g ? a.f === g : media >= 0 || a.r) && (media < 0 || rangChez(a, media))).length;
  $('quoi').innerHTML = `<span>${M.genre}</span> ${genre ? T.f[genre] : T.tous}`;
  $('listeg').innerHTML = `<div class="cadre">${['', ...Object.keys(T.f)].map(g => `<button data-g="${g}" aria-pressed="${g === genre}" ${combien(g) ? '' : 'disabled'}>${g ? T.f[g] : M.tousGenres}<small>${combien(g)}</small></button>`).join('')}</div>`;
  const l = classement(), w = innerWidth, g = w < 641 ? 1 : 3, n = w < 641 ? 2 : w < 900 ? 3 : w < 1100 ? 4 : 5;
  let h = media < 0 ? '' : presentation(S[media]);
  if (!l.length) h += `<p class="cadre rien">${e(M.aucun(S[media].n))}</p>`;
  else {
    // Les magazines spécialisés qui votent dans ce rayon.
    const renfort = genre && media < 0 ? S.map((s, i) => [s, i]).filter(([s]) => s.x === genre) : [];
    const note = !renfort.length ? '' : `<p class="cadre renfort">${M.renfort} ${renfort.map(([s, i]) => `<button data-m="${i}">${e(s.n)}</button>`).join(', ')}.</p>`;
    const rangees = (x, gros) => {
      let s = gros ? bac(x.slice(0, g), g, true) : '';
      for (let i = gros ? g : 0; i < x.length; i += n) s += bac(x.slice(i, i + n), n);
      return s;
    };
    if (genre || media >= 0 || toutVoir) h += (media < 0 ? titreRayon(genre ? T.f[genre] : M.leClassement, '', M.retourRayons) : '') + note + ouvert(l, rangees, n);
    else h += accueil(l, rangees, n);
  }
  $('bacs').innerHTML = h;
  chercher(); // les résultats de la recherche suivent l'année affichée (recherche.js)
  rafraichir(); // l'état des boutons « Mettre de côté » (liste.js)
}
const debut = () => $('bacs').getBoundingClientRect().top + scrollY - document.querySelector('.reglette').offsetHeight;
// Après un choix, on revient au début du bac si on l'avait déjà dépassé.
function choisir() {
  sortis = PAR; toutVoir = false;
  dessiner();
  if (scrollY > debut()) scrollTo(0, debut());
}

// ---------- Les médias de l'année ----------
// Chaque année a ses propres médias : le mur, le panneau et l'introduction sont refaits quand on en change.
function medias() {
$('intro').innerHTML = T.intro(generaux());
// Le mur : le nom montre le top du média dans le bac ; la flèche mène à son site.
$('mur').innerHTML = `<h2>${M.choisiPar} ${M.medias(generaux().length)}</h2><ul>${S.map((s, i) => [s, i]).filter(([s]) => !s.x).sort((x, y) => x[0].n.localeCompare(y[0].n)).map(([s, i]) =>
  `<li><button data-m="${i}">${drapeau(s)}<span>${e(s.n)}</span></button><a href="${s.accueil}" ${dehors} title="${e(M.aller(s.n))}" aria-label="${e(M.allerSite(s.n))}">${fleche}</a></li>`).join('')}</ul><button class="ensemble" data-m="-1">${M.ensemble(generaux().length)}</button>`;

// Le panneau « Choisi par », rangé par pays.
$('medias').innerHTML = `<div class="cadre"><button class="tousm" data-m="-1">${M.tousMedias(generaux().length)}</button><div class="pays">${Object.keys(T.pays).filter(d => generaux().some(s => s.d === d)).map(d =>
  `<div><h3>${drapeau({ d })}${T.pays[d]}</h3>${S.map((s, i) => s.d === d && !s.x ? `<button data-m="${i}">${e(s.n)}</button>` : '').join('')}</div>`).join('')}</div>${S.some(s => s.x) ? `<p class="specialises">${M.specialises} ${S.map((s, i) => s.x ? `<button data-m="${i}">${e(s.n)}</button>` : '').join('')}</p>` : ''}</div>`;
}
medias();

// ---------- Les sélecteurs ----------
$('genres').innerHTML = `<button data-g="">${T.tous}</button>` + Object.entries(T.f).map(([c, n]) => `<button data-g="${c}">${n}</button>`).join('');
// Changer d'année : on garde le média choisi s'il est aussi dans l'autre année.
function changerAnnee(n) {
  const nom = media >= 0 && S[media].n;
  annee = n;
  ouvrirAnnee(n);
  media = S.findIndex(s => s.n === nom);
  medias();
}
// Un seul panneau ouvert à la fois : '' (aucun), 'medias', 'listeg' ou 'recherche'.
const ouvrir = p => [['medias', 'qui'], ['listeg', 'quoi'], ['recherche', 'loupe']].forEach(([panneau, bouton]) => {
  $(panneau).hidden = p !== panneau;
  $(bouton).setAttribute('aria-expanded', p === panneau);
});
document.addEventListener('click', x => {
  const b = x.target.closest('button');
  if (b && b.dataset.an) { changerAnnee(b.dataset.an); choisir(); }
  else if (b && 'g' in b.dataset) { genre = b.dataset.g; ouvrir(''); choisir(); }
  else if (b && b.dataset.m) { media = +b.dataset.m; ouvrir(''); choisir(); scrollTo(0, debut()); }
  else if (b && 'suite' in b.dataset) { const i = $('bacs').querySelectorAll('article.place').length; sortis += PAR; dessiner(); $('bacs').querySelectorAll('.place>.ouvre')[i]?.focus({ preventScroll: true }); }
  else if (b && 'toutVoir' in b.dataset) { toutVoir = true; dessiner(); scrollTo(0, debut()); }
  else if (b && b.id === 'qui') ouvrir($('medias').hidden ? 'medias' : '');
  else if (b && b.id === 'quoi') ouvrir($('listeg').hidden ? 'listeg' : '');
  else if (b && b.id === 'loupe') {
    ouvrir($('recherche').hidden ? 'recherche' : '');
    // La réglette monte en haut de l'écran : les résultats ont toute la place, même avec le clavier du téléphone.
    if (!$('recherche').hidden) { if (scrollY < debut()) scrollTo(0, debut()); $('champ').focus({ preventScroll: true }); $('champ').select(); }
  }
  else if (b && b.className === 'languette') b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') !== 'true');
  else if (!x.target.closest('.medias')) ouvrir('');
});
document.addEventListener('keydown', x => { 
  // Échap ferme d'abord la fiche, s'il y en a une d'ouverte ; les résultats de la recherche restent derrière.
  if (x.key !== 'Escape' || document.querySelector('dialog[open]')) return;
  if (!$('recherche').hidden) $('loupe').focus({ preventScroll: true });
  ouvrir('');
});
let largeur = innerWidth;
addEventListener('resize', () => { if (innerWidth !== largeur) { largeur = innerWidth; dessiner(); } });
// Le premier dessin se fait dans fiche.js, quand liste.js est chargé.

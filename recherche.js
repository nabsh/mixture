// La recherche : un artiste, un album ou un média, dans toutes les années à la fois.
// La loupe de la réglette ouvre le panneau (voir « ouvrir » dans page.js) ; les résultats suivent la frappe.

// On compare sans accents, majuscules ni ponctuation : « beyonce » trouve « Beyoncé », « asap » trouve « A$AP ».
const simple = s => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  .replace(/ø/g, 'o').replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/ß/g, 'ss').replace(/ł/g, 'l').replace(/\$/g, 's')
  .replace(/['’.]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const fichier = tousAlbums.map(a => ({ a, artiste: simple(a.a), titre: simple(a.t) }));
const MAX = 20; // le nombre d'albums montrés

// Du plus proche au plus lointain : le début du nom, le début d'un mot, puis n'importe où.
const proximite = (x, q) => x.artiste.startsWith(q) ? 0 : x.titre.startsWith(q) ? 1 : ` ${x.artiste} ${x.titre}`.includes(' ' + q) ? 2 : 3;
function trouver(q) {
  const mots = q.split(' ');
  return fichier.filter(x => mots.every(m => `${x.artiste} ${x.titre}`.includes(m)))
    .sort((x, y) => proximite(x, q) - proximite(y, q) || (anneeDe.get(y.a) === annee) - (anneeDe.get(x.a) === annee) || total(y.a) - total(x.a))
    .map(x => x.a);
}

function chercher() {
  const q = simple($('champ').value);
  if (!q) { $('trouves').innerHTML = ''; $('combien').textContent = ''; return; }
  const l = trouver(q), m = S.map((s, i) => [s, i]).filter(([s]) => ` ${simple(s.n)}`.includes(' ' + q));
  $('combien').textContent = l.length > MAX ? M.premiers(MAX, l.length) : l.length ? M.albums(l.length) : m.length ? '' : M.introuvable;
  $('trouves').innerHTML = (m.length ? `<p class="tops">${m.map(([s, i]) => `<button data-m="${i}">${drapeau(s)}${e(M.topDe(s.n))}</button>`).join('')}</p>` : '')
    + (l.length ? `<ul class="gardes">${l.slice(0, MAX).map(a => `<li><a href="#album/${a.u}" data-annee="${anneeDe.get(a)}"><span class="mini">${cd(a)}</span><span><strong>${e(a.a)}</strong><i>${e(a.t)}</i><small>${anneeDe.get(a)}${a.r ? `, ${M.auTotal(M.ordinal(a.r))}` : ''}</small></span></a></li>`).join('')}</ul>` : '');
}
$('champ').addEventListener('input', chercher);
// Entrée ouvre le premier album trouvé ou, à défaut, le top du média. La fiche change d'année toute seule (fiche.js).
$('recherche').addEventListener('submit', x => { x.preventDefault(); ($('trouves').querySelector('.gardes a') || $('trouves').querySelector('.tops button'))?.click(); });

// « Mettre de côté » : une liste d'albums gardée dans le navigateur, sans compte ni serveur.
// On peut l'envoyer : le lien contient les albums, il suffit de l'ouvrir pour les retrouver.

const anneeDe = new Map(Object.keys(ANNEES).flatMap(n => ANNEES[n].albums.map(a => [a, n])));
const tousAlbums = [...anneeDe.keys()];

// ---------- Le numéro d'un album ----------
// Cinq caractères calculés à partir de l'année et de l'adresse de l'album, pour que les liens restent courts.
// Ne pas changer ce calcul ni les adresses des albums : les listes déjà envoyées ne marcheraient plus.
function numero(a) {
  let n = 5381;
  for (const c of anneeDe.get(a) + '/' + a.u) n = (n * 33 + c.codePointAt(0)) % 60466176; // 36 puissance 5
  return n.toString(36).padStart(5, '0');
}
const parNumero = new Map(tousAlbums.map(a => [numero(a), a]));
const albums = numeros => numeros.map(n => parNumero.get(n)).filter(Boolean);

// ---------- Garder la liste ----------
const CLE = 'mixture-liste';
const lire = () => { try { const l = JSON.parse(localStorage.getItem(CLE)); return Array.isArray(l) ? l : []; } catch { return []; } };
let cote = lire();
function garder(l) {
  cote = l;
  try { localStorage.setItem(CLE, JSON.stringify(l)); } catch { /* navigation privée : la liste dure le temps de la visite */ }
  rafraichir();
}
const basculer = n => garder(cote.includes(n) ? cote.filter(x => x !== n) : [...cote, n]);

// ---------- Les boutons ----------
// Le même bouton partout : petit rond sur l'étiquette du bac (« rond »), ou bouton avec texte.
const boutonCote = (a, genre = '') => `<button class="cote ${genre}" data-cote="${numero(a)}" data-nom="${e(a.a)}, ${e(a.t)}"></button>`;
const coche = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.5 5 9.5 10 3" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
const plus = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.5v9M1.5 6h9" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
// Met à jour tous les boutons visibles et le compteur du bas de page.
function rafraichir() {
  document.querySelectorAll('[data-cote]').forEach(b => {
    const oui = cote.includes(b.dataset.cote), dansListe = b.classList.contains('retirer');
    b.setAttribute('aria-pressed', oui);
    b.setAttribute('aria-label', `${M.cote} : ${b.dataset.nom}`);
    b.title = oui ? M.oter : M.cote;
    b.innerHTML = b.classList.contains('rond') ? (oui ? coche : plus)
      : dansListe ? (oui ? M.retirer : M.remettre)
      : oui ? `${coche} ${M.faitCote}` : `${plus} ${M.cote}`;
  });
  const n = albums(cote).length;
  document.querySelectorAll('.voir-liste').forEach(v => { v.hidden = !n; v.innerHTML = `${v.dataset.texte} <b>${n}</b>`; });
}

// ---------- Envoyer la liste ----------
const adresse = l => location.origin + accueilDe() + '#liste=' + l.map(numero).join('');
const enTexte = l => l.map(a => `${a.a}, ${a.t}`).join('\n');
const TITRE = M.titreEnvoi;
// « ENVOIS » : chaque façon d'envoyer. Le partage du téléphone propose lui-même messages, mails, notes, réseaux.
const ENVOIS = {
  async partager(l) { try { await navigator.share({ title: TITRE, text: `${TITRE}\n\n${enTexte(l)}\n`, url: adresse(l) }); } catch { /* partage annulé */ } },
  copier: l => copier(`${TITRE}\n\n${enTexte(l)}\n\n${adresse(l)}`),
  lien: l => copier(adresse(l)),
  // Les messageries coupent les adresses trop longues : au-delà, on n'envoie que le lien.
  mail(l) { location.href = `mailto:?subject=${encodeURIComponent(TITRE)}&body=${encodeURIComponent(court(l).replace(/\n/g, '\r\n'))}`; },
  whatsapp(l) { open('https://wa.me/?text=' + encodeURIComponent(court(l)), '_blank', 'noopener'); },
};
const court = l => {
  const tout = `${TITRE}\n\n${enTexte(l)}\n\n${adresse(l)}`;
  return encodeURIComponent(tout).length < 1800 ? tout : `${TITRE} (${l.length} albums)\n\n${adresse(l)}`;
};
async function copier(texte) {
  try { await navigator.clipboard.writeText(texte); return M.copie; } catch { /* refusé : on essaie l'ancienne méthode */ }
  // Le texte est mis dans un champ et sélectionné. Si même cette copie échoue, le champ reste visible : on copie à la main.
  $('liste').querySelector('.acopier')?.remove();
  const champ = Object.assign(document.createElement('textarea'), { className: 'acopier', readOnly: true, value: texte });
  champ.setAttribute('aria-label', M.aCopier);
  $('liste').querySelector('.envois').after(champ);
  champ.select();
  if (document.execCommand('copy')) { champ.remove(); return M.copie; }
}

// ---------- La fenêtre de la liste ----------
// #liste montre la sienne ; #liste=… montre celle qu'on a reçue, sans toucher à la sienne.
let montres = [];
function dessinerListe(recue) {
  const l = montres, neufs = l.filter(a => !cote.includes(numero(a)));
  $('liste').innerHTML = `<div class="barre"><button class="fermer">${M.retour}</button></div><div class="fcorps">
    <h2 id="liste-titre">${recue ? M.recue : M.faitCote}</h2>
    ${recue && neufs.length ? `<button class="cote tout" data-tout>${plus} ${M.toutCote}</button>` : ''}
    ${l.length ? `<ul class="gardes">${l.map(a => `<li><a href="#album/${a.u}"><span class="mini">${cd(a)}</span><span><strong>${e(a.a)}</strong><i>${e(a.t)}</i></span></a>${boutonCote(a, recue ? 'rond' : 'retirer')}</li>`).join('')}</ul>`
      : `<p class="note">${recue ? M.lienVide : M.rien}</p>`}
    ${!recue && l.length ? `<h3>${M.envoyer}</h3><div class="ecoute envois">
      ${navigator.share ? `<button data-envoi="partager">${M.partager}</button>` : ''}<button data-envoi="copier">${M.copier}</button><button data-envoi="mail">${M.mail}</button><button data-envoi="whatsapp">WhatsApp</button><button data-envoi="lien">${M.copierLien}</button></div>
      <p class="note">${M.gardee}</p>` : ''}</div>`;
  rafraichir();
}
function suivreListe() {
  const m = ici().match(/^#liste(?:=([0-9a-z]*))?$/), d = $('liste');
  if (!m) { if (d.open) d.close(); return; }
  const recus = [...new Set((m[1] || '').match(/.{5}/g) || [])];
  // Un lien dont on a déjà tous les albums ouvre simplement sa propre liste.
  const recue = m[1] !== undefined && !(recus.length && recus.every(n => cote.includes(n)));
  montres = albums(recue ? recus : cote);
  dessinerListe(recue);
  if (!d.open) d.showModal();
  d.scrollTop = 0;
}
$('liste').addEventListener('close', () => { if (/^#liste/.test(ici())) quitter(); });
$('liste').addEventListener('click', x => { if (x.target === $('liste') || x.target.closest('.fermer')) $('liste').close(); });

document.addEventListener('click', async x => {
  const b = x.target.closest('button'); if (!b) return;
  if (b.dataset.cote) basculer(b.dataset.cote);
  else if ('tout' in b.dataset) { garder([...new Set([...cote, ...montres.map(numero)])]); location.hash = 'liste'; }
  else if (b.dataset.envoi) {
    // On n'envoie que ce qui est encore dans la liste.
    const l = albums(cote); if (!l.length) return;
    const fait = await ENVOIS[b.dataset.envoi](l), avant = b.textContent;
    if (fait === M.copie && avant !== fait) { b.textContent = fait; setTimeout(() => b.textContent = avant, 1600); }
  }
});
// La liste change dans un autre onglet : on suit.
addEventListener('storage', x => { if (x.key === CLE) { cote = lire(); rafraichir(); } });
addEventListener('hashchange', suivreListe);
rafraichir();
suivreListe();

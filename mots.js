// Tous les mots de l'interface, dans les deux langues. La langue est celle de la page (<html lang="…">).
// Les citations des médias ne sont jamais traduites : elles restent dans leur langue d'origine.
const LANGUE = document.documentElement.lang;
const M = {
  fr: {
    ordinal: n => n + (n === 1 ? 'er' : 'e'),
    // La page
    auTotal: r => `${r} au total`, medias: n => `${n} média${n > 1 ? 's' : ''}`, albums: n => `${n} album${n > 1 ? 's' : ''}`,
    choisiPar: 'Choisi par', genre: 'Genre', tousGenres: 'Tous les genres', tousMedias: n => `Les ${n} médias ensemble`, ensemble: n => `Revoir les ${n} ensemble`,
    aller: n => `Aller sur ${n}`, allerSite: n => `Aller sur le site de ${n}`,
    topDe: n => `Le top de ${n}`, lire: n => `Lire ${n}`, soutenir: n => `Soutenir ${n}`, modes: { abonnement: 'abonnement', don: 'don', boutique: 'boutique' }, sonTop: an => `Son classement ${an}`, mot: t => `Lire le mot sur ${t}`,
    aucun: n => `${n} n’a classé aucun album de ce genre.`, fin: 'Fin du bac.',
    renfort: 'Dans ce rayon, des magazines spécialisés votent aussi :', specialises: 'Magazines spécialisés, comptés dans les rayons mais pas dans le classement général :',
    toutLe: n => `Tout le classement, ${n} albums`, deA: (a, b) => `La suite, du ${a}e au ${b}e`, leClassement: 'Tout le classement', retourRayons: 'Tous les rayons', toutRayon: n => `Voir les ${n}`,
    premiers: (n, t) => `Les ${n} premiers albums sur ${t}`, introuvable: 'Rien à ce nom dans nos bacs.',
    // La fiche
    ranger: 'Remettre dans le bac', avant: 'Précédent', apres: 'Suivant', rang: (r, ou) => `${r} en ${ou}`, unMedia: 'un média',
    aimez: 'Si vous aimez', memeStyle: 'Dans le même style :', ecouter: n => `Écouter ${n} :`, points: p => `${p} points`, avecSpecialises: p => `${p} points avec les magazines spécialisés`, rapproche: 'Rapprochés par', sonDisque: n => `${n} est aussi dans nos bacs`,
    // La liste
    cote: 'Mettre de côté', faitCote: 'Mis de côté', oter: 'Retirer de ma liste', retirer: 'Retirer', remettre: 'Remettre', voirListe: 'Voir ma liste',
    titreEnvoi: 'Mes albums mis de côté sur Mixture', retour: 'Retour aux bacs', recue: 'Une liste pour vous', toutCote: 'Tout mettre de côté',
    lienVide: 'Ce lien ne contient aucun album.', rien: 'Rien pour l’instant.', envoyer: 'Envoyer la liste', partager: 'Partager', copier: 'Copier la liste', mail: 'Mail', copierLien: 'Copier le lien',
    copie: 'Copié', aCopier: 'Texte à copier', gardee: 'Elle est gardée dans ce navigateur. Pour la retrouver ailleurs, envoyez-vous le lien.',
    qobuz: 'fr-fr',
  },
  en: {
    // 1st, 2nd, 3rd, 4th… et 11th, 12th, 13th
    ordinal: n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'),
    auTotal: r => `${r} overall`, medias: n => `${n} publication${n > 1 ? 's' : ''}`, albums: n => `${n} album${n > 1 ? 's' : ''}`,
    choisiPar: 'Picked by', genre: 'Genre', tousGenres: 'All genres', tousMedias: n => `All ${n} publications`, ensemble: n => `Back to all ${n}`,
    aller: n => `Go to ${n}`, allerSite: n => `Go to ${n}`,
    topDe: n => `Picked by ${n}`, lire: n => `Read ${n}`, soutenir: n => `Support ${n}`, modes: { abonnement: 'subscription', don: 'donation', boutique: 'shop' }, sonTop: an => `Its ${an} list`, mot: t => `Read the note on ${t}`,
    aucun: n => `${n} didn’t list any album in this genre.`, fin: 'End of the rack.',
    renfort: 'Specialist magazines also vote in this section:', specialises: 'Specialist magazines, counted in the genre sections but not in the overall ranking:',
    toutLe: n => `The full ranking, ${n} albums`, deA: (a, b) => `More, from no. ${a} to ${b}`, leClassement: 'The full ranking', retourRayons: 'All sections', toutRayon: n => `See all ${n}`,
    premiers: (n, t) => `The first ${n} albums out of ${t}`, introuvable: 'Nothing by that name in our racks.',
    ranger: 'Back in the rack', avant: 'Previous', apres: 'Next', rang: (r, ou) => `${r} in ${ou}`, unMedia: 'one publication',
    aimez: 'If you like', memeStyle: 'In the same style:', ecouter: n => `Listen to ${n}:`, points: p => `${p} points`, avecSpecialises: p => `${p} points with the specialist magazines`, rapproche: 'Suggested by', sonDisque: n => `${n} is in our racks too`,
    cote: 'Set aside', faitCote: 'Set aside', oter: 'Remove from my list', retirer: 'Remove', remettre: 'Put back', voirListe: 'See my list',
    titreEnvoi: 'The albums I set aside on Mixture', retour: 'Back to the racks', recue: 'A list for you', toutCote: 'Set them all aside',
    lienVide: 'This link doesn’t contain any albums.', rien: 'Nothing yet.', envoyer: 'Send the list', partager: 'Share', copier: 'Copy the list', mail: 'Email', copierLien: 'Copy the link',
    copie: 'Copied', aCopier: 'Text to copy', gardee: 'It is kept in this browser. To find it elsewhere, send yourself the link.',
    qobuz: 'gb-en',
  },
}[LANGUE];
// Où l'on est, comment on referme une fenêtre, où mène l'accueil, l'année de départ.
// Ici, pour la maquette ; sur le vrai site, adresses.js les remplace par de vraies adresses.
let ici = () => location.hash, quitter = () => history.replaceState(0, '', location.pathname + location.search), accueilDe = () => location.pathname, depart = derniereAnnee;
// « FR / EN » : on change de langue sans perdre l'album ouvert.
document.querySelectorAll('.langue a').forEach(a => a.addEventListener('click', () => { a.hash = location.hash; }));

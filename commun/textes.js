// Tous les textes du site, dans les deux langues. L’introduction reprend celle du site 2025.
window.TEXTES = {
  fr: {
    musique: 'Musique', livres: 'Livres', films: 'Films', sources: 'Les sources',
    titre: 'Les meilleurs albums de 2025',
    intro: s => `<p>Ce classement additionne ceux de ${s.length} magazines, webzines et blogs ${enumerer(s, TEXTES.fr.dePays, ' et ')}. Dans chaque top 50, le premier album reçoit 50 points, le deuxième 49, et ainsi de suite. On fait ensuite le total.</p>
      <p>Bien que l’approche soit quantitative, ce résultat repose sur l’évaluation humaine de journalistes et de passionnés, une valeur inestimable à l’ère de l’intelligence artificielle. Il reflète nécessairement les biais culturels et éditoriaux des médias choisis.</p>
      <p>Nous vous encourageons vivement à visiter leurs sites pour découvrir leurs analyses complètes. Si le cœur vous en dit, et que le portefeuille le permet, soutenez-les financièrement.</p>`,
    qui: n => `Les ${n} sources`, decouvrir: 'Découvrir chaque source et son histoire',
    tous: 'Tous', media: 'Toutes les sources', cherche: 'Artiste ou album',
    chez: (r, l) => `N° ${r} chez ${l}`, et: ' et ',
    fin: n => `${n} album${n > 1 ? 's' : ''}. Fin de l’étagère.`,
    rien: 'Aucun album trouvé. Essayez un autre style ou un autre mot.',
    fermer: 'Fermer', ecouter: 'Écouter, acheter', aussi: 'Aussi sur',
    classent: n => n > 1 ? `${n} sources le classent` : 'Une source le classe',
    s: 'Source', r: 'Rang', p: 'Points', total: 'Total',
    srcI: "Ces sites et ces blogs ont écouté, trié et défendu des disques toute l’année. Ce classement n’existe que grâce à eux. Voici qui ils sont, et où les lire.",
    site: 'Aller sur', top: 'Son classement 2025', aide: "S’abonner ou soutenir", un: 'Son n° 1 :',
    seul: (n, a) => n > 1 ? `${n} albums que personne d’autre n’a cités, dont ${a}.` : `Un album que personne d’autre n’a cité : ${a}.`,
    maj: 'Mis à jour le', majCourt: 'À jour le', dates: 'fr-BE', cond: 'À propos', condCourt: 'À propos', signature: 'Fait par Nabil Sheikh Hassan et Claude Code',
    enc: 'en cours', style: 'Style à préciser',
    bientot: {
      livres: ['Les livres arrivent', "Même principe que pour la musique : additionner les classements de fin d’année de celles et ceux qui lisent. Les sources de ce rayon auront leur propre page."],
      films: ['Les films arrivent', "Même principe que pour la musique : additionner les classements de fin d’année de celles et ceux qui vont au cinéma. Les sources de ce rayon auront leur propre page."]
    },
    pied: "Nabil Sheikh Hassan, avec l’aide de l’IA pour la mise en œuvre. Les citations et les pochettes appartiennent à leurs auteurs.",
    pays: { fr: 'France', be: 'Belgique', nl: 'Pays-Bas', es: 'Espagne', it: 'Italie', gb: 'Royaume-Uni', ca: 'Canada', us: 'États-Unis', ar: 'Argentine', br: 'Brésil', ae: 'Émirats arabes unis' },
    dePays: { fr: 'de France', be: 'de Belgique', nl: 'des Pays-Bas', es: 'd’Espagne', it: 'd’Italie', gb: 'du Royaume-Uni', ca: 'du Canada', us: 'des États-Unis', ar: 'd’Argentine', br: 'du Brésil', ae: 'des Émirats arabes unis' },
    f: { ROC: 'Rock', RAP: 'Hip-hop, rap', POP: 'Pop, R&B', ELE: 'Électronique', FOL: 'Folk', MET: 'Metal', JAZ: 'Jazz', EXP: 'Expérimental', MON: 'Monde' }
  },
  en: {
    musique: 'Music', livres: 'Books', films: 'Films', sources: 'The sources',
    titre: 'The best albums of 2025',
    intro: s => `<p>This ranking adds up the lists of ${s.length} magazines, webzines and blogs from ${enumerer(s, TEXTES.en.dePays, ' and ')}. In each top 50, the first album gets 50 points, the second 49, and so on. The points are then added up.</p>
      <p>Although the approach is quantitative, the result relies on the human judgement of journalists and enthusiasts, something invaluable in the age of artificial intelligence. It necessarily reflects the cultural and editorial biases of the chosen media.</p>
      <p>We strongly encourage you to visit their sites and read their full reviews. If you are willing and able, please support them financially.</p>`,
    qui: n => `The ${n} sources`, decouvrir: 'Meet each source and its story',
    tous: 'All', media: 'All sources', cherche: 'Artist or album',
    chez: (r, l) => `No. ${r} at ${l}`, et: ' and ',
    fin: n => `${n} album${n > 1 ? 's' : ''}. End of the shelf.`,
    rien: 'No album found. Try another style or another word.',
    fermer: 'Close', ecouter: 'Listen, buy', aussi: 'Also on',
    classent: n => n > 1 ? `Ranked by ${n} sources` : 'Ranked by one source',
    s: 'Source', r: 'Rank', p: 'Points', total: 'Total',
    srcI: 'These sites and blogs spent the year listening, sorting and standing up for records. This ranking only exists thanks to them. Here is who they are, and where to read them.',
    site: 'Visit', top: 'Its 2025 list', aide: 'Subscribe or support', un: 'Its no. 1:',
    seul: (n, a) => n > 1 ? `${n} albums nobody else listed, including ${a}.` : `One album nobody else listed: ${a}.`,
    maj: 'Updated', majCourt: 'Updated', dates: 'en-GB', cond: 'About', condCourt: 'About', signature: 'Made by Nabil Sheikh Hassan and Claude Code',
    enc: 'in progress', style: 'Style to be confirmed',
    bientot: {
      livres: ['Books are coming', 'Same idea as for music: adding up the year-end lists of people who read. The sources for this section will have their own page.'],
      films: ['Films are coming', 'Same idea as for music: adding up the year-end lists of people who go to the cinema. The sources for this section will have their own page.']
    },
    pied: 'Nabil Sheikh Hassan, AI-assisted implementation. Quotes and cover art belong to their authors.',
    pays: { fr: 'France', be: 'Belgium', nl: 'Netherlands', es: 'Spain', it: 'Italy', gb: 'United Kingdom', ca: 'Canada', us: 'United States', ar: 'Argentina', br: 'Brazil', ae: 'United Arab Emirates' },
    dePays: { fr: 'France', be: 'Belgium', nl: 'the Netherlands', es: 'Spain', it: 'Italy', gb: 'the UK', ca: 'Canada', us: 'the US', ar: 'Argentina', br: 'Brazil', ae: 'the United Arab Emirates' },
    f: { ROC: 'Rock', RAP: 'Hip-hop, rap', POP: 'Pop, R&B', ELE: 'Electronic', FOL: 'Folk', MET: 'Metal', JAZ: 'Jazz', EXP: 'Experimental', MON: 'World' }
  }
};

// « de France, de Belgique et des États-Unis » : les pays présents parmi les médias, dans l'ordre de la liste.
function enumerer(medias, noms, et) {
  const l = Object.keys(noms).filter(p => medias.some(m => m.d === p)).map(p => noms[p]);
  return l.length > 1 ? l.slice(0, -1).join(', ') + et + l[l.length - 1] : l.join('');
}

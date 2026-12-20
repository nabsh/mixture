// Les matières sont calculées par le navigateur : aucune image à télécharger.
// relief : une surface éclairée de côté (le papier). fibres : du bruit étiré (l’encre inégale du rebord).
const tuile = (l, h, contenu) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${h}"><filter id="f" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">${contenu}</filter><rect width="${l}" height="${h}" filter="url(#f)"/></svg>`)}")`;
const bruit = (freq, octaves, graine) => `<feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${octaves}" seed="${graine}" stitchTiles="stitch"/>`;
const relief = (freq, octaves, force, graine) => tuile(420, 420, `${bruit(freq, octaves, graine)}<feDiffuseLighting surfaceScale="${force}" diffuseConstant="1.12" lighting-color="#fff"><feDistantLight azimuth="50" elevation="62"/></feDiffuseLighting>`);
// ton = 0 pour des veines noires, 1 pour des blanches ; pente et seuil règlent le contraste.
const fibres = (freq, octaves, graine, ton, pente, seuil) => tuile(600, 400, `${bruit(freq, octaves, graine)}<feColorMatrix values="0 0 0 0 ${ton} 0 0 0 0 ${ton} 0 0 0 0 ${ton} ${pente} 0 0 0 ${seuil}"/>`);
const regler = (nom, valeur) => document.documentElement.style.setProperty(nom, valeur);
regler('--m-papier', relief('.4 .52', 4, .68, 3));
regler('--m-encre', fibres('.006 .05', 5, 5, 1, .8, -.3));

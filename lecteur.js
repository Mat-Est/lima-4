// Lecteur de codes-barres Code 128 (celui du CD), sans bibliothèque externe :
// Safari sur iPhone n'en fournit pas.
const Lecteur = (() => {
  // Largeurs barre/espace de chaque symbole ; 103 à 105 sont les débuts.
  const MOTIFS = ("212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 "
    + "221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 "
    + "221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 "
    + "212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 "
    + "231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 "
    + "231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 "
    + "314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 "
    + "112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 "
    + "111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 "
    + "214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 "
    + "114131 311141 411131 211412 211214 211232").split(" ").map(m => [...m].map(Number));
  const FIN = [2, 3, 3, 1, 1, 1, 2];

  function ecart(largeurs, i, motif, modules) {
    let somme = 0;
    for (let k = 0; k < motif.length; k++) somme += largeurs[i + k];
    let e = 0;
    for (let k = 0; k < motif.length; k++) e += (largeurs[i + k] * modules / somme - motif[k]) ** 2;
    return e;
  }

  function symbole(largeurs, i, premier, dernier) {
    let meilleur = -1, min = 1.6;
    for (let v = premier; v <= dernier; v++) {
      const e = ecart(largeurs, i, MOTIFS[v], 11);
      if (e < min) { min = e; meilleur = v; }
    }
    return meilleur;
  }

  // `largeurs` commence par une barre et alterne barre / espace.
  function decoder(largeurs) {
    for (let d = 0; d + 25 <= largeurs.length; d += 2) {
      const debut = symbole(largeurs, d, 103, 104);
      if (debut < 0) continue;
      const valeurs = [];
      for (let i = d + 6; i + 7 <= largeurs.length; i += 6) {
        // Moins de 4 caractères : sans doute un motif du décor, pas un code.
        if (valeurs.length > 4 && ecart(largeurs, i, FIN, 13) < 1.6) {
          const controle = valeurs.pop();
          const somme = valeurs.reduce((s, v, k) => s + v * (k + 1), debut);
          if (somme % 103 === controle && valeurs.every(v => v < 95))
            return String.fromCharCode(...valeurs.map(v => v + 32));
          break;
        }
        const v = symbole(largeurs, i, 0, 102);
        if (v < 0) break;
        valeurs.push(v);
      }
    }
    return null;
  }

  // Découpe une ligne de luminosités en barres, en comparant chaque point à la
  // moyenne de ses voisins (pour supporter les ombres et les reflets).
  function lireLigne(lum, fenetre) {
    const n = lum.length;
    const cumul = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) cumul[i + 1] = cumul[i] + lum[i];
    const demi = fenetre >> 1;
    const diff = i => {
      const a = Math.max(0, i - demi), b = Math.min(n, i + demi + 1);
      return lum[i] - (cumul[b] - cumul[a]) / (b - a) + 4;
    };
    const largeurs = [];
    let avant = diff(0), bord = null;
    for (let i = 1; i < n; i++) {
      const d = diff(i);
      if ((avant < 0) !== (d < 0)) {
        const x = i - 1 + avant / (avant - d);
        if (bord !== null) largeurs.push(x - bord);
        else if (d >= 0) { avant = d; continue; } // on commence sur une barre
        bord = x;
      }
      avant = d;
    }
    if (largeurs.length % 2 === 0) largeurs.pop(); // on finit sur une barre
    return decoder(largeurs) ?? decoder(largeurs.reverse());
  }

  // Renforce les contrastes entre voisins, pour rattraper une image floue.
  function accentuer(lum, r) {
    return lum.map((l, i) => l + 3 * (l - (lum[Math.max(0, i - r)] + lum[Math.min(lum.length - 1, i + r)]) / 2));
  }

  // Renvoie le texte du code-barres visible dans l'image, ou null.
  function lire({ data, width: L, height: H }) {
    const lum = (x, y) => {
      const p = (y * L + x) * 4;
      return data[p] * 0.3 + data[p + 1] * 0.59 + data[p + 2] * 0.11;
    };
    const LIGNES = 30;
    for (let k = 0; k < LIGNES; k++) {
      // Du centre vers les bords, dans les deux sens de l'image.
      const f = 0.5 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) / LIGNES * 0.9;
      const y = Math.floor(H * f), x = Math.floor(L * f);
      const lignes = [
        Float32Array.from({ length: L }, (_, i) => lum(i, y)),
        Float32Array.from({ length: H }, (_, i) => lum(x, i))
      ];
      for (const brute of lignes) {
        for (const ligne of [brute, accentuer(brute, 2), accentuer(brute, 4)]) {
          for (const part of [16, 7]) {
            const texte = lireLigne(ligne, Math.round(ligne.length / part));
            if (texte !== null) return texte;
          }
        }
      }
    }
    return null;
  }

  // Largeurs barre/espace d'un texte, pour le dessiner.
  function encoder(texte) {
    const valeurs = [...texte].map(c => c.charCodeAt(0) - 32);
    const controle = valeurs.reduce((s, v, k) => s + v * (k + 1), 104) % 103;
    return [104, ...valeurs, controle].flatMap(v => MOTIFS[v]).concat(FIN);
  }

  return { lire, encoder };
})();

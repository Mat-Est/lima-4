// Le code-barres de l'accueil : il s'étire comme un accordéon sous le doigt
// ou la souris, puis s'ouvre en rideau sur la galerie.
const Barres = (() => {
  // « LIMA-4 » en Code 128 : début, L, I, M, A, -, 4, contrôle, fin.
  // Les chiffres sont les largeurs, en alternant barre et espace.
  const MODULES = [..."211214" + "132131" + "231311" + "113123" + "111323"
    + "122132" + "221231" + "111422" + "2331112"].map(Number);
  const TOTAL = MODULES.reduce((a, b) => a + b, 0);
  const calme = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const toile = document.getElementById("barres");
  const ctx = toile.getContext("2d");
  let L = 0, H = 0;
  let pointeur = 0.5, cible = 0.5, dernierGeste = -Infinity;
  let ouverture = 0, debutOuverture = null, finir = null, image = null;

  function taille() {
    const d = Math.min(devicePixelRatio || 1, 2);
    L = innerWidth; H = innerHeight;
    toile.width = L * d; toile.height = H * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    if (calme && !toile.hidden) dessiner(0);
  }

  function dessiner(t) {
    ctx.clearRect(0, 0, L, H);
    const large = Math.min(L * 0.86, 900);
    const gauche = (L - large) / 2;
    const haut = H * 0.12;
    const hauteur = H * (H <= 520 ? 0.2 : 0.48);

    let cumul = 0;
    const segments = MODULES.map(m => {
      const u = (cumul + m / 2) / TOTAL;
      cumul += m;
      const proche = calme ? 0 : Math.exp(-(((u - pointeur) / 0.13) ** 2));
      const souffle = calme ? 0 : 0.3 * Math.sin(t * 1.4 + u * 7);
      return { u, proche, poids: m * (1 + 2.4 * proche + souffle) };
    });
    const echelle = large / segments.reduce((a, s) => a + s.poids, 0);

    let x = gauche;
    segments.forEach((s, i) => {
      const w = s.poids * echelle;
      if (i % 2 === 0) {
        const vague = calme ? 0 : Math.sin(t * 1.8 + s.u * 9) * H * 0.012;
        const etire = s.proche * H * 0.045;
        const ecart = (s.u < 0.5 ? -1 : 1) * ouverture * L * 0.75;
        // Du blanc vers l'orange près du doigt.
        ctx.fillStyle = `rgb(255 ${255 - 133 * s.proche} ${255 - 208 * s.proche})`;
        ctx.fillRect(x + ecart, haut + vague - etire, w, hauteur + 2 * etire);
      }
      x += w;
    });
  }

  function boucle(ms) {
    const t = ms / 1000;
    // Sans geste récent, l'accordéon joue tout seul.
    if (ms - dernierGeste > 2500) cible = 0.5 + 0.38 * Math.sin(t * 0.7);
    pointeur += (cible - pointeur) * 0.08;
    if (finir) {
      debutOuverture ??= ms;
      const p = Math.min(1, (ms - debutOuverture) / 900);
      ouverture = p * p * p;
    }
    dessiner(t);
    image = requestAnimationFrame(boucle);
  }

  function arreter() {
    cancelAnimationFrame(image);
    image = null;
    toile.hidden = true;
  }

  addEventListener("resize", taille);
  addEventListener("pointermove", e => {
    cible = e.clientX / L;
    dernierGeste = performance.now();
  });
  addEventListener("pointerdown", e => {
    cible = e.clientX / L;
    dernierGeste = performance.now();
  });

  return {
    montrer() {
      ouverture = 0;
      debutOuverture = null;
      toile.hidden = false;
      taille();
      if (!calme && image === null) image = requestAnimationFrame(boucle);
    },
    // Se termine quand le rideau est ouvert. Le minuteur garantit l'accès
    // à la galerie même si le navigateur suspend l'animation.
    async ouvrir() {
      if (image !== null) {
        finir = true;
        await new Promise(ok => setTimeout(ok, 950));
        finir = null;
      }
      arreter();
    }
  };
})();

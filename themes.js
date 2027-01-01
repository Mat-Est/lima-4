// Les décors de la galerie. Les couleurs de chaque thème sont dans galerie.css.
// Dessins originaux, dans un repère de 400 x 300 qui déborde sur les côtés
// pour remplir les grands écrans ; le sol commence vers y = 195.
const Themes = (() => {
  const serie = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const degrade = (id, ...couleurs) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">`
    + couleurs.map((c, i) => `<stop offset="${i / (couleurs.length - 1)}" stop-color="${c}"/>`).join("")
    + "</linearGradient>";

  function piscine() {
    return `<defs>${degrade("sol", "#8e2a7b", "#f2486a", "#ff8b3d")}
      <g id="palmier" fill="none" stroke="#14506b" stroke-linecap="round">
        <path stroke-width="4" d="M0 0q5-34 1-68"/>
        <path stroke-width="5" d="M1-68q-14-14-29 2M1-68q-18-3-25 15M1-68q14-15 30 0M1-68q18-3 26 14M1-68q-4-16-16-20M1-68q5-15 17-18"/>
      </g></defs>
      <path fill="#2f8f8a" d="M-900 196Q-560 130-300 186-120 140 40 184 150 158 230 182 330 136 480 180 700 128 1300 196v10H-900z"/>
      <use href="#palmier" x="52" y="196"/>
      <use href="#palmier" transform="translate(82 198) scale(.7)"/>
      <use href="#palmier" transform="translate(344 198) scale(-1.1 1.1)"/>
      <path fill="#ffe3ae" d="M-900 192H1300v110H-900z"/>
      <path fill="#fffaf0" d="M112 208h176l640 94h-1456z"/>
      <path fill="#12a3d6" d="M118 212h164l600 90h-1364z"/>
      <path fill="url(#sol)" d="M122 217h156l570 85h-1296z"/>
      <circle cx="200" cy="246" r="15" fill="#ffe14d"/>`;
  }

  // Un cimetière la nuit, pleine lune, des mains qui sortent de terre.
  function thriller() {
    const tombe = (x, y, e, r, croix) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${e})">
      ${croix ? '<path d="M-5 4v-30h-12v-10h12v-14h10v14h12v10h-12v30z"/>'
        : '<path d="M-17 4v-34a17 17 0 0 1 34 0v34z"/><path d="M-9-28H9M-9-20H9" stroke="#2c2540" stroke-width="3"/>'}</g>`;
    const main = (x, y, e) => `<g transform="translate(${x} ${y}) scale(${e})" fill="none" stroke="#8fb573" stroke-linecap="round">
      <path stroke-width="11" d="M2 6Q-2-10 1-28"/>
      <path stroke-width="4.5" d="M-3-30l-9-13 2-8M0-32l-4-19 4-6M4-32l4-18-2-6M6-29l11-12-1-7M5-22l13-3 4-6"/>
      <path stroke="#3a1430" stroke-width="13" d="M3 9v-7"/></g>`;
    const chauve = (x, y, e) => `<path transform="translate(${x} ${y}) scale(${e})" fill="#0d0716" d="M0 0l3-4 1 4q8-9 20-6-7 3-7 9-5-3-9 0-3 0-6 5-3-5-6-5-4-3-9 0 0-6-7-9 12-3 20 6z"/>`;
    return `<defs>${degrade("sol", "#1c1029", "#2b0a1a", "#3d0712")}</defs>
      <circle cx="318" cy="118" r="62" fill="#ffe9a8" opacity=".12"/>
      <circle cx="318" cy="118" r="46" fill="#ffefbd"/>
      <g fill="#ecd48f"><circle cx="304" cy="106" r="8"/><circle cx="334" cy="126" r="11"/><circle cx="312" cy="138" r="5"/></g>
      ${chauve(292, 92, 1)}${chauve(250, 132, .7)}${chauve(98, 128, .8)}${chauve(-60, 110, 1)}${chauve(470, 90, 1.1)}
      <path fill="#231436" d="M-900 200Q-420 140-120 178 80 140 260 176 480 138 720 180 980 146 1300 200z"/>
      <g stroke="#0d0716" stroke-width="2.5" fill="#0d0716">
        <path d="M-900 172H1300M-900 190H1300"/>
        ${serie(158, i => `<path d="M${-900 + i * 14} 204v-38l-2.500 0 2.500-7 2.500 7-2.500 0"/>`)}
      </g>
      <g fill="none" stroke="#0d0716" stroke-linecap="round">
        <path stroke-width="9" d="M44 210q6-30-2-62"/>
        <path stroke-width="4.500" d="M43 160q-22-8-30-32M42 150q20-10 24-36M43 172q20-2 32-16M20 142l-16-3M62 128l14-8"/>
      </g>
      <path fill="url(#sol)" d="M-900 200Q-300 188 200 200T1300 198V302H-900z"/>
      <g fill="#6b6384">${tombe(112, 212, .9, -6)}${tombe(168, 208, .7, 4, true)}${tombe(262, 210, .85, 7)}
        ${tombe(-50, 214, 1.1, -4, true)}${tombe(-140, 212, 1, 5)}${tombe(450, 214, 1.1, -7)}${tombe(530, 212, 1, 3, true)}</g>
      ${main(76, 250, 1.1)}${main(216, 244, .9)}${main(322, 254, 1.2)}${main(-100, 252, 1.1)}${main(480, 250, 1)}`;
  }

  // Ville de béton, câbles, éclaboussures rouges à la bombe.
  function linkin() {
    const eclats = serie(46, i => {
      const a = i * 2.4, r = 40 + (i * 37 % 46), t = 1 + (i * 13 % 7) * .8;
      return `<circle cx="${(200 + r * 1.35 * Math.cos(a)).toFixed(1)}" cy="${(150 + r * .8 * Math.sin(a)).toFixed(1)}" r="${t.toFixed(1)}"/>`;
    });
    const tours = serie(62, i => {
      const h = 22 + (i * 47 % 53), x = -900 + i * 36;
      return `<path d="M${x} 212v${-h}h${i % 3 ? 20 : 27}v${h}z"/>${i % 4 ? "" : `<path d="M${x + 9} ${212 - h}v-16h2v16z"/>`}`;
    });
    const pylone = x => `<path d="M${x - 14} 212L${x} 112 ${x + 14} 212M${x - 24} 130h48M${x - 18} 146h36M${x - 10} 184l17-22M${x + 10} 184l-17-22"/>`;
    const appuis = [-900, -330, -90, 30, 372, 490, 730, 1300];
    const cable = y => `M${appuis[0]} ${y}` + appuis.slice(1).map((x, i) => {
      const ecart = x - appuis[i];
      return `Q${x - ecart / 2} ${y + ecart * .1} ${x} ${y}`;
    }).join("");
    return `<defs>${degrade("sol", "#111112", "#1b1b1d")}</defs>
      <g fill="#c8161d"><path d="M132 150q-8-30 24-38 18-20 50-12 34-10 52 16 24 14 10 40 2 26-28 30-22 20-50 8-34 6-44-14-16-10-14-30z"/>${eclats}
        <path d="M156 180h4v34h-4zM188 190h5v42h-5zM226 184h3v28h-3zM244 176h5v46h-5z"/></g>
      <g stroke="#f1efec" stroke-linecap="square" fill="none">
        <path stroke-width="5" d="M96 196L292 100"/><path stroke-width="2" d="M110 200L306 104M90 184L262 100"/>
      </g>
      <g fill="#2f2f33">${tours}</g>
      <g fill="none" stroke="#0c0c0d" stroke-width="2.500">${appuis.slice(1, -1).map(pylone).join("")}
        <path stroke-width="1.300" d="${cable(130)}${cable(146)}"/></g>
      <path fill="url(#sol)" d="M-900 210l90-4 70 5 120-6 90 4 130-5 80 6 110-4 90 5 120-6 80 4 110-4 90 6 130-5 90 4 110-5 130 5 120-4 440 4v92H-900z"/>
      <g fill="#c8161d"><path d="M30 246l96-7-20 9 46 2-130 6zM262 262l110-9-26 9 40 1-118 8z"/></g>`;
  }

  // Un château de sorciers au bord d'un lac, des bougies qui flottent.
  function sorciers() {
    const tour = (x, l, h, toit) => `<path d="M${x} 206v${-h}h${l}v${h}z"/><path d="M${x - 3} ${206 - h}l${l / 2 + 3} ${-toit} ${l / 2 + 3} ${toit}z"/>`;
    const bougie = (x, y, e) => `<g transform="translate(${x} ${y}) scale(${e})"><circle cy="-8" r="13" fill="#ffcf5c" opacity=".22"/>
      <path fill="#f7ecd0" d="M-3 0h6v24q-3 2-6 0z"/><path fill="#ffd45e" d="M0-16q6 8 3 13-3 3-6 0-3-5 3-13z"/></g>`;
    const fenetres = [[130, 168], [130, 180], [152, 150], [152, 164], [176, 178], [188, 178], [200, 178], [200, 130], [200, 146],
      [212, 178], [224, 178], [247, 152], [247, 168], [271, 170], [271, 184], [164, 190], [236, 190]];
    return `<defs>${degrade("sol", "#1a2a58", "#2a1a3c", "#3a1020")}</defs>
      <path fill="#fdf3cf" d="M92 104a24 24 0 1 0 23 31 20 20 0 1 1-23-31z"/>
      <path fill="#16214a" d="M-900 206L-700 150-560 190-380 130-220 186-90 146 40 190 140 160 300 186 400 150 540 188 690 128 860 184 1020 142 1300 206z"/>
      <g fill="#0a0f26">${tour(122, 16, 48, 24)}${tour(144, 16, 66, 28)}${tour(189, 22, 86, 34)}${tour(239, 16, 64, 28)}${tour(263, 16, 44, 24)}
        <path d="M134 206v-38h134v38zM160 168l8-14h20v14zM212 168v-14h20l8 14z"/>
        <path d="M60 214q40-4 62-14h158q30 8 70 14z"/></g>
      <g fill="#ffcf5c">${fenetres.map(([x, y]) => `<path d="M${x - 1.5} ${y + 3}v-5q1.500-2.500 3 0v5z"/>`).join("")}</g>
      <path fill="url(#sol)" d="M-900 211H1300v91H-900z"/>
      <g stroke="#ffcf5c" stroke-linecap="round" opacity=".55">${serie(16, i => `<path stroke-width="1.500" d="M${134 + (i * 41 % 132)} ${218 + i * 2.6}h${5 + i * 7 % 12}"/>`)}</g>
      ${[[26, 176, 1], [66, 214, .8], [334, 168, 1.1], [374, 208, .8], [-40, 150, 1.1], [-110, 196, 1], [-190, 160, 1], [450, 156, 1.1], [520, 200, 1], [600, 158, 1]].map(b => bougie(...b)).join("")}`;
  }

  // Une chambre d'enfant : papier peint à nuages, parquet, jouets.
  function jouets() {
    const nuage = (x, y, e) => `<g transform="translate(${x} ${y}) scale(${e})"><path fill="#cfeafc" d="M-32 9a11 11 0 0 1 4-20 17 17 0 0 1 31-6 13 13 0 0 1 21 7 10 10 0 0 1 4 19z"/>
      <path fill="#fff" d="M-32 5a11 11 0 0 1 4-18 17 17 0 0 1 31-6 13 13 0 0 1 21 7 10 10 0 0 1 4 17z"/></g>`;
    const cube = (x, y, c, f, l, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><path fill="${f}" d="M0-30l8-7h30l-8 7zM30-30l8-7v30l-8 7z"/><path fill="${c}" d="M0-30h30v30H0z"/>
      <path fill="none" stroke="#fff8e6" stroke-width="2.500" d="M3-27h24v24H3z"/>
      <text x="15" y="-8" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#fff8e6">${l}</text></g>`;
    return `<defs>${degrade("sol", "#b56a2c", "#d08a43")}</defs>
      ${serie(36, i => nuage(-860 + (i % 18) * 124 + (i > 17 ? 62 : 0), i > 17 ? 156 : 110, .8))}
      <path fill="#fff8e6" d="M-900 188H1300v16H-900z"/><path fill="#dccfae" d="M-900 201H1300v4H-900z"/>
      <path fill="url(#sol)" d="M-900 205H1300v97H-900z"/>
      <g stroke="#8f4f1c" stroke-width="1.500" opacity=".6">${serie(41, i => `<path d="M${200 + (i - 20) * 30} 205L${200 + (i - 20) * 62} 302"/>`)}</g>
      <g transform="translate(66 236)"><ellipse cx="2" cy="2" rx="28" ry="5" fill="#6b370f" opacity=".35"/>
        <path fill="#e03a2f" d="M-12-14l-14 16h12zM12-14l14 16h-12z"/><path fill="#f4f4f4" d="M-13 0q-8-44 13-72 21 28 13 72z"/>
        <path fill="#e03a2f" d="M-9.500-50q3-12 9.500-22 6.500 10 9.500 22z"/><circle cy="-32" r="6.500" fill="#35a7e8" stroke="#8a96a3" stroke-width="2.500"/><path fill="#e03a2f" d="M-3-16h6v18h-6z"/></g>
      ${cube(134, 240, "#e03a2f", "#a8241c", "L")}${cube(172, 242, "#2c7fd6", "#1b5599", "I")}${cube(210, 240, "#35a853", "#22713a", "M")}${cube(248, 242, "#f2a81d", "#b87708", "A")}${cube(193, 204, "#8a4fc4", "#5d2f8a", "4", -5)}
      <g transform="translate(338 220)"><ellipse cx="3" cy="23" rx="24" ry="5" fill="#6b370f" opacity=".35"/><circle r="23" fill="#fff8e6"/>
        <path fill="#e03a2f" d="M0-23a23 23 0 0 1 20 11.500L0 0z"/><path fill="#2c7fd6" d="M20 11.500A23 23 0 0 1 0 23V0z"/><path fill="#35a853" d="M-20 11.500a23 23 0 0 1 0-23L0 0z"/><circle r="4" fill="#fff8e6"/></g>`;
  }

  const LISTE = {
    piscine: { nom: "Californication", barre: "#0b86c4", scene: piscine },
    thriller: { nom: "Thriller", barre: "#120a24", scene: thriller },
    linkin: { nom: "Linkin Park", barre: "#77777b", scene: linkin },
    sorciers: { nom: "Harry Potter", barre: "#0d1638", scene: sorciers },
    jouets: { nom: "Toy Story", barre: "#4fb3ee", scene: jouets }
  };

  const galerie = document.getElementById("galerie");
  const menu = document.getElementById("themes");
  const choix = document.getElementById("choix-theme");
  let actuel = "piscine";
  // Le choix est gardé sur l'appareil ; certains navigateurs privés le refusent.
  try { actuel = localStorage.getItem("theme") ?? actuel; } catch {}
  if (!Object.hasOwn(LISTE, actuel)) actuel = "piscine";

  function appliquer(id) {
    actuel = id;
    galerie.dataset.theme = id;
    document.getElementById("decor").innerHTML = LISTE[id].scene();
    for (const b of choix.children) b.setAttribute("aria-pressed", b.dataset.id === id);
  }

  for (const [id, { nom }] of Object.entries(LISTE)) {
    const b = document.createElement("button");
    b.type = "button";
    b.dataset.id = id;
    b.textContent = nom;
    b.addEventListener("click", () => {
      appliquer(id);
      try { localStorage.setItem("theme", id); } catch {}
      ambiance(true);
      menu.open = false;
      menu.firstElementChild.focus();
    });
    choix.append(b);
  }
  document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
  menu.addEventListener("keydown", e => {
    if (e.key === "Escape") { menu.open = false; menu.firstElementChild.focus(); }
  });
  appliquer(actuel);

  // Couleur de la barre du navigateur : noire à l'accueil, celle du thème ensuite.
  function ambiance(dansGalerie) {
    const couleur = dansGalerie ? LISTE[actuel].barre : "#000000";
    document.body.style.background = couleur;
    document.querySelector("meta[name=theme-color]").content = couleur;
  }

  return { ambiance };
})();

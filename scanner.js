// Ouvre l'appareil photo et cherche le code-barres du CD.
// Les images restent dans le téléphone : rien n'est envoyé.
const Scanner = (() => {
  const boite = document.getElementById("scanner");
  const video = document.getElementById("video");
  const message = document.getElementById("msg-scanner");
  const toile = document.createElement("canvas");
  const ctx = toile.getContext("2d", { willReadFrequently: true });
  const normaliser = t => t.replace(/\s/g, "").toUpperCase();

  function erreur(e) {
    if (e.name === "NotAllowedError")
      return new Error("Autorise l'appareil photo dans ton navigateur, ou continue sans scanner.");
    if (e.name === "NotFoundError")
      return new Error("Aucun appareil photo trouvé. Continue sans scanner.");
    return new Error("L'appareil photo ne démarre pas. Continue sans scanner.");
  }

  function lireImage() {
    const echelle = Math.min(1, 1920 / Math.max(video.videoWidth, video.videoHeight));
    toile.width = Math.round(video.videoWidth * echelle);
    toile.height = Math.round(video.videoHeight * echelle);
    ctx.drawImage(video, 0, 0, toile.width, toile.height);
    return Lecteur.lire(ctx.getImageData(0, 0, toile.width, toile.height));
  }

  // Renvoie true si le code attendu est lu, false si on ferme avant.
  async function chercher(attendu) {
    if (!navigator.mediaDevices?.getUserMedia) throw erreur({});
    let ferme = false;
    let flux = null;
    const fermer = () => { ferme = true; };
    const clavier = e => { if (e.key === "Escape") fermer(); };
    const cache = () => { if (document.hidden) fermer(); };
    const bouton = document.getElementById("fermer");
    bouton.addEventListener("click", fermer);
    addEventListener("keydown", clavier);
    document.addEventListener("visibilitychange", cache);
    message.textContent = "Place le code-barres du CD dans le cadre.";
    boite.hidden = false;
    bouton.focus();
    try {
      flux = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: "environment", width: { ideal: 1920 }, height: { ideal: 1080 } }
      });
      if (ferme) return false;
      video.srcObject = flux;
      await video.play();
      while (!ferme) {
        if (video.videoWidth) {
          const texte = lireImage();
          if (texte !== null) {
            if (normaliser(texte) === normaliser(attendu)) return true;
            message.textContent = "Ce n'est pas le bon code-barres.";
          }
        }
        await new Promise(ok => setTimeout(ok, 120));
      }
      return false;
    } catch (e) {
      if (ferme) return false;
      throw erreur(e);
    } finally {
      flux?.getTracks().forEach(p => p.stop());
      video.srcObject = null;
      boite.hidden = true;
      bouton.removeEventListener("click", fermer);
      removeEventListener("keydown", clavier);
      document.removeEventListener("visibilitychange", cache);
    }
  }

  return { chercher };
})();

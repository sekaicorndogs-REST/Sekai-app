// Page publique du client : sa carte de fidélité. Volontairement séparée de l'app de
// gestion (aucun React, aucun code interne envoyé au client).
type Rep = { resultat: string | null; nombre: number; objectif: number; cadeau: string; wallet?: boolean; carte: { secret: string; tampons: number; cadeaux: number } | null };

const TEXTES = {
  fr: { titre: "Ma carte de fidélité", charge: "Un instant…", tampon: "Tampon ajouté, merci !", cadeau: (c: string) => `Bon appétit ! ${c}.`,
    deja_moi: "Ce tampon est déjà sur ta carte.", utilise: "Ce QR a déjà servi. Demande-en un nouveau au comptoir.", expire: "Ce QR a expiré. Demande-en un nouveau au comptoir.", invalide: "QR non reconnu. Demande-en un nouveau au comptoir.",
    pas_assez: "Il te manque encore des tampons pour le cadeau.", sur: (n: number, o: number) => `${n} sur ${o}`, reste: (r: number, c: string) => `Encore ${r} tampon${r > 1 ? "s" : ""} : ${c}`,
    pleine: "Cadeau à prendre !", montre: (c: string) => `${c}. Dis-le au comptoir.`, vide: "Pas encore de carte", videTxt: (o: number, c: string) => `Au comptoir, demande ton tampon à chaque commande. ${o} tampons = ${c}.`,
    partage: "Garder ma carte sur un autre téléphone", copie: "Lien copié. Garde-le pour toi.", garde: "Ta carte est enregistrée sur ce téléphone. Aucun nom, aucun numéro demandé.", panne: "Pas de réseau. Ton tampon n'est pas perdu, réessaie.", encore: "Réessayer",
    walletApple: "Ajouter à Apple Wallet", walletGoogle: "Ajouter à Google Wallet", walletPanne: "Le Wallet ne répond pas. Tes tampons sont bien là, réessaie plus tard.",
    remplace: "Remplacer la carte de ce téléphone par celle du lien ?" },
  nl: { titre: "Mijn klantenkaart", charge: "Even geduld…", tampon: "Stempel toegevoegd, bedankt!", cadeau: (c: string) => `Smakelijk! ${c}.`,
    deja_moi: "Deze stempel staat al op je kaart.", utilise: "Deze QR is al gebruikt. Vraag een nieuwe aan de toog.", expire: "Deze QR is verlopen. Vraag een nieuwe aan de toog.", invalide: "QR niet herkend. Vraag een nieuwe aan de toog.",
    pas_assez: "Je hebt nog niet genoeg stempels voor het cadeau.", sur: (n: number, o: number) => `${n} van ${o}`, reste: (r: number, c: string) => `Nog ${r} stempel${r > 1 ? "s" : ""}: ${c}`,
    pleine: "Je cadeau staat klaar!", montre: (c: string) => `${c}. Zeg het aan de toog.`, vide: "Nog geen kaart", videTxt: (o: number, c: string) => `Vraag je stempel aan de toog bij elke bestelling. ${o} stempels = ${c}.`,
    partage: "Mijn kaart op een andere telefoon", copie: "Link gekopieerd. Hou hem voor jezelf.", garde: "Je kaart is op deze telefoon bewaard. Geen naam, geen nummer nodig.", panne: "Geen netwerk. Je stempel is niet verloren, probeer opnieuw.", encore: "Opnieuw",
    walletApple: "Toevoegen aan Apple Wallet", walletGoogle: "Toevoegen aan Google Wallet", walletPanne: "Wallet antwoordt niet. Je stempels zijn bewaard, probeer later opnieuw.",
    remplace: "De kaart op deze telefoon vervangen door die van de link?" },
  en: { titre: "My loyalty card", charge: "One moment…", tampon: "Stamp added, thank you!", cadeau: (c: string) => `Enjoy! ${c}.`,
    deja_moi: "This stamp is already on your card.", utilise: "This QR was already used. Ask for a new one at the counter.", expire: "This QR has expired. Ask for a new one at the counter.", invalide: "QR not recognised. Ask for a new one at the counter.",
    pas_assez: "You need more stamps for the reward.", sur: (n: number, o: number) => `${n} of ${o}`, reste: (r: number, c: string) => `${r} more stamp${r > 1 ? "s" : ""}: ${c}`,
    pleine: "Your reward is ready!", montre: (c: string) => `${c}. Tell us at the counter.`, vide: "No card yet", videTxt: (o: number, c: string) => `Ask for your stamp at the counter with every order. ${o} stamps = ${c}.`,
    partage: "Keep my card on another phone", copie: "Link copied. Keep it to yourself.", garde: "Your card is saved on this phone. No name, no number needed.", panne: "No network. Your stamp isn't lost, try again.", encore: "Try again",
    walletApple: "Add to Apple Wallet", walletGoogle: "Add to Google Wallet", walletPanne: "Wallet isn't responding. Your stamps are safe, try again later.",
    remplace: "Replace the card on this phone with the one from the link?" },
};
const l = navigator.language.slice(0, 2);
const langue = (l === "nl" || l === "fr" ? l : "en") as keyof typeof TEXTES;
const T = TEXTES[langue];
document.documentElement.lang = langue;
document.title = T.titre;
document.getElementById("titre")!.textContent = T.titre;
const app = document.getElementById("app")!;

// Tout passe par `textContent` : le libellé du cadeau est saisi par le gérant.
function el(tag: string, classe = "", texte = "") {
  const e = document.createElement(tag); if (classe) e.className = classe; if (texte) e.textContent = texte; return e;
}

async function appeler(corps: object): Promise<Rep> {
  const r = await fetch("/api/carte", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps), signal: AbortSignal.timeout(12000) });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

function afficher(d: Rep) {
  app.replaceChildren();
  const bien = d.resultat === "tampon" || d.resultat === "cadeau";
  if (d.resultat) app.append(el("div", `msg ${bien ? "bien" : "non"}`, d.resultat === "cadeau" ? T.cadeau(d.cadeau) : (T as any)[d.resultat]));
  if (!d.carte) {
    if (!d.resultat || d.resultat === "pas_assez") app.append(el("div", "msg", T.vide), el("p", "petit", T.videTxt(d.objectif, d.cadeau)));
    return;
  }
  const n = d.carte.tampons, pleine = n >= d.objectif;
  const c = el("div", `carte${pleine ? " pleine" : ""}`);
  c.append(el("div", "compte", pleine ? T.pleine : T.sur(n, d.objectif)), el("div", "sous", pleine ? T.montre(d.cadeau) : T.reste(d.objectif - n, d.cadeau)));
  const g = el("div", "grille"); g.setAttribute("aria-hidden", "true");
  for (let i = 1; i <= d.objectif; i++) {
    const ok = i <= n, t = el("div", `t${ok ? " ok" : ""}${ok && d.resultat === "tampon" && i > n - d.nombre ? " neuf" : ""}`, ok ? "" : String(i));
    if (ok) { const im = document.createElement("img"); im.src = "/logo-sekai.png"; im.alt = ""; t.append(im); }
    g.append(t);
  }
  c.append(g);
  const lien = `${location.origin}/carte.html#c=${d.carte.secret}`;
  const b = el("button", "", T.partage) as HTMLButtonElement;
  b.onclick = async () => {
    try { if (navigator.share) await navigator.share({ title: T.titre, url: lien }); else { await navigator.clipboard.writeText(lien); b.textContent = T.copie; } }
    catch { /* partage annulé */ }
  };
  app.append(c);
  if (d.wallet) {
    const android = /android/i.test(navigator.userAgent);
    const w = el("a", "wallet", android ? T.walletGoogle : T.walletApple) as HTMLAnchorElement;
    w.href = `/api/carte?wallet=${android ? "google" : "apple"}`;
    app.append(w);
  }
  app.append(b, el("p", "petit", T.garde));
}

// Le QR porte son jeton après le `#` : il ne part ni dans les journaux du serveur ni
// dans le cache de l'app installée sur les téléphones de l'équipe.
async function demarrer() {
  const h = new URLSearchParams(location.hash.slice(1));
  const jeton = h.get("t"), secret = h.get("c");
  app.replaceChildren(el("div", "msg", T.charge));
  try {
    let d = await appeler(jeton ? { jeton } : {});
    if (secret && secret !== d.carte?.secret && (!d.carte || confirm(T.remplace))) d = await appeler({ secret });
    history.replaceState(null, "", location.pathname);
    afficher(d);
    if (h.get("w")) app.prepend(el("div", "msg non", T.walletPanne));
  } catch {
    const b = el("button", "", T.encore) as HTMLButtonElement; b.onclick = demarrer;
    app.replaceChildren(el("div", "msg non", T.panne), b);
  }
}
window.addEventListener("hashchange", () => { if (location.hash.length > 1) demarrer(); });
demarrer();

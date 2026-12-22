// Carte de fidélité du client, appelée via /api/carte (réécriture dans vercel.json).
//
// 1. LE COOKIE. Safari efface au bout de 7 jours tout ce qu'une page écrit elle-même
//    (localStorage, cookie JavaScript) ; un cookie posé par le SERVEUR tient plus d'un
//    an. Sans lui, un client qui ne revient pas dans la semaine perdrait ses tampons.
// 2. LE WALLET (Apple et Google), signé par WalletWallet. Sa clé est dans la table
//    `integrations_comptes` (RLS sans policy) ; sans elle, le Wallet est masqué. Une panne du Wallet ne bloque JAMAIS un tampon.
//
// Pas de dossier api/ chez Vercel : le dossier du projet contient un espace, et Vercel
// refuse alors tout le déploiement.
const BASE = Deno.env.get("SUPABASE_URL")!;
const CLE = Deno.env.get("SUPABASE_ANON_KEY")!;
const SERVICE = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const SITE = "https://project-ynxry.vercel.app";
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
// Rue Neuve : mêmes coordonnées que la météo de l'app.
const LIEU = { latitude: 50.8528, longitude: 4.3548 };

type Carte = { secret: string; tampons: number; wallet_serie: string | null; wallet_google: string | null; wallet_a_jour: boolean };

const rep = (statut: number, corps: unknown, cookie?: string) =>
  new Response(JSON.stringify(corps), {
    status: statut,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...(cookie ? { "Set-Cookie": cookie } : {}) },
  });

const base = (chemin: string, cle: string, options: RequestInit = {}) =>
  fetch(BASE + "/rest/v1/" + chemin, {
    ...options,
    headers: { apikey: cle, Authorization: "Bearer " + cle, "Content-Type": "application/json", ...(options.headers || {}) },
    signal: AbortSignal.timeout(8000),
  });

// Gardée en mémoire tant que la fonction reste chaude : une lecture, pas une par client.
let cleWallet: string | null = null;
async function wallet(): Promise<string> {
  if (cleWallet) return cleWallet;
  const r = await base("integrations_comptes?fournisseur=eq.walletwallet&actif=is.true&select=secret", SERVICE).catch(() => null);
  cleWallet = r?.ok ? (await r.json())[0]?.secret || null : null;
  return cleWallet || "";
}

const majCarte = (secret: string, champs: Record<string, unknown>) =>
  base("fidelite_cartes?secret=eq." + secret, SERVICE, { method: "PATCH", body: JSON.stringify(champs) });

/** `habille` : logo, couleurs et bannière de tampons, réservés au plan payant ou à l'essai. */
function contenu(c: Carte, r: { objectif: number; cadeau: string }, habille: boolean) {
  const pleine = c.tampons >= r.objectif;
  const reste = r.objectif - c.tampons;
  // Bannières dessinées d'avance dans public/wallet pour ces trois objectifs seulement.
  const banniere = [5, 8, 10].includes(r.objectif) ? `${r.objectif}-${Math.min(c.tampons, r.objectif)}` : "fond";
  const compte = { label: "TAMPONS", value: `${c.tampons} / ${r.objectif}`, changeMessage: "Tu as maintenant %@ tampons" };
  return {
    organizationName: "Sekaï Corndogs",
    description: "Carte de fidélité Sekaï Corndogs",
    logoText: "Sekaï Corndogs",
    // Pas de code-barres : c'est le client qui scanne, un QR ici prête à confusion.
    ...(habille
      ? { color: "#faebd7", logoURL: SITE + "/wallet/logo.png", iconURL: SITE + "/pwa-192.png", stripURL: `${SITE}/wallet/${banniere}.png`, headerFields: [compte] }
      : { colorPreset: "red", primaryFields: [compte] }),
    secondaryFields: pleine
      ? [{ label: "CADEAU À PRENDRE", value: r.cadeau }, { label: "OÙ", value: "Au comptoir" }]
      : [{ label: "PROCHAIN CADEAU", value: r.cadeau }, { label: "ENCORE", value: `${reste} tampon${reste > 1 ? "s" : ""}` }],
    backFields: [
      { label: "Ma carte", value: `${SITE}/carte.html#c=${c.secret}` },
      { label: "Adresse", value: "Rue Neuve, Bruxelles" },
      { label: "Instagram", value: "@sekaicorndogs" },
    ],
    locations: [{ ...LIEU, relevantText: pleine ? "Ton cadeau t'attend chez Sekaï !" : `Sekaï est tout près : ${c.tampons} tampons sur ${r.objectif}` }],
  };
}

/** Crée ou met à jour la carte Wallet. Le PUT remplace tout : on renvoie le corps entier. */
async function synchroniser(secret: string, forcer = true) {
  const [rc, rr] = await Promise.all([
    base(`fidelite_cartes?secret=eq.${secret}&select=secret,tampons,wallet_serie,wallet_google,wallet_a_jour`, SERVICE),
    base("fidelite_reglages?id=eq.1&select=objectif,cadeau", SERVICE),
  ]);
  if (!rc.ok || !rr.ok) throw new Error("base");
  const c: Carte | undefined = (await rc.json())[0];
  if (!c) throw new Error("carte inconnue");
  const partage = (s: string | null) => (s ? "https://pass.walletwallet.dev/p/" + encodeURIComponent(s) : null);
  // Déjà créée et à jour : rien à envoyer, donc rien de décompté du quota mensuel.
  if (!forcer && c.wallet_serie && c.wallet_a_jour) return { apple: null, google: c.wallet_google, partage: partage(c.wallet_serie) };
  const r = (await rr.json())[0];
  const cle = await wallet();
  const envoyer = (habille: boolean) =>
    fetch("https://api.walletwallet.dev/api/passes" + (c.wallet_serie ? "/" + encodeURIComponent(c.wallet_serie) : ""), {
      method: c.wallet_serie ? "PUT" : "POST",
      headers: { Authorization: "Bearer " + cle, "Content-Type": "application/json" },
      body: JSON.stringify(contenu(c, r, habille)),
      signal: AbortSignal.timeout(10000),
    });
  let x = await envoyer(true);
  // Fin d'essai : l'habillage est refusé, on garde une carte simple plutôt que rien.
  if ([400, 402, 403, 422].includes(x.status)) x = await envoyer(false);
  const texte = await x.text();
  if (!x.ok) {
    // Trace lisible en base : quota dépassé, champ réservé au plan payant…
    await majCarte(secret, { wallet_a_jour: false, wallet_erreur: `${x.status} ${texte}`.slice(0, 300) });
    throw new Error("wallet " + x.status);
  }
  let d: Record<string, string> = {};
  try { d = JSON.parse(texte); } catch { /* réponse sans corps utile */ }
  const google = d.googleSaveUrl || c.wallet_google;
  await majCarte(secret, { wallet_serie: d.serialNumber || c.wallet_serie, wallet_google: google, wallet_a_jour: true, wallet_erreur: null });
  // Seule la CRÉATION renvoie le fichier Apple (vérifié le 22/12/2026) : ensuite, page de partage.
  return { apple: d.applePass || null, google, partage: d.shareUrl || partage(c.wallet_serie) };
}

const https = (u?: string | null) => (u && u.startsWith("https://") ? u : null);

Deno.serve(async (req) => {
  const duCookie = (req.headers.get("cookie") || "").match(/(?:^|;\s*)sekai_carte=([^;]+)/)?.[1];
  const cookie = duCookie && UUID.test(duCookie) ? duCookie : null;

  // Bouton « Ajouter au Wallet » : une vraie navigation, car iOS n'ouvre la feuille
  // Wallet que sur un fichier servi avec le bon type.
  if (req.method === "GET") {
    const vers = new URL(req.url).searchParams.get("wallet");
    if (vers !== "apple" && vers !== "google") return rep(405, { erreur: "methode" });
    const retour = (u: string) => new Response(null, { status: 302, headers: { Location: u, "Cache-Control": "no-store" } });
    if (!cookie || !(await wallet())) return retour(SITE + "/carte.html");
    try {
      const w = await synchroniser(cookie, false);
      if (vers === "google") return retour(https(w.google) || https(w.partage) || SITE + "/carte.html#w=panne");
      if (w.apple) {
        return new Response(Uint8Array.from(atob(w.apple), (c) => c.charCodeAt(0)), {
          headers: { "Content-Type": "application/vnd.apple.pkpass", "Content-Disposition": 'attachment; filename="sekai.pkpass"', "Cache-Control": "no-store" },
        });
      }
      return retour(https(w.partage) || SITE + "/carte.html#w=panne");
    } catch {
      return retour(SITE + "/carte.html#w=panne");
    }
  }
  if (req.method !== "POST") return rep(405, { erreur: "methode" });

  const { jeton, secret } = await req.json().catch(() => ({}));
  const s = [secret, cookie].find((x) => typeof x === "string" && UUID.test(x)) || null;
  const j = typeof jeton === "string" && /^[0-9a-f]{32}$/.test(jeton) ? jeton : jeton ? "invalide" : null;
  try {
    const r = await base("rpc/fidelite_carte", CLE, { method: "POST", body: JSON.stringify({ p_secret: s, p_jeton: j }) });
    if (!r.ok) throw new Error("base " + r.status);
    const d = await r.json();
    const actif = !!(await wallet());
    if (actif && d.carte && (d.resultat === "tampon" || d.resultat === "cadeau")) {
      // Après la réponse : le client n'attend pas, et un échec est noté en base.
      const maj = async () => {
        const c = await base(`fidelite_cartes?secret=eq.${d.carte.secret}&select=wallet_serie`, SERVICE);
        if (c.ok && (await c.json())[0]?.wallet_serie) await synchroniser(d.carte.secret);
      };
      // deno-lint-ignore no-explicit-any
      (globalThis as any).EdgeRuntime?.waitUntil(maj().catch(() => {}));
    }
    return rep(200, { ...d, wallet: actif }, d.carte ? `sekai_carte=${d.carte.secret}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax` : undefined);
  } catch {
    return rep(502, { erreur: "reseau" });
  }
});

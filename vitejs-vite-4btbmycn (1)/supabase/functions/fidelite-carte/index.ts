// Carte de fidélité du client. Cette fonction n'existe que pour UNE raison : le
// cookie. Safari efface au bout de 7 jours tout ce qu'une page écrit elle-même
// (localStorage, cookie JavaScript) ; un cookie posé par le SERVEUR tient plus d'un
// an. Sans elle, un client qui ne revient pas dans la semaine perdrait ses tampons.
//
// Appelée via /api/carte (réécriture dans vercel.json) : le cookie appartient donc au
// site. Elle ne peut pas vivre dans un dossier api/ de Vercel : le dossier du projet
// contient un espace, et Vercel refuse alors toute fonction.
const BASE = Deno.env.get("SUPABASE_URL")!;
const CLE = Deno.env.get("SUPABASE_ANON_KEY")!;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

const rep = (statut: number, corps: unknown, cookie?: string) =>
  new Response(JSON.stringify(corps), {
    status: statut,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...(cookie ? { "Set-Cookie": cookie } : {}) },
  });

Deno.serve(async (req) => {
  if (req.method !== "POST") return rep(405, { erreur: "methode" });
  const { jeton, secret } = await req.json().catch(() => ({}));
  const cookie = (req.headers.get("cookie") || "").match(/(?:^|;\s*)sekai_carte=([^;]+)/)?.[1];
  const s = [secret, cookie].find((x) => typeof x === "string" && UUID.test(x)) || null;
  const j = typeof jeton === "string" && /^[0-9a-f]{32}$/.test(jeton) ? jeton : jeton ? "invalide" : null;
  try {
    const r = await fetch(BASE + "/rest/v1/rpc/fidelite_carte", {
      method: "POST",
      headers: { apikey: CLE, Authorization: "Bearer " + CLE, "Content-Type": "application/json" },
      body: JSON.stringify({ p_secret: s, p_jeton: j }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error("base " + r.status);
    const d = await r.json();
    return rep(200, d, d.carte ? `sekai_carte=${d.carte.secret}; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax` : undefined);
  } catch {
    return rep(502, { erreur: "reseau" });
  }
});

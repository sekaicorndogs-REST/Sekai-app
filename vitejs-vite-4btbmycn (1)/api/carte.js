// Carte de fidélité du client. Cette fonction n'existe que pour UNE raison : le
// cookie. Safari efface au bout de 7 jours tout ce qu'une page écrit elle-même
// (localStorage, cookie JavaScript) ; un cookie posé par le SERVEUR tient plus d'un
// an. Sans elle, un client qui ne revient pas dans la semaine perdrait ses tampons.
const URL_BASE = 'https://ldpxgfgcnlzktaymtnwd.supabase.co';
// Clé publique (anon), la même que dans l'app : elle n'ouvre que les fonctions.
const CLE = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxkcHhnZmdjbmx6a3RheW10bndkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxOTgyMTAsImV4cCI6MjA5MTc3NDIxMH0.N_yUwjRvBM9rfxu0Xj-FCCGJ9eJ3UomPZdcUYAb8B8s';
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'methode' });
  const { jeton, secret } = req.body || {};
  const cookie = (req.headers.cookie || '').match(/(?:^|;\s*)sekai_carte=([^;]+)/)?.[1];
  const s = [secret, cookie].find(x => typeof x === 'string' && UUID.test(x)) || null;
  const j = typeof jeton === 'string' && /^[0-9a-f]{32}$/.test(jeton) ? jeton : jeton ? 'invalide' : null;
  try {
    const r = await fetch(URL_BASE + '/rest/v1/rpc/fidelite_carte', {
      method: 'POST',
      headers: { apikey: CLE, Authorization: 'Bearer ' + CLE, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_secret: s, p_jeton: j }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error('base ' + r.status);
    const d = await r.json();
    if (d.carte) res.setHeader('Set-Cookie', 'sekai_carte=' + d.carte.secret + '; Path=/; Max-Age=34560000; HttpOnly; Secure; SameSite=Lax');
    return res.status(200).json(d);
  } catch {
    return res.status(502).json({ erreur: 'reseau' });
  }
}

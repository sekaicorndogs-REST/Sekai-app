import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { CheckCircle, Gift, QrCode, X } from "lucide-react";

const FONT = "'Poppins', sans-serif";
const CARTE: React.CSSProperties = { background: "#fff", border: "1px solid #efe0c9", borderRadius: "16px", padding: "1rem", color: "#3d1a0a", fontFamily: FONT };
const CHAMP: React.CSSProperties = { background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.7rem 0.8rem", fontSize: "1rem", color: "#3d1a0a", fontFamily: FONT, boxSizing: "border-box", width: "100%" };
const bouton = (fond: string, texte = "#fff"): React.CSSProperties => ({ background: fond, color: texte, border: "none", borderRadius: "16px", padding: "1rem", width: "100%", fontSize: "1.05rem", fontWeight: 700, fontFamily: FONT, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.6rem" });
// Dans l'app Android l'origine est « localhost » : le QR doit viser le vrai site.
const SITE = location.hostname.endsWith(".vercel.app") ? location.origin : "https://project-ynxry.vercel.app";

/** Écran de l'équipe : montrer un QR à usage unique, que le client scanne. */
export function Fidelite({ user, isAdmin, rpc, flash, onReglages }: { user: any; isAdmin: boolean; rpc: (nom: string, corps: any) => Promise<any>; flash: (m: string) => void; onReglages: (r: any) => void }) {
  const [reglages, setReglages] = useState<any>(null);
  const [admin, setAdmin] = useState<any>(null);
  const [qr, setQr] = useState<{ jeton: string; type: string; image: string; fin: number } | null>(null);
  const [etat, setEtat] = useState<{ fait?: boolean; tampons?: number; expire?: boolean }>({});
  const [reste, setReste] = useState(0);
  const [envoi, setEnvoi] = useState(false);
  const [objectif, setObjectif] = useState("");
  const [cadeau, setCadeau] = useState("");
  const vivant = useRef(true);
  const moi = { p_id: user.id, p_mdp: user.password };

  async function charger() {
    try {
      const r = await rpc("fidelite_reglages_lire", {});
      setReglages(r); onReglages(r); setObjectif(String(r.objectif)); setCadeau(r.cadeau);
      if (isAdmin) { const a = await rpc("fidelite_admin", moi); if (!a.erreur) setAdmin(a); }
    } catch { flash("❌ Carte de fidélité indisponible"); }
  }
  useEffect(() => { vivant.current = true; charger(); return () => { vivant.current = false; }; }, []);

  async function montrer(type: "tampon" | "cadeau") {
    setEnvoi(true);
    try {
      const r = await rpc("fidelite_creer_jeton", { ...moi, p_type: type });
      if (r.erreur) { flash(r.erreur === "inactif" ? "⚠️ La carte n'est pas encore lancée" : "❌ Reconnecte-toi à l'app"); return; }
      const image = await QRCode.toDataURL(`${SITE}/carte.html#t=${r.jeton}`, { margin: 2, width: 640, errorCorrectionLevel: "M" });
      setEtat({}); setReste(180);
      // Compte à rebours sur l'horloge du téléphone, pas sur l'heure du serveur.
      setQr({ jeton: r.jeton, type, image, fin: Date.now() + 180000 });
    } catch { flash("❌ Pas de réseau, réessaie"); }
    finally { setEnvoi(false); }
  }

  useEffect(() => {
    if (!qr || etat.fait || etat.expire) return;
    let occupe = false;
    const t = setInterval(async () => {
      setReste(Math.max(0, Math.round((qr.fin - Date.now()) / 1000)));
      if (occupe) return;
      occupe = true;
      try {
        const e = await rpc("fidelite_etat_jeton", { p_jeton: qr.jeton });
        if (!vivant.current) return;
        if (e?.utilise) { setEtat({ fait: true, tampons: e.tampons }); try { navigator.vibrate?.(120); } catch { /* sans vibration */ } if (isAdmin) charger(); }
        else if (e?.expire) setEtat({ expire: true });
      } catch { /* on redemande au tour suivant */ }
      occupe = false;
    }, 1500);
    return () => clearInterval(t);
  }, [qr, etat.fait, etat.expire]);

  async function regler(maj: any) {
    setEnvoi(true);
    try {
      const a = await rpc("fidelite_admin", { ...moi, p_maj: maj });
      if (a.erreur) throw new Error();
      setAdmin(a); setReglages(a); onReglages(a); setObjectif(String(a.objectif)); setCadeau(a.cadeau);
      flash("✅ Enregistré");
    } catch { flash("❌ Pas enregistré, réessaie"); }
    finally { setEnvoi(false); }
  }

  if (!reglages) return <div style={{ padding: "2rem", textAlign: "center", fontFamily: FONT, color: "#8a6238" }}>Chargement…</div>;

  if (qr) return (
    <div style={{ padding: "1rem 1.1rem", display: "flex", flexDirection: "column", gap: "0.8rem", fontFamily: FONT }}>
      {etat.fait ? (
        <div role="status" style={{ ...CARTE, background: "#1f6e42", color: "#fff", border: "none", textAlign: "center", padding: "2rem 1rem" }}>
          <CheckCircle size={54} />
          <div style={{ fontSize: "1.4rem", fontWeight: 800, marginTop: "0.5rem" }}>{qr.type === "cadeau" ? "Cadeau validé" : "Tampon ajouté"}</div>
          <div style={{ marginTop: "0.2rem" }}>{qr.type === "cadeau" ? `À donner : ${reglages.cadeau}` : (etat.tampons ?? 0) >= reglages.objectif ? "Carte pleine : le cadeau est à prendre !" : `Le client en a ${etat.tampons} sur ${reglages.objectif}`}</div>
        </div>
      ) : etat.expire ? (
        <div role="status" style={{ ...CARTE, textAlign: "center" }}><b>Ce QR a expiré.</b><br />Refais-en un pour le client.</div>
      ) : (
        <div style={{ ...CARTE, textAlign: "center" }}>
          <div style={{ fontWeight: 800, fontSize: "1.1rem", color: qr.type === "cadeau" ? "#1f6e42" : "#e8213a" }}>{qr.type === "cadeau" ? `Cadeau : ${reglages.cadeau}` : "1 tampon"}</div>
          <div style={{ fontSize: "0.88rem", color: "#8a6238" }}>Le client scanne avec son appareil photo</div>
          <img src={qr.image} alt="QR à scanner par le client" style={{ width: "100%", maxWidth: "320px", display: "block", margin: "0.4rem auto" }} />
          <div style={{ fontSize: "0.82rem", color: "#8a6238" }}>Valable encore {Math.floor(reste / 60)}:{String(reste % 60).padStart(2, "0")}</div>
          {qr.type === "cadeau" && <div style={{ fontSize: "0.82rem", fontWeight: 600, marginTop: "0.3rem" }}>Attends l'écran vert avant de donner le cadeau.</div>}
        </div>
      )}
      {(etat.fait || etat.expire) && <button disabled={envoi} onClick={() => montrer("tampon")} style={bouton("#e8213a")}><QrCode size={20} /> {etat.fait ? "Client suivant" : "Nouveau QR"}</button>}
      <button onClick={() => { setQr(null); setEtat({}); }} style={bouton("#fff8f0", "#8a6238")}><X size={18} /> Fermer</button>
    </div>
  );

  const nObj = parseInt(objectif, 10);
  const valide = nObj >= 2 && nObj <= 50 && cadeau.trim().length > 0;
  return (
    <div style={{ padding: "1rem 1.1rem", display: "flex", flexDirection: "column", gap: "0.8rem", fontFamily: FONT, color: "#3d1a0a" }}>
      {!reglages.actif && <div style={{ ...CARTE, background: "#fffbe6", borderColor: "#fde68a", fontSize: "0.88rem" }}><b>Pas encore lancée.</b> {isAdmin ? "Seuls les gérants peuvent donner des tampons, pour tester." : "Les gérants vont bientôt l'ouvrir."}</div>}
      {(reglages.actif || isAdmin) && (<>
        <button disabled={envoi} onClick={() => montrer("tampon")} style={{ ...bouton("#e8213a"), padding: "1.6rem 1rem", fontSize: "1.25rem" }}><QrCode size={26} /> Donner un tampon</button>
        <button disabled={envoi} onClick={() => montrer("cadeau")} style={bouton("#1f6e42")}><Gift size={20} /> Donner le cadeau</button>
      </>)}
      <div style={{ ...CARTE, fontSize: "0.88rem", lineHeight: 1.55 }}>
        <b>La règle :</b> 1 commande payée = 1 tampon. {reglages.objectif} tampons = {reglages.cadeau}.
      </div>
      {admin && (<>
        <div style={CARTE}>
          <b style={{ fontSize: "0.95rem" }}>Résultats</b>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.7rem", marginTop: "0.6rem" }}>
            {[["Cartes créées", admin.cartes], ["Clients revenus", admin.revenus], ["Tampons, 30 jours", admin.tampons_30j], ["Cadeaux, 30 jours", admin.cadeaux_30j]].map(([n, v]) => (
              <div key={n}><div style={{ fontSize: "1.4rem", fontWeight: 800 }}>{v}</div><div style={{ fontSize: "0.78rem", color: "#8a6238" }}>{n}</div></div>
            ))}
          </div>
          {admin.equipe.length > 0 && <div style={{ borderTop: "1px solid #efe0c9", marginTop: "0.7rem", paddingTop: "0.6rem", fontSize: "0.85rem" }}>
            <div style={{ color: "#8a6238", fontSize: "0.78rem" }}>Donnés par, 30 jours</div>
            {admin.equipe.map((e: any) => <div key={e.nom} style={{ display: "flex", justifyContent: "space-between", marginTop: "0.25rem" }}><span>{e.nom}</span><b>{e.tampons} tampon{e.tampons > 1 ? "s" : ""}, {e.cadeaux} cadeau{e.cadeaux > 1 ? "x" : ""}</b></div>)}
          </div>}
        </div>
        <div style={{ ...CARTE, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          <b style={{ fontSize: "0.95rem" }}>Réglages</b>
          <label style={{ fontSize: "0.82rem", color: "#8a6238" }}>Tampons pour un cadeau<input inputMode="numeric" value={objectif} onChange={e => setObjectif(e.target.value)} style={CHAMP} /></label>
          <label style={{ fontSize: "0.82rem", color: "#8a6238" }}>Le cadeau<input value={cadeau} maxLength={60} onChange={e => setCadeau(e.target.value)} style={CHAMP} /></label>
          <button disabled={!valide || envoi} onClick={() => regler({ objectif: nObj, cadeau: cadeau.trim() })} style={{ ...bouton("#fff8f0", "#8a6238"), border: "1.5px solid #f0d8b8", opacity: valide ? 1 : 0.5 }}>Enregistrer les réglages</button>
          <button disabled={envoi} onClick={() => regler({ actif: !reglages.actif })} style={bouton(reglages.actif ? "#8a6238" : "#1f6e42")}>{reglages.actif ? "Mettre en pause" : "Lancer pour toute l'équipe"}</button>
        </div>
      </>)}
    </div>
  );
}

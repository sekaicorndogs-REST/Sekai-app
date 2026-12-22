import { useState, useEffect, useRef, useMemo } from "react";
import { Package, Calendar, CreditCard, Users, UserCircle, ArrowLeft, RefreshCw, AlertTriangle, AlertCircle, CheckCircle, Pencil, Save, Eye, EyeOff, Check, Lock, User, ArrowRight, Trash2, Plus, ChevronRight, Settings, LogOut, Shield, Star, ListChecks, FileText, Wallet, Target, Lightbulb, Banknote, Receipt, PartyPopper, Utensils, Heart, TrendingUp, Coins, PiggyBank, HandCoins, Percent, Moon, Clock, Box, Home, X, BarChart3, Wrench, Radio, CalendarDays, LayoutGrid, ShoppingCart, Gift } from "lucide-react";
import { computeIndicateurs, detteActive, masseColor as calcMasseColor, masseLabel as calcMasseLabel } from "./finances";
import { RealtimeClient } from "@supabase/realtime-js";
import { Fidelite } from "./Fidelite";

const SUPABASE_URL = "https://ldpxgfgcnlzktaymtnwd.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxkcHhnZmdjbmx6a3RheW10bndkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYxOTgyMTAsImV4cCI6MjA5MTc3NDIxMH0.N_yUwjRvBM9rfxu0Xj-FCCGJ9eJ3UomPZdcUYAb8B8s";
const HEADERS = {
  "Content-Type": "application/json",
  "apikey": SUPABASE_KEY,
  "Authorization": `Bearer ${SUPABASE_KEY}`,
  "Prefer": "return=representation"
};

/** En-tête commun à tous les écrans : même fond, même titre, mêmes boutons. */
function EnTete({ Icon, titre, sous, retour, actions, children }: any) {
  return (
    <div style={{ background: "#fff8f0", padding: "0.85rem 1.1rem", borderBottom: "1.5px solid #f0d8b8", position: "sticky", top: 0, zIndex: 30, fontFamily: "'Poppins', sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", minHeight: "2.1rem" }}>
        {retour && <button onClick={retour} aria-label="Retour" style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#e8213a", borderRadius: "10px", width: "2.1rem", height: "2.1rem", padding: 0, cursor: "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}><ArrowLeft size={18} /></button>}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 style={{ color: "#e8213a", fontSize: "1.1rem", margin: 0, fontWeight: "bold", display: "flex", alignItems: "center", gap: "7px" }}>{Icon && <Icon size={19} style={{ flexShrink: 0 }} />} {titre}</h1>
          {sous && <div style={{ color: "#8a6238", fontSize: "0.74rem", marginTop: "0.1rem" }}>{sous}</div>}
        </div>
        {actions && <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0, alignItems: "center" }}>{actions}</div>}
      </div>
      {children && <div style={{ marginTop: "0.65rem" }}>{children}</div>}
    </div>
  );
}
const BTN_ENTETE: React.CSSProperties = { background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#8a6238", borderRadius: "10px", height: "2.1rem", padding: "0 0.65rem", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600, fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", gap: "5px", whiteSpace: "nowrap" };
const pastille = (actif: boolean): React.CSSProperties => ({ background: actif ? "#e8213a" : "#fff", color: actif ? "#fff" : "#8a6238", border: `1px solid ${actif ? "#e8213a" : "#efe0c9"}`, borderRadius: "20px", padding: "0.4rem 0.85rem", fontSize: "0.78rem", fontFamily: "'Poppins', sans-serif", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap", flexShrink: 0, display: "flex", alignItems: "center", gap: "5px" });

const RESTAURANTS = [
  { id: "rue-neuve", name: "Sekai Corndogs", subtitle: "Rue Neuve", Icon: Home },
  { id: "event-1", name: "Sekai Event 1", subtitle: "Point de vente", Icon: PartyPopper },
  { id: "event-2", name: "Sekai Event 2", subtitle: "Point de vente", Icon: PartyPopper },
];

const RUE_NEUVE_STOCK = [
  { store: "OZ FOOD", name: "Saucisse", qty: "23", unit: "", threshold: 10, threshold_label: "< 10" },
  { store: "OZ FOOD", name: "Frites", qty: "6", unit: "", threshold: 6, threshold_label: "< 6" },
  { store: "OZ FOOD", name: "Huile", qty: "2", unit: "", threshold: 4, threshold_label: "< 4" },
  { store: "OZ FOOD", name: "Ketchup", qty: "3", unit: "bidons", threshold: 2, threshold_label: "< 2 bidons" },
  { store: "OZ FOOD", name: "Mayonnaise", qty: "1", unit: "", threshold: 1, threshold_label: "< 1" },
  { store: "OZ FOOD", name: "Spicy Mayo", qty: "1", unit: "", threshold: 10, threshold_label: "< 10" },
  { store: "OZ FOOD", name: "Sriracha", qty: "3", unit: "", threshold: 6, threshold_label: "< 6" },
  { store: "OZ FOOD", name: "BBQ", qty: "2", unit: "", threshold: 6, threshold_label: "< 6" },
  { store: "OZ FOOD", name: "Aigre douce", qty: "2", unit: "", threshold: 6, threshold_label: "< 6" },
  { store: "OZ FOOD", name: "Samouraï", qty: "1 haut/1 bas", unit: "pots", threshold: 1, threshold_label: "< 1 pot" },
  { store: "OZ FOOD", name: "Andalouse", qty: "1 haut/1 bas", unit: "pots", threshold: 1, threshold_label: "< 1 pot" },
  { store: "OZ FOOD", name: "Ice tea pêche", qty: "", unit: "paquets", threshold: 3, threshold_label: "< 3 paquets" },
  { store: "OZ FOOD", name: "Ice tea pétillant", qty: "", unit: "paquets", threshold: 2, threshold_label: "< 2 paquets" },
  { store: "OZ FOOD", name: "Coca Turca", qty: "", unit: "paquets", threshold: 3, threshold_label: "< 3 paquets" },
  { store: "OZ FOOD", name: "Eau Spa", qty: "", unit: "paquets", threshold: 3, threshold_label: "< 3 paquets" },
  { store: "OZ FOOD", name: "Oasis rouge", qty: "", unit: "paquets", threshold: 2, threshold_label: "< 2 paquets" },
  { store: "OZ FOOD", name: "Oasis mauve", qty: "", unit: "paquets", threshold: 2, threshold_label: "< 2 paquets" },
  { store: "OZ FOOD", name: "Oasis tropical", qty: "", unit: "paquets", threshold: 2, threshold_label: "< 2 paquets" },
  { store: "FOOD EX", name: "Gyoza", qty: "en haut", unit: "", threshold: 4, threshold_label: "< 4" },
  { store: "FOOD EX", name: "Croquette citrouille", qty: "en haut", unit: "", threshold: 4, threshold_label: "< 4" },
  { store: "TADAL", name: "Fromage", qty: "4", unit: "paquets", threshold: 20, threshold_label: "< 20 paquets" },
  { store: "TADAL", name: "Takis", qty: "0", unit: "cartons", threshold: 1, threshold_label: "< 1 carton" },
  { store: "COLRUYT", name: "Farine", qty: "1", unit: "paquets", threshold: 15, threshold_label: "< 15 paquets" },
  { store: "COLRUYT", name: "Levure", qty: "assez", unit: "", threshold: 3, threshold_label: "< 3" },
  { store: "COLRUYT", name: "Sucre", qty: "1", unit: "paquets", threshold: 8, threshold_label: "< 8 paquets" },
  { store: "COLRUYT", name: "Sel", qty: "1", unit: "paquets", threshold: 5, threshold_label: "< 5 paquets" },
  { store: "COLRUYT", name: "Céréales", qty: "0", unit: "cartons", threshold: 6, threshold_label: "< 6 cartons" },
  { store: "COLRUYT", name: "Doritos", qty: "1", unit: "cartons", threshold: 1, threshold_label: "< 1 carton" },
  { store: "COLRUYT", name: "Papier toilette", qty: "0", unit: "", threshold: 6, threshold_label: "< 6" },
  { store: "COLRUYT", name: "Papier pour les mains", qty: "", unit: "", threshold: 6, threshold_label: "< 6" },
  { store: "COLRUYT", name: "Sac poubelle 100L", qty: "2", unit: "", threshold: 1, threshold_label: "< 1" },
  { store: "SILGRO", name: "Patates", qty: "4", unit: "paquets", threshold: 6, threshold_label: "< 6 paquets" },
  { store: "SILGRO", name: "Oignon frié", qty: "1", unit: "paquets", threshold: 1, threshold_label: "< 1 paquet" },
  { store: "SILGRO", name: "Barquette frites", qty: "", unit: "paquets", threshold: 6, threshold_label: "< 6 paquets" },
  { store: "SILGRO", name: "Gants pour les mains", qty: "", unit: "cartons", threshold: 2, threshold_label: "< 2 cartons" },
  { store: "MAGASIN CHINOIS", name: "Nouilles", qty: "0", unit: "cartons", threshold: 1, threshold_label: "< 1 carton" },
  { store: "MAGASIN CHINOIS", name: "Baguette", qty: "1", unit: "cartons", threshold: 1, threshold_label: "< 1 carton" },
  { store: "SAUCE MAISON", name: "Sekai", qty: "0", unit: "", threshold: 3, threshold_label: "< 3" },
];

const EVENT_STOCK = [
  { store: "OZ FOOD", name: "Saucisse", qty: "", unit: "", threshold: 8, threshold_label: "< 8" },
  { store: "OZ FOOD", name: "Huile", qty: "", unit: "", threshold: 4, threshold_label: "< 4" },
  { store: "OZ FOOD", name: "Ketchup", qty: "", unit: "", threshold: 2, threshold_label: "< 2" },
  { store: "OZ FOOD", name: "Mayonnaise", qty: "", unit: "", threshold: 1, threshold_label: "< 1" },
  { store: "OZ FOOD", name: "Spicy Mayo", qty: "", unit: "", threshold: 12, threshold_label: "< 12" },
  { store: "OZ FOOD", name: "Sriracha", qty: "", unit: "", threshold: 8, threshold_label: "< 8" },
  { store: "OZ FOOD", name: "Aigre douce", qty: "", unit: "", threshold: 10, threshold_label: "< 10" },
  { store: "OZ FOOD", name: "Andalouse", qty: "", unit: "", threshold: 1, threshold_label: "< 1" },
  { store: "TADAL", name: "Fromage", qty: "", unit: "cartons", threshold: 10, threshold_label: "< 10 cartons" },
  { store: "TADAL", name: "Takis", qty: "", unit: "cartons", threshold: 1, threshold_label: "< 1 carton" },
  { store: "COLRUYT", name: "Farine", qty: "", unit: "kg", threshold: 100, threshold_label: "< 100 kg" },
  { store: "COLRUYT", name: "Levure", qty: "", unit: "paquets", threshold: 1, threshold_label: "< 1 paquet" },
  { store: "COLRUYT", name: "Sucre", qty: "", unit: "", threshold: 12, threshold_label: "< 12" },
  { store: "COLRUYT", name: "Sel", qty: "", unit: "", threshold: 6, threshold_label: "< 6" },
  { store: "COLRUYT", name: "Céréales", qty: "", unit: "paquets", threshold: 12, threshold_label: "< 12 paquets" },
  { store: "COLRUYT", name: "Doritos", qty: "", unit: "cartons", threshold: 1, threshold_label: "< 1 carton" },
  { store: "COLRUYT", name: "Papier pour les mains", qty: "", unit: "", threshold: 5, threshold_label: "< 5" },
  { store: "COLRUYT", name: "Sac poubelle 100L", qty: "", unit: "", threshold: 2, threshold_label: "< 2" },
  { store: "SILGRO", name: "Gants pour les mains", qty: "", unit: "paquets", threshold: 3, threshold_label: "< 3 paquets" },
  { store: "MAGASIN CHINOIS", name: "Baguette", qty: "", unit: "cartons", threshold: 1, threshold_label: "< 1 carton" },
  { store: "SAUCE MAISON", name: "Sekai", qty: "", unit: "", threshold: 3, threshold_label: "< 3" },
  { store: "MATÉRIEL", name: "Friteuses", qty: "", unit: "", threshold: 2, threshold_label: "< 2", note: "Prendre au restaurant" },
  { store: "MATÉRIEL", name: "Vitrine chauffante", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "Prendre au restaurant" },
  { store: "MATÉRIEL", name: "Grille + bac corndogs", qty: "", unit: "", threshold: 2, threshold_label: "< 2", note: "Prendre au restaurant" },
  { store: "MATÉRIEL", name: "Pinceaux pour sauces", qty: "", unit: "", threshold: 2, threshold_label: "< 2", note: "Prendre au restaurant" },
  { store: "MATÉRIEL", name: "Sceau nettoyer friteuse", qty: "", unit: "", threshold: 2, threshold_label: "< 2", note: "Au restaurant" },
  { store: "MATÉRIEL", name: "Pelle nettoyer friteuse", qty: "", unit: "", threshold: 2, threshold_label: "< 2", note: "Au restaurant" },
  { store: "MATÉRIEL", name: "Hotte portable", qty: "", unit: "", threshold: 0, threshold_label: "Pas obligatoire", note: "" },
  { store: "MATÉRIEL", name: "Couteaux", qty: "", unit: "", threshold: 2, threshold_label: "< 2", note: "Prendre au restaurant" },
  { store: "MATÉRIEL", name: "Tapis couper fromage", qty: "", unit: "", threshold: 2, threshold_label: "< 2", note: "Prendre au restaurant" },
  { store: "MATÉRIEL", name: "Frigo", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "Chez Moha" },
  { store: "MATÉRIEL", name: "Sceau poubelle", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Extincteurs", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "Vérifier péremption !" },
  { store: "MATÉRIEL", name: "Couverture anti feu", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Plastique protéger sol", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Papier collant", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Pot de sauce", qty: "", unit: "", threshold: 12, threshold_label: "< 12", note: "" },
  { store: "MATÉRIEL", name: "SumUp", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Décoration (Sakura etc)", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Structure trust", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Diable vert", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Comptoirs", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Caisse", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Monnaie (100€ min)", qty: "", unit: "€", threshold: 100, threshold_label: "< 100€", note: "" },
  { store: "MATÉRIEL", name: "T-Shirt employés", qty: "", unit: "", threshold: 4, threshold_label: "< 4", note: "" },
  { store: "MATÉRIEL", name: "Hôtel", qty: "", unit: "", threshold: 0, threshold_label: "", note: "Nom de l'hôtel" },
  { store: "MATÉRIEL", name: "Camionnettes", qty: "", unit: "", threshold: 0, threshold_label: "Obligatoire !", note: "Nom de la société" },
  { store: "MATÉRIEL", name: "Eau / Citerne", qty: "", unit: "litres", threshold: 10, threshold_label: "< 10 litres", note: "" },
  { store: "MATÉRIEL", name: "Machine à pâtes", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
  { store: "MATÉRIEL", name: "Machine à chips", qty: "", unit: "", threshold: 1, threshold_label: "< 1", note: "" },
];

const STORE_ORDER_RUE_NEUVE = ["OZ FOOD","FOOD EX","TADAL","COLRUYT","SILGRO","MAGASIN CHINOIS","SAUCE MAISON"];
const STORE_ORDER_EVENT = ["OZ FOOD","TADAL","COLRUYT","SILGRO","MAGASIN CHINOIS","SAUCE MAISON","MATÉRIEL"];

// Statut d'un article de stock.
// « verifier » couvre les quantités écrites en toutes lettres (« OK », « assez ») :
// elles étaient auparavant considérées comme suffisantes et n'alertaient jamais.
type StatutStock = "alerte" | "verifier" | "non_compte" | "ok";
function stockStatut(item): StatutStock {
  if (item.threshold === 0) return "ok";
  const raw = String(item.qty ?? "").trim().toLowerCase();
  if (raw === "" || raw === "—") return "non_compte";
  if (/^[0-9]+([.,][0-9]+)?$/.test(raw)) {
    return parseFloat(raw.replace(",", ".")) < item.threshold ? "alerte" : "ok";
  }
  return "verifier";
}
function isLow(item) { return stockStatut(item) === "alerte"; }

const JOURS_MOIS = [31,28,31,30,31,30,31,31,30,31,30,31];

// CA prévu du mois en cours, depuis la saisonnalité mesurée.
function caMoisEnCours(saisonnalite: any[]): number | null {
  const cur = saisonnalite?.find(m => m.mois === new Date().getMonth() + 1);
  if (!cur || cur.ca_total_jour == null) return null;
  return Number(cur.ca_total_jour) * JOURS_MOIS[cur.mois - 1];
}

// CA mensuel moyen sur l'année : total annuel ramené à 12 mois.
// C'est cette valeur qui sert de base aux ratios (masse salariale, matières…),
// pour qu'ils ne bougent pas au gré des saisons.
function caMensuelMoyen(saisonnalite: any[]): number | null {
  if (!saisonnalite || saisonnalite.length === 0) return null;
  const annuel = saisonnalite.reduce(
    (s, m) => s + (m.ca_total_jour == null ? 0 : Number(m.ca_total_jour) * JOURS_MOIS[m.mois - 1]), 0);
  return annuel > 0 ? annuel / 12 : null;
}

// ── COULEUR PAR PERSONNE ───────────────────────────────────────────────
// Chaque employé garde la même couleur partout et d'une session à l'autre :
// elle est dérivée de son prénom, pas d'une position dans une liste qui bouge
// dès qu'on ajoute quelqu'un. Teintes choisies pour rester lisibles aussi bien
// sur le fond sombre du planning que sur le fond crème du reste de l'app.
const PALETTE_EMP = [
  "#e8213a", "#f5a623", "#3fa34d", "#2196f3", "#9c27b0", "#ff6f3c",
  "#00a99d", "#ec407a", "#7e57c2", "#8bc34a", "#5c6bc0", "#c9a227",
];
function couleurEmploye(nom: string): string {
  const n = (nom || "").trim().toLowerCase();
  if (!n) return "#8a6238";
  let h = 0;
  for (let i = 0; i < n.length; i++) h = (h * 31 + n.charCodeAt(i)) >>> 0;
  return PALETTE_EMP[h % PALETTE_EMP.length];
}
/** Pastille colorée : fond translucide + texte et bordure dans la teinte. */
function pastilleEmp(nom: string, variante: "plein" | "extra" | "remplacement" = "plein") {
  const c = couleurEmploye(nom);
  return {
    background: c + (variante === "extra" ? "18" : "26"),
    color: c,
    border: `1px solid ${c}${variante === "extra" ? "55" : "88"}`,
    borderStyle: variante === "extra" ? ("dashed" as const) : ("solid" as const),
    borderRadius: "7px",
    padding: "0.25rem 0.6rem",
    fontSize: "0.78rem",
    fontWeight: 600,
  };
}

// Coefficient de saisonnalité du mois en cours, pour dimensionner les commandes
function coefSaison(saisonnalite: any[]): number {
  if (!saisonnalite || saisonnalite.length === 0) return 1;
  const jours = (m: number) => [31,28,31,30,31,30,31,31,30,31,30,31][m-1];
  const total = saisonnalite.reduce((s, m) => s + Number(m.ca_total_jour) * jours(m.mois), 0);
  const moyenne = total / saisonnalite.reduce((s, m) => s + jours(m.mois), 0);
  const cur = saisonnalite.find(m => m.mois === new Date().getMonth() + 1);
  if (!cur || !moyenne) return 1;
  return Number(cur.ca_total_jour) / moyenne;
}

// Quantité suggérée à commander, dans l'unité de comptage du stock.
//
// 14 jours et non 7 : la marchandise de Sekai (fromage, saucisse, surgelés) se
// garde des mois, donc sur-stocker ne fait rien perdre — ça n'immobilise que de
// la trésorerie, temporairement. À l'inverse une rupture coûte une journée de
// vente (jusqu'à 1 400 € un samedi). L'asymétrie est écrasante : mieux vaut
// deux semaines d'avance qu'un jour de rupture.
const JOURS_COUVERTURE = 14;
function qteACommander(item, coef: number): number | null {
  if (!item.conso_jour) return null;
  const lot = Number(item.unites_par_lot) || 1;
  const besoin = (Number(item.conso_jour) * coef * JOURS_COUVERTURE) / lot;
  const raw = String(item.qty ?? "").trim();
  const dispo = /^[0-9]+([.,][0-9]+)?$/.test(raw) ? parseFloat(raw.replace(",", ".")) : 0;
  return Math.max(0, Math.ceil(besoin - dispo));
}

// ── ROTATION DES COURSES ──────────────────────────────────
// Qui fait les courses cette semaine. L'ordre et la semaine de départ sont
// stockés dans `parametres`, donc modifiables sans toucher au code.
function lundiDe(d: Date): Date {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const jour = (x.getDay() + 6) % 7; // 0 = lundi
  x.setDate(x.getDate() - jour);
  return x;
}
function cleSemaine(semaineOffset = 0): string {
  const c = lundiDe(new Date());
  c.setDate(c.getDate() + semaineOffset * 7);
  return `${c.getFullYear()}-${String(c.getMonth() + 1).padStart(2, "0")}-${String(c.getDate()).padStart(2, "0")}`;
}
// Responsable prévu par la rotation, avant tout remplacement
function responsableCourses(ordre: string[], ancrage: string, semaineOffset = 0): string | null {
  if (!ordre.length || !ancrage) return null;
  const base = lundiDe(new Date(ancrage + "T12:00:00"));
  const cible = lundiDe(new Date());
  cible.setDate(cible.getDate() + semaineOffset * 7);
  const semaines = Math.round((cible.getTime() - base.getTime()) / (7 * 86400000));
  return ordre[((semaines % ordre.length) + ordre.length) % ordre.length];
}

// Recherche tolérante : ignore accents, casse et espaces superflus
function normTexte(x: any): string {
  return String(x || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function groupByStore(items: any[]): Record<string, any[]> {
  const map: Record<string, any[]> = {};
  items.forEach(item => {
    if (!map[item.store]) map[item.store] = [];
    map[item.store].push(item);
  });
  return map;
}

function getTodayStr() {
  return new Date().toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" });
}
function getTimeStr() {
  return new Date().toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit" });
}

async function fetchStock(restaurantId) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/stock?select=*&restaurant_id=eq.${restaurantId}&order=id.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch failed");
  return res.json();
}

async function seedStock(restaurantId, seedData) {
  const data = seedData.map(item => ({ ...item, restaurant_id: restaurantId }));
  const res = await fetch(`${SUPABASE_URL}/rest/v1/stock`, {
    method: "POST", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Seed failed");
  return res.json();
}

async function updateItem(id, qty, updatedBy) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/stock?id=eq.${id}`, {
    method: "PATCH", headers: HEADERS,
    body: JSON.stringify({ qty, updated_by: updatedBy, updated_at: new Date().toISOString() })
  });
  if (!res.ok) throw new Error("Update failed");
  return res.json();
}

async function insertItem(item) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/stock`, {
    method: "POST", headers: HEADERS, body: JSON.stringify(item)
  });
  if (!res.ok) throw new Error("Insert failed");
  return res.json();
}

// ── PAIEMENTS API ──────────────────────────────────────────
async function fetchPaiements() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/paiements?select=*&order=date_echeance.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch paiements failed");
  return res.json();
}

async function createPaiement(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/paiements`, {
    method: "POST", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Create paiement failed");
  return res.json();
}

async function updatePaiement(id, data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/paiements?id=eq.${id}`, {
    method: "PATCH", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Update paiement failed");
  return res.json();
}

async function deletePaiement(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/paiements?id=eq.${id}`, {
    method: "DELETE", headers: HEADERS
  });
  if (!res.ok) throw new Error("Delete paiement failed");
}

async function updateItemMeta(id, name, threshold, threshold_label) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/stock?id=eq.${id}`, {
    method: "PATCH", headers: HEADERS,
    body: JSON.stringify({ name, threshold: parseFloat(threshold), threshold_label })
  });
  if (!res.ok) throw new Error("Update meta failed");
  return res.json();
}

async function deleteItem(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/stock?id=eq.${id}`, {
    method: "DELETE", headers: HEADERS
  });
  if (!res.ok) throw new Error("Delete failed");
}

async function resetAllQty(restaurantId) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/stock?restaurant_id=eq.${restaurantId}`, {
    method: "PATCH", headers: HEADERS,
    body: JSON.stringify({ qty: "" })
  });
  if (!res.ok) throw new Error("Reset failed");
  return res.json();
}

// ── PARAMÈTRES PARTAGÉS (clé/valeur, communs à tous) ──────────
async function fetchParametre(cle) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/parametres?select=valeur&cle=eq.${encodeURIComponent(cle)}`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch parametre failed");
  const rows = await res.json();
  return rows.length ? rows[0].valeur : null;
}

// La table `parametres` tient en quelques lignes : on la ramène d'un coup plutôt
// qu'une requête par clé, et on la garde en cache pour que le premier rendu du
// bandeau des courses soit déjà le bon.
async function fetchTousParametres(): Promise<Record<string, string>> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/parametres?select=cle,valeur`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch parametres failed");
  const rows = await res.json();
  const map: Record<string, string> = {};
  rows.forEach((r: any) => { map[r.cle] = r.valeur; });
  return map;
}

async function upsertParametre(cle, valeur, updatedBy) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/parametres`, {
    method: "POST",
    headers: { ...HEADERS, "Prefer": "resolution=merge-duplicates" },
    body: JSON.stringify({ cle, valeur: String(valeur), updated_by: updatedBy || null, updated_at: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error("Upsert parametre failed");
}

// ── REMPLACEMENTS DE COURSES (ponctuels, sans décaler la rotation) ──
async function fetchRemplacements() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/courses_remplacements?select=*`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch remplacements failed");
  return res.json();
}
async function upsertRemplacement(semaine, remplacant, creePar) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/courses_remplacements`, {
    method: "POST",
    headers: { ...HEADERS, "Prefer": "resolution=merge-duplicates" },
    body: JSON.stringify({ semaine, remplacant, cree_par: creePar || null }),
  });
  if (!res.ok) throw new Error("Upsert remplacement failed");
}
async function deleteRemplacement(semaine) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/courses_remplacements?semaine=eq.${semaine}`, {
    method: "DELETE", headers: HEADERS,
  });
  if (!res.ok) throw new Error("Delete remplacement failed");
}

async function loginUser(prenom, password) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/users?select=*&prenom=eq.${encodeURIComponent(prenom)}&password=eq.${encodeURIComponent(password)}`, { headers: HEADERS });
  if (!res.ok) throw new Error("Login failed");
  const data = await res.json();
  return data.length > 0 ? data[0] : null;
}

async function fetchAllUsers() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/users?select=*&order=id.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch users failed");
  return res.json();
}

async function createUser(prenom, password, role, restaurant_id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/users`, {
    method: "POST", headers: HEADERS,
    body: JSON.stringify({ prenom, password, role, restaurant_id: restaurant_id || null })
  });
  if (!res.ok) throw new Error("Create user failed");
  return res.json();
}

async function updateUser(id, data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/users?id=eq.${id}`, {
    method: "PATCH", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Update user failed");
  return res.json();
}

async function deleteUser(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/users?id=eq.${id}`, {
    method: "DELETE", headers: HEADERS
  });
  if (!res.ok) throw new Error("Delete user failed");
}

// ── VENTES API (import CSV caisse/bornes) ──────────────────
// Récupère tout l'historique par pages : un plafond fixe tronquait silencieusement
// les statistiques (jour de semaine, saisonnalité) aux dernières semaines.
// PostgREST plafonne à 1 000 lignes par requête. On demande d'abord le nombre total
// (requête vide + en-tête Content-Range), puis on tire toutes les pages EN PARALLÈLE.
// En série, les 26 000 ventes prenaient 27 allers-retours enchaînés.
// 🔴 `ventes` porte DEUX conventions d'heure et il faut les lire différemment :
//  · lignes importées (source_id vide) : heure LOCALE stockée avec un fuseau UTC.
//    `new Date(...)` les décalerait de +2h — le pic de 17h s'affichait à 19h.
//    On relit donc les 19 premiers caractères, que JS interprète en heure locale.
//  · lignes du webhook EasyOrder (source_id rempli) : de l'UTC réel, à convertir
//    normalement.
// Ne pas « simplifier » en un seul `new Date(v.date_commande)`.
function dateVente(v: any): Date {
  const t = String(v?.date_commande || "");
  return v?.source_id ? new Date(t) : new Date(t.slice(0, 19));
}

async function fetchVentes() {
  const PAGE = 1000;
  const base = `${SUPABASE_URL}/rest/v1/ventes?select=date_commande,prix,mode_livraison,source_id&order=date_commande.desc`;
  const page = async (offset: number) => {
    const res = await fetch(`${base}&limit=${PAGE}&offset=${offset}`, { headers: HEADERS });
    if (!res.ok) throw new Error("Fetch ventes failed");
    return res.json();
  };

  const tete = await fetch(`${base}&limit=1`, { headers: { ...HEADERS, Prefer: "count=exact" } });
  if (!tete.ok) throw new Error("Fetch ventes failed");
  const total = parseInt((tete.headers.get("content-range") || "").split("/")[1] || "", 10);

  // Repli séquentiel si le total n'est pas exploitable (en-tête absent ou masqué).
  if (!Number.isFinite(total)) {
    const tout: any[] = [];
    for (let offset = 0; offset <= 200000; offset += PAGE) {
      const p = await page(offset);
      tout.push(...p);
      if (p.length < PAGE) break;
    }
    return tout;
  }

  const offsets = Array.from({ length: Math.ceil(total / PAGE) }, (_, i) => i * PAGE);
  const pages = await Promise.all(offsets.map(page));
  return pages.flat();
}

// ── ACTIONS DE CONVERSION (faire commander plus de menus) ──
async function fetchActionsConversion() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/actions_conversion?select=*&order=priorite.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch actions failed");
  return res.json();
}
async function toggleActionFaite(id, fait) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/actions_conversion?id=eq.${id}`, {
    method: "PATCH", headers: HEADERS, body: JSON.stringify({ fait })
  });
  if (!res.ok) throw new Error("Update action failed");
}

// ── PROPOSITIONS DE MENUS ──────────────────────────────────
async function fetchPropositions() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/propositions_menu?select=*&order=ordre.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch propositions failed");
  return res.json();
}

// ── TOP PRODUITS (volumes réels croisés avec les marges) ───
async function fetchTopProduits() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/top_produits?select=*&order=marge_jour.desc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch top_produits failed");
  return res.json();
}

// ── VENTES PAR PRODUIT (volumes par période) ───────────────
// ── COURBE DE REMPLISSAGE DE LA JOURNÉE (nowcast) ─────────
// Part du CA d'une journée déjà encaissée à chaque heure, par jour de semaine.
// L'agrégation se fait EN BASE (fonction `courbe_journee`) et non ici : sinon il
// faudrait faire descendre ~7 000 lignes de `ventes` sur le téléphone à chaque
// ouverture de l'onglet, pour en tirer 80 nombres.
async function fetchCourbeJournee() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/courbe_journee`, {
    method: "POST", headers: { ...HEADERS, "Content-Type": "application/json" }, body: "{}",
  });
  if (!res.ok) throw new Error("Fetch courbe failed");
  const lignes = await res.json();
  const out: Record<number, Record<number, { part: number; sd: number; n: number }>> = {};
  lignes.forEach((l: any) => {
    (out[l.dow] = out[l.dow] || {})[l.heure] =
      { part: parseFloat(l.part_moy), sd: parseFloat(l.part_sd), n: l.n };
  });
  return out;
}

// ── CA TOTAL ANNONCÉ LE SOIR PAR LE GÉRANT (tout compris) ──
// Depuis le 01/09/2026, le gérant donne chaque soir le CA de la journée, caisse
// et Uber inclus. C'est une MESURE, là où `saisonnalite.hors_bornes` n'est qu'une
// estimation mensuelle. Partout où une journée a son total annoncé, c'est lui qui
// fait foi ; les autres gardent l'estimation.
// 🔴 Ne jamais utiliser ces totaux dans une comparaison sur un an : 2025 n'a aucun
// relevé, donc l'écart se lit bornes contre bornes, sinon il est faux.
async function fetchCaJourDeclare() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/ca_jour_declare?select=date,ca_total`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch ca_jour_declare failed");
  const lignes = await res.json();
  const out: Record<string, number> = {};
  lignes.forEach((l: any) => {
    const v = parseFloat(l.ca_total);
    if (l.date && Number.isFinite(v)) out[String(l.date).slice(0, 10)] = v;
  });
  return out;
}

/** Enregistre le CA du soir. La date est unique en base : réencoder un jour le
 *  CORRIGE au lieu d'ajouter une ligne. La note n'est envoyée qu'à la création,
 *  pour ne pas écraser ce qui a été noté sur une journée particulière. */
async function upsertCaJour(date: string, total: number, note?: string) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/ca_jour_declare?on_conflict=date`, {
    method: "POST",
    headers: { ...HEADERS, Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({ date, ca_total: total, ...(note ? { note } : {}) }),
  });
  if (!res.ok) throw new Error(await res.text());
}

/** Appel d'une fonction de la base. */
async function rpc(nom: string, corps: any) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${nom}`, { method: "POST", headers: HEADERS, body: JSON.stringify(corps) });
  if (!res.ok) throw new Error(nom);
  return res.json();
}

/** CA bornes par jour, agrégé en base (fonction `bornes_par_jour`). */
async function fetchBornesParJour(debut: string, fin: string): Promise<Record<string, { ca: number; cmd: number }>> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/bornes_par_jour`, {
    method: "POST", headers: HEADERS, body: JSON.stringify({ debut, fin }),
  });
  if (!res.ok) throw new Error("Fetch bornes_par_jour failed");
  const out: Record<string, { ca: number; cmd: number }> = {};
  (await res.json()).forEach((l: any) => { out[String(l.jour).slice(0, 10)] = { ca: parseFloat(l.ca) || 0, cmd: Number(l.cmd) || 0 }; });
  return out;
}

async function fetchVentesProduits() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/ventes_produits?select=*`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch ventes_produits failed");
  return res.json();
}

// ── JOURS FÉRIÉS (impact mesuré + prévisions) ──────────────
async function fetchJoursFeries() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/jours_feries?select=*&order=date.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch feries failed");
  return res.json();
}

// ── SAISONNALITÉ (CA attendu + effectif par mois) ──────────
async function fetchSaisonnalite() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/saisonnalite?select=*&order=mois.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch saisonnalite failed");
  return res.json();
}

// ── PÉRIODES API (vacances, soldes, events…) ───────────────
async function fetchPeriodes() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/periodes?select=*&order=date_debut.desc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch periodes failed");
  return res.json();
}
async function createPeriode(data: any) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/periodes`, { method: "POST", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) throw new Error("Create periode failed");
}
async function deletePeriode(id: number) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/periodes?id=eq.${id}`, { method: "DELETE", headers: HEADERS });
  if (!res.ok) throw new Error("Delete periode failed");
}

// ── JOURS SPÉCIAUX (grèves, météo, incidents) ──────────────
async function fetchJoursSpeciaux() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/jours_speciaux?select=*&order=date.desc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch jours_speciaux failed");
  return res.json();
}
async function createJourSpecial(data: any) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/jours_speciaux`, { method: "POST", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) throw new Error("Create jour_special failed");
}
async function deleteJourSpecial(id: number) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/jours_speciaux?id=eq.${id}`, { method: "DELETE", headers: HEADERS });
  if (!res.ok) throw new Error("Delete jour_special failed");
}

// ── MÉTÉO (Open-Meteo) ─────────────────────────────────────
// Gratuit, sans clé, sans compte. Appelé depuis le NAVIGATEUR : aucun secret à
// stocker, aucune configuration serveur, et donc rien à autoriser côté Supabase.
// `timezone=Europe/Brussels` est indispensable — sinon les dates renvoyées sont
// en UTC et décalent d'un jour, le même piège que les horodatages de `ventes`.
// Open-Meteo ne donne que d'aujourd'hui à J+6 : les jours déjà passés de la
// semaine en cours n'ont pas de météo, et c'est normal (affichés « — »).
async function fetchMeteo() {
  // Coordonnées de la RUE NEUVE elle-même (50.8528, 4.3548), pas du centre
  // géographique de Bruxelles ni de l'aéroport. ⚠️ Ça compte pour la chaleur :
  // la station de référence de l'IRM est à UCCLE, 6 km au sud et en zone verte,
  // alors que la Rue Neuve est en plein îlot de chaleur urbain — il y fait
  // couramment 1 à 2 °C de plus qu'à Uccle. Comparer nos seuils aux chiffres
  // annoncés par l'IRM sans tenir compte de cet écart serait trompeur.
  const url = "https://api.open-meteo.com/v1/forecast?latitude=50.8528&longitude=4.3548"
    // `sunshine_duration` ajouté le 30/11/2026 : c'est la LUMIÈRE, et non l'absence
    // de pluie, qui fait la bonne journée d'hiver (sec et gris = 97 %, sec et
    // lumineux = 105-109 %). ⚠️ `weather_code` ne peut PAS servir de substitut :
    // sur tout un hiver belge, seuls 2 à 3 jours sortent en code « clair », le code
    // journalier étant dominé par la couverture nuageuse. Voir coefBeauTemps().
    + "&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,sunshine_duration,weather_code"
    // 14 jours et non 7 : il faut couvrir la SEMAINE PROCHAINE en entier. Avec 7
    // jours, un dimanche prochain consulté un dimanche tombait hors fenêtre et
    // restait vide. Open-Meteo accepte jusqu'à 16.
    + "&timezone=Europe%2FBrussels&forecast_days=14";
  const res = await fetch(url);
  if (!res.ok) throw new Error("Fetch meteo failed");
  const j = await res.json();
  const d = j?.daily || {};
  // Open-Meteo a renommé `weathercode` en `weather_code` et sert encore les deux
  // selon la version. On lit les deux : sinon la météo resterait vide SANS erreur,
  // ce qui est le pire des cas (invisible et indiagnosticable depuis le magasin).
  const codes = d.weather_code || d.weathercode || [];
  const out: Record<string, any> = {};
  (d.time || []).forEach((jour: string, i: number) => {
    out[jour] = {
      tmax: d.temperature_2m_max?.[i],
      tmin: d.temperature_2m_min?.[i],
      pluie: d.precipitation_sum?.[i],
      // Open-Meteo renvoie des SECONDES : on stocke des heures partout.
      soleil: typeof d.sunshine_duration?.[i] === "number" ? d.sunshine_duration[i] / 3600 : undefined,
      code: codes[i],
    };
  });
  return out;
}

/**
 * Enregistre la météo du jour dans `meteo_jour`.
 *
 * 🔴 RAISON D'ÊTRE, à ne pas supprimer : l'historique météo d'Open-Meteo
 * (`archive-api.open-meteo.com`) est INJOIGNABLE depuis les sessions Claude — le
 * proxy sortant échoue dès la résolution DNS. L'effet du froid et de la chaleur
 * sur le CA n'a donc JAMAIS pu être mesuré sur le passé. En écrivant chaque jour
 * ce que la prévision annonce, on se constitue nous-mêmes la série qui manque :
 * dans quelques mois, `meteo_jour` croisée avec `ventes` donnera la réponse.
 *
 * L'écriture est en upsert sur la date : repasser sur l'écran met simplement la
 * ligne à jour avec la prévision la plus récente. Elle est silencieuse — si elle
 * échoue, l'écran fonctionne quand même.
 */
async function enregistrerMeteo(jours: Record<string, any>) {
  const lignes = Object.entries(jours)
    .filter(([, m]: any) => typeof m?.tmax === "number")
    .map(([date, m]: any) => ({
      date,
      tmax: m.tmax ?? null,
      tmin: m.tmin ?? null,
      pluie_mm: m.pluie ?? null,
      soleil_h: typeof m.soleil === "number" ? Math.round(m.soleil * 10) / 10 : null,
      code_wmo: typeof m.code === "number" ? m.code : null,
    }));
  if (!lignes.length) return;
  await fetch(`${SUPABASE_URL}/rest/v1/meteo_jour?on_conflict=date`, {
    method: "POST",
    headers: { ...HEADERS, Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify(lignes),
  });
}

/** Libellé court d'un code météo WMO, pour l'afficher sans dépendre d'icônes. */
function meteoLabel(code: number): string {
  // Code absent : on ne devine pas. Sans ce garde-fou, `undefined` tombait dans
  // le dernier `return` et affichait « orage » sur une journée sans donnée.
  if (typeof code !== "number" || !isFinite(code)) return "météo inconnue";
  if (code === 0) return "☀️ dégagé";
  if (code <= 2) return "🌤️ peu nuageux";
  if (code === 3) return "☁️ couvert";
  if (code <= 48) return "🌫️ brouillard";
  if (code <= 57) return "🌧️ bruine";
  if (code <= 67) return "🌧️ pluie";
  if (code <= 77) return "🌨️ neige";
  if (code <= 82) return "🌧️ averses";
  if (code <= 86) return "🌨️ averses de neige";
  return "⛈️ orage";
}

// ── DOCUMENTS API ──────────────────────────────────────────
// Liste sans le fichier (léger)
async function fetchDocumentsMeta() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/documents?select=id,employe_nom,titre,type_doc,mime,taille,created_by,created_at&order=created_at.desc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch documents failed");
  return res.json();
}
// Contenu d'un seul document
async function fetchDocumentContent(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/documents?select=fichier,mime,titre&id=eq.${id}`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch document content failed");
  const arr = await res.json();
  return arr[0];
}
async function createDocument(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/documents`, {
    method: "POST", headers: { ...HEADERS, "Prefer": "return=minimal" }, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Create document failed");
}
async function deleteDocument(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/documents?id=eq.${id}`, {
    method: "DELETE", headers: HEADERS
  });
  if (!res.ok) throw new Error("Delete document failed");
}

function getCurrentMois() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  return d.getFullYear() + "-" + month;
}

// ── Période de comptage des remplacements : du 11 d'un mois au 10 du suivant
//    (gérant, 11/09/2026). Le sélecteur reste un mois : c'est le mois dont
//    le 11 ouvre la période. Aucune journée n'appartient à deux périodes.
function periodeDu10(mois: string) {
  const [a, m] = mois.split("-").map(Number);
  const f = new Date(a, m, 10);           // m est 1-based → 10 du mois suivant
  const fin = f.getFullYear() + "-" + String(f.getMonth() + 1).padStart(2, "0") + "-10";
  return { debut: mois + "-11", fin };    // du 11 au 10 : aucune journée comptée deux fois
}
function dansPeriodeDu10(date: string, mois: string) {
  const { debut, fin } = periodeDu10(mois);
  const d = String(date).slice(0, 10);
  return d >= debut && d <= fin;
}
/** Libellé lisible d'une période, ex. « 10 sept → 9 oct 2026 ». */
function libellePeriodeDu10(mois: string) {
  const { debut, fin } = periodeDu10(mois);
  const fmt = (x: string, avecAnnee: boolean) =>
    new Date(x + "T12:00:00").toLocaleDateString("fr-BE",
      avecAnnee ? { day: "numeric", month: "short", year: "numeric" } : { day: "numeric", month: "short" });
  return fmt(debut, false) + " → " + fmt(fin, true);
}
/** Mois dont le 10 a ouvert la période en cours. */
function getPeriodeCourante() {
  const d = new Date();
  if (d.getDate() <= 10) d.setMonth(d.getMonth() - 1);   // le 10 clôt la période précédente
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
}

// ── EVENT WORKERS API ──────────────────────────────────────
async function fetchEventWorkers() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/event_workers?select=*&order=event_date.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch event_workers failed");
  return res.json();
}

async function createEventWorker(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/event_workers`, {
    method: "POST", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Create event_worker failed");
  return res.json();
}

async function deleteEventWorker(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/event_workers?id=eq.${id}`, {
    method: "DELETE", headers: HEADERS
  });
  if (!res.ok) throw new Error("Delete event_worker failed");
}

// ── Events planning (créés par admin) ──
async function fetchEventsPlanning() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/events_planning?select=*&order=event_date.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch events_planning failed");
  return res.json();
}
async function createEventPlanning(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/events_planning`, {
    method: "POST", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Create event_planning failed");
  return res.json();
}
async function deleteEventPlanning(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/events_planning?id=eq.${id}`, {
    method: "DELETE", headers: HEADERS
  });
  if (!res.ok) throw new Error("Delete event_planning failed");
}

// ── FINANCES API ──────────────────────────────────────────
async function fetchDettes() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/finances_dettes?select=*&order=categorie.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch dettes failed");
  return res.json();
}
async function createDette(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/finances_dettes`, { method: "POST", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) { const e = await res.text(); throw new Error(e); }
  return res.json();
}
async function updateDette(id, data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/finances_dettes?id=eq.${id}`, { method: "PATCH", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) throw new Error("Update dette failed");
}
async function deleteDette(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/finances_dettes?id=eq.${id}`, { method: "DELETE", headers: HEADERS });
  if (!res.ok) throw new Error("Delete dette failed");
}
/**
 * Rappels de paiement récurrents qui ne sont ni une dette ni une charge de
 * Rue Neuve — par exemple l'Engie de Cherry Food.
 *
 * 🔴 Table séparée VOLONTAIREMENT. Les mettre dans `finances_charges`
 * gonflerait le total des charges et donc le seuil de rentabilité, qui ne
 * portent que sur Rue Neuve. Ils n'existent que pour le calendrier.
 */
async function fetchRappels() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/echeances_rappels?select=*&actif=is.true&order=jour_echeance.asc`, { headers: HEADERS });
  if (!res.ok) return [];
  return res.json();
}

// ── QR CODE DE VIREMENT SEPA ──────────────────────────────
// Le QR « EPC » est le standard européen que lisent Belfius, KBC, ING, BNP…
// On le scanne depuis l'app bancaire et le virement s'ouvre déjà rempli.
//
// 🔴 L'app ne déclenche AUCUN paiement et ne stocke AUCUN accès bancaire :
// elle ne fait qu'afficher les coordonnées du bénéficiaire sous forme de
// QR. C'est la banque qui garde la main, et c'est tout l'intérêt — initier
// un virement serait une activité reglementee, et la base n'est pas assez
// protegee pour y mettre quoi que ce soit de sensible.

/**
 * Charge utile d'un QR de virement SEPA.
 *
 * ⚠️ L'ordre et le nombre de lignes sont imposés par la norme : la banque
 * lit la 7e ligne comme l'IBAN, la 8e comme le montant. Ne pas en retirer
 * une « parce qu'elle est vide ».
 *
 * ⚠️ La communication structurée belge (+++123/4567/89012+++) n'est PAS une
 * référence ISO 11649 : elle va dans le champ libre (ligne 11), pas dans le
 * champ référence (ligne 10), sinon les banques belges la refusent.
 */
function qrVirement(o: { nom: string; iban: string; montant: number; communication?: string | null }) {
  const iban = (o.iban || "").replace(/\s+/g, "").toUpperCase();
  if (!iban) return null;
  return [
    "BCD", "002", "1", "SCT", "",
    (o.nom || "").slice(0, 70),
    iban,
    `EUR${o.montant.toFixed(2)}`,
    "", "",
    (o.communication || "").slice(0, 140),
  ].join("\n");
}

/** Affiche le QR et le rappel des coordonnées, pour qui préfère les recopier. */
function QrVirement({ cible }: { cible: { nom: string; iban: string; montant: number; communication?: string | null } }) {
  const [svg, setSvg] = useState<string | null>(null);
  const charge = qrVirement(cible);

  useEffect(() => {
    if (!charge) return;
    let vivant = true;
    // Chargé à la demande : le générateur ne pèse sur le démarrage de personne.
    import("qrcode").then(q =>
      q.toString(charge, { type: "svg", margin: 1, errorCorrectionLevel: "M", width: 240 })
        .then((s: string) => { if (vivant) setSvg(s); })
        .catch(() => {})
    );
    return () => { vivant = false; };
  }, [charge]);

  if (!charge) return null;
  const ibanLisible = cible.iban.replace(/\s+/g, "").replace(/(.{4})/g, "$1 ").trim();

  return (
    <div style={{ background: "#fff", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.9rem", marginTop: "0.6rem", textAlign: "center" as const }}>
      {svg
        ? <div style={{ width: "200px", margin: "0 auto" }} dangerouslySetInnerHTML={{ __html: svg }} />
        : <div style={{ color: "#8a6238", fontSize: "0.8rem", padding: "2rem 0" }}>Génération du QR…</div>}
      <div style={{ color: "#3d1a0a", fontSize: "0.82rem", fontWeight: 700, marginTop: "0.5rem" }}>
        {cible.montant.toLocaleString("fr-BE", { minimumFractionDigits: 2 })} € · {cible.nom}
      </div>
      <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.25rem", wordBreak: "break-all" as const }}>
        {ibanLisible}
        {cible.communication && <><br />{cible.communication}</>}
      </div>
      <div style={{ color: "#94703f", fontSize: "0.62rem", marginTop: "0.4rem", lineHeight: 1.45 }}>
        Scanne ce code depuis ton app bancaire : le virement s'ouvre déjà rempli.
        Rien n'est payé depuis cette app.
      </div>
    </div>
  );
}

// ── ÉCHÉANCES DE DETTES → CALENDRIER ──────────────────────
// Les plans de paiement tombent à date fixe (le 8, le 10, le 20) et c'est le
// 10 qui porte les trois quarts de l'effort mensuel. Un oubli sur un plan
// d'huissier ne se rattrape pas, donc l'app doit pouvoir poser le rappel
// directement dans le calendrier du téléphone.

/** Prochaine occurrence du jour `j` du mois, à partir d'aujourd'hui inclus. */
function prochaineEcheance(j: number): Date {
  const t = new Date();
  const d = new Date(t.getFullYear(), t.getMonth(), j);
  if (d < new Date(t.getFullYear(), t.getMonth(), t.getDate())) d.setMonth(d.getMonth() + 1);
  return d;
}

/**
 * Prochaine occurrence du jour `j` du DERNIER MOIS D'UN TRIMESTRE — mars, juin,
 * septembre, décembre. Les cotisations sociales et le comptable se paient au
 * trimestre, pas au mois : les poser tous les mois donnerait douze rappels par
 * an pour quatre paiements, et on finirait par ne plus les lire.
 */
function prochaineEcheanceTrimestre(j: number, debutDeTrimestre = false): Date {
  const t = new Date();
  const aujourdhui = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  const cible = debutDeTrimestre ? 0 : 2; // 0 = janv/avr/juil/oct ; 2 = mars/juin/sept/déc
  for (let i = 0; i < 16; i++) {
    const m = new Date(t.getFullYear(), t.getMonth() + i, 1);
    if (m.getMonth() % 3 !== cible) continue;
    const d = new Date(m.getFullYear(), m.getMonth(), j);
    // Un 30 février n'existe pas : si le jour déborde, on prend la fin du mois.
    if (d.getMonth() !== m.getMonth()) d.setDate(0);
    if (d >= aujourdhui) return d;
  }
  return prochaineEcheance(j);
}

const ymd = (d: Date) =>
  `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;

/** Échappe les caractères que le format iCalendar réserve. */
const icsTexte = (s: string) => String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");

/**
 * Un fichier .ics contenant une série mensuelle par dette : journée entière le
 * jour de l'échéance, répétée jusqu'à la dernière, avec un rappel la veille.
 *
 * ⚠️ `UNTIL` doit être du même type que `DTSTART` : les deux sont des DATE
 * sans heure, sinon iOS refuse la règle de répétition en silence.
 */
function icsDettes(liste: any[]): string {
  const lignes = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Sekai Corndogs//Dettes//FR",
    "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    // Nomme le calendrier a l'import : ca permet de tout supprimer d'un coup
    // plus tard en supprimant le calendrier, au lieu d'effacer les evenements
    // un par un au milieu de l'agenda personnel.
    "X-WR-CALNAME:Sekai - paiements",
  ];
  const estampille = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";

  for (const d of liste) {
    const jour = parseInt(d.jour_echeance, 10);
    const montant = parseFloat(d.mensualite);
    if (!jour || !montant) continue;

    const debutTri = d.periodicite === "trimestriel_debut";
    const trimestriel = d.periodicite === "trimestriel" || debutTri;
    const debut = trimestriel ? prochaineEcheanceTrimestre(jour, debutTri) : prochaineEcheance(jour);
    const fin = new Date(debut); fin.setDate(fin.getDate() + 1);
    // Au trimestre, BYMONTH cible mars/juin/septembre/décembre : c'est plus sûr
    // qu'un INTERVAL=3, qui dépend du mois où le fichier a été généré et
    // décalerait toute la série si on l'exporte en janvier plutôt qu'en mars.
    const rrule = (trimestriel
      ? ["RRULE:FREQ=YEARLY", debutTri ? "BYMONTH=1,4,7,10" : "BYMONTH=3,6,9,12", `BYMONTHDAY=${jour}`]
      : ["RRULE:FREQ=MONTHLY", `BYMONTHDAY=${jour}`])
      .concat(d.date_fin ? [`UNTIL=${d.date_fin.replace(/-/g, "")}`] : []).join(";");

    const details = [
      trimestriel
        ? `Paiement trimestriel : ${montant.toFixed(2)} EUR (dernier mois du trimestre)`
        : `Mensualite : ${montant.toFixed(2)} EUR`,
      d.creancier ? `A verser a : ${d.creancier}` : null,
      // L'IBAN et la communication structuree sont les deux seules choses qu'on
      // doit avoir sous les yeux au moment de faire le virement : sans elles le
      // rappel oblige a rouvrir l'app, et une mauvaise communication envoie
      // l'argent sur la mauvaise dette (meme IBAN pour deux plans SPF).
      d.iban ? `IBAN : ${d.iban}` : null,
      d.communication ? `Communication : ${d.communication}` : null,
      d.societe ? `Paye par : ${d.societe}` : null,
      d.montant_restant ? `Solde restant au moment du rappel : ${parseFloat(d.montant_restant).toFixed(2)} EUR` : null,
      d.date_fin ? `Derniere echeance prevue : ${d.date_fin}` : null,
    ].filter(Boolean).join("\n");

    lignes.push(
      "BEGIN:VEVENT",
      // 🔴 L'UID ne doit PAS contenir la date de debut. Il la portait, donc un
      // export refait le mois suivant changeait d'UID et le telephone ajoutait
      // un SECOND evenement au lieu de mettre a jour le premier : c'est ce qui
      // a rempli le calendrier de doublons. Avec un UID stable par ligne, un
      // reexport corrige les montants en place. SEQUENCE dit au calendrier que
      // la version est plus recente, sinon certains ignorent la mise a jour.
      `UID:sekai-${d.id}@sekaicorndogs`,
      `SEQUENCE:${Math.floor(Date.now() / 60000)}`,
      `DTSTAMP:${estampille}`,
      `DTSTART;VALUE=DATE:${ymd(debut)}`,
      `DTEND;VALUE=DATE:${ymd(fin)}`,
      rrule,
      `SUMMARY:${icsTexte(`${d.nom} — ${montant.toFixed(0)} €`)}`,
      `DESCRIPTION:${icsTexte(details)}`,
      // Rappel la veille à 9h : à 9h le jour même, le virement part souvent trop tard.
      "BEGIN:VALARM", "ACTION:DISPLAY", "TRIGGER:-PT15H",
      `DESCRIPTION:${icsTexte(`${d.nom} : ${montant.toFixed(0)} € demain`)}`, "END:VALARM",
      "END:VEVENT",
    );
  }

  lignes.push("END:VCALENDAR");
  // Le format impose des fins de ligne CRLF — iOS est strict là-dessus.
  return lignes.join("\r\n");
}

/** Un rappel récurrent, ramené à la forme qu'attend `icsDettes`. */
const rappelEnEcheance = (r: any) => ({
  id: `rappel-${r.id}`, nom: r.nom, mensualite: r.montant,
  jour_echeance: r.jour_echeance, date_fin: r.date_fin,
  societe: r.societe, creancier: r.creancier, montant_restant: null,
  iban: r.iban, communication: r.communication,
  periodicite: r.periodicite || "mensuel",
});

/**
 * Une charge fixe qui tombe à date fixe — le leasing de la caisse, par
 * exemple. Celles qui n'ont pas de jour renseigné sont ignorées : un rappel
 * sans date ne sert à rien.
 */
const chargeEnEcheance = (c: any) => ({
  id: `charge-${c.id}`, nom: c.nom, mensualite: c.montant,
  jour_echeance: c.jour_echeance, date_fin: null,
  societe: c.societe, creancier: c.creancier, montant_restant: null,
  iban: c.iban, communication: c.communication, periodicite: "mensuel",
});

/**
 * Envoie les échéances vers le calendrier du téléphone.
 *
 * 🔴 Sur iPhone, un lien `download` vers un blob NE PROPOSE PAS Calendrier :
 * Safari enregistre le fichier dans Fichiers et le gérant doit aller le
 * rouvrir à la main — c'est ce qui est arrivé sur un des téléphones.
 * On passe donc d'abord par le partage natif, qui affiche « Ajouter tous les
 * événements » directement dans la feuille de partage. Le téléchargement ne
 * reste que comme repli pour les navigateurs de bureau.
 * Ne pas « simplifier » en revenant au seul lien de téléchargement.
 */
async function telechargerIcs(liste: any[], nom: string): Promise<string> {
  const texte = icsDettes(liste);
  const blob = new Blob([texte], { type: "text/calendar;charset=utf-8" });
  const iOS = /iP(hone|ad|od)/.test(navigator.userAgent)
    || (navigator.platform === "MacIntel" && (navigator as any).maxTouchPoints > 1);

  // 1. Partage natif : la feuille iOS propose « Ajouter tous les événements ».
  try {
    const fichier = new File([blob], nom, { type: "text/calendar" });
    const nav: any = navigator;
    if (nav.canShare?.({ files: [fichier] })) {
      await nav.share({ files: [fichier] });
      return "✅ Partagé — choisis Calendrier";
    }
  } catch (e: any) {
    if (e?.name === "AbortError") return "Annulé";
  }

  // 2. iOS sans partage de fichiers : une adresse `data:` ouvre l'aperçu
  //    Calendrier directement, là où un lien `download` ne fait qu'enregistrer
  //    le fichier dans Fichiers.
  if (iOS) {
    try {
      window.location.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(texte);
      return "📅 Ouverture du calendrier…";
    } catch { /* on tombe sur le téléchargement */ }
  }

  // 3. Repli : téléchargement classique (ordinateur, ou iOS récalcitrant).
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = nom;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return iOS
    ? "⚠️ Fichier enregistré — ouvre-le depuis Fichiers"
    : "✅ Fichier .ics téléchargé";
}

async function fetchCharges() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/finances_charges?select=*&order=categorie.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch charges failed");
  return res.json();
}
async function createCharge(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/finances_charges`, { method: "POST", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) { const e = await res.text(); throw new Error(e); }
  return res.json();
}
async function updateCharge(id, data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/finances_charges?id=eq.${id}`, { method: "PATCH", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) throw new Error("Update charge failed");
}
async function deleteCharge(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/finances_charges?id=eq.${id}`, { method: "DELETE", headers: HEADERS });
  if (!res.ok) throw new Error("Delete charge failed");
}

// ── PROJET MAROC API (privé) ──────────────────────────────
async function fetchProjetMaroc() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projet_maroc?select=*&limit=1`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch projet maroc failed");
  const rows = await res.json();
  return rows[0] || null;
}
async function updateProjetMaroc(id, data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projet_maroc?id=eq.${id}`, { method: "PATCH", headers: HEADERS, body: JSON.stringify({ ...data, updated_at: new Date().toISOString() }) });
  if (!res.ok) throw new Error("Update projet maroc failed");
}
// ── CAGNOTTE : le cash mis de côté chaque jour ─────────────
// Le total du MOIS est ce qu'il reste à déposer à la banque ; il repart de zéro
// au mois suivant, une fois le dépôt fait. Ce n'est donc PAS un cumul sans fin.
// 🔴 La date est la clé primaire : réencoder le même jour CORRIGE le montant au
// lieu d'ajouter une deuxième ligne. C'est voulu — sans ça, une double saisie
// gonflerait le total à déposer sans qu'on s'en aperçoive.
async function fetchCagnotte() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/cagnotte_jour?select=*&order=date.desc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch cagnotte failed");
  return res.json();
}
async function upsertCagnotte(date: string, montant: number, note: string, par?: string) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/cagnotte_jour?on_conflict=date`, {
    method: "POST",
    headers: { ...HEADERS, Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({ date, montant, note: note || null, saisi_par: par || null, maj_le: new Date().toISOString() }),
  });
  if (!res.ok) { const e = await res.text(); throw new Error(e); }
}
async function deleteCagnotte(date: string) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/cagnotte_jour?date=eq.${date}`, { method: "DELETE", headers: HEADERS });
  if (!res.ok) throw new Error("Delete cagnotte failed");
}

// ── À PAYER : le cycle du 11 au 10 ─────────────────────────
// 🔴 Le mois calendaire ne veut rien dire pour la trésorerie : les grosses
// échéances tombent entre le 25 et le 10 (cotisations, comptable, loyer, puis
// le 10 qui porte 1 315 €). Couper au 1er séparerait en deux ce qui se décide
// ensemble. Le cycle court donc du 11 au 10, demande du gérant le 15/12/2026.
//
// La PRÉSENCE d'une ligne = payé. Décocher supprime la ligne : pas de booléen
// à maintenir, et deux personnes qui cochent en même temps ne créent qu'une
// ligne grâce à la clé primaire (periode, cle).

/** Le 11 qui ouvre le cycle contenant la date `d`. */
function debutCycle(d: Date): Date {
  return d.getDate() >= 11
    ? new Date(d.getFullYear(), d.getMonth(), 11)
    : new Date(d.getFullYear(), d.getMonth() - 1, 11);
}

/** Clé ISO locale — `toISOString()` décalerait d'un jour le soir. */
const isoLocal = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

/**
 * La date réelle d'un paiement tombant le jour `j` à l'intérieur du cycle qui
 * s'ouvre le `debut`. Un jour ≥ 11 appartient au premier mois, un jour ≤ 10 au
 * second. Un 31 dans un mois de 30 jours est ramené à la fin du mois.
 */
function dateDansCycle(debut: Date, j: number): Date {
  const mois = j >= 11 ? debut.getMonth() : debut.getMonth() + 1;
  const d = new Date(debut.getFullYear(), mois, j);
  if (d.getMonth() !== ((mois % 12) + 12) % 12) d.setDate(0);
  return d;
}

type LigneAPayer = { cle: string; nom: string; montant: number; date: Date | null;
                     detail: string; famille: "dette" | "rappel" | "charge" };

/** Tout ce qui est à payer dans le cycle ouvert le `debut`. Une seule liste, lue
 *  par l'écran « À payer » ET par l'Accueil : deux calculs finiraient par diverger. */
function lignesDuCycle(debut: Date, dettes: any[], rappels: any[], charges: any[]): LigneAPayer[] {
  const lignes: LigneAPayer[] = [];

  // Dettes : seules celles qui ont un jour ET une mensualité.
  dettes.filter(d => d.statut !== "regle" && parseFloat(d.montant_restant) > 0
                  && d.jour_echeance && d.mensualite)
    .forEach(d => lignes.push({
      cle: `dette-${d.id}`, nom: d.nom, montant: parseFloat(d.mensualite),
      date: dateDansCycle(debut, parseInt(d.jour_echeance, 10)),
      detail: "Dette", famille: "dette",
    }));

  // Rappels : au trimestre, la ligne n'apparaît que si le dernier mois
  // du trimestre tombe DANS ce cycle. Sinon on la paierait tous les mois.
  rappels.forEach((r: any) => {
    const j = parseInt(r.jour_echeance, 10);
    if (!j || !r.montant) return;
    const d = dateDansCycle(debut, j);
    if (r.periodicite === "trimestriel" && d.getMonth() % 3 !== 2) return;
    if (r.periodicite === "trimestriel_debut" && d.getMonth() % 3 !== 0) return;
    lignes.push({
      cle: `rappel-${r.id}`, nom: r.nom, montant: parseFloat(r.montant), date: d,
      detail: r.periodicite === "mensuel" ? "Rappel" : "Trimestriel", famille: "rappel",
    });
  });

  // 🔴 Une charge « couverte par un rappel » (cotisations, comptable, TVA)
  // est volontairement ABSENTE d'ici : son vrai paiement est le rappel
  // trimestriel ci-dessus. Elle reste dans finances_charges, donc dans le
  // total des charges et le seuil de rentabilité — c'est seulement le
  // double comptage de cet écran qu'on supprime.
  // `masque_apayer` sort ce qui se paie en direct au fil de l'eau — les
  // courses, réglées à chaque passage. Ce n'est pas un paiement mensuel
  // qu'on peut oublier, donc une case à cocher n'a aucun sens dessus.
  charges.filter((c: any) => !c.couvert_par_rappel && !c.masque_apayer).forEach((c: any) => lignes.push({
    cle: `charge-${c.id}`, nom: c.nom, montant: parseFloat(c.montant) || 0,
    date: c.jour_echeance ? dateDansCycle(debut, parseInt(c.jour_echeance, 10)) : null,
    detail: c.jour_echeance ? "Charge" : "Charge sans date", famille: "charge",
  }));
  return lignes;
}

async function fetchCoches(periode: string) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/paiements_coches?select=*&periode=eq.${periode}`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch coches failed");
  return res.json();
}
async function cocherPaiement(periode: string, cle: string, libelle: string, montant: number, par?: string) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/paiements_coches?on_conflict=periode,cle`, {
    method: "POST",
    headers: { ...HEADERS, Prefer: "resolution=merge-duplicates" },
    body: JSON.stringify({ periode, cle, libelle, montant, coche_par: par || null, coche_le: new Date().toISOString() }),
  });
  if (!res.ok) { const e = await res.text(); throw new Error(e); }
}
async function decocherPaiement(periode: string, cle: string) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/paiements_coches?periode=eq.${periode}&cle=eq.${cle}`,
    { method: "DELETE", headers: HEADERS });
  if (!res.ok) throw new Error("Delete coche failed");
}

async function fetchMarocLignes(projetId) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projet_maroc_lignes?select=*&projet_id=eq.${projetId}&order=type.asc,ordre.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch lignes maroc failed");
  return res.json();
}
async function createMarocLigne(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projet_maroc_lignes`, { method: "POST", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) { const e = await res.text(); throw new Error(e); }
  return res.json();
}
async function updateMarocLigne(id, data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projet_maroc_lignes?id=eq.${id}`, { method: "PATCH", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) throw new Error("Update ligne maroc failed");
}
async function deleteMarocLigne(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projet_maroc_lignes?id=eq.${id}`, { method: "DELETE", headers: HEADERS });
  if (!res.ok) throw new Error("Delete ligne maroc failed");
}

async function fetchMarocScenarios(projetId) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projet_maroc_scenarios?select=*&projet_id=eq.${projetId}&order=created_at.desc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch scenarios maroc failed");
  return res.json();
}
async function createMarocScenario(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projet_maroc_scenarios`, { method: "POST", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) { const e = await res.text(); throw new Error(e); }
  return res.json();
}
async function updateMarocScenario(id, data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projet_maroc_scenarios?id=eq.${id}`, { method: "PATCH", headers: HEADERS, body: JSON.stringify({ ...data, updated_at: new Date().toISOString() }) });
  if (!res.ok) throw new Error("Update scenario maroc failed");
}
async function deleteMarocScenario(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/projet_maroc_scenarios?id=eq.${id}`, { method: "DELETE", headers: HEADERS });
  if (!res.ok) throw new Error("Delete scenario maroc failed");
}

// ── EVENTS API ────────────────────────────────────────────
async function fetchEvents() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/events_rentabilite?select=*&order=date_event.desc,created_at.desc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch events failed");
  return res.json();
}
async function createEvent(data: any) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/events_rentabilite`, { method: "POST", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) { const e = await res.text(); throw new Error(e); }
  return res.json();
}
async function updateEvent(id: number, data: any) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/events_rentabilite?id=eq.${id}`, { method: "PATCH", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) throw new Error("Update event failed");
}
async function deleteEvent(id: number) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/events_rentabilite?id=eq.${id}`, { method: "DELETE", headers: HEADERS });
  if (!res.ok) throw new Error("Delete event failed");
}

// ── MENU/CARTE API ────────────────────────────────────────
async function fetchMenuProduits() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/menu_produits?select=*&order=categorie.asc,nom.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch menu produits failed");
  return res.json();
}
async function fetchMenuRecettes() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/menu_recettes?select=quantite,produit_id,menu_ingredients(id,nom,cout_unitaire)`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch menu recettes failed");
  return res.json();
}

// ── PAIE API ──────────────────────────────────────────────
async function fetchFichesPaie() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fiches_paie?select=*&order=generated_at.desc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch fiches_paie failed");
  return res.json();
}
async function createFichePaie(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fiches_paie`, {
    method: "POST", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Create fiche_paie failed: ${res.status} ${err}`);
  }
  return res.json();
}
async function deleteFichePaie(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fiches_paie?id=eq.${id}`, {
    method: "DELETE", headers: HEADERS
  });
  if (!res.ok) throw new Error("Delete fiche_paie failed");
}
async function updateFichePaie(id, data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fiches_paie?id=eq.${id}`, {
    method: "PATCH", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Update fiche_paie failed");
  return res.json();
}

// ── FERMETURE API ──────────────────────────────────────────
async function fetchFermetureTaches() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fermeture_taches?select=*&active=eq.true&order=ordre.asc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch fermeture_taches failed");
  return res.json();
}

async function createFermetureTache(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fermeture_taches`, {
    method: "POST", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Create fermeture_tache failed");
  return res.json();
}

async function updateFermetureTache(id, data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fermeture_taches?id=eq.${id}`, {
    method: "PATCH", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Update fermeture_tache failed");
  return res.json();
}

async function fetchFermetureToday(restaurantId) {
  const today = new Date();
  const dateStr = today.getFullYear() + "-" + String(today.getMonth()+1).padStart(2,"0") + "-" + String(today.getDate()).padStart(2,"0");
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fermetures?select=*&restaurant_id=eq.${restaurantId}&date=eq.${dateStr}`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch fermeture today failed");
  const arr = await res.json();
  return arr.length > 0 ? arr[0] : null;
}

async function createFermeture(data) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fermetures`, {
    method: "POST", headers: HEADERS, body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error("Create fermeture failed");
  const arr = await res.json();
  return arr[0];
}

async function terminerFermeture(id) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fermetures?id=eq.${id}`, {
    method: "PATCH", headers: HEADERS,
    body: JSON.stringify({ termine_at: new Date().toISOString() })
  });
  if (!res.ok) throw new Error("Terminer fermeture failed");
  return res.json();
}

async function fetchValidations(fermetureId) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fermeture_validations?select=*&fermeture_id=eq.${fermetureId}`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch validations failed");
  return res.json();
}

async function validerTache(fermetureId, tache) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fermeture_validations`, {
    method: "POST", headers: HEADERS,
    body: JSON.stringify({
      fermeture_id: fermetureId,
      tache_id: tache.id,
      tache_label: tache.label,
      tache_section: tache.section
    })
  });
  if (!res.ok) throw new Error("Valider tache failed");
  const arr = await res.json();
  return arr[0];
}

async function unvaliderTache(validationId) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fermeture_validations?id=eq.${validationId}`, {
    method: "DELETE", headers: HEADERS
  });
  if (!res.ok) throw new Error("Unvalider tache failed");
}

async function fetchFermeturesHistorique(restaurantId, days = 30) {
  const since = new Date(); since.setDate(since.getDate() - days);
  const sinceStr = since.getFullYear() + "-" + String(since.getMonth()+1).padStart(2,"0") + "-" + String(since.getDate()).padStart(2,"0");
  const res = await fetch(`${SUPABASE_URL}/rest/v1/fermetures?select=*,fermeture_validations(*)&restaurant_id=eq.${restaurantId}&date=gte.${sinceStr}&order=date.desc`, { headers: HEADERS });
  if (!res.ok) throw new Error("Fetch historique failed");
  return res.json();
}

// ── CP 302 BARÈME & CALCUL PAIE ───────────────────────────
const CP302_CAT12 = [
  { max: 0, rate: 15.2097 }, { max: 1, rate: 15.8915 }, { max: 2, rate: 16.2059 },
  { max: 3, rate: 16.5019 }, { max: 8, rate: 16.7139 }, { max: 13, rate: 16.8646 },
  { max: 18, rate: 17.0152 }, { max: 23, rate: 17.1660 }, { max: 28, rate: 17.3157 },
  { max: 33, rate: 17.4669 }, { max: 38, rate: 17.6175 }, { max: 43, rate: 17.7677 },
  { max: 999, rate: 17.9181 },
];
function getTauxCP302(anciennete) {
  const ans = anciennete || 0;
  for (const { max, rate } of CP302_CAT12) { if (ans <= max) return rate; }
  return 17.9181;
}
function getFacteurAge(age, type) {
  if (type !== "etudiant" || !age || age >= 18) return 1;
  if (age === 17) return 0.9;
  if (age === 16) return 0.8;
  return 0.7;
}
const FLEXI_TAUX_MIN = 12.78; // flexi-salaire (11,87) + pécule vacances (0,91) — CP302 depuis 01/03/2026
// TVA 6 % (taux belge sur les denrées alimentaires). Le CA d'un event est encaissé TTC,
// donc la TVA à reverser est 6/106 du CA, pas 6 % de celui-ci.
const TVA_TAUX = 0.06;
const TVA_PART_TTC = TVA_TAUX / (1 + TVA_TAUX); // ≈ 5,66 % du CA TTC
// Ticket moyen d'un corndog en event : plus élevé qu'à Rue Neuve (prix event +
// suppléments), constaté par le gérant. Sert à convertir un objectif de CA en volume.
const PRIX_CORNDOG_EVENT = 8.8;
// Coûts unitaires repris de menu_ingredients
const COUT_SAUCISSE = 0.42;
const COUT_FROMAGE = 0.66;
// Pâte, panure, sauce et emballage d'un corndog, hors garniture (≈ 0,30 € en recette)
const COUT_HORS_GARNITURE = 0.30;

// Conditionnement (confirmé par le gérant)
const SAUCISSES_PAR_CARTON = 8 * 12;    // 8 paquets de 12
const MORCEAUX_PAR_CARTON = 10 * 32;    // 10 packs coupés en 32

// Consommation par type de corndog :
//   full saucisse  = 1 saucisse            full mozza = 2 morceaux de fromage
//   moitié-moitié  = 0,5 saucisse + 1 morceau de fromage
// Mix supposé identique à Rue Neuve, faute de détail produit sur les events.
const MIX_SM = 0.55, MIX_MOZZA = 0.28, MIX_SAUCISSE = 0.17;
const SAUCISSES_PAR_CORNDOG = MIX_SM * 0.5 + MIX_SAUCISSE;      // ≈ 0,445
const MORCEAUX_PAR_CORNDOG = MIX_SM * 1 + MIX_MOZZA * 2;        // ≈ 1,11
// Un morceau vaut la moitié d'une portion « Mozza » de recette (une portion = 2 morceaux)
const COUT_MORCEAU = COUT_FROMAGE / 2;

// Bilan matière d'un event, à partir des cartons emportés.
function bilanMatiereEvent(qteSaucisse: string, qteFromage: string, ca: number) {
  const cartonsS = parseFloat(String(qteSaucisse).replace(",", ".")) || 0;
  const cartonsF = parseFloat(String(qteFromage).replace(",", ".")) || 0;
  if (cartonsS + cartonsF <= 0) return null;
  const saucisses = cartonsS * SAUCISSES_PAR_CARTON;
  const morceaux = cartonsF * MORCEAUX_PAR_CARTON;
  // Chaque garniture limite le volume réalisable ; c'est la plus contraignante qui décide.
  const capaciteS = saucisses / SAUCISSES_PAR_CORNDOG;
  const capaciteF = morceaux / MORCEAUX_PAR_CORNDOG;
  const possibles = Math.min(capaciteS, capaciteF);
  const limitant = capaciteS <= capaciteF ? "saucisse" : "fromage";
  const coutEmporte = saucisses * COUT_SAUCISSE + morceaux * COUT_MORCEAU;
  const coutUnitaire = SAUCISSES_PAR_CORNDOG * COUT_SAUCISSE
    + MORCEAUX_PAR_CORNDOG * COUT_MORCEAU + COUT_HORS_GARNITURE;
  const vendus = ca > 0 ? ca / PRIX_CORNDOG_EVENT : null;
  return {
    cartonsS, cartonsF, saucisses, morceaux, possibles, limitant, coutEmporte, coutUnitaire,
    vendus,
    reste: vendus != null ? possibles - vendus : null,
    coutMatiereVendue: vendus != null ? vendus * coutUnitaire : null,
    tauxReel: vendus != null && ca > 0 ? (vendus * coutUnitaire) / ca : null,
  };
}
function calculerPaieEmploye(employe, heures) {
  const type = employe.type_contrat || "etudiant";
  const tauxBase = employe.salaire_horaire || (type === "flexi" ? FLEXI_TAUX_MIN : getTauxCP302(employe.anciennete_ans || 0));
  const facteur = getFacteurAge(employe.age_employe, employe.type_contrat || "etudiant");
  const tauxEffectif = Math.round(tauxBase * facteur * 10000) / 10000;
  const brut = Math.round(heures * tauxEffectif * 100) / 100;
  let cotisationOnss = 0, cotisationSol = 0, chargesPatronales = 0;
  if (type === "etudiant") {
    cotisationSol = Math.round(brut * 0.0271 * 100) / 100;
    chargesPatronales = Math.round(brut * 0.0542 * 100) / 100;
  } else if (type === "flexi") {
    chargesPatronales = Math.round(brut * 0.28 * 100) / 100;
  } else {
    cotisationOnss = Math.round(brut * 0.1307 * 100) / 100;
    chargesPatronales = Math.round(brut * 0.25 * 100) / 100;
  }
  const cotisationTotal = cotisationOnss + cotisationSol;
  const net = Math.round((brut - cotisationTotal) * 100) / 100;
  const coutEmployeur = Math.round((brut + chargesPatronales) * 100) / 100;
  return { tauxEffectif, brut, cotisationOnss, cotisationSol, cotisationTotal, net, chargesPatronales, coutEmployeur };
}
function fmt(val) { return Number(val || 0).toFixed(2).replace(".", ","); }
function genererPDFFiche(fiche, employe, dateDoc?: string) {
  const type = fiche.type_contrat;
  const estFlexi = type === "flexi";
  const estCdi = type === "cdi";
  const dateDebut = fiche.date_debut ? new Date(fiche.date_debut).toLocaleDateString("fr-BE") : "—";
  const dateFin = fiche.date_fin ? new Date(fiche.date_fin).toLocaleDateString("fr-BE") : "—";
  const jours = Math.round((fiche.heures_total || 0) / 8);
  const statut = type === "etudiant" ? "Etudiant(e)" : type === "flexi" ? "Flexi-job" : "Ouvrier(e)";
  const charges = Number(fiche.cout_employeur || 0) - Number(fiche.salaire_brut || 0);
  let lignesOnss = "";
  if (!estFlexi && !estCdi) {
    lignesOnss = `<tr><td colspan="6">ONSS TRAVAILLEUR (DÉDUCTION): (Base calcul: ${fmt(fiche.salaire_brut)})</td><td style="text-align:right">0,00</td></tr>
    <tr><td colspan="6">Cotisation solidarité étudiants</td><td style="text-align:right;color:#c00">-${fmt(fiche.cotisation_onss)}</td></tr>`;
  } else if (estFlexi) {
    lignesOnss = `<tr><td colspan="6">Flexi-job — Pas de cotisation ONSS travailleur</td><td style="text-align:right">0,00</td></tr>`;
  } else {
    lignesOnss = `<tr><td colspan="6">ONSS TRAVAILLEUR (DÉDUCTION): (Base calcul: ${fmt(fiche.salaire_brut)})</td><td style="text-align:right;color:#c00">-${fmt(fiche.cotisation_onss)}</td></tr>`;
  }
  const imposable = Number(fiche.salaire_brut || 0) - Number(fiche.cotisation_onss || 0);
  const dateDocument = dateDoc ? new Date(dateDoc).toLocaleDateString("fr-BE") : new Date().toLocaleDateString("fr-BE");
  const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Feuille de paie - ${fiche.employe_nom} - ${fiche.periode}</title>
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;font-size:11px;color:#000;padding:15px}
.hdr{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #333;padding-bottom:10px;margin-bottom:10px}
.emp{font-size:10px;line-height:1.6}.empname{font-weight:bold;font-size:13px}
.tbox{border:1px solid #333;padding:8px 20px;text-align:center}.tbox h1{font-size:16px;font-weight:bold;margin-bottom:4px}
.irow{display:flex;gap:10px;margin:8px 0}.ileft{border:1px solid #999;padding:6px 8px;flex:1.2;font-size:9.5px;line-height:1.65}
.iright{flex:1;padding:8px}.ename{font-size:15px;font-weight:bold;margin-bottom:8px}
.note{font-size:8px;font-style:italic;border-top:1px solid #ccc;padding-top:4px;margin-top:4px}
table{width:100%;border-collapse:collapse;font-size:10px;margin:8px 0}
th{border-bottom:1px solid #333;padding:3px 4px;text-align:left;font-size:9.5px}
td{padding:2px 4px}.rt{text-align:right}
.br td{border-top:1px solid #ccc;font-weight:bold;padding-top:4px}
.nr td{border-top:2px solid #333;font-weight:bold;font-size:11px}
.ftr{display:flex;gap:10px;margin-top:8px}
.fl{border:1px solid #999;padding:8px;flex:1;font-size:9.5px}
.fr{border:1px solid #999;padding:8px;width:210px;font-size:10px}
.dr{display:flex;justify-content:space-between;margin:2px 0}
.pay{border:1px solid #999;padding:6px 8px;margin-top:6px;font-size:9.5px}
.red{text-align:center;font-size:8.5px;margin-top:6px;color:#555;font-style:italic}
@media print{body{padding:8px}@page{margin:1cm;size:A4}}</style></head><body>
<div class="hdr"><div class="emp"><div>Employeur: BE0641.660.146</div><div class="empname">CHERRY FOOD SRL</div><div>Rue de Malines 50</div><div>1000 BRUXELLES</div><div>N° ONSS: 1411286-94</div></div>
<div class="tbox"><h1>FEUILLE DE PAIE</h1><div style="font-size:10px">Période: ${dateDebut} - ${dateFin}</div><div style="font-size:9px;color:#555;margin-top:2px">Établi le ${dateDocument}</div></div></div>
<div class="irow"><div class="ileft">
<div>Travailleur: ${employe?.id ? String(employe.id).padStart(6,"0") : "—"}</div>
<div>Statut/Profession: ${statut} / Commis polyvalent</div>
<div>Salaire de base: ${fmt(fiche.salaire_horaire)}/heure</div>
<div>Heures: ${fmt(fiche.heures_total)}/${fmt(fiche.heures_total)}</div>
<div>Commission Paritaire: 302</div>
${employe?.nrn ? `<div>No.Rég.Nat.: ${employe.nrn}</div>` : ""}
${employe?.date_naissance ? `<div>Date de naissance: ${employe.date_naissance}</div>` : ""}
<div>Catégorie prof.: Cat 1/2</div>
<div>Date d'entrée: ${dateDebut} &nbsp; Anc.: ${employe?.anciennete_ans || 0}a</div>
<div>Sortie de service: ${dateFin}</div>
<div>Etat civil: ${employe?.etat_civil || "Célibataire"}</div>
<div class="note">A conserver, cette fiche de rémunération fait partie de votre compte individuel.</div>
</div>
<div class="iright"><div class="ename">${employe?.nom ? `${fiche.employe_nom} ${String(employe.nom).toUpperCase()}` : fiche.employe_nom}</div>${employe?.adresse_employe ? `<div style="font-size:10px;margin-top:6px">${employe.adresse_employe.replace(/\n/g,"<br>")}</div>` : ""}</div></div>
<table><thead><tr><th style="width:42%">ÉLÉMENTS DES SALAIRES</th><th>BASE</th><th>SUPPL.</th><th>%</th><th>JOURS</th><th>HEURES</th><th style="text-align:right">MONTANT</th></tr></thead>
<tbody>
<tr><td>Prestation (jour-heures)</td><td>${fmt(fiche.salaire_horaire)}</td><td></td><td></td><td>${jours}</td><td>${fmt(fiche.heures_total)}</td><td class="rt">${fmt(fiche.salaire_brut)}</td></tr>
<tr class="br"><td colspan="6"><em>BRUT SOUMIS À L'ONSS:</em></td><td class="rt">EUR ${fmt(fiche.salaire_brut)}</td></tr>
${lignesOnss}
<tr class="br"><td colspan="6"><em>IMPOSABLE:</em></td><td class="rt">EUR ${fmt(imposable)}</td></tr>
<tr><td colspan="6">PRÉCOMPTE PROFESSIONNEL (DÉDUCTION): (Imposable normal: ${fmt(imposable)})</td><td class="rt">0,00</td></tr>
<tr class="nr"><td colspan="6">Salaire net</td><td class="rt">EUR ${fmt(fiche.salaire_net)}</td></tr>
<tr><td colspan="5" style="color:#555;font-style:italic">INFORMATION:</td><td style="color:#555;font-style:italic">Charges patronales</td><td class="rt">${fmt(charges)}</td></tr>
</tbody></table>
<div class="ftr">
<div class="fl"><strong>COMMUNICATION:</strong><br>Un compte individuel peut être imprimé sur demande !${fiche.notes ? `<br><em>Note: ${fiche.notes}</em>` : ""}</div>
<div class="fr"><div><strong>DÉCOMPTE:</strong></div><div class="dr"><span>Salaire net</span><span>EUR ${fmt(fiche.salaire_net)}</span></div><div class="dr"><strong><span>A payer</span><span>EUR ${fmt(fiche.salaire_net)}</span></strong></div></div>
</div>
${employe?.iban ? `<div class="pay"><strong>FORMULE DE PAIEMENT</strong><br>${fmt(fiche.salaire_net)} EUR par paiement électronique sur compte bancaire ${employe.iban} de ${fiche.employe_nom}</div>` : ""}
<div class="red">Rédigé par: CHERRY FOOD SRL — N° entreprise: BE0641.660.146 — N° ONSS: 1411286-94 — CP 302 — Établi le ${dateDocument}</div>
</body></html>`;
  return html;
}
// Génère le contrat (version numérisée) rempli avec les infos de l'employé
// Période d'un contrat étudiant : UN AN GLISSANT à partir du début, pas l'année
// civile. Un contrat signé en décembre ne doit pas expirer trois semaines plus tard.
function periodeContrat(debutISO?: string | null) {
  const d = debutISO ? new Date(debutISO + "T00:00:00") : new Date();
  const debut = isNaN(d.getTime()) ? new Date() : d;
  const fin = new Date(debut);
  fin.setFullYear(fin.getFullYear() + 1);
  fin.setDate(fin.getDate() - 1); // la veille, pour couvrir exactement 12 mois
  const iso = (x: Date) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
  const fr = (x: Date) => x.toLocaleDateString("fr-BE", { day: "2-digit", month: "long", year: "numeric" });
  return { debutISO: iso(debut), finISO: iso(fin), debutFr: fr(debut), finFr: fr(fin) };
}

function genererContratHTML(d: { full: string; dob: string; adr: string; nrn: string; type: string; minor: boolean; debut?: string | null; sigEmployeur?: string | null; sigEmploye?: string | null; signeLe?: string | null }) {
  const per = periodeContrat(d.debut);
  const anContrat = new Date().getFullYear(); // conservé pour l'accord-cadre flexi
  const CSS = `<style>body{font-family:Georgia,'Times New Roman',serif;max-width:800px;margin:0 auto;padding:24px;color:#1a1a1a;line-height:1.5;background:#fff}h1{font-size:20px;letter-spacing:.5px;margin-bottom:2px}.sub{font-size:12px;color:#555;font-style:italic;margin-bottom:18px}h2{font-size:14px;margin:16px 0 4px;border-bottom:1px solid #ddd;padding-bottom:2px}p{margin:6px 0;font-size:13.5px}.parties{background:#f7f7f5;border:1px solid #e5e5e0;border-radius:8px;padding:12px 14px;font-size:13.5px}.sign{margin-top:26px;display:flex;justify-content:space-between;gap:20px;font-size:13px}.sign div{flex:1;border:1px solid #bbb;border-radius:6px;padding:10px;min-height:70px}.foot{margin-top:22px;font-size:11px;color:#777;border-top:1px solid #ddd;padding-top:8px}.badge{display:inline-block;background:#e8213a;color:#fff;font-size:11px;padding:2px 8px;border-radius:10px;font-family:sans-serif;margin-bottom:10px}</style>`;
  const parties = (role: string) => `<div class="parties"><p><b>ENTRE LES SOUSSIGNÉS :</b></p><p>CHERRY FOOD, dont le siège social est établi Rue de Malines 50, 1000 Bruxelles, Belgique, immatriculée à la BCE sous le numéro BE 0641.660.146, ici représentée par Abdelmajid Taouil Gharbaoui, en sa qualité de gérant, ci-après dénommée « l'employeur »,</p><p><b>ET</b></p><p>${d.full}, né(e) le ${d.dob || "—"}, domicilié(e) ${d.adr || "—"}, numéro de registre national ${d.nrn || "—"}, ci-après dénommé(e) « ${role} ».</p></div>`;
  // Une case de signature affiche l'image quand elle existe, sinon elle reste
  // vide pour une signature à la main — le contrat doit rester imprimable tel quel.
  const img = (src?: string | null) => src
    ? `<img src="${src}" alt="" style="display:block;max-height:52px;max-width:100%;margin:4px 0">`
    : `<div style="height:52px"></div>`;
  // 🔴 La trace apposée dans l'app n'est PAS la signature légale du contrat :
  // l'art. 3bis de la loi du 3 juillet 1978 exige l'eID ou une signature
  // qualifiée archivée chez un prestataire certifié. Elle vaut donc ACCUSÉ DE
  // LECTURE interne, et la case manuscrite reste TOUJOURS imprimée à côté.
  const sign = (label: string) => `<div class="sign"><div><b>Pour l'employeur</b>${img(d.sigEmployeur)}Abdelmajid Taouil Gharbaoui<div style="font-size:10px;color:#777">Gérant</div></div><div><b>${label} — signature manuscrite</b><div style="height:52px"></div>${d.full}<div style="font-size:10px;color:#777">Date et signature — à remettre signé au plus tard le premier jour de travail</div></div></div>`;
  const mentionSig = d.sigEmploye
    ? `<div class="foot" style="border:none;padding-top:10px"><b>Accusé de lecture</b> — ${d.full} a pris connaissance du présent contrat depuis son compte personnel de l'application Sekaï${d.signeLe ? ` le ${d.signeLe}` : ""} et en a accepté les termes.${img(d.sigEmploye)}<span style="font-size:10px">Cet accusé est un document interne à l'entreprise. Il ne remplace pas la signature manuscrite du contrat, qui reste requise ci-dessus.</span></div>`
    : "";
  const foot = `${mentionSig}<div class="foot">Fait en deux exemplaires — CHERRY FOOD SRL · BE 0641.660.146 · CP 302. Contrat généré depuis l'application.</div>`;
  if (d.type === "flexi") {
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${CSS}</head><body><div class="badge">Version numérisée</div><h1>ACCORD-CADRE FLEXI-JOB</h1><div class="sub">(Loi-programme du 26 décembre 2015 et dispositions relatives aux flexi-jobs)</div>${parties("le/la flexi-jobiste")}<h2>Article 1 — Objet</h2><p>Le présent accord-cadre régit la relation de travail dans le cadre du statut de flexi-job entre l'employeur et le/la flexi-jobiste, conformément à la réglementation applicable au secteur de l'horeca (CP 302). Il constitue le cadre général au sein duquel des contrats de travail flexi-job spécifiques seront conclus, précisant à chaque fois les jours, horaires et fonctions concernés.</p><h2>Article 2 — Déclaration du flexi-jobiste</h2><p>Le/la flexi-jobiste déclare remplir les conditions légales d'éligibilité au statut de flexi-job à la date de signature, et s'engage à informer immédiatement l'employeur de tout changement de situation. L'éligibilité fait l'objet d'une vérification automatique par l'ONSS lors de chaque déclaration Dimona FLX.</p><h2>Article 3 — Durée</h2><p>Le présent accord-cadre est conclu pour une durée indéterminée et peut être résilié à tout moment par l'une ou l'autre des parties, sans délai de préavis ni indemnité, sous réserve du respect des flexi-contrats en cours.</p><h2>Article 4 — Fonction et lieu de travail</h2><p>Le/la flexi-jobiste est occupé(e) en qualité d'équipier(ère) de vente / préparation (stand alimentaire) au stand Sekaï Corndogs.</p><h2>Article 5 — Flexi-salaire</h2><p>Le/la flexi-jobiste perçoit un flexi-salaire horaire brut de 15,00 € (flexi-pécule de vacances de 7,67 % inclus), supérieur au minimum sectoriel horeca (12,78 €/h) et inférieur au plafond sectoriel (21,00 €/h). Ce salaire n'est soumis ni aux cotisations sociales ordinaires ni au précompte professionnel, dans les limites du plafond annuel flexi (18.000 € en 2026).</p><h2>Article 6 — Commission paritaire</h2><p>Le présent contrat relève de la Commission paritaire de l'industrie hôtelière (CP 302).</p><h2>Article 7 — Déclaration Dimona</h2><p>L'employeur effectue une déclaration Dimona FLX préalablement à chaque prestation et enregistre électroniquement les heures prestées.</p>${sign("Le/la flexi-jobiste")}${foot}</body></html>`;
  }
  const art4 = d.minor
    ? `Les horaires sont établis selon les besoins du stand et communiqués à l'avance. L'étudiant(e) étant mineur(e) d'âge, l'employeur veille au strict respect de la réglementation applicable au travail des jeunes travailleurs (interdiction du travail de nuit entre 20h et 6h sauf dérogation légale, durée maximale de prestation réduite, temps de repos obligatoires).`
    : `Les horaires sont établis selon les besoins du stand et communiqués à l'avance à l'étudiant(e), dans le respect des limites légales applicables (maximum 8h/jour, 38h/semaine sauf dérogation).`;
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${CSS}</head><body><div class="badge">Version numérisée</div><h1>CONTRAT D'OCCUPATION D'ÉTUDIANT</h1><div class="sub">(Loi du 3 juillet 1978 relative aux contrats de travail, Titre VII)</div>${parties("l'étudiant(e)")}<h2>Article 1 — Engagement et durée</h2><p>L'employeur engage l'étudiant(e), qui accepte, en qualité d'équipier(ère) de vente / préparation (stand alimentaire). Le présent contrat est conclu à durée déterminée, pour une durée d'un an, soit du ${per.debutFr} au ${per.finFr} inclus.</p><h2>Article 2 — Rémunération</h2><p>L'étudiant(e) percevra une rémunération horaire brute de 15,00 € (quinze euros), sous déduction de la cotisation de solidarité (le cas échéant, si le contingent annuel de 650 heures est dépassé).</p><h2>Article 3 — Lieu de travail</h2><p>Stand Sekaï Corndogs.</p><h2>Article 4 — Horaire de travail</h2><p>${art4}</p><h2>Article 5 — Quota d'heures</h2><p>Il appartient à l'étudiant(e) de vérifier son solde d'heures restant dans le contingent annuel de 650 heures sous cotisation de solidarité réduite, notamment via student@work.belgium.be.</p><h2>Article 6 — Commission paritaire</h2><p>Le présent contrat relève de la Commission paritaire de l'industrie hôtelière (CP 302).</p><h2>Article 7 — Obligations des parties</h2><p>L'étudiant(e) s'engage à exécuter son travail avec soin et à respecter les règles d'hygiène alimentaire. L'employeur s'engage à assurer des conditions conformes à la législation et à effectuer la déclaration Dimona préalablement à l'entrée en service.</p>${sign("L'étudiant(e)")}${foot}</body></html>`;
}
function genererPDFComptable(fiches, periode, dateDoc?: string) {
  const totalBrut = fiches.reduce((s,f) => s + Number(f.salaire_brut||0), 0);
  const totalOnss = fiches.reduce((s,f) => s + Number(f.cotisation_onss||0), 0);
  const totalNet = fiches.reduce((s,f) => s + Number(f.salaire_net||0), 0);
  const totalCharges = fiches.reduce((s,f) => s + (Number(f.cout_employeur||0) - Number(f.salaire_brut||0)), 0);
  const rows = fiches.map(f => {
    const ch = Number(f.cout_employeur||0) - Number(f.salaire_brut||0);
    const onss = Number(f.cotisation_onss||0);
    const debit = Number(f.salaire_brut||0) + ch;
    const credit = onss + Number(f.salaire_net||0);
    const label = f.type_contrat === "etudiant" ? "Etudiant" : f.type_contrat === "flexi" ? "Flexi-job" : "CDI";
    return `<div style="margin-bottom:18px"><div style="font-weight:bold;margin-bottom:5px;font-size:11px">${f.employe_nom} <span style="font-weight:normal;font-size:10px">— ${label} — ${f.date_debut||""} → ${f.date_fin||""} — ${fmt(f.heures_total||0)}h prestées</span></div>
<table style="width:100%;border-collapse:collapse;font-size:10px">
<tr style="border-bottom:1px solid #333"><th style="text-align:left;padding:3px;text-decoration:underline">Salaires</th><th style="text-align:right;padding:3px;text-decoration:underline">Débit</th><th style="text-align:right;padding:3px;text-decoration:underline">Crédit</th></tr>
<tr><td style="padding:2px 4px">454.000 &nbsp; ONSS à payer</td><td></td><td style="text-align:right;padding:2px 4px">${fmt(onss)}</td></tr>
<tr><td style="padding:2px 4px">455.000 &nbsp; Rémunérations à payer</td><td></td><td style="text-align:right;padding:2px 4px">${fmt(f.salaire_net||0)}</td></tr>
<tr><td style="padding:2px 4px">620.300 &nbsp; Salaires ouvriers</td><td style="text-align:right;padding:2px 4px">${fmt(f.salaire_brut||0)}</td><td></td></tr>
<tr><td style="padding:2px 4px">621.300 &nbsp; Charges patron. ouvriers</td><td style="text-align:right;padding:2px 4px">${fmt(ch)}</td><td></td></tr>
<tr style="border-top:2px solid #333;font-weight:bold"><td style="padding:3px 4px;background:#eee">Total</td><td style="text-align:right;padding:3px 4px;background:#eee">${fmt(debit)}</td><td style="text-align:right;padding:3px 4px;background:#eee">${fmt(credit)}</td></tr>
</table></div>`;
  }).join("");
  const dateDocument2 = dateDoc ? new Date(dateDoc).toLocaleDateString("fr-BE") : new Date().toLocaleDateString("fr-BE");
  const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8"><title>Récapitulatif paie ${periode}</title>
<style>*{box-sizing:border-box;margin:0;padding:0}body{font-family:Arial,sans-serif;font-size:11px;color:#000;padding:20px}
@media print{@page{margin:1.5cm;size:A4}}</style></head><body>
<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px">
<div style="font-style:italic;font-size:20px;font-weight:bold;border:2px solid #333;padding:8px 18px">Récapitulatif de paie</div>
<div style="font-size:10px;text-align:right">Établi le: <strong>${dateDocument2}</strong><br>Période: <strong>${periode}</strong></div>
</div>
<div style="margin-bottom:20px;font-size:10px"><strong>Employeur: &nbsp; BE0641.660.146 &nbsp; CHERRY FOOD SRL</strong><br>Rue de Malines 50, 1000 BRUXELLES &nbsp;|&nbsp; N° ONSS: 1411286-94 &nbsp;|&nbsp; CP 302</div>
${rows}
<div style="margin-top:20px;border-top:3px double #333;padding-top:10px">
<table style="width:100%;border-collapse:collapse;font-size:11px">
<tr style="font-weight:bold"><td style="padding:4px;background:#ddd">Total général</td><td style="text-align:right;padding:4px;background:#ddd">${fmt(totalBrut + totalCharges)}</td><td style="text-align:right;padding:4px;background:#ddd">${fmt(totalOnss + totalNet)}</td></tr>
</table>
<div style="margin-top:10px;font-size:10px">
Total brut: <strong>${fmt(totalBrut)} EUR</strong> &nbsp;|&nbsp;
Total net à payer aux employés: <strong>${fmt(totalNet)} EUR</strong> &nbsp;|&nbsp;
Charges patronales: <strong>${fmt(totalCharges)} EUR</strong><br>
<strong>Coût total employeur: ${fmt(totalBrut + totalCharges)} EUR</strong>
</div></div>
<div style="margin-top:18px;font-size:8.5px;color:#777;border-top:1px solid #ccc;padding-top:6px">Document établi le ${dateDocument2} par CHERRY FOOD SRL — BE0641.660.146 — Pour transmission au bureau comptable.</div>
</body></html>`;
  return html;
}

// Pavé de signature : on dessine au doigt ou à la souris, on récupère un PNG.
// Le canvas est en haute densité (DPR) sinon le trait est baveux sur téléphone.
function PavSignature({ onChange }: { onChange: (dataUrl: string | null) => void }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const dessine = useRef(false);
  const vide = useRef(true);

  useEffect(() => {
    const c = ref.current; if (!c) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const r = c.getBoundingClientRect();
    c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr);
    const x = c.getContext("2d"); if (!x) return;
    x.scale(dpr, dpr);
    x.lineWidth = 2.2; x.lineCap = "round"; x.lineJoin = "round"; x.strokeStyle = "#101418";
  }, []);

  function pos(e: any) {
    const r = (ref.current as HTMLCanvasElement).getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function down(e: any) {
    e.preventDefault();
    (e.target as HTMLCanvasElement).setPointerCapture(e.pointerId);
    const x = ref.current?.getContext("2d"); if (!x) return;
    const p = pos(e); x.beginPath(); x.moveTo(p.x, p.y); dessine.current = true;
  }
  function move(e: any) {
    if (!dessine.current) return;
    e.preventDefault();
    const x = ref.current?.getContext("2d"); if (!x) return;
    const p = pos(e); x.lineTo(p.x, p.y); x.stroke(); vide.current = false;
  }
  function up() {
    if (!dessine.current) return;
    dessine.current = false;
    onChange(vide.current ? null : (ref.current as HTMLCanvasElement).toDataURL("image/png"));
  }
  function effacer() {
    const c = ref.current; const x = c?.getContext("2d");
    if (c && x) x.clearRect(0, 0, c.width, c.height);
    vide.current = true; onChange(null);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
      <canvas ref={ref}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}
        style={{ width: "100%", height: "150px", background: "#fff", border: "1.5px dashed #c8a878", borderRadius: "12px", touchAction: "none", cursor: "crosshair" }} />
      <button onClick={effacer} style={{ alignSelf: "flex-start", background: "none", border: "none", color: "#8a6238", fontSize: "0.8rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", textDecoration: "underline", padding: 0 }}>Effacer</button>
    </div>
  );
}

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [loginPrenom, setLoginPrenom] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  // "accueil" : la journée du commerce pour un admin, son planning pour un employé.
  const [page, setPage] = useState("accueil");
  const [bornesMois, setBornesMois] = useState<{ cette: Record<string, { ca: number; cmd: number }>; avant: Record<string, { ca: number; cmd: number }> } | null>(null);
  const [cochesAccueil, setCochesAccueil] = useState<any[]>([]);
  const [jourCharge, setJourCharge] = useState(false);
  const [premiereCmd, setPremiereCmd] = useState<Date | null>(null);
  const [fideliteActive, setFideliteActive] = useState(false);
  const [heuresChargees, setHeuresChargees] = useState(false);
  const [noteDate, setNoteDate] = useState("");
  const [noteHeures, setNoteHeures] = useState("");
  const [noteEnvoi, setNoteEnvoi] = useState(false);
  const [caSoirDate, setCaSoirDate] = useState("");
  const [caSoirMontant, setCaSoirMontant] = useState("");
  const [caSoirEnvoi, setCaSoirEnvoi] = useState(false);
  const [cagSoirDate, setCagSoirDate] = useState("");
  const [cagSoirMontant, setCagSoirMontant] = useState("");
  const [cagSoirEnvoi, setCagSoirEnvoi] = useState(false);
  const [cagSoirPret, setCagSoirPret] = useState(false);
  const [restaurant, setRestaurant] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeStore, setActiveStore] = useState(null);
  // Onglet « Manquants » : signalement rapide par recherche
  const [stockTab, setStockTab] = useState<"magasins"|"manquants">("magasins");
  const [rechercheManque, setRechercheManque] = useState("");
  const [rechercheStock, setRechercheStock] = useState("");
  const [magasinNouveau, setMagasinNouveau] = useState<string | null>(null);
  const [qtyAvantManque, setQtyAvantManque] = useState<Record<number, string>>({});
  // Articles signalés pendant cette session, du plus récent au plus ancien
  const [manquesSession, setManquesSession] = useState<number[]>([]);
  const [editingId, setEditingId] = useState(null);
  const [editVal, setEditVal] = useState("");
  const [saving, setSaving] = useState(false);
  const [lastSave, setLastSave] = useState<{time: string; who: string} | null>(null);
  const [toast, setToast] = useState<{msg: string; type: "success"|"error"|"warn"} | null>(null);
  const [addMode, setAddMode] = useState(false);
  const [newName, setNewName] = useState("");
  const [newQty, setNewQty] = useState("");
  const [newThreshold, setNewThreshold] = useState("");
  const [showAlerts, setShowAlerts] = useState(false);
  const [editItemId, setEditItemId] = useState(null);
  // Paiements
  const [paiements, setPaiements] = useState([]);
  const [paiementsLoading, setPaiementsLoading] = useState(false);
  const [showAddPaiement, setShowAddPaiement] = useState(false);
  const [paiementView, setPaiementView] = useState("avenir"); // avenir | historique
  const [paiementTitre, setPaiementTitre] = useState("");
  const [paiementMontant, setPaiementMontant] = useState("");
  const [paiementDate, setPaiementDate] = useState("");
  const [paiementType, setPaiementType] = useState("autre");
  const [paiementNote, setPaiementNote] = useState("");
  const [paiementRecurrent, setPaiementRecurrent] = useState(false);
  const [paiementFrequence, setPaiementFrequence] = useState("mensuel");
  const [editItemName, setEditItemName] = useState("");
  const [editItemThreshold, setEditItemThreshold] = useState("");
  const [editItemThresholdLabel, setEditItemThresholdLabel] = useState("");
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [allUsers, setAllUsers] = useState([]);
  const [ventes, setVentes] = useState<any[]>([]);
  const [periodes, setPeriodes] = useState<any[]>([]);
  // Hydratée depuis le cache local : la saisonnalité pilote le CA et donc tous les
  // ratios du Résumé. Sans ce cache, le premier rendu affichait des chiffres faux
  // pendant une seconde, le temps que la requête revienne.
  const [saisonnalite, setSaisonnalite] = useState<any[]>(() => {
    try { return JSON.parse(localStorage.getItem("sekai_saisonnalite") || "[]"); } catch { return []; }
  });
  const [joursFeries, setJoursFeries] = useState<any[]>([]);
  const [topProduits, setTopProduits] = useState<any[]>([]);
  const [ventesProduits, setVentesProduits] = useState<any[]>([]);
  const [resumeSection, setResumeSection] = useState<string>("essentiel");
  // Thème affiché dans Stats : le tableau de bord serait illisible d'un bloc.
  const [statsTheme, setStatsTheme] = useState<"mois"|"ca"|"panier"|"produits"|"finance">("mois");
  const [moisChoisi, setMoisChoisi] = useState(""); // "" = dernier mois disponible
  const [joursSpeciaux, setJoursSpeciaux] = useState<any[]>([]);
  // date ISO -> CA total annoncé le soir (tout compris). Vide tant que rien n'est chargé.
  const [caDeclare, setCaDeclare] = useState<Record<string, number>>({});
  const [meteo, setMeteo] = useState<Record<string, any>>({});
  // Semaine affichée dans l'onglet « La semaine ». 0 = en cours, 1 = la prochaine.
  const [weekOffset, setWeekOffset] = useState(0);
  const [jourSpecialDate, setJourSpecialDate] = useState("");
  const [jourSpecialMotif, setJourSpecialMotif] = useState("greve");
  const [showAddPeriode, setShowAddPeriode] = useState(false);
  const [newPeriodeNom, setNewPeriodeNom] = useState("");
  const [newPeriodeType, setNewPeriodeType] = useState("vacances");
  const [newPeriodeDebut, setNewPeriodeDebut] = useState("");
  const [newPeriodeFin, setNewPeriodeFin] = useState("");
  const [documents, setDocuments] = useState<any[]>([]);
  const [documentsLoading, setDocumentsLoading] = useState(false);
  // Les anciens contrats sont REPLIÉS, jamais supprimés : un contrat de travail
  // se garde 5 ans après la fin de la relation (prescription sociale belge).
  const [showAnciensContrats, setShowAnciensContrats] = useState(false);
  const [showDocUpload, setShowDocUpload] = useState(false);
  const [docUploadEmploye, setDocUploadEmploye] = useState("");
  const [docUploadTitre, setDocUploadTitre] = useState("");
  const [docUploading, setDocUploading] = useState(false);
  const [showNewUser, setShowNewUser] = useState(false);
  const [newUserPrenom, setNewUserPrenom] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [newUserRole, setNewUserRole] = useState("employe");
  const [newUserRestaurant, setNewUserRestaurant] = useState("");
  const [newUserNom, setNewUserNom] = useState("");
  const [newUserNaissance, setNewUserNaissance] = useState("");
  const [newUserAdresse, setNewUserAdresse] = useState("");
  const [newUserNrn, setNewUserNrn] = useState("");
  const [newUserIban, setNewUserIban] = useState("");
  const [newUserType, setNewUserType] = useState("etudiant");
  const [newUserGenContrat, setNewUserGenContrat] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [showChangePwd, setShowChangePwd] = useState(false);
  const [oldPwd, setOldPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [newPwd2, setNewPwd2] = useState("");
  const [pwdMsg, setPwdMsg] = useState("");
  const [showLoginPwd, setShowLoginPwd] = useState(false);
  const [showOldPwd, setShowOldPwd] = useState(false);
  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showNewPwd2, setShowNewPwd2] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  // Horaires
  const [horaires, setHoraires] = useState([]);
  const [horaireView, setHoraireView] = useState("heures"); // heures | remplacements | stats
  const [showAddHoraire, setShowAddHoraire] = useState(false);
  const [addHoraireDate, setAddHoraireDate] = useState("");
  const [addHoraireEmploye, setAddHoraireEmploye] = useState("");
  const [addHoraireDebut, setAddHoraireDebut] = useState("11:30");
  const [addHoraireFin, setAddHoraireFin] = useState("20:30");
  const [addHoraireExtra, setAddHoraireExtra] = useState(false);
  const [addHoraireExtranom, setAddHoraireExtranom] = useState("");
  const [addHoraireIsRemplacement, setAddHoraireIsRemplacement] = useState(false);
  const [addHoraireRemplaceNom, setAddHoraireRemplaceNom] = useState("");
  const [horaireRestaurant, setHoraireRestaurant] = useState("rue-neuve");
  const [horaireLoading, setHoraireLoading] = useState(false);
  // Heures déclarées par les employés
  const [heuresJours, setHeuresJours] = useState<any[]>([]);
  const [heuresMois, setHeuresMois] = useState(() => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`; }); // YYYY-MM
  const [heuresEmployeFilter, setHeuresEmployeFilter] = useState<string>(""); // admin: "" = tous
  const [showHeuresModal, setShowHeuresModal] = useState(false);
  const [heuresModalDate, setHeuresModalDate] = useState("");
  const [heuresModalValue, setHeuresModalValue] = useState("");
  const [heuresModalExisting, setHeuresModalExisting] = useState<any>(null);
  const [heuresDayDetail, setHeuresDayDetail] = useState<string>("");
  const [rempVenu, setRempVenu] = useState("");
  const [ajoutQui, setAjoutQui] = useState("");          // ajout manuel d'un travailleur
  const [ajoutDebut, setAjoutDebut] = useState("");
  const [ajoutFin, setAjoutFin] = useState("");
  const [remplaceDetail, setRemplaceDetail] = useState(""); // nom déplié dans le récap des remplacements // personne que Abdel ajoute quand il en manque une
  const [remplacementMois, setRemplacementMois] = useState(getPeriodeCourante());
  // ── Events team ──
  const [eventWorkers, setEventWorkers] = useState([]);
  const [eventWorkersLoading, setEventWorkersLoading] = useState(false);
  const [eventsPlanning, setEventsPlanning] = useState<any[]>([]);
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEventLabel, setNewEventLabel] = useState("");
  const [newEventStand, setNewEventStand] = useState("");
  const [newEventDate, setNewEventDate] = useState("");
  const [newEventEmployes, setNewEventEmployes] = useState([]);
  const [newEventNote, setNewEventNote] = useState("");
  const [eventMois, setEventMois] = useState(getCurrentMois());
  // ── Paie ──
  const [fichesPaie, setFichesPaie] = useState([]);
  const [paieLoading, setPaieLoading] = useState(false);
  const [paieView, setPaieView] = useState("fiches"); // fiches | employes | comptable
  const [showNouvelleFiche, setShowNouvelleFiche] = useState(false);
  const [paieEmployeId, setPaieEmployeId] = useState("");
  const [paieHeures, setPaieHeures] = useState("");
  const [paieDebut, setPaieDebut] = useState("");
  const [paieFin, setPaieFin] = useState("");
  const [paiePeriode, setPaiePeriode] = useState(getCurrentMois());
  const [paieNote, setPaieNote] = useState("");
  const [paieComptableMois, setPaieComptableMois] = useState(getCurrentMois());
  const [editingFicheId, setEditingFicheId] = useState(null);
  const [editingFicheHeures, setEditingFicheHeures] = useState("");
  const [editingFicheDebut, setEditingFicheDebut] = useState("");
  const [editingFicheFin, setEditingFicheFin] = useState("");
  const [editingPaieUser, setEditingPaieUser] = useState(null);
  // Ma fiche employé — l'employé remplit lui-même ses données de contrat
  const [showMaFiche, setShowMaFiche] = useState(false);
  const [maFiche, setMaFiche] = useState<any>(null);
  const [maFicheSaving, setMaFicheSaving] = useState(false);
  const [showSignature, setShowSignature] = useState(false);
  const [sigTrace, setSigTrace] = useState<string | null>(null);
  const [sigSaving, setSigSaving] = useState(false);
  const [cotisPeriodeType, setCotisPeriodeType] = useState<"mois"|"trimestre">("mois");
  const [cotisMois, setCotisMois] = useState(getCurrentMois());
  // Finances
  const [dettes, setDettes] = useState<any[]>([]);
  const [rappels, setRappels] = useState<any[]>([]);
  // Quel QR de virement est ouvert : un seul à la fois, sinon l'écran déborde.
  const [qrOuvert, setQrOuvert] = useState<string | null>(null);
  const [charges, setCharges] = useState<any[]>([]);
  const [financesView, setFinancesView] = useState<"sorties"|"resume"|"taches"|"event"|"carte"|"maroc"|"cagnotte"|"apayer">("resume");
  // Décalage en cycles de 11-au-10 par rapport à celui d'aujourd'hui (0 = en cours).
  const [cycleOffset, setCycleOffset] = useState(0);
  const [coches, setCoches] = useState<any[]>([]);
  const [cagnotte, setCagnotte] = useState<any[]>([]);
  const [cagMontant, setCagMontant] = useState("");
  const [cagNote, setCagNote] = useState("");
  const [cagDate, setCagDate] = useState(() => {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  });
  // Projet Maroc (privé — Abdel & Mohammed uniquement)
  const [marocProjet, setMarocProjet] = useState<any>(null);
  const [marocLignes, setMarocLignes] = useState<any[]>([]);
  const [marocLoading, setMarocLoading] = useState(false);
  const [marocSection, setMarocSection] = useState<"investissement"|"charge_fixe"|"charge_variable"|"revenu">("investissement");
  const [marocOnglet, setMarocOnglet] = useState<"projet"|"simulations">("projet");
  const [marocScenarios, setMarocScenarios] = useState<any[]>([]);
  const [marocScenarioOpen, setMarocScenarioOpen] = useState<number|null>(null);
  const [caMoyen, setCaMoyen] = useState(() => localStorage.getItem("sekai_ca_moyen") || "30000");
  // CA quotidien qui ne passe PAS par les bornes (caisse + Uber Eats)
  const [caHorsBornes, setCaHorsBornes] = useState(() => localStorage.getItem("sekai_ca_hors_bornes") || "150");
  // Comme la saisonnalité : on repart du dernier état connu pour que le bandeau
  // « qui fait les courses » s'affiche juste du premier coup, sans changer de nom
  // une seconde plus tard.
  const [coursesOrdre, setCoursesOrdre] = useState<string[]>(() => {
    const v = localStorage.getItem("sekai_courses_ordre");
    return v ? v.split(",").map(x => x.trim()).filter(Boolean) : [];
  });
  const [coursesAncrage, setCoursesAncrage] = useState(() => localStorage.getItem("sekai_courses_ancrage") || "");
  const [remplacements, setRemplacements] = useState<Record<string, string>>(() => {
    try { return JSON.parse(localStorage.getItem("sekai_remplacements") || "{}"); } catch { return {}; }
  });
  const [choixRemplacant, setChoixRemplacant] = useState(false);
  const [menuProduits, setMenuProduits] = useState<any[]>([]);
  const [menuRecettes, setMenuRecettes] = useState<any[]>([]);
  const [menuLoading, setMenuLoading] = useState(false);
  const [carteView, setCarteView] = useState<"analyse"|"simu"|"propositions">("simu");
  const [simuFormule, setSimuFormule] = useState<string>("Corndog seul");
  const [simuProduitId, setSimuProduitId] = useState<number|null>(null);
  const [simuChap, setSimuChap] = useState("Panko (simple)");
  const [simuSauce, setSimuSauce] = useState("Ketchup");
  const [analyseOpen, setAnalyseOpen] = useState<number|null>(null);
  const [propositions, setPropositions] = useState<any[]>([]);
  const [propOpen, setPropOpen] = useState<number|null>(null);
  const [actionsConv, setActionsConv] = useState<any[]>([]);
  const [actionOpen, setActionOpen] = useState<number|null>(null);
  const [analyseFamille, setAnalyseFamille] = useState<string>("Tout");
  const [eventNom, setEventNom] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [eventPersonnel, setEventPersonnel] = useState("");
  const [eventTransport, setEventTransport] = useState("");
  const [eventMateriel, setEventMateriel] = useState("");
  const [eventAutres, setEventAutres] = useState("");
  const [eventTauxIngredients, setEventTauxIngredients] = useState("18");
  const [eventFoodCostMode, setEventFoodCostMode] = useState<"pct"|"eur">("pct");
  const [eventFoodCostEur, setEventFoodCostEur] = useState("");
  const [eventHotel, setEventHotel] = useState("");
  const [eventLocationMateriel, setEventLocationMateriel] = useState("");
  const [eventEssence, setEventEssence] = useState("");
  const [eventCaRealise, setEventCaRealise] = useState("");
  const [eventObjectif, setEventObjectif] = useState("");
  const [eventLocationMode, setEventLocationMode] = useState<"eur"|"pct">("eur");
  const [eventLocationPct, setEventLocationPct] = useState("");
  const [eventQteSaucisse, setEventQteSaucisse] = useState("");
  const [eventQteFromage, setEventQteFromage] = useState("");
  const [eventResultat, setEventResultat] = useState<any>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [eventsLoading, setEventsLoading] = useState(false);
  const [eventView, setEventView] = useState<"form"|"historique">("form");
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEventId, setEditingEventId] = useState<number|null>(null);
  const [financesLoading, setFinancesLoading] = useState(false);
  const [showAddDette, setShowAddDette] = useState(false);
  const [showAddCharge, setShowAddCharge] = useState(false);
  const [editingDette, setEditingDette] = useState<any>(null);
  const [editDetteForm, setEditDetteForm] = useState<any>(null); // modification complète d'une dette
  const [editingCharge, setEditingCharge] = useState<any>(null);
  const [newDetteNom, setNewDetteNom] = useState("");
  const [newDetteMontant, setNewDetteMontant] = useState("");
  const [newDetteCategorie, setNewDetteCategorie] = useState("Autre");
  const [newDetteAvecPlan, setNewDetteAvecPlan] = useState(false);
  const [newDetteMensualite, setNewDetteMensualite] = useState("");
  const [newChargeNom, setNewChargeNom] = useState("");
  const [newChargeMontant, setNewChargeMontant] = useState("");
  const [newChargeCategorie, setNewChargeCategorie] = useState("Autre");
  const [paiementPartiel, setPaiementPartiel] = useState("");
  const [paiementEnCours, setPaiementEnCours] = useState(false);
  const [paieDocDate, setPaieDocDate] = useState(new Date().toISOString().slice(0,10));
  const [pdfModal, setPdfModal] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  // ── Fermeture (closing checklist) ──
  const [fermetureTaches, setFermetureTaches] = useState([]);
  const [currentFermeture, setCurrentFermeture] = useState(null);
  const [validations, setValidations] = useState([]);
  const [fermetureLoading, setFermetureLoading] = useState(false);
  const [fermetureNomInput, setFermetureNomInput] = useState("");
  const [fermetureSubmitting, setFermetureSubmitting] = useState(false);
  const [fermeturesHistorique, setFermeturesHistorique] = useState([]);
  const [fermetureAdminView, setFermetureAdminView] = useState("historique");
  const [selectedFermetureId, setSelectedFermetureId] = useState(null);
  const [editingTache, setEditingTache] = useState(null);
  const [showAddTache, setShowAddTache] = useState(false);
  const [tacheView, setTacheView] = useState("paiements");
  const [todoTaches, setTodoTaches] = useState([]);
  const [showAddTodoTache, setShowAddTodoTache] = useState(false);
  const [todoLabel, setTodoLabel] = useState("");
  const [todoDeadline, setTodoDeadline] = useState("");
  const [todoPoints, setTodoPoints] = useState("1");
  const [todoRecurrente, setTodoRecurrente] = useState(false);
  const [todoFrequence, setTodoFrequence] = useState("hebdo");
  const [amendes, setAmendes] = useState([]);
  const [amendeTypes, setAmendeTypes] = useState([]);
  const [showAddAmende, setShowAddAmende] = useState(false);
  const [amendeType, setAmendeType] = useState("Voiture");
  const [amendeMontant, setAmendeMontant] = useState("");
  const [amendeAttribueeA, setAmendeAttribueeA] = useState("");
  const [amendeDateIncident, setAmendeDateIncident] = useState("");
  const [amendeNote, setAmendeNote] = useState("");
  const [newTacheSection, setNewTacheSection] = useState("Équipement & Nettoyage");
  const [newTacheLabel, setNewTacheLabel] = useState("");
  const [newTacheDescription, setNewTacheDescription] = useState("");
  const [newTacheOptionnelle, setNewTacheOptionnelle] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editingId && inputRef.current) inputRef.current.focus();
  }, [editingId]);
  // ⏰ Reset auto à minuit pour la tablette kiosque
  // Si la date change pendant que la tablette est allumée, on relâche
  // la session de la veille pour redemander un nouveau nom le matin.
  useEffect(() => {
    if (!currentUser || currentUser.role !== "tablette") return;
    const getDateStr = () => {
      const d = new Date();
      return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    };
    let lastDate = getDateStr();
    const interval = setInterval(() => {
      const now = getDateStr();
      if (now !== lastDate) {
        lastDate = now;
        setCurrentFermeture(null);
        setValidations([]);
        setFermetureNomInput("");
        loadFermetureData();
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [currentUser]);

  useEffect(() => {
    const saved = localStorage.getItem("sekai_user");
    if (saved) {
      try {
        const user = JSON.parse(saved);
        setCurrentUser(user);
        ouvrirRestoDe(user);
        // Précharger les horaires en arrière-plan
        fetchHoraires("rue-neuve");
        loadEventWorkers();
        loadFermetureData();
      } catch {}
    }
  }, []);

  // « caisse + Uber / jour » arrive avec le reste de la table `parametres`,
  // dans l'effet unique ci-dessus. Plus de requête dédiée.

  // Rotation des courses : qui s'en occupe cette semaine
  // Une seule requête pour toute la table `parametres`, et les remplacements en
  // parallèle. Avant : trois requêtes enchaînées, une par clé.
  useEffect(() => {
    fetchTousParametres()
      .then(p => {
        const ordre = p.courses_ordre ?? "";
        setCoursesOrdre(ordre.split(",").map(x => x.trim()).filter(Boolean));
        localStorage.setItem("sekai_courses_ordre", ordre);
        if (p.courses_ancrage) {
          setCoursesAncrage(p.courses_ancrage);
          localStorage.setItem("sekai_courses_ancrage", p.courses_ancrage);
        }
        if (p.ca_hors_bornes != null) {
          setCaHorsBornes(p.ca_hors_bornes);
          localStorage.setItem("sekai_ca_hors_bornes", p.ca_hors_bornes);
        }
      })
      .catch(() => { /* le cache local prend le relais */ });
    chargerRemplacements();
  }, []);

  async function chargerRemplacements() {
    try {
      const rows = await fetchRemplacements();
      const map: Record<string, string> = {};
      rows.forEach((r: any) => { map[String(r.semaine)] = r.remplacant; });
      setRemplacements(map);
      localStorage.setItem("sekai_remplacements", JSON.stringify(map));
    } catch { /* la rotation seule reste affichable */ }
  }

  async function definirRemplacant(semaine: string, qui: string | null) {
    const avant = remplacements;
    setRemplacements(prev => {
      const n = { ...prev };
      if (qui) n[semaine] = qui; else delete n[semaine];
      return n;
    });
    setChoixRemplacant(false);
    try {
      if (qui) { await upsertRemplacement(semaine, qui, currentUser?.prenom); flash(`🔁 ${qui} fait les courses cette semaine`); }
      else { await deleteRemplacement(semaine); flash("↩️ Remplacement annulé"); }
    } catch { setRemplacements(avant); flash("❌ Erreur"); }
  }

  const isAdmin = currentUser?.role === "admin" || currentUser?.role === "superadmin";
  const isSuperAdmin = currentUser?.role === "superadmin";
  // Accès au projet Maroc : réservé à Abdel & Mohammed (admins)
  const MAROC_ALLOWED = ["abdel", "mohammed"];
  const canSeeMaroc = isAdmin && MAROC_ALLOWED.includes((currentUser?.prenom || "").trim().toLowerCase());
  // La Cagnotte a le même public que le projet Maroc : Abdel et Mohammed.
  // ⚠️ Ce filtre est côté ÉCRAN seulement. La base n'a pas de RLS, donc la clé
  // anon peut lire la table. Ne rien y mettre de sensible — ici c'est du cash
  // de gestion, le gérant l'a confirmé le 07/12/2026.
  const canSeeCagnotte = canSeeMaroc;
  // Onglet Finances affiché « en maintenance » pour ces comptes : l'onglet reste
  // visible, mais son contenu et ses chargements de données sont remplacés par
  // un écran de travaux. Abdel et Mohammed gardent l'accès normal.
  // On teste l'id ET le prénom : l'id ne dépend pas de l'orthographe, le prénom
  // couvre le cas où le compte serait recréé avec un autre id.
  // Vide = tout le monde a l'accès normal. Mettre un prénom ou un id ici
  // remet les sections Essentiel et Stats en « travaux » pour ce compte.
  const FINANCES_MAINTENANCE: string[] = [];
  const FINANCES_MAINTENANCE_IDS: number[] = [];
  const financesEnMaintenance =
    FINANCES_MAINTENANCE.includes((currentUser?.prenom || "").trim().toLowerCase()) ||
    FINANCES_MAINTENANCE_IDS.includes(Number(currentUser?.id));

  const s = { fontFamily: "'Poppins', sans-serif", color: '#3d1a0a' };
  const inputStyle: React.CSSProperties = { background: "#fff8f0", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.9rem 1.2rem", borderRadius: "12px", fontSize: "1rem", width: "100%", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box" };
  const btnPrimary: React.CSSProperties = { background: "#e8213a", color: "#ffffff", border: "none", padding: "0.9rem", borderRadius: "14px", fontSize: "1rem", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", cursor: "pointer", width: "100%" };

  /** Rue Neuve par défaut : les deux « Event » sont des kits de camionnette, on
   *  les choisit dans l'en-tête du Stock. Plus d'écran « Quel point de vente ? ». */
  function ouvrirRestoDe(user: any) {
    if (user.role === "tablette") return;
    const resto = (user.role === "employe" && RESTAURANTS.find(r => r.id === user.restaurant_id)) || RESTAURANTS[0];
    setRestaurant(resto); loadData(resto);
  }

  async function handleLogin() {
    if (!loginPrenom.trim() || !loginPassword.trim()) return;
    setLoginLoading(true); setLoginError("");
    try {
      const user = await loginUser(loginPrenom.trim(), loginPassword.trim());
      if (!user) { setLoginError("Prénom ou mot de passe incorrect."); return; }
      setCurrentUser(user);
      if (rememberMe) {
        localStorage.setItem("sekai_user", JSON.stringify(user));
      } else {
        localStorage.removeItem("sekai_user");
      }
      ouvrirRestoDe(user);
      // Précharger les horaires en arrière-plan
      fetchHoraires("rue-neuve");
        loadEventWorkers();
        loadFermetureData();
    } catch { setLoginError("Erreur de connexion."); }
    finally { setLoginLoading(false); }
  }

  function handleLogout() {
    localStorage.removeItem("sekai_user");
    setCurrentUser(null); setRestaurant(null); setItems([]);
    setActiveStore(null); setPage("accueil"); setLoginPrenom(""); setLoginPassword("");
  }

  async function loadData(resto) {
    setLoading(true);
    try {
      const data = await fetchStock(resto.id);
      if (data.length === 0) {
        const seedData = resto.id === "rue-neuve" ? RUE_NEUVE_STOCK : EVENT_STOCK;
        const seeded = await seedStock(resto.id, seedData);
        setItems(seeded);
      } else { setItems(data); }
      setError(null);
    } catch { setError("Impossible de se connecter."); }
    finally { setLoading(false); }
  }

  function flash(msg: string, type: "success"|"error"|"warn" = msg.startsWith("✅") ? "success" : msg.startsWith("⚠️") ? "warn" : "error") {
    const clean = msg.replace(/^[^A-Za-zÀ-ÿ0-9]+/, "").trim();
    setToast({ msg: clean, type });
    setTimeout(() => setToast(null), 3500);
  }

  async function saveQty(id) {
    setSaving(true);
    try {
      await updateItem(id, editVal, currentUser.prenom);
      setItems(prev => prev.map(i => i.id === id ? { ...i, qty: editVal } : i));
      setLastSave({ time: getTimeStr(), who: currentUser.prenom });
      setEditingId(null); flash("✅ Enregistré !");
    } catch { flash("❌ Erreur"); }
    finally { setSaving(false); }
  }

  async function addItem(store) {
    if (!newName.trim()) return;
    const thresholdNum = parseFloat(newThreshold.replace(",", "."));
    if (newThreshold && isNaN(thresholdNum)) { flash("❌ Seuil invalide — entre un nombre"); return; }
    const newItem = { store, name: newName.trim(), qty: newQty, unit: "", threshold: thresholdNum || 1, threshold_label: `< ${newThreshold || 1}`, restaurant_id: restaurant.id, updated_by: currentUser.prenom };
    setSaving(true);
    try {
      const [created] = await insertItem(newItem);
      setItems(prev => [...prev, created]);
      setNewName(""); setNewQty(""); setNewThreshold(""); setAddMode(false);
      flash("➕ Article ajouté !");
    } catch { flash("❌ Erreur"); }
    finally { setSaving(false); }
  }

  // ── Onglet « Manquants » ────────────────────────────────
  // Signaler un manque = passer la quantité à 0, ce qui fait basculer l'article
  // dans les alertes existantes (isLow) et donc dans l'écran « à commander ».
  async function signalerManque(item) {
    if (isLow(item)) return;
    setQtyAvantManque(prev => ({ ...prev, [item.id]: item.qty ?? "" }));
    setManquesSession(prev => prev.includes(item.id) ? prev : [item.id, ...prev]);
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, qty: "0" } : i));
    setRechercheManque("");
    try {
      await updateItem(item.id, "0", currentUser.prenom);
      flash(`✅ ${item.name} ajouté à la liste`);
    } catch {
      setItems(prev => prev.map(i => i.id === item.id ? { ...i, qty: item.qty } : i));
      setManquesSession(prev => prev.filter(id => id !== item.id));
      flash("❌ Erreur");
    }
  }

  async function annulerManque(item) {
    // Article créé depuis cet écran : le retirer, c'est le supprimer
    if (qtyAvantManque[item.id] === undefined) {
      await handleDeleteItem(item.id, item.name);
      setManquesSession(prev => prev.filter(id => id !== item.id));
      return;
    }
    const avant = qtyAvantManque[item.id];
    setItems(prev => prev.map(i => i.id === item.id ? { ...i, qty: avant } : i));
    setManquesSession(prev => prev.filter(id => id !== item.id));
    try {
      await updateItem(item.id, avant, currentUser.prenom);
      flash(`↩️ ${item.name} retiré de la liste`);
    } catch {
      setItems(prev => prev.map(i => i.id === item.id ? { ...i, qty: "0" } : i));
      setManquesSession(prev => prev.includes(item.id) ? prev : [item.id, ...prev]);
      flash("❌ Erreur");
    }
  }

  // Crée un article absent du catalogue, déjà marqué comme manquant
  async function creerArticleManquant(nom, store) {
    const item = { store, name: nom.trim(), qty: "0", unit: "", threshold: 1, threshold_label: "< 1",
      restaurant_id: restaurant.id, updated_by: currentUser.prenom };
    setSaving(true);
    try {
      const [created] = await insertItem(item);
      setItems(prev => [...prev, created]);
      setManquesSession(prev => [created.id, ...prev]);
      setRechercheManque(""); setMagasinNouveau(null);
      flash(`➕ ${created.name} créé et ajouté à la liste`);
    } catch { flash("❌ Erreur"); }
    finally { setSaving(false); }
  }

  // Paiements handlers
  async function loadPaiements() {
    setPaiementsLoading(true);
    try {
      const data = await fetchPaiements();
      setPaiements(data);
    } catch { flash("❌ Erreur chargement paiements"); }
    finally { setPaiementsLoading(false); }
  }

  async function handleAddPaiement() {
    if (!paiementTitre.trim() || !paiementDate) return;
    try {
      await createPaiement({
        titre: paiementTitre.trim(),
        montant: parseFloat(paiementMontant.replace(",", ".")) || null,
        date_echeance: paiementDate,
        type: paiementType,
        statut: "en_attente",
        recurrent: paiementRecurrent,
        frequence: paiementRecurrent ? paiementFrequence : null,
        note: paiementNote.trim() || null,
        created_by: currentUser?.prenom
      });
      flash("✅ Paiement ajouté !");
      setShowAddPaiement(false);
      setPaiementTitre(""); setPaiementMontant(""); setPaiementDate("");
      setPaiementNote(""); setPaiementRecurrent(false); setPaiementType("autre");
      loadPaiements();
    } catch { flash("❌ Erreur"); }
  }

  async function handlePayerPaiement(id, recurrent, frequence, dateEcheance) {
    try {
      await updatePaiement(id, { statut: "paye" });
      // Si récurrent, créer le prochain automatiquement
      if (recurrent && frequence) {
        const d = new Date(dateEcheance + "T12:00:00");
        if (frequence === "hebdo") d.setDate(d.getDate() + 7);
        else if (frequence === "mensuel") d.setMonth(d.getMonth() + 1);
        else if (frequence === "trimestriel") d.setMonth(d.getMonth() + 3);
        else if (frequence === "annuel") d.setFullYear(d.getFullYear() + 1);
        const nextDate = d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
        const current = paiements.find(p => p.id === id);
        if (current) {
          await createPaiement({
            titre: current.titre, montant: current.montant, date_echeance: nextDate,
            type: current.type, statut: "en_attente", recurrent: true,
            frequence: current.frequence, note: current.note, created_by: current.created_by
          });
        }
      }
      flash("✅ Marqué comme payé !");
      loadPaiements();
    } catch { flash("❌ Erreur"); }
  }

  async function handleDeletePaiement(id) {
    if (!confirm("Supprimer ce paiement ?")) return;
    try { await deletePaiement(id); flash("🗑️ Supprimé !"); loadPaiements(); }
    catch { flash("❌ Erreur"); }
  }

  // Notifications paiements urgents
  function getPaiementsUrgents() {
    const today = new Date();
    const in3days = new Date(today); in3days.setDate(today.getDate() + 3);
    const todayStr = today.getFullYear() + "-" + String(today.getMonth()+1).padStart(2,"0") + "-" + String(today.getDate()).padStart(2,"0");
    const in3Str = in3days.getFullYear() + "-" + String(in3days.getMonth()+1).padStart(2,"0") + "-" + String(in3days.getDate()).padStart(2,"0");
    return paiements.filter(p => p.statut === "en_attente" && p.date_echeance <= in3Str);
  }

  async function handleResetAll() {
    try {
      await resetAllQty(restaurant.id);
      setItems(prev => prev.map(i => ({ ...i, qty: "" })));
      setShowResetConfirm(false);
      flash("🔄 Stock remis à zéro !");
    } catch { flash("❌ Erreur"); }
  }

  async function handleSaveItemMeta(id) {
    try {
      await updateItemMeta(id, editItemName, editItemThreshold, editItemThresholdLabel || "< " + editItemThreshold);
      setItems(prev => prev.map(i => i.id === id ? { ...i, name: editItemName, threshold: parseFloat(editItemThreshold), threshold_label: editItemThresholdLabel || "< " + editItemThreshold } : i));
      setEditItemId(null);
      flash("✅ Article modifié !");
    } catch { flash("❌ Erreur"); }
  }

  async function handleDeleteItem(id, name) {
    if (!window.confirm(`Supprimer « ${name} » de l'inventaire ? Cette action est définitive.`)) return;
    try {
      await deleteItem(id);
      setItems(prev => prev.filter(i => i.id !== id));
      setEditItemId(null);
      flash("🗑️ Article supprimé");
    } catch { flash("❌ Erreur suppression"); }
  }

  async function loadUsers() {
    try { const u = await fetchAllUsers(); setAllUsers(u); } catch { flash("❌ Erreur chargement comptes"); }
  }

  // Un employé a besoin de la signature du gérant pour voir son contrat complet,
  // mais pas de la liste des comptes : on ne demande que ce champ-là.
  const [sigGerantSeule, setSigGerantSeule] = useState<string | null>(null);
  async function loadSignatureGerant() {
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/users?select=signature_png&role=eq.superadmin&limit=1`, { headers: HEADERS });
      if (!r.ok) return;
      const j = await r.json();
      setSigGerantSeule(j?.[0]?.signature_png || null);
    } catch { /* sans signature le contrat sort avec une case vide, c'est acceptable */ }
  }

  // ── Documents handlers ──
  async function loadVentes() {
    // La saisonnalité d'abord et seule : 12 lignes, mais c'est elle qui donne le CA
    // et donc tous les indicateurs affichés en haut de l'écran. Elle partait avant
    // derrière les 26 000 lignes de `ventes`, d'où le saut de chiffres à l'ouverture.
    try {
      const s = await fetchSaisonnalite();
      setSaisonnalite(s);
      localStorage.setItem("sekai_saisonnalite", JSON.stringify(s));
    } catch {}
    // Le reste en parallèle : ces requêtes ne dépendent pas les unes des autres.
    // En série, chaque aller-retour s'ajoutait au précédent.
    const set = <T,>(f: () => Promise<T>, apply: (v: T) => void) =>
      f().then(apply).catch(() => { /* ces données sont optionnelles */ });
    await Promise.allSettled([
      set(fetchVentes, setVentes),
      set(fetchPeriodes, setPeriodes),
      set(fetchJoursSpeciaux, setJoursSpeciaux),
      set(fetchCaJourDeclare, setCaDeclare),
      set(fetchJoursFeries, setJoursFeries),
      set(fetchTopProduits, setTopProduits),
      set(fetchVentesProduits, setVentesProduits),
    ]);
  }
  async function handleMarquerJour(date: string, motif: string) {
    const labels: Record<string, string> = { greve: "Grève / manifestation", meteo: "Mauvaise météo", ferie: "Jour férié", travaux: "Travaux / accès bloqué", panne: "Panne borne / incident", autre: "Autre" };
    try {
      await createJourSpecial({ date, motif: labels[motif] || motif, type: motif });
      setJoursSpeciaux(await fetchJoursSpeciaux());
      flash("✅ Journée marquée");
    } catch { flash("❌ Erreur"); }
  }
  async function handleDeleteJourSpecial(id: number) {
    try { await deleteJourSpecial(id); setJoursSpeciaux(await fetchJoursSpeciaux()); flash("✅ Retiré"); }
    catch { flash("❌ Erreur"); }
  }
  async function handleAddPeriode() {
    if (!newPeriodeNom.trim() || !newPeriodeDebut || !newPeriodeFin) { flash("❌ Nom et dates requis"); return; }
    try {
      await createPeriode({ nom: newPeriodeNom.trim(), type: newPeriodeType, date_debut: newPeriodeDebut, date_fin: newPeriodeFin });
      flash("✅ Période ajoutée");
      setShowAddPeriode(false); setNewPeriodeNom(""); setNewPeriodeDebut(""); setNewPeriodeFin("");
      setPeriodes(await fetchPeriodes());
    } catch { flash("❌ Erreur"); }
  }
  async function handleDeletePeriode(id: number) {
    if (!confirm("Supprimer cette période ?")) return;
    try { await deletePeriode(id); setPeriodes(await fetchPeriodes()); flash("✅ Supprimée"); }
    catch { flash("❌ Erreur"); }
  }
  async function loadDocuments() {
    setDocumentsLoading(true);
    try { setDocuments(await fetchDocumentsMeta()); }
    catch { flash("❌ Erreur chargement documents"); }
    finally { setDocumentsLoading(false); }
  }
  async function handleOpenDocument(doc: any) {
    try {
      flash("⏳ Ouverture...");
      const content = await fetchDocumentContent(doc.id);
      if (!content?.fichier) { flash("❌ Fichier introuvable"); return; }
      // Ouvre le PDF dans le viewer (data URI)
      setPdfModal(`<html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>html,body{margin:0;height:100%}iframe{border:none;width:100%;height:100%}</style></head><body><iframe src="data:${content.mime || "application/pdf"};base64,${content.fichier}"></iframe></body></html>`);
    } catch { flash("❌ Erreur ouverture"); }
  }
  async function handleUploadDocument(file: File) {
    if (!file) return;
    if (isAdmin && !docUploadEmploye) { flash("❌ Choisis un employé"); return; }
    if (file.size > 8 * 1024 * 1024) { flash("❌ Fichier trop lourd (max 8 Mo)"); return; }
    setDocUploading(true);
    try {
      const b64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const nom = isAdmin ? docUploadEmploye : currentUser.prenom;
      await createDocument({
        employe_nom: nom,
        titre: docUploadTitre.trim() || file.name.replace(/\.pdf$/i, ""),
        type_doc: "contrat",
        fichier: b64,
        mime: file.type || "application/pdf",
        taille: file.size,
        created_by: currentUser.prenom
      });
      flash("✅ Document ajouté");
      setShowDocUpload(false); setDocUploadTitre(""); setDocUploadEmploye("");
      loadDocuments();
    } catch { flash("❌ Erreur upload"); }
    finally { setDocUploading(false); }
  }
  async function handleDeleteDocument(id: number) {
    if (!confirm("Supprimer ce document ?")) return;
    try { await deleteDocument(id); flash("🗑️ Supprimé"); loadDocuments(); }
    catch { flash("❌ Erreur"); }
  }

  async function handleCreateUser() {
    if (!newUserPrenom.trim() || !newUserPassword.trim()) return;
    try {
      const prenom = newUserPrenom.trim();
      const created = await createUser(prenom, newUserPassword.trim(), newUserRole, newUserRestaurant || null);
      const newId = Array.isArray(created) ? created[0]?.id : created?.id;
      // Calcule l'âge depuis la date de naissance (JJ/MM/AAAA)
      let age: number | null = null;
      const m = newUserNaissance.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
      if (m) {
        const d = new Date(+m[3], +m[2] - 1, +m[1]);
        const diff = Date.now() - d.getTime();
        age = Math.floor(diff / (365.25 * 24 * 3600 * 1000));
      }
      // Enregistre les infos supplémentaires
      if (newId) {
        await updateUser(newId, {
          nom: newUserNom.trim() || null,
          date_naissance: newUserNaissance.trim() || null,
          adresse_employe: newUserAdresse.trim() || null,
          nrn: newUserNrn.trim() || null,
          iban: newUserIban.replace(/\s/g, "") || null,
          type_contrat: newUserType,
          age_employe: age,
        });
      }
      // Génère le contrat rempli dans les documents
      if (newUserGenContrat) {
        const full = newUserNom.trim() ? `${prenom} ${newUserNom.trim()}` : prenom;
        const html = genererContratHTML({ full, dob: newUserNaissance.trim(), adr: newUserAdresse.trim(), nrn: newUserNrn.trim(), type: newUserType, minor: age != null && age < 18 });
        const b64 = btoa(unescape(encodeURIComponent(html)));
        await createDocument({ employe_nom: prenom, titre: "Contrat (version numérisée)", type_doc: "contrat_num", fichier: b64, mime: "text/html", taille: html.length, created_by: currentUser?.prenom });
      }
      flash("✅ Compte créé" + (newUserGenContrat ? " + contrat généré" : "")); setShowNewUser(false);
      setNewUserPrenom(""); setNewUserPassword(""); setNewUserRole("employe"); setNewUserRestaurant("");
      setNewUserNom(""); setNewUserNaissance(""); setNewUserAdresse(""); setNewUserNrn(""); setNewUserIban(""); setNewUserType("etudiant"); setNewUserGenContrat(true);
      loadUsers();
    } catch { flash("❌ Erreur création"); }
  }

  async function handleDeleteUser(id) {
    if (!confirm("Supprimer ce compte ?")) return;
    try { await deleteUser(id); flash("🗑️ Supprimé !"); loadUsers(); } catch { flash("❌ Erreur"); }
  }

  async function handleUpdateUser() {
    if (!editingUser) return;
    try {
      await updateUser(editingUser.id, {
        prenom: editingUser.prenom, role: editingUser.role, restaurant_id: editingUser.restaurant_id || null,
        type_contrat: editingUser.type_contrat || "etudiant",
        age_employe: editingUser.age_employe ? parseInt(editingUser.age_employe) : null,
        anciennete_ans: editingUser.anciennete_ans ? parseInt(editingUser.anciennete_ans) : 0,
        salaire_horaire: editingUser.salaire_horaire ? parseFloat(editingUser.salaire_horaire) : null,
        adresse_employe: editingUser.adresse_employe || null,
        nrn: editingUser.nrn || null,
        iban: editingUser.iban || null,
        etat_civil: editingUser.etat_civil || "Célibataire",
      });
      flash("✅ Modifié !"); setEditingUser(null); loadUsers();
    } catch { flash("❌ Erreur"); }
  }

  // ── Paie handlers ──────────────────────────────────────────
  async function loadFichesPaie() {
    setPaieLoading(true);
    try { const d = await fetchFichesPaie(); setFichesPaie(d); }
    catch { flash("❌ Erreur chargement fiches paie"); }
    finally { setPaieLoading(false); }
  }
  async function handleGenererFiche() {
    if (!paieEmployeId || !paieHeures || !paieDebut || !paieFin) { flash("❌ Remplis tous les champs"); return; }
    const employe = allUsers.find(u => u.id === parseInt(paieEmployeId));
    if (!employe) { flash("❌ Employé introuvable"); return; }
    const heures = parseFloat(paieHeures);
    if (isNaN(heures) || heures <= 0) { flash("❌ Heures invalides"); return; }
    if (!employe.iban) { flash("⚠️ IBAN manquant — configure le profil paie de cet employé"); return; }
    const c = calculerPaieEmploye(employe, heures);
    const type = employe.type_contrat || "etudiant";
    try {
      const data = {
        employe_id: employe.id, employe_nom: employe.prenom,
        type_contrat: type, periode: paiePeriode,
        date_debut: paieDebut, date_fin: paieFin, heures_total: heures,
        salaire_horaire: c.tauxEffectif, salaire_brut: c.brut,
        cotisation_onss: type === "etudiant" ? c.cotisationSol : c.cotisationOnss,
        salaire_net: c.net, cout_employeur: c.coutEmployeur,
        notes: paieNote || null, generated_by: currentUser?.prenom
      };
      const saved = await createFichePaie(data);
      flash("✅ Fiche générée !");
      setShowNouvelleFiche(false);
      setPaieEmployeId(""); setPaieHeures(""); setPaieDebut(""); setPaieFin(""); setPaieNote("");
      await loadFichesPaie();
      setPdfModal(genererPDFFiche(Array.isArray(saved) ? saved[0] : saved, employe, paieDocDate));
    } catch (e: any) { flash("❌ " + (e?.message || "Erreur génération")); }
  }
  async function handleDeleteFiche(id) {
    if (!confirm("Supprimer cette fiche de paie ?")) return;
    try { await deleteFichePaie(id); flash("🗑️ Supprimée"); loadFichesPaie(); }
    catch { flash("❌ Erreur"); }
  }
  async function handleUpdateFiche(id) {
    if (!editingFicheHeures || !editingFicheDebut || !editingFicheFin) { flash("❌ Champs manquants"); return; }
    const fiche = fichesPaie.find(f => f.id === id);
    if (!fiche) return;
    const employe = allUsers.find(u => u.id === fiche.employe_id);
    const heures = parseFloat(editingFicheHeures);
    const c = calculerPaieEmploye(employe || { type_contrat: fiche.type_contrat, salaire_horaire: fiche.salaire_horaire }, heures);
    const type = fiche.type_contrat;
    try {
      await updateFichePaie(id, {
        heures_total: heures, date_debut: editingFicheDebut, date_fin: editingFicheFin,
        salaire_horaire: c.tauxEffectif, salaire_brut: c.brut,
        cotisation_onss: type === "etudiant" ? c.cotisationSol : c.cotisationOnss,
        salaire_net: c.net, cout_employeur: c.coutEmployeur,
      });
      flash("✅ Fiche mise à jour !"); setEditingFicheId(null); loadFichesPaie();
    } catch { flash("❌ Erreur mise à jour"); }
  }
  async function handleSavePaieUser() {
    if (!editingPaieUser) return;
    try {
      await updateUser(editingPaieUser.id, {
        type_contrat: editingPaieUser.type_contrat || "etudiant",
        age_employe: editingPaieUser.age_employe ? parseInt(editingPaieUser.age_employe) : null,
        anciennete_ans: editingPaieUser.anciennete_ans ? parseInt(editingPaieUser.anciennete_ans) : 0,
        salaire_horaire: editingPaieUser.salaire_horaire ? parseFloat(editingPaieUser.salaire_horaire) : null,
        adresse_employe: editingPaieUser.adresse_employe || null,
        nrn: editingPaieUser.nrn || null,
        iban: editingPaieUser.iban || null,
        etat_civil: editingPaieUser.etat_civil || "Célibataire",
        nom: editingPaieUser.nom || null,
        date_naissance: editingPaieUser.date_naissance || null,
      });
      flash("✅ Profil paie sauvegardé !"); setEditingPaieUser(null); loadUsers();
    } catch { flash("❌ Erreur"); }
  }

  // ── MA FICHE EMPLOYÉ ──────────────────────────────────────────────────────
  // L'employé remplit LUI-MÊME ses données de contrat, sans passer par un admin.
  // 🔴 Il ne peut toucher NI son rôle, NI son type de contrat, NI son taux horaire :
  // ce sont des décisions de l'employeur. La liste ci-dessous fait foi.
  const MA_FICHE_CHAMPS = ["nom", "date_naissance", "adresse_employe", "nrn", "iban", "etat_civil", "phone"];

  // Les 6 champs indispensables pour que le contrat et la fiche de paie se génèrent.
  // `phone` n'en fait pas partie : utile, mais le contrat sort sans lui.
  const MA_FICHE_REQUIS = ["nom", "date_naissance", "adresse_employe", "nrn", "iban", "etat_civil"];
  function ficheManquants(u: any) {
    if (!u) return MA_FICHE_REQUIS;
    return MA_FICHE_REQUIS.filter(k => !String(u[k] ?? "").trim());
  }

  // L'âge est RECALCULÉ depuis la date de naissance, jamais saisi : il pilote le
  // facteur d'âge du barème CP302, donc une saisie libre fausserait la paie.
  function ageDepuisNaissance(s: string): number | null {
    const m = String(s || "").match(/^\s*(\d{1,2})[/\-.](\d{1,2})[/\-.](\d{4})\s*$/);
    if (!m) return null;
    const [, j, mo, a] = m;
    const d = new Date(+a, +mo - 1, +j);
    if (d.getFullYear() !== +a || d.getMonth() !== +mo - 1 || d.getDate() !== +j) return null;
    const now = new Date();
    let age = now.getFullYear() - +a;
    if (now.getMonth() < +mo - 1 || (now.getMonth() === +mo - 1 && now.getDate() < +j)) age--;
    return age >= 14 && age <= 80 ? age : null;
  }

  // 🔴 On RELIT la ligne en base avant d'ouvrir la fiche.
  // La session vit dans localStorage depuis la connexion : si un admin a complété
  // la fiche entre-temps (écran Paie, « Compléter à sa place »), l'employé voyait
  // des champs vides et devait ressaisir ce qu'on avait déjà. `allUsers` ne sert
  // qu'aux admins, donc il ne bouchait pas le trou pour un employé.
  async function rafraichirMonCompte() {
    if (!currentUser?.id) return currentUser;
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/users?select=*&id=eq.${currentUser.id}&limit=1`, { headers: HEADERS });
      if (!r.ok) return currentUser;
      const j = await r.json();
      const frais = j?.[0];
      if (!frais) return currentUser;
      setCurrentUser(frais);
      try { localStorage.setItem("sekai_user", JSON.stringify(frais)); } catch {}
      return frais;
    } catch { return currentUser; }
  }

  async function ouvrirMaFiche() {
    const frais = await rafraichirMonCompte();
    const u = (allUsers || []).find((x: any) => x.id === currentUser?.id);
    setMaFiche({ ...(frais || u || currentUser || {}) });
    setShowMaFiche(true);
  }

  async function handleSaveMaFiche() {
    if (!maFiche || !currentUser) return;
    const nom = String(maFiche.nom || "").trim();
    const naiss = String(maFiche.date_naissance || "").trim();
    const iban = String(maFiche.iban || "").replace(/\s/g, "").toUpperCase();

    if (naiss && ageDepuisNaissance(naiss) == null) { flash("⚠️ Date de naissance : format JJ/MM/AAAA"); return; }
    if (iban && !/^BE\d{14}$/.test(iban)) { flash("⚠️ IBAN belge attendu : BE + 14 chiffres"); return; }

    const age = ageDepuisNaissance(naiss);
    const patch: any = {
      nom: nom || null,
      date_naissance: naiss || null,
      adresse_employe: String(maFiche.adresse_employe || "").trim() || null,
      nrn: String(maFiche.nrn || "").trim() || null,
      iban: iban || null,
      etat_civil: maFiche.etat_civil || "Célibataire",
      phone: String(maFiche.phone || "").trim() || null,
    };
    if (age != null) patch.age_employe = age;

    setMaFicheSaving(true);
    try {
      await updateUser(currentUser.id, patch);
      // La session est gardée en localStorage : sans ça, l'écran réafficherait
      // les anciennes valeurs jusqu'à la prochaine reconnexion.
      const maj = { ...currentUser, ...patch };
      setCurrentUser(maj);
      try { localStorage.setItem("sekai_user", JSON.stringify(maj)); } catch {}
      if (isAdmin) loadUsers();
      flash("✅ Fiche enregistrée, merci !");
      setShowMaFiche(false);
    } catch { flash("❌ Erreur à l'enregistrement"); }
    finally { setMaFicheSaving(false); }
  }

  // Génère (ou régénère) le contrat rempli pour un employé existant
  async function handleGenererContratEmploye(u: any) {
    const prenom = u.prenom;
    const full = u.nom ? `${prenom} ${u.nom}` : prenom;
    let age = u.age_employe ? parseInt(u.age_employe) : null;
    const m = (u.date_naissance || "").match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (age == null && m) { const d = new Date(+m[3], +m[2] - 1, +m[1]); age = Math.floor((Date.now() - d.getTime()) / (365.25 * 24 * 3600 * 1000)); }
    try {
      // Supprime l'ancien contrat numérisé de cet employé s'il existe
      const existants = await fetchDocumentsMeta();
      const anciens = existants.filter((doc: any) => doc.employe_nom === prenom && doc.type_doc === "contrat_num");
      for (const a of anciens) await deleteDocument(a.id);
      // Génère le nouveau
      const html = genererContratHTML({
        full, dob: u.date_naissance || "", adr: u.adresse_employe || "", nrn: u.nrn || "",
        type: u.type_contrat || "etudiant", minor: age != null && age < 18,
        debut: u.contrat_debut || null,
        sigEmployeur: signatureGerant, sigEmploye: u.signature_png || null,
        signeLe: u.signature_le ? new Date(u.signature_le).toLocaleDateString("fr-BE") : null,
      });
      const b64 = btoa(unescape(encodeURIComponent(html)));
      await createDocument({ employe_nom: prenom, titre: "Contrat (version numérisée)", type_doc: "contrat_num", fichier: b64, mime: "text/html", taille: html.length, created_by: currentUser?.prenom });
      flash("✅ Contrat généré pour " + prenom);
    } catch { flash("❌ Erreur génération contrat"); }
  }

  // Signature du gérant : prise sur le compte superadmin, donc elle se pose une
  // seule fois et sert ensuite sur tous les contrats.
  const signatureGerant = useMemo(
    () => (allUsers || []).find((u: any) => u.role === "superadmin")?.signature_png || sigGerantSeule || null,
    [allUsers, sigGerantSeule]
  );

  // ── SIGNATURE DE L'EMPLOYÉ ────────────────────────────────────────────────
  async function handleSignerContrat() {
    if (!currentUser || !sigTrace) { flash("⚠️ Signe dans le cadre avant de valider"); return; }
    const manquants = ficheManquants(currentUser);
    // Signer un contrat dont l'identité est incomplète produirait un document
    // inutilisable : on bloque plutôt que de générer un contrat à trous.
    if (manquants.length) { flash("⚠️ Complète d'abord ta fiche employé"); return; }
    setSigSaving(true);
    try {
      const debut = currentUser.contrat_debut || new Date().toISOString().slice(0, 10);
      const per = periodeContrat(debut);
      const patch = { signature_png: sigTrace, signature_le: new Date().toISOString(), contrat_debut: per.debutISO, contrat_fin: per.finISO };
      await updateUser(currentUser.id, patch);
      const maj = { ...currentUser, ...patch };
      setCurrentUser(maj);
      try { localStorage.setItem("sekai_user", JSON.stringify(maj)); } catch {}
      await handleGenererContratEmploye(maj);
      setSigTrace(null); setShowSignature(false);
      flash("✅ Contrat signé — il est dans tes documents");
    } catch { flash("❌ Erreur à la signature"); }
    finally { setSigSaving(false); }
  }

  // Aperçu imprimable du contrat (signé ou non) pour la personne connectée
  function apercuMonContrat(u: any) {
    // Le contrat n'existe pas tant que la fiche n'est pas complete : un contrat
    // a trous est a refaire. Garde-fou a la source, en plus des boutons grises.
    const quoi = ficheManquants(u);
    if (quoi.length > 0) {
      flash(`⚠️ Fiche incomplète (${quoi.length}) — le contrat n'est pas encore disponible`);
      return;
    }
    const full = u.nom ? `${u.prenom} ${u.nom}` : u.prenom;
    const age = ageDepuisNaissance(u.date_naissance || "");
    const html = genererContratHTML({
      full, dob: u.date_naissance || "", adr: u.adresse_employe || "", nrn: u.nrn || "",
      type: u.type_contrat || "etudiant", minor: age != null && age < 18,
      debut: u.contrat_debut || null,
      sigEmployeur: signatureGerant, sigEmploye: u.signature_png || null,
      signeLe: u.signature_le ? new Date(u.signature_le).toLocaleDateString("fr-BE") : null,
    });
    const w = window.open("", "_blank");
    if (!w) { flash("⚠️ Autorise les fenêtres pop-up pour voir le contrat"); return; }
    w.document.write(html); w.document.close();
  }

  async function loadFinances() {
    setFinancesLoading(true);
    try {
      const [d, c, r] = await Promise.all([fetchDettes(), fetchCharges(), fetchRappels()]);
      setDettes(d); setCharges(c); setRappels(r);
    } catch { flash("❌ Erreur chargement finances"); }
    finally { setFinancesLoading(false); }
  }
  // ── Cagnotte ──
  async function loadCagnotte() {
    try { setCagnotte(await fetchCagnotte()); }
    catch { flash("❌ Erreur chargement cagnotte"); }
  }

  /** Les cases cochées d'un cycle. `periode` est le 11 qui l'ouvre. */
  async function loadCoches(periode: string) {
    try { setCoches(await fetchCoches(periode)); }
    catch { flash("❌ Erreur chargement des paiements"); }
  }
  /**
   * Coche ou décoche une ligne. L'état est mis à jour LOCALEMENT d'abord : au
   * comptoir, attendre l'aller-retour réseau donne l'impression que l'appui
   * n'a pas marché et on tape deux fois. En cas d'échec on recharge, donc on
   * ne reste jamais sur un affichage faux.
   */
  async function basculerPaiement(periode: string, l: any, estCoche: boolean) {
    setCoches(c => estCoche ? c.filter(x => x.cle !== l.cle)
                            : [...c, { periode, cle: l.cle, libelle: l.nom, montant: l.montant }]);
    try {
      if (estCoche) await decocherPaiement(periode, l.cle);
      else await cocherPaiement(periode, l.cle, l.nom, l.montant, currentUser?.prenom);
    } catch {
      flash("❌ Pas enregistré");
      loadCoches(periode);
    }
  }
  async function saveCagnotte(date: string, montant: number, note: string) {
    try {
      await upsertCagnotte(date, montant, note, currentUser?.prenom);
      await loadCagnotte();
      flash("✅ Cagnotte enregistrée");
      return true;
    } catch { flash("❌ Pas enregistré, réessaie"); return false; }
  }
  async function supprimerCagnotte(date: string) {
    try { await deleteCagnotte(date); await loadCagnotte(); flash("🗑️ Supprimé"); }
    catch { flash("❌ Erreur"); }
  }

  // ── Projet Maroc ──
  async function loadMaroc() {
    setMarocLoading(true);
    try {
      const p = await fetchProjetMaroc();
      setMarocProjet(p);
      if (p) {
        const [lignes, scenarios] = await Promise.all([fetchMarocLignes(p.id), fetchMarocScenarios(p.id)]);
        setMarocLignes(lignes); setMarocScenarios(scenarios);
      } else { setMarocLignes([]); setMarocScenarios([]); }
    } catch { flash("❌ Erreur chargement projet Maroc"); }
    finally { setMarocLoading(false); }
  }
  async function saveMarocChamp(champ: string, valeur: any) {
    if (!marocProjet) return;
    const prev = marocProjet[champ];
    if (String(prev ?? "") === String(valeur ?? "")) return;
    setMarocProjet({ ...marocProjet, [champ]: valeur });
    try { await updateProjetMaroc(marocProjet.id, { [champ]: valeur }); }
    catch { setMarocProjet({ ...marocProjet, [champ]: prev }); flash("❌ Enregistrement échoué"); }
  }
  async function saveMarocLigne(ligne: any, patch: any) {
    const prev = marocLignes;
    setMarocLignes(prev.map(l => l.id === ligne.id ? { ...l, ...patch } : l));
    try { await updateMarocLigne(ligne.id, patch); }
    catch { setMarocLignes(prev); flash("❌ Enregistrement échoué"); }
  }
  async function ajouterMarocLigne(type: string) {
    if (!marocProjet) return;
    try {
      const ordre = marocLignes.filter(l => l.type === type).length + 1;
      const [created] = await createMarocLigne({ projet_id: marocProjet.id, type, nom: "", montant: 0, ordre });
      setMarocLignes([...marocLignes, created]);
    } catch { flash("❌ Ajout échoué"); }
  }
  async function supprimerMarocLigne(id: string) {
    const prev = marocLignes;
    setMarocLignes(prev.filter(l => l.id !== id));
    try { await deleteMarocLigne(id); }
    catch { setMarocLignes(prev); flash("❌ Suppression échouée"); }
  }

  async function saveMarocScenario(sc: any, patch: any) {
    const prev = marocScenarios;
    setMarocScenarios(prev.map(x => x.id === sc.id ? { ...x, ...patch } : x));
    try { await updateMarocScenario(sc.id, patch); }
    catch { setMarocScenarios(prev); flash("❌ Enregistrement échoué"); }
  }
  async function ajouterMarocScenario() {
    if (!marocProjet) return;
    try {
      const [created] = await createMarocScenario({
        projet_id: marocProjet.id,
        nom: `Simulation ${marocScenarios.length + 1}`,
        ca_jour: 0,
        jours_ouverts_mois: marocProjet.jours_ouverts_mois || 0,
        food_cost_pct: marocProjet.food_cost_pct || 0,
        charges_fixes: marocLignes.filter(l => l.type === "charge_fixe").reduce((s, l) => s + (parseFloat(l.montant) || 0), 0),
        charges_variables: marocLignes.filter(l => l.type === "charge_variable").reduce((s, l) => s + (parseFloat(l.montant) || 0), 0),
        objectif_benefice: marocProjet.objectif_benefice || 0,
      });
      setMarocScenarios([created, ...marocScenarios]);
      setMarocScenarioOpen(created.id);
      flash("✅ Simulation créée");
    } catch { flash("❌ Création échouée"); }
  }
  async function supprimerMarocScenario(id: number) {
    const prev = marocScenarios;
    setMarocScenarios(prev.filter(x => x.id !== id));
    try { await deleteMarocScenario(id); flash("✅ Simulation supprimée"); }
    catch { setMarocScenarios(prev); flash("❌ Suppression échouée"); }
  }

  function resetEventForm() {
    setEventNom(""); setEventDate(""); setEventLocation(""); setEventPersonnel("");
    setEventTransport(""); setEventMateriel(""); setEventAutres("");
    setEventHotel(""); setEventLocationMateriel(""); setEventEssence("");
    setEventTauxIngredients("18"); setEventFoodCostMode("pct"); setEventFoodCostEur("");
    setEventCaRealise(""); setEventObjectif(""); setEventResultat(null);
    setEventLocationMode("eur"); setEventLocationPct("");
    setEventQteSaucisse(""); setEventQteFromage("");
  }
  function loadEventForm(ev: any, editMode = false) {
    setEventNom(ev.nom || ""); setEventDate(ev.date_event || "");
    setEventLocation(String(ev.cout_location || "")); setEventPersonnel(String(ev.cout_personnel || ""));
    setEventTransport(String(ev.cout_transport || "")); setEventMateriel(String(ev.cout_materiel || ""));
    setEventAutres(String(ev.cout_autres || "")); setEventTauxIngredients(String(ev.taux_ingredients || "18"));
    setEventHotel(String(ev.cout_hotel || "")); setEventLocationMateriel(String(ev.cout_location_materiel || ""));
    setEventEssence(String(ev.cout_essence || ""));
    setEventCaRealise(String(ev.ca_realise || "")); setEventObjectif(String(ev.objectif_benefice || "")); setEventResultat(null);
    setEventLocationMode(ev.cout_location_mode === "pct" ? "pct" : "eur"); setEventLocationPct(String(ev.cout_location_pct || ""));
    setEventQteSaucisse(ev.qte_saucisse == null ? "" : String(ev.qte_saucisse));
    setEventQteFromage(ev.qte_fromage == null ? "" : String(ev.qte_fromage));
    setEditingEventId(editMode ? ev.id : null);
    setEventView("form"); setShowEventForm(true);
  }
  function calculerEvent() {
    const locPct = eventLocationMode === "pct" ? (parseFloat(eventLocationPct)||0)/100 : 0;
    const locEur = eventLocationMode === "eur" ? (parseFloat(eventLocation)||0) : 0;
    const coutsFixes = locEur+(parseFloat(eventPersonnel)||0)+(parseFloat(eventTransport)||0)+(parseFloat(eventMateriel)||0)+(parseFloat(eventAutres)||0)+(parseFloat(eventHotel)||0)+(parseFloat(eventLocationMateriel)||0)+(parseFloat(eventEssence)||0);
    const ca = parseFloat(eventCaRealise) || 0;
    let taux: number;
    let foodCostEur: number | null = null;
    if (eventFoodCostMode === "eur") {
      foodCostEur = parseFloat(eventFoodCostEur) || 0;
      taux = ca > 0 ? foodCostEur / ca : (parseFloat(eventTauxIngredients)||18)/100;
    } else {
      taux = (parseFloat(eventTauxIngredients)||18)/100;
    }
    // Seuil rentable : tient compte du loyer en % et de la TVA, qui dépendent tous deux du CA
    const seuilMin = eventFoodCostMode === "eur" && foodCostEur != null
      ? (coutsFixes + foodCostEur) / (1 - locPct - TVA_PART_TTC)
      : coutsFixes / (1 - taux - locPct - TVA_PART_TTC);
    const loyerReel = locPct > 0 ? ca * locPct : locEur;
    const tva = ca * TVA_PART_TTC;
    const profitRealise = ca > 0 ? (eventFoodCostMode === "eur" ? ca - (foodCostEur||0) - coutsFixes - ca*locPct - tva : ca - ca*taux - coutsFixes - ca*locPct - tva) : null;
    setEventResultat({ coutsFixes, taux, seuilMin, profitRealise, ca, foodCostEur, mode: eventFoodCostMode, locPct, loyerReel, tva });
  }
  async function handleSaveEvent() {
    if (!eventNom.trim()) { flash("❌ Donne un nom à l'event"); return; }
    const data = {
      nom: eventNom.trim(), date_event: eventDate || null,
      cout_location: parseFloat(eventLocation)||0, cout_personnel: parseFloat(eventPersonnel)||0,
      cout_transport: parseFloat(eventTransport)||0, cout_materiel: parseFloat(eventMateriel)||0,
      cout_autres: parseFloat(eventAutres)||0, cout_hotel: parseFloat(eventHotel)||0,
      cout_location_materiel: parseFloat(eventLocationMateriel)||0, cout_essence: parseFloat(eventEssence)||0,
      taux_ingredients: parseFloat(eventTauxIngredients)||18,
      ca_realise: parseFloat(eventCaRealise)||null,
      objectif_benefice: parseFloat(eventObjectif)||null,
      cout_location_mode: eventLocationMode,
      cout_location_pct: eventLocationMode === "pct" ? (parseFloat(eventLocationPct)||0) : null,
      qte_saucisse: eventQteSaucisse.trim() === "" ? null : (parseFloat(eventQteSaucisse) || 0),
      qte_fromage: eventQteFromage.trim() === "" ? null : (parseFloat(eventQteFromage) || 0)
    };
    try {
      if (editingEventId) {
        await updateEvent(editingEventId, data);
        flash("✅ Event modifié");
      } else {
        await createEvent(data);
        // Lie automatiquement au planning horaire (si date fournie et pas déjà présent)
        if (eventDate) {
          try {
            const existants = await fetchEventsPlanning();
            const dejaLa = existants.some((ev: any) => normalizeDate(ev.event_date) === eventDate && ev.label === eventNom.trim());
            if (!dejaLa) {
              await createEventPlanning({ label: eventNom.trim(), stand: null, event_date: eventDate, note: "Créé depuis le calcul de rentabilité", created_by: currentUser?.prenom });
            }
          } catch {}
        }
        flash("✅ Event sauvegardé + ajouté au planning");
      }
      resetEventForm(); setShowEventForm(false); setEditingEventId(null);
      const evs = await fetchEvents(); setEvents(evs);
      setEventView("historique");
    } catch(e: any) { flash("❌ " + e.message); }
  }
  async function loadEvents() {
    setEventsLoading(true);
    try { const evs = await fetchEvents(); setEvents(evs); }
    catch { flash("❌ Erreur chargement events"); }
    finally { setEventsLoading(false); }
  }
  // Supprime un event de rentabilité + son planning + participations liés
  async function handleDeleteEventRenta(ev: any) {
    if (!confirm("Supprimer cet event partout ? (rentabilité + planning + participations)")) return;
    try {
      await deleteEvent(ev.id);
      if (ev.date_event) {
        try {
          const plannings = await fetchEventsPlanning();
          const liesPlan = plannings.filter((p: any) => p.label === ev.nom && normalizeDate(p.event_date) === normalizeDate(ev.date_event));
          for (const p of liesPlan) await deleteEventPlanning(p.id);
          const workers = await fetchEventWorkers();
          const liesWorkers = workers.filter((w: any) => w.event_label === ev.nom && normalizeDate(w.event_date) === normalizeDate(ev.date_event));
          for (const w of liesWorkers) await deleteEventWorker(w.id);
        } catch {}
      }
      flash("🗑️ Event supprimé partout");
      loadEvents();
    } catch { flash("❌ Erreur"); }
  }
  async function handleToggleAction(a: any) {
    try {
      await toggleActionFaite(a.id, !a.fait);
      setActionsConv(await fetchActionsConversion());
    } catch { flash("❌ Erreur"); }
  }
  async function loadMenu() {
    setMenuLoading(true);
    try {
      const [p, r] = await Promise.all([fetchMenuProduits(), fetchMenuRecettes()]);
      setMenuProduits(p);
      const prem = p.find((x: any) => x.categorie === "Corndog seul") || p[0];
      if (prem) { setSimuFormule(prem.categorie); setSimuProduitId(prem.id); }
      setMenuRecettes(r);
      try { setPropositions(await fetchPropositions()); } catch {}
      try { setActionsConv(await fetchActionsConversion()); } catch {}
    } catch { flash("❌ Erreur chargement carte"); }
    finally { setMenuLoading(false); }
  }

  async function handleAddDette() {
    if (!newDetteNom.trim() || !newDetteMontant) { flash("❌ Nom et montant requis"); return; }
    const montant = parseFloat(newDetteMontant.replace(",", "."));
    try {
      await createDette({ nom: newDetteNom.trim(), categorie: newDetteCategorie, montant_initial: montant, montant_restant: montant, avec_plan: newDetteAvecPlan, mensualite: newDetteAvecPlan && newDetteMensualite ? parseFloat(newDetteMensualite) : null, statut: "en_cours" });
      flash("✅ Dette ajoutée"); setShowAddDette(false); setNewDetteNom(""); setNewDetteMontant(""); setNewDetteAvecPlan(false); setNewDetteMensualite(""); loadFinances();
    } catch (e: any) { flash("❌ " + e.message); }
  }
  /** Arrondit au centime : les soustractions en virgule flottante laissent
      des traînes (2 633 − 877,66 = 1755.3400000000001) qui empêchent une dette
      de retomber exactement sur zéro. */
  const arrondi2 = (n: number) => Math.round(n * 100) / 100;
  async function handlePayerPartielDette(dette: any) {
    if (paiementEnCours) return;                       // évite la double déduction sur double-clic
    const montant = arrondi2(parseFloat(paiementPartiel.replace(",", ".")));
    if (isNaN(montant) || montant <= 0) { flash("❌ Montant invalide"); return; }
    const avant = arrondi2(Number(dette.montant_restant));
    if (montant > avant + 0.005) {
      if (!confirm(`Tu paies ${montant.toFixed(2)} € alors qu'il ne reste que ${avant.toFixed(2)} €.\nLa dette sera soldée. Continuer ?`)) return;
    }
    // Arrondi au centime : sans lui, 2 633 − 877,66 donne 1755.3400000000001 et
    // la dette ne retombe jamais exactement sur zéro.
    const restant = Math.max(0, arrondi2(avant - montant));
    const solde = restant < 0.005;
    setPaiementEnCours(true);
    try {
      await updateDette(dette.id, { montant_restant: restant, statut: solde ? "regle" : "en_cours" });
      flash(solde ? "✅ Dette réglée !" : `✅ −${montant.toFixed(2)} € · reste ${restant.toFixed(2)} €`);
      setPaiementPartiel(""); setEditingDette(null); loadFinances();
    } catch { flash("❌ Erreur"); }
    finally { setPaiementEnCours(false); }
  }
  async function handleReglerDette(id: number) {
    if (!confirm("Marquer cette dette comme réglée ?")) return;
    try { await updateDette(id, { montant_restant: 0, statut: "regle" }); flash("✅ Réglée !"); loadFinances(); }
    catch { flash("❌ Erreur"); }
  }
  /** Une dette sur laquelle on a déjà payé porte l'historique du remboursement :
      la supprimer efface définitivement ce qui a été versé, et le total remboursé
      depuis le début devient faux. On ne supprime donc que les saisies vierges. */
  async function handleDeleteDette(id: number, dette?: any) {
    const d = dette || dettes.find((x: any) => x.id === id);
    const paye = d ? (parseFloat(d.montant_initial) || 0) - (parseFloat(d.montant_restant) || 0) : 0;
    if (paye > 0.005) {
      flash(`⛔ ${paye.toLocaleString("fr-BE", { maximumFractionDigits: 0 })} € déjà remboursés — on garde la trace`);
      alert(`Cette dette porte ${paye.toLocaleString("fr-BE", { minimumFractionDigits: 2 })} € de remboursements.\n\n`
        + `La supprimer effacerait cet historique et fausserait le total remboursé depuis le début.\n\n`
        + `Une dette finie se marque « réglée » : elle sort des totaux en cours mais reste dans l'historique.`);
      return;
    }
    if (!confirm("Supprimer cette dette ? Aucun remboursement n'y est enregistré.")) return;
    try {
      await deleteDette(id);
      const updated = await fetchDettes();
      setDettes(updated);
      flash("✅ Supprimée");
    } catch { flash("❌ Erreur"); }
  }
  async function handleSaveEditDette() {
    const f = editDetteForm;
    if (!f?.nom?.trim()) { flash("❌ Nom requis"); return; }
    const initial = parseFloat(String(f.montant_initial).replace(",", ".")) || 0;
    const restant = parseFloat(String(f.montant_restant).replace(",", ".")) || 0;
    try {
      await updateDette(f.id, {
        nom: f.nom.trim(),
        categorie: f.categorie,
        montant_initial: initial,
        montant_restant: restant,
        avec_plan: f.avec_plan,
        mensualite: f.avec_plan && f.mensualite ? parseFloat(String(f.mensualite).replace(",", ".")) : null,
        statut: restant <= 0 ? "regle" : "en_cours"
      });
      const updated = await fetchDettes();
      setDettes(updated);
      setEditDetteForm(null);
      flash("✅ Dette modifiée");
    } catch { flash("❌ Erreur"); }
  }
  async function handleAddCharge() {
    if (!newChargeNom.trim() || !newChargeMontant) { flash("❌ Nom et montant requis"); return; }
    try {
      await createCharge({ nom: newChargeNom.trim(), categorie: newChargeCategorie, montant: parseFloat(newChargeMontant.replace(",", ".")) });
      flash("✅ Charge ajoutée"); setShowAddCharge(false); setNewChargeNom(""); setNewChargeMontant(""); loadFinances();
    } catch (e: any) { flash("❌ " + e.message); }
  }
  async function handleUpdateCharge(charge: any) {
    try { await updateCharge(charge.id, { nom: charge.nom, montant: parseFloat(String(charge.montant).replace(",",".")), categorie: charge.categorie }); flash("✅ Mis à jour"); setEditingCharge(null); loadFinances(); }
    catch { flash("❌ Erreur"); }
  }
  async function handleDeleteCharge(id: number) {
    if (!confirm("Supprimer cette charge ?")) return;
    try { await deleteCharge(id); flash("✅ Supprimée"); loadFinances(); }
    catch { flash("❌ Erreur"); }
  }

  async function handleChangePwd() {
    if (oldPwd !== currentUser.password) { setPwdMsg("❌ Ancien mot de passe incorrect."); return; }
    if (newPwd.length < 4) { setPwdMsg("❌ Mot de passe trop court (min 4 caractères)."); return; }
    if (newPwd !== newPwd2) { setPwdMsg("❌ Les mots de passe ne correspondent pas."); return; }
    try {
      await updateUser(currentUser.id, { password: newPwd });
      setCurrentUser(prev => ({ ...prev, password: newPwd }));
      setPwdMsg("✅ Mot de passe changé !"); setOldPwd(""); setNewPwd(""); setNewPwd2("");
      setTimeout(() => { setShowChangePwd(false); setPwdMsg(""); }, 1500);
    } catch { setPwdMsg("❌ Erreur."); }
  }

  // ── CYCLE PLANNING ─────────────────────────────────────────
  // 🔴 Refait le 04/11/2026 : Nabil ne fait plus partie de Sekai. Il reste DEUX
  // gérants, Abdel et Mohammed (« Moha »), sur un cycle de DEUX semaines au lieu
  // de trois, quatre jours chacun.
  //
  // ⚠️ La semaine du lundi 02/11/2026 est prise comme Semaine 1. Si le gérant dit
  // que c'était la Semaine 2, il suffit de passer CYCLE_START_WEEK_INDEX à 1.
  const CYCLE_START_DATE = "2026-11-02";
  const CYCLE_START_WEEK_INDEX = 0;

  // planDay: 0=lun, 1=mar, 2=mer, 3=jeu, 4=ven, 5=sam, 6=dim
  // Wassim ne fait plus partie du cycle fixe (gérant, 12/08/2026) : il
  // n'apparaît au planning que les jours où il encode lui-même ses heures.
  //
  // 🔴 LE VENDREDI EST VIDE DANS LES DEUX SEMAINES, et c'est VOULU : le gérant a
  // confirmé le 04/11/2026 qu'il est tenu uniquement par des étudiants. Ce n'est
  // pas un oubli, ne pas « corriger » en y plaçant un gérant.
  const CYCLE = [
    { // Semaine 1 — Abdel : lun, mar, sam, dim · Mohammed : mar, mer, jeu, dim
      0: ["Abdel"], 1: ["Abdel","Mohammed"], 2: ["Mohammed"],
      3: ["Mohammed"], 4: [], 5: ["Abdel"], 6: ["Abdel","Mohammed"]
    },
    { // Semaine 2 — les deux échangent : Abdel : mar, mer, jeu, dim · Mohammed : lun, mar, sam, dim
      0: ["Mohammed"], 1: ["Abdel","Mohammed"], 2: ["Abdel"],
      3: ["Abdel"], 4: [], 5: ["Mohammed"], 6: ["Abdel","Mohammed"]
    }
  ];

  // planDay: 0=lun,...,4=ven, 5=sam, 6=dim
  const HORAIRES_JOUR = {
    0: { debut: "11:30", fin: "20:30" },
    1: { debut: "11:30", fin: "20:30" },
    2: { debut: "11:30", fin: "20:30" },
    3: { debut: "11:30", fin: "20:30" },
    4: { debut: "11:30", fin: "20:30" },
    5: { debut: "12:30", fin: "21:30" },
    6: { debut: "13:30", fin: "20:30" }
  };

  function getPlanDay(dateStr) {
    // Returns 0=lun, 1=mar, ..., 5=sam, 6=dim
    const d = new Date(dateStr + "T12:00:00");
    const dow = d.getDay(); // 0=dim, 1=lun, ..., 6=sam
    return dow === 0 ? 6 : dow - 1;
  }

  function getWeekInCycle(dateStr) {
    const start = new Date(CYCLE_START_DATE + "T12:00:00");
    const d = new Date(dateStr + "T12:00:00");
    const diffDays = Math.round((d.getTime() - start.getTime()) / 86400000);
    const diffWeeks = Math.floor(diffDays / 7);
    // Le cycle fait CYCLE.length semaines — deux depuis le 04/11/2026, trois avant.
    const n = CYCLE.length;
    return ((CYCLE_START_WEEK_INDEX + diffWeeks) % n + n) % n;
  }

  function getAutoEmployes(dateStr) {
    if (!dateStr) return [];
    const weekInCycle = getWeekInCycle(dateStr);
    const planDay = getPlanDay(dateStr);
    return CYCLE[weekInCycle][planDay] || [];
  }

  // ── EFFECTIF ATTENDU ─────────────────────────────────────────────────
  // Règle du gérant (12/08/2026) : 2 personnes tous les jours, 3 le samedi.
  // Cohérent avec la capacité mesurée : deux personnes tiennent 1 350 €/jour,
  // et seul le samedi dépasse ce seuil.
  // Une seule source pour les listes de noms, au lieu de quatre tableaux en dur.
  // Tous les comptes réels, plus personne d'oublié : la liste était figée sur
  // sept prénoms alors que Soufiane, Zakaria et les autres travaillent aussi.
  // Dédoublonnée (certains ont deux fiches) et sans le compte kiosque.
  const NOMS_EQUIPE = useMemo(() => {
    const noms = allUsers
      .filter((u: any) => u.role !== "tablette")
      .map((u: any) => (u.prenom || "").trim())
      .filter((n: string) => n && n.toLowerCase() !== "tablette");
    const secours = ["Abdel", "Nabil", "Mohammed", "Wassim", "Rachid", "Ali", "Momo"];
    const tout = Array.from(new Set([...(noms.length ? noms : secours), ...getAutoEmployes(getTodayDateStr())]));
    return tout.sort((a, b) => a.localeCompare(b, "fr"));
  }, [allUsers]);

  function effectifCible(dateStr) {
    return getPlanDay(dateStr) === 5 ? 3 : 2;
  }

  // ── PRÉVISION DE LA SEMAINE ──────────────────────────────
  // Sert l'onglet « La semaine ». Trois règles posées le 29/11/2026, chacune
  // mesurée sur `ventes` avant d'écrire une ligne de code :
  //
  //  1. 🔴 ON N'AFFICHE JAMAIS UN CA PRÉDIT. L'écart-type d'une journée est de
  //     ~270 à 350 € selon le jour : annoncer « mercredi : 780 € » est faux par
  //     construction. On affiche un NIVEAU de risque et les faits qui le portent.
  //  2. 🔴 Le témoin de l'année passée (date − 364, qui garde le jour de semaine)
  //     PRÉDIT MAL : corrélation 0,67, mais quand 2025 était sous 700 €, 2026 ne
  //     l'est qu'à 43 % (taux de base 23 %) — il se trompe 57 % du temps. Il est
  //     donc affiché à titre indicatif et ne pèse PAS dans le niveau de risque.
  //  3. ✅ Ce qui prédit vraiment, c'est le JOUR DE SEMAINE : dimanche 80 % des
  //     jours sous 700 €, samedi 4 %. Recalculé ici depuis les données plutôt que
  //     codé en dur, pour que le chiffre suive la réalité.

  /** Date locale d'un objet Date au format YYYY-MM-DD, sans passer par l'UTC. */
  function isoLocal(d: Date): string {
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0")
      + "-" + String(d.getDate()).padStart(2, "0");
  }

  /** CA bornes par date, toutes dates confondues. `dateVente` applique la bonne
   *  convention d'heure selon l'origine de la ligne (import ou webhook). */
  const caParDate = useMemo(() => {
    const m: Record<string, number> = {};
    ventes.forEach((v: any) => {
      const k = isoLocal(dateVente(v));
      m[k] = (m[k] || 0) + (parseFloat(v.prix) || 0);
    });
    return m;
  }, [ventes]);

  /** Par jour de semaine (0 = dimanche) sur les 365 derniers jours mesurés :
   *  moyenne, écart-type et part des journées sous 700 € aux bornes. */
  const statsJourSemaine = useMemo(() => {
    const dates = Object.keys(caParDate).sort();
    if (!dates.length) return null;
    const fin = dates[dates.length - 1];
    const debut = new Date(fin + "T12:00:00");
    debut.setDate(debut.getDate() - 364);
    const debutStr = isoLocal(debut);
    const seaux: Record<number, number[]> = {};
    dates.filter(d => d >= debutStr).forEach(d => {
      const dow = new Date(d + "T12:00:00").getDay();
      (seaux[dow] = seaux[dow] || []).push(caParDate[d]);
    });
    const out: Record<number, { n: number; moyenne: number; sigma: number; pctBas: number; moy4: number }> = {};
    Object.entries(seaux).forEach(([dow, vals]) => {
      const n = vals.length;
      const moyenne = vals.reduce((a, b) => a + b, 0) / n;
      const variance = vals.reduce((a, b) => a + (b - moyenne) ** 2, 0) / Math.max(1, n - 1);
      // `dates` est trié par ordre croissant, donc les 4 dernières valeurs du
      // seau sont bien les 4 plus récentes : c'est la brique « tendance récente »,
      // celle qui a fait gagner le backtest (±189 € contre ±207 € sans elle).
      //
      // 🔴 MÉDIANE ET NON MOYENNE — corrigé le 30/11/2026, le gérant ayant vu que
      // la prévision du jeudi 03/12 (805 €) était trop haute. En cause : les quatre
      // derniers jeudis valaient 1 267, 662, 552 et 485 €. Le 05/11 à 1 267 € — la
      // meilleure semaine du mois — tenait à lui seul la moyenne à 741 € et masquait
      // une division par deux en trois semaines. La médiane donne 607 €.
      // Testée en aveugle sur 182 jours : ±221 € contre ±225 € pour la moyenne.
      // Le gain global est faible, mais elle supprime le cas qui fait vraiment mal —
      // une seule journée exceptionnelle qui tient la tendance d'un jour de semaine.
      const derniers = [...vals.slice(-4)].sort((a, b) => a - b);
      const m = derniers.length;
      const mediane = m === 0 ? 0
        : m % 2 ? derniers[(m - 1) / 2]
        : (derniers[m / 2 - 1] + derniers[m / 2]) / 2;
      out[Number(dow)] = {
        n,
        moyenne,
        sigma: Math.sqrt(variance),
        pctBas: (100 * vals.filter(v => v < 700).length) / n,
        moy4: mediane,
      };
    });
    return out;
  }, [caParDate]);

  /**
   * COEFFICIENT « APPROCHE DE NOËL » — mesuré le 29/11/2026 sur décembre 2025.
   *
   * 🔴 CE N'EST PAS LE MARCHÉ DE NOËL. J'avais d'abord annoncé au gérant que
   * Plaisirs d'Hiver valait « +16 points » à son ouverture. C'était FAUX : un
   * artefact de découpage (ma période « avant » contenait la semaine effondrée du
   * 17/11/2025 à 71 %). Le marché a ouvert le 28/11/2025 et la première semaine
   * pleine qui suit fait 86 %, soit MOINS que les semaines d'avant. Il n'y a aucune
   * marche d'escalier : il y a une montée progressive vers le 25 décembre.
   *
   * Semaine par semaine en 2025, en % de la norme du jour de semaine :
   *   01/12 → 86 %   08/12 → 107 %   15/12 → 125 %   22/12 → 132 %
   *
   * Les coefficients ci-dessous sont RELATIFS À LA MOYENNE DE DÉCEMBRE, pour se
   * multiplier proprement avec la brique saison (décembre ×1,13) sans la compter
   * deux fois. Contrôle : début décembre 1,13 × 0,743 = 0,84, et le réel 2025 du
   * 01-07/12 vaut 746 € contre 893 € de moyenne annuelle, soit 0,835. Ça tombe juste.
   *
   * ⚠️ UN SEUL DÉCEMBRE OBSERVÉ, 7 journées par tranche. L'amplitude est grande
   * (0,74 → 1,33) et la progression est monotone, ce qui rassure, mais le signe
   * comme la taille reposent sur une seule année.
   *
   * 🔴 DÉSACTIVÉE LE 29/11/2026, À LA DEMANDE DU GÉRANT. Il a trouvé les prévisions
   * du début décembre trop basses — le mercredi 02/12 tombait à 755 € contre 925 €
   * sans la brique — et a demandé de revenir à l'état précédent.
   *
   * ═══ RÉACTIVÉE LE 06/12/2026, MAIS À MOITIÉ SEULEMENT ═══
   *
   * Le gérant a demandé de la remettre. Les cinq tranches mesurées en 2025 étaient :
   *   1-7 déc 0,743 · 8-14 déc 0,922 · 15-21 déc 1,079 · 22-25 déc 1,325 · 26-31 déc 1,083
   *
   * 🔴 LES DEUX TRANCHES BASSES SONT RÉFUTÉES PAR 2026, et c'est mesuré, pas supposé.
   * La 1re semaine de décembre 2025 avait fait 746 €/jour contre 1 009 € de moyenne
   * du mois, soit 0,74 — d'où le coefficient. **Les six premiers jours de décembre
   * 2026 font 1 117 €/jour, soit 1,11 de cette même moyenne.** C'est l'inverse exact,
   * et ça s'est vu à l'écran : le samedi 05/12 et le dimanche 06/12 sont tous deux
   * sortis très au-dessus du prévu (+435 € le dimanche, 2,4 fois la fourchette).
   * Appliquer 0,743 cette semaine aurait dégradé le modèle immédiatement.
   *
   * 🔴 La partie HAUTE, elle, n'a jamais été contredite, et c'est la seule utile :
   * c'est elle qui dit de renforcer l'effectif la semaine du 22. Elle est donc la
   * seule réactivée. Avant le 15 décembre la brique reste NEUTRE (×1).
   *
   * ⚠️ Toujours UN SEUL décembre observé pour les tranches hautes, 7 journées
   * chacune. Le recalage sur deux années reste à faire début janvier 2027 — et la
   * vraie question y est maintenant tranchée pour le début du mois : les deux
   * décembres NE CONCORDENT PAS. Ne pas remettre 0,743 sans une troisième année.
   */
  const NOEL_TRANCHES: Array<[number, number, number, string]> = [
    // [jour début, jour fin, coefficient, libellé]
    [15, 21, 1.079, "approche de Noël"],
    [22, 25, 1.325, "veille de Noël"],
    [26, 31, 1.083, "entre Noël et Nouvel An"],
  ];

  function coefNoel(dateStr: string): { coef: number; nom: string } {
    if (dateStr.slice(5, 7) !== "12") return { coef: 1, nom: "" };
    const j = Number(dateStr.slice(8, 10));
    const t = NOEL_TRANCHES.find(([a, b]) => j >= a && j <= b);
    return t ? { coef: t[2], nom: t[3] } : { coef: 1, nom: "" };
  }

  /**
   * ═══ LE RAMADAN — la plus grosse brique du modèle. Mesuré le 30/11/2026. ═══
   *
   * Ramadan 2026 = 17/02 → 19/03. Effet mesuré sur les 486 jours de `ventes`,
   * chaque journée rapportée à la moyenne annuelle de SON jour de semaine,
   * ouvertures tardives et `jours_speciaux` écartés. Il s'AGGRAVE en avançant :
   *
   *   Ramadan j1-10  →  69 % d'une journée normale  (8 j, ±13)
   *   Ramadan j11-20 →  60 %                        (8 j, ±6)
   *   Ramadan j21-fin→  45 %  ~ −500 €/jour         (8 j, ±4)
   *   Aïd et après   →  94 %  (pas de rebond de compensation)
   *
   * 🔴 POURQUOI CETTE BRIQUE EXISTE ALORS QUE LA SAISON NE SUFFIT PAS :
   * le Ramadan avance d'~11 jours par an, donc un coefficient MENSUEL ne peut
   * structurellement pas le capter, et le témoin à −364 jours met en face un
   * jour de Ramadan et un jour normal. C'est le seul facteur du dossier dans ce
   * cas. 2027 = 08/02 → 09/03, 2028 = 27/01 → 25/02.
   * ⚠️ Ce sont des projections astronomiques : en Belgique le Conseil Musulman
   * confirme après observation du croissant, ça peut bouger d'un jour.
   *
   * 🔴 ET POURQUOI ON NE CODE **PAS** LES CONGÉS SCOLAIRES, testé le 30/11 :
   * le congé de Toussaint 2026 (12 jours) a réalisé **99 %** de la prévision
   * sans aucune brique — il est déjà entièrement dans le coefficient d'octobre.
   * Règle générale : **on ne code que ce qui BOUGE d'une année sur l'autre.**
   *
   * 🔴 LE DOUBLE COMPTAGE, qui est le vrai piège ici : `saisonnalite` porte
   * février et mars en `annee_mesure` 2026, donc MESURÉS PENDANT LE RAMADAN.
   * Les deux mois sont encodés à 0,896 et 0,755 alors que leur niveau réel hors
   * Ramadan vaut **1,03 et 1,00** — « mars est le creux de l'année » est un
   * artefact du Ramadan, le vrai mois creux est janvier (0,81).
   * La brique renvoie donc **cible ÷ coefficient encodé**, ce qui (a) empêche
   * de compter le Ramadan deux fois, et (b) se neutralise TOUTE SEULE si
   * `saisonnalite` reçoit un jour une mesure de février/mars hors Ramadan.
   * ⚠️ Ne jamais remplacer ce rapport par un coefficient fixe.
   *
   * ⚠️ RÉSERVES, à garder : un SEUL Ramadan observé, et le niveau « propre » de
   * mars ne repose que sur 11 jours (20-31/03), qui sont juste après l'Aïd et
   * peuvent porter un rebond. Le premier vrai test est **février 2027**.
   * Cette brique n'a PAS pu être backtestée : `ventes` démarre au 01/08/2025,
   * donc la base glissante de 364 jours n'existe pas avant le 30/07/2026 et le
   * Ramadan 2026 est hors de toute fenêtre testable.
   */
  const RAMADAN: Array<[string, string]> = [
    ["2026-02-17", "2026-03-19"], // observé
    ["2027-02-08", "2027-03-09"], // projeté — à confirmer
    ["2028-01-27", "2028-02-25"], // projeté — à confirmer
  ];
  // Niveau réel du mois HORS Ramadan, en part d'une journée normale (mesuré).
  // Janvier n'y figure pas : encodé à 0,815 contre 0,81 mesuré, il est déjà juste.
  const NIVEAU_HORS_RAMADAN: Record<number, number> = { 2: 1.03, 3: 1.0 };

  function coefRamadan(dateStr: string, cSaison: number): { coef: number; nom: string } {
    if (!(cSaison > 0)) return { coef: 1, nom: "" };
    const per = RAMADAN.find(([a, b]) => dateStr >= a && dateStr <= b);
    if (per) {
      const j = Math.round((Date.parse(dateStr + "T12:00:00") - Date.parse(per[0] + "T12:00:00")) / 86400000) + 1;
      const cible = j <= 10 ? 0.69 : j <= 20 ? 0.6 : 0.45;
      return { coef: cible / cSaison, nom: `Ramadan (jour ${j})` };
    }
    // Hors Ramadan : on remet février et mars à leur niveau réel. Pas de
    // libellé — c'est une correction du coefficient de saison, pas un facteur
    // du jour ; previsionJour() nomme la saison depuis le PRODUIT des deux.
    const propre = NIVEAU_HORS_RAMADAN[Number(dateStr.slice(5, 7))];
    return propre ? { coef: propre / cSaison, nom: "" } : { coef: 1, nom: "" };
  }

  /**
   * Les cinq briques multiplicatives du modèle, sans la météo, sans le témoin et
   * sans le témoin. Elle était partagée avec l'effet de traîne, retiré depuis ;
   * elle reste isolée ici parce que c'est le cœur multiplicatif du modèle et que
   * l'avoir à part rend les briques lisibles une par une.
   */
  function baseAttendue(dateStr: string) {
    const dow = new Date(dateStr + "T12:00:00").getDay();
    const st = statsJourSemaine?.[dow] || null;
    let valeur: number | null = st ? st.moyenne : null;

    // Tendance récente, bornée à ±30 % pour qu'un incident isolé (la manif du
    // 23/11 à 307 € un lundi) ne déforme pas tous les lundis pendant un mois.
    let cTend = 1;
    if (st && st.moyenne > 0 && st.moy4 > 0) cTend = Math.min(1.3, Math.max(0.7, st.moy4 / st.moyenne));

    // Saison du mois : la base est une moyenne sur 365 jours, donc sans saison.
    let cSaison = 1;
    if (saisonnalite && saisonnalite.length === 12) {
      const jm = (mo: number) => new Date(2026, mo, 0).getDate();
      const tot = saisonnalite.reduce((s: number, x: any) => s + Number(x.ca_jour_bornes) * jm(x.mois), 0);
      const jours = saisonnalite.reduce((s: number, x: any) => s + jm(x.mois), 0);
      const annuel = tot / jours;
      const cur = saisonnalite.find((x: any) => Number(x.mois) === Number(dateStr.slice(5, 7)));
      if (cur && annuel > 0) cSaison = Number(cur.ca_jour_bornes) / annuel;
    }

    // Cycle de paie — le creux est AVANT que les salaires tombent, pas après.
    const jm2 = Number(dateStr.slice(8, 10));
    const cPaie = jm2 <= 5 ? 1.065 : jm2 <= 10 ? 1.033 : jm2 <= 15 ? 0.912
      : jm2 <= 20 ? 0.980 : jm2 <= 25 ? 0.928 : 1.074;

    // Ramadan : s'applique APRÈS la saison et se calcule à partir d'elle, pour
    // ne pas compter deux fois ce que février/mars portent déjà. Voir coefRamadan().
    const ram = coefRamadan(dateStr, cSaison);

    const n = coefNoel(dateStr);
    if (valeur !== null) valeur = valeur * cTend * cSaison * cPaie * ram.coef * n.coef;
    return { valeur, cTend, cSaison, cPaie, cRam: ram.coef, ramNom: ram.nom, cNoel: n.coef, noelNom: n.nom };
  }

  /**
   * EFFET DE TRAÎNE : ce que les jours précédents disent du jour demandé.
   *
   * Mesuré le 29/11/2026 sur 420 jours : l'écart d'une journée à sa norme est
   * corrélé à **0,51** avec celui de la veille et **0,35** avec l'avant-veille.
   * Si hier a fait +20 % au-dessus de sa norme, aujourd'hui tend à faire +10 %.
   *
   * 💡 Son intérêt n'est pas le gain brut (~−15 % d'erreur) mais le fait qu'il
   * capte CE QU'ON N'A PAS IDENTIFIÉ : vague de froid, chantier dans la rue,
   * concurrent, Ramadan, approche de Noël… tout ce qui dure plus d'un jour laisse
   * sa trace dans la veille sans qu'on ait à nommer la cause.
   *
   * ⚠️ Il a été RETIRÉ puis REMIS le 29/11/2026. Le gérant l'avait fait enlever en
   * pensant qu'il faisait baisser les prévisions de début décembre — c'était en
   * fait la brique « approche de Noël », ajoutée dans le même déploiement et
   * désactivée depuis. La traîne, elle, ne touche que le jour même et le lendemain.
   *
   * Renvoie null dès qu'une condition n'est pas remplie : mieux vaut pas de
   * correction qu'une correction fondée sur une journée aberrante.
   */
  function traine(dateStr: string): { coef: number } | null {
    const res = (decalage: number): number | null => {
      const d = new Date(dateStr + "T12:00:00");
      d.setDate(d.getDate() - decalage);
      const k = isoLocal(d);
      const reel = caParDate[k];
      if (!reel) return null;
      // 🔴 Un jour à incident (manif du 23/11 à 307 €) ne doit JAMAIS servir
      //    d'entrée : la traîne répéterait l'incident le lendemain.
      if (joursSpeciaux.some((j: any) => String(j.date) === k)) return null;
      const attendu = baseAttendue(k).valeur;
      if (!attendu || attendu <= 0) return null;
      return reel / attendu - 1;
    };
    const r1 = res(1);
    if (r1 === null) return null;         // sans la veille, pas de traîne
    const r2 = res(2);
    // ⚠️ Poids VOLONTAIREMENT plus faibles que la théorie (la régression AR(2)
    //    donnerait 0,45 et 0,12) : la corrélation a été mesurée contre une simple
    //    moyenne glissante, alors qu'ici la base est déjà corrigée de la saison et
    //    du cycle de paie. Reprendre l'autocorrélation en entier compterait deux
    //    fois. Ne pas « corriger » ces poids vers la théorie.
    const brut = 0.30 * r1 + (r2 !== null ? 0.10 * r2 : 0);
    // Garde-fou : une correction de plus de ±20 % viendrait forcément d'une
    // journée aberrante qu'on n'a pas su écarter.
    return { coef: 1 + Math.max(-0.2, Math.min(0.2, brut)) };
  }

  /** Tout ce que l'écran affiche pour une journée. Aucun CA prédit. */
  function previsionJour(dateStr: string) {
    const dow = new Date(dateStr + "T12:00:00").getDay();
    const st = statsJourSemaine?.[dow] || null;

    // Témoin : la même date l'année passée, décalée de 364 jours pour tomber sur
    // le même jour de semaine. Indicatif seulement (voir la règle 2 ci-dessus).
    const t = new Date(dateStr + "T12:00:00");
    t.setDate(t.getDate() - 364);
    const temoinDate = isoLocal(t);
    const temoin = caParDate[temoinDate] ?? null;

    const evenements = joursSpeciaux.filter((j: any) => String(j.date) === dateStr);
    const m = meteo[dateStr] || null;

    // 🟡 MÉTÉO DURE — hypothèse du gérant (29/11/2026) : il fait moins de monde
    // Rue Neuve quand il fait TROP FROID comme quand il fait TROP CHAUD, parce
    // que le flux piéton d'une rue commerçante tombe aux deux extrêmes.
    //
    // ⚠️ LES TROIS SEUILS SONT DES HYPOTHÈSES, PAS DES MESURES. L'effet de la
    // météo ordinaire n'a jamais pu être chiffré : `archive-api.open-meteo.com`
    // est injoignable depuis les sessions Claude (échec DNS), donc il n'existe
    // aucune série météo passée à croiser avec `ventes`. C'est précisément ce
    // que `meteo_jour` construit à partir d'aujourd'hui.
    //
    // Les deux seuls points d'appui réels, tous deux à l'extrême :
    //  · tempête Austen du 23/10/2026 (alerte orange vent) : −604 € sur la journée ;
    //  · froid record du 22-28/11/2026 (le plus froid depuis 1998) : −31 % sur
    //    la semaine, mais mêlé à la manif du 23/11, donc non imputable au seul froid.
    // Rien du tout sur la chaleur : Bruxelles dépasse rarement 28 °C, et les
    // mois les plus chauds (juillet, août 2026) sont les MEILLEURS de l'année —
    // ce qui, en l'état, va plutôt CONTRE la moitié « trop chaud » de l'hypothèse.
    const pluie = m ? (m.pluie ?? 0) : 0;
    const tmax = m && typeof m.tmax === "number" ? m.tmax : null;

    // 🔴 SEUILS RECALÉS SUR MESURE le 29/11/2026, après avoir enfin obtenu
    // l'historique météo réel (223 jours, station d'Uccle, via Meteostat).
    // Méthode : CA du jour rapporté à la moyenne du MÊME mois ET du MÊME jour de
    // semaine — ce qui retire la saison et le jour de semaine — ouvertures
    // tardives écartées. Résultats, en % d'une journée normale :
    //
    //   tmax ≤ 0 °C   3 j → 102 %      pluie 0 mm      103 j → 102 %
    //   tmax 0-5 °C  19 j → 104 %      pluie 0-2 mm     45 j →  97 %
    //   tmax 5-10    44 j → 102 %      pluie 2-5 mm     31 j → 106 %
    //   tmax 20-25   27 j → 108 %      pluie 5-10 mm    20 j →  85 %  ← net
    //   tmax 30+      4 j →  86 %      pluie 10 mm+      7 j →  86 %
    //
    // 🔴 LE FROID N'A AUCUN EFFET : 22 journées sous 5 °C font 102-104 % de la
    // normale. L'hypothèse « s'il fait froid il y a moins de monde » est donc
    // RÉFUTÉE, pas seulement non démontrée. Le drapeau froid a été SUPPRIMÉ.
    // Ne pas le réintroduire sans une mesure qui le justifie.
    const froid = false;

    // Chaleur : 30 °C et plus à Uccle → 86 %, cohérent avec la canicule de juin
    // (−500 €/jour au pic du 26/06). ⚠️ Uccle est 1 à 2 °C plus FROID que la Rue
    // Neuve (îlot de chaleur), donc 30 °C à Uccle ≈ 31-32 °C ici — et la tranche
    // 25-30 d'Uccle ne montre rien (99 %). Le seuil est donc porté de 28 à 30 °C
    // côté Rue Neuve, pour ne pas alerter sur des journées qui ne baissent pas.
    const chaud = tmax !== null && tmax >= 30;

    // Pluie : seuil ABAISSÉ de 8 à 5 mm. C'est le facteur météo le mieux établi
    // des trois — 20 journées à 5-10 mm font 85 % de la normale, soit ~−145 €,
    // et l'erreur type n'est que de 5 points (3 σ). En dessous de 5 mm, rien.
    const meteoDure = !!m && (pluie >= 5 || chaud);

    // ═══ BEAU TEMPS D'HIVER — ajouté le 30/11/2026 ═══
    //
    // 🔴 TROUVÉ PAR LE GÉRANT : « il a fait beau aujourd'hui, sans pluie, et ça
    // c'est toujours favorable ». Il avait raison, et le modèle n'avait AUCUNE
    // brique de beau temps : il ne savait que pénaliser, jamais récompenser.
    //
    // ⚠️ Ce que j'avais mesuré le matin même — « une journée sèche vaut 102 %,
    // donc presque rien » — était une ERREUR DE MAILLE : sur l'année entière,
    // l'été écrase la moyenne, le soleil y étant la norme. Restreint aux mois
    // d'OCTOBRE à FÉVRIER (195 jours), le signal apparaît :
    //
    //   sec ET lumineux (soleil ≥ 2 h)   109 j → 106 %  ±2   ← 3 σ
    //   sec mais GRIS   (soleil < 2 h)    26 j →  97 %  ±5
    //   pluie ≥ 2 mm                      42 j →  98 %  ±4
    //   pluie + gris                      18 j →  73 %  ±5
    //
    // 🔴 CE N'EST PAS L'ABSENCE DE PLUIE, C'EST LA LUMIÈRE. Une journée sèche
    // mais grise ne vaut rien (97 %), une journée pluvieuse mais lumineuse non
    // plus (98 %). Ne pas transformer cette brique en « pas de pluie = bonus ».
    //
    // ✅ VALIDÉE HORS ÉCHANTILLON, contrairement à la brique chaleur jetée le
    // même jour : ajustée sur oct 25-fév 26 (76 j → 105 %), elle tient sur
    // oct-nov 26 (33 j → 109 %).
    //
    // 🔴 MAIS LE COEFFICIENT RETENU EST 1,02, PAS 1,05 — et c'est délibéré.
    // Backtest en aveugle sur les 35 journées « sèches et lumineuses » de la
    // fenêtre de test : elles réalisent **101 %** de ce que le modèle prévoit
    // DÉJÀ sans aucune brique météo. L'effet BRUT vaut 5 à 9 %, mais la médiane
    // des 4 derniers mêmes jours et l'effet de traîne en captent presque tout —
    // quand il fait beau plusieurs jours de suite, la veille le dit déjà. Ce qui
    // reste EN PLUS du modèle ne vaut que ~1 %. Mettre 1,05 ferait sur-prédire
    // ces journées de 4 points.
    // C'est la même leçon que le piège de la renormalisation météo du 30/11 :
    // **un effet réel mesuré en brut n'est pas ce qu'il AJOUTE à un modèle déjà
    // bon.** Toujours backtester une brique avant de choisir son coefficient.
    // Gain réel mesuré : 181 € → 179 € d'erreur sur ces journées, 0 sur le mois.
    // La vraie valeur de la brique est donc le LIBELLÉ affiché, pas le chiffre :
    // il évite d'oublier un facteur favorable en lisant l'écran.
    //
    // ⚠️ L'asymétrie reste écrasante et c'est elle qui compte pour l'effectif :
    // +50 € quand il fait beau, −230 € quand il pleut sous un ciel gris.
    const moisHiver = [10, 11, 12, 1, 2].includes(Number(dateStr.slice(5, 7)));
    const soleil = m && typeof m.soleil === "number" ? m.soleil : null;
    const beauTemps = moisHiver && soleil !== null && soleil >= 2 && pluie < 2;

    // ───────────────────────────────────────────────────────────────────────
    // ESTIMATION : les facteurs actifs du jour, combinés (demande du gérant,
    // 29/11/2026). Elle sert UNIQUEMENT à signaler les journées sous 750 € —
    // le montant n'est jamais affiché, parce que l'erreur journalière du
    // meilleur modèle est de ±178 € (30 % des jours seulement à ±100 € près).
    //
    // 🔴 POURQUOI UNE LISTE DE FACTEURS ET PAS UN CHIFFRE À L'ÉCRAN : en
    // estimant le dimanche 29/11 de tête, j'avais oublié deux facteurs sur dix
    // (le cycle de paie et l'absence d'ouverture avancée). C'est cet oubli qui
    // a motivé la liste : elle existe pour qu'aucun facteur ne passe à la
    // trappe, pas pour annoncer un CA.
    //
    // Pondérations issues du backtest en aveugle du 29/11 sur 122 jours :
    // jour de semaine + tendance récente + 25 % de témoin = ±178 €, le meilleur
    // des cinq modèles testés. Le témoin SEUL fait ±236 €, soit pire que de
    // savoir simplement quel jour on est (±207 €) : d'où les 25 % et pas plus.
    const facteurs: { nom: string; sens: "+" | "-" | "0" }[] = [];

    // Briques 1 à 5 : jour de semaine × tendance × saison × paie × Noël.
    // Le calcul vit dans `baseAttendue()` : c'est le cœur multiplicatif du modèle.
    const b = baseAttendue(dateStr);
    let estim: number | null = b.valeur;

    // 🔴 SEUILS ABAISSÉS À 0,95 / 1,05 le 30/11/2026. Ils étaient à 0,93 / 1,07, et
    //    le jeudi 03/12 sortait à un ratio de 0,938 : l'écran n'affichait donc PAS
    //    « jeudis récents en baisse » alors que les jeudis avaient été divisés par
    //    deux en trois semaines. Un facteur qui pèse 5 % mérite d'être nommé, et
    //    0,95 / 1,05 est le seuil déjà utilisé par les briques saison et paie.
    if (b.cTend <= 0.95) facteurs.push({ nom: `${jourNomCourt(dow)}s récents en baisse`, sens: "-" });
    else if (b.cTend >= 1.05) facteurs.push({ nom: `${jourNomCourt(dow)}s récents en hausse`, sens: "+" });
    // 🔴 La saison se nomme depuis le PRODUIT saison × Ramadan, jamais depuis
    //    cSaison seul : en mars, cSaison vaut 0,755 et l'écran afficherait
    //    « mois creux » alors que mars hors Ramadan est un mois NORMAL — le 0,755
    //    n'est que l'empreinte du Ramadan 2026. Voir coefRamadan().
    //    Pendant le Ramadan, cRam est très bas et porte son propre libellé, donc
    //    on ne le fait pas aussi parler par la saison.
    if (b.ramNom) {
      // Pendant le Ramadan, lui seul est nommé : le « mois creux » qu'afficherait
      // cSaison (0,896 en février) est la même cause comptée deux fois à l'écran.
      facteurs.push({ nom: b.ramNom, sens: "-" });
    } else {
      const cSaisonEff = b.cSaison * b.cRam;
      if (cSaisonEff <= 0.95) facteurs.push({ nom: "mois creux", sens: "-" });
      else if (cSaisonEff >= 1.05) facteurs.push({ nom: "mois chargé", sens: "+" });
    }
    if (b.cNoel <= 0.95) facteurs.push({ nom: b.noelNom, sens: "-" });
    else if (b.cNoel >= 1.05) facteurs.push({ nom: b.noelNom, sens: "+" });

    const jourDuMois = Number(dateStr.slice(8, 10));
    const coefPaie = b.cPaie;
    if (estim !== null) {
      if (coefPaie <= 0.95) facteurs.push({ nom: `tranche de paie du ${jourDuMois <= 15 ? "11-15" : "21-25"}`, sens: "-" });
      else if (coefPaie >= 1.05) facteurs.push({ nom: "tranche de paie favorable", sens: "+" });
    }

    // 5. Météo : seul le malus mesuré est appliqué (pluie ≥ 5 mm ou ≥ 30 °C).
    //    Le froid est RÉFUTÉ et n'entre pas dans le calcul.
    if (estim !== null && meteoDure) {
      estim *= 0.85;
      facteurs.push({ nom: chaud ? `chaleur ${Math.round(tmax!)}°` : `pluie ${pluie.toFixed(0)} mm`, sens: "-" });
    } else if (estim !== null && beauTemps) {
      // Le seul BONUS météo du modèle. Exclusif du malus : une journée ne peut
      // pas être à la fois « pluie ≥ 5 mm » et « sec et lumineux ».
      // 1,02 et non 1,05 : voir la mesure du backtest plus haut.
      estim *= 1.02;
      facteurs.push({ nom: `sec et lumineux (${soleil!.toFixed(0)} h de soleil)`, sens: "+" });
    }

    // 6. Effet de traîne : ce que la veille et l'avant-veille disent du jour.
    //    Voir `traine()` pour la mesure, les poids et les garde-fous.
    const tr = traine(dateStr);
    if (estim !== null && tr) {
      estim *= tr.coef;
      if (tr.coef <= 0.95) facteurs.push({ nom: "jours précédents en dessous", sens: "-" });
      else if (tr.coef >= 1.05) facteurs.push({ nom: "jours précédents au-dessus", sens: "+" });
    }

    // 7. Témoin de l'an passé, à 25 % et jamais plus.
    if (estim !== null && temoin !== null) estim = 0.75 * estim + 0.25 * temoin;

    // 8. Un événement annoncé coûte −478 € en moyenne, 5 fois sur 5 dans le même
    //    sens. C'est de très loin le plus gros facteur de la liste.
    if (estim !== null && evenements.length) {
      estim -= 478;
      facteurs.push({ nom: "événement annoncé", sens: "-" });
    }
    if (st && facteurs.length === 0) facteurs.push({ nom: "aucun facteur particulier", sens: "0" });

    let niveau: "vert" | "orange" | "rouge" = "vert";
    let raison = "Journée normalement au-dessus de 700 €";
    if (st && st.pctBas >= 60) {
      niveau = "rouge";
      raison = `${Math.round(st.pctBas)} % des ${st.n} derniers ${jourNomCourt(dow)}s sont sous 700 €`;
    } else if (st && st.pctBas >= 30) {
      niveau = "orange";
      raison = `${Math.round(st.pctBas)} % des ${st.n} derniers ${jourNomCourt(dow)}s sont sous 700 €`;
    }
    // Un événement annoncé prime sur la statistique : c'est la seule information
    // vraiment nouvelle de l'écran, le reste est structurel et connu d'avance.
    if (evenements.length) {
      niveau = "rouge";
      raison = evenements.map((e: any) => e.motif).join(" · ");
    } else if (meteoDure && niveau === "vert") {
      niveau = "orange";
      raison = chaud ? `Forte chaleur annoncée (${Math.round(tmax!)}°) — environ −15 % de passage`
        : `Pluie annoncée (${pluie.toFixed(0)} mm) — environ −15 % de passage`;
    }
    return { niveau, raison, st, temoin, temoinDate, meteo: m, evenements, estim, facteurs };
  }

  function jourNomCourt(dow: number) {
    return ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"][dow];
  }
  /** Les trois personnes du cycle fixe, déduites du cycle lui-même. */
  const GERANTS_FIXES = Array.from(new Set(CYCLE.flatMap(sem => Object.values(sem).flat())))
    .sort((a, b) => String(a).localeCompare(String(b), "fr"));

  /**
   * Tous les remplacements, quelle que soit la table d'origine :
   * `horaires` (encodés par un admin) et `heures_jours` (heures déclarées par
   * la personne, à qui Abdel a ensuite attribué un remplacé).
   */
  function tousRemplacements() {
    return [
      ...horaires
        .filter(h => h.est_remplacement && h.remplace_nom)
        .map(h => ({ id: "h" + h.id, date: normalizeDate(h.date), remplace: h.remplace_nom, par: h.employe_nom })),
      ...heuresJours
        .filter((h: any) => h.remplace_nom)
        .map((h: any) => ({ id: "j" + h.id, date: h.date, remplace: h.remplace_nom, par: h.employe_nom })),
    ].sort((a, b) => b.date.localeCompare(a.date));
  }

  /** Les personnes prévues au planning ce jour-là (cycle + horaires encodés). */
  function prevusDuJour(dateStr) {
    const encodes = horaires
      .filter(h => normalizeDate(h.date) === dateStr && !h.est_remplacement)
      .map(h => h.employe_nom);
    return Array.from(new Set([...getAutoEmployes(dateStr), ...encodes].filter(Boolean)));
  }
  /** Qui a déclaré avoir travaillé ce jour-là (table heures_jours). */
  function declarantsDuJour(dateStr) {
    return heuresJours.filter((h: any) => h.date === dateStr);
  }
  /** Qui est noté comme remplacé ce jour-là, quelle que soit la source. */
  function remplacesDuJour(dateStr) {
    return [
      ...horaires.filter(h => normalizeDate(h.date) === dateStr && h.est_remplacement && h.remplace_nom).map(h => h.remplace_nom),
      ...declarantsDuJour(dateStr).filter((h: any) => h.remplace_nom).map((h: any) => h.remplace_nom),
    ];
  }
  /**
   * Effectif réel : les prévus, plus ceux qui ont déclaré sans être prévus,
   * moins ceux qu'on a notés comme remplacés. Tant que le remplacement n'est
   * pas désigné, la journée compte une personne de trop — c'est le signal.
   */
  function equipeDuJour(dateStr) {
    const remplaces = remplacesDuJour(dateStr);
    const tous = Array.from(new Set([
      ...prevusDuJour(dateStr),
      // 0 h notées = « je ne viens pas » : la personne ne compte pas dans l'effectif.
      ...declarantsDuJour(dateStr).filter((h: any) => parseFloat(h.heures) > 0).map((h: any) => h.employe_nom),
    ].filter(Boolean)));
    return tous.filter(n => !remplaces.includes(n));
  }
  /** Négatif = il manque du monde, positif = quelqu'un est en trop. */
  function ecartEffectif(dateStr) {
    return equipeDuJour(dateStr).length - effectifCible(dateStr);
  }

  function getAutoHoraire(dateStr) {
    if (!dateStr) return { debut: "11:30", fin: "20:30" };
    const planDay = getPlanDay(dateStr);
    return HORAIRES_JOUR[planDay] || { debut: "11:30", fin: "20:30" };
  }

  // ── COMMANDES EN DIRECT (webhook EasyOrder) ────────────────
  // Good Deal, Bubble Dogs et leurs XL. Les libellés bougent d'une saison à l'autre
  // (« MENU ETUDIANT » avant le renommage du 21/07/2026), d'où la reconnaissance large.
  const estMenu = (nom?: string | null) =>
    !!nom && /MENU|GOOD ?DEAL|GOODEAL|BUBBLE ?DOG|ETUDIANT/i.test(nom);
  // Un « plat » = corndog, menu ou signature. Une commande qui n'en contient aucun est
  // un passage rapide (une canette, des frites) : ~2 % des commandes, ticket ~5 €.
  // Le gérant a demandé le 19/09 de les exclure du ticket moyen, elles ne sont pas
  // représentatives. Elles restent comptées dans le CA et le nombre de commandes.
  const estPlat = (nom?: string | null) =>
    !!nom && /CORNDOG|MENU|GOOD ?DEAL|GOODEAL|BUBBLE ?DOG|ETUDIANT|SAITAMA|ACE|SUISSE|SEKAI/i.test(nom);

  const [directCmds, setDirectCmds] = useState<any[]>([]);
  const [directLignes, setDirectLignes] = useState<any[]>([]);
  const [directCaJour, setDirectCaJour] = useState(0);
  const [directCmdJour, setDirectCmdJour] = useState(0);
  const [directMenusJour, setDirectMenusJour] = useState(0);
  const [directTicketJour, setDirectTicketJour] = useState<number | null>(null);
  // « Reçues » du jour, compté sur TOUTE la journée et non sur les 60 commandes
  // affichées. Au-delà de 60 commandes — soit tous les jours — la liste ne porte
  // plus la journée entière, et les deux totaux divergeaient alors qu'ils sont là
  // pour se contrôler l'un l'autre (un écart doit signifier que le miroir est cassé).
  const [directRecuCaJour, setDirectRecuCaJour] = useState(0);
  const [directRecuCmdJour, setDirectRecuCmdJour] = useState(0);
  const [directPlatsJour, setDirectPlatsJour] = useState(0);
  const [directLoading, setDirectLoading] = useState(false);
  const [directMaj, setDirectMaj] = useState<Date | null>(null);
  const [courbe, setCourbe] = useState<Record<number, Record<number, { part: number; sd: number; n: number }>> | null>(null);

  /**
   * NOWCAST — estimation de fin de journée à partir de ce qui est DÉJÀ encaissé.
   *
   * Principe : une journée se remplit toujours à peu près dans le même ordre. Si un
   * mercredi fait 53 % de son CA avant 16h et qu'il est 16h avec 480 € en caisse, la
   * journée finira vers 480 / 0,53 = 905 €.
   *
   * 🔴 CE N'EST PAS UNE PRÉVISION, C'EST UNE EXTRAPOLATION. Tous les facteurs du jour
   * (météo, manif, cycle de paie…) sont déjà CONTENUS dans les 480 € — mais un incident
   * survenant APRÈS l'heure de lecture ne l'est pas. C'est exactement ce qui s'est passé
   * le dimanche 29/11/2026 : estimation ~520 €, réel 416 €, parce que la journée s'est
   * arrêtée à 19h15 au lieu de tenir jusqu'à 20h.
   *
   * Précision mesurée sur 73 jours : ±121 € à 16h, ±70 € à 18h, contre ±178 € pour la
   * prévision faite la veille.
   *
   * La fourchette n'est PAS un pourcentage arbitraire : elle vient de l'écart-type réel
   * de la part horaire pour ce jour de semaine. Le samedi à 16h est presque une horloge
   * (±4 points), le dimanche est le plus incertain (±12 points) — et la fourchette
   * affichée le dit toute seule.
   */
  function nowcast(): { estim: number; bas: number; haut: number; part: number; n: number } | null {
    if (!courbe || !directCaJour) return null;
    const now = new Date();
    const h = now.getHours(), m = now.getMinutes();
    const parJour = courbe[now.getDay()];
    if (!parJour) return null;
    const a = parJour[h], b = parJour[h + 1];
    if (!a || !b) return null;                      // hors des heures couvertes
    // Interpolation linéaire entre l'heure pleine et la suivante.
    const f = m / 60;
    const part = a.part + (b.part - a.part) * f;
    const sd = a.sd + (b.sd - a.sd) * f;
    // En dessous de 25 % de la journée, l'extrapolation multiplie tout par 4 et plus :
    // le résultat n'a plus de sens, on n'affiche rien. Au-delà de 97 %, plus rien à dire.
    if (part < 0.25 || part > 0.97) return null;
    if (a.n < 5) return null;                       // pas assez de journées mesurées
    const estim = directCaJour / part;
    return {
      estim,
      bas: directCaJour / Math.min(0.999, part + sd),
      haut: directCaJour / Math.max(0.05, part - sd),
      part, n: a.n,
    };
  }

  /** Le chiffre du jour aux bornes, depuis `ventes`, la table de référence. */
  async function chargerJour() {
    const jour = getTodayDateStr();
    const rv = await fetch(`${SUPABASE_URL}/rest/v1/ventes?select=prix,date_commande,source_id&date_commande=gte.${jour}T00:00:00&date_commande=lte.${jour}T23:59:59`, { headers: HEADERS });
    if (!rv.ok) throw new Error("ventes du jour");
    const v = await rv.json();
    setDirectCaJour(v.reduce((t: number, x: any) => t + (parseFloat(x.prix) || 0), 0));
    setDirectCmdJour(v.length);
    setPremiereCmd(v.length ? new Date(Math.min(...v.map((x: any) => dateVente(x).getTime()))) : null);
    setJourCharge(true);
    // La courbe ne bouge pas d'une heure à l'autre : on ne la charge qu'une fois.
    // Un échec est silencieux — le nowcast disparaît, l'écran reste utilisable.
    if (!courbe) { try { setCourbe(await fetchCourbeJournee()); } catch { /* sans nowcast */ } }
  }

  /**
   * La fenêtre du cumul : du 1er du mois à HIER, ou à AUJOURD'HUI dès que le CA
   * du soir est noté (c'est lui qui clôture la journée ; avant, elle n'est pas
   * finie et fausserait l'écart), et la même fenêtre 364 jours plus tôt. 364 = 52 semaines, donc les
   * deux fenêtres portent exactement les mêmes jours de semaine (règle du 21/11).
   * Le 1er du mois, il n'y a encore rien : on montre le mois précédent entier.
   */
  function fenetreCumul() {
    const auj = new Date(); auj.setHours(12, 0, 0, 0);
    const fin = new Date(auj); if (caDeclare[isoLocal(auj)] == null) fin.setDate(auj.getDate() - 1);
    const debut = new Date(fin.getFullYear(), fin.getMonth(), 1, 12);
    const recule = (d: Date) => { const x = new Date(d); x.setDate(d.getDate() - 364); return x; };
    // Les 7 derniers jours complets débordent sur le mois précédent en début de mois.
    const debut7 = new Date(fin); debut7.setDate(fin.getDate() - 6);
    // Ce qu'on LIT ne dépend pas de la saisie : toujours jusqu'à aujourd'hui, pour
    // que l'écran bascule à l'instant où le CA est noté, sans rechargement.
    const hier = new Date(auj); hier.setDate(auj.getDate() - 1);
    const mois = new Date(hier.getFullYear(), hier.getMonth(), 1, 12);
    const sem = new Date(auj); sem.setDate(auj.getDate() - 7);
    const debutLu = sem < mois ? sem : mois;
    return { finLuAvant: recule(auj), debut, fin, debutAvant: recule(debut), finAvant: recule(fin), debut7, debutLu, debutLuAvant: recule(debutLu), recule };
  }

  /** Tout ce que montre l'Accueil. Chaque bloc échoue seul : un réseau instable
   *  masque une carte, jamais l'écran. */
  async function loadAccueil() {
    const f = fenetreCumul();
    const c0 = debutCycle(new Date());
    const c1 = new Date(c0.getFullYear(), c0.getMonth() + 1, 11);
    const ok = <T,>(p: Promise<T>, apply: (v: T) => void) => p.then(apply).catch(() => { /* la carte reste masquée */ });
    await Promise.allSettled([
      ok(chargerJour(), () => {}),
      ok(fetchCaJourDeclare(), setCaDeclare),
      ok(fetchJoursSpeciaux(), setJoursSpeciaux),
      canSeeCagnotte ? ok(fetchCagnotte(), l => { setCagnotte(l); setCagSoirPret(true); }) : Promise.resolve(),
      ok(Promise.all([fetchDettes(), fetchCharges(), fetchRappels()]), ([d, c, r]) => { setDettes(d); setCharges(c); setRappels(r); }),
      ok(Promise.all([fetchCoches(isoLocal(c0)), fetchCoches(isoLocal(c1))]), ([x, y]) => setCochesAccueil([...x, ...y])),
      ok(Promise.all([fetchBornesParJour(isoLocal(f.debutLu), getTodayDateStr()), fetchBornesParJour(isoLocal(f.debutLuAvant), isoLocal(f.finLuAvant))]),
        ([cette, avant]) => setBornesMois({ cette, avant })),
      ok(fetchHeuresJours("rue-neuve"), () => {}),
    ]);
  }

  async function enregistrerCaSoir(date: string) {
    const total = parseFloat(caSoirMontant.replace(/\s/g, "").replace(",", "."));
    if (!Number.isFinite(total) || total < 0) { flash("❌ Montant invalide"); return; }
    setCaSoirEnvoi(true);
    try {
      await upsertCaJour(date, total, caDeclare[date] == null ? `Saisi dans l'app par ${currentUser?.prenom}` : undefined);
      setCaDeclare(p => ({ ...p, [date]: total }));
      setCaSoirMontant(""); setCaSoirDate("");
      flash("✅ CA enregistré");
      loadAccueil();
    } catch { flash("❌ Pas enregistré, réessaie"); }
    finally { setCaSoirEnvoi(false); }
  }

  // L'Accueil se rafraîchit à l'ouverture, au retour au premier plan, et le
  // chiffre du jour toutes les minutes.
  useEffect(() => {
    if (page !== "accueil" || !currentUser || currentUser.role === "tablette") return;
    rpc("fidelite_reglages_lire", {}).then(x => setFideliteActive(!!x?.actif)).catch(() => { /* la carte reste masquée */ });
    if (!isAdmin) {
      const charger = () => { if (!document.hidden) { fetchHeuresJours("rue-neuve"); rafraichirMonCompte(); } };
      charger();
      document.addEventListener("visibilitychange", charger);
      return () => document.removeEventListener("visibilitychange", charger);
    }
    loadAccueil();
    const t = setInterval(() => { if (!document.hidden) chargerJour().catch(() => {}); }, 60000);
    const visible = () => { if (!document.hidden) loadAccueil(); };
    document.addEventListener("visibilitychange", visible);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", visible); };
  }, [page, currentUser?.id]);

  // Amène l'onglet actif dans la partie visible d'une rangée qui défile.
  useEffect(() => {
    document.querySelector('[data-actif="1"]')?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [page, financesView, resumeSection, horaireView]);

  /**
   * Le SEUL chemin pour changer d'écran : il porte aussi les chargements. Avant,
   * chaque bouton recopiait les siens, et un raccourci oubliait une requête.
   */
  function allerA(dest: string, vue?: string, section?: string) {
    const admin = () => { if (isAdmin && !allUsers.length) loadUsers(); };
    window.scrollTo(0, 0);
    if (dest === "accueil" && restaurant?.id !== RESTAURANTS[0].id) { setRestaurant(RESTAURANTS[0]); setActiveStore(null); loadData(RESTAURANTS[0]); }
    if (dest === "stock") { setShowAlerts(vue === "alertes"); setActiveStore(null); setEditingId(null); setAddMode(false); if (vue === "manquants") setStockTab("manquants"); }
    if (dest === "horaires") {
      if (vue === "fermeture") { setPage("fermetures"); loadFermetureHistorique(); loadFermetureData(); return; }
      const v = vue || horaireView;
      setHoraireView(v);
      if (!horaires.length) fetchHoraires(horaireRestaurant);
      fetchHeuresJours(horaireRestaurant);
      admin();
      if (v === "suivi") loadAmendes();
      if (v === "events") loadEventWorkers();
      if (v === "week") {
        if (!ventes.length) loadVentes();
        // La météo est un bonus : ni son absence ni son archivage ne cassent l'écran.
        fetchMeteo().then(m => { setMeteo(m); enregistrerMeteo(m).catch(() => {}); }).catch(() => {});
      }
    }
    if (dest === "finances") {
      const v = vue || (financesEnMaintenance ? "sorties" : "resume");
      setFinancesView(v as any);
      if (v === "resume") { setResumeSection(section || "essentiel"); loadFinances(); loadTodoTaches(); loadEvents(); if (!financesEnMaintenance && !ventes.length) loadVentes(); }
      if (v === "sorties") loadFinances();
      if (v === "taches") loadTodoTaches();
      if (v === "maroc") loadMaroc();
      if (v === "cagnotte") loadCagnotte();
      if (v === "carte") loadMenu();
      if (v === "event") { setEventView("historique"); setShowEventForm(false); loadEvents(); }
    }
    if (dest === "apayer") { setFinancesView("apayer"); setCycleOffset(0); loadFinances(); loadCoches(isoLocal(debutCycle(new Date()))); }
    if (dest === "paie") { loadFichesPaie(); loadUsers(); }
    if (dest === "dossiers" || dest === "comptes") loadUsers();
    if (dest === "profil") { loadDocuments(); loadFichesPaie(); loadSignatureGerant(); rafraichirMonCompte(); admin(); }
    setPage(dest);
  }

  async function loadDirect() {
    setDirectLoading(true);
    try {
      // Les 60 dernières commandes reçues, et leurs lignes en une seule requête.
      const rc = await fetch(`${SUPABASE_URL}/rest/v1/commandes_live?select=*&order=recu_le.desc&limit=60`, { headers: HEADERS });
      const cmds = rc.ok ? await rc.json() : [];
      setDirectCmds(cmds);
      const ids = cmds.map((c: any) => c.id);
      if (ids.length) {
        const rl = await fetch(`${SUPABASE_URL}/rest/v1/commandes_live_lignes?select=*&commande_id=in.(${ids.join(",")})`, { headers: HEADERS });
        setDirectLignes(rl.ok ? await rl.json() : []);
      } else setDirectLignes([]);

      const jour = getTodayDateStr();
      await chargerJour();

      // Les menus du jour, comptés sur TOUTES les lignes de la journée — pas sur les
      // 60 commandes affichées, qui ne suffiraient plus dès qu'un samedi sera chargé.
      const rm = await fetch(
        `${SUPABASE_URL}/rest/v1/commandes_live_lignes?select=commande_id,quantite,produit_nom,commandes_live!inner(recu_le)&commandes_live.recu_le=gte.${jour}T00:00:00&commandes_live.recu_le=lte.${jour}T23:59:59`,
        { headers: HEADERS },
      );
      const lj = rm.ok ? await rm.json() : [];
      setDirectMenusJour(lj.reduce((t: number, l: any) => t + (estMenu(l.produit_nom) ? (parseFloat(l.quantite) || 1) : 0), 0));

      // Ticket moyen hors passages rapides : on ne garde que les commandes du jour qui
      // contiennent au moins un plat.
      const avecPlat = new Set(lj.filter((l: any) => estPlat(l.produit_nom)).map((l: any) => l.commande_id));
      const rt = await fetch(
        `${SUPABASE_URL}/rest/v1/commandes_live?select=id,total&recu_le=gte.${jour}T00:00:00&recu_le=lte.${jour}T23:59:59`,
        { headers: HEADERS },
      );
      const cj = rt.ok ? await rt.json() : [];
      setDirectRecuCaJour(cj.reduce((t: number, c: any) => t + (parseFloat(c.total) || 0), 0));
      setDirectRecuCmdJour(cj.length);
      const plats = cj.filter((c: any) => avecPlat.has(c.id));
      setDirectPlatsJour(plats.length);
      setDirectTicketJour(plats.length
        ? plats.reduce((t: number, c: any) => t + (parseFloat(c.total) || 0), 0) / plats.length
        : null);
      setDirectMaj(new Date());
    } catch { /* on garde l'affichage précédent plutôt que de vider l'écran */ }
    setDirectLoading(false);
  }

  // Temps réel : Supabase pousse l'insertion dès qu'elle est écrite, sans qu'on demande.
  // La sonde reste en secours — un websocket peut tomber sans prévenir (réseau du
  // magasin, veille du téléphone), et on ne veut pas d'un écran muet dans ce cas.
  const dernierRecu = useRef<string | null>(null);
  const [directLive, setDirectLive] = useState(false);

  async function sonderDirect() {
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/commandes_live?select=recu_le&order=recu_le.desc&limit=1`, { headers: HEADERS });
      if (!r.ok) return;
      const top = (await r.json())[0]?.recu_le ?? null;
      if (top === dernierRecu.current) return;
      const premiereFois = dernierRecu.current === null;
      dernierRecu.current = top;
      await loadDirect();
      if (!premiereFois && top) { try { navigator.vibrate?.(120); } catch {} }
    } catch { /* réseau instable : on retentera au prochain tour */ }
  }

  useEffect(() => {
    if (page !== "direct") return;

    sonderDirect();

    const rt = new RealtimeClient(`${SUPABASE_URL.replace("https://", "wss://")}/realtime/v1`, {
      params: { apikey: SUPABASE_KEY },
    });
    const canal = rt
      .channel("commandes-direct")
      .on("postgres_changes", { event: "*", schema: "public", table: "commandes_live" }, () => {
        dernierRecu.current = null;   // force le rechargement, quel que soit l'horodatage
        loadDirect();
        try { navigator.vibrate?.(120); } catch {}
      })
      .subscribe((statut: string) => setDirectLive(statut === "SUBSCRIBED"));

    // Filet de sécurité, espacé puisque le temps réel fait le travail.
    const t = setInterval(() => { if (!document.hidden) sonderDirect(); }, 25000);
    const onVisible = () => { if (!document.hidden) sonderDirect(); };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      clearInterval(t);
      document.removeEventListener("visibilitychange", onVisible);
      try { canal.unsubscribe(); rt.disconnect(); } catch {}
      setDirectLive(false);
    };
  }, [page]);

  function getTodayDateStr() {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  /** Les 7 dates d'une semaine, lundi → dimanche. `offset` en semaines :
   *  0 = la semaine en cours, 1 = la suivante, −1 = la précédente. */
  function getWeekDates(offset: number = 0) {
    const today = new Date();
    const dow = today.getDay();
    const monday = new Date(today);
    monday.setDate(today.getDate() - (dow === 0 ? 6 : dow - 1) + offset * 7);
    return Array.from({length: 7}, (_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return year + "-" + month + "-" + day;
    });
  }

  function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" });
  }

  function formatDateShort(dateStr) {
    return new Date(dateStr).toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short" });
  }

  function normalizeDate(dateStr) {
    // Supabase peut retourner "2026-04-25" ou "2026-04-25T00:00:00"
    return dateStr ? dateStr.split("T")[0] : "";
  }

  function calcHeures(debut, fin) {
    const [dh, dm] = debut.split(":").map(Number);
    const [fh, fm] = fin.split(":").map(Number);
    const total = (fh * 60 + fm) - (dh * 60 + dm);
    return (total / 60).toFixed(1);
  }

  async function fetchHoraires(restoId) {
    setHoraireLoading(true);
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/horaires?select=*&restaurant_id=eq.${restoId}&order=date.asc,heure_debut.asc`,
        { headers: HEADERS }
      );
      if (!res.ok) throw new Error("Fetch horaires failed");
      const data = await res.json();
      setHoraires(data);
    } catch { flash("❌ Erreur chargement horaires"); }
    finally { setHoraireLoading(false); }
  }

  async function addHoraire(entry) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/horaires`, {
      method: "POST", headers: HEADERS, body: JSON.stringify(entry)
    });
    if (!res.ok) throw new Error("Add horaire failed");
    return res.json();
  }

  async function updateHoraire(id, patch) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/horaires?id=eq.${id}`, {
      method: "PATCH", headers: { ...HEADERS, Prefer: "return=representation" }, body: JSON.stringify(patch)
    });
    if (!res.ok) throw new Error("Update horaire failed");
    return res.json();
  }

  /** Abdel note qui la personne ayant déclaré ses heures a remplacé. */
  async function designerRemplaceHeures(ligneId, remplaceNom) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/heures_jours?id=eq.${ligneId}`, {
        method: "PATCH", headers: HEADERS, body: JSON.stringify({ remplace_nom: remplaceNom }),
      });
      if (!res.ok) throw new Error("patch failed");
      await fetchHeuresJours(horaireRestaurant);
      flash(`✅ ${remplaceNom} noté comme remplacé`);
    } catch { flash("❌ Erreur"); }
  }

  /** Journée en sous-effectif : Abdel ajoute lui-même la personne qui manque. */
  /** Inscrit quelqu'un sur une journée.
      Pour un jour passé ou aujourd'hui, c'est un FAIT : on écrit dans
      `heures_jours`, la table qui fait foi pour « a travaillé », qui colore le
      calendrier et qui alimente la paie. Pour un jour à venir, c'est une
      PRÉVISION : on écrit dans `horaires`.
      Sans cette distinction, un ajout sur un jour passé restait invisible. */
  async function ajouterManquant(dateStr, qui, debut?: string, fin?: string) {
    if (!qui) return;
    if (dateStr <= getTodayDateStr()) {
      await inscrireATravaille(dateStr, qui, debut, fin);
      return;
    }
    const h = getAutoHoraire(dateStr);
    try {
      await addHoraire({
        restaurant_id: horaireRestaurant,
        employe_nom: qui,
        date: dateStr,
        heure_debut: debut || h.debut,
        heure_fin: fin || h.fin,
        est_remplacement: false,
        remplace_nom: null,
        extra: false,
        created_by: currentUser?.prenom,
      });
      await fetchHoraires(horaireRestaurant);
      flash(`✅ ${qui} ajouté`);
    } catch { flash("❌ Erreur"); }
  }

  /** Abdel inscrit quelqu'un qui A TRAVAILLÉ un jour donné.
      Écrit dans `heures_jours` et non dans `horaires` : c'est cette table qui
      fait foi pour « a travaillé », qui colore le calendrier en vert et qui
      alimente les heures du mois. */
  async function inscrireATravaille(dateStr: string, qui: string, debut?: string, fin?: string) {
    if (!qui) return;
    const auto = getAutoHoraire(dateStr);
    const h = parseFloat(calcHeures(debut || auto.debut, fin || auto.fin));
    if (isNaN(h) || h <= 0) { flash("❌ Heures invalides"); return; }
    const deja = heuresJours.find((x: any) => x.date === dateStr && x.employe_nom === qui);
    if (deja) { flash(`⚠️ ${qui} est déjà noté ce jour-là`); return; }
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/heures_jours`, {
        method: "POST", headers: HEADERS,
        body: JSON.stringify({ employe_nom: qui, date: dateStr, heures: h, restaurant_id: horaireRestaurant }),
      });
      if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
      await fetchHeuresJours(horaireRestaurant);
      flash(`✅ ${qui} · ${h} h`);
    } catch (e: any) {
      // Message explicite : un échec muet est impossible à diagnostiquer.
      flash("❌ " + String(e?.message || e).slice(0, 90));
    }
  }

  /** Abdel seul complète l'horaire : qui, parmi les prévus, s'est fait remplacer. */
  async function designerRemplace(horaireId, remplaceNom) {
    try {
      await updateHoraire(horaireId, { est_remplacement: true, remplace_nom: remplaceNom });
      await fetchHoraires(horaireRestaurant);
      flash(`✅ ${remplaceNom} noté comme remplacé`);
    } catch { flash("❌ Erreur"); }
  }

  async function deleteHoraire(id) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/horaires?id=eq.${id}`, {
      method: "DELETE", headers: HEADERS
    });
    if (!res.ok) throw new Error("Delete horaire failed");
  }

  // ── HEURES JOURS (déclarées par employés) ──
  async function fetchHeuresJours(restoId: string) {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/heures_jours?select=*&restaurant_id=eq.${restoId}&order=date.asc`, { headers: HEADERS });
      if (!res.ok) throw new Error("fetch");
      setHeuresJours(await res.json());
      setHeuresChargees(true);
    } catch { flash("❌ Erreur chargement heures"); }
  }
  /** Un employé note SES heures depuis son accueil. On relit la base avant d'écrire :
   *  la table n'a pas d'unicité par jour, un doublon gonflerait sa paie. */
  async function noterMesHeures(date: string, heures: number) {
    setNoteEnvoi(true);
    try {
      const nom = currentUser.prenom;
      const base = `${SUPABASE_URL}/rest/v1/heures_jours`;
      const lu = await fetch(`${base}?select=id&restaurant_id=eq.rue-neuve&employe_nom=eq.${encodeURIComponent(nom)}&date=eq.${date}`, { headers: HEADERS });
      if (!lu.ok) throw new Error("lecture");
      const existant = (await lu.json())[0];
      const res = existant
        ? await fetch(`${base}?id=eq.${existant.id}`, { method: "PATCH", headers: HEADERS, body: JSON.stringify({ heures }) })
        : await fetch(base, { method: "POST", headers: HEADERS, body: JSON.stringify({ employe_nom: nom, date, heures, restaurant_id: "rue-neuve" }) });
      if (!res.ok) throw new Error("écriture");
      setNoteHeures(""); setNoteDate("");
      flash("✅ Heures enregistrées");
      await fetchHeuresJours("rue-neuve");
    } catch { flash("❌ Pas enregistré, réessaie"); }
    finally { setNoteEnvoi(false); }
  }

  async function saveHeuresJour() {
    const heures = parseFloat(heuresModalValue.replace(",", "."));
    if (isNaN(heures) || heures < 0) { flash("❌ Nombre d'heures invalide"); return; }
    const nom = (isAdmin && heuresEmployeFilter) ? heuresEmployeFilter : currentUser?.prenom;
    try {
      if (heuresModalExisting) {
        // update
        const res = await fetch(`${SUPABASE_URL}/rest/v1/heures_jours?id=eq.${heuresModalExisting.id}`, {
          method: "PATCH", headers: HEADERS, body: JSON.stringify({ heures })
        });
        if (!res.ok) throw new Error("update");
      } else {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/heures_jours`, {
          method: "POST", headers: HEADERS, body: JSON.stringify({ employe_nom: nom, date: heuresModalDate, heures, restaurant_id: horaireRestaurant })
        });
        if (!res.ok) throw new Error("insert");
      }
      flash("✅ Heures enregistrées");
      setShowHeuresModal(false); setHeuresModalValue(""); setHeuresModalExisting(null);
      fetchHeuresJours(horaireRestaurant);
    } catch { flash("❌ Erreur enregistrement"); }
  }
  async function deleteHeuresJour(id: number) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/heures_jours?id=eq.${id}`, { method: "DELETE", headers: HEADERS });
      flash("✅ Supprimé");
      setShowHeuresModal(false); setHeuresModalExisting(null); setHeuresModalValue("");
      fetchHeuresJours(horaireRestaurant);
    } catch { flash("❌ Erreur"); }
  }

  async function handleAddHoraire() {
    if (!addHoraireDate) return;
    const employes = addHoraireExtra
      ? [{ nom: addHoraireExtranom, extra: true }]
      : [{ nom: addHoraireEmploye, extra: false }];

    try {
      for (const emp of employes) {
        await addHoraire({
          restaurant_id: horaireRestaurant,
          employe_nom: emp.nom,
          date: addHoraireDate,
          heure_debut: addHoraireDebut,
          heure_fin: addHoraireFin,
          est_remplacement: addHoraireIsRemplacement,
          remplace_nom: addHoraireIsRemplacement ? addHoraireRemplaceNom : null,
          extra: emp.extra,
          created_by: currentUser.prenom
        });
      }
      flash("✅ Horaire ajouté !");
      setShowAddHoraire(false);
      setAddHoraireEmploye(""); setAddHoraireExtra(false); setAddHoraireExtranom("");
      setAddHoraireIsRemplacement(false); setAddHoraireRemplaceNom("");
      fetchHoraires(horaireRestaurant);
    } catch { flash("❌ Erreur"); }
  }

  async function handleDeleteHoraire(id) {
    if (!confirm("Annuler cet horaire ?")) return;
    try {
      await deleteHoraire(id);
      flash("🗑️ Horaire annulé !");
      fetchHoraires(horaireRestaurant);
    } catch { flash("❌ Erreur"); }
  }

  // ── Events team handlers ──
  async function loadEventWorkers() {
    setEventWorkersLoading(true);
    try {
      const [workers, planning] = await Promise.all([fetchEventWorkers(), fetchEventsPlanning()]);
      setEventWorkers(workers);
      setEventsPlanning(planning);
    } catch { flash("❌ Erreur chargement events"); }
    finally { setEventWorkersLoading(false); }
  }

  async function handleAddEvent() {
    if (!newEventLabel.trim() || !newEventDate) {
      flash("❌ Nom et date requis");
      return;
    }
    try {
      // Crée l'event (planning)
      await createEventPlanning({
        label: newEventLabel.trim(),
        stand: newEventStand || null,
        event_date: newEventDate,
        note: newEventNote.trim() || null,
        created_by: currentUser.prenom
      });
      // Lie automatiquement à la rentabilité (si pas déjà présent)
      try {
        const rentaExistants = await fetchEvents();
        const dejaRenta = rentaExistants.some((ev: any) => ev.nom === newEventLabel.trim() && normalizeDate(ev.date_event || "") === newEventDate);
        if (!dejaRenta) {
          await createEvent({ nom: newEventLabel.trim(), date_event: newEventDate, taux_ingredients: 18 });
        }
      } catch {}
      // Pré-assigne les personnes sélectionnées (optionnel)
      for (const nom of newEventEmployes) {
        await createEventWorker({
          employe_nom: nom,
          event_label: newEventLabel.trim(),
          event_stand: newEventStand || null,
          event_date: newEventDate,
          notes: newEventNote.trim() || null,
          assigned_by: currentUser.prenom
        });
      }
      flash("✅ Event créé");
      setShowAddEvent(false);
      setNewEventLabel(""); setNewEventStand(""); setNewEventDate("");
      setNewEventEmployes([]); setNewEventNote("");
      loadEventWorkers();
    } catch { flash("❌ Erreur création event"); }
  }

  async function handleDeleteEventPlanning(ev) {
    if (!confirm("Supprimer complètement cet event ? (planning + participations + rentabilité)")) return;
    try {
      await deleteEventPlanning(ev.id);
      // Supprime aussi les participations liées
      const liens = eventWorkers.filter((w: any) => normalizeDate(w.event_date) === normalizeDate(ev.event_date) && w.event_label === ev.label && (w.event_stand || "") === (ev.stand || ""));
      for (const l of liens) await deleteEventWorker(l.id);
      // Supprime aussi l'event de rentabilité lié (même nom + date)
      try {
        const rentas = await fetchEvents();
        const liesRenta = rentas.filter((r: any) => r.nom === ev.label && normalizeDate(r.date_event || "") === normalizeDate(ev.event_date));
        for (const r of liesRenta) await deleteEvent(r.id);
      } catch {}
      flash("🗑️ Event supprimé partout");
      loadEventWorkers();
    } catch { flash("❌ Erreur"); }
  }

  // Un employé (ou admin) déclare / retire sa participation
  async function toggleParticipation(ev, nom, existingId) {
    try {
      if (existingId) {
        await deleteEventWorker(existingId);
        flash("↩️ Participation retirée");
      } else {
        await createEventWorker({
          employe_nom: nom,
          event_label: ev.label,
          event_stand: ev.stand || null,
          event_date: normalizeDate(ev.event_date),
          notes: null,
          assigned_by: nom
        });
        flash("✅ Tu participes à cet event !");
      }
      loadEventWorkers();
    } catch { flash("❌ Erreur"); }
  }

  async function handleDeleteEventWorker(id) {
    if (!confirm("Retirer cette personne de l'event ?")) return;
    try {
      await deleteEventWorker(id);
      flash("🗑️ Retiré !");
      loadEventWorkers();
    } catch { flash("❌ Erreur"); }
  }

  function toggleEventEmploye(nom) {
    setNewEventEmployes(prev =>
      prev.includes(nom) ? prev.filter(n => n !== nom) : [...prev, nom]
    );
  }

  // ── Fermeture handlers ──
  async function loadFermetureData() {
    setFermetureLoading(true);
    try {
      const [taches, today] = await Promise.all([fetchFermetureTaches(), fetchFermetureToday("rue-neuve")]);
      setFermetureTaches(taches);
      setCurrentFermeture(today);
      if (today) {
        const vals = await fetchValidations(today.id);
        setValidations(vals);
      } else { setValidations([]); }
    } catch { flash("❌ Erreur chargement fermeture"); }
    finally { setFermetureLoading(false); }
  }

  async function loadTodoTaches() {
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/taches?select=*&order=deadline.asc.nullslast,created_at.desc`, { headers: HEADERS });
      if (res.ok) setTodoTaches(await res.json());
    } catch { flash("❌ Erreur chargement tâches"); }
  }
  async function loadAmendes() {
    try {
      const [a, t] = await Promise.all([
        fetch(`${SUPABASE_URL}/rest/v1/amendes?select=*&order=date_incident.desc`, { headers: HEADERS }).then(r => r.json()),
        fetch(`${SUPABASE_URL}/rest/v1/amende_types?select=*&order=label.asc`, { headers: HEADERS }).then(r => r.json())
      ]);
      setAmendes(a); setAmendeTypes(t);
    } catch { flash("❌ Erreur chargement amendes"); }
  }
  async function handleAddTodoTache() {
    if (!todoLabel.trim()) { flash("❌ Titre requis"); return; }
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/taches`, {
        method: "POST", headers: HEADERS,
        body: JSON.stringify({
          label: todoLabel.trim(), deadline: todoDeadline || null,
          points: parseInt(todoPoints) || 1, recurrente: todoRecurrente,
          frequence: todoRecurrente ? todoFrequence : null,
          statut: "a_faire", created_by: currentUser?.prenom
        })
      });
      flash("✅ Tâche ajoutée !"); setShowAddTodoTache(false);
      setTodoLabel(""); setTodoDeadline(""); setTodoPoints("1"); setTodoRecurrente(false);
      loadTodoTaches();
    } catch { flash("❌ Erreur"); }
  }
  async function handleCompleteTodoTache(t) {
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/taches?id=eq.${t.id}`, {
        method: "PATCH", headers: HEADERS,
        body: JSON.stringify({ statut: "fait", completed_by: currentUser?.prenom, completed_at: new Date().toISOString() })
      });
      if (t.recurrente && t.frequence) {
        const d = t.deadline ? new Date(t.deadline + "T12:00:00") : new Date();
        if (t.frequence === "hebdo") d.setDate(d.getDate() + 7);
        else if (t.frequence === "mensuel") d.setMonth(d.getMonth() + 1);
        const nextDate = d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
        await fetch(`${SUPABASE_URL}/rest/v1/taches`, {
          method: "POST", headers: HEADERS,
          body: JSON.stringify({
            label: t.label, description: t.description, deadline: nextDate, points: t.points,
            recurrente: true, frequence: t.frequence, statut: "a_faire", created_by: t.created_by
          })
        });
      }
      flash("✅ Bien joué !"); loadTodoTaches();
    } catch { flash("❌ Erreur"); }
  }
  async function handleAddAmende() {
    if (!amendeType || !amendeMontant || !amendeAttribueeA || !amendeDateIncident) { flash("❌ Champs manquants"); return; }
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/amendes`, {
        method: "POST", headers: HEADERS,
        body: JSON.stringify({
          type: amendeType, montant: parseFloat(amendeMontant.replace(",",".")),
          attribuee_a: amendeAttribueeA, date_incident: amendeDateIncident,
          note: amendeNote.trim() || null, created_by: currentUser?.prenom
        })
      });
      flash("✅ Amende ajoutée !"); setShowAddAmende(false);
      setAmendeMontant(""); setAmendeAttribueeA(""); setAmendeDateIncident(""); setAmendeNote("");
      loadAmendes();
    } catch { flash("❌ Erreur"); }
  }
  async function handleDeleteAmende(id) {
    if (!confirm("Supprimer cette amende ?")) return;
    try {
      await fetch(`${SUPABASE_URL}/rest/v1/amendes?id=eq.${id}`, { method: "DELETE", headers: HEADERS });
      flash("🗑️ Supprimé !"); loadAmendes();
    } catch { flash("❌ Erreur"); }
  }
  async function loadFermetureHistorique() {
    try {
      const data = await fetchFermeturesHistorique("rue-neuve", 30);
      setFermeturesHistorique(data);
    } catch { flash("❌ Erreur historique"); }
  }

  async function handleStartFermeture() {
    const nom = fermetureNomInput.trim();
    if (!nom) { flash("❌ Entre ton prénom"); return; }
    setFermetureSubmitting(true);
    try {
      const today = new Date();
      const dateStr = today.getFullYear() + "-" + String(today.getMonth()+1).padStart(2,"0") + "-" + String(today.getDate()).padStart(2,"0");
      const created = await createFermeture({ restaurant_id: "rue-neuve", date: dateStr, nom_personne: nom });
      setCurrentFermeture(created);
      setValidations([]);
      setFermetureNomInput("");
      flash("✅ C'est parti !");
    } catch { flash("❌ Erreur démarrage"); }
    finally { setFermetureSubmitting(false); }
  }

  async function handleToggleTache(tache) {
    if (!currentFermeture || currentFermeture.termine_at) return;
    const existing = validations.find(v => v.tache_id === tache.id);
    try {
      if (existing) {
        await unvaliderTache(existing.id);
        setValidations(prev => prev.filter(v => v.id !== existing.id));
      } else {
        const v = await validerTache(currentFermeture.id, tache);
        setValidations(prev => [...prev, v]);
      }
    } catch { flash("❌ Erreur"); }
  }

  async function handleTerminerFermeture() {
    if (!currentFermeture) return;
    if (!confirm("Terminer la fermeture ?")) return;
    try {
      await terminerFermeture(currentFermeture.id);
      setCurrentFermeture(prev => ({ ...prev, termine_at: new Date().toISOString() }));
      flash("✅ Fermeture terminée !");
      // Reload historique pour refléter la fermeture terminée
      loadFermetureHistorique();
    } catch { flash("❌ Erreur"); }
  }

  async function handleCreateTache() {
    if (!newTacheLabel.trim()) { flash("❌ Label requis"); return; }
    try {
      const maxOrdre = fermetureTaches.length > 0 ? Math.max(...fermetureTaches.map(t => t.ordre || 0)) : 0;
      await createFermetureTache({
        section: newTacheSection,
        label: newTacheLabel.trim(),
        description: newTacheDescription.trim() || null,
        ordre: maxOrdre + 10,
        optionnelle: newTacheOptionnelle,
        active: true,
        restaurant_id: "rue-neuve"
      });
      flash("✅ Tâche ajoutée !");
      setShowAddTache(false);
      setNewTacheLabel(""); setNewTacheDescription(""); setNewTacheOptionnelle(false);
      const updated = await fetchFermetureTaches();
      setFermetureTaches(updated);
    } catch { flash("❌ Erreur"); }
  }

  async function handleUpdateTache() {
    if (!editingTache) return;
    try {
      await updateFermetureTache(editingTache.id, {
        section: editingTache.section,
        label: editingTache.label,
        description: editingTache.description || null,
        optionnelle: editingTache.optionnelle
      });
      flash("✅ Modifié !");
      setEditingTache(null);
      const updated = await fetchFermetureTaches();
      setFermetureTaches(updated);
    } catch { flash("❌ Erreur"); }
  }

  async function handleDeleteTache(id) {
    if (!confirm("Désactiver cette tâche ? (l'historique reste)")) return;
    try {
      await updateFermetureTache(id, { active: false });
      flash("🗑️ Désactivée");
      const updated = await fetchFermetureTaches();
      setFermetureTaches(updated);
    } catch { flash("❌ Erreur"); }
  }

  async function handleMoveTache(tache, direction) {
    const sorted = [...fermetureTaches].sort((a: any, b: any) => a.ordre - b.ordre);
    const idx = sorted.findIndex(t => t.id === tache.id);
    const otherIdx = direction === "up" ? idx - 1 : idx + 1;
    if (otherIdx < 0 || otherIdx >= sorted.length) return;
    const other = sorted[otherIdx];
    try {
      await updateFermetureTache(tache.id, { ordre: other.ordre });
      await updateFermetureTache(other.id, { ordre: tache.ordre });
      const updated = await fetchFermetureTaches();
      setFermetureTaches(updated);
    } catch { flash("❌ Erreur"); }
  }

  const BottomNav = () => (currentUser && currentUser.role !== "tablette") ? (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff8f0", borderTop: "1.5px solid #f0d8b8", display: "flex", zIndex: 40, paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
      {/* Cinq onglets au plus : ce qu'on ouvre tous les jours. Le reste est dans
          « Menu ». 🔴 « À payer » reste ICI : place choisie par le gérant le
          16/12/2026. « Direct » est réservé aux admins depuis le 12/11/2026. */}
      {(isAdmin ? [
        { id: "accueil", label: "Accueil", Icon: Home },
        { id: "stock", label: "Stock", Icon: Package },
        { id: "horaires", label: "Horaires", Icon: Calendar },
        { id: "apayer", label: "À payer", Icon: ListChecks },
        { id: "menu", label: "Menu", Icon: LayoutGrid },
      ] : [
        { id: "accueil", label: "Accueil", Icon: Home },
        { id: "stock", label: "Stock", Icon: Package },
        { id: "horaires", label: "Horaires", Icon: Calendar },
        { id: "profil", label: "Profil", Icon: UserCircle },
      ]).map(tab => {
        const ici = page === "fermetures" ? "horaires"
          : !isAdmin ? (page === "fidelite" ? "accueil" : page)
          : ["accueil", "stock", "horaires", "apayer"].includes(page) ? page : "menu";
        const actif = ici === tab.id;
        return (
          <button key={tab.id} onClick={() => allerA(tab.id)} aria-current={actif ? "page" : undefined}
            style={{ flex: 1, minWidth: 0, background: "none", border: "none", borderTop: `2.5px solid ${actif ? "#e8213a" : "transparent"}`, padding: "0.45rem 0 0.5rem", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.15rem" }}>
            <tab.Icon size={21} color={actif ? "#e8213a" : "#8a6238"} strokeWidth={actif ? 2.4 : 2} />
            <span style={{ fontSize: "0.68rem", fontWeight: actif ? 700 : 500, color: actif ? "#e8213a" : "#8a6238", fontFamily: "'Poppins', sans-serif" }}>{tab.label}</span>
          </button>
        );
      })}
    </div>
  ) : null;

  const ongletsHoraires = (actif: string) => [
    { id: "heures", label: "Calendrier", Icon: Calendar },
    ...(isAdmin ? [{ id: "week", label: "La semaine", Icon: CalendarDays }] : []),
    { id: "events", label: "Events", Icon: PartyPopper },
    { id: "stats", label: "Stats", Icon: TrendingUp },
    ...(isAdmin ? [{ id: "suivi", label: "Suivi", Icon: Star }, { id: "fermeture", label: "Fermeture", Icon: Lock }] : []),
  ].map(tab => (
    <button key={tab.id} data-actif={actif === tab.id ? "1" : undefined} onClick={() => allerA("horaires", tab.id)} style={pastille(actif === tab.id)}>
      <tab.Icon size={14} /> {tab.label}
    </button>
  ));

  const messageToast = toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: 600, boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>;

  // ── TABLETTE FERMETURE PAGE ──────────────────────────────
  if (currentUser && currentUser.role === "tablette") {
    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", padding: "1rem", paddingBottom: "2rem" }}>
        {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>}
        <div style={{ background: "#e8213a", borderRadius: "12px", padding: "1.2rem", marginBottom: "1rem", textAlign: "center" }}>
          <h1 style={{ color: "#fff", fontSize: "1.4rem", margin: 0, display: "flex", alignItems: "center", gap: "8px" }}><Moon size={22} /> Fermeture du soir</h1>
          <p style={{ color: "#ffffffcc", fontSize: "0.9rem", margin: "0.4rem 0 0", textTransform: "capitalize" }}>{getTodayStr()}</p>
        </div>
        {fermetureLoading ? (
          <div style={{ textAlign: "center", padding: "3rem", color: "#e8213a" }}>
            <div style={{ fontSize: "2rem" }}>⏳</div>
            <p>Chargement...</p>
          </div>
        ) : (currentFermeture && currentFermeture.termine_at) ? (
          <div style={{ background: "#fff8f0", border: "1.5px solid #4caf5033", borderRadius: "16px", padding: "2rem", textAlign: "center" }}>
            <div style={{ marginBottom: "1rem" }}><CheckCircle size={64} color="#4caf50" /></div>
            <h2 style={{ color: "#4caf50", fontSize: "1.3rem", margin: "0 0 0.5rem" }}>Fermeture déjà faite</h2>
            <p style={{ color: "#3d1a0a", fontSize: "1.1rem", margin: "0 0 0.5rem" }}>par <strong>{currentFermeture.nom_personne}</strong></p>
            <p style={{ color: "#8a6238", fontSize: "0.9rem", margin: "0 0 1.5rem" }}>à {new Date(currentFermeture.termine_at).toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit" })}</p>
            <p style={{ color: "#8a6238", fontSize: "0.95rem", margin: "0 0 1.5rem" }}>Reviens demain</p>
            <button onClick={handleLogout} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem 2rem", borderRadius: "10px", fontSize: "1rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>Déconnexion</button>
          </div>
        ) : !currentFermeture ? (
          <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "16px", padding: "2rem", textAlign: "center" }}>
            <h2 style={{ color: "#3d1a0a", fontSize: "1.2rem", margin: "0 0 1rem" }}>Qui fait la fermeture ce soir ?</h2>
            <input value={fermetureNomInput} onChange={e => setFermetureNomInput(e.target.value)} placeholder="Ton prénom..." autoFocus
              onKeyDown={e => e.key === "Enter" && handleStartFermeture()}
              style={{ background: "#faebd7", border: "2px solid #f5c842", color: "#3d1a0a", padding: "1rem 1.2rem", borderRadius: "12px", fontSize: "1.1rem", width: "100%", maxWidth: "300px", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box", textAlign: "center" }} />
            <button onClick={handleStartFermeture} disabled={fermetureSubmitting || !fermetureNomInput.trim()}
              style={{ display: "block", margin: "1rem auto 0", background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem 2rem", borderRadius: "10px", fontSize: "1rem", fontWeight: "bold", cursor: "pointer", opacity: (fermetureSubmitting || !fermetureNomInput.trim()) ? 0.5 : 1, fontFamily: "'Poppins', sans-serif", touchAction: "manipulation", WebkitTapHighlightColor: "rgba(255,255,255,0.2)" }}>
              {fermetureSubmitting ? "..." : "Commencer la checklist →"}
            </button>
            <button onClick={handleLogout} style={{ display: "block", margin: "1.5rem auto 0", background: "transparent", border: "none", color: "#8a6238", fontSize: "0.85rem", cursor: "pointer", textDecoration: "underline" }}>Déconnexion</button>
          </div>
        ) : (() => {
          const sectionsOrder = ["Équipement & Nettoyage", "Terrasse & salle", "Fermeture générale"];
          const tachesParSection: any = {};
          fermetureTaches.forEach(t => {
            if (!tachesParSection[t.section]) tachesParSection[t.section] = [];
            tachesParSection[t.section].push(t);
          });
          const tachesObligatoires = fermetureTaches.filter(t => !t.optionnelle);
          const obligatoiresValidees = tachesObligatoires.filter(t => validations.find(v => v.tache_id === t.id));
          const peutTerminer = tachesObligatoires.length > 0 && obligatoiresValidees.length === tachesObligatoires.length;
          const restantes = tachesObligatoires.length - obligatoiresValidees.length;
          const SECTION_COLORS: any = {
            "Équipement & Nettoyage": { bg: "#fff5e6", border: "#f5a623", color: "#e8213a" },
            "Terrasse & salle": { bg: "#f0f8ff", border: "#6ab0ff", color: "#1e6abf" },
            "Fermeture générale": { bg: "#f5fff8", border: "#4caf50", color: "#2e7d32" }
          };
          return (
            <div>
              <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", marginBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: "bold" }}>{currentFermeture.nom_personne}</div>
                  <div style={{ color: "#8a6238", fontSize: "0.78rem" }}>Démarré à {new Date(currentFermeture.demarre_at).toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit" })}</div>
                </div>
                <div style={{ color: peutTerminer ? "#4caf50" : "#e8213a", fontSize: "1.2rem", fontWeight: "bold" }}>{obligatoiresValidees.length}/{tachesObligatoires.length}</div>
              </div>
              {sectionsOrder.map(section => {
                const taches = (tachesParSection[section] || []).slice().sort((a: any, b: any) => a.ordre - b.ordre);
                if (taches.length === 0) return null;
                const colors = SECTION_COLORS[section] || { bg: "#fff8f0", border: "#f0d8b8", color: "#3d1a0a" };
                return (
                  <div key={section} style={{ marginBottom: "1rem" }}>
                    <div style={{ background: colors.bg, color: colors.color, border: "1.5px solid " + colors.border + "55", borderRadius: "12px 12px 0 0", padding: "0.7rem 1rem", fontSize: "0.85rem", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "0.05em" }}>{section}</div>
                    {taches.map((t: any) => {
                      const v = validations.find(vv => vv.tache_id === t.id);
                      const checked = !!v;
                      return (
                        <button key={t.id} type="button" onClick={() => handleToggleTache(t)} style={{ background: checked ? "#f5fff8" : "#fff8f0", border: "1.5px solid " + (checked ? "#4caf5055" : "#f0d8b8"), borderTop: "none", padding: "1.2rem 1.2rem", display: "flex", alignItems: "flex-start", gap: "0.9rem", cursor: "pointer", width: "100%", textAlign: "left", fontFamily: "inherit", touchAction: "manipulation", WebkitTapHighlightColor: "rgba(232,33,58,0.15)" }}>
                          <div style={{ width: "1.6rem", height: "1.6rem", borderRadius: "50%", border: "2.5px solid " + (checked ? "#4caf50" : "#c8a878"), background: checked ? "#4caf50" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "0.1rem" }}>
                            {checked && <Check size={16} color="#fff" strokeWidth={3} />}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                              <span style={{ color: checked ? "#4caf50" : "#3d1a0a", fontSize: "1rem", fontWeight: "bold", textDecoration: checked ? "line-through" : "none" }}>{t.label}</span>
                              {t.optionnelle && <span style={{ background: "#e0e0e0", color: "#666", borderRadius: "8px", padding: "0.1rem 0.5rem", fontSize: "0.65rem", fontWeight: "bold" }}>OPTIONNELLE</span>}
                            </div>
                            {t.description && <div style={{ color: "#8a6238", fontSize: "0.78rem", marginTop: "0.3rem" }}>{t.description}</div>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                );
              })}
              <button onClick={handleTerminerFermeture} disabled={!peutTerminer}
                style={{ background: peutTerminer ? "#4caf50" : "#c8a878", color: "#fff", border: "none", padding: "1.2rem", borderRadius: "12px", fontSize: "1.1rem", fontWeight: "bold", cursor: peutTerminer ? "pointer" : "not-allowed", width: "100%", fontFamily: "'Poppins', sans-serif", marginTop: "1rem", opacity: peutTerminer ? 1 : 0.7, touchAction: "manipulation", WebkitTapHighlightColor: "rgba(255,255,255,0.2)" }}>
                {peutTerminer ? "Terminer la fermeture" : "Encore " + restantes + " tâche" + (restantes > 1 ? "s" : "") + " obligatoire" + (restantes > 1 ? "s" : "")}
              </button>
              <button onClick={handleLogout} style={{ display: "block", margin: "1rem auto 0", background: "transparent", border: "none", color: "#8a6238", fontSize: "0.85rem", cursor: "pointer", textDecoration: "underline" }}>Déconnexion</button>
            </div>
          );
        })()}
      </div>
    );
  }

  // ── HORAIRES PAGE ─────────────────────────────────────────
  if (page === "horaires" && currentUser) {
    const todayStr = getTodayDateStr();
    const weekDates = getWeekDates(weekOffset);

    const moisHoraires = horaires.filter(h => dansPeriodeDu10(normalizeDate(h.date), remplacementMois));
    // Les deux sources : postes encodés et heures déclarées avec un remplacé.
    const remplacementsParPersonne = {};
    const ajouterRemplacement = (nom, heures, detail) => {
      if (!nom) return;
      if (!remplacementsParPersonne[nom]) remplacementsParPersonne[nom] = { count: 0, heures: 0, details: [] };
      remplacementsParPersonne[nom].count++;
      remplacementsParPersonne[nom].heures += heures;
      remplacementsParPersonne[nom].details.push(detail);
    };
    moisHoraires.filter(h => h.est_remplacement).forEach(h => {
      ajouterRemplacement(h.remplace_nom, parseFloat(calcHeures(h.heure_debut.slice(0,5), h.heure_fin.slice(0,5))), h);
    });
    heuresJours
      .filter((h: any) => h.remplace_nom && dansPeriodeDu10(h.date, remplacementMois))
      .forEach((h: any) => {
        const autoH = getAutoHoraire(h.date);
        ajouterRemplacement(h.remplace_nom, parseFloat(h.heures) || 0, {
          id: "j" + h.id, date: h.date, employe_nom: h.employe_nom,
          heure_debut: autoH.debut, heure_fin: autoH.fin,
        });
      });

    const AddModal = () => {
      if (!showAddHoraire) return null;
      const workersToday = getAutoEmployes(addHoraireDate);
      return (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
          <div style={{ background: "#fff8f0", borderRadius: "16px 16px 0 0", padding: "1.2rem", width: "100%", display: "flex", flexDirection: "column", gap: "0.75rem", maxHeight: "85vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>
                {addHoraireDate ? formatDateShort(addHoraireDate) : "Choisir une date future"}
              </div>
              <button onClick={() => { setShowAddHoraire(false); setAddHoraireIsRemplacement(false); setAddHoraireExtra(false); setAddHoraireEmploye(""); setAddHoraireExtranom(""); setAddHoraireRemplaceNom(""); }}
                style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer", fontSize: "1rem" }}><X size={16} /></button>
            </div>

            {/* Date picker - only future dates (after current week) */}
            {(() => {
              const today = new Date();
              const dow = today.getDay();
              const sunday = new Date(today);
              sunday.setDate(today.getDate() + (dow === 0 ? 0 : 7 - dow));
              const minDate = sunday.getFullYear() + "-" + String(sunday.getMonth()+1).padStart(2,"0") + "-" + String(sunday.getDate()).padStart(2,"0");
              return (
                <input type="date" value={addHoraireDate} min={minDate}
                  onChange={e => {
                    setAddHoraireDate(e.target.value);
                    if (e.target.value) {
                      const h = getAutoHoraire(e.target.value);
                      setAddHoraireDebut(h.debut);
                      setAddHoraireFin(h.fin);
                    }
                  }}
                  style={{ background: "#faebd7", border: `1px solid ${addHoraireDate ? "#2e2e2e" : "#f5c842"}`, color: "#3d1a0a", padding: "0.7rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box" as const, width: "100%" }} />
              );
            })()}

            {/* Type selection - only show after date selected */}
            {addHoraireDate && <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => { setAddHoraireIsRemplacement(false); setAddHoraireExtra(false); }}
                style={{ flex: 1, background: !addHoraireIsRemplacement && !addHoraireExtra ? "#e8213a" : "#fff", color: !addHoraireIsRemplacement && !addHoraireExtra ? "#fff" : "#8a6238", border: "1px solid #efe0c9", borderRadius: "8px", padding: "0.6rem", fontSize: "0.8rem", fontFamily: "'Poppins', sans-serif", cursor: "pointer", fontWeight: "bold" }}>
                <User size={13} style={{ verticalAlign: "-2px", marginRight: "4px" }} />Employé normal
              </button>
              <button onClick={() => { setAddHoraireExtra(true); setAddHoraireIsRemplacement(false); }}
                style={{ flex: 1, background: addHoraireExtra ? "#e8213a" : "#fff", color: addHoraireExtra ? "#fff" : "#8a6238", border: "1px solid #efe0c9", borderRadius: "8px", padding: "0.6rem", fontSize: "0.8rem", fontFamily: "'Poppins', sans-serif", cursor: "pointer", fontWeight: "bold" }}>
                <Star size={13} style={{ verticalAlign: "-2px", marginRight: "4px" }} />Extra
              </button>
              <button onClick={() => { setAddHoraireIsRemplacement(true); setAddHoraireExtra(false); }}
                style={{ flex: 1, background: addHoraireIsRemplacement ? "#e8213a" : "#fff", color: addHoraireIsRemplacement ? "#fff" : "#8a6238", border: "1px solid #efe0c9", borderRadius: "8px", padding: "0.6rem", fontSize: "0.8rem", fontFamily: "'Poppins', sans-serif", cursor: "pointer", fontWeight: "bold" }}>
                <RefreshCw size={13} style={{ verticalAlign: "-2px", marginRight: "4px" }} />Remplacement
              </button>
            </div>}

            {/* Employé normal */}
            {!addHoraireIsRemplacement && !addHoraireExtra && (
              <>
                <select value={addHoraireEmploye} onChange={e => setAddHoraireEmploye(e.target.value)}
                  style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                  <option value="">Choisir un employé...</option>
                  {NOMS_EQUIPE.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#8a6238", fontSize: "0.72rem", marginBottom: "0.25rem" }}>Début</div>
                    <input type="time" value={addHoraireDebut} onChange={e => setAddHoraireDebut(e.target.value)}
                      style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem 0.8rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" as const }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#8a6238", fontSize: "0.72rem", marginBottom: "0.25rem" }}>Fin</div>
                    <input type="time" value={addHoraireFin} onChange={e => setAddHoraireFin(e.target.value)}
                      style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem 0.8rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" as const }} />
                  </div>
                </div>
              </>
            )}

            {/* Extra */}
            {addHoraireExtra && (
              <>
                <div style={{ color: "#94703f", fontSize: "0.8rem" }}>Employé existant ou nom libre :</div>
                <select value={addHoraireEmploye} onChange={e => { setAddHoraireEmploye(e.target.value); setAddHoraireExtranom(""); }}
                  style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                  <option value="">-- Choisir un employé --</option>
                  {NOMS_EQUIPE.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
                <div style={{ color: "#8a6238", fontSize: "0.78rem", textAlign: "center" }}>— ou —</div>
                <input value={addHoraireExtranom} onChange={e => { setAddHoraireExtranom(e.target.value); setAddHoraireEmploye(""); }} placeholder="Nom libre (sans compte)..."
                  style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" as const }} />
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#8a6238", fontSize: "0.72rem", marginBottom: "0.25rem" }}>Début</div>
                    <input type="time" value={addHoraireDebut} onChange={e => setAddHoraireDebut(e.target.value)}
                      style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem 0.8rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" as const }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#8a6238", fontSize: "0.72rem", marginBottom: "0.25rem" }}>Fin</div>
                    <input type="time" value={addHoraireFin} onChange={e => setAddHoraireFin(e.target.value)}
                      style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem 0.8rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" as const }} />
                  </div>
                </div>
              </>
            )}

            {addHoraireDate && (() => {
              const cible = effectifCible(addHoraireDate);
              const equipe = equipeDuJour(addHoraireDate);
              const ecart = equipe.length - cible;
              const c = ecart < 0 ? "#4caf50" : "#c98a17";
              return (
                <div style={{ background: c + "12", border: `1px solid ${c}44`, borderRadius: "10px", padding: "0.65rem 0.85rem" }}>
                  <div style={{ color: c, fontSize: "0.75rem", fontWeight: 700 }}>
                    {equipe.length} personne{equipe.length > 1 ? "s" : ""} sur {cible} attendue{cible > 1 ? "s" : ""}
                  </div>
                  <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.15rem" }}>
                    {ecart < 0
                      ? `Il manque ${-ecart} personne${-ecart > 1 ? "s" : ""} : cet ajout comble un poste, ce n'est pas un remplacement.`
                      : `La journée est déjà complète. Si quelqu'un vient en plus, c'est qu'il prend la place d'un autre — indique qui.`}
                  </div>
                  {equipe.length > 0 && (
                    <div style={{ display: "flex", gap: "0.3rem", flexWrap: "wrap", marginTop: "0.45rem" }}>
                      {equipe.map(n => (
                        <span key={n} style={{ ...pastilleEmp(n), fontSize: "0.7rem" }}>{n}</span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Remplacement */}
            {addHoraireIsRemplacement && (
              <>
                {isAdmin ? (
                  <>
                    <div style={{ color: "#8a6238", fontSize: "0.8rem" }}>Qui fait le remplacement ?</div>
                    <select value={addHoraireEmploye} onChange={e => setAddHoraireEmploye(e.target.value)}
                      style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                      <option value="">Qui remplace ?</option>
                      {NOMS_EQUIPE.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </>
                ) : (
                  <div style={{ background: "#f5fff8", border: "1.5px solid #4caf5033", borderRadius: "10px", padding: "0.75rem 1rem" }}>
                    <div style={{ color: "#4caf50", fontSize: "0.72rem", marginBottom: "0.2rem" }}>Tu es le remplaçant</div>
                    <div style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: "600" }}>{currentUser?.prenom}</div>
                  </div>
                )}
                <div style={{ color: "#94703f", fontSize: "0.8rem" }}>Qui est remplacé ? (prend ses heures automatiquement)</div>
                <select value={addHoraireRemplaceNom} onChange={e => {
                  setAddHoraireRemplaceNom(e.target.value);
                  const h = getAutoHoraire(addHoraireDate);
                  setAddHoraireDebut(h.debut);
                  setAddHoraireFin(h.fin);
                }}
                  style={{ background: "#faebd7", border: "1px solid #e57373", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                  <option value="">Qui est remplacé ?</option>
                  {equipeDuJour(addHoraireDate).map(n => <option key={n} value={n}>{n}</option>)}
                </select>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#8a6238", fontSize: "0.72rem", marginBottom: "0.25rem" }}>Début (auto)</div>
                    <input type="time" value={addHoraireDebut} onChange={e => setAddHoraireDebut(e.target.value)}
                      style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem 0.8rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" as const }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#8a6238", fontSize: "0.72rem", marginBottom: "0.25rem" }}>Fin (auto)</div>
                    <input type="time" value={addHoraireFin} onChange={e => setAddHoraireFin(e.target.value)}
                      style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem 0.8rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" as const }} />
                  </div>
                </div>
              </>
            )}

            {addHoraireDate && <button onClick={async () => {
              if (!addHoraireDate) return;
              const nom = addHoraireExtra ? (addHoraireExtranom || addHoraireEmploye) : (addHoraireIsRemplacement && !isAdmin ? currentUser?.prenom : addHoraireEmploye);
              if (!nom) return;
              try {
                await addHoraire({
                  restaurant_id: horaireRestaurant,
                  employe_nom: nom,
                  date: addHoraireDate,
                  heure_debut: addHoraireDebut,
                  heure_fin: addHoraireFin,
                  est_remplacement: addHoraireIsRemplacement,
                  remplace_nom: addHoraireIsRemplacement ? addHoraireRemplaceNom : null,
                  extra: addHoraireExtra,
                  created_by: currentUser.prenom
                });
                flash("✅ Ajouté !");
                setShowAddHoraire(false);
                setAddHoraireIsRemplacement(false); setAddHoraireExtra(false);
                setAddHoraireEmploye(""); setAddHoraireExtranom(""); setAddHoraireRemplaceNom("");
                fetchHoraires(horaireRestaurant);
              } catch { flash("❌ Erreur"); }
            }} style={{ background: "#e8213a", color: "#ffffff", border: "none", padding: "0.9rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%" }}>
              Confirmer
            </button>}
          </div>
        </div>
      );
    };

    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "6rem" }}>
        {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>}
        <AddModal />

        {/* Modal heures */}
        {showHeuresModal && (
          <div onClick={() => setShowHeuresModal(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "12vh" }}>
            <div onClick={e => e.stopPropagation()} style={{ background: "#fff8f0", borderRadius: "16px", padding: "1.3rem", width: "88%", maxWidth: "360px", display: "flex", flexDirection: "column", gap: "0.9rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Clock size={16} /> {heuresModalDate && new Date(heuresModalDate + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" })}
                </div>
                <button onClick={() => setShowHeuresModal(false)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              <div style={{ color: "#8a6238", fontSize: "0.78rem" }}>
                {(isAdmin && heuresEmployeFilter) ? `Employé : ${heuresEmployeFilter}` : `Tes heures — ${currentUser?.prenom}`}
              </div>
              {/* Qui travaille de base ce jour */}
              {(() => {
                const prevus = getAutoEmployes(heuresModalDate);
                const autoH = getAutoHoraire(heuresModalDate);
                return (
                  <div style={{ background: "#fdf0d5", borderRadius: "10px", padding: "0.7rem 0.8rem" }}>
                    <div style={{ color: "#8a6238", fontSize: "0.66rem", fontWeight: "bold", marginBottom: "0.35rem", display: "flex", alignItems: "center", gap: "5px" }}><ListChecks size={12} /> PRÉVU DE BASE ({autoH.debut}–{autoH.fin})</div>
                    {prevus.length === 0
                      ? <div style={{ color: "#94703f", fontSize: "0.78rem" }}>Personne de prévu (jour off)</div>
                      : <div style={{ color: "#3d1a0a", fontSize: "0.82rem", display: "flex", alignItems: "center", gap: "6px" }}><User size={13} color="#8a6238" /> {prevus.join(", ")}</div>}
                  </div>
                );
              })()}
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <input value={heuresModalValue} onChange={e => setHeuresModalValue(e.target.value.replace(",", "."))} inputMode="decimal" autoFocus placeholder="Ex: 8"
                  style={{ background: "#faebd7", border: "2px solid #f5c842", color: "#3d1a0a", padding: "0.9rem 1rem", borderRadius: "10px", fontSize: "1.6rem", fontWeight: "900", outline: "none", flex: 1, textAlign: "center", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
                <span style={{ color: "#e8213a", fontSize: "1.4rem", fontWeight: "900" }}>heures</span>
              </div>
              {/* Boutons rapides */}
              <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" as const }}>
                {["4","6","8","9","10"].map(h => (
                  <button key={h} onClick={() => setHeuresModalValue(h)} style={{ flex: 1, background: heuresModalValue === h ? "#e8213a" : "#faebd7", color: heuresModalValue === h ? "#fff" : "#3d1a0a", border: "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.5rem", fontSize: "0.9rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>{h}h</button>
                ))}
              </div>
              <button onClick={saveHeuresJour} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>Enregistrer</button>
              {heuresModalExisting && (
                <button onClick={() => deleteHeuresJour(heuresModalExisting.id)} style={{ background: "none", color: "#e8213a", border: "1.5px solid #e8213a44", padding: "0.6rem", borderRadius: "10px", fontWeight: "600", fontSize: "0.85rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>Supprimer ce jour</button>
              )}
            </div>
          </div>
        )}

        {/* Modal détail jour (admin) : prévu de base vs qui a bossé */}
        {heuresDayDetail && (() => {
          const prevus = getAutoEmployes(heuresDayDetail);
          const autoH = getAutoHoraire(heuresDayDetail);
          const travailleurs = heuresJours.filter(h => h.date === heuresDayDetail);
          return (
            <div onClick={() => setHeuresDayDetail("")} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "10vh" }}>
              <div onClick={e => e.stopPropagation()} style={{ background: "#fff8f0", borderRadius: "16px", padding: "1.3rem", width: "88%", maxWidth: "380px", display: "flex", flexDirection: "column", gap: "0.9rem", maxHeight: "80vh", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem", textTransform: "capitalize" as const }}>
                    <Calendar size={15} style={{ verticalAlign: "-2px", marginRight: "5px" }} />{new Date(heuresDayDetail + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" })}
                  </div>
                  <button onClick={() => setHeuresDayDetail("")} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
                </div>

                {/* Prévu de base */}
                <div style={{ background: "#fdf0d5", borderRadius: "10px", padding: "0.8rem" }}>
                  <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "5px" }}><ListChecks size={12} /> PRÉVU DE BASE ({autoH.debut}–{autoH.fin})</div>
                  {prevus.length === 0 ? <div style={{ color: "#94703f", fontSize: "0.8rem" }}>Personne de prévu (jour off)</div>
                    : prevus.map((n: string) => (
                      <div key={n} style={{ color: "#3d1a0a", fontSize: "0.85rem", padding: "0.15rem 0", display: "flex", alignItems: "center", gap: "6px" }}><User size={13} color="#8a6238" /> {n}</div>
                    ))}
                </div>

                {/* Effectif attendu, rappelé en tête de fiche. */}
                {(() => {
                  const cible = effectifCible(heuresDayDetail);
                  const equipe = equipeDuJour(heuresDayDetail);
                  const ecart = equipe.length - cible;
                  const c = ecart === 0 ? "#4caf50" : ecart < 0 ? "#e8213a" : "#f5a623";
                  return (
                    <div style={{ background: c + "12", border: `1px solid ${c}44`, borderRadius: "10px", padding: "0.6rem 0.8rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ color: "#8a6238", fontSize: "0.75rem" }}>Effectif</span>
                      <span style={{ color: c, fontSize: "0.85rem", fontWeight: 800 }}>
                        {equipe.length}/{cible}
                        {ecart < 0 && ` · il manque ${-ecart}`}
                        {ecart > 0 && ` · ${ecart} en trop`}
                      </span>
                    </div>
                  );
                })()}

                {/* Abdel seul. Deux situations, jamais les deux à la fois :
                    — trop de monde : la personne qui a encodé EST le remplaçant,
                      il reste à dire qui elle remplace ;
                    — il manque quelqu'un et personne ne s'est ajouté : Abdel
                      inscrit lui-même la personne. */}
                {isSuperAdmin && (() => {
                  const cible = effectifCible(heuresDayDetail);
                  const equipe = equipeDuJour(heuresDayDetail);
                  const ecart = equipe.length - cible;
                  const prevus = prevusDuJour(heuresDayDetail);
                  // Ceux qui ont déclaré des heures sans être au planning : ce sont
                  // eux les remplaçants. Il reste à dire qui ils remplacent.
                  const aDesigner = declarantsDuJour(heuresDayDetail)
                    .filter((h: any) => !h.remplace_nom && !prevus.includes(h.employe_nom));

                  if (aDesigner.length > 0) {
                    return (
                      <div style={{ background: "#fffaf2", border: "1.5px solid #f5a62355", borderRadius: "10px", padding: "0.8rem" }}>
                        <div style={{ color: "#c98a17", fontSize: "0.68rem", fontWeight: "bold", marginBottom: "0.2rem", display: "flex", alignItems: "center", gap: "5px" }}>
                          <RefreshCw size={13} /> QUI S'EST FAIT REMPLACER ?
                        </div>
                        <div style={{ color: "#8a6238", fontSize: "0.7rem", marginBottom: "0.55rem" }}>
                          {aDesigner.length === 1 ? "Cette personne a travaillé sans être au planning." : "Ces personnes ont travaillé sans être au planning."}
                        </div>
                        {aDesigner.map((h: any) => (
                          <div key={h.id} style={{ display: "flex", alignItems: "center", gap: "0.35rem", marginBottom: "0.4rem", flexWrap: "wrap" }}>
                            <span style={{ ...pastilleEmp(h.employe_nom), fontSize: "0.74rem" }}>{h.employe_nom}</span>
                            <span style={{ color: "#8a6238", fontSize: "0.74rem" }}>remplace</span>
                            <select defaultValue="" onChange={e => { if (e.target.value) designerRemplaceHeures(h.id, e.target.value); }}
                              style={{ background: "#faebd7", border: "1px solid #e5737355", color: "#3d1a0a", borderRadius: "7px", padding: "0.3rem 0.5rem", fontSize: "0.76rem", fontFamily: "'Poppins', sans-serif" }}>
                              <option value="">choisir…</option>
                              {prevus.filter((n: string) => n !== h.employe_nom).map((n: string) => <option key={n} value={n}>{n}</option>)}
                            </select>
                          </div>
                        ))}
                      </div>
                    );
                  }

                  if (ecart < 0) {
                    return (
                      <div style={{ background: "#fff5f5", border: "1.5px solid #e8213a44", borderRadius: "10px", padding: "0.8rem" }}>
                        <div style={{ color: "#e8213a", fontSize: "0.68rem", fontWeight: "bold", marginBottom: "0.2rem", display: "flex", alignItems: "center", gap: "5px" }}>
                          <AlertTriangle size={13} /> IL MANQUE {-ecart} PERSONNE{-ecart > 1 ? "S" : ""}
                        </div>
                        <div style={{ color: "#8a6238", fontSize: "0.7rem", marginBottom: "0.55rem" }}>
                          Personne ne s'est ajouté — inscris qui vient.
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", flexWrap: "wrap" }}>
                          <select value={rempVenu} onChange={e => setRempVenu(e.target.value)}
                            style={{ background: "#faebd7", border: "1px solid #f0d8b8", color: "#3d1a0a", borderRadius: "7px", padding: "0.35rem 0.5rem", fontSize: "0.76rem", fontFamily: "'Poppins', sans-serif" }}>
                            <option value="">Qui vient ?</option>
                            {NOMS_EQUIPE.filter(n => !equipe.includes(n)).map(n => <option key={n} value={n}>{n}</option>)}
                          </select>
                          <button onClick={async () => { await ajouterManquant(heuresDayDetail, rempVenu); setRempVenu(""); }}
                            disabled={!rempVenu}
                            style={{ background: rempVenu ? "#e8213a" : "#e8d8c4", color: "#fff", border: "none", borderRadius: "7px", padding: "0.35rem 0.8rem", fontSize: "0.76rem", fontWeight: 700, cursor: rempVenu ? "pointer" : "default", fontFamily: "'Poppins', sans-serif" }}>
                            Ajouter
                          </button>
                        </div>
                      </div>
                    );
                  }
                  return null;
                })()}

                {/* Abdel seul : inscrire quelqu'un qui a travaillé ce jour-là,
                    que la journée soit complète ou non. */}
                {isSuperAdmin && (() => {
                  const auto = getAutoHoraire(heuresDayDetail);
                  const dejaNotes = heuresJours.filter((h: any) => h.date === heuresDayDetail).map((h: any) => h.employe_nom);
                  const dispo = NOMS_EQUIPE.filter(n => !dejaNotes.includes(n));
                  const d0 = ajoutDebut || auto.debut;
                  const f0 = ajoutFin || auto.fin;
                  const nbH = parseFloat(calcHeures(d0, f0));
                  return (
                    <div style={{ background: "#fff8f0", border: "1.5px dashed #f0d8b8", borderRadius: "10px", padding: "0.8rem" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold", marginBottom: "0.2rem", display: "flex", alignItems: "center", gap: "5px" }}>
                        <Plus size={13} /> AJOUTER QUELQU'UN QUI A TRAVAILLÉ
                      </div>
                      <div style={{ color: "#94703f", fontSize: "0.68rem", marginBottom: "0.55rem" }}>
                        {ajoutQui ? <>Sera noté <strong style={{ color: "#3d1a0a" }}>{ajoutQui} · {isNaN(nbH) ? "—" : nbH + " h"}</strong> ({d0}–{f0}).</>
                                  : "Choisis d'abord la personne, puis ajuste les heures si besoin."}
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", flexWrap: "wrap" }}>
                        <select value={ajoutQui} onChange={e => setAjoutQui(e.target.value)}
                          style={{ background: "#faebd7", border: "1px solid #f0d8b8", color: "#3d1a0a", borderRadius: "7px", padding: "0.35rem 0.5rem", fontSize: "0.76rem", fontFamily: "'Poppins', sans-serif" }}>
                          <option value="">Qui ?</option>
                          {dispo.map(n => <option key={n} value={n}>{n}</option>)}
                        </select>
                        <input type="time" value={d0} onChange={e => setAjoutDebut(e.target.value)}
                          style={{ background: "#faebd7", border: "1px solid #f0d8b8", color: "#3d1a0a", borderRadius: "7px", padding: "0.3rem 0.4rem", fontSize: "0.74rem", fontFamily: "'Poppins', sans-serif", width: "5.6rem" }} />
                        <input type="time" value={f0} onChange={e => setAjoutFin(e.target.value)}
                          style={{ background: "#faebd7", border: "1px solid #f0d8b8", color: "#3d1a0a", borderRadius: "7px", padding: "0.3rem 0.4rem", fontSize: "0.74rem", fontFamily: "'Poppins', sans-serif", width: "5.6rem" }} />
                        <button onClick={async () => {
                            await inscrireATravaille(heuresDayDetail, ajoutQui, ajoutDebut || undefined, ajoutFin || undefined);
                            setAjoutQui(""); setAjoutDebut(""); setAjoutFin("");
                          }}
                          disabled={!ajoutQui}
                          style={{ background: ajoutQui ? "#3d1a0a" : "#e8d8c4", color: "#fff", border: "none", borderRadius: "7px", padding: "0.35rem 0.8rem", fontSize: "0.76rem", fontWeight: 700, cursor: ajoutQui ? "pointer" : "default", fontFamily: "'Poppins', sans-serif" }}>
                          Ajouter
                        </button>
                      </div>
                      {dispo.length === 0 && (
                        <div style={{ color: "#94703f", fontSize: "0.68rem", marginTop: "0.4rem" }}>
                          Tout le monde a déjà ses heures notées ce jour-là.
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* Remplacements du jour : la personne remplacée le voit ici. */}
                {(() => {
                  const remps = [
                    ...horaires.filter(h => normalizeDate(h.date) === heuresDayDetail && h.est_remplacement && h.remplace_nom),
                    ...declarantsDuJour(heuresDayDetail).filter((h: any) => h.remplace_nom),
                  ];
                  if (remps.length === 0) return null;
                  return (
                    <div style={{ background: "#fff6e8", border: "1px solid #f5a62344", borderRadius: "10px", padding: "0.8rem" }}>
                      <div style={{ color: "#c98a17", fontSize: "0.68rem", fontWeight: "bold", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "5px" }}>
                        <RefreshCw size={13} /> REMPLACEMENT
                      </div>
                      {remps.map(h => (
                        <div key={h.id} style={{ fontSize: "0.85rem", padding: "0.2rem 0", display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                          <span style={{ ...pastilleEmp(h.remplace_nom), fontSize: "0.75rem" }}>{h.remplace_nom}</span>
                          <span style={{ color: "#8a6238", fontSize: "0.78rem" }}>s'est fait remplacer par</span>
                          <span style={{ ...pastilleEmp(h.employe_nom), fontSize: "0.75rem" }}>{h.employe_nom}</span>
                        </div>
                      ))}
                    </div>
                  );
                })()}

                {/* A réellement bossé */}
                <div style={{ background: "#f0fff4", borderRadius: "10px", padding: "0.8rem" }}>
                  <div style={{ color: "#4caf50", fontSize: "0.68rem", fontWeight: "bold", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "5px" }}><CheckCircle size={12} /> A TRAVAILLÉ</div>
                  {travailleurs.length === 0 ? <div style={{ color: "#94703f", fontSize: "0.8rem" }}>Aucune heure déclarée</div>
                    : travailleurs.map(h => (
                      <div key={h.id} style={{ display: "flex", justifyContent: "space-between", padding: "0.2rem 0", fontSize: "0.85rem" }}>
                        <span style={{ color: "#3d1a0a", display: "flex", alignItems: "center", gap: "6px" }}><User size={13} color="#8a6238" /> {h.employe_nom}</span>
                        <span style={{ color: "#4caf50", fontWeight: "bold" }}>{Number(h.heures).toFixed(1).replace(".0", "")} h</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          );
        })()}

        {/* Header */}
        <div style={{ background: "#fff8f0", padding: "1rem 1.2rem", borderBottom: "1.5px solid #f0d8b8", position: "sticky", top: 0, zIndex: 30 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
            <h1 style={{ color: "#e8213a", fontSize: "1.1rem", margin: 0, fontWeight: "bold", display: "flex", alignItems: "center", gap: "7px" }}><Calendar size={18} /> Horaires</h1>
            <div style={{ display: "flex", gap: "0.4rem" }}>
              <select value={horaireRestaurant} onChange={e => { setHoraireRestaurant(e.target.value); setHoraires([]); fetchHoraires(e.target.value); }}
                style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#e8213a", borderRadius: "8px", padding: "0.3rem 0.4rem", fontSize: "0.75rem", fontFamily: "'Poppins', sans-serif", maxWidth: "6.6rem" }}>
                {RESTAURANTS.map(r => <option key={r.id} value={r.id}>{r.id === "rue-neuve" ? "Rue Neuve" : r.name.replace("Sekai ", "")}</option>)}
              </select>
              <button onClick={() => fetchHoraires(horaireRestaurant)}
                style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#8a6238", borderRadius: "8px", padding: "0.3rem 0.6rem", fontSize: "0.8rem", cursor: "pointer" }}><RefreshCw size={16} /></button>
              <button onClick={() => {
                setAddHoraireDate("");
                setAddHoraireDebut("11:30");
                setAddHoraireFin("20:30");
                setAddHoraireIsRemplacement(false);
                setAddHoraireExtra(false);
                setAddHoraireEmploye("");
                setAddHoraireExtranom("");
                setAddHoraireRemplaceNom("");
                setShowAddHoraire(true);
              }} style={{ background: "#e8213a", border: "none", color: "#fff", borderRadius: "8px", padding: "0.3rem 0.7rem", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.78rem", cursor: "pointer", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: "4px" }}><Plus size={14} /> Ajouter</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.4rem", overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
            {ongletsHoraires(horaireView)}
          </div>
        </div>

        <div style={{ padding: "0.8rem 1.1rem" }}>

          {horaireLoading && (
            <div style={{ textAlign: "center", padding: "3rem", color: "#e8213a" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>⏳</div>
              <div style={{ fontSize: "0.85rem" }}>Chargement...</div>
            </div>
          )}

          {!horaireLoading && <>

          {/* ── HEURES (calendrier simple) ── */}
          {horaireView === "heures" && (() => {
            // Employé regardé : admin choisit, sinon soi-même
            const employeVu = (isAdmin && heuresEmployeFilter) ? heuresEmployeFilter : (isAdmin ? "" : currentUser?.prenom);
            const [an, moisNum] = heuresMois.split("-").map(Number);
            const premierJour = new Date(an, moisNum - 1, 1);
            const nbJours = new Date(an, moisNum, 0).getDate();
            // getDay: 0=dim..6=sam → on veut lundi=0
            const offset = (premierJour.getDay() + 6) % 7;
            const moisLabel = premierJour.toLocaleDateString("fr-BE", { month: "long", year: "numeric" });
            const changeMois = (delta: number) => {
              const d = new Date(an, moisNum - 1 + delta, 1);
              setHeuresMois(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`);
            };
            // Heures du mois pour l'employé vu
            const heuresMoisData = heuresJours.filter(h => h.date.startsWith(heuresMois) && (employeVu === "" || h.employe_nom === employeVu));
            const totalMois = heuresMoisData.reduce((s, h) => s + (parseFloat(h.heures) || 0), 0);
            const heuresParJour = (jour: number) => {
              const dateStr = `${heuresMois}-${String(jour).padStart(2, "0")}`;
              return heuresJours.find(h => h.date === dateStr && h.employe_nom === employeVu);
            };
            // Liste employés pour le filtre admin
            const nomsEmployes = Array.from(new Set([
              ...allUsers.filter((u: any) => u.role === "employe" || u.role === "admin").map((u: any) => u.prenom),
              ...heuresJours.map(h => h.employe_nom)
            ])).sort();
            // Vue admin "Tous" = récap par employé
            const recapParEmploye = () => {
              const map: Record<string, number> = {};
              heuresJours.filter(h => h.date.startsWith(heuresMois)).forEach(h => {
                map[h.employe_nom] = (map[h.employe_nom] || 0) + (parseFloat(h.heures) || 0);
              });
              return Object.entries(map).sort((a, b) => b[1] - a[1]);
            };
            const todayStr2 = getTodayDateStr();

            return (
              <div>
                {/* Sélecteur employé (admin) */}
                {isAdmin && (
                  <select value={heuresEmployeFilter} onChange={e => setHeuresEmployeFilter(e.target.value)}
                    style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", borderRadius: "10px", padding: "0.6rem 0.9rem", fontSize: "0.9rem", fontFamily: "'Poppins', sans-serif", width: "100%", marginBottom: "0.8rem", boxSizing: "border-box" as const }}>
                    <option value="">Tous les employés (récap)</option>
                    {nomsEmployes.map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                )}

                {/* Navigation mois */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.8rem" }}>
                  <button onClick={() => changeMois(-1)} style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", borderRadius: "8px", padding: "0.4rem 0.8rem", cursor: "pointer", fontSize: "1rem", fontWeight: "bold" }}>‹</button>
                  <div style={{ color: "#3d1a0a", fontWeight: "bold", fontSize: "1rem", textTransform: "capitalize" as const }}>{moisLabel}</div>
                  <button onClick={() => changeMois(1)} style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", borderRadius: "8px", padding: "0.4rem 0.8rem", cursor: "pointer", fontSize: "1rem", fontWeight: "bold" }}>›</button>
                </div>

                {/* Total du mois */}
                <div style={{ background: "#e8213a", borderRadius: "12px", padding: "0.9rem", marginBottom: "0.8rem", textAlign: "center" }}>
                  <div style={{ color: "#fff", fontSize: "0.72rem", fontWeight: "600", opacity: 0.9 }}>
                    {employeVu === "" ? "TOTAL ÉQUIPE CE MOIS" : `TOTAL — ${employeVu}`}
                  </div>
                  <div style={{ color: "#fff", fontSize: "2rem", fontWeight: "900" }}>{totalMois.toFixed(1).replace(".0", "")} h</div>
                </div>

                {/* Vue "Tous" pour admin = calendrier équipe + récap par employé */}
                {employeVu === "" ? (
                  <div>
                    {/* Calendrier équipe : qui a bossé chaque jour */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "0.25rem", marginBottom: "0.4rem" }}>
                      {["L","M","M","J","V","S","D"].map((j, i) => (
                        <div key={i} style={{ textAlign: "center", color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold", padding: "0.2rem 0" }}>{j}</div>
                      ))}
                      {Array.from({ length: offset }).map((_, i) => <div key={"e"+i} />)}
                      {Array.from({ length: nbJours }).map((_, i) => {
                        const jour = i + 1;
                        const dateStr = `${heuresMois}-${String(jour).padStart(2, "0")}`;
                        const travailleurs = heuresJours.filter(h => h.date === dateStr);
                        const prevus = getAutoEmployes(dateStr);
                        const nb = travailleurs.length;
                        const isToday = dateStr === todayStr2;
                        return (
                          <button key={jour} onClick={() => setHeuresDayDetail(dateStr)}
                            style={{ aspectRatio: "1", background: nb > 0 ? "#4caf50" : prevus.length > 0 ? "#fdf0d5" : "#fff8f0", border: `1.5px solid ${isToday ? "#e8213a" : nb > 0 ? "#4caf50" : "#f0d8b8"}`, borderRadius: "8px", display: "flex", flexDirection: "column" as const, alignItems: "center", justifyContent: "center", cursor: "pointer", padding: "0.1rem", fontFamily: "'Poppins', sans-serif" }}>
                            <span style={{ color: nb > 0 ? "#fff" : isToday ? "#e8213a" : "#3d1a0a", fontSize: "0.8rem", fontWeight: isToday ? "bold" : "normal" }}>{jour}</span>
                            {nb > 0 ? <span style={{ color: "#fff", fontSize: "0.6rem", fontWeight: "bold" }}>{nb}</span>
                              : prevus.length > 0 && <span style={{ color: "#94703f", fontSize: "0.58rem" }}>{prevus.length}</span>}
                          </button>
                        );
                      })}
                    </div>
                    <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center", fontSize: "0.66rem", color: "#8a6238", marginBottom: "1rem" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}><span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#4caf50", display: "inline-block" }} /> a bossé</span><span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}><span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#f5c842", display: "inline-block" }} /> prévu de base</span>
                    </div>

                    <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "bold", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "5px" }}><Users size={13} /> TOTAL PAR EMPLOYÉ</div>
                    {recapParEmploye().length === 0 && <div style={{ color: "#94703f", textAlign: "center", padding: "2rem", fontSize: "0.85rem" }}>Aucune heure déclarée ce mois</div>}
                    {recapParEmploye().map(([nom, h]) => {
                      // Qui a remplacé cette personne ce mois-ci.
                      // 🔴 La personne qui DÉCLARE ses heures EST le remplaçant : `remplace_nom`
                      // porte le nom de l'absent. Et il faut lire les DEUX sources — `horaires`
                      // (postes encodés à l'avance) et `heures_jours` (heures réellement
                      // déclarées) — sinon on rate tous ceux qui ne sont pas au planning.
                      const remplacants: Record<string, number> = {};
                      horaires.filter(r => normalizeDate(r.date).startsWith(heuresMois) && r.est_remplacement && r.remplace_nom === nom)
                        .forEach(r => { remplacants[r.employe_nom] = (remplacants[r.employe_nom] || 0) + 1; });
                      heuresJours.filter((r: any) => r.date.startsWith(heuresMois) && r.remplace_nom === nom)
                        .forEach((r: any) => { remplacants[r.employe_nom] = (remplacants[r.employe_nom] || 0) + 1; });
                      const listeRemp = Object.entries(remplacants).sort((a, b) => b[1] - a[1]);
                      return (
                      <button key={nom} onClick={() => setHeuresEmployeFilter(nom)}
                        style={{ width: "100%", background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.9rem 1rem", marginBottom: "0.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.6rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", textAlign: "left" as const }}>
                        <span style={{ minWidth: 0, flex: 1 }}>
                          <span style={{ color: "#3d1a0a", fontWeight: "600", fontSize: "0.92rem", display: "flex", alignItems: "center", gap: "7px" }}><span style={{ width: "11px", height: "11px", borderRadius: "50%", background: couleurEmploye(nom), flexShrink: 0 }} /> {nom}</span>
                          {listeRemp.length > 0 && (
                            <span style={{ display: "flex", flexWrap: "wrap" as const, alignItems: "center", gap: "4px", marginTop: "0.35rem", paddingLeft: "18px" }}>
                              <RefreshCw size={10} color="#c98a17" />
                              <span style={{ color: "#c98a17", fontSize: "0.66rem", fontWeight: 600 }}>remplacé par</span>
                              {listeRemp.map(([par, n]) => (
                                <span key={par} style={{ ...pastilleEmp(par), fontSize: "0.66rem" }}>{par}{n > 1 ? ` ×${n}` : ""}</span>
                              ))}
                            </span>
                          )}
                        </span>
                        <span style={{ color: "#e8213a", fontWeight: "bold", fontSize: "1rem", display: "flex", alignItems: "center", gap: "3px", flexShrink: 0 }}>{Number(h).toFixed(1).replace(".0", "")} h <ChevronRight size={15} /></span>
                      </button>
                      );
                    })}
                  </div>
                ) : (
                  <>
                    {/* Calendrier */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "0.25rem", marginBottom: "0.5rem" }}>
                      {["L","M","M","J","V","S","D"].map((j, i) => (
                        <div key={i} style={{ textAlign: "center", color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold", padding: "0.2rem 0" }}>{j}</div>
                      ))}
                      {Array.from({ length: offset }).map((_, i) => <div key={"e"+i} />)}
                      {Array.from({ length: nbJours }).map((_, i) => {
                        const jour = i + 1;
                        const dateStr = `${heuresMois}-${String(jour).padStart(2, "0")}`;
                        const entry = heuresParJour(jour);
                        const isToday = dateStr === todayStr2;
                        const hasHeures = !!entry;
                        // Jour où cette personne s'est fait remplacer : elle doit le
                        // voir dans son propre historique, pas seulement l'admin.
                        const remplacePar = employeVu
                          ? (horaires.find(h => normalizeDate(h.date) === dateStr && h.est_remplacement && h.remplace_nom === employeVu)
                             || heuresJours.find((h: any) => h.date === dateStr && h.remplace_nom === employeVu))
                          : null;
                        // Employé ne peut éditer que soi-même
                        const canEdit = isAdmin || employeVu === currentUser?.prenom;
                        return (
                          <button key={jour} disabled={!canEdit}
                            onClick={() => { setHeuresModalDate(dateStr); setHeuresModalExisting(entry || null); setHeuresModalValue(entry ? String(entry.heures) : ""); setShowHeuresModal(true); }}
                            style={{ position: "relative" as const, aspectRatio: "1", background: hasHeures ? "#4caf50" : "#fff8f0", border: `1.5px solid ${isToday ? "#e8213a" : hasHeures ? "#4caf50" : "#f0d8b8"}`, borderRadius: "8px", display: "flex", flexDirection: "column" as const, alignItems: "center", justifyContent: "center", cursor: canEdit ? "pointer" : "default", padding: "0.1rem", fontFamily: "'Poppins', sans-serif" }}>
                            <span style={{ color: hasHeures ? "#fff" : isToday ? "#e8213a" : "#3d1a0a", fontSize: "0.8rem", fontWeight: isToday ? "bold" : "normal" }}>{jour}</span>
                            {hasHeures && <span style={{ color: "#fff", fontSize: "0.62rem", fontWeight: "bold" }}>{Number(entry.heures).toFixed(1).replace(".0", "")}h</span>}
                            {remplacePar && (
                              <span title={`Remplacé par ${remplacePar.employe_nom}`}
                                style={{ position: "absolute" as const, top: "2px", right: "3px", width: "8px", height: "8px", borderRadius: "50%", background: "#f5a623", border: "1.5px solid #fff8f0" }} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {employeVu && (() => {
                      const mesRemplacements = [
                        ...horaires.filter(h => normalizeDate(h.date).startsWith(heuresMois) && h.est_remplacement && h.remplace_nom === employeVu)
                          .map(h => ({ id: "h" + h.id, date: normalizeDate(h.date), par: h.employe_nom })),
                        ...heuresJours.filter((h: any) => h.date.startsWith(heuresMois) && h.remplace_nom === employeVu)
                          .map((h: any) => ({ id: "j" + h.id, date: h.date, par: h.employe_nom })),
                      ].sort((a, b) => a.date.localeCompare(b.date));
                      return mesRemplacements.length > 0 && (
                      <div style={{ background: "#fff6e8", border: "1px solid #f5a62344", borderRadius: "10px", padding: "0.6rem 0.75rem", marginTop: "0.5rem" }}>
                        <div style={{ color: "#c98a17", fontSize: "0.68rem", fontWeight: 700, marginBottom: "0.35rem", display: "flex", alignItems: "center", gap: "5px" }}>
                          <RefreshCw size={12} /> JOURS OÙ TU T'ES FAIT REMPLACER
                        </div>
                        {mesRemplacements.map(r => (
                          <div key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.78rem", padding: "0.15rem 0" }}>
                            <span style={{ color: "#3d1a0a" }}>
                              {new Date(r.date + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short" })}
                            </span>
                            <span style={{ ...pastilleEmp(r.par), fontSize: "0.72rem" }}>{r.par}</span>
                          </div>
                        ))}
                      </div>
                      );
                    })()}
                    <div style={{ color: "#8a6238", fontSize: "0.72rem", textAlign: "center", marginTop: "0.5rem" }}>
                      Touche un jour pour {isAdmin || employeVu === currentUser?.prenom ? "ajouter / modifier tes heures" : "voir"}
                    </div>

                    {/* Résumé du mois en direct */}
                    <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", marginTop: "0.9rem" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "bold", marginBottom: "0.7rem", textTransform: "capitalize" as const }}>RÉSUMÉ — {moisLabel}</div>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem", marginBottom: "0.8rem" }}>
                        <div style={{ background: "#faebd7", borderRadius: "10px", padding: "0.6rem", textAlign: "center" }}>
                          <div style={{ color: "#e8213a", fontSize: "1.3rem", fontWeight: "900" }}>{heuresMoisData.length}</div>
                          <div style={{ color: "#8a6238", fontSize: "0.62rem" }}>JOURS</div>
                        </div>
                        <div style={{ background: "#faebd7", borderRadius: "10px", padding: "0.6rem", textAlign: "center" }}>
                          <div style={{ color: "#e8213a", fontSize: "1.3rem", fontWeight: "900" }}>{totalMois.toFixed(1).replace(".0", "")}</div>
                          <div style={{ color: "#8a6238", fontSize: "0.62rem" }}>HEURES</div>
                        </div>
                        <div style={{ background: "#faebd7", borderRadius: "10px", padding: "0.6rem", textAlign: "center" }}>
                          <div style={{ color: "#e8213a", fontSize: "1.3rem", fontWeight: "900" }}>{heuresMoisData.length > 0 ? (totalMois / heuresMoisData.length).toFixed(1).replace(".0", "") : "0"}</div>
                          <div style={{ color: "#8a6238", fontSize: "0.62rem" }}>MOY/JOUR</div>
                        </div>
                      </div>
                      {/* Liste des jours */}
                      {heuresMoisData.length === 0 ? (
                        <div style={{ color: "#94703f", fontSize: "0.8rem", textAlign: "center", padding: "0.5rem" }}>Aucun jour déclaré ce mois</div>
                      ) : (
                        [...heuresMoisData].sort((a, b) => a.date.localeCompare(b.date)).map(h => (
                          <div key={h.id} style={{ display: "flex", justifyContent: "space-between", padding: "0.35rem 0", borderTop: "1px solid #f0d8b8", fontSize: "0.82rem" }}>
                            <span style={{ color: "#3d1a0a", textTransform: "capitalize" as const }}>{new Date(h.date + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short" })}</span>
                            <span style={{ color: "#4caf50", fontWeight: "bold" }}>{Number(h.heures).toFixed(1).replace(".0", "")} h</span>
                          </div>
                        ))
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })()}

          {/* WEEK VIEW */}
          {horaireView === "week" && (
            <div>
              {/* Navigation entre semaines. Le gérant veut préparer la semaine
                  SUIVANTE, donc l'écran ne doit pas être figé sur la courante. */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.6rem" }}>
                <button onClick={() => setWeekOffset(weekOffset - 1)} aria-label="Semaine précédente"
                  style={{ background: "#fff8f0", border: "1px solid #efe0c9", color: "#3d1a0a", borderRadius: "10px", width: "2.2rem", height: "2.2rem", flexShrink: 0, cursor: "pointer", fontSize: "1rem", fontFamily: "'Poppins', sans-serif" }}>‹</button>
                <div style={{ textAlign: "center", lineHeight: 1.3, flex: 1, minWidth: 0 }}>
                  <div style={{ color: "#3d1a0a", fontSize: "0.88rem", fontWeight: 700 }}>
                    {(() => {
                      const f = (s: string) => new Date(s + "T12:00:00").toLocaleDateString("fr-BE", { day: "numeric", month: "short" });
                      return `${f(weekDates[0])} → ${f(weekDates[6])}`;
                    })()}
                  </div>
                  <div style={{ color: "#8a6238", fontSize: "0.68rem" }}>
                    {weekOffset === 0 ? "Semaine en cours" : weekOffset === 1 ? "Semaine prochaine"
                      : weekOffset === -1 ? "Semaine passée"
                      : weekOffset > 0 ? `Dans ${weekOffset} semaines` : `Il y a ${-weekOffset} semaines`}
                  </div>
                </div>
                {weekOffset !== 0 && (
                  <button onClick={() => setWeekOffset(0)}
                    style={{ background: "none", border: "1px solid #efe0c9", color: "#8a6238", borderRadius: "10px", padding: "0 0.6rem", height: "2.2rem", flexShrink: 0, cursor: "pointer", fontSize: "0.7rem", fontFamily: "'Poppins', sans-serif" }}>Auj.</button>
                )}
                <button onClick={() => setWeekOffset(weekOffset + 1)} aria-label="Semaine suivante"
                  style={{ background: "#fff8f0", border: "1px solid #efe0c9", color: "#3d1a0a", borderRadius: "10px", width: "2.2rem", height: "2.2rem", flexShrink: 0, cursor: "pointer", fontSize: "1rem", fontFamily: "'Poppins', sans-serif" }}>›</button>
              </div>

              {/* Résumé de la semaine + ce que l'écran sait et ne sait pas.
                  🔴 La phrase du bas n'est pas décorative : sans elle, un feu
                  orange se lit comme une prévision de CA, ce qu'il n'est pas. */}
              {(() => {
                const prev = weekDates.map(previsionJour);
                const n = (niv: string) => prev.filter(p => p.niveau === niv).length;
                const temoins = prev.filter(p => p.temoin !== null);
                const totalTemoin = temoins.reduce((a, p) => a + (p.temoin || 0), 0);
                return (
                  <div style={{ background: "#ffffff", border: "1px solid #efe0c9", borderRadius: "12px", padding: "0.7rem 0.9rem", marginBottom: "0.6rem" }}>
                    <div style={{ color: "#8a6238", fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.06em", marginBottom: "0.5rem" }}>
                      RISQUE DE JOURNÉE SOUS 700 €
                    </div>
                    <div style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", marginBottom: "0.55rem" }}>
                      {[["🔴", "rouge", "#e8213a"], ["🟠", "orange", "#f5a623"], ["🟢", "vert", "#4caf50"]].map(([emo, niv, col]) => (
                        <span key={niv} style={{ background: col + "1a", border: `1px solid ${col}44`, color: col, borderRadius: "8px", padding: "0.2rem 0.5rem", fontSize: "0.74rem", fontWeight: 700 }}>
                          {emo} {n(niv)} {n(niv) === 1 ? "jour" : "jours"}
                        </span>
                      ))}
                    </div>
                    {temoins.length > 0 && (
                      <div style={{ color: "#8a6238", fontSize: "0.7rem", marginBottom: "0.5rem" }}>
                        L'an passé, la même semaine : <b style={{ color: "#3d1a0a" }}>{Math.round(totalTemoin).toLocaleString("fr-BE")} €</b> aux bornes
                        {temoins.length < 7 && <span style={{ opacity: 0.7 }}> · sur {temoins.length} jours mesurés</span>}
                        <span style={{ opacity: 0.7 }}> · soit {Math.round(totalTemoin / temoins.length)} €/jour</span>
                      </div>
                    )}
                    <div style={{ color: "#8a6238", fontSize: "0.65rem", lineHeight: 1.5, borderTop: "1px solid #efe0c9", paddingTop: "0.5rem" }}>
                      Le feu vient du <b style={{ color: "#8a6238" }}>jour de semaine</b> et des
                      <b style={{ color: "#8a6238" }}> événements annoncés</b>. Le chiffre de l'an passé est
                      indicatif : il se trompe 57 % du temps et ne compte pas dans le feu.
                      Chaque jour porte une <b style={{ color: "#8a6238" }}>prévision</b> et ses facteurs —
                      jour de semaine, tendance récente, saison, cycle de paie, pluie, événement — et les
                      journées <b style={{ color: "#f5a623" }}>sous 750 €</b> sont signalées.
                      🔴 <b style={{ color: "#8a6238" }}>Lire la fourchette, pas le chiffre</b> : le modèle se
                      trompe de ±178 € par jour, et 30 % des jours seulement tombent à ±100 € près.
                      La semaine est le premier niveau où le signal dépasse le bruit.
                    </div>
                  </div>
                );
              })()}
              {/* Légende : qui travaille cette semaine, et sa couleur. */}
              {(() => {
                const gens = Array.from(new Set([
                  ...weekDates.flatMap(d => getAutoEmployes(d)),
                  ...horaires.filter(h => weekDates.includes(normalizeDate(h.date))).map(h => h.employe_nom),
                ].filter(Boolean))).sort((a, b) => a.localeCompare(b, "fr"));
                if (gens.length === 0) return null;
                return (
                  <div style={{ background: "#ffffff", border: "1px solid #efe0c9", borderRadius: "12px", padding: "0.7rem 0.9rem", marginBottom: "0.6rem" }}>
                    <div style={{ color: "#8a6238", fontSize: "0.66rem", fontWeight: 700, letterSpacing: "0.06em", marginBottom: "0.5rem" }}>
                      QUI TRAVAILLE CETTE SEMAINE · {gens.length}
                    </div>
                    <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
                      {gens.map(n => (
                        <span key={n} style={{ ...pastilleEmp(n), fontSize: "0.72rem", display: "inline-flex", alignItems: "center", gap: "5px" }}>
                          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: couleurEmploye(n), flexShrink: 0 }} />
                          {n}
                        </span>
                      ))}
                    </div>
                    <div style={{ color: "#8a6238", fontSize: "0.62rem", marginTop: "0.5rem" }}>
                      Contour plein = prévu · pointillés = extra · flèche = remplacement
                    </div>
                  </div>
                );
              })()}
              {weekDates.map(dateStr => {
                const autoEmps = getAutoEmployes(dateStr);
                const autoH = getAutoHoraire(dateStr);
                const encoded = horaires.filter(h => normalizeDate(h.date) === dateStr);
                const isToday = dateStr === todayStr;
                return (
                  <div key={dateStr} style={{ background: isToday ? "#f5fff8" : "#ffffff", border: `1px solid ${isToday ? "#bfe6c8" : "#efe0c9"}`, borderRadius: "12px", padding: "0.85rem 1rem", marginBottom: "0.5rem" }}>
                    {/* Day header */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                      <div>
                        <span onClick={() => setHeuresDayDetail(dateStr)}
                          style={{ color: isToday ? "#2e7d32" : "#3d1a0a", fontSize: "0.85rem", fontWeight: "bold", textTransform: "capitalize", cursor: "pointer", textDecoration: "underline", textDecorationColor: "#efe0c9", textUnderlineOffset: "3px" }}>{formatDateShort(dateStr)}</span>
                        {isToday && <span style={{ color: "#4caf50", fontSize: "0.72rem", marginLeft: "0.4rem" }}>· Aujourd'hui</span>}
                        <span style={{ color: "#8a6238", fontSize: "0.72rem", marginLeft: "0.5rem" }}>{autoH.debut}-{autoH.fin}</span>
                        {(() => {
                          const cible = effectifCible(dateStr);
                          const equipe = equipeDuJour(dateStr);
                          const ecart = equipe.length - cible;
                          const c = ecart === 0 ? "#4caf50" : ecart < 0 ? "#e8213a" : "#f5a623";
                          return (
                            <span style={{ marginLeft: "0.5rem", color: c, fontSize: "0.7rem", fontWeight: 700, border: `1px solid ${c}55`, background: c + "1a", borderRadius: "6px", padding: "0.1rem 0.4rem" }}>
                              {equipe.length}/{cible}
                              {ecart < 0 && ` · il manque ${-ecart}`}
                              {ecart > 0 && ` · ${ecart} en trop`}
                            </span>
                          );
                        })()}
                      </div>
                      {dateStr >= todayStr && (
                        <button onClick={() => {
                          const h = getAutoHoraire(dateStr);
                          setAddHoraireDate(dateStr);
                          setAddHoraireDebut(h.debut);
                          setAddHoraireFin(h.fin);
                          // Journée déjà au complet : la personne ajoutée vient
                          // forcément à la place de quelqu'un. On pré-règle le
                          // formulaire sur « remplacement » plutôt que de laisser
                          // créer un troisième poste fantôme.
                          setAddHoraireIsRemplacement(isSuperAdmin && ecartEffectif(dateStr) >= 0);
                          setAddHoraireExtra(false);
                          setAddHoraireEmploye("");
                          setAddHoraireRemplaceNom("");
                          setShowAddHoraire(true);
                        }} style={{ background: "#e8213a", border: "none", color: "#fff", borderRadius: "50%", width: "1.8rem", height: "1.8rem", cursor: "pointer", fontSize: "1.1rem", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                      )}
                    </div>
                    {/* Prévision du jour : niveau de risque, témoin de l'année
                        passée (indicatif), météo. Jamais un CA prédit. */}
                    {(() => {
                      const p = previsionJour(dateStr);
                      const col = p.niveau === "rouge" ? "#e8213a" : p.niveau === "orange" ? "#f5a623" : "#4caf50";
                      const pastille = p.niveau === "rouge" ? "🔴" : p.niveau === "orange" ? "🟠" : "🟢";
                      // Trois colonnes de largeur FIXE et identiques d'un jour à
                      // l'autre : c'est ce qui rend la semaine lisible en
                      // descendant l'écran, au lieu de phrases qui se décalent.
                      const tuile = (titre: string, valeur: string, bas: string, dim?: boolean) => (
                        <div style={{ minWidth: 0 }}>
                          <div style={{ color: "#8a6238", fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.05em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{titre}</div>
                          <div style={{ color: dim ? "#8a6238" : "#3d1a0a", fontSize: "0.86rem", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>{valeur}</div>
                          <div style={{ color: "#8a6238", fontSize: "0.6rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{bas}</div>
                        </div>
                      );
                      const dowJ = new Date(dateStr + "T12:00:00").getDay();
                      return (
                        <div style={{ background: col + "12", border: `1px solid ${col}44`, borderRadius: "9px", padding: "0.55rem 0.7rem", marginBottom: "0.5rem" }}>
                          <div style={{ color: col, fontSize: "0.74rem", fontWeight: 700, display: "flex", alignItems: "flex-start", gap: "5px", marginBottom: "0.5rem" }}>
                            <span style={{ flexShrink: 0 }}>{pastille}</span><span>{p.raison}</span>
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
                            {tuile(
                              `MOY. ${jourNomCourt(dowJ).slice(0, 3).toUpperCase()}`,
                              p.st ? `${Math.round(p.st.moyenne).toLocaleString("fr-BE")} €` : "—",
                              p.st ? `± ${Math.round(p.st.sigma).toLocaleString("fr-BE")} €` : "pas de données",
                              !p.st
                            )}
                            {tuile(
                              "L'AN PASSÉ",
                              p.temoin !== null ? `${Math.round(p.temoin).toLocaleString("fr-BE")} €` : "—",
                              p.temoin !== null ? "indicatif" : "pas de témoin",
                              p.temoin === null
                            )}
                            {tuile(
                              "MÉTÉO",
                              p.meteo && typeof p.meteo.tmax === "number" ? `${Math.round(p.meteo.tmax)}°` : "—",
                              p.meteo ? `${meteoLabel(p.meteo.code)} · ${(p.meteo.pluie ?? 0).toFixed(1)} mm` : "hors prévision",
                              !p.meteo
                            )}
                          </div>
                          {/* 🔴 LA PRÉVISION EST AFFICHÉE SUR CHAQUE JOUR — décision
                              du gérant du 29/11/2026, qui RENVERSE la règle « aucun CA
                              prédit » posée le même jour. Son motif : « pour qu'on
                              puisse encore plus s'adapter ». C'est un choix assumé,
                              pas un oubli : ne pas le « corriger » en remasquant le
                              montant.
                              🔴 MAIS LA FOURCHETTE EST OBLIGATOIRE À CÔTÉ. Le backtest
                              en aveugle sur 122 jours donne ±178 € d'erreur moyenne, et
                              30 % des jours seulement tombent à ±100 € près. Un chiffre
                              seul se lirait comme une certitude. Ne jamais retirer la
                              ligne de fourchette ni la liste des facteurs : c'est ce
                              qui empêche de prendre l'estimation pour une mesure. */}
                          {p.estim !== null && (
                            <div style={{ marginTop: "0.5rem", paddingTop: "0.5rem", borderTop: `1px solid ${col}33` }}>
                              <div style={{ display: "flex", alignItems: "baseline", gap: "0.45rem", flexWrap: "wrap" }}>
                                <span style={{ color: "#8a6238", fontSize: "0.58rem", fontWeight: 700, letterSpacing: "0.05em" }}>PRÉVISION</span>
                                <span style={{ color: p.estim < 750 ? "#f5a623" : "#3d1a0a", fontSize: "0.92rem", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
                                  ~{Math.round(p.estim / 5) * 5} €
                                </span>
                                <span style={{ color: "#8a6238", fontSize: "0.62rem", fontVariantNumeric: "tabular-nums" }}>
                                  entre {Math.max(0, Math.round((p.estim - 178) / 5) * 5).toLocaleString("fr-BE")} et {(Math.round((p.estim + 178) / 5) * 5).toLocaleString("fr-BE")} €
                                </span>
                                {p.estim < 750 && (
                                  <span style={{ color: "#f5a623", fontSize: "0.62rem", fontWeight: 700 }}>⚠️ sous 750 €</span>
                                )}
                              </div>
                              <div style={{ color: "#8a6238", fontSize: "0.64rem", marginTop: "0.2rem" }}>
                                {p.facteurs.map(f => (f.sens === "-" ? "↓ " : f.sens === "+" ? "↑ " : "") + f.nom).join(" · ")}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })()}
                    {/* Abdel seul peut désigner qui s'est fait remplacer. Proposé
                        uniquement les jours où il y a plus de monde que prévu et
                        qu'aucun remplacement n'a encore été noté. */}
                    {isSuperAdmin && (() => {
                      // Même logique que la fiche du jour : ceux qui ont déclaré
                      // des heures sans figurer au planning sont des remplaçants.
                      const cycle = prevusDuJour(dateStr);
                      const aDesigner = declarantsDuJour(dateStr)
                        .filter((h: any) => !h.remplace_nom && !cycle.includes(h.employe_nom));
                      if (aDesigner.length === 0) return null;
                      return (
                        <div style={{ background: "#fff4dc", border: "1px solid #f5a62355", borderRadius: "9px", padding: "0.6rem 0.7rem", marginBottom: "0.5rem" }}>
                          <div style={{ color: "#f5a623", fontSize: "0.7rem", fontWeight: 700, marginBottom: "0.4rem" }}>
A travaillé sans être au planning — qui a été remplacé ?
                          </div>
                          {aDesigner.map((h: any) => (
                            <div key={h.id} style={{ display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.3rem", flexWrap: "wrap" }}>
                              <span style={{ ...pastilleEmp(h.employe_nom), fontSize: "0.72rem" }}>{h.employe_nom}</span>
                              <span style={{ color: "#8a6238", fontSize: "0.7rem" }}>remplace</span>
                              <select defaultValue="" onChange={e => { if (e.target.value) designerRemplaceHeures(h.id, e.target.value); }}
                                style={{ background: "#fff8f0", border: "1px solid #efe0c9", color: "#3d1a0a", borderRadius: "7px", padding: "0.3rem 0.5rem", fontSize: "0.74rem", fontFamily: "'Poppins', sans-serif" }}>
                                <option value="">choisir…</option>
                                {cycle.filter(n => n !== h.employe_nom).map(n => <option key={n} value={n}>{n}</option>)}
                              </select>
                            </div>
                          ))}
                        </div>
                      );
                    })()}

                    {/* Workers */}
                    <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                      {autoEmps.map(emp => (
                        <span key={emp} style={pastilleEmp(emp)}>{emp}</span>
                      ))}
                      {encoded.filter(h => !h.extra && !h.est_remplacement).map(h => (
                        <span key={h.id} style={pastilleEmp(h.employe_nom)}>
                          {h.employe_nom}
                          {isSuperAdmin && <button onClick={() => handleDeleteHoraire(h.id)} style={{ background: "none", border: "none", color: "#e57373", cursor: "pointer", fontSize: "0.7rem", marginLeft: "0.3rem" }}><X size={16} /></button>}
                        </span>
                      ))}
                      {encoded.filter(h => h.extra).map(h => (
                        <span key={h.id} style={pastilleEmp(h.employe_nom, "extra")}>
                          {h.employe_nom}
                          {isSuperAdmin && <button onClick={() => handleDeleteHoraire(h.id)} style={{ background: "none", border: "none", color: "#e57373", cursor: "pointer", fontSize: "0.7rem", marginLeft: "0.3rem" }}><X size={16} /></button>}
                        </span>
                      ))}
                      {encoded.filter(h => h.est_remplacement).map(h => (
                        <span key={h.id} style={pastilleEmp(h.employe_nom, "remplacement")}>
                          {h.employe_nom}→{h.remplace_nom}
                          {isSuperAdmin && <button onClick={() => handleDeleteHoraire(h.id)} style={{ background: "none", border: "none", color: "#e57373", cursor: "pointer", fontSize: "0.7rem", marginLeft: "0.3rem" }}><X size={16} /></button>}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* REMPLACEMENTS VIEW */}
          {horaireView === "remplacements" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "bold" }}>Remplacements du mois</div>
                <input type="month" value={remplacementMois} onChange={e => setRemplacementMois(e.target.value)}
                  style={{ background: "#faebd7", border: "1.5px solid #3d1a0a", color: "#e8213a", borderRadius: "8px", padding: "0.3rem 0.5rem", fontSize: "0.75rem", fontFamily: "'Poppins', sans-serif", outline: "none" }} />
              </div>
              {Object.keys(remplacementsParPersonne).length === 0 && (
                <div style={{ color: "#94703f", fontSize: "0.82rem", textAlign: "center", padding: "2rem" }}>Aucun remplacement sur cette période</div>
              )}
              {(isAdmin
                ? Object.entries(remplacementsParPersonne)
                : Object.entries(remplacementsParPersonne).filter(([nom]) => nom === currentUser.prenom)
              ).map(([nom, stats]: [string, any]) => (
                <div key={nom} style={{ background: "#fff8f0", border: "1px solid #3a1a1a", borderRadius: "12px", padding: "1rem", marginBottom: "0.75rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                    <div style={{ color: "#e8213a", fontSize: "0.95rem", fontWeight: "bold" }}>{nom}</div>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <span style={{ background: "#fff0f0", color: "#e57373", borderRadius: "8px", padding: "0.2rem 0.6rem", fontSize: "0.78rem" }}>{stats.count} jour{stats.count > 1 ? "s" : ""}</span>
                      <span style={{ background: "#1a1a2a", color: "#8888ff", borderRadius: "8px", padding: "0.2rem 0.6rem", fontSize: "0.78rem" }}>{stats.heures.toFixed(1)}h</span>
                    </div>
                  </div>
                  {stats.details.map((h: any) => (
                    <div key={h.id} style={{ borderTop: "1px solid #2a1a1a", paddingTop: "0.4rem", marginTop: "0.4rem", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.78rem" }}>
                      <span style={{ color: "#777", textTransform: "capitalize" }}>{formatDateShort(normalizeDate(h.date))}</span>
                      <span style={{ color: "#8a6238" }}>remplacé par <span style={{ color: "#3d1a0a" }}>{h.employe_nom}</span></span>
                      <span style={{ color: "#8a6238" }}>{h.heure_debut.slice(0,5)}-{h.heure_fin.slice(0,5)}</span>
                      {/* Supprimable seulement si l'entrée vient de `horaires` :
                          celles issues des heures déclarées portent un id « j… »
                          et se corrigent depuis la fiche du jour. */}
                      {isSuperAdmin && typeof h.id === "number" && (
                        <button onClick={() => handleDeleteHoraire(h.id)} style={{ background: "none", border: "none", color: "#e57373", cursor: "pointer", fontSize: "0.85rem", padding: "0 0.2rem" }}><Trash2 size={15} /></button>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
          {/* EVENTS VIEW */}
          {horaireView === "events" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "5px" }}><PartyPopper size={14} /> Events du mois</div>
                <div style={{ display: "flex", gap: "0.4rem" }}>
                  <input type="month" value={eventMois} onChange={e => setEventMois(e.target.value)}
                    style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#e8213a", borderRadius: "8px", padding: "0.3rem 0.5rem", fontSize: "0.75rem", fontFamily: "'Poppins', sans-serif", outline: "none" }} />
                  {isAdmin && (
                    <button onClick={() => {
                      setNewEventDate(getTodayDateStr());
                      setNewEventLabel(""); setNewEventStand(""); setNewEventEmployes([]); setNewEventNote("");
                      setShowAddEvent(true);
                    }} style={{ background: "#e8213a", border: "none", color: "#fff", borderRadius: "8px", padding: "0.3rem 0.7rem", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.78rem", cursor: "pointer" }}>+ Event</button>
                  )}
                </div>
              </div>

              {(() => {
                const moisPlanning = eventsPlanning.filter(ev => normalizeDate(ev.event_date).startsWith(eventMois))
                  .sort((a, b) => normalizeDate(a.event_date).localeCompare(normalizeDate(b.event_date)));

                if (moisPlanning.length === 0) {
                  return <div style={{ color: "#94703f", fontSize: "0.82rem", textAlign: "center", padding: "2rem" }}>Aucun event ce mois-ci</div>;
                }

                return moisPlanning.map((ev: any) => {
                  const dateStr = normalizeDate(ev.event_date);
                  const participants = eventWorkers.filter((w: any) => normalizeDate(w.event_date) === dateStr && w.event_label === ev.label && (w.event_stand || "") === (ev.stand || ""));
                  const maParticipation = participants.find((w: any) => w.employe_nom === currentUser.prenom);
                  return (
                    <div key={ev.id} style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", marginBottom: "0.75rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                        <div>
                          <div style={{ color: "#e8213a", fontSize: "0.95rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}><PartyPopper size={15} /> {ev.label}</div>
                          <div style={{ color: "#8a6238", fontSize: "0.78rem", marginTop: "0.2rem", textTransform: "capitalize", display: "flex", alignItems: "center", gap: "5px" }}>
                            <Calendar size={12} /> {formatDateShort(dateStr)}
                            {ev.stand && <span style={{ marginLeft: "0.5rem" }}>· {ev.stand === "event-1" ? "Event 1" : "Event 2"}</span>}
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                          <span style={{ background: "#fff0f0", color: "#e8213a", borderRadius: "10px", padding: "0.2rem 0.6rem", fontSize: "0.78rem", fontWeight: "bold" }}>
                            {participants.length} pers.
                          </span>
                          {isAdmin && (
                            <button onClick={() => handleDeleteEventPlanning(ev)}
                              style={{ background: "none", border: "none", color: "#94703f", cursor: "pointer", padding: 0 }}><Trash2 size={15} /></button>
                          )}
                        </div>
                      </div>

                      {/* Bouton participation (employé + admin) */}
                      <button onClick={() => toggleParticipation(ev, currentUser.prenom, maParticipation?.id)}
                        style={{ width: "100%", background: maParticipation ? "#4caf50" : "#e8213a", color: "#fff", border: "none", borderRadius: "10px", padding: "0.7rem", fontSize: "0.9rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif", marginBottom: participants.length ? "0.6rem" : 0 }}>
                        {maParticipation ? "Tu participes — clique pour retirer" : "J'ai participé / je participe"}
                      </button>

                      {participants.length > 0 && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                          {participants.map((it: any) => (
                            <span key={it.id} style={{ background: it.employe_nom === currentUser.prenom ? "#f0fff4" : "#faebd7", color: "#3d1a0a", borderRadius: "8px", padding: "0.3rem 0.7rem", fontSize: "0.82rem", border: `1px solid ${it.employe_nom === currentUser.prenom ? "#4caf5066" : "#f0d8b8"}`, display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                              <User size={12} color="#8a6238" /> {it.employe_nom}
                              {isAdmin && (
                                <button onClick={() => handleDeleteEventWorker(it.id)}
                                  style={{ background: "none", border: "none", color: "#e57373", cursor: "pointer", fontSize: "0.85rem", padding: 0, lineHeight: 1 }}><X size={16} /></button>
                              )}
                            </span>
                          ))}
                        </div>
                      )}
                      {ev.note && (
                        <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.5rem", borderTop: "1px solid #f0d8b8", paddingTop: "0.4rem", display: "flex", alignItems: "center", gap: "5px" }}>
                          <Star size={12} /> {ev.note}
                        </div>
                      )}
                    </div>
                  );
                });
              })()}
            </div>
          )}

          {/* EVENT ADD MODAL */}
          {showAddEvent && (
            <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
              <div style={{ background: "#fff8f0", borderRadius: "16px 16px 0 0", padding: "1.2rem", width: "100%", display: "flex", flexDirection: "column", gap: "0.7rem", maxHeight: "90vh", overflowY: "auto" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem", display: "flex", alignItems: "center", gap: "6px" }}><PartyPopper size={16} /> Nouvel event</div>
                  <button onClick={() => setShowAddEvent(false)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
                </div>

                <input value={newEventLabel} onChange={e => setNewEventLabel(e.target.value)} placeholder="Nom de l'event (ex: Made in Asia 2026)..."
                  style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" }} />

                <input type="date" value={newEventDate} onChange={e => setNewEventDate(e.target.value)}
                  style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" }} />

                <select value={newEventStand} onChange={e => setNewEventStand(e.target.value)}
                  style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                  <option value="">Aucun stand spécifique (optionnel)</option>
                  <option value="event-1">Event 1</option>
                  <option value="event-2">Event 2</option>
                </select>

                <div style={{ color: "#8a6238", fontSize: "0.78rem", marginTop: "0.3rem", display: "flex", alignItems: "center", gap: "5px" }}><Users size={13} /> Pré-assigner des personnes <span style={{ color: "#94703f" }}>(optionnel)</span></div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {NOMS_EQUIPE.map(nom => {
                    const sel = newEventEmployes.includes(nom);
                    return (
                      <button key={nom} onClick={() => toggleEventEmploye(nom)}
                        style={{ background: sel ? "#e8213a" : "#faebd7", color: sel ? "#fff" : "#3d1a0a", border: `1.5px solid ${sel ? "#e8213a" : "#f0d8b8"}`, borderRadius: "20px", padding: "0.4rem 0.9rem", fontSize: "0.85rem", fontFamily: "'Poppins', sans-serif", cursor: "pointer", fontWeight: sel ? "bold" : "normal", display: "inline-flex", alignItems: "center", gap: "5px" }}>
                        {sel ? <Check size={14} /> : <Plus size={14} />} {nom}
                      </button>
                    );
                  })}
                </div>

                <textarea value={newEventNote} onChange={e => setNewEventNote(e.target.value)} placeholder="Note (optionnel)..." rows={2}
                  style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.9rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box", resize: "none" }} />

                <button onClick={handleAddEvent}
                  disabled={!newEventLabel.trim() || !newEventDate}
                  style={{ background: "#e8213a", color: "#ffffff", border: "none", padding: "0.9rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%", opacity: (!newEventLabel.trim() || !newEventDate) ? 0.5 : 1 }}>
                  Créer l'event{newEventEmployes.length > 0 ? ` (${newEventEmployes.length} pré-assigné${newEventEmployes.length > 1 ? "s" : ""})` : ""}
                </button>
              </div>
            </div>
          )}

          {/* STATS VIEW */}
          {horaireView === "stats" && (
            <div>
              {/* ── COMBIEN DE FOIS CHACUN S'EST FAIT REMPLACER ── */}
              {(() => {
                const duMois = tousRemplacements().filter(r => dansPeriodeDu10(r.date, remplacementMois));
                const [ouvert, setOuvert] = [remplaceDetail, setRemplaceDetail];
                // Jours travaillés en plus : les journées où la personne a bossé
                // alors qu'elle n'était PAS au cycle de base ce jour-là.
                const joursEnPlus = (nom: string) => {
                  const dates = new Set<string>();
                  const garder = (d: string) => {
                    if (!dansPeriodeDu10(d, remplacementMois)) return;
                    if (!getAutoEmployes(d).includes(nom)) dates.add(d);
                  };
                  heuresJours.forEach((h: any) => { if (h.employe_nom === nom) garder(String(h.date).slice(0, 10)); });
                  horaires.forEach((h: any) => { if (h.employe_nom === nom) garder(normalizeDate(h.date)); });
                  return Array.from(dates).sort();
                };
                const lignes = GERANTS_FIXES.map(nom => ({
                  nom,
                  total: duMois.filter(r => r.remplace === nom).length,
                  details: duMois.filter(r => r.remplace === nom),
                  enPlus: joursEnPlus(nom),
                })).sort((a, b) => (b.total + b.enPlus.length) - (a.total + a.enPlus.length));
                const max = Math.max(1, ...lignes.map(l => l.total));
                const totalGeneral = lignes.reduce((t, l) => t + l.total, 0);
                const totalEnPlus = lignes.reduce((t, l) => t + l.enPlus.length, 0);
                const nomDuMois = libellePeriodeDu10(remplacementMois);
                return (
                  <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", marginBottom: "0.9rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.15rem" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.06em" }}>
                        REMPLACEMENTS ENTRE GÉRANTS
                      </div>
                      <input type="month" value={remplacementMois} onChange={e => setRemplacementMois(e.target.value)}
                        style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#e8213a", borderRadius: "8px", padding: "0.25rem 0.45rem", fontSize: "0.72rem", fontFamily: "'Poppins', sans-serif", flexShrink: 0, outline: "none" }} />
                    </div>
                    <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.8rem" }}>
                      {nomDuMois} · {totalGeneral} remplacement{totalGeneral > 1 ? "s" : ""}
                      {totalEnPlus > 0 && <> · <span style={{ color: "#1f6e42", fontWeight: 700 }}>{totalEnPlus} jour{totalEnPlus > 1 ? "s" : ""} en plus</span></>}
                    </div>
                    <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem", fontSize: "0.6rem", color: "#94703f", marginBottom: "0.3rem", paddingRight: "2px" }}>
                      <span style={{ width: "30px", textAlign: "right" as const }}>remp.</span>
                      <span style={{ width: "38px", textAlign: "right" as const }}>en plus</span>
                    </div>
                    {lignes.map(l => (
                      <div key={l.nom} style={{ marginBottom: "0.55rem" }}>
                        <div onClick={() => setOuvert(ouvert === l.nom ? "" : l.nom)}
                          style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: (l.total || l.enPlus.length) ? "pointer" : "default" }}>
                          <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: couleurEmploye(l.nom), flexShrink: 0 }} />
                          <span style={{ width: "74px", color: "#3d1a0a", fontSize: "0.8rem", fontWeight: 600, flexShrink: 0 }}>{l.nom}</span>
                          <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "9px" }}>
                            <div style={{ width: `${(l.total / max) * 100}%`, height: "9px", borderRadius: "20px", background: couleurEmploye(l.nom) }} />
                          </div>
                          <span style={{ width: "30px", textAlign: "right" as const, color: l.total ? "#3d1a0a" : "#c8a878", fontSize: "0.9rem", fontWeight: 800 }}>{l.total}</span>
                          <span style={{ width: "38px", textAlign: "right" as const, color: l.enPlus.length ? "#1f6e42" : "#d8c4a8", fontSize: "0.9rem", fontWeight: 800 }}>
                            {l.enPlus.length ? "+" + l.enPlus.length : "—"}
                          </span>
                        </div>
                        {ouvert === l.nom && l.enPlus.length > 0 && (
                          <div style={{ marginTop: "0.4rem", marginLeft: "1.2rem", borderLeft: "2px solid #1f6e4233", paddingLeft: "0.6rem" }}>
                            <div style={{ color: "#1f6e42", fontSize: "0.66rem", fontWeight: 700, marginBottom: "0.15rem" }}>JOURS EN PLUS</div>
                            {l.enPlus.map(d => (
                              <div key={d} style={{ fontSize: "0.74rem", color: "#8a6238", textTransform: "capitalize" as const, padding: "0.1rem 0" }}>
                                {new Date(d + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short", year: "2-digit" })}
                              </div>
                            ))}
                          </div>
                        )}
                        {ouvert === l.nom && l.details.length > 0 && (
                          <div style={{ marginTop: "0.4rem", marginLeft: "1.2rem", borderLeft: `2px solid ${couleurEmploye(l.nom)}33`, paddingLeft: "0.6rem" }}>
                            <div style={{ color: "#c98a17", fontSize: "0.66rem", fontWeight: 700, marginBottom: "0.15rem" }}>S'EST FAIT REMPLACER</div>
                            {l.details.map(r => (
                              <div key={r.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.74rem", padding: "0.12rem 0" }}>
                                <span style={{ color: "#8a6238", textTransform: "capitalize" as const }}>
                                  {new Date(r.date + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short", year: "2-digit" })}
                                </span>
                                <span style={{ ...pastilleEmp(r.par), fontSize: "0.7rem" }}>{r.par}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                    <div style={{ color: "#94703f", fontSize: "0.64rem", marginTop: "0.6rem", paddingTop: "0.5rem", borderTop: "1px dashed #f0e0cc" }}>
                      {totalGeneral + totalEnPlus > 0
                        ? "Touche un nom pour voir les dates. « En plus » = les jours travaillés hors du cycle de base."
                        : "Rien de noté sur cette période."}
                    </div>
                  </div>
                );
              })()}

              {/* Le sélecteur de mois est celui du bloc ci-dessus : un seul
                  réglage pilote tout l'onglet. */}
              <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "bold", marginBottom: "0.75rem" }}>Heures du mois</div>

              {(() => {
                const moisH = horaires.filter(h => normalizeDate(h.date).startsWith(remplacementMois));
                const daysInMonth = new Date(parseInt(remplacementMois.split("-")[0]), parseInt(remplacementMois.split("-")[1]), 0).getDate();
                const year = parseInt(remplacementMois.split("-")[0]);
                const month = parseInt(remplacementMois.split("-")[1]) - 1;
                // Liste déduite du cycle réel + de ceux qui ont encodé des heures
                // ce mois-ci. Wassim n'est plus au cycle fixe : il n'apparaît ici
                // que s'il a effectivement travaillé.
                const EMPLOYES = Array.from(new Set([
                  ...CYCLE.flatMap(sem => Object.values(sem).flat()),
                  ...moisH.map((h: any) => h.employe_nom),
                  ...heuresJours.filter((h: any) => h.date.startsWith(remplacementMois)).map((h: any) => h.employe_nom),
                ].filter(Boolean))).sort((a, b) => String(a).localeCompare(String(b), "fr"));

                // Heures prestées cycle
                const heuresPrestees = {};
                for (let d = 1; d <= daysInMonth; d++) {
                  const dateStr = year + "-" + String(month+1).padStart(2,"0") + "-" + String(d).padStart(2,"0");
                  const emps = getAutoEmployes(dateStr);
                  const autoH = getAutoHoraire(dateStr);
                  const h = parseFloat(calcHeures(autoH.debut, autoH.fin));
                  emps.forEach(emp => {
                    if (!heuresPrestees[emp]) heuresPrestees[emp] = { travail: 0, remplace: 0, joursRemplace: 0 };
                    // Les remplacements notés sur les heures déclarées comptent
                    // autant que ceux encodés dans `horaires` : sans ça, un mois
                    // entier de remplacements s'affichait « 0 h ».
                    const estRemplace =
                      moisH.find(r => normalizeDate(r.date) === dateStr && r.est_remplacement && r.remplace_nom === emp)
                      || heuresJours.find((r: any) => r.date === dateStr && r.remplace_nom === emp);
                    if (estRemplace) { heuresPrestees[emp].remplace += h; heuresPrestees[emp].joursRemplace += 1; }
                    else heuresPrestees[emp].travail += h;
                  });
                }

                // Heures faites en remplacement
                const heuresEnPlus = {};
                const ajouterEnPlus = (nom, heures, detail) => {
                  if (!heuresEnPlus[nom]) heuresEnPlus[nom] = { heures: 0, jours: 0, details: [] };
                  heuresEnPlus[nom].heures += heures;
                  heuresEnPlus[nom].jours += 1;
                  heuresEnPlus[nom].details.push(detail);
                };
                moisH.filter(r => r.est_remplacement).forEach(r => {
                  ajouterEnPlus(r.employe_nom, parseFloat(calcHeures(r.heure_debut.slice(0,5), r.heure_fin.slice(0,5))), r);
                });
                // Idem côté heures déclarées : la personne qui a remplacé a bien
                // fait ces heures en plus de son planning.
                heuresJours
                  .filter((r: any) => r.remplace_nom && r.date.startsWith(remplacementMois))
                  .forEach((r: any) => {
                    const autoH = getAutoHoraire(r.date);
                    ajouterEnPlus(r.employe_nom, parseFloat(r.heures) || 0, {
                      id: "j" + r.id, date: r.date, employe_nom: r.employe_nom, remplace_nom: r.remplace_nom,
                      heure_debut: autoH.debut, heure_fin: autoH.fin,
                    });
                  });

                // Events par personne (compteur)
                const eventsParPersonne = {};
                eventWorkers.filter(e => normalizeDate(e.event_date).startsWith(remplacementMois)).forEach(e => {
                  if (!eventsParPersonne[e.employe_nom]) eventsParPersonne[e.employe_nom] = { count: 0, details: [] };
                  eventsParPersonne[e.employe_nom].count++;
                  eventsParPersonne[e.employe_nom].details.push(e);
                });

                // Heures remplacées
                const heuresRemplacees = {};
                moisH.filter(r => r.est_remplacement).forEach(r => {
                  if (!heuresRemplacees[r.remplace_nom]) heuresRemplacees[r.remplace_nom] = { heures: 0, jours: 0, details: [] };
                  const h = parseFloat(calcHeures(r.heure_debut.slice(0,5), r.heure_fin.slice(0,5)));
                  heuresRemplacees[r.remplace_nom].heures += h;
                  heuresRemplacees[r.remplace_nom].jours += 1;
                  heuresRemplacees[r.remplace_nom].details.push(r);
                });

                // VUE ADMIN/SUPERADMIN
                // Nabil retiré le 04/11/2026 : il ne fait plus partie de Sekai.
                const ADMINS = ["Abdel", "Mohammed"];
                if (isAdmin) {
                  return (
                    <div>
                      {/* Résumé des 3 admins */}
                      <div style={{ color: "#e8213a", fontSize: "0.75rem", fontWeight: "bold", marginBottom: "0.5rem" }}>Admins</div>
                      {ADMINS.map(nom => {
                        const remplacees = heuresRemplacees[nom];
                        const enPlus = heuresEnPlus[nom];
                        return (
                          <div key={nom} style={{ background: "#fff8f0", border: `1px solid ${nom === currentUser.prenom ? "#f5c842" : "#efe0c9"}`, borderRadius: "12px", padding: "1rem", marginBottom: "0.6rem" }}>
                            <div style={{ color: "#e8213a", fontSize: "0.9rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
                              {nom} {nom === currentUser.prenom ? "· Moi" : ""}
                            </div>
                            <div style={{ display: "flex", gap: "0.5rem" }}>
                              <div style={{ flex: 1, background: "#fff5f5", border: "1px solid #3a1a1a", borderRadius: "8px", padding: "0.6rem 0.8rem" }}>
                                <div style={{ color: "#e57373", fontSize: "0.7rem", marginBottom: "0.2rem" }}>Remplacé</div>
                                <div style={{ color: "#e57373", fontSize: "1.2rem", fontWeight: "bold" }}>{remplacees ? "-" + remplacees.heures.toFixed(1) + "h" : "0h"}</div>
                                <div style={{ color: "#5a2a2a", fontSize: "0.7rem" }}>{remplacees ? remplacees.jours + " jour" + (remplacees.jours > 1 ? "s" : "") : "0 jour"}</div>
                                {remplacees && remplacees.details.map((r: any) => (
                                  <div key={r.id} style={{ borderTop: "1px solid #2a1a1a", marginTop: "0.3rem", paddingTop: "0.3rem", fontSize: "0.7rem", color: "#7a3a3a" }}>
                                    {formatDateShort(normalizeDate(r.date))} · par {r.employe_nom}
                                  </div>
                                ))}
                              </div>
                              <div style={{ flex: 1, background: "#0f1a2a", border: "1px solid #1e3a5a", borderRadius: "8px", padding: "0.6rem 0.8rem" }}>
                                <div style={{ color: "#6ab0ff", fontSize: "0.7rem", marginBottom: "0.2rem" }}>Fait en plus</div>
                                <div style={{ color: "#6ab0ff", fontSize: "1.2rem", fontWeight: "bold" }}>{enPlus ? "+" + enPlus.heures.toFixed(1) + "h" : "0h"}</div>
                                <div style={{ color: "#2a4a6a", fontSize: "0.7rem" }}>{enPlus ? enPlus.jours + " jour" + (enPlus.jours > 1 ? "s" : "") : "0 jour"}</div>
                                {enPlus && enPlus.details.map((r: any) => (
                                  <div key={r.id} style={{ borderTop: "1px solid #1a2a3a", marginTop: "0.3rem", paddingTop: "0.3rem", fontSize: "0.7rem", color: "#4a7aaa" }}>
                                    {formatDateShort(normalizeDate(r.date))} · pour {r.remplace_nom}
                                  </div>
                                ))}
                              </div>
                              {/* Badge events admin */}
                              {eventsParPersonne[nom] && (
                                <div style={{ flex: 1, background: "#fff5e6", border: "1px solid #f5a62355", borderRadius: "8px", padding: "0.6rem 0.8rem" }}>
                                  <div style={{ color: "#e8213a", fontSize: "0.7rem", marginBottom: "0.2rem" }}>Events</div>
                                  <div style={{ color: "#e8213a", fontSize: "1.2rem", fontWeight: "bold" }}>+{eventsParPersonne[nom].count}</div>
                                  <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>
                                    {eventsParPersonne[nom].count} event{eventsParPersonne[nom].count > 1 ? "s" : ""}
                                  </div>
                                  {eventsParPersonne[nom].details.slice(0, 3).map((ev: any) => (
                                    <div key={ev.id} style={{ borderTop: "1px solid #f0d8b8", marginTop: "0.3rem", paddingTop: "0.3rem", fontSize: "0.7rem", color: "#8a6238" }}>
                                      {formatDateShort(normalizeDate(ev.event_date))} · {ev.event_label}
                                      {ev.event_stand && ` (${ev.event_stand})`}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}

                      {/* Employés */}
                      <div style={{ color: "#e8213a", fontSize: "0.75rem", fontWeight: "bold", marginBottom: "0.5rem" }}>Employés</div>
                      {EMPLOYES.map(nom => {
                        const st = heuresPrestees[nom];
                        if (!st) return null;
                        const enPlus = heuresEnPlus[nom];
                        return (
                          <div key={nom} style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", marginBottom: "0.6rem" }}>
                            <div style={{ color: "#3d1a0a", fontSize: "0.9rem", fontWeight: "bold", marginBottom: "0.5rem" }}>{nom}</div>
                            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                              <div style={{ background: "#f5fff8", border: "1.5px solid #4caf5033", borderRadius: "8px", padding: "0.5rem 0.8rem", flex: 1 }}>
                                <div style={{ color: "#4caf50", fontSize: "0.7rem", marginBottom: "0.2rem" }}>Prestées</div>
                                <div style={{ color: "#3d1a0a", fontSize: "1.1rem", fontWeight: "bold" }}>{st.travail.toFixed(1)}h</div>
                              </div>
                              {st.joursRemplace > 0 && (
                                <div style={{ background: "#fff5f5", border: "1px solid #3a1a1a", borderRadius: "8px", padding: "0.5rem 0.8rem", flex: 1 }}>
                                  <div style={{ color: "#e57373", fontSize: "0.7rem", marginBottom: "0.2rem" }}>Remplacé</div>
                                  <div style={{ color: "#e57373", fontSize: "1.1rem", fontWeight: "bold" }}>-{st.remplace.toFixed(1)}h</div>
                                  <div style={{ color: "#5a2a2a", fontSize: "0.7rem" }}>{st.joursRemplace} jour{st.joursRemplace > 1 ? "s" : ""}</div>
                                </div>
                              )}
                              {enPlus && (
                                <div style={{ background: "#0f1a2a", border: "1px solid #1e3a5a", borderRadius: "8px", padding: "0.5rem 0.8rem", flex: 1 }}>
                                  <div style={{ color: "#6ab0ff", fontSize: "0.7rem", marginBottom: "0.2rem" }}>En plus</div>
                                  <div style={{ color: "#6ab0ff", fontSize: "1.1rem", fontWeight: "bold" }}>+{enPlus.heures.toFixed(1)}h</div>
                                </div>
                              )}
                              {eventsParPersonne[nom] && (
                                <div style={{ background: "#fff5e6", border: "1px solid #f5a62355", borderRadius: "8px", padding: "0.5rem 0.8rem", flex: 1 }}>
                                  <div style={{ color: "#e8213a", fontSize: "0.7rem", marginBottom: "0.2rem" }}>Events</div>
                                  <div style={{ color: "#e8213a", fontSize: "1.1rem", fontWeight: "bold" }}>+{eventsParPersonne[nom].count}</div>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                }

                // VUE EMPLOYÉ
                const nom = currentUser.prenom;
                const enPlus = heuresEnPlus[nom];
                const todayEmp = new Date();
                const todayEmpStr = todayEmp.getFullYear() + "-" + String(todayEmp.getMonth()+1).padStart(2,"0") + "-" + String(todayEmp.getDate()).padStart(2,"0");

                // Tous les jours du cycle pour cet employé ce mois
                const tousLesJours = [];
                for (let d = 1; d <= daysInMonth; d++) {
                  const dateStr = year + "-" + String(month+1).padStart(2,"0") + "-" + String(d).padStart(2,"0");
                  const emps = getAutoEmployes(dateStr);
                  if (emps.includes(nom)) {
                    const autoH = getAutoHoraire(dateStr);
                    const h = parseFloat(calcHeures(autoH.debut, autoH.fin));
                    const estRemplace = moisH.find(r => normalizeDate(r.date) === dateStr && r.est_remplacement && r.remplace_nom === nom);
                    tousLesJours.push({ dateStr, debut: autoH.debut, fin: autoH.fin, heures: h, estRemplace: !!estRemplace, type: "normal" });
                  }
                }

                // Jours supplémentaires encodés manuellement (hors cycle)
                const joursExtra = moisH.filter(h => {
                  const isInCycle = tousLesJours.find(j => j.dateStr === normalizeDate(h.date));
                  return h.employe_nom === nom && !h.est_remplacement && !isInCycle;
                }).map(h => ({
                  dateStr: normalizeDate(h.date),
                  debut: h.heure_debut.slice(0,5),
                  fin: h.heure_fin.slice(0,5),
                  heures: parseFloat(calcHeures(h.heure_debut.slice(0,5), h.heure_fin.slice(0,5))),
                  estRemplace: false,
                  type: "extra"
                }));

                // Remplacements qu'il fait pour quelqu'un d'autre
                const joursRemplacement = moisH.filter(h => h.employe_nom === nom && h.est_remplacement).map(h => ({
                  dateStr: normalizeDate(h.date),
                  debut: h.heure_debut.slice(0,5),
                  fin: h.heure_fin.slice(0,5),
                  heures: parseFloat(calcHeures(h.heure_debut.slice(0,5), h.heure_fin.slice(0,5))),
                  remplace_nom: h.remplace_nom,
                  type: "remplacement"
                }));

                const tousJours = [...tousLesJours, ...joursExtra, ...joursRemplacement]
                  .sort((a, b) => a.dateStr.localeCompare(b.dateStr));

                const heuresFaites = tousLesJours.filter(j => j.dateStr < todayEmpStr && !j.estRemplace).reduce((s, j) => s + j.heures, 0)
                  + joursExtra.filter(j => j.dateStr < todayEmpStr).reduce((s, j) => s + j.heures, 0)
                  + joursRemplacement.filter(j => j.dateStr < todayEmpStr).reduce((s, j) => s + j.heures, 0);

                const heuresAvenir = tousLesJours.filter(j => j.dateStr >= todayEmpStr && !j.estRemplace).reduce((s, j) => s + j.heures, 0)
                  + joursExtra.filter(j => j.dateStr >= todayEmpStr).reduce((s, j) => s + j.heures, 0)
                  + joursRemplacement.filter(j => j.dateStr >= todayEmpStr).reduce((s, j) => s + j.heures, 0);

                const heuresRemplaceesMoi = tousLesJours.filter(j => j.estRemplace).reduce((s, j) => s + j.heures, 0);
                const totalNet = heuresFaites + heuresAvenir;

                return (
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    {/* Résumé */}
                    <div style={{ background: "#e8213a", borderRadius: "14px", padding: "1rem 1.2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ color: "#ffffff99", fontSize: "0.72rem", marginBottom: "0.2rem" }}>Total du mois</div>
                        <div style={{ color: "#ffffff", fontSize: "1.6rem", fontWeight: "700" }}>{totalNet.toFixed(1)}h</div>
                      </div>
                      <div style={{ textAlign: "right", display: "flex", flexDirection: "column", gap: "0.15rem" }}>
                        <div style={{ color: "#ffffff99", fontSize: "0.7rem" }}>{heuresFaites.toFixed(1)}h faites</div>
                        <div style={{ color: "#ffffff99", fontSize: "0.7rem" }}>{heuresAvenir.toFixed(1)}h à venir</div>
                        {heuresRemplaceesMoi > 0 && <div style={{ color: "#ffffff99", fontSize: "0.7rem" }}>-{heuresRemplaceesMoi.toFixed(1)}h remplacé</div>}
                      </div>
                    </div>

                    {/* Badge events employé */}
                    {eventsParPersonne[nom] && (
                      <div style={{ background: "#fff5e6", border: "1.5px solid #f5a62355", borderRadius: "14px", padding: "0.85rem 1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <div style={{ color: "#e8213a", fontSize: "0.75rem", fontWeight: "bold" }}>Events ce mois</div>
                          <div style={{ color: "#8a6238", fontSize: "0.7rem", marginTop: "0.2rem" }}>
                            {eventsParPersonne[nom].details.map((ev: any) =>
                              `${formatDateShort(normalizeDate(ev.event_date))} · ${ev.event_label}`
                            ).join(" · ")}
                          </div>
                        </div>
                        <div style={{ color: "#e8213a", fontSize: "1.6rem", fontWeight: "700" }}>+{eventsParPersonne[nom].count}</div>
                      </div>
                    )}
                    {/* Liste des jours */}
                    <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "600" }}>Mes jours ce mois</div>
                    {tousJours.map((j, idx) => (
                      <div key={idx} style={{
                        background: j.estRemplace ? "#fff5f5" : j.type === "extra" ? "#f0fff4" : j.type === "remplacement" ? "#f0f8ff" : j.dateStr === todayEmpStr ? "#f5fff8" : "#ffffff",
                        border: `1.5px solid ${j.estRemplace ? "#e8213a33" : j.type === "extra" ? "#4caf5033" : j.type === "remplacement" ? "#6ab0ff33" : j.dateStr === todayEmpStr ? "#4caf5033" : "#f0d8b8"}`,
                        borderRadius: "10px", padding: "0.7rem 1rem",
                        display: "flex", justifyContent: "space-between", alignItems: "center",
                        opacity: j.dateStr < todayEmpStr ? 0.65 : 1
                      }}>
                        <div>
                          <div style={{ color: "#3d1a0a", fontSize: "0.85rem", fontWeight: "600", textTransform: "capitalize" }}>
                            {j.dateStr === todayEmpStr && <span style={{ display: "inline-block", width: "7px", height: "7px", borderRadius: "50%", background: "#4caf50", marginRight: "5px" }} />}{formatDateShort(j.dateStr)}
                          </div>
                          {j.estRemplace && <div style={{ color: "#e8213a", fontSize: "0.7rem" }}>Remplacé</div>}
                          {j.type === "extra" && <div style={{ color: "#4caf50", fontSize: "0.7rem" }}>Heure extra</div>}
                          {j.type === "remplacement" && <div style={{ color: "#6ab0ff", fontSize: "0.7rem" }}>Remplace {j.remplace_nom}</div>}
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ color: j.estRemplace ? "#e8213a" : j.type === "extra" ? "#4caf50" : j.type === "remplacement" ? "#6ab0ff" : "#f5a623", fontSize: "0.95rem", fontWeight: "700" }}>
                            {j.estRemplace ? "-" : j.type !== "normal" ? "+" : ""}{j.heures.toFixed(1)}h
                          </div>
                          <div style={{ color: "#94703f", fontSize: "0.7rem" }}>{j.debut}→{j.fin}</div>
                        </div>
                      </div>
                    ))}
                    {tousJours.length === 0 && <div style={{ color: "#94703f", fontSize: "0.82rem", textAlign: "center", padding: "2rem" }}>Aucun jour ce mois-ci</div>}
                  </div>
                );
              })()}
            </div>
          )}

          {horaireView === "suivi" && isAdmin && (
            <div>
              <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", marginBottom: "0.75rem" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem", marginBottom: "0.5rem" }}>Classement points (all-time)</div>
                {(() => {
                  const pts: any = {};
                  todoTaches.filter(t => t.statut === "fait" && t.completed_by).forEach(t => { pts[t.completed_by] = (pts[t.completed_by] || 0) + (t.points || 0); });
                  const sorted: any = Object.entries(pts).sort((a: any, b: any) => b[1] - a[1]).slice(0, 3);
                  if (sorted.length === 0) return <div style={{ color: "#94703f", fontSize: "0.85rem" }}>Aucune tâche complétée</div>;
                  const medals = ["1er", "2e", "3e"];
                  return sorted.map(([nom, p]: any, i: number) => (
                    <div key={nom} style={{ display: "flex", justifyContent: "space-between", padding: "0.4rem 0", borderTop: i > 0 ? "1px solid #f0d8b8" : "none" }}>
                      <div style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: "bold" }}>{medals[i]} {nom}</div>
                      <div style={{ color: "#e8a623", fontSize: "0.95rem", fontWeight: "bold" }}>{p} pt{p > 1 ? "s" : ""}</div>
                    </div>
                  ));
                })()}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Amendes</div>
                <button onClick={() => { setAmendeMontant(""); setAmendeAttribueeA(""); setAmendeDateIncident(getTodayDateStr()); setAmendeNote(""); setShowAddAmende(true); }} style={{ background: "#e8213a", color: "#fff", border: "none", borderRadius: "8px", padding: "0.35rem 0.8rem", fontSize: "0.78rem", fontWeight: "bold", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontFamily: "'Poppins', sans-serif" }}><Plus size={12} /> Amende</button>
              </div>
              {(() => {
                const totals: any = {};
                amendes.forEach(a => { totals[a.attribuee_a] = (totals[a.attribuee_a] || 0) + parseFloat(a.montant || 0); });
                const entries: any = Object.entries(totals).sort((a: any, b: any) => b[1] - a[1]);
                if (entries.length === 0) return null;
                return (
                  <div style={{ background: "#fff5f5", border: "1px solid #e8213a33", borderRadius: "10px", padding: "0.6rem 0.8rem", marginBottom: "0.5rem", display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                    {entries.map(([nom, tot]: any) => (
                      <span key={nom} style={{ background: "#fff", color: "#e8213a", borderRadius: "8px", padding: "0.3rem 0.6rem", fontSize: "0.78rem", border: "1px solid #e8213a33", fontWeight: "bold" }}>{nom}: {tot.toFixed(2)}€</span>
                    ))}
                  </div>
                );
              })()}
              {amendes.map(a => (
                <div key={a.id} style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.8rem 1rem", marginBottom: "0.4rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: "#3d1a0a", fontSize: "0.9rem", fontWeight: "bold" }}>{a.type} · {a.attribuee_a}</div>
                      <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.2rem" }}>{new Date(a.date_incident + "T12:00:00").toLocaleDateString("fr-BE", { day: "numeric", month: "short", year: "numeric" })}</div>
                      {a.note && <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.2rem" }}>{a.note}</div>}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.3rem" }}>
                      <div style={{ color: "#e8213a", fontSize: "1rem", fontWeight: "bold" }}>{parseFloat(a.montant).toFixed(2)}€</div>
                      {isSuperAdmin && <button onClick={() => handleDeleteAmende(a.id)} style={{ background: "#fff5f5", color: "#e57373", border: "none", borderRadius: "6px", padding: "0.2rem 0.4rem", cursor: "pointer" }}><Trash2 size={13} /></button>}
                    </div>
                  </div>
                </div>
              ))}
              {amendes.length === 0 && <div style={{ color: "#94703f", fontSize: "0.85rem", textAlign: "center", padding: "1.5rem" }}>Aucune amende</div>}
              {showAddAmende && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
                  <div style={{ background: "#fff8f0", borderRadius: "16px 16px 0 0", padding: "1.2rem", width: "100%", display: "flex", flexDirection: "column", gap: "0.7rem", maxHeight: "90vh", overflowY: "auto" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Nouvelle amende</div>
                      <button onClick={() => setShowAddAmende(false)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
                    </div>
                    <select value={amendeType} onChange={e => setAmendeType(e.target.value)} style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", fontFamily: "'Poppins', sans-serif" }}>
                      {amendeTypes.map(t => <option key={t.id} value={t.label}>{t.label}</option>)}
                    </select>
                    <input value={amendeMontant} onChange={e => setAmendeMontant(e.target.value.replace(",","."))} placeholder="Montant en €" inputMode="decimal" style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box", fontFamily: "'Poppins', sans-serif" }} />
                    <select value={amendeAttribueeA} onChange={e => setAmendeAttribueeA(e.target.value)} style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", fontFamily: "'Poppins', sans-serif" }}>
                      <option value="">Attribuer à...</option>
                      {["Abdel","Mohammed"].map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                    <input type="date" value={amendeDateIncident} onChange={e => setAmendeDateIncident(e.target.value)} style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box", fontFamily: "'Poppins', sans-serif" }} />
                    <textarea value={amendeNote} onChange={e => setAmendeNote(e.target.value)} placeholder="Note (optionnel)..." rows={2} style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.9rem", outline: "none", width: "100%", boxSizing: "border-box", resize: "none", fontFamily: "'Poppins', sans-serif" }} />
                    <button onClick={handleAddAmende} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%", fontFamily: "'Poppins', sans-serif" }}>Ajouter</button>
                  </div>
                </div>
              )}
            </div>
          )}
          </>}
        </div>
        <BottomNav />
      </div>
    );
  }

    // ── FINANCES PAGE ────────────────────────────────────────
  // « À payer » est une page de la barre du bas, mais c'est le même écran que
  // Finances : elle l'ouvre directement sur son onglet, sans le dupliquer.
  if ((page === "finances" || page === "apayer") && isAdmin) {
    const totalDettes = dettes.reduce((s, d) => s + (parseFloat(d.montant_restant) || 0), 0);
    const totalMensualites = dettes.filter(d => detteActive(d) && d.avec_plan && d.mensualite).reduce((s, d) => s + (parseFloat(d.mensualite) || 0), 0);
    const totalChargesFixes = charges.reduce((s, c) => s + (parseFloat(c.montant) || 0), 0);
    const caMinParJour = ((totalChargesFixes + totalMensualites) / 30).toFixed(0);

    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "6rem" }}>
        {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>}

        {page === "apayer" ? (
          <EnTete Icon={ListChecks} titre="À payer" sous="Coche au fur et à mesure"
            actions={<button onClick={() => allerA("finances", "sorties")} style={BTN_ENTETE}><Receipt size={15} /> Charges & dettes</button>} />
        ) : (
        <EnTete Icon={Wallet} titre="Finances" retour={() => allerA("menu")}
          actions={<button onClick={() => { loadFinances(); loadTodoTaches(); if (financesView === "resume" && !financesEnMaintenance) loadVentes(); }} aria-label="Actualiser" style={BTN_ENTETE}><RefreshCw size={16} /></button>}>
          <div style={{ display: "flex", gap: "0.4rem", overflowX: "auto", paddingBottom: "0.1rem" }}>
            {/* « Essentiel » et « Stats » ouvrent tous deux le Résumé, sur l'une ou
                l'autre de ses deux sections. */}
            {[
              { id: "essentiel", label: "Essentiel", Icon: Heart, vue: "resume", section: "essentiel" },
              { id: "stats", label: "Stats", Icon: BarChart3, vue: "resume", section: "stats" },
              { id: "sorties", label: "Charges", Icon: Receipt, vue: "sorties" },
              { id: "carte", label: "Carte", Icon: Utensils, vue: "carte" },
              { id: "event", label: "Event", Icon: PartyPopper, vue: "event" },
              { id: "taches", label: "Tâches", Icon: ListChecks, vue: "taches" },
              ...(canSeeCagnotte ? [{ id: "cagnotte", label: "Cagnotte", Icon: Wallet, vue: "cagnotte" }] : []),
              ...(canSeeMaroc ? [{ id: "maroc", label: "Maroc", Icon: Target, vue: "maroc" }] : []),
            ].map((tab: any) => {
              const actif = financesView === tab.vue && (!tab.section || resumeSection === tab.section);
              return (
                <button key={tab.id} data-actif={actif ? "1" : undefined} onClick={() => allerA("finances", tab.vue, tab.section)} style={pastille(actif)}>
                  <tab.Icon size={14} /> {tab.label}
                </button>
              );
            })}
          </div>
        </EnTete>
        )}

        {/* ── À PAYER : la liste à cocher du cycle 11 → 10 ──────────────
            🔴 Le cycle ne suit PAS le mois calendaire : du 11 au 10. Entre le
            25 et le 10 tombent les cotisations, le comptable, le loyer et le
            10 qui porte à lui seul 1 315 € — couper au 1er séparerait en deux
            ce qui se décide ensemble. Demande du gérant le 15/12/2026.
            Les charges SANS date d'échéance sont listées à part mais comptées
            dans le total : sans elles le total serait faux de ~19 000 €. */}
        {financesView === "apayer" && (() => {
          const CARD = { background: "#ffffff", border: "1px solid #efe0c9", borderRadius: "16px", boxShadow: "0 1px 3px rgba(61,26,10,0.05)" } as const;
          const eur = (n: number) => n.toLocaleString("fr-BE", { minimumFractionDigits: 0, maximumFractionDigits: 0 });

          const base = debutCycle(new Date());
          const debut = new Date(base.getFullYear(), base.getMonth() + cycleOffset, 11);
          const fin = new Date(debut.getFullYear(), debut.getMonth() + 1, 10);
          const periode = isoLocal(debut);
          const aujourdhui = new Date(); aujourdhui.setHours(0, 0, 0, 0);

          type L = LigneAPayer;
          const lignes = lignesDuCycle(debut, dettes, rappels, charges);

          const estCoche = (cle: string) => coches.some((c: any) => c.cle === cle);
          const datees = lignes.filter(l => l.date).sort((a, b) => a.date!.getTime() - b.date!.getTime());
          const sansDate = lignes.filter(l => !l.date).sort((a, b) => b.montant - a.montant);

          const total = lignes.reduce((s, l) => s + l.montant, 0);
          const paye = lignes.filter(l => estCoche(l.cle)).reduce((s, l) => s + l.montant, 0);
          const reste = total - paye;
          const enRetard = datees.filter(l => !estCoche(l.cle) && l.date! < aujourdhui);

          const fmt = (d: Date) => d.toLocaleDateString("fr-BE", { day: "numeric", month: "short" });

          const Ligne = ({ l }: { l: L }) => {
            const ok = estCoche(l.cle);
            const retard = l.date && !ok && l.date < aujourdhui;
            return (
              <button onClick={() => basculerPaiement(periode, l, ok)}
                style={{ width: "100%", textAlign: "left", background: ok ? "#f2fbf4" : "#fff",
                  border: `1px solid ${ok ? "#bfe6c8" : retard ? "#f6c9ce" : "#efe0c9"}`,
                  borderRadius: "12px", padding: "0.7rem 0.85rem", marginBottom: "0.4rem",
                  display: "flex", alignItems: "center", gap: "0.7rem", cursor: "pointer",
                  fontFamily: "'Poppins', sans-serif" }}>
                <div style={{ width: "22px", height: "22px", borderRadius: "7px", flexShrink: 0,
                  border: `2px solid ${ok ? "#4caf50" : "#d8c3a5"}`, background: ok ? "#4caf50" : "#fff",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {ok && <Check size={14} color="#fff" strokeWidth={3} />}
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ color: "#3d1a0a", fontSize: "0.85rem", fontWeight: 700,
                    textDecoration: ok ? "line-through" : "none", opacity: ok ? 0.6 : 1 }}>{l.nom}</div>
                  <div style={{ color: retard ? "#e8213a" : "#8a6238", fontSize: "0.68rem", marginTop: "0.15rem", fontWeight: retard ? 700 : 400 }}>
                    {l.date ? fmt(l.date) : "pas de date"} · {l.detail}{retard ? " · en retard" : ""}
                  </div>
                </div>
                <div style={{ color: ok ? "#8a6238" : "#3d1a0a", fontSize: "0.9rem", fontWeight: "bold", whiteSpace: "nowrap" }}>
                  {eur(l.montant)} €
                </div>
              </button>
            );
          };

          return (
            <div style={{ padding: "0.9rem 1rem 1rem" }}>
              <div style={{ ...CARD, padding: "0.9rem 1rem", marginBottom: "0.8rem" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", marginBottom: "0.6rem" }}>
                  <button onClick={() => { const n = cycleOffset - 1;
                      setCycleOffset(n);
                      loadCoches(isoLocal(new Date(base.getFullYear(), base.getMonth() + n, 11))); }}
                    style={{ background: "#fff8f0", border: "1px solid #efe0c9", borderRadius: "9px", width: "30px", height: "30px", cursor: "pointer", color: "#8a6238", fontWeight: "bold" }}>‹</button>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ color: "#3d1a0a", fontSize: "0.9rem", fontWeight: "bold" }}>
                      {fmt(debut)} → {fmt(fin)}
                    </div>
                    <div style={{ color: "#8a6238", fontSize: "0.65rem" }}>
                      {cycleOffset === 0 ? "cycle en cours" : "autre cycle"} · du 11 au 10
                    </div>
                  </div>
                  <button onClick={() => { const n = cycleOffset + 1;
                      setCycleOffset(n);
                      loadCoches(isoLocal(new Date(base.getFullYear(), base.getMonth() + n, 11))); }}
                    style={{ background: "#fff8f0", border: "1px solid #efe0c9", borderRadius: "9px", width: "30px", height: "30px", cursor: "pointer", color: "#8a6238", fontWeight: "bold" }}>›</button>
                </div>

                <div style={{ background: "#f4e8d6", borderRadius: "20px", height: "10px", overflow: "hidden", marginBottom: "0.5rem" }}>
                  <div style={{ width: `${total > 0 ? Math.min(100, (paye / total) * 100) : 0}%`, height: "10px", background: "#4caf50" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem" }}>
                  <span style={{ color: "#1f6e42", fontWeight: 700 }}>{eur(paye)} € payés</span>
                  <span style={{ color: "#e8213a", fontWeight: 700 }}>{eur(reste)} € à payer</span>
                </div>
                <div style={{ color: "#94703f", fontSize: "0.65rem", marginTop: "0.35rem" }}>
                  Total du cycle {eur(total)} € · {lignes.filter(l => estCoche(l.cle)).length} sur {lignes.length} cochés
                </div>
                {enRetard.length > 0 && (
                  <div style={{ marginTop: "0.6rem", background: "#fff1f2", border: "1px solid #f6c9ce", borderRadius: "10px", padding: "0.5rem 0.7rem", color: "#e8213a", fontSize: "0.75rem", fontWeight: 700 }}>
                    ⚠️ {enRetard.length} paiement{enRetard.length > 1 ? "s" : ""} en retard ·{" "}
                    {eur(enRetard.reduce((s, l) => s + l.montant, 0))} €
                  </div>
                )}
              </div>

              {/* Le même export que dans Finances → Charges, remis ici : c'est
                  l'écran qu'on ouvre toutes les semaines, chercher le bouton
                  ailleurs revient à ne jamais mettre le calendrier à jour. */}
              <button onClick={() => telechargerIcs(
                  [...dettes.filter(d => d.statut !== "regle" && parseFloat(d.montant_restant) > 0),
                   ...rappels.map(rappelEnEcheance),
                   ...charges.filter((c: any) => c.jour_echeance && !c.couvert_par_rappel).map(chargeEnEcheance)],
                  "echeances-sekai.ics").then(flash)}
                style={{ width: "100%", background: "#3d1a0a", color: "#fff8f0", border: "none", borderRadius: "12px", padding: "0.75rem", fontSize: "0.85rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif", marginBottom: "0.8rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "7px" }}>
                <CalendarDays size={16} /> Mettre à jour mon calendrier · {datees.length} paiements
              </button>

              <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: "0.45rem" }}>
                À date fixe · {datees.length}
              </div>
              {datees.map(l => <Ligne key={l.cle} l={l} />)}

              {sansDate.length > 0 && (
                <>
                  <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" as const, margin: "1rem 0 0.45rem" }}>
                    Sans date fixe · {sansDate.length} · {eur(sansDate.reduce((s, l) => s + l.montant, 0))} €
                  </div>
                  <div style={{ color: "#94703f", fontSize: "0.68rem", marginBottom: "0.5rem" }}>
                    Pas de jour d'échéance encodé, mais comptés dans le total.
                  </div>
                  {sansDate.map(l => <Ligne key={l.cle} l={l} />)}
                </>
              )}
            </div>
          );
        })()}

        {/* ── CAGNOTTE : le cash à déposer (privé : Abdel & Mohammed) ──
            Le chiffre utile est le total du MOIS EN COURS : c'est ce qu'il reste
            à porter à la banque. Les mois passés sont là pour mémoire, pas pour
            être additionnés — chaque mois est soldé par son dépôt. */}
        {financesView === "cagnotte" && canSeeCagnotte && (() => {
          const CARD = { background: "#ffffff", border: "1px solid #efe0c9", borderRadius: "16px", boxShadow: "0 1px 3px rgba(61,26,10,0.05)" } as const;
          const LBL = { color: "#8a6238", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.4px", textTransform: "uppercase" as const };
          const eur = (n: number) => n.toLocaleString("fr-BE", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
          const MOIS_L = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];

          const moisCourant = cagDate.slice(0, 7);
          const parMois: Record<string, { total: number; n: number }> = {};
          cagnotte.forEach(l => {
            const k = String(l.date).slice(0, 7);
            (parMois[k] = parMois[k] || { total: 0, n: 0 });
            parMois[k].total += Number(l.montant) || 0;
            parMois[k].n++;
          });
          const moisTries = Object.keys(parMois).sort().reverse();
          const duMois = cagnotte
            .filter(l => String(l.date).slice(0, 7) === moisCourant)
            .sort((a, b) => String(b.date).localeCompare(String(a.date)));
          const totalMois = parMois[moisCourant]?.total || 0;
          const dejaSaisi = cagnotte.find(l => String(l.date).slice(0, 10) === cagDate);

          return (<div style={{ padding: "0.9rem 1rem", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {/* Le chiffre qui sert : ce qu'il reste à déposer ce mois-ci */}
            <div style={{ ...CARD, padding: "1rem", background: "linear-gradient(135deg,#1f6e42 0%,#2d8f58 100%)" }}>
              <div style={{ color: "#c8e8d4", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const }}>
                À déposer · {MOIS_L[Number(moisCourant.slice(5, 7)) - 1]} {moisCourant.slice(0, 4)}
              </div>
              <div style={{ color: "#fff", fontSize: "2.1rem", fontWeight: 800, lineHeight: 1.15 }}>{eur(totalMois)} €</div>
              <div style={{ color: "#c8e8d4", fontSize: "0.7rem" }}>
                {duMois.length} jour{duMois.length > 1 ? "s" : ""} encodé{duMois.length > 1 ? "s" : ""}
                {duMois.length > 0 && <> · {eur(totalMois / duMois.length)} € en moyenne</>}
              </div>
            </div>

            {/* Saisie */}
            <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
              <div style={{ ...LBL, marginBottom: "0.6rem" }}>Ajouter une journée</div>
              <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.4rem" }}>
                <input type="date" value={cagDate} onChange={e => setCagDate(e.target.value)}
                  style={{ flex: 1, minWidth: 0, padding: "0.5rem", border: "1px solid #efe0c9", borderRadius: "10px", fontSize: "0.85rem", fontFamily: "'Poppins', sans-serif", color: "#3d1a0a", background: "#fff" }} />
                <input type="number" inputMode="decimal" placeholder="€" value={cagMontant}
                  onChange={e => setCagMontant(e.target.value)}
                  style={{ width: "6.5rem", padding: "0.5rem", border: "1px solid #efe0c9", borderRadius: "10px", fontSize: "0.85rem", fontFamily: "'Poppins', sans-serif", color: "#3d1a0a" }} />
              </div>
              <input placeholder="Note (facultatif)" value={cagNote} onChange={e => setCagNote(e.target.value)}
                style={{ width: "100%", boxSizing: "border-box" as const, padding: "0.5rem", border: "1px solid #efe0c9", borderRadius: "10px", fontSize: "0.85rem", fontFamily: "'Poppins', sans-serif", color: "#3d1a0a", marginBottom: "0.5rem" }} />
              {dejaSaisi && (
                <div style={{ color: "#c87a28", fontSize: "0.7rem", marginBottom: "0.4rem" }}>
                  ⚠️ Ce jour porte déjà {eur(Number(dejaSaisi.montant))} € — enregistrer le remplacera.
                </div>
              )}
              <button
                disabled={cagMontant.trim() === "" || !Number.isFinite(Number(cagMontant))}
                onClick={() => {
                  saveCagnotte(cagDate, Number(cagMontant), cagNote);
                  setCagMontant(""); setCagNote("");
                }}
                style={{ width: "100%", background: cagMontant.trim() === "" ? "#e8d8c0" : "#1f6e42", color: "#fff", border: "none", borderRadius: "10px", padding: "0.6rem", fontSize: "0.85rem", fontWeight: 700, fontFamily: "'Poppins', sans-serif", cursor: cagMontant.trim() === "" ? "default" : "pointer" }}>
                Enregistrer
              </button>
            </div>

            {/* Le détail du mois en cours */}
            <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
              <div style={{ ...LBL, marginBottom: "0.5rem" }}>Le détail du mois</div>
              {duMois.length === 0 && <div style={{ color: "#94703f", fontSize: "0.78rem" }}>Rien encore ce mois-ci.</div>}
              {duMois.map(l => (
                <div key={l.date} style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.4rem 0", borderBottom: "1px solid #f6ecdc" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: "#3d1a0a", fontSize: "0.8rem", fontWeight: 600 }}>
                      {new Date(String(l.date) + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short" })}
                    </div>
                    {(l.note || l.saisi_par) && (
                      <div style={{ color: "#94703f", fontSize: "0.66rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>
                        {l.note}{l.note && l.saisi_par ? " · " : ""}{l.saisi_par}
                      </div>
                    )}
                  </div>
                  <div style={{ color: "#1f6e42", fontSize: "0.9rem", fontWeight: 800, whiteSpace: "nowrap" as const }}>{eur(Number(l.montant))} €</div>
                  <button onClick={() => supprimerCagnotte(l.date)}
                    style={{ background: "none", border: "none", color: "#d9b48c", cursor: "pointer", padding: "0.2rem", lineHeight: 0 }}
                    aria-label="Supprimer">
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>

            {/* Les mois passés — pour mémoire, PAS à additionner */}
            {moisTries.filter(m => m !== moisCourant).length > 0 && (
              <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                <div style={{ ...LBL, marginBottom: "0.1rem" }}>Les mois passés</div>
                <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.6rem" }}>
                  Chaque mois est soldé par son dépôt — ces montants ne s'additionnent pas.
                </div>
                {moisTries.filter(m => m !== moisCourant).map(m => (
                  <div key={m} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "0.35rem 0", borderBottom: "1px solid #f6ecdc" }}>
                    <span style={{ color: "#3d1a0a", fontSize: "0.8rem", textTransform: "capitalize" as const }}>
                      {MOIS_L[Number(m.slice(5, 7)) - 1].toLowerCase()} {m.slice(0, 4)}
                      <span style={{ color: "#94703f", fontSize: "0.66rem" }}> · {parMois[m].n} j</span>
                    </span>
                    <strong style={{ color: "#3d1a0a", fontSize: "0.85rem" }}>{eur(parMois[m].total)} €</strong>
                  </div>
                ))}
              </div>
            )}
          </div>);
        })()}

        {/* ── PROJET MAROC (privé : Abdel & Mohammed) ── */}
        {financesView === "maroc" && canSeeMaroc && (() => {
          const p = marocProjet;
          const num = (v: any) => parseFloat(String(v ?? "").replace(",", ".")) || 0;
          const eur = (v: number) => v.toLocaleString("fr-BE", { minimumFractionDigits: 0, maximumFractionDigits: 0 }) + " €";
          const somme = (t: string) => marocLignes.filter(l => l.type === t).reduce((s, l) => s + num(l.montant), 0);

          const invest = somme("investissement");
          const fixes = somme("charge_fixe");
          const variablesFixes = somme("charge_variable");
          const revenusLignes = somme("revenu");

          const jours = num(p?.jours_ouverts_mois);
          const caEstime = num(p?.couverts_jour) * num(p?.ticket_moyen) * jours;
          const ca = revenusLignes > 0 ? revenusLignes : caEstime;
          const caSource = revenusLignes > 0 ? "lignes de revenus" : "couverts × ticket × jours";

          const foodCost = ca * num(p?.food_cost_pct) / 100;
          const variables = variablesFixes + foodCost;
          const margeBrute = ca - variables;
          const tauxMarge = ca > 0 ? margeBrute / ca : 0;

          const tx = num(p?.emprunt_taux) / 100 / 12;
          const n = num(p?.emprunt_duree_mois);
          const cap = num(p?.emprunt_montant);
          const mensualite = cap > 0 && n > 0 ? (tx > 0 ? cap * tx / (1 - Math.pow(1 + tx, -n)) : cap / n) : 0;

          const fixesTotal = fixes + mensualite;
          const resultat = margeBrute - fixesTotal;
          const seuilCa = tauxMarge > 0 ? fixesTotal / tauxMarge : 0;
          const seuilJour = jours > 0 ? seuilCa / jours : 0;
          const seuilCouverts = num(p?.ticket_moyen) > 0 ? seuilJour / num(p?.ticket_moyen) : 0;
          const objectif = num(p?.objectif_benefice);
          const caObjectif = tauxMarge > 0 ? (fixesTotal + objectif) / tauxMarge : 0;
          const caObjectifJour = jours > 0 ? caObjectif / jours : 0;
          const financement = num(p?.apport_personnel) + cap;
          const ecart = financement - invest;
          const roiMois = resultat > 0 ? invest / resultat : 0;

          const SECTIONS: { id: any; label: string; hint: string }[] = [
            { id: "investissement", label: "Investissement", hint: "Dépenses one-shot avant ouverture (€)" },
            { id: "charge_fixe", label: "Charges fixes", hint: "Montant par mois (€)" },
            { id: "charge_variable", label: "Charges variables", hint: "Montant par mois (€), hors food cost %" },
            { id: "revenu", label: "Revenus", hint: "CA par mois (€) — laisse à 0 pour utiliser l'estimation couverts × ticket" },
          ];

          const champ = (label: string, key: string, suffixe = "", mode: "num" | "texte" | "date" = "num") => (
            <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
              <label style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: 600 }}>{label}{suffixe && ` (${suffixe})`}</label>
              <input
                key={`${p?.id}-${key}`}
                defaultValue={p?.[key] ?? ""}
                type={mode === "date" ? "date" : "text"}
                inputMode={mode === "num" ? "decimal" : undefined}
                onBlur={e => saveMarocChamp(key, mode === "num" ? (parseFloat(e.target.value.replace(",", ".")) || 0) : (e.target.value || (mode === "date" ? null : "")))}
                style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.6rem 0.75rem", borderRadius: "8px", fontSize: "0.9rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
            </div>
          );

          const stat = (label: string, valeur: string, couleur = "#3d1a0a", sousTitre?: string) => (
            <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.7rem 0.8rem" }}>
              <div style={{ color: "#8a6238", fontSize: "0.7rem", fontWeight: 600 }}>{label}</div>
              <div style={{ color: couleur, fontSize: "1.05rem", fontWeight: "bold", marginTop: "0.15rem" }}>{valeur}</div>
              {sousTitre && <div style={{ color: "#94703f", fontSize: "0.66rem", marginTop: "0.15rem" }}>{sousTitre}</div>}
            </div>
          );

          return (
            <div style={{ padding: "0.8rem 1.1rem" }}>
              {marocLoading && <div style={{ textAlign: "center", padding: "2rem", color: "#e8213a" }}>Chargement...</div>}
              {!marocLoading && !p && <div style={{ textAlign: "center", padding: "2rem", color: "#8a6238" }}>Aucun projet trouvé.</div>}
              {!marocLoading && p && (<>
                <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.6rem 0.8rem", marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: "7px", color: "#8a6238", fontSize: "0.74rem" }}>
                  <Lock size={14} color="#e8213a" /> Projet privé — visible uniquement par Abdel & Mohammed. Chaque champ s'enregistre quand tu quittes la case.
                </div>

                <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.8rem" }}>
                  {[{ id: "projet", label: "Le projet", Icon: Target }, { id: "simulations", label: "Simulations", Icon: TrendingUp }].map(o => (
                    <button key={o.id} onClick={() => setMarocOnglet(o.id as any)}
                      style={{ flex: 1, background: marocOnglet === o.id ? "#e8213a" : "#fff8f0", color: marocOnglet === o.id ? "#fff" : "#8a6238", border: `1.5px solid ${marocOnglet === o.id ? "#e8213a" : "#f0d8b8"}`, borderRadius: "10px", padding: "0.55rem", fontSize: "0.8rem", fontFamily: "'Poppins', sans-serif", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
                      <o.Icon size={15} /> {o.label}
                    </button>
                  ))}
                </div>

                {marocOnglet === "projet" && (<>
                {/* Identité du projet */}
                <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "14px", padding: "0.9rem", marginBottom: "0.8rem" }}>
                  <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.9rem", marginBottom: "0.7rem" }}>Le projet</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                    {champ("Nom", "nom", "", "texte")}
                    {champ("Ville", "ville", "", "texte")}
                    {champ("Ouverture prévue", "ouverture_prevue", "", "date")}
                    {champ("Surface", "surface_m2", "m²")}
                    {champ("Places assises", "places_assises")}
                    {champ("Jours ouverts", "jours_ouverts_mois", "/mois")}
                  </div>
                </div>

                {/* Hypothèses */}
                <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "14px", padding: "0.9rem", marginBottom: "0.8rem" }}>
                  <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.9rem", marginBottom: "0.7rem" }}>Hypothèses d'activité</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                    {champ("Couverts", "couverts_jour", "/jour")}
                    {champ("Ticket moyen", "ticket_moyen", "€")}
                    {champ("Food cost", "food_cost_pct", "% du CA")}
                    {champ("Objectif bénéfice", "objectif_benefice", "€/mois")}
                  </div>
                </div>

                {/* Financement */}
                <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "14px", padding: "0.9rem", marginBottom: "0.8rem" }}>
                  <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.9rem", marginBottom: "0.7rem" }}>Financement</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                    {champ("Apport personnel", "apport_personnel", "€")}
                    {champ("Emprunt", "emprunt_montant", "€")}
                    {champ("Taux annuel", "emprunt_taux", "%")}
                    {champ("Durée", "emprunt_duree_mois", "mois")}
                  </div>
                  <div style={{ marginTop: "0.7rem", color: "#8a6238", fontSize: "0.76rem" }}>
                    Mensualité de crédit : <strong style={{ color: "#3d1a0a" }}>{eur(mensualite)}</strong> / mois
                  </div>
                </div>

                {/* Lignes */}
                <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "14px", padding: "0.9rem", marginBottom: "0.8rem" }}>
                  <div style={{ display: "flex", gap: "0.35rem", overflowX: "auto", marginBottom: "0.7rem" }}>
                    {SECTIONS.map(sec => (
                      <button key={sec.id} onClick={() => setMarocSection(sec.id)}
                        style={{ background: marocSection === sec.id ? "#e8213a" : "#faebd7", color: marocSection === sec.id ? "#fff" : "#8a6238", border: `1px solid ${marocSection === sec.id ? "#e8213a" : "#efe0c9"}`, borderRadius: "18px", padding: "0.35rem 0.7rem", fontSize: "0.72rem", fontFamily: "'Poppins', sans-serif", fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>
                        {sec.label}
                      </button>
                    ))}
                  </div>
                  <div style={{ color: "#94703f", fontSize: "0.7rem", marginBottom: "0.6rem" }}>{SECTIONS.find(s2 => s2.id === marocSection)?.hint}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                    {marocLignes.filter(l => l.type === marocSection).map(l => (
                      <div key={l.id} style={{ display: "flex", gap: "0.4rem", alignItems: "center" }}>
                        <input key={`${l.id}-nom`} defaultValue={l.nom} placeholder="Libellé"
                          onBlur={e => saveMarocLigne(l, { nom: e.target.value })}
                          style={{ flex: 1, minWidth: 0, background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.55rem 0.7rem", borderRadius: "8px", fontSize: "0.85rem", outline: "none", fontFamily: "'Poppins', sans-serif" }} />
                        <input key={`${l.id}-montant`} defaultValue={l.montant} inputMode="decimal"
                          onBlur={e => saveMarocLigne(l, { montant: parseFloat(e.target.value.replace(",", ".")) || 0 })}
                          style={{ width: "5.5rem", background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.55rem 0.6rem", borderRadius: "8px", fontSize: "0.85rem", outline: "none", textAlign: "right" as const, fontFamily: "'Poppins', sans-serif" }} />
                        <button onClick={() => supprimerMarocLigne(l.id)} style={{ background: "none", border: "none", color: "#e8213a", cursor: "pointer", padding: "0.2rem" }}><Trash2 size={16} /></button>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => ajouterMarocLigne(marocSection)}
                    style={{ marginTop: "0.6rem", background: "#faebd7", border: "1.5px dashed #e8213a88", color: "#e8213a", borderRadius: "10px", padding: "0.55rem", width: "100%", cursor: "pointer", fontSize: "0.82rem", fontWeight: 600, fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
                    <Plus size={15} /> Ajouter une ligne
                  </button>
                  <div style={{ marginTop: "0.7rem", textAlign: "right" as const, color: "#3d1a0a", fontSize: "0.85rem", fontWeight: "bold" }}>
                    Total {SECTIONS.find(s2 => s2.id === marocSection)?.label.toLowerCase()} : {eur(somme(marocSection))}
                  </div>
                </div>

                {/* Rentabilité */}
                <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "14px", padding: "0.9rem", marginBottom: "0.8rem" }}>
                  <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.9rem", marginBottom: "0.2rem", display: "flex", alignItems: "center", gap: "6px" }}><TrendingUp size={17} /> Rentabilité</div>
                  <div style={{ color: "#94703f", fontSize: "0.68rem", marginBottom: "0.7rem" }}>CA basé sur : {caSource}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                    {stat("CA mensuel", eur(ca))}
                    {stat("Charges variables", eur(variables), "#3d1a0a", `dont food cost ${eur(foodCost)}`)}
                    {stat("Marge brute", eur(margeBrute), "#2e7d32", `${(tauxMarge * 100).toFixed(1)} % du CA`)}
                    {stat("Charges fixes", eur(fixesTotal), "#3d1a0a", `dont crédit ${eur(mensualite)}`)}
                    {stat("Résultat mensuel", eur(resultat), resultat >= 0 ? "#2e7d32" : "#e8213a")}
                    {stat("Résultat annuel", eur(resultat * 12), resultat >= 0 ? "#2e7d32" : "#e8213a")}
                    {stat("Seuil de rentabilité", eur(seuilCa), "#b45309", "CA mensuel à atteindre")}
                    {stat("Soit par jour", eur(seuilJour), "#b45309", `≈ ${seuilCouverts.toFixed(0)} couverts/jour`)}
                  </div>
                  {objectif > 0 && (
                    <div style={{ marginTop: "0.6rem", background: resultat >= objectif ? "#f0fff4" : "#fffbe6", border: `1.5px solid ${resultat >= objectif ? "#a5d6a7" : "#fde68a"}`, borderRadius: "12px", padding: "0.7rem 0.8rem" }}>
                      <div style={{ color: resultat >= objectif ? "#2e7d32" : "#b45309", fontSize: "0.8rem", fontWeight: "bold" }}>
                        Objectif {eur(objectif)}/mois — {resultat >= objectif ? `atteint (+${eur(resultat - objectif)})` : `il manque ${eur(objectif - resultat)}`}
                      </div>
                      <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.25rem" }}>
                        Pour l'atteindre : {eur(caObjectif)} de CA/mois, soit {eur(caObjectifJour)}/jour
                      </div>
                    </div>
                  )}
                </div>

                {/* Investissement & financement */}
                <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "14px", padding: "0.9rem", marginBottom: "0.8rem" }}>
                  <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.9rem", marginBottom: "0.7rem", display: "flex", alignItems: "center", gap: "6px" }}><PiggyBank size={17} /> Investissement & financement</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem" }}>
                    {stat("Investissement total", eur(invest))}
                    {stat("Financement dispo", eur(financement), "#3d1a0a", "apport + emprunt")}
                    {stat(ecart >= 0 ? "Marge de manœuvre" : "Manque à financer", eur(Math.abs(ecart)), ecart >= 0 ? "#2e7d32" : "#e8213a")}
                    {stat("Retour sur invest.", roiMois > 0 ? `${roiMois.toFixed(1)} mois` : "—", "#b45309", roiMois > 0 ? `≈ ${(roiMois / 12).toFixed(1)} an(s)` : "résultat négatif")}
                  </div>
                </div>

                {/* Notes */}
                <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "14px", padding: "0.9rem" }}>
                  <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.9rem", marginBottom: "0.6rem" }}>Notes</div>
                  <textarea key={`${p.id}-notes`} defaultValue={p.notes || ""} rows={5} placeholder="Emplacement, concurrence, partenaires, démarches administratives..."
                    onBlur={e => saveMarocChamp("notes", e.target.value)}
                    style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem", borderRadius: "8px", fontSize: "0.85rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif", resize: "vertical" as const }} />
                </div>
                </>)}

                {marocOnglet === "simulations" && (<>
                  <div style={{ color: "#8a6238", fontSize: "0.74rem", marginBottom: "0.7rem" }}>
                    Teste un scénario : « avec X € par jour, ça donne combien de bénéfice ? ». Chaque simulation est enregistrée et reste modifiable.
                  </div>
                  <button onClick={ajouterMarocScenario}
                    style={{ background: "#e8213a", color: "#fff", border: "none", borderRadius: "12px", padding: "0.75rem", width: "100%", cursor: "pointer", fontSize: "0.9rem", fontWeight: "bold", fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", marginBottom: "0.9rem" }}>
                    <Plus size={17} /> Nouvelle simulation
                  </button>

                  {marocScenarios.length === 0 && (
                    <div style={{ textAlign: "center", padding: "2rem", color: "#94703f", fontSize: "0.85rem" }}>Aucune simulation enregistrée.</div>
                  )}

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                    {marocScenarios.map(sc => {
                      const jrs = num(sc.jours_ouverts_mois);
                      const caSc = num(sc.ca_jour) * jrs;
                      const varSc = caSc * num(sc.food_cost_pct) / 100 + num(sc.charges_variables);
                      const margeSc = caSc - varSc;
                      const tauxSc = caSc > 0 ? margeSc / caSc : 0;
                      const fixesSc = num(sc.charges_fixes) + (sc.inclure_credit ? mensualite : 0);
                      const benefSc = margeSc - fixesSc;
                      const objSc = num(sc.objectif_benefice);
                      const caReqJour = tauxSc > 0 && jrs > 0 ? (fixesSc + objSc) / tauxSc / jrs : 0;
                      const roiSc = benefSc > 0 && invest > 0 ? invest / benefSc : 0;
                      const ouvert = marocScenarioOpen === sc.id;

                      const champSc = (label: string, key: string, suffixe = "") => (
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                          <label style={{ color: "#8a6238", fontSize: "0.7rem", fontWeight: 600 }}>{label}{suffixe && ` (${suffixe})`}</label>
                          {/* la valeur est dans la key : la case se rafraîchit si le champ est
                              modifié indirectement (ex. CA/jour recalculé depuis le CA mensuel) */}
                          <input key={`sc-${sc.id}-${key}-${sc[key]}`} defaultValue={sc[key]} inputMode="decimal"
                            onBlur={e => saveMarocScenario(sc, { [key]: parseFloat(e.target.value.replace(",", ".")) || 0 })}
                            style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.55rem 0.7rem", borderRadius: "8px", fontSize: "0.88rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
                        </div>
                      );

                      return (
                        <div key={sc.id} style={{ background: "#fff8f0", border: `1.5px solid ${benefSc >= 0 ? "#f0d8b8" : "#f5c8c8"}`, borderRadius: "14px", overflow: "hidden" }}>
                          <div onClick={() => setMarocScenarioOpen(ouvert ? null : sc.id)} style={{ padding: "0.8rem 0.9rem", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.6rem" }}>
                            <div style={{ minWidth: 0 }}>
                              <div style={{ color: "#3d1a0a", fontWeight: "bold", fontSize: "0.88rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{sc.nom || "Sans nom"}</div>
                              <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.15rem" }}>{eur(num(sc.ca_jour))}/jour × {jrs || 0} j = {eur(caSc)}/mois</div>
                            </div>
                            <div style={{ textAlign: "right" as const, flexShrink: 0 }}>
                              <div style={{ color: benefSc >= 0 ? "#2e7d32" : "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>{eur(benefSc)}</div>
                              <div style={{ color: "#94703f", fontSize: "0.66rem" }}>bénéfice / mois</div>
                            </div>
                            <ChevronRight size={17} color="#c8a878" style={{ transform: ouvert ? "rotate(90deg)" : "none", transition: "transform 0.15s", flexShrink: 0 }} />
                          </div>

                          {ouvert && (
                            <div style={{ padding: "0 0.9rem 0.9rem", borderTop: "1.5px solid #f0d8b8" }}>
                              <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", margin: "0.8rem 0" }}>
                                <label style={{ color: "#8a6238", fontSize: "0.7rem", fontWeight: 600 }}>Nom de la simulation</label>
                                <input key={`sc-${sc.id}-nom`} defaultValue={sc.nom} placeholder="ex: Scénario prudent"
                                  onBlur={e => saveMarocScenario(sc, { nom: e.target.value })}
                                  style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.55rem 0.7rem", borderRadius: "8px", fontSize: "0.88rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
                              </div>
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                                {champSc("CA par jour", "ca_jour", "€")}
                                {champSc("Jours ouverts", "jours_ouverts_mois", "/mois")}
                                {/* CA mensuel saisissable directement : on reconvertit en CA/jour,
                                    qui reste la donnée stockée. Les deux cases restent donc cohérentes. */}
                                <div style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                                  <label style={{ color: "#8a6238", fontSize: "0.7rem", fontWeight: 600 }}>ou CA mensuel directement (€/mois)</label>
                                  <input key={`sc-${sc.id}-camois-${sc.ca_jour}-${sc.jours_ouverts_mois}`}
                                    defaultValue={caSc ? Math.round(caSc) : ""} inputMode="decimal" placeholder="ex: 30000"
                                    onBlur={e => {
                                      const v = parseFloat(e.target.value.replace(",", ".")) || 0;
                                      const j = jrs > 0 ? jrs : 30;
                                      saveMarocScenario(sc, jrs > 0 ? { ca_jour: v / j } : { ca_jour: v / j, jours_ouverts_mois: 30 });
                                    }}
                                    style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.55rem 0.7rem", borderRadius: "8px", fontSize: "0.88rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
                                  <div style={{ color: "#94703f", fontSize: "0.66rem" }}>
                                    Met à jour le CA par jour tout seul{jrs > 0 ? ` (÷ ${jrs} jours)` : " (30 jours par défaut)"}.
                                  </div>
                                </div>
                                {champSc("Food cost", "food_cost_pct", "% du CA")}
                                {champSc("Autres charges variables", "charges_variables", "€/mois")}
                                {champSc("Charges fixes", "charges_fixes", "€/mois")}
                                {champSc("Objectif bénéfice", "objectif_benefice", "€/mois")}
                              </div>
                              <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "0.7rem", cursor: "pointer" }}>
                                <input type="checkbox" checked={!!sc.inclure_credit} onChange={e => saveMarocScenario(sc, { inclure_credit: e.target.checked })}
                                  style={{ width: "1.05rem", height: "1.05rem", accentColor: "#e8213a", cursor: "pointer" }} />
                                <span style={{ color: "#3d1a0a", fontSize: "0.8rem" }}>Inclure la mensualité de crédit ({eur(mensualite)}/mois)</span>
                              </label>

                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginTop: "0.9rem" }}>
                                {stat("CA mensuel", eur(caSc))}
                                {stat("Marge brute", eur(margeSc), "#2e7d32", `${(tauxSc * 100).toFixed(1)} % du CA`)}
                                {stat("Charges totales", eur(fixesSc + varSc))}
                                {stat("Bénéfice / mois", eur(benefSc), benefSc >= 0 ? "#2e7d32" : "#e8213a")}
                                {stat("Bénéfice / an", eur(benefSc * 12), benefSc >= 0 ? "#2e7d32" : "#e8213a")}
                                {stat("Retour sur invest.", roiSc > 0 ? `${roiSc.toFixed(1)} mois` : "—", "#b45309", roiSc > 0 ? `≈ ${(roiSc / 12).toFixed(1)} an(s)` : "invest. ou bénéf. à 0")}
                              </div>

                              {objSc > 0 && (
                                <div style={{ marginTop: "0.7rem", background: benefSc >= objSc ? "#f0fff4" : "#fffbe6", border: `1.5px solid ${benefSc >= objSc ? "#a5d6a7" : "#fde68a"}`, borderRadius: "12px", padding: "0.7rem 0.8rem" }}>
                                  <div style={{ color: benefSc >= objSc ? "#2e7d32" : "#b45309", fontSize: "0.8rem", fontWeight: "bold" }}>
                                    Objectif {eur(objSc)}/mois — {benefSc >= objSc ? `atteint (+${eur(benefSc - objSc)})` : `il manque ${eur(objSc - benefSc)}`}
                                  </div>
                                  <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.25rem" }}>
                                    CA nécessaire : {eur(caReqJour)} par jour
                                  </div>
                                </div>
                              )}

                              <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem", marginTop: "0.8rem" }}>
                                <label style={{ color: "#8a6238", fontSize: "0.7rem", fontWeight: 600 }}>Notes</label>
                                <textarea key={`sc-${sc.id}-notes`} defaultValue={sc.notes || ""} rows={3} placeholder="Hypothèses, remarques..."
                                  onBlur={e => saveMarocScenario(sc, { notes: e.target.value })}
                                  style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.6rem", borderRadius: "8px", fontSize: "0.83rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif", resize: "vertical" as const }} />
                              </div>

                              <button onClick={() => supprimerMarocScenario(sc.id)}
                                style={{ marginTop: "0.8rem", background: "none", border: "1.5px solid #f5c8c8", color: "#e8213a", borderRadius: "10px", padding: "0.5rem", width: "100%", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600, fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", justifyContent: "center", gap: "5px" }}>
                                <Trash2 size={15} /> Supprimer cette simulation
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </>)}
              </>)}
            </div>
          );
        })()}

        {/* ── CHARGES ── */}
        {financesView === "sorties" && (
          <div style={{ padding: "0.8rem 1.1rem" }}>
            {/* Total unique : charges fixes + remboursements de dettes.
                C'est ce chiffre qui donne l'objectif quotidien affiché en Essentiel. */}
            <div style={{ background: "#3d1a0a", borderRadius: "14px", padding: "1rem", marginBottom: "1rem" }}>
              <div style={{ color: "#f0d8b8", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em" }}>SORTIES DU MOIS</div>
              <div style={{ color: "#fff", fontSize: "1.75rem", fontWeight: 800, lineHeight: 1.15 }}>
                {(totalChargesFixes + totalMensualites).toLocaleString("fr-BE", { maximumFractionDigits: 0 })} €
              </div>
              <div style={{ display: "flex", gap: "1.2rem", marginTop: "0.6rem", flexWrap: "wrap" as const }}>
                <div>
                  <div style={{ color: "#e3c9a4", fontSize: "0.66rem" }}>Charges fixes</div>
                  <div style={{ color: "#fff", fontSize: "0.95rem", fontWeight: 700 }}>{totalChargesFixes.toLocaleString("fr-BE", { maximumFractionDigits: 0 })} €</div>
                </div>
                <div>
                  <div style={{ color: "#e3c9a4", fontSize: "0.66rem" }}>Remboursements dettes</div>
                  <div style={{ color: "#fff", fontSize: "0.95rem", fontWeight: 700 }}>{totalMensualites.toLocaleString("fr-BE", { maximumFractionDigits: 0 })} €</div>
                </div>
                <div>
                  <div style={{ color: "#e3c9a4", fontSize: "0.66rem" }}>Soit par jour</div>
                  <div style={{ color: "#8fd6a6", fontSize: "0.95rem", fontWeight: 700 }}>{Math.round((totalChargesFixes + totalMensualites) / 30).toLocaleString("fr-BE")} €</div>
                </div>
              </div>
            </div>
            <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.9rem 1rem", marginBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "600" }}>1 · CHARGES FIXES / MOIS</div>
                <div style={{ color: "#3d1a0a", fontSize: "1.4rem", fontWeight: "bold" }}>{totalChargesFixes.toLocaleString("fr-BE", { minimumFractionDigits: 2 })} €</div>
              </div>
              <button onClick={() => { setNewChargeNom(""); setNewChargeMontant(""); setNewChargeCategorie("autre"); setShowAddCharge(true); }}
                style={{ background: "#e8213a", color: "#fff", border: "none", borderRadius: "8px", padding: "0.5rem 0.9rem", fontSize: "0.82rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", gap: "4px" }}>
                <Plus size={14} /> Ajouter
              </button>
            </div>
            {charges.length === 0 && <div style={{ color: "#94703f", textAlign: "center", padding: "2rem" }}>Aucune charge enregistrée</div>}
            {charges.map(c => (
              <div key={c.id} style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.8rem 1rem", marginBottom: "0.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: "#3d1a0a", fontSize: "0.9rem", fontWeight: "600" }}>{c.nom}</div>
                  <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>
                    {c.categorie}
                    {c.jour_echeance && (
                      <> · <strong style={{ color: "#3d1a0a" }}>le {c.jour_echeance} du mois</strong></>
                    )}
                    {c.creancier && ` · ${c.creancier}`}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div style={{ color: "#e8213a", fontSize: "0.95rem", fontWeight: "bold" }}>{parseFloat(c.montant).toLocaleString("fr-BE", { minimumFractionDigits: 2 })} €</div>
                  <button onClick={() => setEditingCharge({ ...c })} style={{ background: "none", color: "#8a6238", border: "none", cursor: "pointer" }}><Pencil size={15} /></button>
                  <button onClick={() => handleDeleteCharge(c.id)} style={{ background: "none", color: "#94703f", border: "none", cursor: "pointer" }}><Trash2 size={15} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── DETTES ── */}
        {financesView === "sorties" && (
          <div style={{ padding: "0.8rem 1.1rem" }}>
            {financesLoading && <div style={{ textAlign: "center", padding: "2rem", color: "#e8213a" }}>Chargement...</div>}
            {!financesLoading && (
              <>
                <div style={{ background: "#fff5f5", border: "1.5px solid #e8213a44", borderRadius: "12px", padding: "0.9rem 1rem", marginBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: "#e8213a", fontSize: "0.72rem", fontWeight: "600" }}>2 · DETTES · TOTAL RESTANT</div>
                    <div style={{ color: "#e8213a", fontSize: "1.5rem", fontWeight: "bold" }}>{totalDettes.toLocaleString("fr-BE", { minimumFractionDigits: 2 })} €</div>
                  </div>
                  <button onClick={() => { setNewDetteNom(""); setNewDetteMontant(""); setNewDetteCategorie("autre"); setNewDetteAvecPlan(false); setNewDetteMensualite(""); setShowAddDette(true); }}
                    style={{ background: "#e8213a", color: "#fff", border: "none", borderRadius: "8px", padding: "0.5rem 0.9rem", fontSize: "0.82rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", gap: "4px" }}>
                    <Plus size={14} /> Ajouter
                  </button>
                </div>

                {(() => {
                  const actives = dettes.filter(d => d.statut !== "regle" && parseFloat(d.montant_restant) > 0);
                  const reglees = dettes.filter(d => d.statut === "regle" || parseFloat(d.montant_restant) <= 0);
                  // Depuis le début : sur TOUTES les dettes, réglées comprises.
                  // C'est ce total qui disparaissait quand une dette réglée était supprimée.
                  const initTot = dettes.reduce((t: number, d: any) => t + (parseFloat(d.montant_initial) || 0), 0);
                  const restTot = dettes.reduce((t: number, d: any) => t + (parseFloat(d.montant_restant) || 0), 0);
                  const payeTot = initTot - restTot;
                  return (
                    <>
                      {initTot > 0 && (
                        <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.8rem 1rem", marginBottom: "0.7rem" }}>
                          <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: "0.45rem" }}>Depuis le début</div>
                          <div style={{ background: "#f4e8d6", borderRadius: "20px", height: "10px", overflow: "hidden", marginBottom: "0.45rem" }}>
                            <div style={{ width: `${Math.min(100, (payeTot / initTot) * 100)}%`, height: "10px", background: "#4caf50" }} />
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem" }}>
                            <span style={{ color: "#1f6e42", fontWeight: 700 }}>
                              {payeTot.toLocaleString("fr-BE", { maximumFractionDigits: 0 })} € remboursés
                              <span style={{ color: "#8a6238", fontWeight: 400 }}> · {((payeTot / initTot) * 100).toFixed(0)} %</span>
                            </span>
                            <span style={{ color: "#e8213a", fontWeight: 700 }}>{restTot.toLocaleString("fr-BE", { maximumFractionDigits: 0 })} € restants</span>
                          </div>
                          <div style={{ color: "#94703f", fontSize: "0.62rem", marginTop: "0.35rem" }}>
                            Sur {initTot.toLocaleString("fr-BE", { maximumFractionDigits: 0 })} € empruntés au total · une dette réglée reste comptée ici
                          </div>
                        </div>
                      )}
                      {/* Un seul fichier pour tous les plans : chacun l'ouvre une fois
                          sur son iPhone et les rappels sont posés jusqu'à la dernière
                          échéance, sans rien à ressaisir. */}
                      {(actives.some(d => d.jour_echeance && d.mensualite) || rappels.length > 0
                        || charges.some((c: any) => c.jour_echeance)) && (
                        <button onClick={() => telechargerIcs(
                          [...actives, ...rappels.map(rappelEnEcheance),
                           ...charges.filter((c: any) => c.jour_echeance).map(chargeEnEcheance)],
                          "echeances-sekai.ics").then(flash)}
                          style={{ width: "100%", background: "#3d1a0a", color: "#fff8f0", border: "none", borderRadius: "12px", padding: "0.75rem", fontSize: "0.85rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif", marginBottom: "0.7rem", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "7px" }}>
                          <CalendarDays size={16} /> Tout mettre dans mon calendrier ·{" "}
                          {[...actives, ...rappels.map(rappelEnEcheance),
                            ...charges.filter((c: any) => c.jour_echeance).map(chargeEnEcheance)]
                            .filter((d: any) => d.jour_echeance && parseFloat(d.mensualite)).length} paiements
                        </button>
                      )}
                      {actives.length === 0 && <div style={{ color: "#4caf50", textAlign: "center", padding: "2rem", fontSize: "0.9rem", fontWeight: "bold" }}>Aucune dette en cours !</div>}
                      {actives.map(d => {
                        const montant = parseFloat(d.montant_initial) || 0;
                        const restant = parseFloat(d.montant_restant) || 0;
                        const pct = montant > 0 ? Math.max(0, Math.min(100, (restant / montant) * 100)) : 0;
                        return (
                          <div key={d.id} style={{ background: "#fff8f0", border: `1.5px solid ${d.avec_plan ? "#4caf5033" : "#f0d8b8"}`, borderRadius: "12px", padding: "1rem", marginBottom: "0.6rem" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
                              <div style={{ flex: 1 }}>
                                <div style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: "bold" }}>{d.nom}</div>
                                <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.2rem" }}>
                                  {d.categorie} {d.avec_plan && d.mensualite && <span style={{ color: "#4caf50" }}>· Plan {parseFloat(d.mensualite).toFixed(0)}€/mois</span>}
                                  {!d.avec_plan && <span style={{ color: "#e8213a" }}> · Pas de plan</span>}
                                </div>
                                {/* Les dates du plan : le jour du prélèvement est ce qui
                                    pilote la trésorerie, la date de fin est ce qui dit
                                    quand l'effort mensuel retombe. */}
                                {(d.jour_echeance || d.date_fin || d.creancier) && (
                                  <div style={{ color: "#8a6238", fontSize: "0.7rem", marginTop: "0.25rem", lineHeight: 1.5 }}>
                                    {d.jour_echeance && (
                                      <div>
                                        <strong style={{ color: "#3d1a0a" }}>Le {d.jour_echeance} du mois</strong>
                                        {" · prochaine le "}
                                        {prochaineEcheance(parseInt(d.jour_echeance, 10)).toLocaleDateString("fr-BE", { day: "numeric", month: "short" })}
                                      </div>
                                    )}
                                    {d.date_fin && (
                                      <div>
                                        Dernière échéance le{" "}
                                        <strong style={{ color: "#3d1a0a" }}>
                                          {new Date(d.date_fin).toLocaleDateString("fr-BE", { day: "numeric", month: "long", year: "numeric" })}
                                        </strong>
                                        {d.mensualite && parseFloat(d.mensualite) > 0 &&
                                          ` · ${Math.ceil(restant / parseFloat(d.mensualite))} échéance${Math.ceil(restant / parseFloat(d.mensualite)) > 1 ? "s" : ""} restante${Math.ceil(restant / parseFloat(d.mensualite)) > 1 ? "s" : ""}`}
                                      </div>
                                    )}
                                    {d.creancier && <div style={{ color: "#94703f" }}>→ {d.creancier}</div>}
                                    {d.societe && <div style={{ color: "#94703f" }}>Payé par {d.societe}</div>}
                                  </div>
                                )}
                              </div>
                              <div style={{ textAlign: "right" }}>
                                <div style={{ color: "#e8213a", fontSize: "1rem", fontWeight: "bold" }}>{restant.toLocaleString("fr-BE", { minimumFractionDigits: 2 })} €</div>
                                <div style={{ color: "#94703f", fontSize: "0.68rem" }}>/ {montant.toLocaleString("fr-BE")} €</div>
                              </div>
                            </div>
                            <div style={{ background: "#f0d8b8", borderRadius: "4px", height: "6px", marginBottom: "0.6rem" }}>
                              <div style={{ background: pct > 50 ? "#e8213a" : pct > 20 ? "#f5a623" : "#4caf50", height: "6px", borderRadius: "4px", width: `${pct}%`, transition: "width 0.4s" }} />
                            </div>
                            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                              <button onClick={() => { setPaiementPartiel(""); setEditingDette(d); }}
                                style={{ background: "#faebd7", color: "#8a6238", border: "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.35rem 0.7rem", fontSize: "0.75rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                                <HandCoins size={13} /> Payer partiel
                              </button>
                              <button onClick={() => setEditDetteForm({ ...d })}
                                style={{ background: "#faebd7", color: "#8a6238", border: "1.5px solid #f5c842", borderRadius: "8px", padding: "0.35rem 0.7rem", fontSize: "0.75rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                                <Pencil size={13} /> Modifier
                              </button>
                              <button onClick={() => handleReglerDette(d.id)}
                                style={{ background: "#4caf50", color: "#fff", border: "none", borderRadius: "8px", padding: "0.35rem 0.7rem", fontSize: "0.75rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                                <Check size={14} /> Réglé
                              </button>
                              {d.iban && d.mensualite && (
                                <button onClick={() => setQrOuvert(qrOuvert === `d${d.id}` ? null : `d${d.id}`)}
                                  style={{ background: qrOuvert === `d${d.id}` ? "#3d1a0a" : "#faebd7", color: qrOuvert === `d${d.id}` ? "#fff8f0" : "#8a6238", border: "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.35rem 0.7rem", fontSize: "0.75rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                                  <Banknote size={13} /> Payer
                                </button>
                              )}
                              {d.jour_echeance && d.mensualite && (
                                <button onClick={() => telechargerIcs([d], `${d.nom.replace(/[^\w]+/g, "-").toLowerCase()}.ics`).then(flash)}
                                  style={{ background: "#faebd7", color: "#8a6238", border: "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.35rem 0.7rem", fontSize: "0.75rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                                  <CalendarDays size={13} /> Calendrier
                                </button>
                              )}
                              <button onClick={() => handleDeleteDette(d.id, d)}
                                style={{ background: "#fff5f5", color: "#e57373", border: "none", borderRadius: "8px", padding: "0.35rem 0.5rem", fontSize: "0.75rem", cursor: "pointer" }}>
                                <Trash2 size={13} />
                              </button>
                            </div>
                            {qrOuvert === `d${d.id}` && d.iban && (
                              <QrVirement cible={{ nom: d.creancier || d.nom, iban: d.iban, montant: parseFloat(d.mensualite) || 0, communication: d.communication }} />
                            )}
                          </div>
                        );
                      })}
                      {/* Rappels récurrents : ni dettes, ni charges de Rue Neuve.
                          Ils ne comptent dans AUCUN total de cet écran — ils sont là
                          uniquement pour ne pas être oubliés. */}
                      {rappels.length > 0 && (
                        <div style={{ marginTop: "1rem" }}>
                          <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" as const, marginBottom: "0.45rem" }}>
                            Rappels de paiement · hors dettes
                          </div>
                          {rappels.map((r: any) => (
                            <div key={r.id} style={{ background: "#fff8f0", border: "1.5px dashed #f0d8b8", borderRadius: "12px", padding: "0.8rem 1rem", marginBottom: "0.5rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.6rem" }}>
                              <div style={{ minWidth: 0 }}>
                                <div style={{ color: "#3d1a0a", fontSize: "0.9rem", fontWeight: "bold" }}>{r.nom}</div>
                                <div style={{ color: "#8a6238", fontSize: "0.7rem", marginTop: "0.2rem" }}>
                                  {r.periodicite === "trimestriel"
                                    ? `Le ${r.jour_echeance} du dernier mois du trimestre`
                                    : `Le ${r.jour_echeance} du mois`} · prochaine le{" "}
                                  {(r.periodicite === "trimestriel"
                                    ? prochaineEcheanceTrimestre(parseInt(r.jour_echeance, 10))
                                    : prochaineEcheance(parseInt(r.jour_echeance, 10))
                                  ).toLocaleDateString("fr-BE", { day: "numeric", month: "short" })}
                                  {r.societe && ` · ${r.societe}`}
                                </div>
                              </div>
                              <div style={{ textAlign: "right", whiteSpace: "nowrap" }}>
                                <div style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: "bold" }}>
                                  {parseFloat(r.montant).toLocaleString("fr-BE", { minimumFractionDigits: 2 })} €
                                </div>
                                <button onClick={() => telechargerIcs([rappelEnEcheance(r)], `${r.nom.replace(/[^\w]+/g, "-").toLowerCase()}.ics`).then(flash)}
                                  style={{ background: "none", color: "#8a6238", border: "none", padding: "0.2rem 0", fontSize: "0.72rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                                  <CalendarDays size={12} /> Calendrier
                                </button>
                              </div>
                            </div>
                          ))}
                          <div style={{ color: "#94703f", fontSize: "0.62rem" }}>
                            Comptés dans aucun total de cet écran — ni dette, ni charge de Rue Neuve.
                          </div>
                        </div>
                      )}
                      {reglees.length > 0 && (
                        <div style={{ background: "#f5fff8", border: "1.5px solid #4caf5033", borderRadius: "10px", padding: "0.7rem 1rem", marginTop: "0.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ color: "#4caf50", fontSize: "0.85rem", fontWeight: "bold" }}>{reglees.length} dette{reglees.length > 1 ? "s" : ""} réglée{reglees.length > 1 ? "s" : ""}</div>
                          <span style={{ color: "#4caf50", fontSize: "0.75rem", fontWeight: 700 }}>
                            {reglees.reduce((t: number, d: any) => t + (parseFloat(d.montant_initial) || 0), 0).toLocaleString("fr-BE", { maximumFractionDigits: 0 })} € remboursés
                          </span>
                        </div>
                      )}
                    </>
                  );
                })()}
              </>
            )}
          </div>
        )}

        {/* ── RÉSUMÉ + SANTÉ FINANCIÈRE ── */}
        {financesView === "resume" && financesEnMaintenance && (
          <div style={{ padding: "3rem 1.5rem", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" as const }}>
            <div style={{ width: "4.5rem", height: "4.5rem", borderRadius: "50%", background: "#fff3d6", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.2rem" }}>
              <Wrench size={30} color="#c98a17" />
            </div>
            <div style={{ color: "#3d1a0a", fontSize: "1.1rem", fontWeight: 800, marginBottom: "0.5rem" }}>Travaux en cours</div>
            <div style={{ color: "#8a6238", fontSize: "0.85rem", lineHeight: 1.55, maxWidth: "300px" }}>
              Essentiel et Stats sont en maintenance le temps qu'on refasse les calculs.
              Les autres onglets restent disponibles.
            </div>
          </div>
        )}

        {financesView === "resume" && !financesEnMaintenance && (() => {
          // Base de calcul : le CA mensuel moyen mesuré. Plus de saisie manuelle —
          // les ratios se calent sur les ventes réelles. Repli sur l'ancienne valeur
          // tant que la saisonnalité n'est pas chargée.
          const caAnnuelMoyen = caMensuelMoyen(saisonnalite);
          const caPrevuMois = caMoisEnCours(saisonnalite);
          const ca = caAnnuelMoyen ?? (parseFloat(caMoyen) || 0);
          const {
            totalCharges, gerant, masseSalariale, employesReels, reste, pctMasse,
            budgetEmployeMax, margeEmbauche, caJour, objJour, ecartJour, loyer,
            matieres, pctLoyer, pctMatieres, pctMarge, primeCost, pctPrime,
            dettesSansPlan, moisDettes,
          } = computeIndicateurs({ ca, charges, dettes, totalChargesFixes, totalMensualites, totalDettes });
          const masseColor = calcMasseColor(pctMasse);
          const masseLabel = calcMasseLabel(pctMasse);
          const fmt = (n: number) => n.toLocaleString("fr-BE", { maximumFractionDigits: 0 });

          const CARD = { background: "#ffffff", border: "1px solid #efe0c9", borderRadius: "16px", boxShadow: "0 1px 3px rgba(61,26,10,0.05)" } as const;
          const LBL = { color: "#8a6238", fontSize: "0.68rem", fontWeight: 600, letterSpacing: "0.4px", textTransform: "uppercase" as const };

          // Points à améliorer (générés automatiquement)
          const points: { titre: string; detail: string; niveau: "danger"|"warn"|"ok" }[] = [];
          if (ca > 0 && caJour < objJour) points.push({ titre: "Sous le seuil de rentabilité", detail: `Il te manque ${fmt(objJour - caJour)} €/jour pour couvrir charges + dettes.`, niveau: "danger" });
          if (pctMasse > 35) points.push({ titre: "Masse salariale trop élevée", detail: `${pctMasse.toFixed(1)} % du CA (max conseillé 35 %). Réduire de ${fmt(masseSalariale - ca * 0.35)} €/mois.`, niveau: "danger" });
          else if (pctMasse > 30) points.push({ titre: "Masse salariale à surveiller", detail: `${pctMasse.toFixed(1)} % du CA — tu approches du plafond de 35 %.`, niveau: "warn" });
          if (pctLoyer > 10 && loyer > 0) points.push({ titre: "Loyer élevé", detail: `${pctLoyer.toFixed(1)} % du CA (idéal < 10 %). Il faudrait ${fmt(loyer / 0.10)} € de CA pour l'absorber.`, niveau: "warn" });
          if (pctPrime > 65 && primeCost > 0) points.push({ titre: "Prime cost trop haut", detail: `Matières + personnel = ${pctPrime.toFixed(1)} % du CA (max sain 65 %).`, niveau: "danger" });
          if (ca > 0 && pctMarge < 10) points.push({ titre: "Marge nette faible", detail: `${pctMarge.toFixed(1)} % du CA. Vise au moins 10-15 % pour encaisser les imprévus.`, niveau: "warn" });
          if (dettesSansPlan > 0) points.push({ titre: `${dettesSansPlan} dette${dettesSansPlan > 1 ? "s" : ""} sans plan`, detail: "Négocie un échéancier : ça évite les majorations et lisse la trésorerie.", niveau: "warn" });
          if (gerant > 0 && ca > 0 && (gerant / ca) * 100 > 15) points.push({ titre: "Salaire gérant important", detail: `${((gerant/ca)*100).toFixed(1)} % du CA. Le baisser accélérerait fortement le remboursement des dettes.`, niveau: "warn" });
          if (moisDettes && moisDettes > 24) points.push({ titre: "Remboursement long", detail: `${moisDettes} mois au rythme actuel. Augmenter le reste mensuel raccourcirait beaucoup ce délai.`, niveau: "warn" });

          // Alerte prioritaire : le point le plus grave (danger avant warn)
          const pointsTries = [...points].sort((a, b) => (a.niveau === "danger" ? 0 : 1) - (b.niveau === "danger" ? 0 : 1));
          const alertePrincipale = pointsTries[0] || null;

          // ── Ventes réelles (import caisse/bornes) ──
          const V = ventes.map(v => ({ p: parseFloat(v.prix) || 0, d: dateVente(v), m: v.mode_livraison }));
          const vNb = V.length;
          const vCA = V.reduce((s, v) => s + v.p, 0);
          const panierMoyen = vNb ? vCA / vNb : 0;
          const jours = new Set(V.map(v => v.d.toDateString()));
          const nbJours = jours.size || 1;
          const hb = parseFloat(caHorsBornes) || 0;   // caisse + Uber, par jour (valeur annuelle par défaut)
          // Certains mois ont leur propre hors-bornes (août : caisse + Uber montent l'été).
          // On lit celui de la ligne du mois quand il existe, sinon la valeur annuelle.
          const hbMois = (m: any) => {
            const v = m?.hors_bornes;
            return v == null || v === "" ? hb : (parseFloat(v) || 0);
          };
          const caJourBornes = vCA / nbJours;
          const caJourReel = caJourBornes + hb;
          const cmdJour = vNb / nbJours;

          // ── Volumes moyens par jour : corndogs & menus ──
          // Base : ventes_produits (volumes par période via les bornes).
          // On ajoute la part caisse + Uber (hb) au prorata du CA, en supposant
          // le même mix produits, pour estimer le VRAI volume journalier total.
          const periodesVP = new Map<string, number>();
          ventesProduits.forEach((r: any) => { periodesVP.set(`${r.periode_debut}|${r.periode_fin}`, Number(r.nb_jours) || 0); });
          const totalJoursVP = Array.from(periodesVP.values()).reduce((s, n) => s + n, 0) || 1;
          const totalCorndogs = ventesProduits.filter((r: any) => /corndog/i.test(r.produit || "")).reduce((s: number, r: any) => s + (Number(r.quantite) || 0), 0);
          const totalMenus = ventesProduits.filter((r: any) => /menu/i.test(r.produit || "")).reduce((s: number, r: any) => s + (Number(r.quantite) || 0), 0);
          const totalCorndogCA = ventesProduits.filter((r: any) => /corndog/i.test(r.produit || "")).reduce((s: number, r: any) => s + (Number(r.ca) || 0), 0);
          const prixCorndogMoyen = totalCorndogs > 0 ? totalCorndogCA / totalCorndogs : 0;
          const factorHB = caJourBornes > 0 ? caJourReel / caJourBornes : 1; // prise en compte caisse + Uber
          // Corndogs bornes : corndogs vendus seuls + un corndog par menu (chaque menu en contient un).
          const corndogsBornesJour = (totalCorndogs + totalMenus) / totalJoursVP;
          // Les ventes caisse + Uber (hb €/jour) converties en corndogs au prix moyen d'un corndog.
          const corndogsDepuisHB = prixCorndogMoyen > 0 ? hb / prixCorndogMoyen : 0;
          const corndogsJour = corndogsBornesJour + corndogsDepuisHB;
          const menusJour = (totalMenus / totalJoursVP) * factorHB;

          // ── Répartition du CA/jour des bornes (pour l'explication) ──
          const totalMenuCA = ventesProduits.filter((r: any) => /menu/i.test(r.produit || "")).reduce((s: number, r: any) => s + (Number(r.ca) || 0), 0);
          const totalAutresCA = ventesProduits.filter((r: any) => !/menu|corndog/i.test(r.produit || "")).reduce((s: number, r: any) => s + (Number(r.ca) || 0), 0);
          const totalVPCA = totalCorndogCA + totalMenuCA + totalAutresCA || 1;
          const caCorndogsJour = caJourBornes * (totalCorndogCA / totalVPCA);
          const caMenusJour = caJourBornes * (totalMenuCA / totalVPCA);
          const caAutresJour = caJourBornes * (totalAutresCA / totalVPCA);

          const JN = ["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];
          const parJourSem: Record<number, number> = {}; const joursVus: Record<number, Set<string>> = {};
          const parHeure: Record<number, number> = {};
          let caTable = 0, nbTable = 0, caEmporter = 0, nbEmporter = 0;
          V.forEach(v => {
            const wd = v.d.getDay();
            parJourSem[wd] = (parJourSem[wd] || 0) + v.p;
            (joursVus[wd] = joursVus[wd] || new Set()).add(v.d.toDateString());
            parHeure[v.d.getHours()] = (parHeure[v.d.getHours()] || 0) + 1;
            if (/table|place/i.test(v.m || "")) { caTable += v.p; nbTable++; } else { caEmporter += v.p; nbEmporter++; }
          });
          const moyJour = Object.entries(parJourSem).map(([k, tot]) => ({ j: +k, moy: tot / (joursVus[+k]?.size || 1) })).sort((a, b) => b.moy - a.moy);
          const meilleurJour = moyJour[0], pireJour = moyJour[moyJour.length - 1];
          const heurePic = Object.entries(parHeure).sort((a, b) => b[1] - a[1])[0];
          const panierTable = nbTable ? caTable / nbTable : 0;
          const panierEmporter = nbEmporter ? caEmporter / nbEmporter : 0;

          // ── Jours spéciaux (grèves, météo…) ──
          const setSpeciaux = new Set(joursSpeciaux.map((j: any) => j.date));
          const caParJour: Record<string, number> = {};
          V.forEach(v => { const k = v.d.toISOString().slice(0, 10); caParJour[k] = (caParJour[k] || 0) + v.p; });
          const joursNormaux = Object.entries(caParJour).filter(([k]) => !setSpeciaux.has(k));
          const moyNormale = joursNormaux.length ? joursNormaux.reduce((s, [, c]) => s + c, 0) / joursNormaux.length : 0;
          const joursSpxAvecCA = Object.entries(caParJour).filter(([k]) => setSpeciaux.has(k));
          const perteSpeciaux = joursSpxAvecCA.reduce((s, [, c]) => s + Math.max(0, moyNormale - c), 0);
          // Journées anormalement basses PAS encore expliquées (< 65 % de la normale, hors week-end)
          const aExpliquer = joursNormaux
            .filter(([k, c]) => { const jd = new Date(k + "T12:00:00").getDay(); return jd >= 1 && jd <= 5 && c < moyNormale * 0.65; })
            .sort((a, b) => a[1] - b[1]).slice(0, 6);

          // ── Segmentation par période (vacances, soldes…) ──
          const jourDansPeriode = (d: Date, p: any) => {
            const k = d.toISOString().slice(0, 10);
            return k >= p.date_debut && k <= p.date_fin;
          };
          const statsPeriodes = periodes.map((p: any) => {
            const dedans = V.filter(v => jourDansPeriode(v.d, p));
            const jrs = new Set(dedans.map(v => v.d.toDateString())).size;
            if (!jrs) return null;
            const ca = dedans.reduce((s, v) => s + v.p, 0);
            return { ...p, jrs, caJour: ca / jrs + hb, cmdJour: dedans.length / jrs, panier: ca / dedans.length };
          }).filter(Boolean) as any[];
          statsPeriodes.sort((a, b) => b.caJour - a.caJour);
          // Jours hors de toute période
          const horsPeriode = V.filter(v => !periodes.some((p: any) => jourDansPeriode(v.d, p)));
          const jrsHors = new Set(horsPeriode.map(v => v.d.toDateString())).size;
          const statHors = jrsHors ? {
            nom: "Hors période", type: "normal", jrs: jrsHors,
            caJour: horsPeriode.reduce((s, v) => s + v.p, 0) / jrsHors + hb,
            cmdJour: horsPeriode.length / jrsHors,
            panier: horsPeriode.reduce((s, v) => s + v.p, 0) / horsPeriode.length,
          } : null;
          const toutesPeriodes = statHors ? [...statsPeriodes, statHors] : statsPeriodes;
          const typeCouleur = (t: string) => t === "soldes" ? "#e8213a" : t === "vacances" ? "#c98a17" : t === "event" ? "#7b4bc4" : t === "examens" ? "#2b6cb0" : t === "ramadan" ? "#7b4bc4" : "#1f6e42";

          // Tendance : 7 derniers jours vs 7 précédents
          const parDate: Record<string, { ca: number; n: number }> = {};
          V.forEach(v => {
            const k = v.d.toISOString().slice(0, 10);
            (parDate[k] = parDate[k] || { ca: 0, n: 0 });
            parDate[k].ca += v.p; parDate[k].n++;
          });
          const datesTri = Object.keys(parDate).sort();
          const d7 = datesTri.slice(-7), d7prec = datesTri.slice(-14, -7);
          const moy = (ds: string[]) => ds.length ? ds.reduce((s, k) => s + parDate[k].ca, 0) / ds.length : 0;
          const moyCmd = (ds: string[]) => ds.length ? ds.reduce((s, k) => s + parDate[k].n, 0) / ds.length : 0;
          const ca7 = moy(d7) + hb, ca7p = moy(d7prec) + hb;
          const cmd7 = moyCmd(d7), cmd7p = moyCmd(d7prec);
          const tendance = ca7p > 0 ? ((ca7 - ca7p) / ca7p) * 100 : 0;
          const aTendance = d7.length >= 3 && d7prec.length >= 3;

          // Points liés aux ventes
          if (vNb > 0) {
            if (aTendance && tendance < -15) {
              const cause = cmd7p > 0 && (cmd7 / cmd7p) < 0.9 ? "C'est la fréquentation qui baisse (moins de clients), pas le panier." : "Le panier moyen baisse.";
              points.push({ titre: `Ventes en baisse de ${Math.abs(tendance).toFixed(0)} %`, detail: `${fmt(ca7)} €/jour sur 7 jours contre ${fmt(ca7p)} € la semaine d'avant. ${cause}`, niveau: "danger" });
            }
            if (aTendance && ca7 < objJour) points.push({ titre: "Tendance sous le seuil", detail: `Sur les 7 derniers jours tu fais ${fmt(ca7)} €/jour, il t'en faut ${fmt(objJour)}.`, niveau: "danger" });
          }
          if (vNb > 0) {
            if (caJourReel < objJour) points.push({ titre: "Ventes réelles sous l'objectif", detail: `Tu fais ${fmt(caJourReel)} €/jour en moyenne, il en faut ${fmt(objJour)}.`, niveau: "danger" });
            if (pireJour && meilleurJour && pireJour.moy < meilleurJour.moy * 0.45) points.push({ titre: `${JN[pireJour.j]} très faible`, detail: `${fmt(pireJour.moy)} €/jour contre ${fmt(meilleurJour.moy)} € le ${JN[meilleurJour.j].toLowerCase()}. Vaut-il le coup d'ouvrir ?`, niveau: "warn" });
            if (panierTable > panierEmporter * 1.15 && nbEmporter > 20) points.push({ titre: "Panier à emporter plus faible", detail: `${panierEmporter.toFixed(2)} € contre ${panierTable.toFixed(2)} € sur place. Propose boisson/sauce au comptoir pour combler l'écart.`, niveau: "warn" });
          }

          // Diagnostic saisonnier
          if (saisonnalite.length > 0) {
            const moisNow = new Date().getMonth() + 1;
            const suiv = saisonnalite.find(m => m.mois === (moisNow % 12) + 1);
            const cur = saisonnalite.find(m => m.mois === moisNow);
            if (suiv?.fiabilite === "inconnu") points.push({ titre: `${suiv.nom} : aucune donnée`, detail: "Tu n'as jamais mesuré ce mois. Exporte-le dès qu'il est passé pour pouvoir l'anticiper l'an prochain.", niveau: "warn" });
            else if (suiv?.ca_jour_bornes != null && cur?.ca_jour_bornes != null && Number(suiv.ca_jour_bornes) < Number(cur.ca_jour_bornes) * 0.85) {
              points.push({ titre: `${suiv.nom} sera plus calme`, detail: `Environ ${fmt(Number(suiv.ca_jour_bornes) + hbMois(suiv))} €/jour attendu contre ${fmt(Number(cur.ca_jour_bornes) + hbMois(cur))} € ce mois-ci. Réduis l'effectif en semaine.`, niveau: "warn" });
            }
          }

          const nivColor = (n: string) => n === "danger" ? "#e8213a" : n === "warn" ? "#c98a17" : "#1f6e42";
          const kpi = (label: string, val: string, sub: string, color: string) => (
            <div style={{ ...CARD, padding: "0.85rem", textAlign: "center" as const }}>
              <div style={LBL}>{label}</div>
              <div style={{ color, fontSize: "1.35rem", fontWeight: 800, marginTop: "0.15rem" }}>{val}</div>
              <div style={{ color: "#94703f", fontSize: "0.65rem" }}>{sub}</div>
            </div>
          );

          // Filtre de sections
          // Deux sections seulement : ce qu'on regarde tous les jours, et le reste.
          // « ventes / annee / produits / personnel / dettes » étaient cinq onglets
          // distincts ; ils forment désormais une seule page Stats qui se déroule.
          const THEME_DE: Record<string, string> = {
            ventes: "ca", annee: "ca", produits: "produits",
            personnel: "finance", dettes: "finance",
          };
          // Le thème « mois » est autonome : il ne réutilise aucun bloc existant.
          const show = (s: string) =>
            s === "essentiel"
              ? resumeSection === "essentiel"
              : resumeSection === "stats" && statsTheme === THEME_DE[s];
          const theme = (t: string) => resumeSection === "stats" && statsTheme === t;

          // CA moyen par jour de semaine (données réelles)
          const JOURS_N = ["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];
          const caParDow: Record<number, { tot: number; cmd: number; jours: Set<string> }> = {};
          V.forEach(v => {
            const wd = v.d.getDay();
            (caParDow[wd] = caParDow[wd] || { tot: 0, cmd: 0, jours: new Set() });
            caParDow[wd].tot += v.p; caParDow[wd].cmd++; caParDow[wd].jours.add(v.d.toDateString());
          });
          const dowStats = Object.entries(caParDow)
            .map(([k, o]) => ({
              j: +k, moy: o.tot / o.jours.size + hb, n: o.jours.size,
              cmd: o.cmd / o.jours.size,          // commandes/jour, aux bornes
              ticket: o.cmd ? o.tot / o.cmd : 0,
            }))
            .sort((a, b) => b.moy - a.moy);
          const maxDow = dowStats.length ? dowStats[0].moy : 1;

          // ── Agrégats pour les Stats. Tout compris : on ajoute le hors-bornes
          // du mois (caisse + Uber) à chaque journée mesurée.
          const hbDuMois = (m: number) => {
            const l = saisonnalite.find((x: any) => x.mois === m);
            return l && l.hors_bornes != null && l.hors_bornes !== "" ? parseFloat(l.hors_bornes) || hb : hb;
          };
          // Clé de journée en heure LOCALE. Pas `toISOString`, qui repasse en UTC et
          // ferait basculer une commande de 20h sur le lendemain.
          const cleJour = (d: Date) =>
            d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
          // CA aux bornes journée par journée : c'est ce qu'on retranche du total
          // annoncé le soir pour obtenir le hors-bornes RÉEL du jour.
          const bornesParJour: Record<string, number> = {};
          V.forEach(v => { const c = cleJour(v.d); bornesParJour[c] = (bornesParJour[c] || 0) + v.p; });
          // Hors-bornes d'une journée : MESURÉ quand le gérant a donné le total du
          // soir, estimé depuis `saisonnalite` sinon. Jamais négatif — un total
          // annoncé arrondi sous les bornes ne doit pas retirer du CA.
          const hbJour = (c: string, mois: number) => {
            const t = caDeclare[c];
            return t != null && bornesParJour[c] != null
              ? Math.max(0, t - bornesParJour[c])
              : hbDuMois(mois);
          };
          const parMois: Record<string, { ca: number; n: number; jours: Set<string>; mois: number }> = {};
          const caParHeure: Record<number, { ca: number; n: number; jours: Set<string> }> = {};
          V.forEach(v => {
            const k = v.d.getFullYear() + "-" + String(v.d.getMonth() + 1).padStart(2, "0");
            (parMois[k] = parMois[k] || { ca: 0, n: 0, jours: new Set(), mois: v.d.getMonth() + 1 });
            parMois[k].ca += v.p; parMois[k].n++; parMois[k].jours.add(cleJour(v.d));
            const h = v.d.getHours();
            (caParHeure[h] = caParHeure[h] || { ca: 0, n: 0, jours: new Set() });
            caParHeure[h].ca += v.p; caParHeure[h].n++; caParHeure[h].jours.add(v.d.toDateString());
          });
          const moisStats = Object.entries(parMois)
            .map(([k, o]) => {
              const j = o.jours.size;
              // Somme journée par journée, et non hors-bornes du mois × jours : les
              // journées relevées apportent leur valeur mesurée, les autres l'estimation.
              const hbTot = [...o.jours].reduce((s, c) => s + hbJour(c, o.mois), 0);
              return {
                k, mois: o.mois, jours: j,
                caTot: o.ca + hbTot,
                caJour: (o.ca + hbTot) / j,
                // Aux bornes seules. C'est la base des COMPARAISONS : depuis que les
                // mois relevés portent un hors-bornes mesuré et les autres une
                // estimation, un écart calculé tout compris comparerait deux mesures
                // de nature différente. 2025 n'a aucun relevé.
                caJourB: o.ca / j,
                cmdJour: o.n / j,
                panier: o.ca / o.n,
              };
            })
            .sort((a, b) => a.k.localeCompare(b.k));
          const maxMois = Math.max(1, ...moisStats.map(m => m.caJour));
          const maxPanier = Math.max(1, ...moisStats.map(m => m.panier));
          // On divise par TOUS les jours d'ouverture, pas seulement par ceux où
          // cette heure-là a vu passer une commande : sinon une heure marginale
          // (11h, 20 commandes en 375 jours) s'affiche comme une heure normale.
          // Bornes 12h-20h : le magasin ouvre à 12h, et 21h/22h ne portent que
          // 12 commandes sur tout l'historique.
          const heureStats = Object.entries(caParHeure)
            .map(([h, o]) => ({ h: +h, moy: o.ca / nbJours, cmd: o.n / nbJours }))
            .filter(x => x.h >= 12 && x.h <= 20)
            .sort((a, b) => a.h - b.h);
          const maxHeure = Math.max(1, ...heureStats.map(x => x.moy));
          const maxCmdH = Math.max(1, ...heureStats.map(x => x.cmd));
          // Moyenne par heure d'ouverture : on ne divise que par les heures
          // réellement actives, sinon les heures mortes écrasent la moyenne.
          const cmdParHeure = heureStats.length ? heureStats.reduce((t, x) => t + x.cmd, 0) / heureStats.length : 0;
          const heurePleine = heureStats.length ? [...heureStats].sort((a, b) => b.cmd - a.cmd)[0] : null;
          const MOIS_COURT = ["janv","févr","mars","avr","mai","juin","juil","août","sept","oct","nov","déc"];
          const MOIS_LONG = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];

          // ── LE MOIS : tout ce qu'on peut dire d'un mois donné ────────────
          const moisDispo = moisStats.map(m => m.k).reverse();          // du plus récent
          const moisVu = moisChoisi && moisDispo.includes(moisChoisi) ? moisChoisi : (moisDispo[0] || "");
          const idxVu = moisDispo.indexOf(moisVu);
          const statMois = (k: string) => moisStats.find(m => m.k === k) || null;
          const mCourant = statMois(moisVu);
          const mPrecedent = idxVu >= 0 && idxVu + 1 < moisDispo.length ? statMois(moisDispo[idxVu + 1]) : null;
          const mAnnePassee = moisVu
            ? statMois(String(parseInt(moisVu.slice(0, 4), 10) - 1) + moisVu.slice(4))
            : null;

          // Détail des journées du mois : jour de semaine, heures, extrêmes
          const joursDuMois = (() => {
            if (!moisVu) return [] as { d: string; dow: number; ca: number; n: number }[];
            const acc: Record<string, { ca: number; n: number; dow: number }> = {};
            V.forEach(v => {
              const k = v.d.getFullYear() + "-" + String(v.d.getMonth() + 1).padStart(2, "0");
              if (k !== moisVu) return;
              const j = cleJour(v.d);
              (acc[j] = acc[j] || { ca: 0, n: 0, dow: v.d.getDay() });
              acc[j].ca += v.p; acc[j].n++;
            });
            return Object.entries(acc).map(([d, o]) => ({ d, ...o })).sort((a, b) => a.d.localeCompare(b.d));
          })();
          const moisVuNum = mCourant ? mCourant.mois : new Date().getMonth() + 1;
          // Nombre de journées du mois dont le total du soir a été relevé : sert à
          // dire à l'écran si le mois affiché est mesuré ou encore estimé.
          const joursReleves = joursDuMois.filter(x => caDeclare[x.d] != null).length;
          const dowMois = (() => {
            const acc: Record<number, { ca: number; n: number; j: number; hb: number }> = {};
            joursDuMois.forEach(x => {
              (acc[x.dow] = acc[x.dow] || { ca: 0, n: 0, j: 0, hb: 0 });
              acc[x.dow].ca += x.ca; acc[x.dow].n += x.n; acc[x.dow].j++;
              acc[x.dow].hb += hbJour(x.d, moisVuNum);
            });
            return [1, 2, 3, 4, 5, 6, 0].filter(d => acc[d]).map(d => ({
              dow: d, moy: (acc[d].ca + acc[d].hb) / acc[d].j, cmd: acc[d].n / acc[d].j, j: acc[d].j,
              ticket: acc[d].n ? acc[d].ca / acc[d].n : 0,   // aux bornes seules
            }));
          })();
          const maxDowMois = Math.max(1, ...dowMois.map(x => x.moy));
          const topJourMois = [...joursDuMois].sort((a, b) => b.ca - a.ca)[0] || null;
          const basJourMois = [...joursDuMois].sort((a, b) => a.ca - b.ca)[0] || null;
          const incidentsMois = joursSpeciaux.filter((x: any) => String(x.date).startsWith(moisVu));
          const empoteMois = (() => {
            let e = 0, t = 0;
            V.forEach(v => {
              const k = v.d.getFullYear() + "-" + String(v.d.getMonth() + 1).padStart(2, "0");
              if (k !== moisVu) return;
              t++; if (String(v.m).toLowerCase().includes("emporter")) e++;
            });
            return t ? Math.round((e / t) * 100) : 0;
          })();
          // Familles de produits d'un mois donné, ramenées à 100 commandes.
          // La même fonction sert au mois vu et au mois précédent : c'est ce qui
          // permet d'afficher une évolution plutôt qu'une photo isolée.
          const famillesMois = (k: string) => {
            const lg = ventesProduits.filter((r: any) =>
              String(r.periode_debut).startsWith(k) && String(r.periode_fin).startsWith(k));
            if (!lg.length) return null;
            const st = moisStats.find(m => m.k === k) || null;
            const cmd = st ? st.cmdJour * st.jours : 0;
            const q = (f: (n: string) => boolean) =>
              lg.filter((r: any) => f(String(r.produit))).reduce((t: number, r: any) => t + (Number(r.quantite) || 0), 0);
            const menus = q(n => /^MENU/i.test(n));
            const xl = q(n => /XL/i.test(n));
            return {
              lignes: lg, cmd, jours: st ? st.jours : 0,
              menus, xl, menusNormaux: menus - xl,
              corndogs: q(n => /^CORNDOG/i.test(n)),
              signatures: q(n => /^(SUISSE|SEKAI|SAITAMA|ACE)$/i.test(n)),
              sides: q(n => /FRITES|karaage|Tempura|Gyoza/i.test(n)),
              bt: q(n => /^BUBBLE TEA/i.test(n)),
              p100: (n: number) => (cmd ? (n * 100) / cmd : 0),
            };
          };
          const famVu = moisVu ? famillesMois(moisVu) : null;
          const famPrec = mPrecedent ? famillesMois(mPrecedent.k) : null;

          // Décomposition du ticket : ce que valent les produits choisis, et ce
          // que les clients ajoutent par-dessus (panures et sauces payantes).
          // La ligne « suppléments » est calculée PAR DIFFÉRENCE : toute erreur
          // de ventes_produits y atterrit, c'est la moins fiable du tableau.
          const ticketDecomp = (k: string) => {
            const f = famillesMois(k);
            const st = moisStats.find(m => m.k === k) || null;
            if (!f || !st || !f.cmd) return null;
            const caProd = f.lignes.reduce((t: number, r: any) => t + (parseFloat(r.ca) || 0), 0);
            const qte = f.lignes.reduce((t: number, r: any) => t + (Number(r.quantite) || 0), 0);
            return {
              articles: qte / f.cmd,
              produits: caProd / f.cmd,
              suppl: st.panier - caProd / f.cmd,
              menus100: f.p100(f.menus),
            };
          };
          const decVu = moisVu ? ticketDecomp(moisVu) : null;
          const decPrec = mPrecedent ? ticketDecomp(mPrecedent.k) : null;

          // Tendance de fond du taux de prise de menu, ajustée sur TOUS les mois
          // qui ont un détail produits sauf celui qu'on regarde. Sert à séparer
          // ce qui monte tout seul de ce qui vient d'un changement de carte.
          const tendanceMenu = (() => {
            const pts = moisStats
              .filter(m => m.k !== moisVu)
              .map(m => ({ x: (parseInt(m.k.slice(0, 4), 10) * 12) + parseInt(m.k.slice(5), 10), d: ticketDecomp(m.k) }))
              .filter(o => o.d) as { x: number; d: any }[];
            if (pts.length < 4 || !decVu) return null;
            const n = pts.length;
            const mx = pts.reduce((t, o) => t + o.x, 0) / n;
            const my = pts.reduce((t, o) => t + o.d.menus100, 0) / n;
            const den = pts.reduce((t, o) => t + (o.x - mx) ** 2, 0);
            if (!den) return null;
            const b = pts.reduce((t, o) => t + (o.x - mx) * (o.d.menus100 - my), 0) / den;
            const a0 = my - b * mx;
            const xVu = parseInt(moisVu.slice(0, 4), 10) * 12 + parseInt(moisVu.slice(5), 10);
            const attendu = a0 + b * xVu;
            return { pente: b, attendu, saut: decVu.menus100 - attendu, n };
          })();

          // Répartition horaire du mois vu. Dénominateur = tous les jours
          // d'ouverture du mois, pas seulement ceux où l'heure a vu une commande.
          const heuresMois = (() => {
            const acc: Record<number, { ca: number; n: number }> = {};
            V.forEach(v => {
              const k = v.d.getFullYear() + "-" + String(v.d.getMonth() + 1).padStart(2, "0");
              if (k !== moisVu) return;
              const h = v.d.getHours();
              (acc[h] = acc[h] || { ca: 0, n: 0 });
              acc[h].ca += v.p; acc[h].n++;
            });
            const nj = joursDuMois.length || 1;
            return Object.entries(acc)
              .map(([h, o]) => ({ h: +h, moy: o.ca / nj, cmd: o.n / nj }))
              .filter(x => x.h >= 12 && x.h <= 20)
              .sort((a, b) => a.h - b.h);
          })();
          const maxHeureMois = Math.max(1, ...heuresMois.map(x => x.moy));
          const heuresTravMois = heuresJours
            .filter((h: any) => String(h.date).startsWith(moisVu))
            .reduce((t: number, h: any) => t + (parseFloat(h.heures) || 0), 0);

          const evol = (a: number | null | undefined, b: number | null | undefined) =>
            a != null && b != null && b !== 0 ? ((a - b) / b) * 100 : null;
          const libMois = (k: string) => MOIS_COURT[parseInt(k.slice(5), 10) - 1] + " " + k.slice(2, 4);

          // ── Comparaison sur UN AN : le même mois de l'année précédente ──────
          // `ventes` démarre le 01/08/2025 : un mois n'a de témoin que si le même
          // mois de l'année d'avant est dans l'historique. Quand il manque, on
          // affiche « — » au lieu de comparer au mois précédent en silence —
          // c'est la règle 1 de la méthode de chiffrage (jamais deux mois voisins,
          // le ticket varie de 11,92 € à 13,57 € sans qu'aucun changement ait eu lieu).
          const kAnPasse = (k: string) => String(parseInt(k.slice(0, 4), 10) - 1) + k.slice(4);
          // Composition en jours de semaine. Deux mêmes mois peuvent porter un
          // samedi d'écart, et un samedi vaut 1 414 € contre 531 € un dimanche :
          // un écart annuel ne se lit JAMAIS sans vérifier ça d'abord.
          const JC = ["dim", "lun", "mar", "mer", "jeu", "ven", "sam"];
          const compoMois = (k: string) => {
            const c: Record<number, number> = {}; const vus = new Set<string>();
            V.forEach(v => {
              const km = v.d.getFullYear() + "-" + String(v.d.getMonth() + 1).padStart(2, "0");
              if (km !== k) return;
              const j = v.d.toDateString();
              if (vus.has(j)) return;
              vus.add(j);
              c[v.d.getDay()] = (c[v.d.getDay()] || 0) + 1;
            });
            return c;
          };
          const ecartCompo = (k: string, kRef: string) => {
            const a = compoMois(k), b = compoMois(kRef); const out: string[] = [];
            [1, 2, 3, 4, 5, 6, 0].forEach(d => {
              const diff = (a[d] || 0) - (b[d] || 0);
              if (diff !== 0) out.push(`${diff > 0 ? "+" : "−"}${Math.abs(diff)} ${JC[d]}`);
            });
            return out;
          };
          // 🔴 Un mois EN COURS ne se compare pas à un mois complet. Octobre 2026
          // à 2 jours (un jeudi et un vendredi) face aux 31 jours d'octobre 2025
          // donnerait un écart qui ne mesure que le choix des deux jours. On le
          // signale, et on l'exclut de la décomposition agrégée.
          const anPasse = (k: string) => {
            const ref = moisStats.find(m => m.k === kAnPasse(k));
            if (!ref) return null;
            const cur = moisStats.find(m => m.k === k);
            const partiel = !!cur && cur.jours < ref.jours * 0.8;
            return { ref, compo: ecartCompo(k, ref.k), partiel, jours: cur?.jours || 0 };
          };
          const moisAvecTemoin = moisStats.filter(m => anPasse(m.k));
          const pctAn = (v: number | null) => v == null ? "—" : (v >= 0 ? "+" : "") + v.toFixed(1) + " %";
          // Badge « sur un an » posé en bout de chaque barre mensuelle.
          const badgeAn = (k: string, val: number, champ: "caJour" | "panier" | "cmdJour") => {
            const a = anPasse(k);
            const d = a ? evol(val, a.ref[champ]) : null;
            const titre = a
              ? `Contre ${libMois(a.ref.k)} : ${champ === "panier" ? a.ref.panier.toFixed(2) + " €" : champ === "cmdJour" ? a.ref.cmdJour.toFixed(0) : fmt(a.ref.caJour) + " €"}`
                + (a.partiel ? ` · ⚠ MOIS EN COURS : ${a.jours} jours contre ${a.ref.jours}, l'écart ne veut encore rien dire` : "")
                + (a.compo.length ? ` · ⚠ composition : ${a.compo.join(", ")}` : " · même composition en jours de semaine")
              : "Pas de témoin : ce mois n'existe pas dans l'historique de l'année précédente";
            return (
              <span title={titre}
                style={{ width: "44px", textAlign: "right" as const, fontSize: "0.63rem", fontWeight: 700, flexShrink: 0,
                  color: d == null ? "#d8c4a8" : d >= 0 ? "#1f6e42" : "#e8213a" }}>
                {d == null ? "—" : (d >= 0 ? "+" : "") + d.toFixed(0) + "%"}
                {a && (a.partiel || a.compo.length > 0) && <span style={{ color: "#c98a17" }}> ⚠</span>}
              </span>
            );
          };

          // Dettes : ordre de remboursement et date de sortie
          const dettesTriees = [...dettes]
            .filter((d: any) => (parseFloat(d.montant_restant) || 0) > 0)
            .map((d: any) => {
              const r = parseFloat(d.montant_restant) || 0;
              const m = parseFloat(d.mensualite) || 0;
              return { nom: d.nom, restant: r, mensualite: m, mois: m > 0 ? Math.ceil(r / m) : null };
            })
            .sort((a, b) => (a.mois ?? 999) - (b.mois ?? 999));
          const finDettes = dettesTriees.reduce((mx, d) => Math.max(mx, d.mois ?? 0), 0);
          const dateFinDettes = (() => {
            if (!finDettes) return null;
            const d = new Date(); d.setMonth(d.getMonth() + finDettes);
            return MOIS_COURT[d.getMonth()] + " " + d.getFullYear();
          })();
          const maxCharge = Math.max(1, ...charges.map((c: any) => parseFloat(c.montant) || 0));

          // Productivité : CA par heure travaillée (croise ventes et heures déclarées)
          const heuresParMois: Record<string, number> = {};
          heuresJours.forEach((h: any) => {
            const k = String(h.date).slice(0, 7);
            heuresParMois[k] = (heuresParMois[k] || 0) + (parseFloat(h.heures) || 0);
          });
          const caParMois: Record<string, number> = {};
          V.forEach(v => { const k = v.d.toISOString().slice(0, 7); caParMois[k] = (caParMois[k] || 0) + v.p; });
          const prod = Object.keys(heuresParMois)
            .filter(k => caParMois[k] && heuresParMois[k] > 5)
            .map(k => ({ mois: k, h: heuresParMois[k], ca: caParMois[k], parH: caParMois[k] / heuresParMois[k] }))
            .sort((a, b) => a.mois.localeCompare(b.mois));

          return (
            <div style={{ padding: "0.9rem 1rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              {/* Le choix Essentiel / Stats se fait dans la barre du haut : plus de
                  seconde rangée d'onglets. */}

              {resumeSection === "stats" && (
                <div style={{ display: "flex", gap: "0.35rem", overflowX: "auto", paddingBottom: "0.2rem", margin: "-0.2rem -0.2rem 0" }}>
                  {[
                    { id: "mois",     label: "Le mois",       Icon: Calendar },
                    { id: "ca",       label: "CA & saison",   Icon: TrendingUp },
                    { id: "panier",   label: "Clients",       Icon: Users },
                    { id: "produits", label: "Produits",      Icon: Utensils },
                    { id: "finance",  label: "Charges & dettes", Icon: Banknote },
                  ].map(t => (
                    <button key={t.id} onClick={() => setStatsTheme(t.id as any)}
                      style={{ background: statsTheme === t.id ? "#3d1a0a" : "#fff", color: statsTheme === t.id ? "#fff" : "#8a6238", border: `1px solid ${statsTheme === t.id ? "#3d1a0a" : "#efe0c9"}`, borderRadius: "20px", padding: "0.4rem 0.8rem", fontSize: "0.75rem", fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", gap: "4px", flexShrink: 0, whiteSpace: "nowrap" as const }}>
                      <t.Icon size={13} /> {t.label}
                    </button>
                  ))}
                </div>
              )}

              {/* ══════ THÈME : LE MOIS ══════ */}
              {theme("mois") && mCourant && (() => {
                const nomM = MOIS_LONG[mCourant.mois - 1] + " " + moisVu.slice(0, 4);
                const dCA = evol(mCourant.caJourB, mPrecedent?.caJourB);
                const dTicket = evol(mCourant.panier, mPrecedent?.panier);
                const dCmd = evol(mCourant.cmdJour, mPrecedent?.cmdJour);
                const dAn = evol(mCourant.caJourB, mAnnePassee?.caJourB);
                const fleche = (v: number | null) => v == null ? "" : v >= 0 ? "▲" : "▼";
                const coul = (v: number | null) => v == null ? "#c8a878" : v >= 0 ? "#1f6e42" : "#e8213a";
                const pct = (v: number | null) => v == null ? "—" : (v >= 0 ? "+" : "") + v.toFixed(1) + " %";
                const JOURS_L = ["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];
                return (<>
                  {/* Sélecteur de mois */}
                  <div style={{ display: "flex", gap: "0.35rem", overflowX: "auto", paddingBottom: "0.2rem" }}>
                    {moisDispo.slice(0, 14).map(k => {
                      const actif = k === moisVu;
                      const st = statMois(k)!;
                      return (
                        <button key={k} onClick={() => setMoisChoisi(k)}
                          style={{ background: actif ? "#3d1a0a" : "#fff", color: actif ? "#fff" : "#8a6238", border: `1px solid ${actif ? "#3d1a0a" : "#efe0c9"}`, borderRadius: "10px", padding: "0.35rem 0.6rem", fontSize: "0.72rem", fontWeight: 700, cursor: "pointer", fontFamily: "'Poppins', sans-serif", flexShrink: 0, whiteSpace: "nowrap" as const, textTransform: "capitalize" as const }}>
                          {MOIS_COURT[st.mois - 1]} {k.slice(2, 4)}
                        </button>
                      );
                    })}
                  </div>

                  {/* En-tête du mois */}
                  <div style={{ ...CARD, padding: "1rem", background: "linear-gradient(135deg,#3d1a0a 0%,#5a2a14 100%)" }}>
                    <div style={{ color: "#f0d8b8", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" as const }}>{nomM}</div>
                    <div style={{ color: "#fff", fontSize: "1.9rem", fontWeight: 800, lineHeight: 1.15 }}>
                      {fmt(mCourant.caTot)} €
                    </div>
                    <div style={{ color: "#e3c9a4", fontSize: "0.7rem", marginBottom: "0.7rem" }}>
                      {mCourant.jours} jours d'ouverture · caisse et Uber inclus
                      {joursReleves > 0 && (joursReleves >= mCourant.jours
                        ? " · relevé chaque soir"
                        : ` · ${joursReleves} jour${joursReleves > 1 ? "s" : ""} relevé${joursReleves > 1 ? "s" : ""}, le reste estimé`)}
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
                      {[
                        { l: "Par jour", v: fmt(mCourant.caJour) + " €", d: dCA },
                        { l: "Ticket", v: mCourant.panier.toFixed(2) + " €", d: dTicket },
                        { l: "Commandes/j", v: mCourant.cmdJour.toFixed(0), d: dCmd },
                      ].map(x => (
                        <div key={x.l} style={{ textAlign: "center" as const }}>
                          <div style={{ color: "#a08868", fontSize: "0.6rem", textTransform: "uppercase" as const }}>{x.l}</div>
                          <div style={{ color: "#fff", fontSize: "1.05rem", fontWeight: 800 }}>{x.v}</div>
                          <div style={{ color: x.d == null ? "#8a7a68" : x.d >= 0 ? "#8fd6a6" : "#ff9b9b", fontSize: "0.62rem", fontWeight: 700 }}>
                            {fleche(x.d)} {pct(x.d)}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div style={{ color: "#e3c9a4", fontSize: "0.64rem", marginTop: "0.6rem", paddingTop: "0.5rem", borderTop: "1px solid #ffffff1a" }}>
                      Évolutions aux bornes, par rapport à {mPrecedent ? MOIS_LONG[mPrecedent.mois - 1].toLowerCase() : "—"}
                      {mAnnePassee && <> · sur un an : <strong style={{ color: dAn != null && dAn >= 0 ? "#8fd6a6" : "#ff9b9b" }}>{pct(dAn)}</strong></>}
                    </div>
                  </div>

                  {/* Objectif */}
                  <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                    {(() => {
                      const ok = mCourant.caJour >= objJour;
                      const ecart = (mCourant.caJour - objJour) * mCourant.jours;
                      return (
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div>
                            <div style={{ ...LBL }}>Face au seuil de {fmt(objJour)} €/jour</div>
                            <div style={{ color: "#94703f", fontSize: "0.66rem" }}>
                              {ok ? "Charges et dettes couvertes" : "Mois déficitaire sur les sorties"}
                            </div>
                          </div>
                          <div style={{ textAlign: "right" as const }}>
                            <div style={{ color: ok ? "#1f6e42" : "#e8213a", fontSize: "1.2rem", fontWeight: 800 }}>
                              {ecart >= 0 ? "+" : ""}{fmt(ecart)} €
                            </div>
                            <div style={{ color: "#94703f", fontSize: "0.62rem" }}>sur le mois</div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* D'où vient l'écart : plus de monde, ou un ticket plus élevé ?
                      La comparaison se fait avec le MÊME MOIS de l'année passée
                      quand il existe — c'est le seul témoin qui neutralise la
                      saison. À défaut, avec le mois précédent, ce qui est plus
                      fragile et le libellé le dit. */}
                  {(() => {
                    const ref = mAnnePassee || mPrecedent;
                    if (!ref) return null;
                    const refAn = !!mAnnePassee;
                    const j = mCourant.jours;
                    const effFreq = (mCourant.cmdJour - ref.cmdJour) * ref.panier * j;
                    const effTicket = (mCourant.panier - ref.panier) * mCourant.cmdJour * j;
                    const tot = effFreq + effTicket;
                    const amp = Math.max(1, Math.abs(effFreq), Math.abs(effTicket));
                    const lignes = [
                      { l: "Plus (ou moins) de clients", v: effFreq, d: `${mCourant.cmdJour.toFixed(1)} cmd/j contre ${ref.cmdJour.toFixed(1)}` },
                      { l: "Ticket plus (ou moins) élevé", v: effTicket, d: `${mCourant.panier.toFixed(2)} € contre ${ref.panier.toFixed(2)} €` },
                    ];
                    return (
                      <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                        <div style={{ ...LBL, marginBottom: "0.1rem" }}>D'où vient l'écart</div>
                        <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.8rem" }}>
                          Contre {refAn ? MOIS_LONG[ref.mois - 1].toLowerCase() + " " + ref.k.slice(0, 4) + " · même mois, saison neutralisée"
                                        : MOIS_LONG[ref.mois - 1].toLowerCase() + " · mois précédent, la saison n'est PAS neutralisée"}
                        </div>
                        {lignes.map(x => (
                          <div key={x.l} style={{ marginBottom: "0.55rem" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                              <span style={{ color: "#3d1a0a", fontSize: "0.76rem", fontWeight: 600 }}>{x.l}</span>
                              <span style={{ color: x.v >= 0 ? "#1f6e42" : "#e8213a", fontSize: "0.86rem", fontWeight: 800 }}>
                                {x.v >= 0 ? "+" : ""}{fmt(x.v)} €
                              </span>
                            </div>
                            <div style={{ background: "#f4e8d6", borderRadius: "20px", height: "8px", margin: "0.2rem 0 0.15rem", display: "flex", justifyContent: x.v >= 0 ? "flex-start" : "flex-end" }}>
                              <div style={{ width: `${(Math.abs(x.v) / amp) * 100}%`, height: "8px", borderRadius: "20px", background: x.v >= 0 ? "#1f6e42" : "#e8213a" }} />
                            </div>
                            <div style={{ color: "#94703f", fontSize: "0.63rem" }}>{x.d}</div>
                          </div>
                        ))}
                        <div style={{ marginTop: "0.5rem", paddingTop: "0.5rem", borderTop: "1px dashed #f0e0cc", display: "flex", justifyContent: "space-between", fontSize: "0.78rem" }}>
                          <span style={{ color: "#8a6238", fontWeight: 600 }}>Écart total aux bornes</span>
                          <span style={{ color: tot >= 0 ? "#1f6e42" : "#e8213a", fontWeight: 800 }}>{tot >= 0 ? "+" : ""}{fmt(tot)} € sur le mois</span>
                        </div>
                        <div style={{ color: "#8a6238", fontSize: "0.68rem", lineHeight: 1.45, marginTop: "0.45rem", background: "#fdf6ec", borderRadius: "8px", padding: "0.45rem 0.55rem" }}>
                          {Math.abs(effFreq) > Math.abs(effTicket) * 1.5
                            ? "Ce mois-ci, c'est surtout le nombre de clients qui fait l'écart, pas ce que chacun dépense."
                            : Math.abs(effTicket) > Math.abs(effFreq) * 1.5
                              ? "C'est le ticket qui fait l'écart, à fréquentation quasi identique. Là, c'est bien la carte et la borne qui travaillent."
                              : "Les deux effets pèsent autant : ni la carte seule ni la saison seule n'expliquent le mois."}
                        </div>
                        {/* Un changement de carte ne se juge JAMAIS sur ce seul chiffre :
                            l'effet ticket année contre année a fait sous-estimer le gain
                            des menus d'un facteur trois (31/08/2026). */}
                        <div style={{ color: "#c98a17", fontSize: "0.66rem", lineHeight: 1.45, marginTop: "0.4rem", background: "#fff8e8", borderRadius: "8px", padding: "0.45rem 0.55rem", border: "1px solid #f2e0bc" }}>
                          <strong>Ne pas juger un changement de carte sur ce seul chiffre.</strong> Il ne voit que le
                          ticket global, où la saison pèse lourd. Pour savoir ce que la carte a rapporté, regarde plus
                          bas « De quoi le ticket est fait » (articles par commande, suppléments) et « Le taux de menu
                          contre sa tendance » — ils peuvent dire l'inverse, et c'est arrivé.
                        </div>
                        <div style={{ color: "#94703f", fontSize: "0.62rem", marginTop: "0.4rem" }}>
                          Marge indicative sur cet écart : {tot >= 0 ? "+" : ""}{fmt(tot * 0.72)} € (72 % après matière)
                        </div>
                      </div>
                    );
                  })()}

                  {/* Jour de semaine */}
                  {dowMois.length > 2 && (
                    <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                      <div style={{ ...LBL, marginBottom: "0.1rem" }}>Par jour de semaine</div>
                      <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.7rem" }}>Tout compris · trait = seuil</div>
                      {dowMois.map(x => {
                        const sous = x.moy < objJour;
                        return (
                          <div key={x.dow} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                            <span style={{ width: "62px", color: "#8a6238", fontSize: "0.7rem", flexShrink: 0 }}>{JOURS_L[x.dow].slice(0, 3)}. <span style={{ color: "#94703f" }}>×{x.j}</span></span>
                            <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "9px", position: "relative" as const }}>
                              <div style={{ width: `${(x.moy / maxDowMois) * 100}%`, height: "9px", borderRadius: "20px", background: sous ? "#e8213a" : "#1f6e42" }} />
                              <div style={{ position: "absolute" as const, left: `${Math.min(100, (objJour / maxDowMois) * 100)}%`, top: "-3px", width: "2px", height: "15px", background: "#3d1a0a" }} />
                            </div>
                            <span style={{ width: "48px", textAlign: "right" as const, fontSize: "0.74rem", fontWeight: 700, color: sous ? "#e8213a" : "#1f6e42" }}>{fmt(x.moy)} €</span>
                            <span style={{ width: "40px", textAlign: "right" as const, fontSize: "0.66rem", color: "#8a6238" }}>{x.cmd.toFixed(0)} cmd</span>
                            <span style={{ width: "44px", textAlign: "right" as const, fontSize: "0.64rem", color: "#94703f" }}>{x.ticket.toFixed(2)} €</span>
                          </div>
                        );
                      })}
                      {(() => {
                        const hi = [...dowMois].sort((a, b) => b.cmd - a.cmd)[0];
                        const lo = [...dowMois].sort((a, b) => a.cmd - b.cmd)[0];
                        if (!hi || !lo) return null;
                        return (
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.4rem", marginTop: "0.6rem", paddingTop: "0.55rem", borderTop: "1px dashed #f0e0cc" }}>
                            {[
                              { l: "Commandes/jour", v: mCourant.cmdJour.toFixed(0), s: "sur le mois" },
                              { l: JOURS_L[hi.dow], v: hi.cmd.toFixed(0), s: "le plus chargé" },
                              { l: JOURS_L[lo.dow], v: lo.cmd.toFixed(0), s: "le plus calme" },
                            ].map(x => (
                              <div key={x.l} style={{ textAlign: "center" as const }}>
                                <div style={{ color: "#8a6238", fontSize: "0.6rem", textTransform: "uppercase" as const }}>{x.l}</div>
                                <div style={{ color: "#3d1a0a", fontSize: "1.05rem", fontWeight: 800 }}>{x.v}</div>
                                <div style={{ color: "#94703f", fontSize: "0.6rem" }}>{x.s}</div>
                              </div>
                            ))}
                          </div>
                        );
                      })()}
                      <div style={{ color: "#94703f", fontSize: "0.62rem", marginTop: "0.5rem" }}>
                        Commandes et ticket aux bornes seules · le CA inclut caisse et Uber
                      </div>
                    </div>
                  )}

                  {/* Extrêmes, mode de service, incidents */}
                  <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                    <div style={{ ...LBL, marginBottom: "0.6rem" }}>Les faits du mois</div>
                    {topJourMois && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", padding: "0.2rem 0" }}>
                        <span style={{ color: "#8a6238" }}>Meilleure journée</span>
                        <span style={{ color: "#1f6e42", fontWeight: 700, textTransform: "capitalize" as const }}>
                          {new Date(topJourMois.d + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "numeric" })} · {fmt(topJourMois.ca + hbJour(topJourMois.d, moisVuNum))} €
                        </span>
                      </div>
                    )}
                    {basJourMois && (
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", padding: "0.2rem 0" }}>
                        <span style={{ color: "#8a6238" }}>Journée la plus faible</span>
                        <span style={{ color: "#e8213a", fontWeight: 700, textTransform: "capitalize" as const }}>
                          {new Date(basJourMois.d + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "numeric" })} · {fmt(basJourMois.ca + hbJour(basJourMois.d, moisVuNum))} €
                        </span>
                      </div>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", padding: "0.2rem 0" }}>
                      <span style={{ color: "#8a6238" }}>À emporter</span>
                      <span style={{ color: "#3d1a0a", fontWeight: 700 }}>{empoteMois} % · sur place {100 - empoteMois} %</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", padding: "0.2rem 0" }}>
                      <span style={{ color: "#8a6238" }}>Effectif conseillé</span>
                      <span style={{ color: "#3d1a0a", fontWeight: 700 }}>
                        {saisonnalite.find((x: any) => x.mois === mCourant.mois)?.effectif_semaine ?? "—"} en semaine ·{" "}
                        {saisonnalite.find((x: any) => x.mois === mCourant.mois)?.effectif_weekend ?? "—"} le samedi
                      </span>
                    </div>
                    {incidentsMois.length > 0 && (
                      <div style={{ marginTop: "0.6rem", paddingTop: "0.55rem", borderTop: "1px dashed #f0e0cc" }}>
                        <div style={{ color: "#c98a17", fontSize: "0.68rem", fontWeight: 700, marginBottom: "0.3rem" }}>JOURNÉES PARTICULIÈRES</div>
                        {incidentsMois.map((x: any) => (
                          <div key={x.id} style={{ fontSize: "0.74rem", color: "#8a6238", padding: "0.12rem 0" }}>
                            <strong style={{ color: "#3d1a0a", textTransform: "capitalize" as const }}>
                              {new Date(String(x.date) + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "numeric" })}
                            </strong> — {x.motif}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Ce qui s'est vendu : familles de produits du mois, si l'export
                      produits a été chargé pour cette période. */}
                  {(() => {
                    const lignesP = ventesProduits.filter((r: any) =>
                      String(r.periode_debut).startsWith(moisVu) && String(r.periode_fin).startsWith(moisVu));
                    if (lignesP.length === 0) {
                      return (
                        <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                          <div style={{ ...LBL, marginBottom: "0.3rem" }}>Ce qui s'est vendu</div>
                          <div style={{ color: "#94703f", fontSize: "0.74rem" }}>
                            Pas de détail produits pour ce mois — il faut charger le « Rapport de vente » EasyOrder de la période.
                          </div>
                        </div>
                      );
                    }
                    const F = famVu!;
                    const P = famPrec;
                    const par100 = (n: number) => F.p100(n);
                    const menus = F.menus, xl = F.xl;
                    const familles: { l: string; v: number; av: number | null; c: string; note: string }[] = [
                      { l: "Menus", v: menus, av: P ? P.p100(P.menus) : null, c: "#1f6e42",
                        note: menus ? `dont ${xl} XL · ${((xl / menus) * 100).toFixed(0)} % des menus` : "" },
                      { l: "Menus hors XL", v: F.menusNormaux, av: P ? P.p100(P.menusNormaux) : null, c: "#4caf50",
                        note: P && P.menusNormaux ? "s'ils ne bougent pas pendant que les XL montent, les XL ne les mangent pas" : "" },
                      { l: "Corndogs seuls", v: F.corndogs, av: P ? P.p100(P.corndogs) : null, c: "#e8213a", note: "" },
                      { l: "Signatures", v: F.signatures, av: P ? P.p100(P.signatures) : null, c: "#9c27b0", note: "" },
                      { l: "Sides vendus seuls", v: F.sides, av: P ? P.p100(P.sides) : null, c: "#2196f3", note: "hors sides pris en option, invisibles dans l'export" },
                      { l: "Bubble tea", v: F.bt, av: P ? P.p100(P.bt) : null, c: "#f5a623", note: "" },
                    ];
                    const maxF = Math.max(1, ...familles.map(f => par100(f.v)));
                    const top = [...lignesP].sort((a: any, b: any) => Number(b.quantite) - Number(a.quantite)).slice(0, 6);
                    return (
                      <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                        <div style={{ ...LBL, marginBottom: "0.1rem" }}>Ce qui s'est vendu</div>
                        <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.8rem" }}>
                          Pour 100 commandes · aux bornes{P ? ` · 2e colonne = écart avec ${MOIS_LONG[mPrecedent!.mois - 1].toLowerCase()}` : ""}
                        </div>
                        {familles.filter(f => f.v > 0).map(f => (
                          <div key={f.l} style={{ marginBottom: "0.45rem" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                              <span style={{ width: "104px", color: "#3d1a0a", fontSize: "0.74rem", fontWeight: 600, flexShrink: 0 }}>{f.l}</span>
                              <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "9px" }}>
                                <div style={{ width: `${(par100(f.v) / maxF) * 100}%`, height: "9px", borderRadius: "20px", background: f.c }} />
                              </div>
                              <span style={{ width: "40px", textAlign: "right" as const, fontSize: "0.8rem", fontWeight: 800, color: "#3d1a0a" }}>{par100(f.v).toFixed(1)}</span>
                              <span style={{ width: "44px", textAlign: "right" as const, fontSize: "0.63rem", fontWeight: 700, color: f.av == null ? "#d8c4a8" : par100(f.v) - f.av >= 0 ? "#1f6e42" : "#e8213a" }}>
                                {f.av == null ? "—" : (par100(f.v) - f.av >= 0 ? "+" : "") + (par100(f.v) - f.av).toFixed(1)}
                              </span>
                            </div>
                            {f.note && <div style={{ color: "#94703f", fontSize: "0.62rem", marginLeft: "104px", paddingLeft: "0.5rem" }}>{f.note}</div>}
                          </div>
                        ))}
                        <div style={{ marginTop: "0.8rem", paddingTop: "0.6rem", borderTop: "1px dashed #f0e0cc" }}>
                          <div style={{ color: "#8a6238", fontSize: "0.66rem", fontWeight: 700, marginBottom: "0.35rem" }}>LES PLUS VENDUS</div>
                          {top.map((r: any) => (
                            <div key={r.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.74rem", padding: "0.12rem 0" }}>
                              <span style={{ color: "#5a4632" }}>{r.produit}</span>
                              <span style={{ color: "#3d1a0a", fontWeight: 700 }}>
                                {Number(r.quantite)} <span style={{ color: "#94703f", fontWeight: 400 }}>· {(Number(r.quantite) / mCourant.jours).toFixed(1)}/j</span>
                              </span>
                            </div>
                          ))}
                        </div>
                        {P && (() => {
                          const dNorm = F.p100(F.menusNormaux) - P.p100(P.menusNormaux);
                          const dXl = F.p100(F.xl) - P.p100(P.xl);
                          const dCorn = F.p100(F.corndogs) - P.p100(P.corndogs);
                          const dSig = F.p100(F.signatures) - P.p100(P.signatures);
                          const txt = dXl > 1 && dNorm > -1
                            ? "Les XL montent sans faire baisser les menus normaux : ils prennent sur les corndogs seuls et les signatures. C'est de la montée en gamme, pas de la cannibalisation."
                            : dXl > 1 && dNorm <= -1
                              ? "Attention : les menus normaux reculent pendant que les XL montent. Là, les XL cannibalisent, le gain est plus faible qu'il n'y paraît."
                              : "Pas de mouvement marqué entre les gammes ce mois-ci.";
                          return (
                            <div style={{ marginTop: "0.7rem", background: "#fdf6ec", borderRadius: "8px", padding: "0.5rem 0.6rem" }}>
                              <div style={{ color: "#8a6238", fontSize: "0.68rem", lineHeight: 1.45 }}>{txt}</div>
                              {dSig < -1 && (
                                <div style={{ color: "#c98a17", fontSize: "0.66rem", marginTop: "0.35rem", fontWeight: 600 }}>
                                  ⚠ Les signatures reculent de {Math.abs(dSig).toFixed(1)} pour 100 commandes. Si ça dure, ces références perdent leur place en carte.
                                </div>
                              )}
                              {dCorn < -3 && (
                                <div style={{ color: "#94703f", fontSize: "0.64rem", marginTop: "0.3rem" }}>
                                  Les corndogs seuls perdent {Math.abs(dCorn).toFixed(1)} pour 100 commandes — c'est là que les menus se servent.
                                </div>
                              )}
                            </div>
                          );
                        })()}
                      </div>
                    );
                  })()}

                  {/* De quoi le ticket est fait : produits choisis + suppléments */}
                  {decVu && (
                    <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                      <div style={{ ...LBL, marginBottom: "0.1rem" }}>De quoi le ticket est fait</div>
                      <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.8rem" }}>
                        Par commande{decPrec ? ` · écart avec ${MOIS_LONG[mPrecedent!.mois - 1].toLowerCase()}` : ""}
                      </div>
                      {[
                        { l: "Articles par commande", v: decVu.articles, av: decPrec?.articles ?? null, u: "", dec: 2,
                          aide: "S'il monte pendant que les menus montent, c'est de la vente en plus. S'il baisse, les menus remplacent des articles déjà vendus." },
                        { l: "Valeur des produits", v: decVu.produits, av: decPrec?.produits ?? null, u: " €", dec: 2, aide: "" },
                        { l: "Suppléments (panures, sauces)", v: decVu.suppl, av: decPrec?.suppl ?? null, u: " €", dec: 2,
                          aide: "Calculé par différence, donc la ligne la moins fiable. 85 % de marge." },
                      ].map(x => {
                        const d = x.av == null ? null : x.v - x.av;
                        return (
                          <div key={x.l} style={{ padding: "0.3rem 0", borderBottom: "1px dashed #f6ecdd" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                              <span style={{ color: "#3d1a0a", fontSize: "0.76rem", fontWeight: 600 }}>{x.l}</span>
                              <span>
                                <strong style={{ color: "#3d1a0a", fontSize: "0.92rem", fontWeight: 800 }}>{x.v.toFixed(x.dec)}{x.u}</strong>
                                <span style={{ marginLeft: "0.45rem", fontSize: "0.68rem", fontWeight: 700, color: d == null ? "#d8c4a8" : d >= 0 ? "#1f6e42" : "#e8213a" }}>
                                  {d == null ? "—" : (d >= 0 ? "+" : "") + d.toFixed(x.dec)}
                                </span>
                              </span>
                            </div>
                            {x.aide && <div style={{ color: "#94703f", fontSize: "0.62rem", lineHeight: 1.4, marginTop: "0.1rem" }}>{x.aide}</div>}
                          </div>
                        );
                      })}
                      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.5rem" }}>
                        <span style={{ color: "#8a6238", fontSize: "0.76rem", fontWeight: 700 }}>Ticket total</span>
                        <span style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: 800 }}>{mCourant.panier.toFixed(2)} €</span>
                      </div>
                      {decPrec && (() => {
                        const dArt = decVu.articles - decPrec.articles;
                        const dMenu = decVu.menus100 - decPrec.menus100;
                        const dSup = decVu.suppl - decPrec.suppl;
                        const cmdM = mCourant.cmdJour * mCourant.jours;
                        return (
                          <div style={{ marginTop: "0.6rem", background: "#fdf6ec", borderRadius: "8px", padding: "0.5rem 0.6rem" }}>
                            <div style={{ color: "#8a6238", fontSize: "0.68rem", lineHeight: 1.45 }}>
                              {dMenu > 3 && dArt >= 0
                                ? "Les menus montent ET les articles par commande aussi : c'est de la montée en gamme, pas de la substitution."
                                : dMenu > 3 && dArt < 0
                                  ? "Les menus montent mais les articles par commande baissent : une partie des menus remplace des articles déjà vendus, le gain réel est plus faible."
                                  : "Pas de bascule marquée dans la composition du ticket ce mois-ci."}
                            </div>
                            {Math.abs(dSup) > 0.1 && (
                              <div style={{ color: dSup >= 0 ? "#1f6e42" : "#e8213a", fontSize: "0.68rem", marginTop: "0.35rem", fontWeight: 600 }}>
                                Suppléments : {dSup >= 0 ? "+" : ""}{(dSup * cmdM).toFixed(0)} € de CA sur le mois, soit {dSup >= 0 ? "+" : ""}{(dSup * cmdM * 0.85).toFixed(0)} € de marge.
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  )}

                  {/* Le taux de menu monte-t-il plus vite que sa tendance de fond ? */}
                  {tendanceMenu && (
                    <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                      <div style={{ ...LBL, marginBottom: "0.1rem" }}>Le taux de menu contre sa tendance</div>
                      <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.7rem" }}>
                        Tendance ajustée sur les {tendanceMenu.n} autres mois mesurés · {tendanceMenu.pente >= 0 ? "+" : ""}{tendanceMenu.pente.toFixed(2)} point par mois
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", padding: "0.2rem 0" }}>
                        <span style={{ color: "#8a6238" }}>Attendu sans rien changer</span>
                        <span style={{ color: "#3d1a0a", fontWeight: 700 }}>{tendanceMenu.attendu.toFixed(1)} / 100 cmd</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", padding: "0.2rem 0" }}>
                        <span style={{ color: "#8a6238" }}>Réel</span>
                        <span style={{ color: "#3d1a0a", fontWeight: 700 }}>{decVu!.menus100.toFixed(1)} / 100 cmd</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.4rem", paddingTop: "0.45rem", borderTop: "1px solid #f0e0cc" }}>
                        <span style={{ color: "#3d1a0a", fontSize: "0.8rem", fontWeight: 700 }}>Saut au-dessus de la tendance</span>
                        <span style={{ color: tendanceMenu.saut >= 0 ? "#1f6e42" : "#e8213a", fontSize: "1rem", fontWeight: 800 }}>
                          {tendanceMenu.saut >= 0 ? "+" : ""}{tendanceMenu.saut.toFixed(1)}
                        </span>
                      </div>
                      <div style={{ color: "#8a6238", fontSize: "0.68rem", lineHeight: 1.45, marginTop: "0.5rem", background: "#fdf6ec", borderRadius: "8px", padding: "0.45rem 0.55rem" }}>
                        {tendanceMenu.saut > 4
                          ? `Rupture nette. Seul le saut compte pour chiffrer un gain : ${tendanceMenu.saut.toFixed(1)} points × ${fmt(mCourant.cmdJour * mCourant.jours / 100)} = ${fmt((tendanceMenu.saut / 100) * mCourant.cmdJour * mCourant.jours * 2.75)} € de marge sur le mois, à 2,75 € par menu gagné.`
                          : tendanceMenu.saut < -4
                            ? "Le taux de menu décroche sous sa tendance : quelque chose a changé en défaveur des menus ce mois-ci."
                            : "Le mois suit sa tendance de fond. Le taux de menu montait déjà tout seul — ne pas attribuer cette hausse à un changement de carte."}
                      </div>
                    </div>
                  )}

                  {/* Les heures du mois : où se fait le CA dans la journée */}
                  {heuresMois.length > 2 && (
                    <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                      <div style={{ ...LBL, marginBottom: "0.1rem" }}>Les heures du mois</div>
                      <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.7rem" }}>
                        CA moyen par heure, aux bornes · sur {joursDuMois.length} jours
                      </div>
                      {heuresMois.map(x => (
                        <div key={x.h} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                          <span style={{ width: "34px", color: "#8a6238", fontSize: "0.7rem", flexShrink: 0 }}>{x.h}h</span>
                          <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "9px" }}>
                            <div style={{ width: `${(x.moy / maxHeureMois) * 100}%`, height: "9px", borderRadius: "20px", background: "#c98a17" }} />
                          </div>
                          <span style={{ width: "44px", textAlign: "right" as const, fontSize: "0.74rem", fontWeight: 700, color: "#3d1a0a" }}>{fmt(x.moy)} €</span>
                          <span style={{ width: "42px", textAlign: "right" as const, fontSize: "0.65rem", color: "#8a6238" }}>{x.cmd.toFixed(1)} cmd</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Ce que le mois a laissé, et ce qu'il a coûté en heures */}
                  <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                    <div style={{ ...LBL, marginBottom: "0.6rem" }}>Ce que le mois a laissé</div>
                    {(() => {
                      const sorties = totalChargesFixes + totalMensualites;
                      const res = mCourant.caTot - sorties;
                      const lignes: { l: string; v: string; c?: string }[] = [
                        { l: "CA du mois, tout compris", v: fmt(mCourant.caTot) + " €" },
                        { l: "Charges fixes", v: "− " + fmt(totalChargesFixes) + " €" },
                        { l: "Mensualités de dettes", v: "− " + fmt(totalMensualites) + " €" },
                      ];
                      return (<>
                        {lignes.map(x => (
                          <div key={x.l} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", padding: "0.18rem 0" }}>
                            <span style={{ color: "#8a6238" }}>{x.l}</span>
                            <span style={{ color: "#3d1a0a", fontWeight: 700 }}>{x.v}</span>
                          </div>
                        ))}
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.4rem", paddingTop: "0.45rem", borderTop: "1px solid #f0e0cc" }}>
                          <span style={{ color: "#3d1a0a", fontSize: "0.82rem", fontWeight: 700 }}>Reste</span>
                          <span style={{ color: res >= 0 ? "#1f6e42" : "#e8213a", fontSize: "1.05rem", fontWeight: 800 }}>{res >= 0 ? "+" : ""}{fmt(res)} €</span>
                        </div>
                        <div style={{ color: "#94703f", fontSize: "0.62rem", marginTop: "0.25rem" }}>
                          Charges au niveau d'aujourd'hui, pas celui du mois affiché · avant impôt
                        </div>
                        {heuresTravMois > 5 && (
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem", marginTop: "0.6rem", paddingTop: "0.5rem", borderTop: "1px dashed #f0e0cc" }}>
                            <span style={{ color: "#8a6238" }}>Heures déclarées · CA par heure</span>
                            <span style={{ color: "#3d1a0a", fontWeight: 700 }}>
                              {fmt(heuresTravMois)} h · {fmt(mCourant.caTot / heuresTravMois)} €/h
                            </span>
                          </div>
                        )}
                      </>);
                    })()}
                  </div>

                  {/* Note de saisonnalité : le commentaire durable du mois */}
                  {(() => {
                    const l = saisonnalite.find((x: any) => x.mois === mCourant.mois);
                    if (!l?.note) return null;
                    return (
                      <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                        <div style={{ ...LBL, marginBottom: "0.4rem" }}>Ce qu'il faut retenir</div>
                        <div style={{ color: "#5a4632", fontSize: "0.76rem", lineHeight: 1.5 }}>{l.note}</div>
                      </div>
                    );
                  })()}
                </>);
              })()}

              {/* ══════ THÈME : CA & SAISON ══════ */}
              {/* Comparaison annuelle : le seul témoin honnête. Un mois sans
                  équivalent l'année d'avant est affiché comme tel, jamais comparé
                  au mois précédent. */}
              {theme("ca") && moisAvecTemoin.length > 0 && (
                <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                  <div style={{ ...LBL, marginBottom: "0.1rem" }}>Sur un an, mois contre mois</div>
                  <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.7rem" }}>
                    Le même mois de l'année précédente — la seule comparaison qui vaut.
                    {moisStats.length > moisAvecTemoin.length && <> {moisStats.length - moisAvecTemoin.length} mois n'ont pas de témoin et n'apparaissent pas ici.</>}
                    {" "}Le hors-bornes appliqué est le même des deux côtés (il n'a été mesuré qu'en 2026) :
                    tout l'écart affiché vient donc des bornes.
                  </div>
                  {moisAvecTemoin.map(m => {
                    const a = anPasse(m.k)!;
                    const d = evol(m.caJour, a.ref.caJour);
                    return (
                      <div key={m.k} style={{ marginBottom: "0.5rem" }}>
                        <div style={{ display: "flex", alignItems: "baseline", gap: "0.4rem" }}>
                          <span style={{ width: "54px", color: "#3d1a0a", fontSize: "0.74rem", fontWeight: 700, flexShrink: 0 }}>{libMois(m.k)}</span>
                          <span style={{ color: "#8a6238", fontSize: "0.7rem" }}>{fmt(a.ref.caJour)} €</span>
                          <span style={{ color: "#94703f", fontSize: "0.7rem" }}>→</span>
                          <span style={{ color: "#3d1a0a", fontSize: "0.78rem", fontWeight: 800 }}>{fmt(m.caJour)} €</span>
                          <span style={{ marginLeft: "auto", fontSize: "0.78rem", fontWeight: 800, color: d != null && d >= 0 ? "#1f6e42" : "#e8213a" }}>{pctAn(d)}</span>
                        </div>
                        <div style={{ color: a.partiel ? "#e8213a" : a.compo.length ? "#c98a17" : "#c8a878", fontSize: "0.62rem", paddingLeft: "58px" }}>
                          {a.partiel
                            ? `⚠ mois en cours — ${a.jours} jour${a.jours > 1 ? "s" : ""} contre ${a.ref.jours} : cet écart ne mesure que les jours écoulés, pas le mois`
                            : a.compo.length
                            ? `⚠ ${a.compo.join(", ")} — le calendrier joue, l'écart n'est pas entièrement réel`
                            : "même composition en jours de semaine · comparaison propre"}
                        </div>
                      </div>
                    );
                  })}
                  {(() => {
                    // Décomposition fréquentation / ticket sur l'ensemble des mois comparables.
                    // Aux bornes seules : le hors-bornes est un paramètre, pas une mesure par commande.
                    let n26 = 0, n25 = 0, ca26 = 0, ca25 = 0, nbMois = 0;
                    moisAvecTemoin.forEach(m => {
                      const x = anPasse(m.k)!;
                      if (x.partiel) return;          // un mois en cours fausserait tout
                      const r = x.ref;
                      const a = m.cmdJour * m.jours, b = r.cmdJour * r.jours;
                      n26 += a; n25 += b; ca26 += m.panier * a; ca25 += r.panier * b; nbMois++;
                    });
                    if (!n25 || !n26) return null;
                    const t25 = ca25 / n25, t26 = ca26 / n26;
                    const eFreq = (n26 - n25) * t25;
                    const eTicket = (t26 - t25) * n26;
                    return (
                      <div style={{ marginTop: "0.6rem", paddingTop: "0.6rem", borderTop: "1px dashed #f0e0cc" }}>
                        <div style={{ ...LBL, marginBottom: "0.35rem" }}>D'où vient l'écart · {nbMois} mois complet{nbMois > 1 ? "s" : ""}</div>
                        {[
                          { l: "Plus de clients", v: eFreq, d: `${Math.round(n25)} → ${Math.round(n26)} commandes` },
                          { l: "Ticket", v: eTicket, d: `${t25.toFixed(2)} € → ${t26.toFixed(2)} €` },
                        ].map(x => (
                          <div key={x.l} style={{ display: "flex", alignItems: "baseline", gap: "0.4rem", marginBottom: "0.2rem" }}>
                            <span style={{ color: "#3d1a0a", fontSize: "0.72rem", fontWeight: 600, width: "98px", flexShrink: 0 }}>{x.l}</span>
                            <span style={{ color: "#8a6238", fontSize: "0.64rem" }}>{x.d}</span>
                            <span style={{ marginLeft: "auto", fontSize: "0.78rem", fontWeight: 800, color: x.v >= 0 ? "#1f6e42" : "#e8213a" }}>
                              {x.v >= 0 ? "+" : "−"}{fmt(Math.abs(x.v))} €
                            </span>
                          </div>
                        ))}
                        <div style={{ color: "#8a6238", fontSize: "0.66rem", marginTop: "0.35rem" }}>
                          Aux bornes seules. {Math.abs(eFreq) > Math.abs(eTicket) * 2
                            ? "Le gain vient de la fréquentation, pas du panier — un changement de carte n'y est pour rien."
                            : Math.abs(eTicket) > Math.abs(eFreq) * 2
                            ? "Le gain vient du panier, pas du nombre de clients."
                            : "Les deux leviers jouent ensemble."}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}

              {theme("ca") && moisStats.length > 1 && (
                <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                  <div style={{ ...LBL, marginBottom: "0.1rem" }}>CA réel mois par mois · €/jour</div>
                  <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.7rem" }}>
                    Caisse et Uber inclus · trait = seuil {fmt(objJour)} € · dernière colonne = <strong style={{ color: "#8a6238" }}>écart sur un an</strong>, « — » quand le mois n'a pas de témoin
                  </div>
                  {moisStats.map(m => {
                    const sous = m.caJour < objJour;
                    return (
                      <div key={m.k} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                        <span style={{ width: "54px", color: "#8a6238", fontSize: "0.7rem", flexShrink: 0 }}>{libMois(m.k)}</span>
                        <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "9px", position: "relative" as const }}>
                          <div style={{ width: `${(m.caJour / maxMois) * 100}%`, height: "9px", borderRadius: "20px", background: sous ? "#e8213a" : "#1f6e42" }} />
                          <div style={{ position: "absolute" as const, left: `${Math.min(100, (objJour / maxMois) * 100)}%`, top: "-3px", width: "2px", height: "15px", background: "#3d1a0a" }} />
                        </div>
                        <span style={{ width: "50px", textAlign: "right" as const, fontSize: "0.74rem", fontWeight: 700, color: sous ? "#e8213a" : "#1f6e42" }}>{fmt(m.caJour)} €</span>
                        {badgeAn(m.k, m.caJour, "caJour")}
                      </div>
                    );
                  })}
                  <div style={{ display: "flex", gap: "1rem", marginTop: "0.8rem", paddingTop: "0.7rem", borderTop: "1px dashed #f0e0cc", flexWrap: "wrap" as const }}>
                    {(() => {
                      const best = [...moisStats].sort((a, b) => b.caJour - a.caJour)[0];
                      const pire = [...moisStats].sort((a, b) => a.caJour - b.caJour)[0];
                      const sous = moisStats.filter(m => m.caJour < objJour);
                      return (<>
                        <div><div style={{ color: "#8a6238", fontSize: "0.62rem" }}>Meilleur mois</div><div style={{ color: "#1f6e42", fontSize: "0.9rem", fontWeight: 800 }}>{libMois(best.k)} · {fmt(best.caJour)} €</div></div>
                        <div><div style={{ color: "#8a6238", fontSize: "0.62rem" }}>Plus faible</div><div style={{ color: "#e8213a", fontSize: "0.9rem", fontWeight: 800 }}>{libMois(pire.k)} · {fmt(pire.caJour)} €</div></div>
                        <div><div style={{ color: "#8a6238", fontSize: "0.62rem" }}>Mois sous le seuil</div><div style={{ color: "#3d1a0a", fontSize: "0.9rem", fontWeight: 800 }}>{sous.length} / {moisStats.length}</div></div>
                      </>);
                    })()}
                  </div>
                </div>
              )}

              {theme("ca") && heureStats.length > 2 && (
                <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                  <div style={{ ...LBL, marginBottom: "0.1rem" }}>CA moyen par heure d'ouverture</div>
                  <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.7rem" }}>Aux bornes · 12h-20h, sur les 375 jours d'ouverture</div>
                  {heureStats.map(x => (
                    <div key={x.h} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                      <span style={{ width: "38px", color: "#8a6238", fontSize: "0.7rem", flexShrink: 0 }}>{x.h}h</span>
                      <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "9px" }}>
                        <div style={{ width: `${(x.moy / maxHeure) * 100}%`, height: "9px", borderRadius: "20px", background: x.moy >= maxHeure * 0.75 ? "#e8213a" : "#c9a227" }} />
                      </div>
                      <span style={{ width: "46px", textAlign: "right" as const, fontSize: "0.74rem", fontWeight: 700, color: "#3d1a0a" }}>{fmt(x.moy)} €</span>
                      <span style={{ width: "52px", textAlign: "right" as const, fontSize: "0.68rem", color: "#8a6238" }}>{x.cmd.toFixed(1)} cmd</span>
                    </div>
                  ))}
                  <div style={{ marginTop: "0.7rem", paddingTop: "0.6rem", borderTop: "1px dashed #f0e0cc", color: "#8a6238", fontSize: "0.7rem" }}>
                    Moyenne <strong style={{ color: "#3d1a0a" }}>{cmdParHeure.toFixed(1)} commandes/heure</strong>
                    {heurePleine && <> · pointe à <strong style={{ color: "#e8213a" }}>{heurePleine.h}h avec {heurePleine.cmd.toFixed(1)}</strong></>}
                  </div>
                </div>
              )}

              {/* ══════ THÈME : CLIENTS & PANIER ══════ */}
              {theme("panier") && vNb > 0 && (
                <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                  <div style={{ ...LBL, marginBottom: "0.1rem" }}>Rythme de commandes</div>
                  <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.8rem" }}>
                    Aux bornes uniquement · la caisse et Uber ne passent pas par là
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
                    <div style={{ textAlign: "center" as const }}>
                      <div style={{ color: "#8a6238", fontSize: "0.6rem", fontWeight: 600, textTransform: "uppercase" as const }}>Par jour</div>
                      <div style={{ color: "#3d1a0a", fontSize: "1.35rem", fontWeight: 800, lineHeight: 1.2 }}>{cmdJour.toFixed(0)}</div>
                      <div style={{ color: "#94703f", fontSize: "0.58rem" }}>sur {nbJours} jours</div>
                    </div>
                    <div style={{ textAlign: "center" as const, borderLeft: "1px solid #f0e0cc", borderRight: "1px solid #f0e0cc" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.6rem", fontWeight: 600, textTransform: "uppercase" as const }}>Par heure</div>
                      <div style={{ color: "#3d1a0a", fontSize: "1.35rem", fontWeight: 800, lineHeight: 1.2 }}>{cmdParHeure.toFixed(1)}</div>
                      <div style={{ color: "#94703f", fontSize: "0.58rem" }}>sur {heureStats.length} h (12h-20h)</div>
                    </div>
                    <div style={{ textAlign: "center" as const }}>
                      <div style={{ color: "#8a6238", fontSize: "0.6rem", fontWeight: 600, textTransform: "uppercase" as const }}>Heure de pointe</div>
                      <div style={{ color: "#e8213a", fontSize: "1.35rem", fontWeight: 800, lineHeight: 1.2 }}>{heurePleine ? heurePleine.h + "h" : "—"}</div>
                      <div style={{ color: "#94703f", fontSize: "0.58rem" }}>{heurePleine ? heurePleine.cmd.toFixed(1) + " cmd/h" : ""}</div>
                    </div>
                  </div>
                  <div style={{ marginTop: "0.75rem", paddingTop: "0.6rem", borderTop: "1px dashed #f0e0cc", color: "#8a6238", fontSize: "0.7rem" }}>
                    Soit une commande toutes les <strong style={{ color: "#3d1a0a" }}>{cmdParHeure > 0 ? Math.round(60 / cmdParHeure) : "—"} minutes</strong> en moyenne,
                    et une toutes les <strong style={{ color: "#e8213a" }}>{heurePleine && heurePleine.cmd > 0 ? Math.round(60 / heurePleine.cmd) : "—"} minutes</strong> au pic.
                  </div>
                </div>
              )}

              {theme("panier") && moisStats.length > 1 && (<>
                <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                  <div style={{ ...LBL, marginBottom: "0.1rem" }}>Panier moyen mois par mois</div>
                  <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.7rem" }}>Aux bornes · ce que dépense un client par commande · dernière colonne = écart sur un an</div>
                  {moisStats.map(m => (
                    <div key={m.k} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                      <span style={{ width: "54px", color: "#8a6238", fontSize: "0.7rem", flexShrink: 0 }}>{libMois(m.k)}</span>
                      <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "9px" }}>
                        <div style={{ width: `${(m.panier / maxPanier) * 100}%`, height: "9px", borderRadius: "20px", background: "#7a4bd6" }} />
                      </div>
                      <span style={{ width: "52px", textAlign: "right" as const, fontSize: "0.74rem", fontWeight: 700, color: "#3d1a0a" }}>{m.panier.toFixed(2)} €</span>
                      {badgeAn(m.k, m.panier, "panier")}
                    </div>
                  ))}
                  {(() => {
                    const p0 = moisStats[0], p1 = moisStats[moisStats.length - 1];
                    const d = p1.panier - p0.panier;
                    return (
                      <div style={{ marginTop: "0.7rem", background: d >= 0 ? "#eaf5ee" : "#fdecee", borderRadius: "10px", padding: "0.55rem 0.7rem", fontSize: "0.72rem", fontWeight: 600, color: d >= 0 ? "#1f6e42" : "#e8213a" }}>
                        {d >= 0 ? "▲" : "▼"} {Math.abs(d).toFixed(2)} € entre {libMois(p0.k)} et {libMois(p1.k)} · sur {Math.round(p1.cmdJour)} commandes/jour, cela fait {fmt(Math.abs(d) * p1.cmdJour * 30)} €/mois
                      </div>
                    );
                  })()}
                </div>
                <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                  <div style={{ ...LBL, marginBottom: "0.1rem" }}>Commandes par jour</div>
                  <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.7rem" }}>Aux bornes · dernière colonne = écart sur un an</div>
                  {moisStats.map(m => (
                    <div key={m.k} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                      <span style={{ width: "54px", color: "#8a6238", fontSize: "0.7rem", flexShrink: 0 }}>{libMois(m.k)}</span>
                      <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "9px" }}>
                        <div style={{ width: `${(m.cmdJour / Math.max(...moisStats.map(x => x.cmdJour))) * 100}%`, height: "9px", borderRadius: "20px", background: "#1f6e42" }} />
                      </div>
                      <span style={{ width: "46px", textAlign: "right" as const, fontSize: "0.74rem", fontWeight: 700, color: "#3d1a0a" }}>{m.cmdJour.toFixed(0)}</span>
                      {badgeAn(m.k, m.cmdJour, "cmdJour")}
                    </div>
                  ))}
                </div>
              </>)}

              {/* ══════ THÈME : CHARGES & DETTES ══════ */}
              {theme("finance") && dettesTriees.length > 0 && (
                <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                  <div style={{ ...LBL, marginBottom: "0.1rem" }}>Ordre de sortie des dettes</div>
                  <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.7rem" }}>Au rythme des mensualités actuelles</div>
                  {dettesTriees.map((d, i) => (
                    <div key={d.nom} style={{ display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.45rem 0", borderBottom: i < dettesTriees.length - 1 ? "1px solid #f6ece0" : "none" }}>
                      <span style={{ width: "20px", color: "#94703f", fontSize: "0.8rem", fontWeight: 800 }}>{i + 1}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ color: "#3d1a0a", fontSize: "0.82rem", fontWeight: 700 }}>{d.nom}</div>
                        <div style={{ color: "#8a6238", fontSize: "0.68rem" }}>{fmt(d.restant)} € restants · {fmt(d.mensualite)} €/mois</div>
                      </div>
                      <span style={{ color: d.mois && d.mois <= 6 ? "#1f6e42" : "#c98a17", fontSize: "0.8rem", fontWeight: 800, whiteSpace: "nowrap" as const }}>
                        {d.mois ? `${d.mois} mois` : "—"}
                      </span>
                    </div>
                  ))}
                  {dateFinDettes && (
                    <div style={{ marginTop: "0.8rem", background: "#3d1a0a", borderRadius: "10px", padding: "0.7rem 0.8rem" }}>
                      <div style={{ color: "#f0d8b8", fontSize: "0.64rem", fontWeight: 700, letterSpacing: "0.06em" }}>LIBRE DE DETTES EN</div>
                      <div style={{ color: "#fff", fontSize: "1.15rem", fontWeight: 800 }}>{dateFinDettes}</div>
                      <div style={{ color: "#e3c9a4", fontSize: "0.66rem" }}>soit {finDettes} mois · {fmt(totalMensualites)} €/mois récupérés ensuite</div>
                    </div>
                  )}
                </div>
              )}

              {theme("finance") && charges.length > 0 && (
                <div style={{ ...CARD, padding: "0.9rem 1rem" }}>
                  <div style={{ ...LBL, marginBottom: "0.1rem" }}>Où part l'argent · {fmt(totalChargesFixes)} €/mois</div>
                  <div style={{ color: "#94703f", fontSize: "0.66rem", marginBottom: "0.7rem" }}>Part de chaque poste dans ton CA de {fmt(ca)} €</div>
                  {[...charges].sort((a: any, b: any) => (parseFloat(b.montant) || 0) - (parseFloat(a.montant) || 0)).map((c: any) => {
                    const m = parseFloat(c.montant) || 0;
                    return (
                      <div key={c.id} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.3rem" }}>
                        <span style={{ width: "92px", color: "#8a6238", fontSize: "0.68rem", flexShrink: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" as const }}>{c.nom}</span>
                        <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "9px" }}>
                          <div style={{ width: `${(m / maxCharge) * 100}%`, height: "9px", borderRadius: "20px", background: "#8a6238" }} />
                        </div>
                        <span style={{ width: "44px", textAlign: "right" as const, fontSize: "0.72rem", fontWeight: 700, color: "#3d1a0a" }}>{fmt(m)} €</span>
                        <span style={{ width: "34px", textAlign: "right" as const, fontSize: "0.66rem", color: "#94703f" }}>{ca > 0 ? ((m / ca) * 100).toFixed(1) : "—"} %</span>
                      </div>
                    );
                  })}
                </div>
              )}


              {/* ── BANDEAU PRIORITAIRE (toujours visible) ── */}
              {ca > 0 && (
                <div style={{ ...CARD, padding: "0.9rem 1rem", background: "linear-gradient(135deg,#fff 0%,#fff8f0 100%)" }}>
                  <div style={{ ...LBL, marginBottom: "0.6rem", display: "flex", alignItems: "center", gap: "5px" }}><Target size={13} /> L'essentiel en un coup d'œil</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.6rem", fontWeight: 600, textTransform: "uppercase" as const }}>Objectif/jour</div>
                      <div style={{ color: "#3d1a0a", fontSize: "1.25rem", fontWeight: 800, lineHeight: 1.2 }}>{fmt(objJour)} €</div>
                    </div>
                    <div style={{ textAlign: "center", borderLeft: "1px solid #f0e0cc", borderRight: "1px solid #f0e0cc" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.6rem", fontWeight: 600, textTransform: "uppercase" as const }}>Marge nette</div>
                      <div style={{ color: pctMarge >= 15 ? "#1f6e42" : pctMarge >= 10 ? "#c98a17" : "#e8213a", fontSize: "1.25rem", fontWeight: 800, lineHeight: 1.2 }}>{pctMarge.toFixed(0)} %</div>
                      <div style={{ color: "#94703f", fontSize: "0.58rem" }}>{fmt(reste)} €/mois</div>
                    </div>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.6rem", fontWeight: 600, textTransform: "uppercase" as const }}>Personnel</div>
                      <div style={{ color: masseColor, fontSize: "1.25rem", fontWeight: 800, lineHeight: 1.2 }}>{pctMasse.toFixed(0)} %</div>
                      <div style={{ color: "#94703f", fontSize: "0.58rem" }}>{masseLabel}</div>
                    </div>
                  </div>
                  {corndogsJour > 0 && (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginTop: "0.6rem", paddingTop: "0.6rem", borderTop: "1px dashed #f0e0cc" }}>
                      <div style={{ textAlign: "center" }}>
                        <div style={{ color: "#8a6238", fontSize: "0.6rem", fontWeight: 600, textTransform: "uppercase" as const }}>🌭 Corndogs / jour</div>
                        <div style={{ color: "#3d1a0a", fontSize: "1.25rem", fontWeight: 800, lineHeight: 1.2 }}>≈ {Math.round(corndogsJour)}</div>
                        <div style={{ color: "#94703f", fontSize: "0.58rem" }}>menus + caisse/Uber inclus</div>
                      </div>
                      <div style={{ textAlign: "center", borderLeft: "1px solid #f0e0cc" }}>
                        <div style={{ color: "#8a6238", fontSize: "0.6rem", fontWeight: 600, textTransform: "uppercase" as const }}>🍔 Menus / jour</div>
                        <div style={{ color: "#3d1a0a", fontSize: "1.25rem", fontWeight: 800, lineHeight: 1.2 }}>≈ {Math.round(menusJour)}</div>
                        <div style={{ color: "#94703f", fontSize: "0.58rem" }}>caisse & Uber inclus</div>
                      </div>
                    </div>
                  )}
                  {alertePrincipale && (
                    <div style={{ marginTop: "0.7rem", background: alertePrincipale.niveau === "danger" ? "#fff0f0" : "#fff8ec", border: `1px solid ${alertePrincipale.niveau === "danger" ? "#f5c2c2" : "#f0d8a8"}`, borderRadius: "10px", padding: "0.55rem 0.7rem", display: "flex", alignItems: "flex-start", gap: "7px" }}>
                      <AlertTriangle size={15} color={alertePrincipale.niveau === "danger" ? "#e8213a" : "#c98a17"} style={{ flexShrink: 0, marginTop: "1px" }} />
                      <div>
                        <div style={{ color: alertePrincipale.niveau === "danger" ? "#e8213a" : "#a97a17", fontSize: "0.78rem", fontWeight: 700 }}>{alertePrincipale.titre}</div>
                        <div style={{ color: "#7a5a3a", fontSize: "0.7rem", marginTop: "1px" }}>{alertePrincipale.detail}</div>
                      </div>
                    </div>
                  )}
                  {!alertePrincipale && (
                    <div style={{ marginTop: "0.7rem", background: "#f0faf2", border: "1px solid #bfe6c8", borderRadius: "10px", padding: "0.55rem 0.7rem", display: "flex", alignItems: "center", gap: "7px" }}>
                      <CheckCircle size={15} color="#1f6e42" style={{ flexShrink: 0 }} />
                      <div style={{ color: "#1f6e42", fontSize: "0.76rem", fontWeight: 600 }}>Tous les indicateurs sont dans le vert 👍</div>
                    </div>
                  )}
                </div>
              )}

              {/* ── Explication : d'où vient le CA/jour ── */}
              {ca > 0 && caJourBornes > 0 && (
                <details style={{ ...CARD, padding: "0.9rem 1rem" }}>
                  <summary style={{ cursor: "pointer", color: "#8a6238", fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase" as const, letterSpacing: "0.3px", listStyle: "none", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Lightbulb size={14} color="#e8213a" /> D'où viennent les {fmt(caJourReel)} €/jour ?
                  </summary>
                  <div style={{ marginTop: "0.8rem", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
                    <div style={{ color: "#7a5a3a", fontSize: "0.72rem", lineHeight: 1.4 }}>
                      Ton CA journalier vient de <b>deux sources</b> : les bornes de commande + ce qui passe par la caisse et Uber.
                    </div>
                    {/* Bornes détaillées */}
                    <div style={{ background: "#faf3e8", borderRadius: "10px", padding: "0.6rem 0.75rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", fontWeight: 700, color: "#3d1a0a", marginBottom: "0.35rem" }}>
                        <span>🖥️ Bornes</span><span>≈ {fmt(caJourBornes)} €/jour</span>
                      </div>
                      {[
                        { label: "🌭 Corndogs seuls", val: caCorndogsJour },
                        { label: "🍔 Menus", val: caMenusJour },
                        { label: "🥤 Boissons, sauces, extras", val: caAutresJour },
                      ].map(l => (
                        <div key={l.label} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.7rem", color: "#7a5a3a", padding: "0.12rem 0" }}>
                          <span>{l.label}</span><span>≈ {fmt(l.val)} € <span style={{ color: "#94703f" }}>({Math.round((l.val / caJourBornes) * 100)} %)</span></span>
                        </div>
                      ))}
                    </div>
                    {/* Caisse + Uber */}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.72rem", fontWeight: 700, color: "#3d1a0a", padding: "0 0.75rem" }}>
                      <span>💳 Caisse + Uber</span><span>+ {fmt(hb)} €/jour</span>
                    </div>
                    {/* Total */}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", fontWeight: 800, color: "#e8213a", borderTop: "1px solid #efe0c9", paddingTop: "0.45rem", marginTop: "0.15rem", padding: "0.45rem 0.75rem 0" }}>
                      <span>= CA réel / jour</span><span>≈ {fmt(caJourReel)} €</span>
                    </div>
                    <div style={{ color: "#8a6238", fontSize: "0.64rem", lineHeight: 1.4, marginTop: "0.2rem" }}>
                      ⚠️ Estimation : les bornes sont mesurées (tes commandes réelles), la part caisse + Uber est la valeur saisie plus haut. Les % sont calculés sur la répartition réelle des produits vendus.
                    </div>
                  </div>
                </details>
              )}

              {show("essentiel") && (<>
              {/* HERO — objectif journalier */}
              <div style={{ background: "#3d1a0a", borderRadius: "18px", padding: "1.3rem", color: "#fff", textAlign: "center", boxShadow: "0 6px 18px rgba(61,26,10,0.25)" }}>
                <div style={{ color: "#f5c842", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.3px" }}>À FAIRE CHAQUE JOUR</div>
                <div style={{ fontSize: "2.9rem", fontWeight: 800, lineHeight: 1.1 }}>{fmt(objJour)} €</div>
                <div style={{ color: "#e6d3b6", fontSize: "0.72rem" }}>pour couvrir charges + mensualités dettes</div>
                {ca > 0 && (
                  <div style={{ marginTop: "0.8rem", background: ecartJour >= 0 ? "rgba(76,175,80,0.25)" : "rgba(232,33,58,0.3)", borderRadius: "10px", padding: "0.55rem" }}>
                    <span style={{ color: ecartJour >= 0 ? "#8ff0a0" : "#ff9999", fontSize: "0.8rem", fontWeight: 700 }}>
                      {ecartJour >= 0 ? `+${fmt(ecartJour)} €/jour d'avance` : `${fmt(Math.abs(ecartJour))} €/jour manquants`}
                    </span>
                    <div style={{ color: "#e6d3b6", fontSize: "0.66rem" }}>tu fais actuellement {fmt(caJour)} €/jour</div>
                  </div>
                )}
              </div>

              </>)}
              {show("ventes") && (<>
              <div style={{ color: "#e8213a", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, margin: "0.9rem 0 -0.1rem", display: "flex", alignItems: "center", gap: "6px", borderTop: "1.5px solid #f0d8b8", paddingTop: "0.9rem" }}><Receipt size={13} /> Ventes</div>
              {/* ── VENTES RÉELLES ── */}
              {vNb > 0 && (
                <>
                  <div style={{ color: "#3d1a0a", fontSize: "0.92rem", fontWeight: 700, margin: "0.3rem 0 0", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Receipt size={17} color="#e8213a" /> Ventes réelles
                    <span style={{ color: "#94703f", fontSize: "0.7rem", fontWeight: 400 }}>{vNb} commandes bornes · {nbJours} j</span>
                  </div>

                  {/* CA hors bornes (caisse + Uber) */}
                  <div style={{ ...CARD, padding: "0.85rem 1rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.6rem" }}>
                    <div>
                      <div style={LBL}>+ Caisse & Uber / jour</div>
                      <div style={{ color: "#94703f", fontSize: "0.68rem", marginTop: "0.15rem" }}>ce qui ne passe pas par les bornes</div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", background: "#faf3e8", border: "1.5px solid #efe0c9", borderRadius: "10px", padding: "0 0.7rem" }}>
                      <input value={caHorsBornes}
                        onChange={e => { const v = e.target.value.replace(/[^0-9]/g, ""); setCaHorsBornes(v); localStorage.setItem("sekai_ca_hors_bornes", v); }}
                        onBlur={e => { const v = e.target.value.replace(/[^0-9]/g, ""); upsertParametre("ca_hors_bornes", v, currentUser?.prenom).then(() => flash("✅ Enregistré pour tout le monde")).catch(() => flash("❌ Erreur enregistrement")); }}
                        inputMode="numeric"
                        style={{ background: "transparent", border: "none", color: "#e8213a", padding: "0.5rem 0", fontSize: "1.15rem", fontWeight: 800, outline: "none", width: "62px", textAlign: "right" as const, fontFamily: "'Poppins', sans-serif" }} />
                      <span style={{ color: "#e8213a", fontSize: "1rem", fontWeight: 800, marginLeft: "3px" }}>€</span>
                    </div>
                  </div>

                  {/* Tendance 7 jours */}
                  {aTendance && (
                    <div style={{ ...CARD, padding: "1rem", borderColor: tendance < -15 ? "#f5c8c8" : tendance > 10 ? "#bfe3ca" : "#efe0c9" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
                        <div style={LBL}>Tendance 7 jours</div>
                        <span style={{ background: (tendance < -15 ? "#e8213a" : tendance > 10 ? "#1f6e42" : "#c98a17") + "1a", color: tendance < -15 ? "#e8213a" : tendance > 10 ? "#1f6e42" : "#c98a17", fontSize: "0.78rem", fontWeight: 700, padding: "0.2rem 0.6rem", borderRadius: "20px" }}>
                          {tendance >= 0 ? "+" : ""}{tendance.toFixed(0)} %
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}>
                        <span style={{ color: "#3d1a0a", fontSize: "1.5rem", fontWeight: 800 }}>{fmt(ca7)} €</span>
                        <span style={{ color: "#8a6238", fontSize: "0.78rem" }}>/jour · avant {fmt(ca7p)} €</span>
                      </div>
                      <div style={{ color: "#8a6238", fontSize: "0.73rem", marginTop: "0.3rem" }}>
                        {Math.round(cmd7)} commandes/jour {cmd7 < cmd7p ? `au lieu de ${Math.round(cmd7p)}` : `contre ${Math.round(cmd7p)}`}
                      </div>
                    </div>
                  )}

                  {/* Panier moyen — mis en avant */}
                  <div style={{ ...CARD, padding: "1.1rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={LBL}>Panier moyen <span style={{ textTransform: "none" as const, color: "#94703f", fontWeight: 400 }}>(bornes)</span></div>
                      <div style={{ color: "#e8213a", fontSize: "2.1rem", fontWeight: 800, lineHeight: 1.1 }}>{panierMoyen.toFixed(2)} €</div>
                    </div>
                    <div style={{ textAlign: "right" as const }}>
                      <div style={{ color: "#8a6238", fontSize: "0.75rem" }}>Sur place <strong style={{ color: "#3d1a0a" }}>{panierTable.toFixed(2)} €</strong></div>
                      <div style={{ color: "#8a6238", fontSize: "0.75rem" }}>À emporter <strong style={{ color: "#3d1a0a" }}>{panierEmporter.toFixed(2)} €</strong></div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                    {kpi("CA total / jour", `${fmt(caJourReel)} €`, `bornes ${fmt(caJourBornes)} € + ${fmt(hb)} €`, caJourReel >= objJour ? "#1f6e42" : "#e8213a")}
                    {kpi("Commandes / jour", `${Math.round(cmdJour)}`, `bornes · ${(cmdJour/11).toFixed(0)}/h environ`, "#3d1a0a")}
                    {meilleurJour && kpi("Meilleur jour", JN[meilleurJour.j], `${fmt(meilleurJour.moy)} € en moyenne`, "#1f6e42")}
                    {heurePic && kpi("Heure de pointe", `${heurePic[0]}h`, `${heurePic[1]} commandes`, "#c98a17")}
                  </div>

                  {/* Jours spéciaux : impact */}
                  {joursSpxAvecCA.length > 0 && (
                    <div style={{ ...CARD, padding: "1rem", borderColor: "#f5c8c8" }}>
                      <div style={{ ...LBL, marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "5px" }}>
                        <AlertTriangle size={13} color="#e8213a" /> Journées perturbées
                      </div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", marginBottom: "0.6rem" }}>
                        <span style={{ color: "#e8213a", fontSize: "1.5rem", fontWeight: 800 }}>−{fmt(perteSpeciaux)} €</span>
                        <span style={{ color: "#8a6238", fontSize: "0.78rem" }}>de CA perdu sur {joursSpxAvecCA.length} jours</span>
                      </div>
                      <div style={{ color: "#8a6238", fontSize: "0.73rem", marginBottom: "0.5rem" }}>
                        Ta moyenne hors perturbations : <strong style={{ color: "#3d1a0a" }}>{fmt(moyNormale + hb)} €/jour</strong>
                      </div>
                      {joursSpeciaux.slice(0, 10).map((j: any) => (
                        <div key={j.id} style={{ display: "flex", alignItems: "center", gap: "7px", padding: "0.3rem 0", borderTop: "1px solid #f4e8d6", fontSize: "0.78rem" }}>
                          <span style={{ color: "#3d1a0a" }}>{new Date(j.date + "T12:00:00").toLocaleDateString("fr-BE", { day: "2-digit", month: "short" })}</span>
                          <span style={{ color: "#8a6238", flex: 1 }}>{j.motif}</span>
                          {caParJour[j.date] != null && <span style={{ color: "#e8213a", fontWeight: 600 }}>{fmt(caParJour[j.date])} €</span>}
                          <button onClick={() => handleDeleteJourSpecial(j.id)} style={{ background: "none", border: "none", color: "#94703f", cursor: "pointer", padding: 0 }}><Trash2 size={12} /></button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Journées anormales à expliquer */}
                  {aExpliquer.length > 0 && (
                    <div style={{ ...CARD, padding: "1rem", borderColor: "#f5e0b8" }}>
                      <div style={{ ...LBL, marginBottom: "0.3rem" }}>Journées anormalement basses</div>
                      <div style={{ color: "#8a6238", fontSize: "0.73rem", marginBottom: "0.6rem" }}>
                        Que s'est-il passé ? Marque-les pour qu'elles ne faussent plus tes moyennes.
                      </div>
                      {aExpliquer.map(([k, c]) => (
                        <div key={k} style={{ display: "flex", alignItems: "center", gap: "6px", padding: "0.45rem 0", borderTop: "1px solid #f4e8d6" }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ color: "#3d1a0a", fontSize: "0.8rem", fontWeight: 600 }}>{new Date(k + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "2-digit", month: "short" })}</div>
                            <div style={{ color: "#e8213a", fontSize: "0.72rem" }}>{fmt(c)} € au lieu de {fmt(moyNormale)} €</div>
                          </div>
                          <select value="" onChange={e => { if (e.target.value) handleMarquerJour(k, e.target.value); }}
                            style={{ background: "#faebd7", border: "1px solid #efe0c9", color: "#8a6238", borderRadius: "8px", padding: "0.35rem 0.5rem", fontSize: "0.72rem", fontFamily: "'Poppins', sans-serif", cursor: "pointer" }}>
                            <option value="">Marquer…</option>
                            <option value="greve">Grève / manif</option>
                            <option value="meteo">Météo</option>
                            <option value="ferie">Jour férié</option>
                            <option value="travaux">Travaux</option>
                            <option value="panne">Panne borne</option>
                            <option value="autre">Autre</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Comparaison par période */}
                  {toutesPeriodes.length > 0 && (
                    <div style={{ ...CARD, padding: "1rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.7rem" }}>
                        <div style={LBL}>CA par période</div>
                        <button onClick={() => { setNewPeriodeNom(""); setNewPeriodeDebut(""); setNewPeriodeFin(""); setShowAddPeriode(true); }}
                          style={{ background: "#faebd7", color: "#8a6238", border: "1px solid #efe0c9", borderRadius: "20px", padding: "0.25rem 0.6rem", fontSize: "0.7rem", fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", gap: "3px" }}>
                          <Plus size={11} /> Période
                        </button>
                      </div>
                      {toutesPeriodes.map((p, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0.5rem 0", borderTop: i === 0 ? "none" : "1px solid #f4e8d6" }}>
                          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: typeCouleur(p.type), flexShrink: 0 }} />
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ color: "#3d1a0a", fontSize: "0.83rem", fontWeight: 600 }}>{p.nom}</div>
                            <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>{p.jrs} j · {Math.round(p.cmdJour)} cmd/j · panier {p.panier.toFixed(2)} €</div>
                          </div>
                          <div style={{ color: p.caJour >= objJour ? "#1f6e42" : "#e8213a", fontSize: "0.95rem", fontWeight: 800, whiteSpace: "nowrap" as const }}>{fmt(p.caJour)} €/j</div>
                          {p.id && <button onClick={() => handleDeletePeriode(p.id)} style={{ background: "none", border: "none", color: "#94703f", cursor: "pointer", padding: 0 }}><Trash2 size={13} /></button>}
                        </div>
                      ))}
                      <div style={{ color: "#94703f", fontSize: "0.68rem", marginTop: "0.5rem" }}>
                        Ajoute tes périodes (vacances scolaires, soldes, events) pour comparer ce qui est comparable.
                      </div>
                    </div>
                  )}

                  {/* Répartition sur place / à emporter */}
                  <div style={{ ...CARD, padding: "1rem" }}>
                    <div style={{ ...LBL, marginBottom: "0.6rem" }}>Sur place vs à emporter</div>
                    <div style={{ display: "flex", height: "12px", borderRadius: "20px", overflow: "hidden", marginBottom: "0.5rem" }}>
                      <div style={{ width: `${vNb ? (nbTable/vNb)*100 : 0}%`, background: "#e8213a" }} />
                      <div style={{ width: `${vNb ? (nbEmporter/vNb)*100 : 0}%`, background: "#f5c842" }} />
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.76rem" }}>
                      <span style={{ color: "#3d1a0a", display: "flex", alignItems: "center", gap: "5px" }}>
                        <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#e8213a" }} />
                        Sur place {vNb ? Math.round((nbTable/vNb)*100) : 0} %
                      </span>
                      <span style={{ color: "#3d1a0a", display: "flex", alignItems: "center", gap: "5px" }}>
                        <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#f5c842" }} />
                        À emporter {vNb ? Math.round((nbEmporter/vNb)*100) : 0} %
                      </span>
                    </div>
                  </div>
                </>
              )}

              </>)}
              {show("ventes") && dowStats.length > 3 && (<>
              {/* CA par jour de semaine */}
              <div style={{ ...CARD, padding: "1rem" }}>
                <div style={{ ...LBL, marginBottom: "0.7rem" }}>CA moyen par jour de semaine</div>
                {dowStats.map(d => (
                  <div key={d.j} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0.28rem 0" }}>
                    <span style={{ width: "68px", flexShrink: 0, color: "#3d1a0a", fontSize: "0.78rem" }}>{JOURS_N[d.j]}</span>
                    <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "10px", position: "relative" as const }}>
                      <div style={{ width: `${(d.moy / maxDow) * 100}%`, height: "10px", borderRadius: "20px", background: d.moy >= objJour ? "#1f6e42" : "#e8213a" }} />
                      <div style={{ position: "absolute" as const, left: `${Math.min(100, (objJour / maxDow) * 100)}%`, top: "-3px", width: "2px", height: "16px", background: "#3d1a0a" }} />
                    </div>
                    <span style={{ width: "56px", textAlign: "right" as const, fontSize: "0.78rem", fontWeight: 700, color: d.moy >= objJour ? "#1f6e42" : "#e8213a" }}>{fmt(d.moy)} €</span>
                    <span style={{ width: "44px", textAlign: "right" as const, fontSize: "0.7rem", color: "#8a6238" }}>{d.cmd.toFixed(0)} cmd</span>
                    <span style={{ width: "48px", textAlign: "right" as const, fontSize: "0.68rem", color: "#94703f" }}>{d.ticket.toFixed(2)} €</span>
                  </div>
                ))}
                <div style={{ color: "#94703f", fontSize: "0.66rem", marginTop: "0.5rem" }}>
                  Trait = ton seuil de {fmt(objJour)} €/jour · caisse et Uber inclus ·
                  les commandes et le ticket sont aux bornes seules
                </div>
                {(() => {
                  const tot = dowStats.reduce((t, d) => t + d.cmd, 0);
                  const hi = [...dowStats].sort((a, b) => b.cmd - a.cmd)[0];
                  const lo = [...dowStats].sort((a, b) => a.cmd - b.cmd)[0];
                  if (!hi || !lo) return null;
                  return (
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.4rem", marginTop: "0.6rem", paddingTop: "0.55rem", borderTop: "1px dashed #f0e0cc" }}>
                      {[
                        { l: "Commandes/jour", v: (tot / dowStats.length).toFixed(0), s: "en moyenne" },
                        { l: JOURS_N[hi.j], v: hi.cmd.toFixed(0), s: "le plus chargé" },
                        { l: JOURS_N[lo.j], v: lo.cmd.toFixed(0), s: "le plus calme" },
                      ].map(x => (
                        <div key={x.l} style={{ textAlign: "center" as const }}>
                          <div style={{ color: "#8a6238", fontSize: "0.6rem", textTransform: "uppercase" as const }}>{x.l}</div>
                          <div style={{ color: "#3d1a0a", fontSize: "1.05rem", fontWeight: 800 }}>{x.v}</div>
                          <div style={{ color: "#94703f", fontSize: "0.6rem" }}>{x.s}</div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
              </>)}

              {show("ventes") && (<>
              {/* CA calculé depuis les ventes réelles */}
              {(() => {
                const moisNom = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"][new Date().getMonth()];
                const curSais = saisonnalite.find(m => m.mois === new Date().getMonth() + 1);
                const ecart = caPrevuMois != null && caAnnuelMoyen ? caPrevuMois - caAnnuelMoyen : null;
                return (
                  <div style={{ ...CARD, padding: "1.1rem" }}>
                    <div style={{ ...LBL, marginBottom: "0.8rem", display: "flex", alignItems: "center", gap: "5px" }}><Wallet size={13} /> Chiffre d'affaires</div>

                    <div style={{ marginBottom: "0.9rem" }}>
                      <div style={{ color: "#8a6a4a", fontSize: "0.74rem", fontWeight: 600 }}>Prévu en {moisNom.toLowerCase()}</div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                        <span style={{ color: "#e8213a", fontSize: "1.7rem", fontWeight: 800 }}>{caPrevuMois != null ? fmt(caPrevuMois) : "—"}</span>
                        <span style={{ color: "#e8213a", fontSize: "1.1rem", fontWeight: 800 }}>€</span>
                      </div>
                      {curSais?.ca_total_jour != null && (
                        <div style={{ color: "#94703f", fontSize: "0.7rem" }}>{fmt(Number(curSais.ca_total_jour))} €/jour × {JOURS_MOIS[new Date().getMonth()]} jours</div>
                      )}
                    </div>

                    <div style={{ borderTop: "1px solid #f0e2cc", paddingTop: "0.8rem" }}>
                      <div style={{ color: "#8a6a4a", fontSize: "0.74rem", fontWeight: 600 }}>Moyenne sur l'année</div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                        <span style={{ color: "#3d1a0a", fontSize: "1.4rem", fontWeight: 800 }}>{caAnnuelMoyen != null ? fmt(caAnnuelMoyen) : "—"}</span>
                        <span style={{ color: "#3d1a0a", fontSize: "1rem", fontWeight: 800 }}>€ / mois</span>
                      </div>
                      {caAnnuelMoyen != null && (
                        <div style={{ color: "#94703f", fontSize: "0.7rem" }}>≈ {fmt(caAnnuelMoyen * 12)} € / an · sert de base à tous les ratios</div>
                      )}
                    </div>

                    {ecart != null && Math.abs(ecart) > 200 && (
                      <div style={{ marginTop: "0.7rem", background: ecart > 0 ? "#eaf5ee" : "#fdeceE", borderRadius: "10px", padding: "0.5rem 0.7rem", fontSize: "0.72rem", fontWeight: 600, color: ecart > 0 ? "#1f6e42" : "#e8213a" }}>
                        {ecart > 0 ? "▲" : "▼"} {moisNom} est {fmt(Math.abs(ecart))} € {ecart > 0 ? "au-dessus" : "en dessous"} d'un mois moyen
                      </div>
                    )}

                    <div style={{ color: "#94703f", fontSize: "0.66rem", marginTop: "0.7rem" }}>
                      Calculé depuis tes ventes réelles, caisse et Uber inclus. Plus rien à saisir.
                    </div>
                  </div>
                );
              })()}

              </>)}
              {show("essentiel") && (<>
              {/* KPI entreprise */}
              <div style={{ color: "#3d1a0a", fontSize: "0.92rem", fontWeight: 700, margin: "0.3rem 0 0", display: "flex", alignItems: "center", gap: "6px" }}><TrendingUp size={17} color="#e8213a" /> Bilan de l'entreprise</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                {kpi("Marge nette", `${pctMarge.toFixed(1)} %`, `${fmt(reste)} €/mois`, pctMarge >= 15 ? "#1f6e42" : pctMarge >= 10 ? "#c98a17" : "#e8213a")}
                {kpi("Personnel", `${pctMasse.toFixed(1)} %`, "max sain 35 %", masseColor)}
                {kpi("Loyer", loyer > 0 ? `${pctLoyer.toFixed(1)} %` : "—", "idéal < 10 %", pctLoyer > 10 ? "#c98a17" : "#1f6e42")}
                {kpi("Prime cost", primeCost > 0 ? `${pctPrime.toFixed(1)} %` : "—", "matières + perso, max 65 %", pctPrime > 65 ? "#e8213a" : "#1f6e42")}
              </div>

              </>)}
              {show("annee") && (<>
              <div style={{ color: "#e8213a", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, margin: "0.9rem 0 -0.1rem", display: "flex", alignItems: "center", gap: "6px", borderTop: "1.5px solid #f0d8b8", paddingTop: "0.9rem" }}><Calendar size={13} /> Année & planning</div>
              {/* ── ANNÉE & PLANNING ── */}
              {saisonnalite.length > 0 && (() => {
                const moisNow = new Date().getMonth() + 1;
                const tot = (m: any) => m.ca_jour_bornes != null ? Number(m.ca_jour_bornes) + hbMois(m) : null;
                const bas = saisonnalite.filter(m => tot(m) != null && tot(m)! < objJour);
                return (
                  <>
                    <div style={{ color: "#3d1a0a", fontSize: "0.92rem", fontWeight: 700, margin: "0.3rem 0 0", display: "flex", alignItems: "center", gap: "6px" }}>
                      <Calendar size={17} color="#e8213a" /> Ton année · CA attendu / jour
                    </div>
                    <div style={{ ...CARD, padding: "0.9rem" }}>
                      {saisonnalite.map(m => {
                        const t = tot(m);
                        const pct = t ? Math.min(100, (t / 1400) * 100) : 0;
                        const sous = t != null && t < objJour;
                        const now = m.mois === moisNow;
                        return (
                          <div key={m.mois} style={{ padding: "0.35rem 0", borderTop: m.mois === 1 ? "none" : "1px solid #f4e8d6" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                              <span style={{ width: "62px", flexShrink: 0, color: now ? "#e8213a" : "#3d1a0a", fontSize: "0.78rem", fontWeight: now ? 700 : 500 }}>{m.nom}</span>
                              <div style={{ flex: 1, background: "#f4e8d6", borderRadius: "20px", height: "9px", position: "relative" as const }}>
                                {t != null && <div style={{ width: `${pct}%`, height: "9px", borderRadius: "20px", background: sous ? "#e8213a" : now ? "#f5c842" : "#1f6e42" }} />}
                                <div style={{ position: "absolute" as const, left: `${(objJour/1400)*100}%`, top: "-3px", width: "2px", height: "15px", background: "#3d1a0a" }} />
                              </div>
                              <span style={{ width: "58px", textAlign: "right" as const, fontSize: "0.78rem", fontWeight: 700, color: t == null ? "#c8a878" : sous ? "#e8213a" : "#1f6e42" }}>
                                {t == null ? "?" : fmt(t) + " €"}
                              </span>
                              {m.effectif_semaine && <span style={{ width: "34px", textAlign: "right" as const, fontSize: "0.7rem", color: "#8a6238" }}>{m.effectif_semaine}/{m.effectif_weekend}p</span>}
                            </div>
                            {(now || m.fiabilite === "inconnu") && m.note && (
                              <div style={{ color: m.fiabilite === "inconnu" ? "#e8213a" : "#8a6238", fontSize: "0.68rem", marginLeft: "69px", marginTop: "1px" }}>{m.note}</div>
                            )}
                          </div>
                        );
                      })}
                      <div style={{ color: "#94703f", fontSize: "0.66rem", marginTop: "0.6rem", lineHeight: 1.5 }}>
                        Trait vertical = ton seuil de {fmt(objJour)} €/jour · <strong>Xp/Yp</strong> = effectif conseillé semaine/samedi · deux personnes tiennent jusqu'à 1 350 €/jour, au-delà il en faut trois
                      </div>
                    </div>

                    {joursFeries.length > 0 && (() => {
                      const auj = new Date().toISOString().slice(0, 10);
                      const prochains = joursFeries.filter(f => f.date >= auj).slice(0, 6);
                      const passes = joursFeries.filter(f => f.mesure);
                      const coul = (e) => Number(e) <= -25 ? "#e8213a" : Number(e) < 0 ? "#c98a17" : "#1f6e42";
                      return (
                        <div style={{ ...CARD, padding: "1rem" }}>
                          <div style={{ ...LBL, marginBottom: "0.6rem" }}>Jours f&eacute;ri&eacute;s &agrave; venir</div>
                          {prochains.map(f => {
                            const estAuj = f.date === auj;
                            return (
                              <div key={f.id} style={{ padding: "0.5rem 0", borderTop: "1px solid #f4e8d6", background: estAuj ? "#fff5f5" : "transparent", borderRadius: estAuj ? "8px" : 0, paddingLeft: estAuj ? "0.5rem" : 0, paddingRight: estAuj ? "0.5rem" : 0 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                                  <span style={{ color: estAuj ? "#e8213a" : "#3d1a0a", fontSize: "0.8rem", fontWeight: estAuj ? 700 : 600, flex: 1 }}>
                                    {estAuj ? "AUJOURD&apos;HUI &middot; " : ""}{f.nom}
                                  </span>
                                  <span style={{ color: "#8a6238", fontSize: "0.7rem" }}>
                                    {new Date(f.date + "T12:00:00").toLocaleDateString("fr-BE", { day: "2-digit", month: "short", year: "2-digit" })}
                                  </span>
                                  <span style={{ color: coul(f.ecart_pct), fontSize: "0.85rem", fontWeight: 800, width: "48px", textAlign: "right" }}>
                                    {Number(f.ecart_pct) > 0 ? "+" : ""}{Number(f.ecart_pct)} %
                                  </span>
                                </div>
                                <div style={{ color: "#8a6238", fontSize: "0.68rem", marginTop: "0.1rem" }}>
                                  Commerces {f.commerces} &middot; <strong style={{ color: "#3d1a0a" }}>{f.effectif}</strong> &middot; {f.conseil}
                                  {!f.mesure && <span style={{ color: "#94703f" }}> (pr&eacute;vision)</span>}
                                </div>
                              </div>
                            );
                          })}
                          <div style={{ color: "#3d1a0a", fontSize: "0.75rem", marginTop: "0.7rem", paddingTop: "0.6rem", borderTop: "1px solid #f4e8d6", lineHeight: 1.5 }}>
                            <strong>La r&egrave;gle :</strong> ce n&apos;est pas le f&eacute;ri&eacute; qui compte, c&apos;est si les commerces de la Rue Neuve sont ouverts. Commerces ferm&eacute;s &rarr; &minus;30 &agrave; &minus;76 %. Commerces ouverts &rarr; jusqu&apos;&agrave; +14 %.
                            <br/><span style={{ color: "#94703f" }}>{passes.length} f&eacute;ri&eacute;s mesur&eacute;s sur tes donn&eacute;es r&eacute;elles.</span>
                          </div>
                        </div>
                      );
                    })()}

                    {bas.length > 0 && (
                      <div style={{ ...CARD, padding: "1rem", borderColor: "#f5c8c8" }}>
                        <div style={{ ...LBL, marginBottom: "0.4rem", display: "flex", alignItems: "center", gap: "5px" }}>
                          <AlertTriangle size={13} color="#e8213a" /> Mois sous ton seuil
                        </div>
                        <div style={{ color: "#3d1a0a", fontSize: "0.82rem", lineHeight: 1.5 }}>
                          <strong>{bas.map(m => m.nom).join(", ")}</strong> — il te manquera environ{" "}
                          <strong style={{ color: "#e8213a" }}>{fmt(bas.reduce((s, m) => s + (objJour - tot(m)!) * 30, 0))} €</strong> au total.
                          <br />Mets cette somme de côté sur juillet et décembre, tes deux meilleurs mois.
                        </div>
                      </div>
                    )}
                  </>
                );
              })()}

              </>)}
              {show("produits") && (<>
              <div style={{ color: "#e8213a", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, margin: "0.9rem 0 -0.1rem", display: "flex", alignItems: "center", gap: "6px", borderTop: "1.5px solid #f0d8b8", paddingTop: "0.9rem" }}><Utensils size={13} /> Produits</div>
              {/* ── TOP PRODUITS ── */}
              {topProduits.length > 0 && (() => {
                const margeTot = topProduits.reduce((s, p) => s + Number(p.marge_jour || 0), 0);
                const famCol: Record<string, string> = { Corndog: "#e8213a", Menu: "#1f6e42", Signature: "#7b4bc4", "Bubble tea": "#c98a17", Side: "#2b6cb0", Boisson: "#8a6238" };
                const parFam: Record<string, number> = {};
                topProduits.forEach(p => { parFam[p.famille] = (parFam[p.famille] || 0) + Number(p.marge_jour || 0); });
                const fams = Object.entries(parFam).sort((a, b) => b[1] - a[1]);
                return (
                  <>
                    <div style={{ color: "#3d1a0a", fontSize: "0.92rem", fontWeight: 700, margin: "0.3rem 0 0", display: "flex", alignItems: "center", gap: "6px" }}>
                      <Utensils size={17} color="#e8213a" /> Produits · qui fait ta marge
                    </div>

                    {/* Répartition par famille */}
                    <div style={{ ...CARD, padding: "1rem" }}>
                      <div style={{ ...LBL, marginBottom: "0.6rem" }}>Marge par famille · {fmt(margeTot)} €/jour</div>
                      <div style={{ display: "flex", height: "13px", borderRadius: "20px", overflow: "hidden", marginBottom: "0.6rem" }}>
                        {fams.map(([f, v]) => <div key={f} style={{ width: `${(v / margeTot) * 100}%`, background: famCol[f] || "#c8a878" }} />)}
                      </div>
                      {fams.map(([f, v]) => (
                        <div key={f} style={{ display: "flex", alignItems: "center", gap: "7px", padding: "0.22rem 0", fontSize: "0.79rem" }}>
                          <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: famCol[f] || "#c8a878", flexShrink: 0 }} />
                          <span style={{ color: "#3d1a0a", flex: 1 }}>{f}</span>
                          <span style={{ color: "#8a6238" }}>{Math.round((v / margeTot) * 100)} %</span>
                          <span style={{ color: "#3d1a0a", fontWeight: 600, width: "62px", textAlign: "right" as const }}>{fmt(v)} €/j</span>
                        </div>
                      ))}
                    </div>

                    {/* Classement produits */}
                    <div style={{ ...CARD, padding: "1rem" }}>
                      <div style={{ ...LBL, marginBottom: "0.6rem" }}>Classement par marge générée</div>
                      {topProduits.slice(0, 10).map((p, i) => (
                        <div key={p.produit} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0.45rem 0", borderTop: i === 0 ? "none" : "1px solid #f4e8d6" }}>
                          <span style={{ width: "20px", color: i < 3 ? "#e8213a" : "#c8a878", fontSize: "0.78rem", fontWeight: 700, flexShrink: 0 }}>{i + 1}</span>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ color: "#3d1a0a", fontSize: "0.8rem", fontWeight: 600, whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>{p.produit}</div>
                            <div style={{ color: "#8a6238", fontSize: "0.68rem" }}>{Number(p.qte_jour).toFixed(1)}/j · {Number(p.marge_unitaire).toFixed(2)} € de marge</div>
                          </div>
                          <div style={{ textAlign: "right" as const, flexShrink: 0 }}>
                            <div style={{ color: "#1f6e42", fontSize: "0.85rem", fontWeight: 700 }}>{fmt(p.marge_jour)} €/j</div>
                            <div style={{ color: "#94703f", fontSize: "0.66rem" }}>{Number(p.part_marge).toFixed(1)} %</div>
                          </div>
                        </div>
                      ))}
                      <div style={{ color: "#94703f", fontSize: "0.66rem", marginTop: "0.5rem" }}>Moyenne sur {totalJoursVP} jours de ventes · hors suppléments chapelure</div>
                    </div>
                  </>
                );
              })()}

              </>)}
              {show("essentiel") && (<>
              {/* ── RAPPORT & CONSEILS ── */}
              {saisonnalite.length > 0 && (() => {
                const mNow = new Date().getMonth() + 1;
                const cur = saisonnalite.find(m => m.mois === mNow);
                const nxt = saisonnalite.find(m => m.mois === (mNow % 12) + 1);
                const tot = (m: any) => m?.ca_jour_bornes != null ? Number(m.ca_jour_bornes) + hbMois(m) : null;
                const prevMois = (m: any) => { const t = tot(m); return t ? t * 30 : null; };
                const sortiesMois = totalChargesFixes + totalMensualites;
                const ecartSem = cur && nxt ? null : null;
                // écart semaine/week-end du mois suivant depuis la note
                const num = (s: string, i: number) => { const r = (s || "").match(/(\d+)\s*€/g); return r && r[i] ? parseInt(r[i]) : null; };
                const semN = nxt ? num(nxt.note, 0) : null, weN = nxt ? num(nxt.note, 1) : null;
                const conseils: { t: string; d: string }[] = [];
                if (nxt && prevMois(nxt)) {
                  const p = prevMois(nxt)!;
                  conseils.push({ t: `${nxt.nom} : ~${fmt(p)} € de CA attendu`, d: `Soit ${fmt(tot(nxt)!)} €/jour. Tes sorties du mois sont de ${fmt(sortiesMois)} € → ${p >= sortiesMois ? `tu dégages ~${fmt(p - sortiesMois)} €` : `il te manquera ~${fmt(sortiesMois - p)} €, puise dans la réserve`}.` });
                }
                if (semN && weN && semN < weN * 0.8) conseils.push({ t: `${nxt!.nom} : allège la semaine`, d: `${semN} €/j en semaine contre ${weN} € le week-end. Passe à ${nxt!.effectif_semaine} personnes du lundi au jeudi et garde ${nxt!.effectif_weekend} le week-end.` });
                if (mNow >= 11 || mNow <= 3) conseils.push({ t: "Période creuse en semaine", d: "De novembre à mars tes semaines chutent de 30 %. Ouvre à 14h en semaine plutôt qu'à 12h : ton créneau 12h ne pèse que 7 % du CA." });
                const meilleurs = [...saisonnalite].filter(m => tot(m)).sort((a, b) => tot(b)! - tot(a)!).slice(0, 2);
                if (meilleurs.length === 2) conseils.push({ t: "Provisionne sur tes 2 meilleurs mois", d: `${meilleurs[0].nom} et ${meilleurs[1].nom} sont tes pics. Mets de côté sur ces mois pour couvrir les creux.` });
                conseils.push({ t: "Pousse les menus, pas les produits seuls", d: "Un menu rapporte ~8,50 € de marge contre ~5,50 € pour un corndog seul. Convertir 10 clients/jour = +800 €/mois." });
                return (
                  <div style={{ ...CARD, padding: "1rem" }}>
                    <div style={{ ...LBL, marginBottom: "0.7rem", display: "flex", alignItems: "center", gap: "5px" }}><FileText size={13} /> Rapport & conseils</div>
                    {conseils.map((c, i) => (
                      <div key={i} style={{ display: "flex", gap: "9px", padding: "0.55rem 0", borderTop: i === 0 ? "none" : "1px solid #f4e8d6" }}>
                        <span style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#fdf0d5", color: "#c98a17", fontSize: "0.7rem", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</span>
                        <div>
                          <div style={{ color: "#3d1a0a", fontSize: "0.85rem", fontWeight: 600 }}>{c.t}</div>
                          <div style={{ color: "#8a6238", fontSize: "0.75rem", lineHeight: 1.45 }}>{c.d}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })()}

              </>)}
              {show("essentiel") && (<>
              {/* Points à améliorer */}
              <div style={{ ...CARD, padding: "1rem" }}>
                <div style={{ ...LBL, marginBottom: "0.7rem", display: "flex", alignItems: "center", gap: "5px" }}><Lightbulb size={13} /> Points à améliorer</div>
                {points.length === 0 ? (
                  <div style={{ color: "#1f6e42", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "7px" }}><CheckCircle size={16} /> Tous tes ratios sont sains. Continue comme ça !</div>
                ) : points.map((p, i) => (
                  <div key={i} style={{ display: "flex", gap: "9px", padding: "0.55rem 0", borderTop: i === 0 ? "none" : "1px solid #f4e8d6" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: nivColor(p.niveau), marginTop: "6px", flexShrink: 0 }} />
                    <div>
                      <div style={{ color: "#3d1a0a", fontSize: "0.85rem", fontWeight: 600 }}>{p.titre}</div>
                      <div style={{ color: "#8a6238", fontSize: "0.75rem", lineHeight: 1.45 }}>{p.detail}</div>
                    </div>
                  </div>
                ))}
              </div>

              </>)}
              {show("personnel") && (<>
              <div style={{ color: "#e8213a", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, margin: "0.9rem 0 -0.1rem", display: "flex", alignItems: "center", gap: "6px", borderTop: "1.5px solid #f0d8b8", paddingTop: "0.9rem" }}><Users size={13} /> Personnel & charges</div>
              {/* Liaison avec les charges */}
              <button onClick={() => setFinancesView("sorties")} style={{ ...CARD, width: "100%", padding: "0.7rem 0.9rem", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>
                <span style={{ color: "#8a6238", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: "6px" }}><CreditCard size={15} color="#e8213a" /> {charges.length} charges = <strong style={{ color: "#3d1a0a" }}>{fmt(totalCharges)} €</strong></span>
                <span style={{ color: "#e8213a", fontSize: "0.75rem", fontWeight: 600, display: "flex", alignItems: "center" }}>Modifier <ChevronRight size={15} /></span>
              </button>

              </>)}
              {show("personnel") && prod.length > 0 && (<>
              {/* Productivité : CA par heure travaillée */}
              <div style={{ ...CARD, padding: "1rem" }}>
                <div style={{ ...LBL, marginBottom: "0.3rem" }}>CA par heure travaillée</div>
                <div style={{ color: "#94703f", fontSize: "0.68rem", marginBottom: "0.6rem" }}>
                  Croise tes ventes avec les heures déclarées par l'équipe
                </div>
                {prod.map(m => {
                  const bon = m.parH >= 60;
                  return (
                    <div key={m.mois} style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0.35rem 0", borderTop: "1px solid #f4e8d6" }}>
                      <span style={{ width: "62px", flexShrink: 0, color: "#3d1a0a", fontSize: "0.78rem" }}>
                        {new Date(m.mois + "-01T12:00:00").toLocaleDateString("fr-BE", { month: "long" })}
                      </span>
                      <span style={{ flex: 1, color: "#8a6238", fontSize: "0.72rem" }}>{Math.round(m.h)} h · {fmt(m.ca)} €</span>
                      <span style={{ color: bon ? "#1f6e42" : "#c98a17", fontSize: "0.9rem", fontWeight: 800 }}>{m.parH.toFixed(0)} €/h</span>
                    </div>
                  );
                })}
                <div style={{ color: "#8a6238", fontSize: "0.7rem", marginTop: "0.6rem", lineHeight: 1.45 }}>
                  Une heure de travail te coûte ~16,40 € (coût employeur). Au-dessus de <strong>60 €/h</strong> de CA généré, tu es largement rentable.
                </div>
              </div>
              </>)}

              {show("personnel") && (<>
              {/* Masse salariale gauge */}
              <div style={{ ...CARD, padding: "1.1rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
                  <div style={{ ...LBL, display: "flex", alignItems: "center", gap: "5px" }}><Users size={13} /> Masse salariale</div>
                  <span style={{ background: masseColor + "1a", color: masseColor, fontSize: "0.7rem", fontWeight: 600, padding: "0.2rem 0.6rem", borderRadius: "20px" }}>{masseLabel}</span>
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", marginBottom: "0.7rem" }}>
                  <span style={{ color: masseColor, fontSize: "2rem", fontWeight: "800" }}>{pctMasse.toFixed(1)}%</span>
                  <span style={{ color: "#8a6238", fontSize: "0.85rem" }}>du CA · {fmt(masseSalariale)} €</span>
                </div>
                {/* Barre avec seuils */}
                <div style={{ position: "relative" as const, background: "#f2e6d2", borderRadius: "20px", height: "10px", marginBottom: "0.35rem" }}>
                  <div style={{ background: masseColor, height: "10px", borderRadius: "20px", width: `${Math.min(pctMasse, 100)}%`, transition: "width 0.4s" }} />
                  <div style={{ position: "absolute" as const, left: "35%", top: "-3px", width: "2px", height: "16px", background: "#e8213a", borderRadius: "2px" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.64rem", color: "#94703f" }}>
                  <span>0%</span><span style={{ color: "#e8213a" }}>plafond 35%</span><span>100%</span>
                </div>
                <div style={{ borderTop: "1px solid #f4e8d6", marginTop: "0.7rem", paddingTop: "0.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", padding: "0.18rem 0" }}>
                    <span style={{ color: "#6b4c2a", display: "flex", alignItems: "center", gap: "5px" }}><User size={13} /> Salaire gérant</span>
                    <span style={{ color: "#3d1a0a", fontWeight: 600 }}>{fmt(gerant)} € <span style={{ color: "#94703f", fontWeight: "normal" }}>({ca>0?((gerant/ca)*100).toFixed(1):0}%)</span></span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", padding: "0.18rem 0" }}>
                    <span style={{ color: "#6b4c2a", display: "flex", alignItems: "center", gap: "5px" }}><Users size={13} /> Employés</span>
                    <span style={{ color: "#3d1a0a", fontWeight: 600 }}>{fmt(employesReels)} € <span style={{ color: "#94703f", fontWeight: "normal" }}>({ca>0?((employesReels/ca)*100).toFixed(1):0}%)</span></span>
                  </div>
                </div>
              </div>

              </>)}
              {show("personnel") && (<>
              {/* Budget employé MAX — la carte clé */}
              <div style={{ background: "linear-gradient(135deg, #3d1a0a, #5a2a12)", borderRadius: "18px", padding: "1.3rem", color: "#fff", boxShadow: "0 6px 18px rgba(61,26,10,0.25)" }}>
                <div style={{ color: "#f5c842", fontSize: "0.72rem", fontWeight: "bold", marginBottom: "0.3rem", display: "flex", alignItems: "center", gap: "6px" }}><Target size={14} /> BUDGET EMPLOYÉS MAX / MOIS</div>
                <div style={{ fontSize: "2.5rem", fontWeight: "900", color: "#fff", lineHeight: 1 }}>{fmt(budgetEmployeMax)} €</div>
                <div style={{ color: "#f0d8b8", fontSize: "0.72rem", marginTop: "0.3rem", marginBottom: "0.9rem" }}>Plafond sain = 35% du CA − salaire gérant</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                  <div style={{ background: "rgba(255,255,255,0.1)", borderRadius: "10px", padding: "0.7rem", textAlign: "center" }}>
                    <div style={{ color: "#f0d8b8", fontSize: "0.62rem" }}>TU UTILISES</div>
                    <div style={{ color: "#fff", fontSize: "1.1rem", fontWeight: "bold" }}>{fmt(employesReels)} €</div>
                  </div>
                  <div style={{ background: margeEmbauche >= 0 ? "rgba(76,175,80,0.25)" : "rgba(232,33,58,0.3)", borderRadius: "10px", padding: "0.7rem", textAlign: "center" }}>
                    <div style={{ color: "#f0d8b8", fontSize: "0.62rem" }}>{margeEmbauche >= 0 ? "TU PEUX AJOUTER" : "DÉPASSEMENT"}</div>
                    <div style={{ color: margeEmbauche >= 0 ? "#8ff0a0" : "#ff9999", fontSize: "1.1rem", fontWeight: "bold" }}>{margeEmbauche >= 0 ? "+" : ""}{fmt(margeEmbauche)} €</div>
                  </div>
                </div>
                {margeEmbauche >= 0 && (
                  <div style={{ color: "#f0d8b8", fontSize: "0.72rem", marginTop: "0.8rem", textAlign: "center", background: "rgba(255,255,255,0.08)", borderRadius: "8px", padding: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                    <Lightbulb size={13} /> ≈ {fmt(margeEmbauche / 16.4)} h/mois de flexi en plus (~{fmt(margeEmbauche / 16.4 / 4.3)} h/semaine)
                  </div>
                )}
              </div>

              </>)}
              {show("personnel") && (<>
              {/* Règle simple */}
              <div style={{ background: "#fdf6e9", border: "1px solid #efe0c9", borderRadius: "16px", padding: "1rem" }}>
                <div style={{ ...LBL, marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "5px" }}><Lightbulb size={13} /> Règle simple à retenir</div>
                <div style={{ color: "#3d1a0a", fontSize: "0.83rem", lineHeight: 1.55 }}>
                  Chaque <strong>+1 000 € de CA/mois</strong> = <strong style={{ color: "#1f6e42" }}>+150 €</strong> de budget employé possible.<br/>
                  Ne dépasse jamais <strong style={{ color: "#e8213a" }}>35 % du CA</strong> en masse salariale (gérant + employés).
                </div>
              </div>

              </>)}
              {show("dettes") && (<>
              <div style={{ color: "#e8213a", fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" as const, margin: "0.9rem 0 -0.1rem", display: "flex", alignItems: "center", gap: "6px", borderTop: "1.5px solid #f0d8b8", paddingTop: "0.9rem" }}><Banknote size={13} /> Dettes</div>
              {/* ═══ RÉCAP DETTES ═══ */}
              <div style={{ color: "#3d1a0a", fontSize: "0.92rem", fontWeight: 700, margin: "0.6rem 0 0.1rem", display: "flex", alignItems: "center", gap: "6px" }}><CreditCard size={17} color="#e8213a" /> Récap dettes & mensualités</div>
              {moisDettes && (
                <div style={{ ...CARD, padding: "0.9rem 1rem", display: "flex", alignItems: "center", gap: "9px" }}>
                  <Clock size={17} color="#c98a17" />
                  <div style={{ color: "#3d1a0a", fontSize: "0.83rem" }}>
                    Dettes soldées en <strong>{moisDettes} mois</strong> <span style={{ color: "#8a6238" }}>au rythme de {fmt(reste)} €/mois</span>
                  </div>
                </div>
              )}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem" }}>
                <div style={{ ...CARD, padding: "0.9rem", textAlign: "center" }}>
                  <div style={LBL}>Dettes totales</div>
                  <div style={{ color: "#e8213a", fontSize: "1.35rem", fontWeight: "800", marginTop: "0.15rem" }}>{totalDettes.toLocaleString("fr-BE", { minimumFractionDigits: 0 })} €</div>
                </div>
                <div style={{ ...CARD, padding: "0.9rem", textAlign: "center" }}>
                  <div style={LBL}>Mensualités/mois</div>
                  <div style={{ color: "#c98a17", fontSize: "1.35rem", fontWeight: "800", marginTop: "0.15rem" }}>{totalMensualites.toLocaleString("fr-BE", { minimumFractionDigits: 0 })} €</div>
                </div>
                <div style={{ ...CARD, padding: "0.9rem", textAlign: "center" }}>
                  <div style={LBL}>Charges fixes/mois</div>
                  <div style={{ color: "#3d1a0a", fontSize: "1.35rem", fontWeight: "800", marginTop: "0.15rem" }}>{totalChargesFixes.toLocaleString("fr-BE", { minimumFractionDigits: 0 })} €</div>
                </div>
                <div style={{ ...CARD, padding: "0.9rem", textAlign: "center", borderColor: "#bfe3ca" }}>
                  <div style={{ ...LBL, color: "#1f6e42" }}>Dettes avec plan</div>
                  <div style={{ color: "#1f6e42", fontSize: "1.35rem", fontWeight: "800", marginTop: "0.15rem" }}>{dettes.filter(d => detteActive(d) && d.avec_plan).length} / {dettes.filter(detteActive).length}</div>
                </div>
              </div>
              <div style={{ ...CARD, padding: "1rem" }}>
                <div style={{ ...LBL, marginBottom: "0.6rem" }}>Détail mensualités</div>
                {dettes.filter(d => detteActive(d) && d.avec_plan && d.mensualite).map(d => (
                  <div key={d.id} style={{ display: "flex", justifyContent: "space-between", padding: "0.35rem 0", borderTop: "1px solid #f0d8b8" }}>
                    <div style={{ color: "#3d1a0a", fontSize: "0.85rem" }}>{d.nom}</div>
                    <div style={{ color: "#4caf50", fontSize: "0.85rem", fontWeight: "bold" }}>{parseFloat(d.mensualite).toFixed(0)} €/mois</div>
                  </div>
                ))}
                {dettes.filter(d => detteActive(d) && d.avec_plan && d.mensualite).length === 0 && <div style={{ color: "#94703f", fontSize: "0.82rem" }}>Aucun plan de paiement actif</div>}
              </div>
              </>)}
            </div>
          );
        })()}

        {/* ── CARTE / FOOD COST ── */}
        {financesView === "carte" && (
          <div style={{ padding: "0.8rem 1.1rem" }}>
            {/* Sub-tabs */}
            <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.8rem" }}>
              {([{id:"simu",label:"Simulateur",Icon:Percent},{id:"analyse",label:"Analyse",Icon:TrendingUp},{id:"propositions",label:"Propositions",Icon:Lightbulb}] as const).map(t => (
                <button key={t.id} onClick={() => setCarteView(t.id)}
                  style={{ background: carteView===t.id ? "#e8213a" : "#fff", color: carteView===t.id ? "#fff" : "#8a6238", border: `1px solid ${carteView===t.id ? "#e8213a" : "#efe0c9"}`, borderRadius: "20px", padding: "0.4rem 0.85rem", fontSize: "0.78rem", fontFamily: "'Poppins', sans-serif", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
                  <t.Icon size={14} /> {t.label}
                </button>
              ))}
            </div>
            {menuLoading && <div style={{ textAlign: "center", padding: "2rem", color: "#e8213a" }}>Chargement...</div>}
            {!menuLoading && (() => {
              // Chapelures connues (par nom)
              const CHAPELURES: {nom: string, supplement: number, cout: number}[] = [
                { nom: "Panko (simple)",  supplement: 0,   cout: 0.01 },
                { nom: "Céréale",         supplement: 0,   cout: 0.05 },
                { nom: "Spicy (Doritos)", supplement: 0.5, cout: 0.07 },
                { nom: "Nouilles",        supplement: 0,   cout: 0.30 },
                { nom: "Bleu",            supplement: 1,   cout: 0.30 },
                { nom: "Patate",          supplement: 1,   cout: 0.35 },
                { nom: "Ultra Spicy",     supplement: 1,   cout: 0.07 },
              ];
              const fcColor = (pct: number) => pct < 20 ? "#4caf50" : pct < 28 ? "#2196f3" : pct < 35 ? "#f5a623" : "#e8213a";
              const fcLabel = (pct: number) => pct < 20 ? "Excellent" : pct < 28 ? "Bon" : pct < 35 ? "Limite" : "À revoir";

              // Calcul coût base pour un produit (sans chapelure)
              const getCoutBase = (produitId: number) => {
                const lignes = menuRecettes.filter(r => r.produit_id === produitId);
                return lignes
                  .filter(r => !CHAPELURES.map(c=>c.nom).includes(r.menu_ingredients?.nom))
                  .reduce((s: number, r: any) => s + r.quantite * (r.menu_ingredients?.cout_unitaire || 0), 0);
              };

              // ── SIMULATEUR ──
              if (carteView === "simu") {
                const formules = Array.from(new Set(menuProduits.map(p => p.categorie))).filter(c => menuProduits.filter(p => p.categorie === c).length > 1 || /corndog|menu/i.test(c));
                const produitsFormule = menuProduits.filter(p => p.categorie === simuFormule);
                const prodSelectionne = simuProduitId ? menuProduits.find(p => p.id === simuProduitId) : null;
                const chapSelectionnee = CHAPELURES.find(c => c.nom === simuChap) || CHAPELURES[0];
                const coutBase = prodSelectionne ? getCoutBase(prodSelectionne.id) : 0;
                const totalCout = coutBase + chapSelectionnee.cout;
                const prixVente = prodSelectionne ? prodSelectionne.prix_vente + chapSelectionnee.supplement : 0;
                const pct = prixVente > 0 ? (totalCout / prixVente) * 100 : 0;
                const marge = prixVente - totalCout;
                const color = fcColor(pct);

                return (
                  <div>
                    {/* Sélecteurs */}
                    <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "14px", padding: "1rem", marginBottom: "0.8rem" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "bold", marginBottom: "0.6rem" }}>1 · FORMULE</div>
                      <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.4rem", marginBottom: "1rem" }}>
                        {formules.map(f => (
                          <button key={f} onClick={() => { setSimuFormule(f); const prem = menuProduits.find(p => p.categorie === f); setSimuProduitId(prem ? prem.id : null); }}
                            style={{ background: simuFormule===f ? "#3d1a0a" : "#faebd7", color: simuFormule===f ? "#fff" : "#3d1a0a", border: simuFormule===f ? "none" : "1.5px solid #f0d8b8", borderRadius: "20px", padding: "0.5rem 0.9rem", fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: "0.8rem", cursor: "pointer" }}>
                            {f}
                          </button>
                        ))}
                      </div>

                      <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "bold", marginBottom: "0.6rem" }}>2 · BASE</div>
                      <div style={{ display: "flex", flexDirection: "column" as const, gap: "0.4rem", marginBottom: "1rem" }}>
                        {produitsFormule.map(p => (
                          <button key={p.id} onClick={() => setSimuProduitId(p.id)}
                            style={{ background: simuProduitId===p.id ? "#e8213a" : "#faebd7", color: simuProduitId===p.id ? "#fff" : "#3d1a0a", border: simuProduitId===p.id ? "none" : "1.5px solid #f0d8b8", borderRadius: "10px", padding: "0.7rem 1rem", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.88rem", cursor: "pointer", textAlign: "left" as const, display: "flex", justifyContent: "space-between" }}>
                            <span>{p.nom}</span>
                            <span style={{ opacity: 0.8 }}>{p.prix_vente.toFixed(2)} €</span>
                          </button>
                        ))}
                        {produitsFormule.length === 0 && <div style={{ color: "#94703f", fontSize: "0.8rem" }}>Aucune base pour cette formule</div>}
                      </div>

                      <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "bold", marginBottom: "0.6rem" }}>3 · CHAPELURE</div>
                      <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.4rem" }}>
                        {CHAPELURES.map(chap => (
                          <button key={chap.nom} onClick={() => setSimuChap(chap.nom)}
                            style={{ background: simuChap===chap.nom ? "#3d1a0a" : "#faebd7", color: simuChap===chap.nom ? "#fff" : "#3d1a0a", border: simuChap===chap.nom ? "none" : "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.45rem 0.8rem", fontFamily: "'Poppins', sans-serif", fontWeight: "600", fontSize: "0.8rem", cursor: "pointer" }}>
                            {chap.nom}{chap.supplement > 0 ? ` +${chap.supplement}€` : ""}
                          </button>
                        ))}
                      </div>

                      <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "bold", margin: "0.8rem 0 0.6rem" }}>4 · SAUCE <span style={{ color: "#94703f", fontWeight: "normal" }}>(0.15€ moy.)</span></div>
                      <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.4rem" }}>
                        {["Ketchup","Mayonnaise","Spicy Mayo","Sriracha","BBQ","Aigre douce","Samouraï","Andalouse","Sekai"].map(s => (
                          <button key={s} onClick={() => setSimuSauce(s)}
                            style={{ background: simuSauce===s ? "#e8213a" : "#faebd7", color: simuSauce===s ? "#fff" : "#3d1a0a", border: simuSauce===s ? "none" : "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.4rem 0.75rem", fontFamily: "'Poppins', sans-serif", fontWeight: "600", fontSize: "0.78rem", cursor: "pointer" }}>
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Résultat */}
                    {prodSelectionne ? (
                      <div style={{ background: color + "11", border: `2px solid ${color}44`, borderRadius: "16px", padding: "1.2rem" }}>
                        <div style={{ color: "#3d1a0a", fontWeight: "bold", fontSize: "1rem", marginBottom: "0.3rem" }}>
                          {simuFormule} · {prodSelectionne.nom} — {chapSelectionnee.nom} — {simuSauce}
                        </div>
                        <div style={{ color: "#888", fontSize: "0.75rem", marginBottom: "1rem" }}>
                          Prix de vente : <strong style={{ color: "#3d1a0a" }}>{prixVente.toFixed(2)} €</strong>
                          {chapSelectionnee.supplement > 0 && <span style={{ color: "#e8213a" }}> (base {prodSelectionne.prix_vente.toFixed(2)}€ + suppl. {chapSelectionnee.supplement}€)</span>}
                        </div>
                        {/* Big food cost */}
                        <div style={{ textAlign: "center", marginBottom: "1rem" }}>
                          <div style={{ color: color, fontSize: "3rem", fontWeight: "900", lineHeight: 1 }}>{pct.toFixed(1)}%</div>
                          <div style={{ color: color, fontSize: "0.8rem", fontWeight: "bold" }}>{fcLabel(pct)} Food Cost</div>
                        </div>
                        {/* Barre */}
                        <div style={{ background: "#f0d8b8", borderRadius: "6px", height: "8px", marginBottom: "1rem" }}>
                          <div style={{ background: color, height: "8px", borderRadius: "6px", width: `${Math.min(pct, 100)}%` }} />
                        </div>
                        {/* Stats */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.6rem", marginBottom: "0.8rem" }}>
                          <div style={{ background: "#fff8f0", borderRadius: "10px", padding: "0.7rem", textAlign: "center" }}>
                            <div style={{ color: "#8a6238", fontSize: "0.65rem", fontWeight: "600" }}>COÛT TOTAL</div>
                            <div style={{ color: "#3d1a0a", fontSize: "1.1rem", fontWeight: "bold" }}>{totalCout.toFixed(3)} €</div>
                          </div>
                          <div style={{ background: "#f0fff4", borderRadius: "10px", padding: "0.7rem", textAlign: "center" }}>
                            <div style={{ color: "#4caf50", fontSize: "0.65rem", fontWeight: "600" }}>MARGE NETTE</div>
                            <div style={{ color: "#4caf50", fontSize: "1.1rem", fontWeight: "bold" }}>{marge.toFixed(2)} €</div>
                          </div>
                        </div>
                        {/* Détail ingrédients */}
                        <div style={{ background: "#faebd7", borderRadius: "10px", padding: "0.7rem" }}>
                          <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold", marginBottom: "0.4rem" }}>DÉTAIL COÛT</div>
                          {menuRecettes.filter(r => r.produit_id === prodSelectionne.id && !CHAPELURES.map(c=>c.nom).includes(r.menu_ingredients?.nom)).map((r: any, i: number) => (
                            <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", padding: "0.1rem 0" }}>
                              <span style={{ color: "#6b4c2a" }}>{r.quantite !== 1 ? `×${r.quantite} ` : ""}{r.menu_ingredients?.nom}</span>
                              <span style={{ color: "#8a6238" }}>{(r.quantite * (r.menu_ingredients?.cout_unitaire || 0)).toFixed(3)} €</span>
                            </div>
                          ))}
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", padding: "0.1rem 0", borderTop: "1px dashed #f0d8b8", marginTop: "0.3rem" }}>
                            <span style={{ color: "#6b4c2a", fontWeight: "600" }}>{chapSelectionnee.nom}</span>
                            <span style={{ color: "#8a6238", fontWeight: "600" }}>{chapSelectionnee.cout.toFixed(3)} €</span>
                          </div>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.78rem", padding: "0.1rem 0" }}>
                            <span style={{ color: "#6b4c2a" }}>{simuSauce}</span>
                            <span style={{ color: "#8a6238" }}>inclus (moy.)</span>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div style={{ color: "#94703f", textAlign: "center", padding: "2rem", fontSize: "0.85rem" }}>Sélectionne une base pour voir le calcul</div>
                    )}
                  </div>
                );
              }

              // PROPOSITIONS DE MENUS
              if (carteView === "propositions") {
                const totImpact = propositions.filter(x => Number(x.impact_mois || 0) > 0).reduce((acc, x) => acc + Number(x.impact_mois || 0), 0);
                return (
                  <div>
                    <div style={{ background: "#3d1a0a", borderRadius: "16px", padding: "1.1rem", color: "#fff", marginBottom: "0.8rem" }}>
                      <div style={{ color: "#f5c842", fontSize: "0.7rem", fontWeight: 700 }}>POTENTIEL TOTAL SI TOUT EST LANCE</div>
                      <div style={{ fontSize: "2rem", fontWeight: 800, lineHeight: 1.15 }}>+{totImpact.toLocaleString("fr-BE")} &euro;<span style={{ fontSize: "0.9rem", fontWeight: 400 }}>/mois</span></div>
                      <div style={{ color: "#e6d3b6", fontSize: "0.7rem" }}>de marge suppl&eacute;mentaire &middot; hypoth&egrave;ses d&eacute;taill&eacute;es dans chaque fiche</div>
                    </div>

                    <div style={{ background: "#fdf6e9", border: "1px solid #efe0c9", borderRadius: "14px", padding: "0.9rem", marginBottom: "0.8rem" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: 700, marginBottom: "0.4rem" }}>SUR QUOI C&apos;EST BAS&Eacute;</div>
                      <div style={{ color: "#3d1a0a", fontSize: "0.78rem", lineHeight: 1.55 }}>
                        Analyse de <strong>2 477 commandes</strong> (avril 2026) :
                        <table style={{ width: "100%", fontSize: "0.75rem", marginTop: "0.4rem", borderCollapse: "collapse" }}>
                          <tbody>
                            {[["1 corndog seul","37,4/j","45,3 %"],["2 corndogs","16,2/j","19,7 %"],["1 menu seul","13,0/j","15,7 %"],["3 corndogs et +","4,4/j","5,3 %"],["2 menus (deja duo)","3,6/j","4,4 %"],["1 menu + corndog","2,5/j","3,0 %"]].map((r,k) => (
                              <tr key={k} style={{ borderTop: k === 0 ? "none" : "1px solid #efe0c9" }}>
                                <td style={{ color: "#3d1a0a", padding: "0.18rem 0" }}>{r[0]}</td>
                                <td style={{ color: "#e8213a", fontWeight: 700, textAlign: "right", padding: "0.18rem 0" }}>{r[1]}</td>
                                <td style={{ color: "#8a6238", textAlign: "right", width: "48px", padding: "0.18rem 0" }}>{r[2]}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {actionsConv.length > 0 && (() => {
                      const restants = actionsConv.filter(x => !x.fait);
                      const pmin = restants.reduce((t, x) => t + Number(x.impact_min || 0), 0);
                      const pmax = restants.reduce((t, x) => t + Number(x.impact_max || 0), 0);
                      return (
                        <div style={{ marginBottom: "1.1rem" }}>
                          <div style={{ background: "#1f6e42", borderRadius: "16px", padding: "1.1rem", color: "#fff", marginBottom: "0.7rem" }}>
                            <div style={{ color: "#c8f0d4", fontSize: "0.7rem", fontWeight: 700 }}>FAIRE COMMANDER PLUS DE MENUS</div>
                            <div style={{ fontSize: "1.75rem", fontWeight: 800, lineHeight: 1.2 }}>+{pmin.toLocaleString("fr-BE")} a {pmax.toLocaleString("fr-BE")} &euro;<span style={{ fontSize: "0.85rem", fontWeight: 400 }}>/mois</span></div>
                            <div style={{ color: "#c8f0d4", fontSize: "0.72rem", lineHeight: 1.5 }}>
                              Sans remise, sans nouveau produit, sans cannibalisation.<br/>
                              <strong>45 % de tes commandes = 1 seul corndog</strong> (37,4/jour a 6,50 &euro;).
                            </div>
                          </div>

                          {actionsConv.map(a => {
                            const ouv = actionOpen === a.id;
                            return (
                              <div key={a.id} style={{ background: "#fff", border: a.fait ? "1px solid #bfe3ca" : "1px solid #efe0c9", borderRadius: "14px", marginBottom: "0.5rem", overflow: "hidden", opacity: a.fait ? 0.65 : 1 }}>
                                <div style={{ display: "flex", alignItems: "flex-start", gap: "9px", padding: "0.8rem" }}>
                                  <button onClick={() => handleToggleAction(a)}
                                    style={{ width: "22px", height: "22px", borderRadius: "50%", border: a.fait ? "none" : "2px solid #c8a878", background: a.fait ? "#1f6e42" : "transparent", cursor: "pointer", padding: 0, flexShrink: 0, marginTop: "2px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    {a.fait && <Check size={13} color="#fff" strokeWidth={3} />}
                                  </button>
                                  <button onClick={() => setActionOpen(ouv ? null : a.id)}
                                    style={{ flex: 1, background: "none", border: "none", padding: 0, cursor: "pointer", textAlign: "left", fontFamily: "Poppins, sans-serif", minWidth: 0 }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "0.15rem" }}>
                                      <span style={{ background: "#faebd7", color: "#8a6238", fontSize: "0.64rem", fontWeight: 700, padding: "0.1rem 0.4rem", borderRadius: "20px" }}>{a.priorite}</span>
                                      <span style={{ color: "#3d1a0a", fontSize: "0.86rem", fontWeight: 700, flex: 1, textDecoration: a.fait ? "line-through" : "none" }}>{a.titre}</span>
                                      <ChevronRight size={14} color="#c8a878" style={{ transform: ouv ? "rotate(90deg)" : "none", transition: "transform 0.15s" }} />
                                    </div>
                                    <div style={{ color: "#8a6238", fontSize: "0.74rem", marginBottom: "0.4rem" }}>{a.description}</div>
                                    <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
                                      <span style={{ background: "#f0fff4", color: "#1f6e42", fontSize: "0.7rem", fontWeight: 700, padding: "0.15rem 0.5rem", borderRadius: "20px" }}>+{Number(a.impact_min)} a {Number(a.impact_max)} &euro;/mois</span>
                                      <span style={{ background: "#faf3e8", color: "#8a6238", fontSize: "0.7rem", padding: "0.15rem 0.5rem", borderRadius: "20px" }}>{a.effort}</span>
                                      <span style={{ background: "#fdf0d5", color: "#c98a17", fontSize: "0.7rem", padding: "0.15rem 0.5rem", borderRadius: "20px" }}>{a.cout}</span>
                                    </div>
                                  </button>
                                </div>
                                {ouv && (
                                  <div style={{ background: "#faf3e8", borderTop: "1px solid #efe0c9", padding: "0.8rem" }}>
                                    {String(a.detail).split("\n\n").map((par, k) => (
                                      <div key={k} style={{ color: "#3d1a0a", fontSize: "0.79rem", lineHeight: 1.55, marginBottom: "0.45rem" }}>{par}</div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                          <div style={{ color: "#3d1a0a", fontSize: "0.92rem", fontWeight: 700, margin: "1.2rem 0 0.5rem", display: "flex", alignItems: "center", gap: "6px" }}>
                            <Utensils size={16} color="#e8213a" /> Nouveaux menus propos&eacute;s
                          </div>
                        </div>
                      );
                    })()}

                    {propositions.map(pr => {
                      const marge = Number(pr.prix) - Number(pr.cout);
                      const fc = (Number(pr.cout) / Number(pr.prix)) * 100;
                      const ouvert = propOpen === pr.id;
                      const remise = pr.prix_separe ? Number(pr.prix_separe) - Number(pr.prix) : 0;
                      return (
                        <div key={pr.id} style={{ background: "#fff", border: (pr.recommande ? "2px solid #1f6e42" : Number(pr.impact_mois) < 0 ? "2px solid #e8213a" : "1px solid #efe0c9"), borderRadius: "14px", marginBottom: "0.6rem", overflow: "hidden" }}>
                          <button onClick={() => setPropOpen(ouvert ? null : pr.id)}
                            style={{ width: "100%", background: "none", border: "none", padding: "0.9rem", cursor: "pointer", fontFamily: "Poppins, sans-serif", textAlign: "left" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.4rem" }}>
                              <span style={{ background: pr.recommande ? "#1f6e42" : "#faebd7", color: pr.recommande ? "#fff" : "#8a6238", fontSize: "0.68rem", fontWeight: 700, padding: "0.15rem 0.5rem", borderRadius: "20px" }}>{pr.code}</span>
                              <span style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: 700, flex: 1 }}>{pr.nom}</span>
                              <span style={{ color: "#e8213a", fontSize: "1.05rem", fontWeight: 800 }}>{Number(pr.prix).toFixed(2)} &euro;</span>
                              <ChevronRight size={15} color="#c8a878" style={{ transform: ouvert ? "rotate(90deg)" : "none", transition: "transform 0.15s" }} />
                            </div>
                            {pr.verdict && <div style={{ display: "inline-block", background: pr.verdict.indexOf("DECONSEILLE") >= 0 || pr.verdict.indexOf("D\u00c9CONSEILLE") >= 0 ? "#fff0f0" : pr.recommande ? "#f0fff4" : "#faf3e8", color: pr.verdict.indexOf("DECONSEILLE") >= 0 || pr.verdict.indexOf("D\u00c9CONSEILLE") >= 0 ? "#e8213a" : pr.recommande ? "#1f6e42" : "#8a6238", fontSize: "0.66rem", fontWeight: 700, padding: "0.15rem 0.5rem", borderRadius: "20px", marginBottom: "0.35rem", letterSpacing: "0.3px" }}>{pr.verdict}</div>}
                            <div style={{ color: "#8a6238", fontSize: "0.75rem", marginBottom: "0.5rem" }}>{pr.composition}</div>
                            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                              <span style={{ background: "#f0fff4", color: "#1f6e42", fontSize: "0.72rem", fontWeight: 700, padding: "0.2rem 0.55rem", borderRadius: "20px" }}>Marge {marge.toFixed(2)} &euro;</span>
                              <span style={{ background: "#faf3e8", color: "#8a6238", fontSize: "0.72rem", padding: "0.2rem 0.55rem", borderRadius: "20px" }}>FC {fc.toFixed(1)} %</span>
                              <span style={{ background: Number(pr.impact_mois) < 0 ? "#fff0f0" : "#fdf0d5", color: Number(pr.impact_mois) < 0 ? "#e8213a" : "#c98a17", fontSize: "0.72rem", fontWeight: 700, padding: "0.2rem 0.55rem", borderRadius: "20px" }}>{Number(pr.impact_mois) > 0 ? "+" : ""}{Number(pr.impact_mois).toLocaleString("fr-BE")} &euro;/mois</span>
                            </div>
                          </button>

                          {ouvert && (
                            <div style={{ background: "#faf3e8", padding: "0.9rem", borderTop: "1px solid #efe0c9" }}>
                              {pr.pourquoi && (
                                <div style={{ background: "#fff", borderLeft: "3px solid " + (pr.recommande ? "#1f6e42" : "#c8a878"), borderRadius: "0 10px 10px 0", padding: "0.7rem 0.8rem", marginBottom: "0.7rem" }}>
                                  <div style={{ color: "#8a6238", fontSize: "0.66rem", fontWeight: 700, marginBottom: "0.35rem" }}>POURQUOI</div>
                                  {String(pr.pourquoi).split("\n\n").map((par, k) => (
                                    <div key={k} style={{ color: "#3d1a0a", fontSize: "0.79rem", lineHeight: 1.55, marginBottom: "0.45rem" }}>{par}</div>
                                  ))}
                                </div>
                              )}
                              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.5rem", marginBottom: "0.7rem" }}>
                                <div style={{ background: "#fff", borderRadius: "10px", padding: "0.6rem", textAlign: "center" }}>
                                  <div style={{ color: "#8a6238", fontSize: "0.62rem" }}>COUT MATIERES</div>
                                  <div style={{ color: "#3d1a0a", fontSize: "1rem", fontWeight: 800 }}>{Number(pr.cout).toFixed(2)} &euro;</div>
                                </div>
                                <div style={{ background: "#fff", borderRadius: "10px", padding: "0.6rem", textAlign: "center" }}>
                                  <div style={{ color: "#8a6238", fontSize: "0.62rem" }}>VENDU SEPAREMENT</div>
                                  <div style={{ color: "#3d1a0a", fontSize: "1rem", fontWeight: 800 }}>{pr.prix_separe ? Number(pr.prix_separe).toFixed(2) + " \u20AC" : "-"}</div>
                                </div>
                              </div>
                              {remise > 0 && (
                                <div style={{ color: "#3d1a0a", fontSize: "0.78rem", marginBottom: "0.6rem" }}>
                                  Tu offres <strong style={{ color: "#e8213a" }}>{remise.toFixed(2)} &euro;</strong> ({((remise / Number(pr.prix_separe)) * 100).toFixed(0)} % de remise)
                                </div>
                              )}
                              <div style={{ marginBottom: "0.6rem" }}>
                                <div style={{ color: "#8a6238", fontSize: "0.66rem", fontWeight: 700 }}>CIBLE</div>
                                <div style={{ color: "#3d1a0a", fontSize: "0.78rem" }}>{pr.cible}</div>
                              </div>
                              <div style={{ marginBottom: "0.6rem" }}>
                                <div style={{ color: "#8a6238", fontSize: "0.66rem", fontWeight: 700 }}>HYPOTHESE DE CALCUL</div>
                                <div style={{ color: "#3d1a0a", fontSize: "0.78rem", lineHeight: 1.5 }}>{pr.hypothese}</div>
                                <div style={{ color: Number(pr.impact_mois) < 0 ? "#e8213a" : "#1f6e42", fontSize: "0.8rem", fontWeight: 700, marginTop: "0.2rem" }}>{Number(pr.impact_jour) > 0 ? "+" : ""}{Number(pr.impact_jour)} &euro;/jour &middot; {Number(pr.impact_mois) > 0 ? "+" : ""}{Number(pr.impact_mois).toLocaleString("fr-BE")} &euro;/mois</div>
                              </div>
                              <div style={{ background: "#fff5f5", borderRadius: "10px", padding: "0.6rem" }}>
                                <div style={{ color: "#e8213a", fontSize: "0.66rem", fontWeight: 700 }}>RISQUE</div>
                                <div style={{ color: "#3d1a0a", fontSize: "0.78rem", lineHeight: 1.5 }}>{pr.risque}</div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                    <div style={{ color: "#94703f", fontSize: "0.68rem", textAlign: "center", marginTop: "0.6rem", lineHeight: 1.5 }}>
                      Couts calcules sur la base Saucisse/Mozza (ton produit n1).<br/>Les impacts sont des estimations, pas des garanties.
                    </div>
                  </div>
                );
              }

              // ── ANALYSE (liste compacte repliable) ──
              const familles = ["Tout", ...Array.from(new Set(menuProduits.map(p => p.categorie)))];
              const visibles = analyseFamille === "Tout" ? menuProduits : menuProduits.filter(p => p.categorie === analyseFamille);
              // note : le calcul de référence utilise la chapelure simple (sans supplément)
              const chapRef = CHAPELURES.find(c => c.supplement === 0) || CHAPELURES[0];
              const calc = (p: any) => {
                const cout = getCoutBase(p.id) + chapRef.cout;
                const pct = p.prix_vente > 0 ? (cout / p.prix_vente) * 100 : 0;
                return { cout, pct, marge: p.prix_vente - cout };
              };
              const tries = [...visibles].sort((a, b) => calc(b).marge - calc(a).marge);
              return (
                <div>
                  {/* Filtre par famille */}
                  <div style={{ display: "flex", gap: "0.35rem", overflowX: "auto", marginBottom: "0.7rem", paddingBottom: "0.2rem" }}>
                    {familles.map(f => (
                      <button key={f} onClick={() => setAnalyseFamille(f)}
                        style={{ background: analyseFamille === f ? "#3d1a0a" : "#fff", color: analyseFamille === f ? "#fff" : "#8a6238", border: `1px solid ${analyseFamille === f ? "#3d1a0a" : "#efe0c9"}`, borderRadius: "20px", padding: "0.35rem 0.75rem", fontSize: "0.73rem", fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins', sans-serif", flexShrink: 0, whiteSpace: "nowrap" as const }}>
                        {f}
                      </button>
                    ))}
                  </div>

                  <div style={{ background: "#fff", border: "1px solid #efe0c9", borderRadius: "14px", overflow: "hidden" }}>
                    {tries.map((p, i) => {
                      const { cout, pct, marge } = calc(p);
                      const color = fcColor(pct);
                      const open = analyseOpen === p.id;
                      return (
                        <div key={p.id} style={{ borderTop: i === 0 ? "none" : "1px solid #f4e8d6" }}>
                          <button onClick={() => setAnalyseOpen(open ? null : p.id)}
                            style={{ width: "100%", background: open ? "#faf3e8" : "#fff", border: "none", padding: "0.7rem 0.85rem", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontFamily: "'Poppins', sans-serif", textAlign: "left" as const }}>
                            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: color, flexShrink: 0 }} />
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ color: "#3d1a0a", fontSize: "0.83rem", fontWeight: 600, whiteSpace: "nowrap" as const, overflow: "hidden", textOverflow: "ellipsis" }}>{p.nom}</div>
                              <div style={{ color: "#94703f", fontSize: "0.67rem" }}>{p.categorie} · {p.prix_vente.toFixed(2)} €</div>
                            </div>
                            <div style={{ textAlign: "right" as const, flexShrink: 0 }}>
                              <div style={{ color: "#1f6e42", fontSize: "0.85rem", fontWeight: 700 }}>{marge.toFixed(2)} €</div>
                              <div style={{ color, fontSize: "0.67rem", fontWeight: 600 }}>{pct.toFixed(1)} %</div>
                            </div>
                            <ChevronRight size={15} color="#c8a878" style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform 0.15s", flexShrink: 0 }} />
                          </button>

                          {open && (
                            <div style={{ background: "#faf3e8", padding: "0 0.85rem 0.8rem" }}>
                              <div style={{ color: "#8a6238", fontSize: "0.66rem", fontWeight: 700, padding: "0.3rem 0" }}>COMPOSITION — {cout.toFixed(3)} €</div>
                              {menuRecettes.filter(r => r.produit_id === p.id && !CHAPELURES.map(c => c.nom).includes(r.menu_ingredients?.nom)).map((r: any, k: number) => (
                                <div key={k} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.73rem", padding: "0.08rem 0" }}>
                                  <span style={{ color: "#6b4c2a" }}>{r.quantite !== 1 ? `×${r.quantite} ` : ""}{r.menu_ingredients?.nom}</span>
                                  <span style={{ color: "#8a6238" }}>{(r.quantite * (r.menu_ingredients?.cout_unitaire || 0)).toFixed(3)} €</span>
                                </div>
                              ))}
                              {menuRecettes.some(r => r.produit_id === p.id && CHAPELURES.map(c => c.nom).includes(r.menu_ingredients?.nom)) && (
                                <>
                                  <div style={{ color: "#8a6238", fontSize: "0.66rem", fontWeight: 700, padding: "0.5rem 0 0.2rem" }}>SELON LA CHAPELURE</div>
                                  {CHAPELURES.map(chap => {
                                    const c2 = getCoutBase(p.id) + chap.cout;
                                    const pv = p.prix_vente + chap.supplement;
                                    const pc = pv > 0 ? (c2 / pv) * 100 : 0;
                                    return (
                                      <div key={chap.nom} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.73rem", padding: "0.12rem 0" }}>
                                        <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: fcColor(pc), flexShrink: 0 }} />
                                        <span style={{ color: "#6b4c2a", flex: 1 }}>{chap.nom}{chap.supplement > 0 && <span style={{ color: "#e8213a" }}> +{chap.supplement}€</span>}</span>
                                        <span style={{ color: "#888" }}>{pv.toFixed(2)}€</span>
                                        <span style={{ color: fcColor(pc), fontWeight: 600, width: "44px", textAlign: "right" as const }}>{pc.toFixed(1)}%</span>
                                        <span style={{ color: "#1f6e42", width: "48px", textAlign: "right" as const }}>{(pv - c2).toFixed(2)}€</span>
                                      </div>
                                    );
                                  })}
                                </>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div style={{ color: "#94703f", fontSize: "0.67rem", marginTop: "0.6rem", textAlign: "center" as const }}>
                    Classé par marge · chapelure simple de référence · touche un produit pour le détail
                  </div>
                  {menuProduits.length === 0 && <div style={{ color: "#94703f", textAlign: "center", padding: "3rem" }}>Aucun produit dans la carte</div>}
                </div>
              );
            })()}
          </div>
        )}

        {/* ── EVENT ── */}
        {financesView === "event" && (
          <div style={{ padding: "0.8rem 1.1rem" }}>
            {/* Sub-tabs */}
            <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.8rem" }}>
              {[{id:"historique",label:"Historique",Icon:ListChecks},{id:"form",label:"Nouvel event",Icon:Plus}].map(t => (
                <button key={t.id} onClick={() => { setEventView(t.id as any); if (t.id==="historique") loadEvents(); if (t.id==="form") { resetEventForm(); setShowEventForm(true); } }}
                  style={{ background: eventView===t.id ? "#e8213a" : "#fff", color: eventView===t.id ? "#fff" : "#8a6238", border: `1px solid ${eventView===t.id ? "#e8213a" : "#efe0c9"}`, borderRadius: "20px", padding: "0.4rem 0.85rem", fontSize: "0.78rem", fontFamily: "'Poppins', sans-serif", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
                  <t.Icon size={14} /> {t.label}
                </button>
              ))}
            </div>

            {/* Historique */}
            {eventView === "historique" && (
              <div>
                {eventsLoading && <div style={{ textAlign: "center", padding: "2rem", color: "#e8213a" }}>Chargement...</div>}
                {!eventsLoading && events.length === 0 && <div style={{ color: "#94703f", textAlign: "center", padding: "3rem", fontSize: "0.85rem" }}>Aucun event enregistré</div>}
                {events.map(ev => {
                  const locPct = ev.cout_location_mode === "pct" ? (parseFloat(ev.cout_location_pct)||0)/100 : 0;
                  const locEur = ev.cout_location_mode === "pct" ? 0 : (parseFloat(ev.cout_location)||0);
                  const coutsFixes = locEur+(parseFloat(ev.cout_personnel)||0)+(parseFloat(ev.cout_transport)||0)+(parseFloat(ev.cout_materiel)||0)+(parseFloat(ev.cout_autres)||0)+(parseFloat(ev.cout_hotel)||0)+(parseFloat(ev.cout_location_materiel)||0)+(parseFloat(ev.cout_essence)||0);
                  const taux = (ev.taux_ingredients||18)/100;
                  const seuilMin = coutsFixes / (1 - taux - locPct - TVA_PART_TTC);
                  const ca = ev.ca_realise;
                  const tva = ca != null ? ca * TVA_PART_TTC : null;
                  const profit = ca != null ? ca - ca*taux - coutsFixes - ca*locPct - (tva||0) : null;
                  const rentable = profit != null ? profit >= 0 : null;
                  return (
                    <div key={ev.id} style={{ background: "#fff8f0", border: `1.5px solid ${rentable===true?"#4caf5044":rentable===false?"#e8213a44":"#f0d8b8"}`, borderRadius: "12px", padding: "1rem", marginBottom: "0.6rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.4rem" }}>
                        <div>
                          <div style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: "bold" }}>
                            <span style={{ display: "inline-block", width: "8px", height: "8px", borderRadius: "50%", marginRight: "6px", background: rentable===true ? "#4caf50" : rentable===false ? "#e8213a" : "#c8a878" }} />{ev.nom}
                          </div>
                          {ev.date_event && <div style={{ color: "#8a6238", fontSize: "0.72rem" }}>{new Date(ev.date_event+"T12:00:00").toLocaleDateString("fr-BE", { day:"numeric", month:"long", year:"numeric" })}</div>}
                        </div>
                        <div style={{ display: "flex", gap: "0.3rem" }}>
                          <button onClick={() => loadEventForm(ev, true)} style={{ background: "#faebd7", color: "#8a6238", border: "1.5px solid #f5c842", borderRadius: "8px", padding: "0.3rem 0.6rem", fontSize: "0.72rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: "bold" }}>Modifier</button>
                          <button onClick={() => loadEventForm(ev, false)} style={{ background: "#faebd7", color: "#8a6238", border: "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.3rem 0.6rem", fontSize: "0.72rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: "bold" }}>Copier</button>
                          <button onClick={() => handleDeleteEventRenta(ev)} style={{ background: "none", color: "#94703f", border: "none", cursor: "pointer" }}><Trash2 size={15} /></button>
                        </div>
                      </div>
                      {/* Tags résumé */}
                      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: ca == null ? "0.7rem" : "0" }}>
                        <span style={{ background: "#faebd7", color: "#8a6238", fontSize: "0.7rem", borderRadius: "6px", padding: "0.2rem 0.5rem" }}>Coûts : {coutsFixes.toLocaleString("fr-BE")} €</span>
                        <span style={{ background: "#faebd7", color: "#8a6238", fontSize: "0.7rem", borderRadius: "6px", padding: "0.2rem 0.5rem" }}>Food cost : {(taux*100).toFixed(0)}%</span>
                        {tva != null && <span style={{ background: "#faebd7", color: "#8a6238", fontSize: "0.7rem", borderRadius: "6px", padding: "0.2rem 0.5rem" }}>TVA 6% : −{Math.round(tva).toLocaleString("fr-BE")} €</span>}
                        {ca != null && <span style={{ background: ca >= seuilMin ? "#f5fff8" : "#fff5f5", color: ca >= seuilMin ? "#4caf50" : "#e8213a", fontSize: "0.7rem", borderRadius: "6px", padding: "0.2rem 0.5rem", fontWeight: "bold" }}>CA réel : {ca.toLocaleString("fr-BE")} €</span>}
                        {profit != null && <span style={{ background: profit >= 0 ? "#f5fff8" : "#fff5f5", color: profit >= 0 ? "#4caf50" : "#e8213a", fontSize: "0.75rem", borderRadius: "6px", padding: "0.2rem 0.5rem", fontWeight: "900" }}>{profit >= 0 ? "+" : ""}{Math.round(profit).toLocaleString("fr-BE")} €</span>}
                      </div>

                      {/* Bilan matière : ce qui a été emporté vs ce qui a été vendu */}
                      {(() => {
                        const b = bilanMatiereEvent(ev.qte_saucisse ?? "", ev.qte_fromage ?? "", ca || 0);
                        if (!b) return null;
                        return (
                          <div style={{ background: "#fffdf5", border: "1.5px solid #f5c842", borderRadius: "10px", padding: "0.7rem 0.9rem", marginTop: "0.6rem" }}>
                            <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold", marginBottom: "0.4rem" }}>BILAN MATIÈRE</div>
                            <div style={{ color: "#3d1a0a", fontSize: "0.78rem" }}>
                              {b.cartonsS > 0 && <>{b.cartonsS} carton{b.cartonsS > 1 ? "s" : ""} saucisse</>}
                              {b.cartonsS > 0 && b.cartonsF > 0 ? " · " : ""}
                              {b.cartonsF > 0 && <>{b.cartonsF} carton{b.cartonsF > 1 ? "s" : ""} fromage</>}
                              <span style={{ color: "#8a6238" }}> ({Math.round(b.saucisses)} saucisses · {Math.round(b.morceaux)} morceaux)</span>
                            </div>
                            <div style={{ color: "#3d1a0a", fontSize: "0.78rem", marginTop: "0.25rem" }}>
                              → <b>{Math.floor(b.possibles)} corndogs possibles</b>
                              <span style={{ color: "#8a6238" }}> · {b.coutEmporte.toFixed(0)} € emportés · limité par le {b.limitant}</span>
                            </div>
                            {b.vendus != null && (
                              <>
                                <div style={{ color: "#3d1a0a", fontSize: "0.78rem", marginTop: "0.25rem" }}>
                                  ≈ <b>{Math.round(b.vendus)} vendus</b> · reste{" "}
                                  <b style={{ color: b.reste! < 0 ? "#e8213a" : "#3d1a0a" }}>{Math.round(b.reste!)}</b> pièces
                                </div>
                                <div style={{ color: b.tauxReel! > taux ? "#e8213a" : "#1f6e42", fontSize: "0.78rem", fontWeight: 700, marginTop: "0.25rem" }}>
                                  Food cost réel ≈ {(b.tauxReel! * 100).toFixed(1)} %
                                  <span style={{ color: "#8a6238", fontWeight: 400 }}> (estimé à {(taux * 100).toFixed(0)} %)</span>
                                </div>
                                {b.reste! < 0 && (
                                  <div style={{ color: "#b45309", fontSize: "0.68rem", marginTop: "0.25rem" }}>
                                    Plus vendu que de marchandise emportée : soit un réapprovisionnement sur place, soit des ventes autres que des corndogs.
                                  </div>
                                )}
                              </>
                            )}
                          </div>
                        );
                      })()}

                      {/* Objectif de bénéfice personnalisé */}
                      {ca == null && ev.objectif_benefice > 0 && (() => {
                        const obj = parseFloat(ev.objectif_benefice);
                        const caObjectif = (obj + coutsFixes) / (1 - taux - locPct - TVA_PART_TTC);
                        const foodCostObj = caObjectif * taux;
                        return (
                          <div style={{ background: "linear-gradient(135deg,#3d1a0a,#5a2a12)", borderRadius: "10px", padding: "0.8rem 1rem", marginBottom: "0.6rem", color: "#fff" }}>
                            <div style={{ color: "#f5c842", fontSize: "0.68rem", fontWeight: "bold", marginBottom: "0.2rem" }}>POUR {obj.toLocaleString("fr-BE")} € DE BÉNÉFICE</div>
                            <div style={{ fontSize: "1.5rem", fontWeight: "900" }}>{Math.ceil(caObjectif).toLocaleString("fr-BE")} € <span style={{ fontSize: "0.8rem", fontWeight: "normal", color: "#f0d8b8" }}>de CA à faire</span></div>
                            <div style={{ color: "#f0d8b8", fontSize: "0.68rem", marginTop: "0.2rem" }}>≈ {Math.ceil(foodCostObj).toLocaleString("fr-BE")} € de food cost · {Math.ceil(caObjectif/PRIX_CORNDOG_EVENT).toLocaleString("fr-BE")} corndogs à {PRIX_CORNDOG_EVENT.toFixed(2).replace(".", ",")} €</div>
                          </div>
                        );
                      })()}
                      {/* Event pas encore eu lieu → projection */}
                      {ca == null && (
                        <div style={{ background: "#faebd7", borderRadius: "10px", padding: "0.7rem 0.8rem" }}>
                          <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: "600", marginBottom: "0.5rem" }}>OBJECTIFS CA POUR ÊTRE RENTABLE</div>
                          {[
                            { label: "Seuil minimum", mult: 1, color: "#e8213a" },
                            { label: "+25% marge", mult: 1.25, color: "#f5a623" },
                            { label: "+50% marge", mult: 1.5, color: "#4caf50" },
                          ].map(({ label, mult, color }) => {
                            const caObj = seuilMin * mult;
                            const foodCost = caObj * taux;
                            const profitObj = caObj - foodCost - coutsFixes - caObj*locPct - caObj*TVA_PART_TTC;
                            return (
                              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.3rem 0", borderTop: "1px solid #f0d8b8" }}>
                                <div>
                                  <div style={{ color: "#3d1a0a", fontSize: "0.78rem", fontWeight: "bold" }}>{Math.ceil(caObj).toLocaleString("fr-BE")} € CA</div>
                                  <div style={{ color: "#8a6238", fontSize: "0.65rem" }}>Food cost : {Math.ceil(foodCost).toLocaleString("fr-BE")} € · ≈ {Math.ceil(caObj/PRIX_CORNDOG_EVENT).toLocaleString("fr-BE")} corndogs</div>
                                </div>
                                <div style={{ color, fontSize: "0.85rem", fontWeight: "900" }}>
                                  {mult === 1 ? "0 €" : `+${Math.round(profitObj).toLocaleString("fr-BE")} €`}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      {/* Event eu lieu avec CA → barre de progression vs seuil */}
                      {ca != null && (
                        <div style={{ marginTop: "0.5rem" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.65rem", color: "#8a6238", marginBottom: "0.2rem" }}>
                            <span>0 €</span><span>Seuil {Math.ceil(seuilMin).toLocaleString("fr-BE")} €</span>
                          </div>
                          <div style={{ background: "#f0d8b8", borderRadius: "4px", height: "8px" }}>
                            <div style={{ background: profit! >= 0 ? "#4caf50" : "#e8213a", height: "8px", borderRadius: "4px", width: `${Math.min(100, (ca / seuilMin) * 100).toFixed(0)}%`, transition: "width 0.4s" }} />
                          </div>
                          <div style={{ color: "#8a6238", fontSize: "0.65rem", marginTop: "0.2rem" }}>Food cost réel : {Math.ceil(ca * taux).toLocaleString("fr-BE")} €</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Formulaire */}
            {eventView === "form" && showEventForm && (
              <div>
                <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "14px", padding: "1rem", marginBottom: "1rem" }}>
                  <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem", marginBottom: "0.8rem" }}>{editingEventId ? "Modifier l'event" : "Nouvel event"}</div>
                  <div style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <input value={eventNom} onChange={e => setEventNom(e.target.value)} placeholder="Nom de l'event *"
                      style={{ background: "#faebd7", border: "1.5px solid #f5c842", color: "#3d1a0a", padding: "0.7rem 1rem", borderRadius: "8px", fontSize: "0.9rem", outline: "none", flex: 2, fontFamily: "'Poppins', sans-serif" }} />
                    <input type="date" value={eventDate} onChange={e => setEventDate(e.target.value)}
                      style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem 0.8rem", borderRadius: "8px", fontSize: "0.85rem", outline: "none", flex: 1, fontFamily: "'Poppins', sans-serif" }} />
                  </div>
                  <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "600", margin: "0.6rem 0 0.4rem" }}>COÛTS DE L'EVENT</div>
                  {/* Location / loyer : € fixe ou % du CA */}
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.45rem" }}>
                    <div style={{ color: "#3d1a0a", fontSize: "0.82rem", flex: 1 }}>Location / place</div>
                    <div style={{ display: "flex", background: "#faebd7", border: "1.5px solid #f0d8b8", borderRadius: "8px", overflow: "hidden", marginRight: "0.3rem" }}>
                      <button onClick={() => setEventLocationMode("eur")} style={{ background: eventLocationMode==="eur" ? "#f5c842" : "transparent", color: "#3d1a0a", border: "none", padding: "0.3rem 0.55rem", fontSize: "0.72rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>€</button>
                      <button onClick={() => setEventLocationMode("pct")} style={{ background: eventLocationMode==="pct" ? "#f5c842" : "transparent", color: "#3d1a0a", border: "none", padding: "0.3rem 0.55rem", fontSize: "0.72rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>%</button>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", background: "#faebd7", border: "1.5px solid #f0d8b8", borderRadius: "8px", overflow: "hidden" }}>
                      {eventLocationMode === "eur" ? (
                        <>
                          <input value={eventLocation} onChange={e => setEventLocation(e.target.value.replace(",", "."))} inputMode="decimal" type="text" placeholder="0"
                            style={{ background: "transparent", border: "none", color: "#3d1a0a", padding: "0.55rem 0.5rem", fontSize: "0.9rem", outline: "none", width: "85px", fontFamily: "'Poppins', sans-serif", textAlign: "right" }} />
                          <span style={{ color: "#8a6238", paddingRight: "0.5rem", fontSize: "0.85rem" }}>€</span>
                        </>
                      ) : (
                        <>
                          <input value={eventLocationPct} onChange={e => setEventLocationPct(e.target.value.replace(",", "."))} inputMode="decimal" type="text" placeholder="0"
                            style={{ background: "transparent", border: "none", color: "#3d1a0a", padding: "0.55rem 0.5rem", fontSize: "0.9rem", outline: "none", width: "85px", fontFamily: "'Poppins', sans-serif", textAlign: "right" }} />
                          <span style={{ color: "#8a6238", paddingRight: "0.5rem", fontSize: "0.85rem" }}>% du CA</span>
                        </>
                      )}
                    </div>
                  </div>
                  {[
                    { label: "Personnel", val: eventPersonnel, set: setEventPersonnel },
                    { label: "Transport", val: eventTransport, set: setEventTransport },
                    { label: "Matériel", val: eventMateriel, set: setEventMateriel },
                    { label: "Autres frais", val: eventAutres, set: setEventAutres },
                    { label: "Hôtel", val: eventHotel, set: setEventHotel },
                    { label: "Location matériel", val: eventLocationMateriel, set: setEventLocationMateriel },
                    { label: "Essence", val: eventEssence, set: setEventEssence },
                  ].map(({ label, val, set }) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.45rem" }}>
                      <div style={{ color: "#3d1a0a", fontSize: "0.82rem", flex: 1 }}>{label}</div>
                      <div style={{ display: "flex", alignItems: "center", background: "#faebd7", border: "1.5px solid #f0d8b8", borderRadius: "8px", overflow: "hidden" }}>
                        <input value={val} onChange={e => set(e.target.value.replace(",", "."))} inputMode="decimal" type="text" placeholder="0"
                          style={{ background: "transparent", border: "none", color: "#3d1a0a", padding: "0.55rem 0.5rem", fontSize: "0.9rem", outline: "none", width: "85px", fontFamily: "'Poppins', sans-serif", textAlign: "right" }} />
                        <span style={{ color: "#8a6238", paddingRight: "0.5rem", fontSize: "0.85rem" }}>€</span>
                      </div>
                    </div>
                  ))}
                  <div style={{ margin: "0.6rem 0" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
                      <div style={{ color: "#3d1a0a", fontSize: "0.82rem", flex: 1 }}>Food cost</div>
                      <div style={{ display: "flex", background: "#faebd7", border: "1.5px solid #f0d8b8", borderRadius: "8px", overflow: "hidden" }}>
                        <button onClick={() => setEventFoodCostMode("pct")} style={{ background: eventFoodCostMode==="pct" ? "#f5c842" : "transparent", color: "#3d1a0a", border: "none", padding: "0.3rem 0.7rem", fontSize: "0.75rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>%</button>
                        <button onClick={() => setEventFoodCostMode("eur")} style={{ background: eventFoodCostMode==="eur" ? "#f5c842" : "transparent", color: "#3d1a0a", border: "none", padding: "0.3rem 0.7rem", fontSize: "0.75rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>€</button>
                      </div>
                    </div>
                    {eventFoodCostMode === "pct" ? (
                      <div style={{ display: "flex", alignItems: "center", background: "#faebd7", border: "1.5px solid #f5c842", borderRadius: "8px", overflow: "hidden" }}>
                        <input value={eventTauxIngredients} onChange={e => setEventTauxIngredients(e.target.value.replace(",", "."))} inputMode="decimal" type="text" placeholder="18"
                          style={{ background: "transparent", border: "none", color: "#3d1a0a", padding: "0.6rem 1rem", fontSize: "0.95rem", outline: "none", flex: 1, fontFamily: "'Poppins', sans-serif" }} />
                        <span style={{ color: "#8a6238", paddingRight: "0.8rem", fontSize: "0.9rem" }}>%</span>
                      </div>
                    ) : (
                      <div style={{ display: "flex", alignItems: "center", background: "#faebd7", border: "1.5px solid #f5c842", borderRadius: "8px", overflow: "hidden" }}>
                        <input value={eventFoodCostEur} onChange={e => setEventFoodCostEur(e.target.value.replace(",", "."))} inputMode="decimal" type="text" placeholder="Montant ingrédients (€)"
                          style={{ background: "transparent", border: "none", color: "#3d1a0a", padding: "0.6rem 1rem", fontSize: "0.95rem", outline: "none", flex: 1, fontFamily: "'Poppins', sans-serif" }} />
                        <span style={{ color: "#8a6238", paddingRight: "0.8rem", fontSize: "0.9rem" }}>€</span>
                      </div>
                    )}
                  </div>
                  <div style={{ margin: "0.6rem 0" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
                      <div style={{ color: "#3d1a0a", fontSize: "0.82rem", flex: 1 }}>TVA</div>
                      <span style={{ background: "#faebd7", color: "#8a6238", fontSize: "0.68rem", fontWeight: 600, borderRadius: "6px", padding: "0.15rem 0.45rem" }}>automatique</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", background: "#f5efe3", border: "1.5px solid #f0d8b8", borderRadius: "8px", overflow: "hidden" }}>
                      <div style={{ color: "#3d1a0a", padding: "0.6rem 1rem", fontSize: "0.95rem", flex: 1, fontFamily: "'Poppins', sans-serif" }}>
                        6 %
                        {(parseFloat(eventCaRealise) || 0) > 0 && (
                          <span style={{ color: "#e8213a", fontWeight: 700 }}> · −{Math.round((parseFloat(eventCaRealise)||0) * TVA_PART_TTC).toLocaleString("fr-BE")} €</span>
                        )}
                      </div>
                      <span style={{ color: "#8a6238", paddingRight: "0.8rem", fontSize: "0.75rem" }}>du CA TTC</span>
                    </div>
                    <div style={{ color: "#8a6238", fontSize: "0.65rem", marginTop: "0.25rem" }}>
                      Déduite automatiquement du bénéfice et du seuil de rentabilité.
                    </div>
                  </div>
                  <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "600", margin: "0.6rem 0 0.4rem" }}>MARCHANDISE EMPORTÉE (optionnel)</div>
                  {[
                    { label: "Cartons de saucisse", val: eventQteSaucisse, set: setEventQteSaucisse },
                    { label: "Cartons de fromage", val: eventQteFromage, set: setEventQteFromage },
                  ].map(({ label, val, set }) => (
                    <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginBottom: "0.4rem" }}>
                      <div style={{ color: "#3d1a0a", fontSize: "0.82rem", flex: 1 }}>{label}</div>
                      <div style={{ display: "flex", alignItems: "center", background: "#faebd7", border: "1.5px solid #f0d8b8", borderRadius: "8px", overflow: "hidden", width: "48%" }}>
                        <input value={val} onChange={e => set(e.target.value.replace(",", "."))} inputMode="decimal" type="text" placeholder="0"
                          style={{ background: "transparent", border: "none", color: "#3d1a0a", padding: "0.6rem 0.9rem", fontSize: "0.95rem", outline: "none", flex: 1, width: "100%", fontFamily: "'Poppins', sans-serif" }} />
                        <span style={{ color: "#8a6238", paddingRight: "0.8rem", fontSize: "0.85rem" }}>cartons</span>
                      </div>
                    </div>
                  ))}
                  <div style={{ color: "#8a6238", fontSize: "0.65rem", marginBottom: "0.2rem" }}>
                    Sert à mesurer le food cost réel et le reste de marchandise. Un corndog = 1 pièce de garniture.
                  </div>

                  <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "600", margin: "0.6rem 0 0.4rem" }}>OBJECTIF DE BÉNÉFICE (avant l'event)</div>
                  <div style={{ display: "flex", alignItems: "center", background: "#faebd7", border: "1.5px solid #f5c84266", borderRadius: "8px", overflow: "hidden", marginBottom: "0.3rem" }}>
                    <input value={eventObjectif} onChange={e => setEventObjectif(e.target.value.replace(",", "."))} inputMode="decimal" type="text" placeholder="Ex: 5000"
                      style={{ background: "transparent", border: "none", color: "#3d1a0a", padding: "0.7rem 1rem", fontSize: "0.95rem", outline: "none", flex: 1, fontFamily: "'Poppins', sans-serif" }} />
                    <span style={{ color: "#8a6238", paddingRight: "0.8rem", fontSize: "0.9rem" }}>€ de bénéf.</span>
                  </div>
                  <div style={{ color: "#94703f", fontSize: "0.68rem", marginBottom: "0.8rem" }}>On te dira le CA à faire pour atteindre cet objectif tant que le CA réel n'est pas rentré.</div>

                  <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "600", margin: "0.6rem 0 0.4rem" }}>CA RÉALISÉ (optionnel — après l'event)</div>
                  <div style={{ display: "flex", alignItems: "center", background: "#faebd7", border: "1.5px solid #4caf5044", borderRadius: "8px", overflow: "hidden", marginBottom: "0.8rem" }}>
                    <input value={eventCaRealise} onChange={e => setEventCaRealise(e.target.value.replace(",", "."))} inputMode="decimal" type="text" placeholder="0"
                      style={{ background: "transparent", border: "none", color: "#3d1a0a", padding: "0.7rem 1rem", fontSize: "0.95rem", outline: "none", flex: 1, fontFamily: "'Poppins', sans-serif" }} />
                    <span style={{ color: "#8a6238", paddingRight: "0.8rem", fontSize: "0.9rem" }}>€</span>
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button onClick={calculerEvent} style={{ flex: 1, background: "#faebd7", color: "#3d1a0a", border: "1.5px solid #f0d8b8", padding: "0.8rem", borderRadius: "10px", fontWeight: "bold", fontSize: "0.9rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>Calculer</button>
                    <button onClick={handleSaveEvent} style={{ flex: 2, background: "#e8213a", color: "#fff", border: "none", padding: "0.8rem", borderRadius: "10px", fontWeight: "bold", fontSize: "0.9rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>Sauvegarder</button>
                  </div>
                </div>

                {eventResultat && (
                  <div>
                    <div style={{ background: "#fff5f5", border: "1.5px solid #e8213a44", borderRadius: "14px", padding: "1.2rem", marginBottom: "0.8rem", textAlign: "center" }}>
                      <div style={{ color: "#e8213a", fontSize: "0.72rem", fontWeight: "600" }}>COÛTS TOTAUX</div>
                      <div style={{ color: "#e8213a", fontSize: "1.6rem", fontWeight: "900" }}>{eventResultat.coutsFixes.toLocaleString("fr-BE", { minimumFractionDigits: 2 })} €</div>
                      <div style={{ margin: "0.5rem 0", borderTop: "1px solid #f0d8b8" }} />
                      <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "600" }}>CA MINIMUM POUR ÊTRE RENTABLE</div>
                      <div style={{ color: "#3d1a0a", fontSize: "2rem", fontWeight: "900" }}>{Math.ceil(eventResultat.seuilMin).toLocaleString("fr-BE")} €</div>
                      <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>({(eventResultat.taux*100).toFixed(0)}% ingrédients · TVA 6% incluse)</div>
                      {eventResultat.tva > 0 && (
                        <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.3rem" }}>
                          TVA à reverser : <b style={{ color: "#e8213a" }}>−{Math.round(eventResultat.tva).toLocaleString("fr-BE")} €</b> (6/106 du CA)
                        </div>
                      )}
                      {eventResultat.profitRealise != null && (
                        <div style={{ marginTop: "0.8rem", background: eventResultat.profitRealise >= 0 ? "#f5fff8" : "#fff5f5", borderRadius: "10px", padding: "0.7rem", border: `1.5px solid ${eventResultat.profitRealise >= 0 ? "#4caf5044" : "#e8213a44"}` }}>
                          <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>RÉSULTAT RÉEL (CA {eventResultat.ca.toLocaleString("fr-BE")} €)</div>
                          <div style={{ color: eventResultat.profitRealise >= 0 ? "#4caf50" : "#e8213a", fontSize: "1.8rem", fontWeight: "900" }}>
                            {eventResultat.profitRealise >= 0 ? "+" : ""}{Math.round(eventResultat.profitRealise).toLocaleString("fr-BE")} €
                          </div>
                          <div style={{ color: "#8a6238", fontSize: "0.72rem" }}>{eventResultat.profitRealise >= 0 ? "Rentable" : "Non rentable"}</div>
                        </div>
                      )}
                    </div>
                    <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "bold", marginBottom: "0.6rem" }}>PROJECTION</div>
                      {[1, 1.25, 1.5, 2].map((mult, i) => {
                        const ca = eventResultat.seuilMin * mult;
                        const profit = ca - ca*eventResultat.taux - eventResultat.coutsFixes - ca*(eventResultat.locPct||0) - ca*TVA_PART_TTC;
                        return (
                          <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.45rem 0.6rem", borderRadius: "8px", marginBottom: "0.3rem", background: i===0?"#faebd7":profit>0?"#f5fff8":"#fff5f5", border:`1px solid ${i===0?"#f0d8b8":profit>0?"#4caf5033":"#e8213a33"}` }}>
                            <div>
                              <div style={{ color: "#3d1a0a", fontSize: "0.85rem", fontWeight: "bold" }}>{Math.ceil(ca).toLocaleString("fr-BE")} € CA</div>
                              <div style={{ color: "#8a6238", fontSize: "0.67rem" }}>Ingr. : -{Math.ceil(ca*eventResultat.taux).toLocaleString("fr-BE")} €</div>
                            </div>
                            <div style={{ color: i===0?"#8a6238":profit>0?"#4caf50":"#e8213a", fontSize: "1rem", fontWeight: "900" }}>
                              {i===0 ? "0 €" : (profit>0?"+":"")+Math.round(profit).toLocaleString("fr-BE")+" €"}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── TÂCHES ── */}
        {financesView === "taches" && (
          <div style={{ padding: "0.8rem 1.1rem" }}>
            <button onClick={() => { setTodoLabel(""); setTodoDeadline(""); setTodoPoints("1"); setTodoRecurrente(false); setShowAddTodoTache(true); }} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.7rem 1.2rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.85rem", cursor: "pointer", marginBottom: "1rem", display: "flex", alignItems: "center", gap: "6px" }}><Plus size={14} /> Ajouter une tâche</button>
            <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "bold", marginBottom: "0.5rem" }}>À FAIRE</div>
            {todoTaches.filter(t => t.statut === "a_faire").length === 0 && (<div style={{ color: "#94703f", fontSize: "0.85rem", textAlign: "center", padding: "1.5rem" }}>Aucune tâche en cours</div>)}
            {todoTaches.filter(t => t.statut === "a_faire").sort((a,b) => (a.deadline||"9999").localeCompare(b.deadline||"9999")).map(t => {
              const enRetard = t.deadline && t.deadline < new Date().toISOString().slice(0,10);
              return (
                <div key={t.id} style={{ background: "#fff8f0", border: "1.5px solid " + (enRetard ? "#e8213a55" : "#f0d8b8"), borderRadius: "12px", padding: "1rem", marginBottom: "0.5rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: "bold" }}>{t.label}</div>
                      <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.4rem", flexWrap: "wrap" }}>
                        {t.deadline && <span style={{ background: enRetard ? "#fff0f0" : "#faebd7", color: enRetard ? "#e8213a" : "#8a6238", fontSize: "0.72rem", borderRadius: "8px", padding: "0.2rem 0.5rem" }}>{enRetard ? "" : ""}{new Date(t.deadline + "T12:00:00").toLocaleDateString("fr-BE", { day: "numeric", month: "short" })}</span>}
                        <span style={{ background: "#fff8e6", color: "#e8a623", fontSize: "0.72rem", borderRadius: "8px", padding: "0.2rem 0.5rem" }}>{t.points} pt{t.points > 1 ? "s" : ""}</span>
                        {t.recurrente && <span style={{ background: "#e6f0ff", color: "#6ab0ff", fontSize: "0.72rem", borderRadius: "8px", padding: "0.2rem 0.5rem" }}>{t.frequence}</span>}
                      </div>
                    </div>
                    <button onClick={() => handleCompleteTodoTache(t)} style={{ background: "#4caf50", color: "#fff", border: "none", padding: "0.5rem 0.8rem", borderRadius: "8px", fontSize: "0.85rem", fontWeight: "bold", cursor: "pointer", whiteSpace: "nowrap", fontFamily: "'Poppins', sans-serif" }}>J'ai fait</button>
                  </div>
                </div>
              );
            })}
            <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "bold", margin: "1rem 0 0.5rem" }}>HISTORIQUE</div>
            {todoTaches.filter(t => t.statut === "fait").length === 0 && (<div style={{ color: "#94703f", fontSize: "0.85rem", textAlign: "center", padding: "1rem" }}>Aucune tâche complétée</div>)}
            {todoTaches.filter(t => t.statut === "fait").sort((a,b) => (b.completed_at||"").localeCompare(a.completed_at||"")).slice(0, 10).map(t => (
              <div key={t.id} style={{ background: "#f5fff8", border: "1.5px solid #4caf5033", borderRadius: "12px", padding: "0.8rem 1rem", marginBottom: "0.4rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: "#3d1a0a", fontSize: "0.9rem", fontWeight: "bold" }}>{t.label}</div>
                    <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.2rem" }}>{t.completed_by} · {t.completed_at ? new Date(t.completed_at).toLocaleDateString("fr-BE", { day: "numeric", month: "short" }) : ""}</div>
                  </div>
                  <span style={{ background: "#fff8e6", color: "#e8a623", fontSize: "0.78rem", borderRadius: "8px", padding: "0.2rem 0.5rem", fontWeight: "bold" }}>+{t.points} pt{t.points > 1 ? "s" : ""}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modals */}
        {showAddTodoTache && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
            <div style={{ background: "#fff8f0", borderRadius: "16px 16px 0 0", padding: "1.2rem", width: "100%", display: "flex", flexDirection: "column", gap: "0.7rem", maxHeight: "90vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Nouvelle tâche</div>
                <button onClick={() => setShowAddTodoTache(false)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              <input value={todoLabel} onChange={e => setTodoLabel(e.target.value)} placeholder="Titre de la tâche..." style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <input type="date" value={todoDeadline} onChange={e => setTodoDeadline(e.target.value)} style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", flex: 1, boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
                <input value={todoPoints} onChange={e => setTodoPoints(e.target.value.replace(/[^0-9]/g, ""))} placeholder="Pts" inputMode="numeric" style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "5rem", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <input type="checkbox" id="todoRec2" checked={todoRecurrente} onChange={e => setTodoRecurrente(e.target.checked)} style={{ width: "1.1rem", height: "1.1rem", accentColor: "#f5c842", cursor: "pointer" }} />
                <label htmlFor="todoRec2" style={{ color: "#3d1a0a", fontSize: "0.85rem", cursor: "pointer" }}>Tâche récurrente</label>
              </div>
              {todoRecurrente && (
                <select value={todoFrequence} onChange={e => setTodoFrequence(e.target.value)} style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", fontFamily: "'Poppins', sans-serif" }}>
                  <option value="hebdo">Hebdomadaire</option>
                  <option value="mensuel">Mensuel</option>
                </select>
              )}
              <button onClick={handleAddTodoTache} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%", fontFamily: "'Poppins', sans-serif" }}>Ajouter</button>
            </div>
          </div>
        )}

        {showAddDette && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
            <div style={{ background: "#fff8f0", borderRadius: "16px 16px 0 0", padding: "1.2rem", width: "100%", display: "flex", flexDirection: "column", gap: "0.7rem", maxHeight: "90vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Nouvelle dette</div>
                <button onClick={() => setShowAddDette(false)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              <input value={newDetteNom} onChange={e => setNewDetteNom(e.target.value)} placeholder="Nom (ex: TVA Monab)" style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              <input value={newDetteMontant} onChange={e => setNewDetteMontant(e.target.value.replace(",", "."))} placeholder="Montant total dû (€)" inputMode="decimal" type="text" style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              <select value={newDetteCategorie} onChange={e => setNewDetteCategorie(e.target.value)} style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                <option value="cotisation">ONSS / Cotisations</option>
                <option value="impots">Impôts</option>
                <option value="tva">TVA</option>
                <option value="fournisseur">Fournisseur</option>
                <option value="prive">Privé</option>
                <option value="autre">Autre</option>
              </select>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <input type="checkbox" id="avecPlan" checked={newDetteAvecPlan} onChange={e => setNewDetteAvecPlan(e.target.checked)} style={{ width: "1.1rem", height: "1.1rem", accentColor: "#4caf50", cursor: "pointer" }} />
                <label htmlFor="avecPlan" style={{ color: "#3d1a0a", fontSize: "0.85rem", cursor: "pointer" }}>Plan de paiement</label>
              </div>
              {newDetteAvecPlan && (
                <input value={newDetteMensualite} onChange={e => setNewDetteMensualite(e.target.value.replace(",", "."))} placeholder="Mensualité (€/mois)" inputMode="decimal" type="text" style={{ background: "#faebd7", border: "1px solid #4caf5088", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              )}
              <button onClick={handleAddDette} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%", fontFamily: "'Poppins', sans-serif" }}>Enregistrer</button>
            </div>
          </div>
        )}

        {showAddCharge && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-start", paddingTop: "10vh", justifyContent: "center" }} onClick={() => setShowAddCharge(false)}>
            <div style={{ background: "#fff8f0", borderRadius: "16px", padding: "1.2rem", width: "calc(100% - 2rem)", maxWidth: "420px", display: "flex", flexDirection: "column", gap: "0.7rem", maxHeight: "80vh", overflowY: "auto" }} onClick={e => e.stopPropagation()}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Nouvelle charge fixe</div>
                <button onClick={() => setShowAddCharge(false)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              <input autoFocus value={newChargeNom} onChange={e => setNewChargeNom(e.target.value)} placeholder="Nom (ex: Loyer)" style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "1rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              <input value={newChargeMontant} onChange={e => setNewChargeMontant(e.target.value.replace(",", "."))} placeholder="Montant mensuel (€)" inputMode="decimal" type="text" style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "1rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              <select value={newChargeCategorie} onChange={e => setNewChargeCategorie(e.target.value)} style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                <option value="loyer">Loyer</option>
                <option value="energie">Énergie</option>
                <option value="telecom">Télécom</option>
                <option value="voiture">Voiture</option>
                <option value="salaire">Salaire gérant</option>
                <option value="comptable">Comptable</option>
                <option value="cotisation">Cotisation</option>
                <option value="marketing">Marketing</option>
                <option value="personnel">Personnel</option>
                <option value="autre">Autre</option>
              </select>
              <button onClick={handleAddCharge} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%", fontFamily: "'Poppins', sans-serif" }}>Enregistrer</button>
            </div>
          </div>
        )}

        {/* Modal paiement partiel */}
        {editingDette && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
            <div style={{ background: "#fff8f0", borderRadius: "16px", padding: "1.4rem", width: "100%", maxWidth: "380px", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Paiement partiel — {editingDette.nom}</div>
              <div style={{ color: "#8a6238", fontSize: "0.82rem" }}>Restant: <strong>{parseFloat(editingDette.montant_restant).toLocaleString("fr-BE", { minimumFractionDigits: 2 })} €</strong></div>
              <input value={paiementPartiel} onChange={e => setPaiementPartiel(e.target.value.replace(",", "."))} placeholder="Montant payé (€)" inputMode="decimal" type="text"
                style={{ background: "#faebd7", border: "1.5px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "1rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              {(() => {
                const m = parseFloat(paiementPartiel.replace(",", "."));
                if (isNaN(m) || m <= 0) return null;
                const avant = Math.round(Number(editingDette.montant_restant) * 100) / 100;
                const apres = Math.max(0, Math.round((avant - m) * 100) / 100);
                return (
                  <div style={{ color: apres < 0.005 ? "#1f6e42" : "#8a6238", fontSize: "0.8rem", background: "#faebd7", borderRadius: "8px", padding: "0.5rem 0.7rem" }}>
                    Après ce paiement : <strong>{apres.toLocaleString("fr-BE", { minimumFractionDigits: 2 })} €</strong>
                    {apres < 0.005 && " — dette soldée"}
                    {m > avant + 0.005 && <div style={{ color: "#c98a17", marginTop: "0.2rem" }}>⚠ Montant supérieur au restant de {(m - avant).toFixed(2)} €</div>}
                  </div>
                );
              })()}
              <div style={{ display: "flex", gap: "0.6rem" }}>
                <button onClick={() => setEditingDette(null)} style={{ flex: 1, background: "#faebd7", color: "#8a6238", border: "1.5px solid #f0d8b8", padding: "0.8rem", borderRadius: "10px", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>Annuler</button>
                <button onClick={() => handlePayerPartielDette(editingDette)} disabled={paiementEnCours} style={{ flex: 2, background: paiementEnCours ? "#c8a878" : "#e8213a", color: "#fff", border: "none", padding: "0.8rem", borderRadius: "10px", fontWeight: "bold", cursor: paiementEnCours ? "default" : "pointer", fontFamily: "'Poppins', sans-serif" }}>{paiementEnCours ? "..." : "Confirmer"}</button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL MODIFIER DETTE */}
        {editDetteForm && (
          <div onClick={() => setEditDetteForm(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "8vh", overflowY: "auto" }}>
            <div onClick={e => e.stopPropagation()} style={{ background: "#fff8f0", borderRadius: "16px", padding: "1.4rem", width: "90%", maxWidth: "380px", display: "flex", flexDirection: "column", gap: "0.7rem", marginBottom: "2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Modifier la dette</div>
                <button onClick={() => setEditDetteForm(null)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              <input value={editDetteForm.nom} onChange={e => setEditDetteForm({ ...editDetteForm, nom: e.target.value })} placeholder="Nom"
                style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              <select value={editDetteForm.categorie} onChange={e => setEditDetteForm({ ...editDetteForm, categorie: e.target.value })}
                style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                <option value="cotisation">ONSS / Cotisations</option>
                <option value="impots">Impôts</option>
                <option value="tva">TVA</option>
                <option value="fournisseur">Fournisseur</option>
                <option value="prive">Privé</option>
                <option value="energie">Énergie</option>
                <option value="autre">Autre</option>
              </select>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <div style={{ flex: 1 }}>
                  <label style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold" }}>MONTANT TOTAL</label>
                  <input value={editDetteForm.montant_initial} onChange={e => setEditDetteForm({ ...editDetteForm, montant_initial: e.target.value.replace(",", ".") })} inputMode="decimal"
                    style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold" }}>RESTANT</label>
                  <input value={editDetteForm.montant_restant} onChange={e => setEditDetteForm({ ...editDetteForm, montant_restant: e.target.value.replace(",", ".") })} inputMode="decimal"
                    style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", marginTop: "0.2rem" }}>
                <input type="checkbox" id="editDettePlan" checked={!!editDetteForm.avec_plan} onChange={e => setEditDetteForm({ ...editDetteForm, avec_plan: e.target.checked })} style={{ width: "1.1rem", height: "1.1rem", accentColor: "#4caf50", cursor: "pointer" }} />
                <label htmlFor="editDettePlan" style={{ color: "#3d1a0a", fontSize: "0.85rem", cursor: "pointer" }}>Plan de paiement mensuel</label>
              </div>
              {editDetteForm.avec_plan && (
                <input value={editDetteForm.mensualite || ""} onChange={e => setEditDetteForm({ ...editDetteForm, mensualite: e.target.value.replace(",", ".") })} placeholder="Mensualité (€/mois)" inputMode="decimal"
                  style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              )}
              <button onClick={handleSaveEditDette} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%", fontFamily: "'Poppins', sans-serif" }}>Enregistrer</button>
            </div>
          </div>
        )}

        {/* MODAL AJOUTER PÉRIODE */}
        {showAddPeriode && (
          <div onClick={() => setShowAddPeriode(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "10vh" }}>
            <div onClick={e => e.stopPropagation()} style={{ background: "#fff8f0", borderRadius: "16px", padding: "1.4rem", width: "90%", maxWidth: "380px", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Nouvelle période</div>
                <button onClick={() => setShowAddPeriode(false)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              <input autoFocus value={newPeriodeNom} onChange={e => setNewPeriodeNom(e.target.value)} placeholder="Nom (ex: Vacances de Toussaint)"
                style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              <select value={newPeriodeType} onChange={e => setNewPeriodeType(e.target.value)}
                style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                <option value="vacances">Vacances scolaires</option>
                <option value="scolaire">Période scolaire</option>
                <option value="soldes">Soldes</option>
                <option value="examens">Blocus / examens</option>
                <option value="ramadan">Ramadan</option>
                <option value="event">Event / braderie</option>
                <option value="autre">Autre</option>
              </select>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <div style={{ flex: 1 }}>
                  <label style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold" }}>DÉBUT</label>
                  <input type="date" value={newPeriodeDebut} onChange={e => setNewPeriodeDebut(e.target.value)}
                    style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem", borderRadius: "8px", fontSize: "0.9rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold" }}>FIN</label>
                  <input type="date" value={newPeriodeFin} onChange={e => setNewPeriodeFin(e.target.value)}
                    style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem", borderRadius: "8px", fontSize: "0.9rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
                </div>
              </div>
              <button onClick={handleAddPeriode} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%", fontFamily: "'Poppins', sans-serif" }}>Enregistrer</button>
            </div>
          </div>
        )}

        {/* MODAL MODIFIER CHARGE */}
        {editingCharge && (
          <div onClick={() => setEditingCharge(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "10vh" }}>
            <div onClick={e => e.stopPropagation()} style={{ background: "#fff8f0", borderRadius: "16px", padding: "1.4rem", width: "90%", maxWidth: "380px", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Modifier la charge</div>
                <button onClick={() => setEditingCharge(null)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              <input value={editingCharge.nom} onChange={e => setEditingCharge({ ...editingCharge, nom: e.target.value })} placeholder="Nom"
                style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              <input value={editingCharge.montant} onChange={e => setEditingCharge({ ...editingCharge, montant: e.target.value.replace(",", ".") })} placeholder="Montant (€)" inputMode="decimal"
                style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", outline: "none", width: "100%", boxSizing: "border-box" as const, fontFamily: "'Poppins', sans-serif" }} />
              <select value={editingCharge.categorie} onChange={e => setEditingCharge({ ...editingCharge, categorie: e.target.value })}
                style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                <option value="salaire">Salaire</option>
                <option value="personnel">Personnel</option>
                <option value="loyer">Loyer</option>
                <option value="voiture">Voiture</option>
                <option value="tva">TVA</option>
                <option value="cotisation">Cotisation</option>
                <option value="marketing">Marketing</option>
                <option value="comptable">Comptable</option>
                <option value="energie">Énergie</option>
                <option value="telecom">Télécom</option>
                <option value="autre">Autre</option>
              </select>
              <button onClick={() => handleUpdateCharge(editingCharge)} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%", fontFamily: "'Poppins', sans-serif" }}>Enregistrer</button>
            </div>
          </div>
        )}

        <BottomNav />
      </div>
    );
  }

  // ── LOGIN ──────────────────────────────────────────────────
  // ── MODAL PDF (reste dans l'app sur iPhone PWA) ──────────
  if (pdfModal) return (
    <div style={{ position: "fixed", inset: 0, background: "#fff", zIndex: 9999, display: "flex", flexDirection: "column" }}>
      <div style={{ background: "#e8213a", padding: "0.75rem 1rem", display: "flex", alignItems: "center", gap: "0.75rem", flexShrink: 0 }}>
        <button onClick={() => setPdfModal(null)} style={{ background: "rgba(255,255,255,0.2)", border: "none", color: "#fff", borderRadius: "8px", padding: "0.4rem 0.75rem", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.9rem", cursor: "pointer" }}>← Retour</button>
        <span style={{ color: "#fff", fontWeight: "bold", fontSize: "0.9rem", flex: 1 }}>Document PDF</span>
        <button onClick={() => { if (iframeRef.current?.contentWindow) iframeRef.current.contentWindow.print(); }} style={{ background: "#f5c842", border: "none", color: "#111", borderRadius: "8px", padding: "0.4rem 0.9rem", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.9rem", cursor: "pointer" }}>Imprimer</button>
      </div>
      <iframe ref={iframeRef} srcDoc={pdfModal} style={{ flex: 1, border: "none", width: "100%" }} title="Document PDF" />
    </div>
  );

  if (!currentUser) return (
    <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <picture style={{ flexShrink: 0, lineHeight: 0 }}>
        <source type="image/webp" srcSet="/logo-sekai.webp 1x, /logo-sekai@2x.webp 2x" />
        <img src="/logo-sekai.png" alt="Sekai Corndogs" width={168} height={171}
          style={{ width: "168px", height: "auto", marginBottom: "1rem", flexShrink: 0, display: "block" }} />
      </picture>
      <h1 style={{ color: "#3d1a0a", fontSize: "1.4rem", fontWeight: "700", margin: "0 0 0.25rem", textAlign: "center" }}>SEKAI STOCK</h1>
      <p style={{ color: "#94703f", fontSize: "0.82rem", margin: "0 0 1.5rem", textAlign: "center" }}>{getTodayStr()}</p>
      <div style={{ width: "100%", maxWidth: "300px", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <input value={loginPrenom} onChange={e => setLoginPrenom(e.target.value)} placeholder="Ton prénom..." autoFocus
          onKeyDown={e => e.key === "Enter" && handleLogin()} style={{ ...inputStyle, border: "2px solid #f5c842" }} />
        <div style={{ position: "relative", width: "100%" }}>
          <input value={loginPassword} onChange={e => setLoginPassword(e.target.value)} placeholder="Mot de passe..." type={showLoginPwd ? "text" : "password"}
            onKeyDown={e => e.key === "Enter" && handleLogin()} style={{ ...inputStyle, border: "2px solid #f5c842", paddingRight: "3rem" }} />
          <button onClick={() => setShowLoginPwd(p => !p)} style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", padding: 0 }}>
            {showLoginPwd ? <EyeOff size={18} color="#c8a878" /> : <Eye size={18} color="#c8a878" />}
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
          <input type="checkbox" id="rememberMe" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)}
            style={{ width: "1.1rem", height: "1.1rem", accentColor: "#f5c842", cursor: "pointer" }} />
          <label htmlFor="rememberMe" style={{ color: "#94703f", fontSize: "0.85rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>Se souvenir de moi</label>
        </div>
        {loginError && <p style={{ color: "#e57373", fontSize: "0.85rem", margin: 0, textAlign: "center" }}>{loginError}</p>}
        <button onClick={handleLogin} disabled={loginLoading} style={{ ...btnPrimary, opacity: loginLoading ? 0.7 : 1, marginTop: "0.5rem" }}>
          {loginLoading ? "Connexion en cours..." : "Se connecter →"}
        </button>
      </div>
    </div>
  );

  // ── PAIE PAGE ──────────────────────────────────────────────
  if (page === "paie" && isAdmin) {
    const inpS: React.CSSProperties = { background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.75rem 1rem", borderRadius: "8px", fontSize: "0.9rem", width: "100%", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box" };
    const fichesMois = fichesPaie.filter(f => (f.periode || "").startsWith(paieComptableMois));
    const previewEmploye = paieEmployeId ? allUsers.find(u => u.id === parseInt(paieEmployeId)) : null;
    const previewCalc = previewEmploye && paieHeures ? calculerPaieEmploye(previewEmploye, parseFloat(paieHeures) || 0) : null;
    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "6rem" }}>
        {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>}
        {/* Header */}
        <EnTete Icon={Banknote} titre="Paie" sous="Cherry Food" retour={() => allerA("menu")}
          actions={<button onClick={() => { loadFichesPaie(); loadUsers(); }} aria-label="Actualiser" style={BTN_ENTETE}><RefreshCw size={16} /></button>}>
          <div style={{ display: "flex", gap: "0.4rem", overflowX: "auto" }}>
            {[{ id: "fiches", label: "Fiches", Icon: FileText }, { id: "employes", label: "Employés", Icon: Users }, { id: "comptable", label: "Comptable", Icon: TrendingUp }, { id: "cotisations", label: "Cotis.", Icon: PiggyBank }].map(t => (
              <button key={t.id} onClick={() => setPaieView(t.id)} style={pastille(paieView === t.id)}><t.Icon size={13} /> {t.label}</button>
            ))}
          </div>
        </EnTete>

        <div style={{ padding: "0.9rem 1.1rem" }}>

          {/* ── VUE FICHES ── */}
          {paieView === "fiches" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.6rem", background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.5rem 0.75rem" }}>
                <span style={{ color: "#8a6238", fontSize: "0.78rem", whiteSpace: "nowrap" }}>Date du document</span>
                <input type="date" value={paieDocDate} onChange={e => setPaieDocDate(e.target.value)} style={{ background: "transparent", border: "none", color: "#e8213a", fontFamily: "'Poppins', sans-serif", fontSize: "0.82rem", fontWeight: "bold", outline: "none", flex: 1 }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                <div style={{ color: "#8a6238", fontSize: "0.78rem", fontWeight: "bold" }}>Fiches de paie générées</div>
                <button onClick={() => { setPaieEmployeId(""); setPaieHeures(""); const now = new Date(); const y = now.getFullYear(); const m = String(now.getMonth()+1).padStart(2,"0"); const firstDay = `${y}-${m}-01`; const lastDay = new Date(y, now.getMonth()+1, 0).toISOString().slice(0,10); setPaieDebut(firstDay); setPaieFin(lastDay); setPaiePeriode(`${y}-${m}`); setPaieNote(""); setShowNouvelleFiche(true); }}
                  style={{ background: "#e8213a", border: "none", color: "#fff", borderRadius: "8px", padding: "0.4rem 0.9rem", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.82rem", cursor: "pointer" }}>+ Nouvelle fiche</button>
              </div>
              {paieLoading && <div style={{ textAlign: "center", padding: "2rem", color: "#e8213a" }}>Chargement...</div>}
              {!paieLoading && fichesPaie.length === 0 && <div style={{ textAlign: "center", padding: "2rem", color: "#94703f", fontSize: "0.85rem" }}>Aucune fiche générée</div>}
              {fichesPaie.map(f => (
                <div key={f.id} style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", marginBottom: "0.6rem" }}>
                  {editingFicheId === f.id ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.9rem" }}>Modifier — {f.employe_nom}</div>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <input type="date" value={editingFicheDebut} onChange={e => setEditingFicheDebut(e.target.value)} style={{ ...inpS, flex: 1 }} />
                        <input type="date" value={editingFicheFin} onChange={e => setEditingFicheFin(e.target.value)} style={{ ...inpS, flex: 1 }} />
                      </div>
                      <input value={editingFicheHeures} onChange={e => setEditingFicheHeures(e.target.value)} placeholder="Heures totales (ex: 76)" inputMode="decimal" style={inpS} />
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button onClick={() => handleUpdateFiche(f.id)} style={{ flex: 1, background: "#e8213a", color: "#fff", border: "none", padding: "0.8rem", borderRadius: "8px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", cursor: "pointer" }}>Sauvegarder</button>
                        <button onClick={() => setEditingFicheId(null)} style={{ background: "#faebd7", color: "#8a6238", border: "none", padding: "0.8rem 1rem", borderRadius: "8px", cursor: "pointer" }}><X size={16} /></button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div>
                          <div style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: "bold" }}>{f.employe_nom}</div>
                          <div style={{ color: "#8a6238", fontSize: "0.75rem", marginTop: "0.15rem" }}>
                            {f.type_contrat === "etudiant" ? "Étudiant" : f.type_contrat === "flexi" ? "Flexi" : "CDI"} · {f.periode} · {f.heures_total}h
                          </div>
                          <div style={{ color: "#8a6238", fontSize: "0.72rem" }}>
                            {f.date_debut ? new Date(f.date_debut).toLocaleDateString("fr-BE") : ""} → {f.date_fin ? new Date(f.date_fin).toLocaleDateString("fr-BE") : ""}
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ color: "#e8213a", fontSize: "1.1rem", fontWeight: "bold" }}>{fmt(f.salaire_net)} €</div>
                          <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>net</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginTop: "0.6rem" }}>
                        <span style={{ background: "#faebd7", color: "#8a6238", borderRadius: "6px", padding: "0.2rem 0.5rem", fontSize: "0.72rem" }}>Brut: {fmt(f.salaire_brut)}€</span>
                        <span style={{ background: "#fff0f0", color: "#e8213a", borderRadius: "6px", padding: "0.2rem 0.5rem", fontSize: "0.72rem" }}>Cotis.: -{fmt(f.cotisation_onss)}€</span>
                        <span style={{ background: "#f0fff4", color: "#4caf50", borderRadius: "6px", padding: "0.2rem 0.5rem", fontSize: "0.72rem" }}>Coût emp.: {fmt(f.cout_employeur)}€</span>
                      </div>
                      <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.6rem" }}>
                        <button onClick={() => setPdfModal(genererPDFFiche(f, allUsers.find(u => u.id === f.employe_id), paieDocDate))} style={{ flex: 1, background: "#e8213a", color: "#fff", border: "none", padding: "0.5rem", borderRadius: "8px", fontSize: "0.8rem", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", cursor: "pointer" }}>Voir fiche</button>
                        <button onClick={() => { setEditingFicheId(f.id); setEditingFicheHeures(String(f.heures_total)); setEditingFicheDebut(f.date_debut || ""); setEditingFicheFin(f.date_fin || ""); }} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "8px", padding: "0.5rem 0.7rem", cursor: "pointer", fontSize: "0.85rem" }}></button>
                        <button onClick={() => handleDeleteFiche(f.id)} style={{ background: "#fff5f5", border: "none", color: "#e57373", borderRadius: "8px", padding: "0.5rem 0.7rem", cursor: "pointer" }}><Trash2 size={15} /></button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ── VUE EMPLOYÉS (profils paie) ── */}
          {paieView === "employes" && (
            <div>
              <div style={{ color: "#8a6238", fontSize: "0.78rem", fontWeight: "bold", marginBottom: "0.75rem" }}>Profils paie des employés</div>
              {allUsers.filter(u => u.role === "employe" || u.role === "admin").map(u => (
                <div key={u.id} style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", marginBottom: "0.6rem" }}>
                  {editingPaieUser?.id === u.id ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.9rem" }}>{u.prenom} — Infos paie</div>
                      <select value={editingPaieUser.type_contrat || "etudiant"} onChange={e => setEditingPaieUser(p => ({ ...p, type_contrat: e.target.value }))} style={inpS}>
                        <option value="etudiant">Étudiant (cotis. solidarité 2,71%)</option>
                        <option value="flexi">Flexi-job (brut = net)</option>
                        <option value="cdi">CDI (ONSS 13,07%)</option>
                      </select>
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <input value={editingPaieUser.age_employe || ""} onChange={e => setEditingPaieUser(p => ({ ...p, age_employe: e.target.value }))} placeholder="Âge (ex: 19)" inputMode="numeric" style={{ ...inpS, flex: 1 }} />
                        <input value={editingPaieUser.anciennete_ans || ""} onChange={e => setEditingPaieUser(p => ({ ...p, anciennete_ans: e.target.value }))} placeholder="Ancienneté (années)" inputMode="numeric" style={{ ...inpS, flex: 1 }} />
                      </div>
                      <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "-0.2rem" }}>
                        Taux CP302 auto: {fmt(getTauxCP302(parseInt(editingPaieUser.anciennete_ans || "0") || 0))}€/h · Facteur âge: {getFacteurAge(parseInt(editingPaieUser.age_employe || "18") || 18, editingPaieUser.type_contrat || "etudiant") * 100}%
                        → Taux effectif: {fmt(getTauxCP302(parseInt(editingPaieUser.anciennete_ans || "0") || 0) * getFacteurAge(parseInt(editingPaieUser.age_employe || "18") || 18, editingPaieUser.type_contrat || "etudiant"))}€/h
                      </div>
                      <input value={editingPaieUser.salaire_horaire || ""} onChange={e => setEditingPaieUser(p => ({ ...p, salaire_horaire: e.target.value }))} placeholder={`Taux horaire manuel (laisser vide = CP302 auto)`} inputMode="decimal" style={inpS} />
                      <select value={editingPaieUser.etat_civil || "Célibataire"} onChange={e => setEditingPaieUser(p => ({ ...p, etat_civil: e.target.value }))} style={inpS}>
                        <option value="Célibataire">Célibataire</option>
                        <option value="Marié(e)">Marié(e)</option>
                        <option value="Cohabitant légal">Cohabitant légal</option>
                      </select>
                      <input value={editingPaieUser.nom || ""} onChange={e => setEditingPaieUser(p => ({ ...p, nom: e.target.value }))} placeholder="Nom de famille" style={inpS} />
                      <input value={editingPaieUser.date_naissance || ""} onChange={e => setEditingPaieUser(p => ({ ...p, date_naissance: e.target.value }))} placeholder="Date de naissance (JJ/MM/AAAA)" style={inpS} />
                      <input value={editingPaieUser.nrn || ""} onChange={e => setEditingPaieUser(p => ({ ...p, nrn: e.target.value }))} placeholder="No. Registre National (XX.XX.XX XXX-XX)" style={inpS} />
                      <input value={editingPaieUser.iban || ""} onChange={e => setEditingPaieUser(p => ({ ...p, iban: e.target.value }))} placeholder="IBAN (BE...)" style={inpS} />
                      <textarea value={editingPaieUser.adresse_employe || ""} onChange={e => setEditingPaieUser(p => ({ ...p, adresse_employe: e.target.value }))} placeholder={"Adresse (Rue...\nCode postal Ville)"} rows={2} style={{ ...inpS, resize: "none" }} />
                      <div style={{ display: "flex", gap: "0.5rem" }}>
                        <button onClick={handleSavePaieUser} style={{ flex: 1, background: "#e8213a", color: "#fff", border: "none", padding: "0.8rem", borderRadius: "8px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", cursor: "pointer" }}>Sauvegarder</button>
                        <button onClick={() => setEditingPaieUser(null)} style={{ background: "#faebd7", color: "#8a6238", border: "none", padding: "0.8rem 1rem", borderRadius: "8px", cursor: "pointer" }}><X size={16} /></button>
                      </div>
                      <button onClick={async () => { const snap = editingPaieUser; await handleSavePaieUser(); await handleGenererContratEmploye(snap); }} style={{ background: "#3d1a0a", color: "#fff", border: "none", padding: "0.8rem", borderRadius: "8px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", cursor: "pointer" }}>Sauvegarder + générer le contrat</button>
                    </div>
                  ) : (
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ color: "#3d1a0a", fontWeight: "bold", fontSize: "0.95rem" }}>{u.prenom}</div>
                        <div style={{ color: "#8a6238", fontSize: "0.75rem", marginTop: "0.2rem" }}>
                          {u.type_contrat === "flexi" ? "Flexi" : u.type_contrat === "cdi" ? "CDI" : "Étudiant"}
                          {u.age_employe ? ` · ${u.age_employe} ans` : ""}
                          {u.anciennete_ans ? ` · Anc. ${u.anciennete_ans}a` : ""}
                        </div>
                        <div style={{ color: "#8a6238", fontSize: "0.72rem" }}>
                          Taux: {fmt(u.salaire_horaire || getTauxCP302(u.anciennete_ans || 0) * getFacteurAge(u.age_employe, u.type_contrat || "etudiant"))}€/h
                          {u.iban ? ` · ${u.iban.slice(0, 12)}...` : " · Pas d'IBAN"}
                        </div>
                      </div>
                      <button onClick={() => setEditingPaieUser({ ...u })} style={{ background: "#faebd7", border: "none", color: "#e8213a", borderRadius: "8px", padding: "0.4rem 0.7rem", cursor: "pointer", fontSize: "0.85rem" }}></button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* ── VUE COTISATIONS ── */}
          {paieView === "cotisations" && (() => {
            const now2 = new Date();
            const currentYear2 = now2.getFullYear();
            const currentQ2 = Math.floor(now2.getMonth() / 3) + 1;

            let fichesFiltered: any[];
            let periodeLabel = "";

            if (cotisPeriodeType === "mois") {
              fichesFiltered = fichesPaie.filter(f => (f.periode || "").startsWith(cotisMois));
              periodeLabel = cotisMois;
            } else {
              // trimestre en cours basé sur cotisMois
              const [y, m] = cotisMois.split("-").map(Number);
              const q = Math.floor((m - 1) / 3);
              const moisQ = [`${y}-${String(q*3+1).padStart(2,"0")}`, `${y}-${String(q*3+2).padStart(2,"0")}`, `${y}-${String(q*3+3).padStart(2,"0")}`];
              fichesFiltered = fichesPaie.filter(f => moisQ.some(mo => (f.periode || "").startsWith(mo)));
              periodeLabel = `T${q+1} ${y}`;
            }

            const totalBrut = fichesFiltered.reduce((s, f) => s + Number(f.salaire_brut || 0), 0);
            const totalNet = fichesFiltered.reduce((s, f) => s + Number(f.salaire_net || 0), 0);
            const totalCotisWorker = fichesFiltered.reduce((s, f) => s + Number(f.cotisation_onss || 0), 0);
            const totalCoutEmp = fichesFiltered.reduce((s, f) => s + Number(f.cout_employeur || 0), 0);
            const totalChargesPatron = totalCoutEmp - totalBrut;
            const totalONSS = totalCotisWorker + totalChargesPatron;

            const etudFiches = fichesFiltered.filter(f => f.type_contrat === "etudiant");
            const flexiFiches = fichesFiltered.filter(f => f.type_contrat === "flexi");
            const cdiFiches = fichesFiltered.filter(f => f.type_contrat === "cdi");

            return (
              <div>
                {/* Sélecteur période */}
                <div style={{ display: "flex", gap: "0.4rem", marginBottom: "0.75rem", alignItems: "center" }}>
                  <button onClick={() => setCotisPeriodeType("mois")} style={{ flex: 1, background: cotisPeriodeType === "mois" ? "#e8213a" : "#fff8f0", color: cotisPeriodeType === "mois" ? "#fff" : "#8a6238", border: "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.5rem", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.82rem", cursor: "pointer" }}>Par mois</button>
                  <button onClick={() => setCotisPeriodeType("trimestre")} style={{ flex: 1, background: cotisPeriodeType === "trimestre" ? "#e8213a" : "#fff8f0", color: cotisPeriodeType === "trimestre" ? "#fff" : "#8a6238", border: "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.5rem", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.82rem", cursor: "pointer" }}>Par trimestre</button>
                  <input type="month" value={cotisMois} onChange={e => setCotisMois(e.target.value)}
                    style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#e8213a", borderRadius: "8px", padding: "0.3rem 0.5rem", fontSize: "0.75rem", fontFamily: "'Poppins', sans-serif", outline: "none" }} />
                </div>

                <div style={{ color: "#8a6238", fontSize: "0.78rem", fontWeight: "bold", marginBottom: "0.5rem" }}>
                  Période : <span style={{ color: "#e8213a" }}>{periodeLabel}</span> · {fichesFiltered.length} fiche{fichesFiltered.length > 1 ? "s" : ""}
                </div>

                {fichesFiltered.length === 0 ? (
                  <div style={{ textAlign: "center", padding: "2rem", color: "#94703f", fontSize: "0.85rem" }}>Aucune fiche pour cette période</div>
                ) : (<>
                  {/* Bloc ONSS à verser */}
                  <div style={{ background: "#fff0f0", border: "1.5px solid #f5c8c8", borderRadius: "12px", padding: "1rem", marginBottom: "0.6rem" }}>
                    <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.88rem", marginBottom: "0.6rem" }}>ONSS à verser à l'ONSS</div>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "0.3rem 0", borderBottom: "1px solid #f5c8c8" }}>
                      <span style={{ color: "#3d1a0a", fontSize: "0.82rem" }}>Cotisations ouvrières (CDI)</span>
                      <span style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.82rem" }}>{fmt(totalCotisWorker)} €</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "0.3rem 0", borderBottom: "1px solid #f5c8c8" }}>
                      <span style={{ color: "#3d1a0a", fontSize: "0.82rem" }}>Charges patronales</span>
                      <span style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.82rem" }}>{fmt(totalChargesPatron)} €</span>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", padding: "0.5rem 0 0" }}>
                      <span style={{ color: "#3d1a0a", fontWeight: "bold", fontSize: "0.9rem" }}>TOTAL ONSS</span>
                      <span style={{ color: "#e8213a", fontWeight: "bold", fontSize: "1.1rem" }}>{fmt(totalONSS)} €</span>
                    </div>
                  </div>

                  {/* Bloc salaires à payer */}
                  <div style={{ background: "#f0fff4", border: "1.5px solid #c8e6c9", borderRadius: "12px", padding: "1rem", marginBottom: "0.6rem" }}>
                    <div style={{ color: "#388e3c", fontWeight: "bold", fontSize: "0.88rem", marginBottom: "0.6rem" }}>Salaires à virer aux employés</div>
                    {fichesFiltered.map(f => (
                      <div key={f.id} style={{ display: "flex", justifyContent: "space-between", padding: "0.25rem 0", borderBottom: "1px solid #c8e6c9" }}>
                        <span style={{ color: "#3d1a0a", fontSize: "0.82rem" }}>{f.employe_nom}</span>
                        <span style={{ color: "#388e3c", fontWeight: "bold", fontSize: "0.82rem" }}>{fmt(f.salaire_net)} €</span>
                      </div>
                    ))}
                    <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "0.5rem" }}>
                      <span style={{ color: "#3d1a0a", fontWeight: "bold", fontSize: "0.9rem" }}>TOTAL à virer</span>
                      <span style={{ color: "#388e3c", fontWeight: "bold", fontSize: "1.1rem" }}>{fmt(totalNet)} €</span>
                    </div>
                  </div>

                  {/* Récap par type */}
                  <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", marginBottom: "0.6rem" }}>
                    <div style={{ color: "#8a6238", fontWeight: "bold", fontSize: "0.88rem", marginBottom: "0.6rem" }}>Détail par type de contrat</div>
                    {etudFiches.length > 0 && (
                      <div style={{ marginBottom: "0.4rem" }}>
                        <div style={{ color: "#3d1a0a", fontSize: "0.8rem", fontWeight: "bold" }}>Étudiants ({etudFiches.length})</div>
                        <div style={{ color: "#8a6238", fontSize: "0.75rem" }}>
                          Cotis. solidarité (2,71%): {fmt(etudFiches.reduce((s,f) => s + Number(f.cotisation_onss||0), 0))} €
                          · Charges patron (5,42%): {fmt(etudFiches.reduce((s,f) => s + Number(f.cout_employeur||0) - Number(f.salaire_brut||0), 0))} €
                        </div>
                      </div>
                    )}
                    {flexiFiches.length > 0 && (
                      <div style={{ marginBottom: "0.4rem" }}>
                        <div style={{ color: "#3d1a0a", fontSize: "0.8rem", fontWeight: "bold" }}>Flexi ({flexiFiches.length})</div>
                        <div style={{ color: "#8a6238", fontSize: "0.75rem" }}>
                          Charges patron (28%): {fmt(flexiFiches.reduce((s,f) => s + Number(f.cout_employeur||0) - Number(f.salaire_brut||0), 0))} €
                        </div>
                      </div>
                    )}
                    {cdiFiches.length > 0 && (
                      <div>
                        <div style={{ color: "#3d1a0a", fontSize: "0.8rem", fontWeight: "bold" }}>CDI ({cdiFiches.length})</div>
                        <div style={{ color: "#8a6238", fontSize: "0.75rem" }}>
                          ONSS ouvrier (13,07%): {fmt(cdiFiches.reduce((s,f) => s + Number(f.cotisation_onss||0), 0))} €
                          · Charges patron (25%): {fmt(cdiFiches.reduce((s,f) => s + Number(f.cout_employeur||0) - Number(f.salaire_brut||0), 0))} €
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Coût total employeur */}
                  <div style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.75rem 1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#8a6238", fontSize: "0.85rem", fontWeight: "bold" }}>Coût total employeur</span>
                    <span style={{ color: "#3d1a0a", fontWeight: "bold", fontSize: "1rem" }}>{fmt(totalCoutEmp)} €</span>
                  </div>
                </>)}
              </div>
            );
          })()}

          {/* ── VUE COMPTABLE ── */}
          {paieView === "comptable" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
                <div style={{ color: "#8a6238", fontSize: "0.78rem", fontWeight: "bold" }}>Document — Transmission bureau comptable</div>
                <input type="month" value={paieComptableMois} onChange={e => setPaieComptableMois(e.target.value)}
                  style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#e8213a", borderRadius: "8px", padding: "0.3rem 0.5rem", fontSize: "0.75rem", fontFamily: "'Poppins', sans-serif", outline: "none" }} />
              </div>
              {fichesMois.length === 0 ? (
                <div style={{ textAlign: "center", padding: "2rem", color: "#94703f", fontSize: "0.85rem" }}>Aucune fiche pour ce mois</div>
              ) : (
                <>
                  <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", marginBottom: "0.75rem" }}>
                    <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "bold", marginBottom: "0.6rem" }}>Récapitulatif {paieComptableMois}</div>
                    {fichesMois.map(f => (
                      <div key={f.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.4rem 0", borderBottom: "1px solid #f0d8b8" }}>
                        <div>
                          <div style={{ color: "#3d1a0a", fontSize: "0.88rem", fontWeight: "bold" }}>{f.employe_nom}</div>
                          <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>{f.heures_total}h · {f.type_contrat}</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.9rem" }}>net: {fmt(f.salaire_net)}€</div>
                          <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>coût emp.: {fmt(f.cout_employeur)}€</div>
                        </div>
                      </div>
                    ))}
                    <div style={{ display: "flex", justifyContent: "space-between", marginTop: "0.6rem", paddingTop: "0.4rem" }}>
                      <div style={{ color: "#3d1a0a", fontWeight: "bold", fontSize: "0.88rem" }}>TOTAL à payer</div>
                      <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "1rem" }}>{fmt(fichesMois.reduce((s, f) => s + Number(f.salaire_net || 0), 0))}€</div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div style={{ color: "#8a6238", fontSize: "0.8rem" }}>Coût total employeur</div>
                      <div style={{ color: "#8a6238", fontWeight: "bold", fontSize: "0.88rem" }}>{fmt(fichesMois.reduce((s, f) => s + Number(f.cout_employeur || 0), 0))}€</div>
                    </div>
                  </div>
                  <button onClick={() => setPdfModal(genererPDFComptable(fichesMois, paieComptableMois, paieDocDate))} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.95rem", cursor: "pointer", width: "100%" }}>
                    Générer document comptable (PDF)
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* ── MODAL NOUVELLE FICHE ── */}
        {showNouvelleFiche && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
            <div style={{ background: "#fff8f0", borderRadius: "16px 16px 0 0", padding: "1.2rem", width: "100%", display: "flex", flexDirection: "column", gap: "0.7rem", maxHeight: "92vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Nouvelle fiche de paie</div>
                <button onClick={() => setShowNouvelleFiche(false)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              <select value={paieEmployeId} onChange={e => { setPaieEmployeId(e.target.value); }} style={inpS}>
                <option value="">— Sélectionner un employé —</option>
                {allUsers.filter(u => u.role !== "tablette").map(u => (
                  <option key={u.id} value={u.id}>{u.prenom} ({u.type_contrat === "flexi" ? "Flexi" : u.type_contrat === "cdi" ? "CDI" : "Étudiant"})</option>
                ))}
              </select>
              {previewCalc && previewEmploye && (
                <div style={{ background: "#faebd7", border: "1px solid #f0d8b8", borderRadius: "8px", padding: "0.6rem 0.8rem", fontSize: "0.78rem", color: "#3d1a0a" }}>
                  Taux: <strong>{fmt(previewCalc.tauxEffectif)}€/h</strong>
                  {previewEmploye.age_employe && previewEmploye.age_employe < 18 && <span style={{ color: "#e8213a" }}> (×{getFacteurAge(previewEmploye.age_employe, previewEmploye.type_contrat || "etudiant") * 100}% âge)</span>}
                  {" · "}Brut: <strong>{fmt(previewCalc.brut)}€</strong>
                  {" · "}Net: <strong style={{ color: "#e8213a" }}>{fmt(previewCalc.net)}€</strong>
                  {" · "}Coût emp.: <strong>{fmt(previewCalc.coutEmployeur)}€</strong>
                </div>
              )}
              <input value={paieHeures} onChange={e => setPaieHeures(e.target.value)} placeholder="Heures prestées ce mois (ex: 76)" inputMode="decimal" style={inpS} />
              <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "bold" }}>Période</div>
              <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <input type="month" value={paiePeriode} onChange={e => { setPaiePeriode(e.target.value); const [y,m] = e.target.value.split("-"); const last = new Date(parseInt(y), parseInt(m), 0).toISOString().slice(0,10); setPaieDebut(`${y}-${m}-01`); setPaieFin(last); }} style={{ ...inpS, flex: 1, color: "#e8213a" }} />
              </div>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#8a6238", fontSize: "0.72rem", marginBottom: "0.2rem" }}>Date début</div>
                  <input type="date" value={paieDebut} onChange={e => setPaieDebut(e.target.value)} style={inpS} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ color: "#8a6238", fontSize: "0.72rem", marginBottom: "0.2rem" }}>Date fin</div>
                  <input type="date" value={paieFin} onChange={e => setPaieFin(e.target.value)} style={inpS} />
                </div>
              </div>
              <textarea value={paieNote} onChange={e => setPaieNote(e.target.value)} placeholder="Note (optionnel)..." rows={2} style={{ ...inpS, resize: "none" }} />
              <button onClick={handleGenererFiche}
                disabled={!paieEmployeId || !paieHeures || !paieDebut || !paieFin}
                style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%", opacity: (!paieEmployeId || !paieHeures || !paieDebut || !paieFin) ? 0.5 : 1 }}>
                Générer la fiche de paie
              </button>
            </div>
          </div>
        )}
        <BottomNav />
      </div>
    );
  }

  // ── COMMANDES EN DIRECT ────────────────────────────────────
  if (page === "direct") {
    // Le filtre de la barre du bas masque l'onglet, mais il reste joignable si
    // `page` vaut encore "direct" quand on perd le rôle admin : on renvoie
    // alors sur le stock plutôt que de laisser l'écran s'afficher.
    if (!isAdmin) { setPage("accueil"); return null; }
    const eur = (n: number) => n.toLocaleString("fr-BE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
    // Contrairement à `ventes` (heures locales stockées en UTC), le webhook EasyOrder
    // envoie de l'UTC réel : il faut donc bien convertir vers l'heure de Bruxelles.
    const heure = (v: string | null) => v
      ? new Date(v).toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Brussels" })
      : "--:--";
    // Le jour d'une commande se lit à l'heure de Bruxelles, pas en UTC : une commande
    // de 20h02 appartient bien à la veille (voir la règle des fuseaux plus haut).
    const jourDe = (c: any) => new Date(c.cree_le || c.recu_le)
      .toLocaleDateString("fr-CA", { timeZone: "Europe/Brussels" });
    const aujourdhui = new Date().toLocaleDateString("fr-CA", { timeZone: "Europe/Brussels" });
    // Ne sert plus qu'au séparateur de date dans la liste : les totaux du jour sont
    // calculés sur la journée entière, pas sur les 60 commandes affichées.

    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "14rem" }}>
        {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: "1.5px solid #f5c8c8", whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600" }}>{toast.msg}</div>}

        <EnTete Icon={Radio} titre="Commandes en direct" retour={() => allerA("accueil")}
          actions={<button onClick={loadDirect} disabled={directLoading} aria-label="Actualiser" style={BTN_ENTETE}><RefreshCw size={16} style={directLoading ? { animation: "spin 1s linear infinite" } : undefined} /></button>} />

        <div style={{ padding: "0.6rem 1rem 0", color: "#8a6238", fontSize: "0.72rem" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: directLive ? "#2e7d32" : "#c8a878", display: "inline-block" }} />
            {directLive ? "En direct" : "Secours (toutes les 25 s)"}
            {directMaj && ` · ${directMaj.toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`}
          </span>
        </div>

        <div style={{ padding: "0.8rem 1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          {!directCmds.length && !directLoading && (
            <div style={{ background: "#fff8f0", border: "1.5px dashed #f0d8b8", borderRadius: "14px", padding: "2rem 1rem", textAlign: "center", color: "#8a6238", fontSize: "0.85rem" }}>
              Aucune commande reçue pour l'instant.<br />
              <span style={{ fontSize: "0.75rem" }}>Elles apparaîtront ici dès qu'un client commande.</span>
            </div>
          )}

          {directCmds.map((c, i) => {
            const lignes = directLignes.filter(l => l.commande_id === c.id);
            const jour = jourDe(c);
            const nouveauJour = i === 0 ? jour !== aujourdhui : jour !== jourDe(directCmds[i - 1]);
            return (
              <div key={"g" + c.id}>
              {nouveauJour && (
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", margin: "0.4rem 0 0.7rem", color: "#8a6238", fontSize: "0.72rem", textTransform: "capitalize" }}>
                  <div style={{ flex: 1, height: "1px", background: "#f0d8b8" }} />
                  {new Date(c.cree_le || c.recu_le).toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Brussels" })}
                  <div style={{ flex: 1, height: "1px", background: "#f0d8b8" }} />
                </div>
              )}
              <div key={c.id} style={{ background: "#fff", border: "1.5px solid #efe0c9", borderRadius: "14px", padding: "0.9rem", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "0.5rem" }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", minWidth: 0 }}>
                    <span style={{ fontWeight: "bold", fontSize: "1rem", color: "#e8213a" }}>#{c.reference || "?"}</span>
                    <span style={{ fontSize: "0.75rem", color: "#8a6238", whiteSpace: "nowrap" }}>{heure(c.cree_le || c.recu_le)}</span>
                  </div>
                  <span style={{ fontWeight: "bold", fontSize: "1.05rem", whiteSpace: "nowrap" }}>{eur(parseFloat(c.total) || 0)}</span>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", margin: "0.5rem 0 0.2rem" }}>
                  {/* Toutes les commandes passent par la borne et se paient au comptoir :
                      « cash / Non payé / Kiosk » sur chaque ligne n'apprend rien.
                      On n'affiche que ce qui SORT de l'ordinaire. */}
                  {([
                    c.mode_livraison && [({ pickup: "À emporter", table: "Sur place", delivery: "Livraison" } as any)[c.mode_livraison] || c.mode_livraison, false],
                    c.paye && ["Déjà payé", true],
                    c.mode_paiement && c.mode_paiement !== "cash" && [c.mode_paiement, false],
                    c.client_nom && c.client_nom.toLowerCase() !== "kiosk" && [c.client_nom, false],
                  ].filter(Boolean) as [string, boolean][]).map(([txt, vert]) => (
                    <span key={txt} style={{ background: vert ? "#f0fff4" : "#fff8f0", border: `1px solid ${vert ? "#a5d6a7" : "#f0d8b8"}`, borderRadius: "20px", padding: "0.15rem 0.6rem", fontSize: "0.72rem", color: vert ? "#2e7d32" : "#8a6238", fontWeight: 600 }}>{txt}</span>
                  ))}
                </div>

                {lignes.length > 0 && (
                  <div style={{ marginTop: "0.5rem", borderTop: "1px dashed #f0d8b8", paddingTop: "0.5rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                    {lignes.map(l => (
                      <div key={l.id} style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", fontSize: "0.82rem" }}>
                        <span style={{ minWidth: 0 }}>
                          <span style={{ color: "#8a6238", fontWeight: "600" }}>{Number(l.quantite) % 1 === 0 ? Number(l.quantite) : Number(l.quantite).toFixed(1)}×</span>{" "}
                          {l.produit_nom || "?"}
                          {l.commentaire && <span style={{ color: "#8a6238", fontStyle: "italic" }}> — {l.commentaire}</span>}
                        </span>
                        <span style={{ whiteSpace: "nowrap", color: "#8a6238" }}>{eur((parseFloat(l.prix) || 0) * (parseFloat(l.quantite) || 1))}</span>
                      </div>
                    ))}
                  </div>
                )}

                {c.commentaire && <div style={{ marginTop: "0.5rem", background: "#fffbe6", border: "1px solid #fde68a", borderRadius: "8px", padding: "0.4rem 0.6rem", fontSize: "0.78rem", color: "#b45309" }}>{c.commentaire}</div>}
              </div>
              </div>
            );
          })}
        </div>

        {/* Les totaux du jour, toujours visibles au-dessus de la barre de navigation */}
        <div style={{ position: "fixed", left: 0, right: 0, bottom: "calc(3.4rem + env(safe-area-inset-bottom, 0px))", background: "#fff8f0", borderTop: "1.5px solid #f0d8b8", padding: "0.6rem 1rem", zIndex: 39 }}>
          <div style={{ display: "flex", gap: "0.7rem" }}>
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontSize: "0.68rem", color: "#8a6238", textTransform: "uppercase", letterSpacing: "0.02em" }}>Aujourd'hui · reçues</div>
              <div style={{ fontSize: "1.15rem", fontWeight: "bold" }}>{eur(directRecuCaJour)}</div>
              <div style={{ fontSize: "0.65rem", color: "#8a6238" }}>{directRecuCmdJour} commande{directRecuCmdJour > 1 ? "s" : ""}</div>
            </div>
            <div style={{ width: "1px", background: "#f0d8b8" }} />
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontSize: "0.68rem", color: "#e8213a", textTransform: "uppercase", letterSpacing: "0.02em", fontWeight: "600" }}>Aujourd'hui · bornes</div>
              <div style={{ fontSize: "1.15rem", fontWeight: "bold", color: "#e8213a" }}>{eur(directCaJour)}</div>
              <div style={{ fontSize: "0.65rem", color: "#8a6238" }}>{directCmdJour} commande{directCmdJour > 1 ? "s" : ""}</div>
            </div>
          </div>

          {/* Le détail du jour : ticket moyen et menus déjà vendus */}
          <div style={{ display: "flex", gap: "0.7rem", marginTop: "0.5rem", borderTop: "1px dashed #f0d8b8", paddingTop: "0.45rem" }}>
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontSize: "0.63rem", color: "#8a6238", textTransform: "uppercase" }}>Ticket moyen</div>
              <div style={{ fontSize: "0.95rem", fontWeight: "bold" }}>{directTicketJour !== null ? eur(directTicketJour) : "—"}</div>
              <div style={{ fontSize: "0.6rem", color: "#8a6238" }}>hors passages rapides</div>
            </div>
            <div style={{ width: "1px", background: "#f0d8b8" }} />
            <div style={{ flex: 1, textAlign: "center" }}>
              <div style={{ fontSize: "0.63rem", color: "#8a6238", textTransform: "uppercase" }}>Menus vendus</div>
              <div style={{ fontSize: "0.95rem", fontWeight: "bold" }}>
                {directMenusJour}
                {directPlatsJour > 0 && <span style={{ fontSize: "0.7rem", color: "#8a6238", fontWeight: "normal" }}> · {Math.round(directMenusJour / directPlatsJour * 100)}/100</span>}
              </div>
            </div>
          </div>

          {/* NOWCAST — n'apparaît qu'entre ~25 % et ~97 % de la journée (voir nowcast()).
              La fourchette est OBLIGATOIRE à côté du chiffre : elle vient de la dispersion
              réelle de ce jour de semaine, et c'est elle qui dit si on peut s'y fier. */}
          {(() => {
            const nc = nowcast();
            if (!nc) return null;
            return (
              <div style={{ marginTop: "0.45rem", borderTop: "1px dashed #f0d8b8", paddingTop: "0.45rem", textAlign: "center" }}>
                <span style={{ fontSize: "0.63rem", color: "#8a6238", textTransform: "uppercase", letterSpacing: "0.02em" }}>Fin de journée estimée </span>
                <span style={{ fontSize: "1.05rem", fontWeight: "bold", color: "#7a5c2e" }}>~{Math.round(nc.estim / 5) * 5} €</span>
                <div style={{ fontSize: "0.62rem", color: "#8a6238", marginTop: "0.1rem" }}>
                  entre {Math.round(nc.bas / 5) * 5} et {Math.round(nc.haut / 5) * 5} € · {Math.round(nc.part * 100)} % de la journée faite
                </div>
              </div>
            );
          })()}
        </div>

        <BottomNav />
      </div>
    );
  }

  // ── FIDÉLITÉ (toute l'équipe) ──────────────────────────────
  if (page === "fidelite") return (
    <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "6rem" }}>
      {messageToast}
      <EnTete Icon={Gift} titre="Carte de fidélité" retour={() => allerA("accueil")} />
      <Fidelite user={currentUser} isAdmin={isAdmin} rpc={rpc} flash={flash} onReglages={x => setFideliteActive(!!x.actif)} />
      <BottomNav />
    </div>
  );

  // ── PROFIL ─────────────────────────────────────────────────
  if (page === "profil") return (
    <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "5rem" }}>
      {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>}
      <EnTete Icon={UserCircle} titre="Mon profil" retour={isAdmin ? () => allerA("menu") : undefined} />
      <div style={{ padding: "1.2rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1.2rem" }}>
          <div style={{ color: "#e8213a", fontSize: "1.2rem", fontWeight: "bold" }}>{currentUser.prenom}</div>
          <div style={{ color: "#8a6238", fontSize: "0.8rem", marginTop: "0.25rem" }}>
            {currentUser.role === "superadmin" ? "Super Admin" : currentUser.role === "admin" ? "Admin" : "Employé"}
          </div>
        </div>
        {/* ── MA FICHE EMPLOYÉ ── remplie par l'employé lui-même */}
        {(() => {
          const manquants = ficheManquants(currentUser);
          const complet = manquants.length === 0;
          if (!showMaFiche) return (
            <button onClick={ouvrirMaFiche} style={{ background: complet ? "#fff" : "#fffbe6", border: `1px solid ${complet ? "#efe0c9" : "#fde68a"}`, color: "#3d1a0a", borderRadius: "14px", padding: "1rem", fontFamily: "'Poppins', sans-serif", fontSize: "0.95rem", cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: "9px" }}>
              <FileText size={17} color={complet ? "#e8213a" : "#b45309"} />
              <span style={{ flex: 1 }}>
                Ma fiche employé
                <div style={{ fontSize: "0.76rem", color: complet ? "#8a6238" : "#b45309", marginTop: "2px", fontWeight: complet ? 400 : 600 }}>
                  {complet ? "Complète ✓" : `${manquants.length} information${manquants.length > 1 ? "s" : ""} à compléter`}
                </div>
              </span>
            </button>
          );
          return (
            <div style={{ background: "#fff", border: "1px solid #efe0c9", borderRadius: "14px", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <div style={{ color: "#e8213a", fontSize: "0.9rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}><FileText size={15} /> Ma fiche employé</div>
              <div style={{ color: "#8a6238", fontSize: "0.78rem", lineHeight: 1.45 }}>
                Ces informations servent à établir ton contrat et tes fiches de paie. Elles ne sont visibles que par la gérance.
              </div>
              <input value={maFiche?.nom || ""} onChange={e => setMaFiche(p => ({ ...p, nom: e.target.value }))} placeholder="Nom de famille" style={inputStyle} />
              <input value={maFiche?.date_naissance || ""} onChange={e => setMaFiche(p => ({ ...p, date_naissance: e.target.value }))} placeholder="Date de naissance (JJ/MM/AAAA)" inputMode="numeric" style={inputStyle} />
              {(() => {
                const a = ageDepuisNaissance(maFiche?.date_naissance || "");
                if (!String(maFiche?.date_naissance || "").trim()) return null;
                return a == null
                  ? <div style={{ color: "#b45309", fontSize: "0.76rem" }}>Format attendu : JJ/MM/AAAA</div>
                  : <div style={{ color: "#8a6238", fontSize: "0.76rem" }}>{a} ans{a < 18 ? " — contrat mineur, signature d'un parent requise" : ""}</div>;
              })()}
              <textarea value={maFiche?.adresse_employe || ""} onChange={e => setMaFiche(p => ({ ...p, adresse_employe: e.target.value }))} placeholder={"Adresse\nRue et numéro\nCode postal Ville"} rows={3} style={{ ...inputStyle, resize: "none" }} />
              <input value={maFiche?.nrn || ""} onChange={e => setMaFiche(p => ({ ...p, nrn: e.target.value }))} placeholder="Numéro de registre national (au dos de la carte d'identité)" style={inputStyle} />
              <input value={maFiche?.iban || ""} onChange={e => setMaFiche(p => ({ ...p, iban: e.target.value }))} placeholder="IBAN (BE...)" style={inputStyle} />
              <input value={maFiche?.phone || ""} onChange={e => setMaFiche(p => ({ ...p, phone: e.target.value }))} placeholder="Téléphone" inputMode="tel" style={inputStyle} />
              <select value={maFiche?.etat_civil || "Célibataire"} onChange={e => setMaFiche(p => ({ ...p, etat_civil: e.target.value }))} style={inputStyle}>
                <option>Célibataire</option><option>Marié(e)</option><option>Cohabitant(e) légal(e)</option><option>Divorcé(e)</option><option>Veuf/Veuve</option>
              </select>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button onClick={handleSaveMaFiche} disabled={maFicheSaving} style={{ ...btnPrimary, flex: 1, opacity: maFicheSaving ? 0.6 : 1 }}>{maFicheSaving ? "Enregistrement..." : "Enregistrer"}</button>
                <button onClick={() => { setShowMaFiche(false); setMaFiche(null); }} style={{ background: "#faebd7", color: "#94703f", border: "none", padding: "0.9rem 1rem", borderRadius: "10px", cursor: "pointer" }}><X size={16} /></button>
              </div>
            </div>
          );
        })()}
        {/* ── MON CONTRAT ── signature numérique par l'employé */}
        {(() => {
          const manquants = ficheManquants(currentUser);
          const signe = !!currentUser?.signature_png;
          const per = periodeContrat(currentUser?.contrat_debut || null);
          const estGerant = currentUser?.role === "superadmin";
          return (
            <div style={{ background: signe ? "#f3fbf4" : "#fff", border: `1px solid ${signe ? "#bfe3c5" : "#efe0c9"}`, borderRadius: "14px", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <div style={{ color: signe ? "#2e7d32" : "#e8213a", fontSize: "0.9rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}>
                <FileText size={15} /> {estGerant ? "Ma signature" : "Mon contrat"}
              </div>

              {estGerant ? (
                <div style={{ color: "#8a6238", fontSize: "0.78rem", lineHeight: 1.45 }}>
                  Ta signature est apposée automatiquement sur les contrats de l'équipe. Tu ne la déposes qu'une seule fois.
                  {signe && <> Déposée le {new Date(currentUser.signature_le).toLocaleDateString("fr-BE")}.</>}
                </div>
              ) : signe ? (
                <div style={{ color: "#2e7d32", fontSize: "0.82rem", lineHeight: 1.5 }}>
                  ✓ Lu et accepté le {new Date(currentUser.signature_le).toLocaleDateString("fr-BE")}<br />
                  <span style={{ color: "#8a6238" }}>Contrat d'un an, du {per.debutFr} au {per.finFr}.</span>
                </div>
              ) : (
                <div style={{ color: "#8a6238", fontSize: "0.78rem", lineHeight: 1.45 }}>
                  Ton contrat d'occupation d'étudiant est prêt. Lis-le, signe dans le cadre, et il sera enregistré dans tes documents. Durée : un an.
                </div>
              )}

              {manquants.length > 0 && !estGerant && (
                <div style={{ background: "#fffbe6", border: "1px solid #fde68a", borderRadius: "10px", padding: "0.6rem 0.75rem", color: "#b45309", fontSize: "0.78rem" }}>
                  Complète d'abord ta fiche employé ({manquants.length} information{manquants.length > 1 ? "s" : ""} manquante{manquants.length > 1 ? "s" : ""}) — sans elle le contrat sortirait incomplet.
                </div>
              )}

              {!showSignature ? (
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                  {!estGerant && (
                    <button onClick={() => apercuMonContrat(currentUser)} disabled={manquants.length > 0}
                      style={{ flex: "1 1 46%", background: manquants.length > 0 ? "#f3e6d3" : "#faebd7", border: "none", color: manquants.length > 0 ? "#b89a78" : "#3d1a0a", borderRadius: "10px", padding: "0.8rem", fontFamily: "'Poppins', sans-serif", fontSize: "0.88rem", cursor: manquants.length > 0 ? "not-allowed" : "pointer" }}>
                      {manquants.length > 0 ? "Contrat indisponible" : "Lire le contrat"}
                    </button>
                  )}
                  <button onClick={() => { setSigTrace(null); setShowSignature(true); }} disabled={!estGerant && manquants.length > 0}
                    style={{ flex: "1 1 46%", background: (!estGerant && manquants.length > 0) ? "#f0d8b8" : "#e8213a", color: "#fff", border: "none", borderRadius: "10px", padding: "0.8rem", fontFamily: "'Poppins', sans-serif", fontSize: "0.88rem", fontWeight: "bold", cursor: (!estGerant && manquants.length > 0) ? "not-allowed" : "pointer" }}>
                    {signe ? "Refaire" : estGerant ? "Déposer ma signature" : "J'ai lu — je confirme"}
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ color: "#8a6238", fontSize: "0.78rem" }}>Signe avec ton doigt dans le cadre :</div>
                  <PavSignature onChange={setSigTrace} />
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button onClick={estGerant ? async () => {
                      if (!sigTrace) { flash("⚠️ Signe dans le cadre avant de valider"); return; }
                      setSigSaving(true);
                      try {
                        const patch = { signature_png: sigTrace, signature_le: new Date().toISOString() };
                        await updateUser(currentUser.id, patch);
                        const maj = { ...currentUser, ...patch };
                        setCurrentUser(maj);
                        try { localStorage.setItem("sekai_user", JSON.stringify(maj)); } catch {}
                        loadUsers(); setSigTrace(null); setShowSignature(false);
                        flash("✅ Signature enregistrée");
                      } catch { flash("❌ Erreur"); } finally { setSigSaving(false); }
                    } : handleSignerContrat} disabled={sigSaving || !sigTrace}
                      style={{ ...btnPrimary, flex: 1, opacity: (sigSaving || !sigTrace) ? 0.5 : 1 }}>
                      {sigSaving ? "Enregistrement..." : estGerant ? "Enregistrer ma signature" : "Je confirme avoir lu ce contrat"}
                    </button>
                    <button onClick={() => { setShowSignature(false); setSigTrace(null); }} style={{ background: "#faebd7", color: "#94703f", border: "none", padding: "0.9rem 1rem", borderRadius: "10px", cursor: "pointer" }}><X size={16} /></button>
                  </div>
                  {!estGerant && <div style={{ color: "#94703f", fontSize: "0.72rem", lineHeight: 1.4 }}>Tu déclares avoir lu et accepté le contrat. Ta confirmation et la date sont enregistrées. ⚠️ Ça ne remplace pas la signature à la main : imprime le contrat, signe-le et remets-le au plus tard ton premier jour de travail.</div>}
                </>
              )}
            </div>
          );
        })()}
        {!showChangePwd ? (
          <button onClick={() => setShowChangePwd(true)} style={{ background: "#fff", border: "1px solid #efe0c9", color: "#3d1a0a", borderRadius: "14px", padding: "1rem", fontFamily: "'Poppins', sans-serif", fontSize: "0.95rem", cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: "9px" }}>
            <Lock size={17} color="#e8213a" /> Changer mon mot de passe
          </button>
        ) : (
          <div style={{ background: "#fff", border: "1px solid #efe0c9", borderRadius: "14px", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            <div style={{ color: "#e8213a", fontSize: "0.9rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}><Lock size={15} /> Changer le mot de passe</div>
            <div style={{ position: "relative" }}>
              <input value={oldPwd} onChange={e => setOldPwd(e.target.value)} placeholder="Ancien mot de passe" type={showOldPwd ? "text" : "password"} style={{ ...inputStyle, paddingRight: "3rem" }} />
              <button onClick={() => setShowOldPwd(p => !p)} style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", padding: 0 }}>{showOldPwd ? <EyeOff size={18} color="#c8a878" /> : <Eye size={18} color="#c8a878" />}</button>
            </div>
            <div style={{ position: "relative" }}>
              <input value={newPwd} onChange={e => setNewPwd(e.target.value)} placeholder="Nouveau mot de passe" type={showNewPwd ? "text" : "password"} style={{ ...inputStyle, paddingRight: "3rem" }} />
              <button onClick={() => setShowNewPwd(p => !p)} style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", padding: 0 }}>{showNewPwd ? <EyeOff size={18} color="#c8a878" /> : <Eye size={18} color="#c8a878" />}</button>
            </div>
            <div style={{ position: "relative" }}>
              <input value={newPwd2} onChange={e => setNewPwd2(e.target.value)} placeholder="Confirmer le nouveau mot de passe" type={showNewPwd2 ? "text" : "password"} style={{ ...inputStyle, paddingRight: "3rem" }} />
              <button onClick={() => setShowNewPwd2(p => !p)} style={{ position: "absolute", right: "0.75rem", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "1.1rem", padding: 0 }}>{showNewPwd2 ? <EyeOff size={18} color="#c8a878" /> : <Eye size={18} color="#c8a878" />}</button>
            </div>
            {pwdMsg && <p style={{ color: pwdMsg.startsWith("✅") ? "#5cb85c" : "#e57373", fontSize: "0.85rem", margin: 0 }}>{pwdMsg.replace(/^[^A-Za-zÀ-ÿ0-9]+/, "").trim()}</p>}
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={handleChangePwd} style={{ ...btnPrimary, flex: 1 }}>Confirmer</button>
              <button onClick={() => { setShowChangePwd(false); setOldPwd(""); setNewPwd(""); setNewPwd2(""); setPwdMsg(""); }} style={{ background: "#faebd7", color: "#94703f", border: "none", padding: "0.9rem 1rem", borderRadius: "10px", cursor: "pointer" }}><X size={16} /></button>
            </div>
          </div>
        )}
        {isAdmin && (() => {
          const aTraiter = (allUsers || []).filter((u: any) => u.role !== "tablette" && (ficheManquants(u).length > 0 || !u.signature_png)).length;
          return (
            <button onClick={() => allerA("dossiers")} style={{ background: aTraiter ? "#fffbe6" : "#fff", border: `1px solid ${aTraiter ? "#fde68a" : "#efe0c9"}`, color: "#3d1a0a", borderRadius: "14px", padding: "1rem", fontFamily: "'Poppins', sans-serif", fontSize: "0.95rem", cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: "9px" }}>
              <ListChecks size={17} color={aTraiter ? "#b45309" : "#e8213a"} />
              <span style={{ flex: 1 }}>
                Dossiers du personnel
                <div style={{ fontSize: "0.76rem", color: aTraiter ? "#b45309" : "#8a6238", marginTop: "2px", fontWeight: aTraiter ? 600 : 400 }}>
                  {allUsers.length === 0 ? "Chargement..." : aTraiter === 0 ? "Tout est complet ✓" : `${aTraiter} dossier${aTraiter > 1 ? "s" : ""} à compléter`}
                </div>
              </span>
            </button>
          );
        })()}
        {isAdmin && (
          <button onClick={() => allerA("comptes")} style={{ background: "#fff", border: "1px solid #efe0c9", color: "#3d1a0a", borderRadius: "14px", padding: "1rem", fontFamily: "'Poppins', sans-serif", fontSize: "0.95rem", cursor: "pointer", textAlign: "left", display: "flex", alignItems: "center", gap: "9px" }}>
            <Users size={17} color="#e8213a" /> Gestion des comptes
          </button>
        )}

        <button onClick={handleLogout} style={{ background: "#fff5f5", border: "1px solid #f5c8c8", color: "#e8213a", borderRadius: "14px", padding: "1rem", fontFamily: "'Poppins', sans-serif", fontSize: "0.95rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontWeight: 600 }}>
          <LogOut size={17} /> Se déconnecter
        </button>

        {/* ── MES DOCUMENTS ── */}
        <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
            <div style={{ color: "#e8213a", fontSize: "0.95rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}><FileText size={16} /> {isAdmin ? "Documents équipe" : "Mes documents"}</div>
            <button onClick={() => { setDocUploadEmploye(isAdmin ? "" : currentUser.prenom); setDocUploadTitre(""); setShowDocUpload(true); }}
              style={{ background: "#e8213a", color: "#fff", border: "none", borderRadius: "8px", padding: "0.35rem 0.7rem", fontSize: "0.78rem", fontWeight: "bold", cursor: "pointer", fontFamily: "'Poppins', sans-serif", display: "flex", alignItems: "center", gap: "4px" }}>
              <Plus size={13} /> Ajouter
            </button>
          </div>
          {documentsLoading && <div style={{ color: "#94703f", fontSize: "0.82rem", textAlign: "center", padding: "0.8rem" }}>Chargement...</div>}
          {(() => {
            const mesDocs = isAdmin ? documents : documents.filter(d => d.employe_nom === currentUser.prenom);
            if (!documentsLoading && mesDocs.length === 0) return <div style={{ color: "#94703f", fontSize: "0.82rem", textAlign: "center", padding: "0.8rem" }}>Aucun document</div>;

            // 🔴 UN SEUL CONTRAT PAR PERSONNE À L'ÉCRAN — celui qui court.
            // La liste portait jusqu'à trois contrats pour la même personne (les
            // anciens, générés avant la règle de l'an glissant) et on ne s'y
            // retrouvait plus. Les anciens sont REPLIÉS, pas supprimés.
            const estContrat = (d: any) => /contrat/i.test(String(d.type_doc || "")) || /contrat/i.test(String(d.titre || ""));
            const ts = (d: any) => new Date(d.created_at || 0).getTime();
            const contrats = mesDocs.filter(estContrat).sort((a, b) => ts(b) - ts(a));
            const autres = mesDocs.filter(d => !estContrat(d));
            const vus = new Set<string>();
            const enCours: any[] = [], anciens: any[] = [];
            for (const d of contrats) {
              const cle = String(d.employe_nom || "").toLowerCase();
              if (vus.has(cle)) anciens.push(d); else { vus.add(cle); enCours.push(d); }
            }
            const dateFr = (d: any) => d.created_at ? new Date(d.created_at).toLocaleDateString("fr-BE") : "";

            const ligne = (d: any, ancien = false) => (
              <div key={d.id} style={{ display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.6rem 0", borderTop: "1px solid #f0d8b8", opacity: ancien ? 0.6 : 1 }}>
                <button onClick={() => handleOpenDocument(d)} style={{ flex: 1, background: "none", border: "none", textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.6rem", padding: 0, fontFamily: "'Poppins', sans-serif" }}>
                  <FileText size={20} color={ancien ? "#c8a878" : "#e8213a"} />
                  <div>
                    <div style={{ color: "#3d1a0a", fontSize: "0.88rem", fontWeight: "600" }}>{isAdmin && estContrat(d) ? `Contrat — ${d.employe_nom}` : d.titre}</div>
                    <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>{!isAdmin && estContrat(d) ? "" : (isAdmin && !estContrat(d) ? `${d.employe_nom} · ` : "")}{dateFr(d)}{d.taille ? " · " + Math.round(d.taille/1024) + " Ko" : ""}</div>
                  </div>
                </button>
                {isAdmin && (
                  <button onClick={() => handleDeleteDocument(d.id)} style={{ background: "none", color: "#94703f", border: "none", cursor: "pointer" }}><Trash2 size={15} /></button>
                )}
              </div>
            );

            return (
              <>
                {enCours.map(d => ligne(d))}
                {autres.map(d => ligne(d))}
                {anciens.length > 0 && (
                  <>
                    <button onClick={() => setShowAnciensContrats(v => !v)}
                      style={{ width: "100%", marginTop: "0.6rem", background: "none", border: "1px dashed #f0d8b8", borderRadius: "8px", color: "#8a6238", fontSize: "0.76rem", padding: "0.5rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>
                      {showAnciensContrats ? "Masquer" : "Afficher"} les anciens contrats ({anciens.length})
                    </button>
                    {showAnciensContrats && (
                      <>
                        <div style={{ color: "#94703f", fontSize: "0.7rem", padding: "0.5rem 0 0" }}>
                          Remplacés par un contrat plus récent. Conservés : un contrat de travail se garde 5 ans après la fin de la relation.
                        </div>
                        {anciens.map(d => ligne(d, true))}
                      </>
                    )}
                  </>
                )}
              </>
            );
          })()}

          {/* Fiches de salaire */}
          {(() => {
            const mesFiches = isAdmin ? fichesPaie : fichesPaie.filter((f: any) => f.employe_nom === currentUser.prenom);
            if (mesFiches.length === 0) return null;
            return (
              <>
                <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "bold", marginTop: "0.9rem", marginBottom: "0.2rem", borderTop: "1.5px dashed #f0d8b8", paddingTop: "0.7rem" }}>FICHES DE SALAIRE</div>
                {mesFiches.map((f: any) => (
                  <div key={f.id} style={{ display: "flex", alignItems: "center", gap: "0.6rem", padding: "0.6rem 0", borderTop: "1px solid #f0d8b8" }}>
                    <button onClick={() => setPdfModal(genererPDFFiche(f, isAdmin ? allUsers.find((u: any) => u.id === f.employe_id) : currentUser, paieDocDate))} style={{ flex: 1, background: "none", border: "none", textAlign: "left", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.6rem", padding: 0, fontFamily: "'Poppins', sans-serif" }}>
                      <FileText size={20} color="#4caf50" />
                      <div>
                        <div style={{ color: "#3d1a0a", fontSize: "0.88rem", fontWeight: "600" }}>Fiche de paie {f.periode || ""}</div>
                        <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>{isAdmin && <span>{f.employe_nom} · </span>}{f.heures_total}h · Net {fmt(f.salaire_net)} €</div>
                      </div>
                    </button>
                  </div>
                ))}
              </>
            );
          })()}
        </div>

        {/* Modal upload document */}
        {showDocUpload && (
          <div onClick={() => setShowDocUpload(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: "12vh" }}>
            <div onClick={e => e.stopPropagation()} style={{ background: "#fff8f0", borderRadius: "16px", padding: "1.4rem", width: "90%", maxWidth: "380px", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Ajouter un document</div>
                <button onClick={() => setShowDocUpload(false)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              {isAdmin && (
                <select value={docUploadEmploye} onChange={e => setDocUploadEmploye(e.target.value)} style={inputStyle}>
                  <option value="">Choisir l'employé...</option>
                  {allUsers.map((u: any) => <option key={u.id} value={u.prenom}>{u.prenom}</option>)}
                </select>
              )}
              <input value={docUploadTitre} onChange={e => setDocUploadTitre(e.target.value)} placeholder="Titre (ex: Contrat) — optionnel" style={inputStyle} />
              <label style={{ background: "#e8213a", color: "#fff", padding: "0.9rem", borderRadius: "10px", fontWeight: "bold", fontSize: "0.95rem", cursor: "pointer", textAlign: "center", fontFamily: "'Poppins', sans-serif" }}>
                {docUploading ? "Envoi..." : "Choisir un PDF"}
                <input type="file" accept="application/pdf" disabled={docUploading} onChange={e => { const f = e.target.files?.[0]; if (f) handleUploadDocument(f); }} style={{ display: "none" }} />
              </label>
              <div style={{ color: "#8a6238", fontSize: "0.7rem", textAlign: "center" }}>PDF · max 8 Mo</div>
            </div>
          </div>
        )}
      </div>
      {/* Version installée : sert à vérifier qu'un téléphone tourne bien sur le
          dernier build. La PWA garde une copie en cache et peut rester en
          retard plusieurs heures. */}
      <div style={{ textAlign: "center", color: "#94703f", fontSize: "0.66rem", padding: "1rem 1rem 0" }}>
        Version {__BUILD_ID__}
      </div>
      <BottomNav />
    </div>
  );

  // ── COMPTES ────────────────────────────────────────────────
  // ── DOSSIERS DU PERSONNEL (admin) ───────────────────────────────────────
  // Qui n'a pas fini sa fiche, qui n'a pas signé. Trié par ce qui reste à faire.
  if (page === "dossiers" && isAdmin) {
    const LIB: Record<string, string> = { nom: "Nom", date_naissance: "Naissance", adresse_employe: "Adresse", nrn: "Registre national", iban: "IBAN", etat_civil: "État civil" };
    const gens = (allUsers || []).filter((u: any) => u.role !== "tablette");
    const rang = (u: any) => (ficheManquants(u).length > 0 ? 0 : !u.signature_png ? 1 : 2);
    const tries = [...gens].sort((a, b) => rang(a) - rang(b) || String(a.prenom).localeCompare(String(b.prenom)));
    const nbIncomplets = gens.filter((u: any) => ficheManquants(u).length > 0).length;
    const nbNonSignes = gens.filter((u: any) => ficheManquants(u).length === 0 && !u.signature_png).length;
    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "5rem" }}>
        {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>}
        <EnTete Icon={ListChecks} titre="Dossiers du personnel" retour={() => allerA("menu")} />

        <div style={{ padding: "1.2rem", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          <div style={{ display: "flex", gap: "0.6rem" }}>
            <div style={{ flex: 1, background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.8rem", textAlign: "center" }}>
              <div style={{ fontSize: "1.4rem", fontWeight: "bold", color: nbIncomplets ? "#b45309" : "#2e7d32" }}>{nbIncomplets}</div>
              <div style={{ fontSize: "0.72rem", color: "#8a6238" }}>fiche{nbIncomplets > 1 ? "s" : ""} incomplète{nbIncomplets > 1 ? "s" : ""}</div>
            </div>
            <div style={{ flex: 1, background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.8rem", textAlign: "center" }}>
              <div style={{ fontSize: "1.4rem", fontWeight: "bold", color: nbNonSignes ? "#b45309" : "#2e7d32" }}>{nbNonSignes}</div>
              <div style={{ fontSize: "0.72rem", color: "#8a6238" }}>contrat{nbNonSignes > 1 ? "s" : ""} à signer</div>
            </div>
          </div>

          {!signatureGerant && (
            <div style={{ background: "#fffbe6", border: "1px solid #fde68a", borderRadius: "12px", padding: "0.8rem", color: "#b45309", fontSize: "0.8rem", lineHeight: 1.45 }}>
              ⚠️ Ta signature de gérant n'est pas encore déposée. Tant qu'elle manque, les contrats sortent avec une case employeur vide. Profil → Ma signature.
            </div>
          )}

          {gens.length === 0 && <div style={{ color: "#94703f", fontSize: "0.85rem", textAlign: "center", padding: "1.5rem" }}>Chargement...</div>}

          {tries.map((u: any) => {
            const manq = ficheManquants(u);
            const signe = !!u.signature_png;
            const ok = manq.length === 0 && signe;
            const per = periodeContrat(u.contrat_debut || null);
            return (
              <div key={u.id} style={{ background: "#fff8f0", border: `1.5px solid ${ok ? "#bfe3c5" : manq.length ? "#fde68a" : "#f0d8b8"}`, borderRadius: "12px", padding: "0.9rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: manq.length || !signe ? "0.5rem" : 0 }}>
                  <div style={{ flex: 1, fontWeight: "bold", color: "#3d1a0a", fontSize: "0.95rem" }}>
                    {u.prenom}{u.nom ? ` ${u.nom}` : ""}
                    <span style={{ fontWeight: 400, color: "#8a6238", fontSize: "0.75rem" }}> · {u.type_contrat === "flexi" ? "flexi" : u.type_contrat === "cdi" ? "CDI" : "étudiant"}</span>
                  </div>
                  <div style={{ fontSize: "0.75rem", fontWeight: 600, color: ok ? "#2e7d32" : "#b45309" }}>{ok ? "✓ complet" : manq.length ? "fiche" : "à signer"}</div>
                </div>

                {manq.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem", marginBottom: "0.5rem" }}>
                    {manq.map(k => <span key={k} style={{ background: "#fffbe6", border: "1px solid #fde68a", color: "#b45309", borderRadius: "20px", padding: "0.15rem 0.6rem", fontSize: "0.72rem" }}>{LIB[k] || k}</span>)}
                  </div>
                )}

                {manq.length === 0 && (
                  <div style={{ color: signe ? "#2e7d32" : "#b45309", fontSize: "0.78rem", marginBottom: "0.5rem" }}>
                    {signe
                      ? <>Lu et accepté le {new Date(u.signature_le).toLocaleDateString("fr-BE")} · contrat du {per.debutFr} au {per.finFr} · signature papier à récupérer</>
                      : <>Fiche complète — en attente de son accusé de lecture</>}
                  </div>
                )}

                <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
                  <button onClick={() => apercuMonContrat(u)} disabled={manq.length > 0}
                    style={{ flex: "1 1 46%", background: manq.length > 0 ? "#f3e6d3" : "#faebd7", border: "none", color: manq.length > 0 ? "#b89a78" : "#3d1a0a", borderRadius: "8px", padding: "0.55rem", fontSize: "0.8rem", cursor: manq.length > 0 ? "not-allowed" : "pointer", fontFamily: "'Poppins', sans-serif" }}>
                    {manq.length > 0 ? "Contrat indisponible" : "Voir le contrat"}
                  </button>
                  <button onClick={() => { setPage("paie"); setEditingPaieUser({ ...u }); loadUsers(); }} style={{ flex: "1 1 46%", background: "#faebd7", border: "none", color: "#e8213a", borderRadius: "8px", padding: "0.55rem", fontSize: "0.8rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>Compléter à sa place</button>
                </div>
              </div>
            );
          })}

          <div style={{ color: "#94703f", fontSize: "0.74rem", lineHeight: 1.5, padding: "0 0.2rem" }}>
            Chacun remplit sa fiche et signe depuis son propre compte, dans Profil. « Compléter à sa place » n'est là que pour dépanner.
          </div>
        </div>
        <BottomNav />
      </div>
    );
  }

  if (page === "comptes" && isAdmin) return (
    <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "5rem" }}>
      {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>}
      <EnTete Icon={Users} titre="Comptes" retour={() => allerA("menu")}
        actions={<button onClick={() => setShowNewUser(true)} style={{ ...BTN_ENTETE, background: "#e8213a", borderColor: "#e8213a", color: "#fff" }}><Plus size={15} /> Nouveau</button>} />
      {showNewUser && (
        <div style={{ margin: "1rem", background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
          <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.9rem" }}>Nouveau compte</div>
          <input value={newUserPrenom} onChange={e => setNewUserPrenom(e.target.value)} placeholder="Prénom..." style={inputStyle} />
          <input value={newUserPassword} onChange={e => setNewUserPassword(e.target.value)} placeholder="Mot de passe..." style={inputStyle} />
          <select value={newUserRole} onChange={e => setNewUserRole(e.target.value)} style={inputStyle}>
            <option value="employe">Employé</option>
            <option value="admin">Admin</option>
            {isSuperAdmin && <option value="superadmin">Super Admin</option>}
          </select>
          <select value={newUserRestaurant} onChange={e => setNewUserRestaurant(e.target.value)} style={inputStyle}>
            <option value="">Tous les restaurants</option>
            {RESTAURANTS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>

          <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "bold", marginTop: "0.3rem", borderTop: "1px dashed #f0d8b8", paddingTop: "0.6rem" }}>INFOS CONTRAT (pour générer la fiche)</div>
          <input value={newUserNom} onChange={e => setNewUserNom(e.target.value)} placeholder="Nom de famille" style={inputStyle} />
          <input value={newUserNaissance} onChange={e => setNewUserNaissance(e.target.value)} placeholder="Date de naissance (JJ/MM/AAAA)" style={inputStyle} />
          <input value={newUserAdresse} onChange={e => setNewUserAdresse(e.target.value)} placeholder="Adresse (rue, code postal ville)" style={inputStyle} />
          <input value={newUserNrn} onChange={e => setNewUserNrn(e.target.value)} placeholder="No. Registre National (optionnel)" style={inputStyle} />
          <input value={newUserIban} onChange={e => setNewUserIban(e.target.value)} placeholder="IBAN (BE...)" style={inputStyle} />
          <select value={newUserType} onChange={e => setNewUserType(e.target.value)} style={inputStyle}>
            <option value="etudiant">Étudiant</option>
            <option value="flexi">Flexi-job</option>
            <option value="cdi">CDI</option>
          </select>
          <label style={{ display: "flex", alignItems: "center", gap: "0.6rem", color: "#3d1a0a", fontSize: "0.85rem", cursor: "pointer" }}>
            <input type="checkbox" checked={newUserGenContrat} onChange={e => setNewUserGenContrat(e.target.checked)} style={{ width: "1.1rem", height: "1.1rem", accentColor: "#e8213a" }} />
            Générer automatiquement le contrat rempli
          </label>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button onClick={handleCreateUser} style={{ ...btnPrimary, flex: 1 }}>Créer</button>
            <button onClick={() => setShowNewUser(false)} style={{ background: "#faebd7", color: "#94703f", border: "none", padding: "0.9rem 1rem", borderRadius: "10px", cursor: "pointer" }}><X size={16} /></button>
          </div>
        </div>
      )}
      <div style={{ padding: "0.75rem 1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {allUsers.map(u => (
          <div key={u.id} style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem" }}>
            {editingUser?.id === u.id ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                <input value={editingUser.prenom} onChange={e => setEditingUser(prev => ({ ...prev, prenom: e.target.value }))} style={inputStyle} />
                <select value={editingUser.role} onChange={e => setEditingUser(prev => ({ ...prev, role: e.target.value }))} style={inputStyle}>
                  <option value="employe">Employé</option>
                  <option value="admin">Admin</option>
                  {isSuperAdmin && <option value="superadmin">Super Admin</option>}
                </select>
                <select value={editingUser.restaurant_id || ""} onChange={e => setEditingUser(prev => ({ ...prev, restaurant_id: e.target.value }))} style={inputStyle}>
                  <option value="">Tous les restaurants</option>
                  {RESTAURANTS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
                <div style={{ display: "flex", gap: "0.5rem" }}>
                  <button onClick={handleUpdateUser} style={{ ...btnPrimary, flex: 1 }}>Sauvegarder</button>
                  <button onClick={() => setEditingUser(null)} style={{ background: "#faebd7", color: "#94703f", border: "none", padding: "0.9rem 1rem", borderRadius: "10px", cursor: "pointer" }}><X size={16} /></button>
                </div>
              </div>
            ) : (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ color: "#3d1a0a", fontSize: "0.95rem", fontWeight: "bold" }}>{u.prenom}</div>
                  <div style={{ color: "#8a6238", fontSize: "0.75rem", marginTop: "0.2rem" }}>
                    {u.role === "superadmin" ? "Super Admin" : u.role === "admin" ? "Admin" : "Employé"}
                    {u.restaurant_id && ` · ${RESTAURANTS.find(r => r.id === u.restaurant_id)?.name || u.restaurant_id}`}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "0.4rem" }}>
                  {isAdmin && (
                    <>
                      <button onClick={() => setEditingUser(u)} style={{ background: "#faebd7", border: "none", color: "#e8213a", borderRadius: "8px", padding: "0.4rem 0.7rem", cursor: "pointer", fontSize: "0.85rem" }}></button>
                      {isSuperAdmin && u.id !== currentUser.id && (
                        <button onClick={() => handleDeleteUser(u.id)} style={{ background: "#fff5f5", border: "none", color: "#e57373", borderRadius: "8px", padding: "0.4rem 0.7rem", cursor: "pointer", fontSize: "0.85rem" }}><Trash2 size={15} /></button>
                      )}
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <BottomNav />
    </div>
  );

  // ── FERMETURES PAGE (admin) ──────────────────────────────
  if (page === "fermetures" && isAdmin) {
    const sectionsOrder = ["Équipement & Nettoyage", "Terrasse & salle", "Fermeture générale"];
    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "6rem" }}>
        {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>}
        <EnTete Icon={Calendar} titre="Horaires"
          actions={<button onClick={() => { loadFermetureHistorique(); loadFermetureData(); }} aria-label="Actualiser" style={BTN_ENTETE}><RefreshCw size={16} /></button>}>
          <div style={{ display: "flex", gap: "0.4rem", overflowX: "auto" }}>{ongletsHoraires("fermeture")}</div>
        </EnTete>
        <div style={{ display: "flex", gap: "0.4rem", padding: "0.8rem 1.1rem 0" }}>
          {[{ id: "historique", label: "Historique" }, { id: "gerer", label: "Gérer la checklist" }].map(tab => (
            <button key={tab.id} onClick={() => setFermetureAdminView(tab.id)} style={pastille(fermetureAdminView === tab.id)}>{tab.label}</button>
          ))}
        </div>
        <div style={{ padding: "0.8rem 1.1rem" }}>
          {fermetureAdminView === "historique" && (
            <div>
              {fermeturesHistorique.length === 0 && (
                <div style={{ color: "#94703f", fontSize: "0.82rem", textAlign: "center", padding: "2rem" }}>Aucune fermeture sur les 30 derniers jours</div>
              )}
              {fermeturesHistorique.map((f: any) => {
                const totalTaches = fermetureTaches.filter(t => !t.optionnelle).length;
                const validees = (f.fermeture_validations || []).length;
                const isComplete = !!f.termine_at;
                return (
                  <div key={f.id} onClick={() => setSelectedFermetureId(selectedFermetureId === f.id ? null : f.id)}
                    style={{ background: "#fff8f0", border: "1.5px solid " + (isComplete ? "#4caf5033" : "#f5a62355"), borderRadius: "12px", padding: "1rem", marginBottom: "0.5rem", cursor: "pointer" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ color: isComplete ? "#4caf50" : "#e8213a", fontSize: "0.95rem", fontWeight: "bold", display: "flex", alignItems: "center", gap: "6px" }}>{isComplete ? <CheckCircle size={15} /> : <Clock size={15} />} {new Date(f.date + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short" })}</div>
                        <div style={{ color: "#8a6238", fontSize: "0.78rem", marginTop: "0.2rem" }}>{f.nom_personne}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ color: "#3d1a0a", fontSize: "0.85rem", fontWeight: "bold" }}>{validees} validation{validees > 1 ? "s" : ""}</div>
                        {f.termine_at && <div style={{ color: "#8a6238", fontSize: "0.72rem" }}>Fini à {new Date(f.termine_at).toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit" })}</div>}
                      </div>
                    </div>
                    {selectedFermetureId === f.id && (
                      <div style={{ marginTop: "0.75rem", borderTop: "1px solid #f0d8b8", paddingTop: "0.75rem" }}>
                        {sectionsOrder.map(sec => {
                          const inSec = (f.fermeture_validations || []).filter((v: any) => v.tache_section === sec);
                          if (inSec.length === 0) return null;
                          return (
                            <div key={sec} style={{ marginBottom: "0.5rem" }}>
                              <div style={{ color: "#8a6238", fontSize: "0.72rem", fontWeight: "bold", marginBottom: "0.25rem" }}>{sec}</div>
                              {inSec.map((v: any) => (
                                <div key={v.id} style={{ color: "#3d1a0a", fontSize: "0.8rem", padding: "0.15rem 0" }}>{v.tache_label} <span style={{ color: "#94703f", fontSize: "0.7rem" }}>· {new Date(v.valide_at).toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit" })}</span></div>
                              ))}
                            </div>
                          );
                        })}
                        <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.5rem" }}>Démarré à {new Date(f.demarre_at).toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit" })}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {fermetureAdminView === "gerer" && (
            <div>
              <button onClick={() => { setNewTacheLabel(""); setNewTacheDescription(""); setNewTacheOptionnelle(false); setShowAddTache(true); }}
                style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.7rem 1.2rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.85rem", cursor: "pointer", marginBottom: "1rem" }}><span style={{display:"flex",alignItems:"center",gap:"6px"}}><Plus size={14} /> Ajouter une tâche</span></button>
              {sectionsOrder.map(sec => {
                const taches = fermetureTaches.filter(t => t.section === sec).sort((a: any, b: any) => a.ordre - b.ordre);
                if (taches.length === 0) return null;
                return (
                  <div key={sec} style={{ marginBottom: "1rem" }}>
                    <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "bold", textTransform: "uppercase", marginBottom: "0.4rem" }}>{sec}</div>
                    {taches.map((t: any, idx: number) => (
                      <div key={t.id} style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "10px", padding: "0.8rem 1rem", marginBottom: "0.4rem", display: "flex", alignItems: "center", gap: "0.6rem" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.1rem" }}>
                          <button onClick={() => handleMoveTache(t, "up")} disabled={idx === 0}
                            style={{ background: idx === 0 ? "#faebd7" : "#fff8f0", border: "1px solid #f0d8b8", borderRadius: "4px", width: "1.5rem", height: "1rem", cursor: idx === 0 ? "default" : "pointer", color: idx === 0 ? "#c8a878" : "#3d1a0a", fontSize: "0.7rem", padding: 0, opacity: idx === 0 ? 0.4 : 1 }}>▲</button>
                          <button onClick={() => handleMoveTache(t, "down")} disabled={idx === taches.length - 1}
                            style={{ background: idx === taches.length - 1 ? "#faebd7" : "#fff8f0", border: "1px solid #f0d8b8", borderRadius: "4px", width: "1.5rem", height: "1rem", cursor: idx === taches.length - 1 ? "default" : "pointer", color: idx === taches.length - 1 ? "#c8a878" : "#3d1a0a", fontSize: "0.7rem", padding: 0, opacity: idx === taches.length - 1 ? 0.4 : 1 }}>▼</button>
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", flexWrap: "wrap" }}>
                            <span style={{ color: "#3d1a0a", fontSize: "0.92rem", fontWeight: "bold" }}>{t.label}</span>
                            {t.optionnelle && <span style={{ background: "#e0e0e0", color: "#666", borderRadius: "8px", padding: "0.1rem 0.4rem", fontSize: "0.6rem", fontWeight: "bold" }}>OPTIONNELLE</span>}
                          </div>
                          {t.description && <div style={{ color: "#8a6238", fontSize: "0.72rem", marginTop: "0.2rem" }}>{t.description}</div>}
                        </div>
                        <div style={{ display: "flex", gap: "0.3rem" }}>
                          <button onClick={() => setEditingTache({ ...t })}
                            style={{ background: "#faebd7", border: "1px solid #f0d8b8", color: "#e8213a", borderRadius: "8px", padding: "0.4rem 0.6rem", cursor: "pointer", fontSize: "0.85rem" }}><Pencil size={14} /></button>
                          <button onClick={() => handleDeleteTache(t.id)}
                            style={{ background: "#fff5f5", border: "1px solid #e8213a33", color: "#e57373", borderRadius: "8px", padding: "0.4rem 0.6rem", cursor: "pointer", fontSize: "0.85rem" }}><Trash2 size={14} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        {showAddTache && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
            <div style={{ background: "#fff8f0", borderRadius: "16px 16px 0 0", padding: "1.2rem", width: "100%", display: "flex", flexDirection: "column", gap: "0.7rem", maxHeight: "90vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Nouvelle tâche</div>
                <button onClick={() => setShowAddTache(false)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              <select value={newTacheSection} onChange={e => setNewTacheSection(e.target.value)} style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                {sectionsOrder.map(sec => <option key={sec} value={sec}>{sec}</option>)}
              </select>
              <input value={newTacheLabel} onChange={e => setNewTacheLabel(e.target.value)} placeholder="Label de la tâche..."
                style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" }} />
              <textarea value={newTacheDescription} onChange={e => setNewTacheDescription(e.target.value)} placeholder="Description (optionnel)..." rows={2}
                style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.9rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box", resize: "none" }} />
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <input type="checkbox" id="newOpt" checked={newTacheOptionnelle} onChange={e => setNewTacheOptionnelle(e.target.checked)} style={{ width: "1.1rem", height: "1.1rem", accentColor: "#f5c842", cursor: "pointer" }} />
                <label htmlFor="newOpt" style={{ color: "#3d1a0a", fontSize: "0.85rem", cursor: "pointer" }}>Tâche optionnelle (ne bloque pas le bouton Terminer)</label>
              </div>
              <button onClick={handleCreateTache} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%" }}>Ajouter</button>
            </div>
          </div>
        )}
        {editingTache && (
          <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "flex-end" }}>
            <div style={{ background: "#fff8f0", borderRadius: "16px 16px 0 0", padding: "1.2rem", width: "100%", display: "flex", flexDirection: "column", gap: "0.7rem", maxHeight: "90vh", overflowY: "auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ color: "#e8213a", fontWeight: "bold", fontSize: "0.95rem" }}>Modifier la tâche</div>
                <button onClick={() => setEditingTache(null)} style={{ background: "#faebd7", border: "none", color: "#8a6238", borderRadius: "50%", width: "2rem", height: "2rem", cursor: "pointer" }}><X size={16} /></button>
              </div>
              <select value={editingTache.section} onChange={e => setEditingTache((prev: any) => ({ ...prev, section: e.target.value }))}
                style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%" }}>
                {sectionsOrder.map(sec => <option key={sec} value={sec}>{sec}</option>)}
              </select>
              <input value={editingTache.label} onChange={e => setEditingTache((prev: any) => ({ ...prev, label: e.target.value }))}
                style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box" }} />
              <textarea value={editingTache.description || ""} onChange={e => setEditingTache((prev: any) => ({ ...prev, description: e.target.value }))} rows={2}
                style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "0.9rem", fontFamily: "'Poppins', sans-serif", outline: "none", width: "100%", boxSizing: "border-box", resize: "none" }} />
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <input type="checkbox" id="editOpt" checked={!!editingTache.optionnelle} onChange={e => setEditingTache((prev: any) => ({ ...prev, optionnelle: e.target.checked }))} style={{ width: "1.1rem", height: "1.1rem", accentColor: "#f5c842", cursor: "pointer" }} />
                <label htmlFor="editOpt" style={{ color: "#3d1a0a", fontSize: "0.85rem", cursor: "pointer" }}>Tâche optionnelle</label>
              </div>
              <button onClick={handleUpdateTache} style={{ background: "#e8213a", color: "#fff", border: "none", padding: "0.9rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "1rem", cursor: "pointer", width: "100%" }}>Sauvegarder</button>
            </div>
          </div>
        )}
        <BottomNav />
      </div>
    );
  }

  // ── STOCK ──────────────────────────────────────────────────
  const storeOrder = restaurant?.id === "rue-neuve" ? STORE_ORDER_RUE_NEUVE : STORE_ORDER_EVENT;
  const stock = groupByStore(items);
  const stores = storeOrder.filter(s => stock[s] && stock[s].length > 0);
  const allAlerts = items.filter(i => isLow(i));
  const totalAlerts = allAlerts.length;
  const aVerifier = items.filter(i => stockStatut(i) === "verifier");
  const nonComptes = items.filter(i => stockStatut(i) === "non_compte");
  const coef = coefSaison(saisonnalite);
  // Dernier comptage par magasin
  const dernierComptage: Record<string, string> = {};
  items.forEach(i => {
    if (!i.updated_at) return;
    if (!dernierComptage[i.store] || i.updated_at > dernierComptage[i.store]) dernierComptage[i.store] = i.updated_at;
  });
  const joursDepuis = (iso?: string) => iso ? Math.floor((Date.now() - new Date(iso).getTime()) / 86400000) : null;

  function texteListeCourses() {
    const lignes = [`🛒 Sekai — ${restaurant?.name}`, getTodayStr(), ""];
    storeOrder.forEach(store => {
      const list = allAlerts.filter(i => i.store === store);
      if (list.length === 0) return;
      lignes.push(`— ${store} —`);
      list.forEach(i => {
        const q = qteACommander(i, coef);
        lignes.push(`• ${i.name}${q ? ` : ${q} ${i.unit || "u."}` : ""}`);
      });
      lignes.push("");
    });
    return lignes.join("\n").trim();
  }

  async function partagerListe() {
    const texte = texteListeCourses();
    try {
      if (navigator.share) { await navigator.share({ title: "Liste de courses", text: texte }); return; }
      await navigator.clipboard.writeText(texte);
      flash("📋 Liste copiée");
    } catch { /* partage annulé par l'utilisateur : rien à signaler */ }
  }

  // Bandeau « qui fait les courses », affiché sur tous les écrans de Stock
  const bandeauCourses = (() => {
        const prevu = responsableCourses(coursesOrdre, coursesAncrage, 0);
        if (!prevu) return null;
        const sem = cleSemaine(0);
        const remplacant = remplacements[sem];
        const qui = remplacant || prevu;
        // Un remplacement ne vaut que pour cette semaine : les suivantes suivent la rotation
        const suivant = remplacements[cleSemaine(1)] || responsableCourses(coursesOrdre, coursesAncrage, 1);
        const apres = remplacements[cleSemaine(2)] || responsableCourses(coursesOrdre, coursesAncrage, 2);
        const cestMoi = normTexte(qui) === normTexte(currentUser?.prenom);
        return (
          <div style={{ margin: "0.8rem 1.1rem 0", background: cestMoi ? "#fff5f5" : "#fff8f0", border: `2px solid ${cestMoi ? "#e8213a" : "#f0d8b8"}`, borderRadius: "12px", padding: "0.8rem 1rem" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "0.5rem" }}>
              <div>
                <div style={{ color: "#8a6238", fontSize: "0.68rem", fontWeight: "bold", letterSpacing: "0.02em" }}>COURSES DE LA SEMAINE</div>
                <div style={{ color: cestMoi ? "#e8213a" : "#3d1a0a", fontSize: "1.25rem", fontWeight: 900, marginTop: "0.1rem" }}>
                  🛒 {qui}{cestMoi && <span style={{ fontSize: "0.8rem", fontWeight: 700 }}> — c'est toi</span>}
                </div>
                {remplacant && (
                  <div style={{ color: "#b45309", fontSize: "0.7rem", marginTop: "0.15rem" }}>
                    remplace <b>{prevu}</b> · uniquement cette semaine
                  </div>
                )}
              </div>
              <button onClick={() => setChoixRemplacant(v => !v)}
                style={{ background: "#faebd7", color: "#8a6238", border: "1.5px solid #f0d8b8", borderRadius: "8px", padding: "0.35rem 0.7rem", fontSize: "0.74rem", fontWeight: 700, cursor: "pointer", fontFamily: "'Poppins', sans-serif", flexShrink: 0 }}>
                {remplacant ? "Modifier" : "Remplacer"}
              </button>
            </div>

            {choixRemplacant && (
              <div style={{ marginTop: "0.6rem", borderTop: "1px solid #f0d8b8", paddingTop: "0.6rem" }}>
                <div style={{ color: "#8a6238", fontSize: "0.7rem", marginBottom: "0.4rem" }}>Qui fait les courses à la place, cette semaine ?</div>
                <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.35rem" }}>
                  {coursesOrdre.filter(p => p !== qui).map(p => (
                    <button key={p} onClick={() => definirRemplacant(sem, p)}
                      style={{ background: "#faebd7", color: "#3d1a0a", border: "1.5px solid #f0d8b8", borderRadius: "16px", padding: "0.4rem 0.8rem", fontSize: "0.78rem", fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>
                      {p}
                    </button>
                  ))}
                  {remplacant && (
                    <button onClick={() => definirRemplacant(sem, null)}
                      style={{ background: "#fff0f0", color: "#e8213a", border: "1.5px solid #f5c2c2", borderRadius: "16px", padding: "0.4rem 0.8rem", fontSize: "0.78rem", fontWeight: 700, cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>
                      Rétablir {prevu}
                    </button>
                  )}
                </div>
              </div>
            )}

            <div style={{ color: "#8a6238", fontSize: "0.7rem", marginTop: "0.35rem" }}>
              semaine prochaine : <b>{suivant}</b> · puis <b>{apres}</b>
            </div>
          </div>
        );
      })();

  // ── ACCUEIL (admins) ───────────────────────────────────────
  // La journée en un écran : ce qui rentre, ce qui est à noter, à payer, à
  // commander, et qui travaille. Chaque carte mène à l'écran complet.
  // 🔴 La comparaison sur un an se fait AUX BORNES SEULES : 2025 n'a aucun
  // relevé du soir, un écart « tout compris » serait inventé.
  if (page === "accueil" && isAdmin) {
    const CARTE: React.CSSProperties = { background: "#fff", border: "1px solid #efe0c9", borderRadius: "16px", padding: "0.95rem 1rem", boxShadow: "0 1px 3px rgba(61,26,10,0.05)", width: "100%", boxSizing: "border-box", textAlign: "left", fontFamily: "'Poppins', sans-serif", color: "#3d1a0a" };
    const Titre = ({ Icon, children, lien }: any) => (
      <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#8a6238", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.45rem" }}>
        <Icon size={15} color="#e8213a" /> <span style={{ flex: 1 }}>{children}</span>{lien && <ChevronRight size={16} />}
      </div>
    );
    const eur = (n: number) => Math.round(n).toLocaleString("fr-BE") + " €";
    const jourLong = (iso: string) => new Date(iso + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" });
    const jourCourt = (iso: string) => new Date(iso + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short", day: "numeric", month: "short" });
    const plus = (n: number) => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return isoLocal(d); };
    const auj = plus(0);

    // Cumul du mois : jusqu'à hier, ou aujourd'hui si le CA du soir est noté
    const f = fenetreCumul();
    const finIso = isoLocal(f.fin);
    // Le chiffre du jour est relu chaque minute : il prime s'il est plus récent.
    const cette = bornesMois ? { ...bornesMois.cette } : {};
    if (directCaJour > (cette[auj]?.ca || 0)) cette[auj] = { ca: directCaJour, cmd: directCmdJour };
    const somme = (o: Record<string, { ca: number; cmd: number }>, debut: string, fin: string) =>
      Object.entries(o).filter(([j]) => j >= debut && j <= fin).reduce((a, [, v]) => ({ ca: a.ca + v.ca, cmd: a.cmd + v.cmd }), { ca: 0, cmd: 0 });
    const cumul = bornesMois ? somme(cette, isoLocal(f.debut), finIso) : null;
    const cumulAvant = bornesMois ? somme(bornesMois.avant, isoLocal(f.debutAvant), isoLocal(f.finAvant)) : null;
    const ecart = cumul && cumulAvant && cumulAvant.ca > 0 ? cumul.ca - cumulAvant.ca : null;

    // Les 7 derniers jours complets, chacun face au même jour de semaine de 2025.
    // La semaine est le premier niveau où le signal dépasse le bruit d'une journée.
    const sept = bornesMois ? Array.from({ length: 7 }, (_, i) => {
      const d = new Date(f.debut7); d.setDate(d.getDate() + i);
      return { iso: isoLocal(d), ca: cette[isoLocal(d)]?.ca || 0, avant: bornesMois.avant[isoLocal(f.recule(d))]?.ca || 0 };
    }) : [];
    const sept7 = sept.reduce((a, j) => a + j.ca, 0), sept7Avant = sept.reduce((a, j) => a + j.avant, 0);
    const maxSept = Math.max(1, ...sept.map(j => Math.max(j.ca, j.avant)));
    const pct7 = sept7Avant > 0 ? (sept7 / sept7Avant - 1) * 100 : null;

    // Ouverture : seuil sur l'horaire OFFICIEL (12h, samedi 13h, dimanche 14h) + 20 min.
    // L'ouverture avancée du week-end est un bonus, on n'alerte pas dessus.
    const hOuv = getPlanDay(auj) === 5 ? 13 : getPlanDay(auj) === 6 ? 14 : 12;
    const maint = new Date();
    const minutes = (d: Date) => d.getHours() * 60 + d.getMinutes();
    const pasDeVente = jourCharge && !premiereCmd && minutes(maint) >= hOuv * 60 + 20 && maint.getHours() < 21;
    const ouvertTard = !!premiereCmd && minutes(premiereCmd) >= hOuv * 60 + 20;

    async function partagerResume() {
      const total = caDeclare[auj];
      const texte = [`Sekai, ${jourLong(auj)}`, `CA tout compris : ${eur(total)}`,
        directCaJour > 0 ? `Bornes : ${eur(directCaJour)} (${directCmdJour} commandes)` : "",
        cumul && ecart != null ? `Mois jusqu'au ${f.fin.getDate()}, aux bornes : ${eur(cumul.ca)}, ${ecart >= 0 ? "+" : "−"}${eur(Math.abs(ecart))} contre l'an passé` : "",
      ].filter(Boolean).join("\n");
      try {
        if (navigator.share) { await navigator.share({ text: texte }); return; }
        await navigator.clipboard.writeText(texte); flash("✅ Résumé copié");
      } catch (e: any) { if (e?.name !== "AbortError") flash("❌ Partage impossible"); }
    }

    // Relevés du soir
    const joursFenetre: string[] = [];
    for (let d = new Date(f.debut); d <= f.fin; d.setDate(d.getDate() + 1)) joursFenetre.push(isoLocal(d));
    const connus = Object.keys(caDeclare).length > 0;
    const declares = joursFenetre.filter(j => caDeclare[j] != null);
    const manquants = connus ? joursFenetre.filter(j => caDeclare[j] == null) : [];
    const totalDeclare = declares.reduce((a, j) => a + caDeclare[j], 0);
    const jourSaisi = caSoirDate || manquants[0] || auj;
    const dejaLa = caDeclare[jourSaisi];
    const montant = parseFloat(caSoirMontant.replace(/\s/g, "").replace(",", "."));
    const bornesDuJour = jourSaisi === auj ? directCaJour : bornesMois?.cette[jourSaisi]?.ca;
    const soirFait = caDeclare[auj] != null && !caSoirDate && !manquants.length;

    // Paiements : retards et 7 jours à venir, sur le cycle en cours et le suivant
    const c0 = debutCycle(new Date());
    const c1 = new Date(c0.getFullYear(), c0.getMonth() + 1, 11);
    const minuit = new Date(); minuit.setHours(0, 0, 0, 0);
    const dans7 = new Date(minuit); dans7.setDate(dans7.getDate() + 7);
    const aVenir = [c0, c1].flatMap(c => lignesDuCycle(c, dettes, rappels, charges)
        .filter(l => l.date && l.date <= dans7 && !cochesAccueil.some(x => x.cle === l.cle && String(x.periode).slice(0, 10) === isoLocal(c))))
      .sort((a, b) => a.date!.getTime() - b.date!.getTime());
    const retards = aVenir.filter(l => l.date! < minuit);

    // Seuil de rentabilité, même formule que finances.ts
    const seuil = charges.length
      ? (charges.reduce((a, c) => a + (parseFloat(c.montant) || 0), 0)
        + dettes.filter(d => detteActive(d) && d.avec_plan && d.mensualite).reduce((a, d) => a + (parseFloat(d.mensualite) || 0), 0)) / 30
      : null;

    const evenement = joursSpeciaux
      .filter((j: any) => String(j.date) >= auj && String(j.date) <= plus(10))
      .sort((a: any, b: any) => String(a.date).localeCompare(String(b.date)))[0];
    const nc = nowcast();
    const input: React.CSSProperties = { background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.7rem 0.8rem", fontSize: "1rem", color: "#3d1a0a", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box", minWidth: 0 };

    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "6rem" }}>
        {messageToast}
        <EnTete titre={`Bonjour ${currentUser.prenom}`} sous={getTodayStr()}
          actions={<button onClick={() => allerA("profil")} aria-label="Mon profil" style={BTN_ENTETE}><UserCircle size={18} /></button>} />

        <div style={{ padding: "0.9rem 1.1rem 0", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          {/* Le CA du jour */}
          <button onClick={() => allerA("direct")} style={{ ...CARTE, cursor: "pointer", background: "#e8213a", border: "none", color: "#fff" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem", fontWeight: 700 }}>
              <Radio size={15} /> <span style={{ flex: 1 }}>Aujourd'hui aux bornes</span> <ChevronRight size={16} />
            </div>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.6rem", marginTop: "0.2rem" }}>
              <span style={{ fontSize: "2.1rem", fontWeight: 800, lineHeight: 1.2 }}>{jourCharge ? eur(directCaJour) : "…"}</span>
              {jourCharge && <span style={{ fontSize: "0.82rem" }}>{directCmdJour} commande{directCmdJour > 1 ? "s" : ""}{premiereCmd ? `, première à ${premiereCmd.toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit" })}` : ""}</span>}
            </div>
            {nc && (
              <div style={{ fontSize: "0.8rem", marginTop: "0.2rem" }}>
                Fin de journée estimée <b>~{Math.round(nc.estim / 5) * 5} €</b>, entre {Math.round(nc.bas / 5) * 5} et {Math.round(nc.haut / 5) * 5} €
              </div>
            )}
          </button>

          {/* Une ouverture ratée coûte 130 à 800 €. On pose la question, on ne conclut
              pas : l'absence de vente peut aussi venir de la borne ou du webhook. */}
          {(pasDeVente || ouvertTard) && (
            <div role="status" style={{ ...CARTE, background: "#fff1f2", borderColor: "#f6c9ce", color: "#b3172b", fontSize: "0.86rem", fontWeight: 600, display: "flex", gap: "0.6rem", alignItems: "center" }}>
              <AlertCircle size={19} style={{ flexShrink: 0 }} />
              {pasDeVente ? `Aucune vente depuis l'ouverture de ${hOuv}h. Magasin fermé ou borne en panne ?` : `Première vente tardive aujourd'hui, pour une ouverture à ${hOuv}h.`}
            </div>
          )}

          {/* Le CA du soir */}
          <div style={CARTE}>
            <Titre Icon={Banknote}>CA de la journée, tout compris</Titre>
            {soirFait ? (
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <CheckCircle size={20} color="#2e7d32" />
                <div style={{ flex: 1, fontSize: "0.92rem" }}><b>{eur(caDeclare[auj])}</b> notés aujourd'hui</div>
                <button onClick={() => { setCaSoirDate(auj); setCaSoirMontant(String(caDeclare[auj])); }} aria-label="Corriger" style={BTN_ENTETE}><Pencil size={15} /></button>
                <button onClick={partagerResume} style={{ ...BTN_ENTETE, background: "#e8213a", borderColor: "#e8213a", color: "#fff" }}>Partager</button>
              </div>
            ) : (<>
              {manquants.length > 0 && (
                <div style={{ color: "#b45309", fontSize: "0.8rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                  {manquants.length === 1 ? `Il manque ${jourLong(manquants[0])}` : `Il manque ${manquants.length} soirs : ${manquants.slice(0, 3).map(jourCourt).join(", ")}${manquants.length > 3 ? "…" : ""}`}
                </div>
              )}
              <div style={{ display: "flex", gap: "0.45rem" }}>
                <input type="date" aria-label="Date" value={jourSaisi} max={auj} onChange={e => setCaSoirDate(e.target.value)} style={{ ...input, flex: "0 1 9.2rem", fontSize: "0.88rem" }} />
                <input inputMode="decimal" aria-label="Montant en euros" placeholder="€" value={caSoirMontant} onChange={e => setCaSoirMontant(e.target.value)}
                  onKeyDown={e => { if (e.key === "Enter" && Number.isFinite(montant) && !caSoirEnvoi) enregistrerCaSoir(jourSaisi); }} style={{ ...input, flex: 1, fontWeight: 700 }} />
                <button disabled={!Number.isFinite(montant) || caSoirEnvoi} onClick={() => enregistrerCaSoir(jourSaisi)} aria-label="Enregistrer le CA"
                  style={{ background: Number.isFinite(montant) ? "#e8213a" : "#e8d8c0", color: "#fff", border: "none", borderRadius: "12px", width: "3rem", flexShrink: 0, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Check size={20} strokeWidth={3} /></button>
              </div>
              <div style={{ color: "#8a6238", fontSize: "0.76rem", marginTop: "0.45rem", textTransform: "none" }}>
                {jourSaisi === auj ? "Aujourd'hui" : jourLong(jourSaisi)}
                {bornesDuJour ? `, ${eur(bornesDuJour)} aux bornes` : ""}
                {Number.isFinite(montant) && bornesDuJour && montant >= bornesDuJour ? `, donc ${eur(montant - bornesDuJour)} hors bornes` : ""}
              </div>
              {dejaLa != null && <div style={{ color: "#b45309", fontSize: "0.78rem", marginTop: "0.3rem", fontWeight: 600 }}>Ce jour porte déjà {eur(dejaLa)} : enregistrer le remplacera.</div>}
              {Number.isFinite(montant) && bornesDuJour != null && montant < bornesDuJour - 1 && (
                <div style={{ color: "#e8213a", fontSize: "0.78rem", marginTop: "0.3rem", fontWeight: 600 }}>C'est moins que les bornes seules. Caisse et Uber sont bien compris ?</div>
              )}
            </>)}
          </div>

          {/* La cagnotte, juste sous le CA (demande du gérant, 22/12/2026) : les deux
              montants se notent au même moment. Total du MOIS seulement, jamais cumulé. */}
          {canSeeCagnotte && cagSoirPret && (() => {
            const jour = cagSoirDate || auj;
            const mois = jour.slice(0, 7);
            const deja = cagnotte.find((l: any) => String(l.date).slice(0, 10) === jour);
            const total = cagnotte.filter((l: any) => String(l.date).startsWith(mois)).reduce((a: number, l: any) => a + (Number(l.montant) || 0), 0);
            const val = parseFloat(cagSoirMontant.replace(/\s/g, "").replace(",", "."));
            const valide = Number.isFinite(val) && val >= 0;
            const envoyer = async () => {
              setCagSoirEnvoi(true);
              // La note existante est renvoyée telle quelle : l'upsert l'effacerait sinon.
              if (await saveCagnotte(jour, val, deja?.note || "")) { setCagSoirMontant(""); setCagSoirDate(""); }
              setCagSoirEnvoi(false);
            };
            return (
              <div style={CARTE}>
                <button onClick={() => allerA("finances", "cagnotte")} style={{ background: "none", border: "none", padding: 0, width: "100%", textAlign: "left", cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>
                  <Titre Icon={PiggyBank} lien>Cagnotte, cash à déposer</Titre>
                </button>
                <div style={{ display: "flex", gap: "0.45rem" }}>
                  <input type="date" aria-label="Date de la cagnotte" value={jour} max={auj} onChange={e => setCagSoirDate(e.target.value)} style={{ ...input, flex: "0 1 9.2rem", fontSize: "0.88rem" }} />
                  <input inputMode="decimal" aria-label="Cash en euros" placeholder="€" value={cagSoirMontant} onChange={e => setCagSoirMontant(e.target.value)}
                    onKeyDown={e => { if (e.key === "Enter" && valide && !cagSoirEnvoi) envoyer(); }} style={{ ...input, flex: 1, fontWeight: 700 }} />
                  <button disabled={!valide || cagSoirEnvoi} onClick={envoyer} aria-label="Enregistrer la cagnotte"
                    style={{ background: valide ? "#1f6e42" : "#e8d8c0", color: "#fff", border: "none", borderRadius: "12px", width: "3rem", flexShrink: 0, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><Check size={20} strokeWidth={3} /></button>
                </div>
                <div style={{ color: "#8a6238", fontSize: "0.78rem", marginTop: "0.45rem" }}>
                  À déposer en {new Date(jour + "T12:00:00").toLocaleDateString("fr-BE", { month: "long" })} : <b style={{ color: "#1f6e42", fontSize: "0.95rem" }}>{eur(total)}</b>
                </div>
                {deja && <div style={{ color: "#b45309", fontSize: "0.78rem", marginTop: "0.25rem", fontWeight: 600 }}>{jour === auj ? "Aujourd'hui" : jourLong(jour)} : {eur(Number(deja.montant))} déjà notés. Enregistrer les remplacera.</div>}
              </div>
            );
          })()}

          {fideliteActive && (
            <button onClick={() => allerA("fidelite")} style={{ ...CARTE, cursor: "pointer", display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <Gift size={19} color="#e8213a" style={{ flexShrink: 0 }} />
              <span style={{ flex: 1 }}><b style={{ fontSize: "0.9rem" }}>Carte de fidélité</b><span style={{ display: "block", fontSize: "0.78rem", color: "#8a6238" }}>Donner un tampon ou le cadeau</span></span>
              <ChevronRight size={16} />
            </button>
          )}

          {/* Le mois contre l'an passé */}
          {cumul && cumul.ca > 0 && (
            <button onClick={() => allerA("finances", financesEnMaintenance ? undefined : "resume", "stats")} style={{ ...CARTE, cursor: "pointer" }}>
              <Titre Icon={TrendingUp} lien>{f.fin.toLocaleDateString("fr-BE", { month: "long" }).replace(/^./, c => c.toUpperCase())}, jusqu'au {f.fin.getDate()}</Titre>
              <div style={{ display: "flex", alignItems: "baseline", gap: "0.6rem", flexWrap: "wrap" }}>
                <span style={{ fontSize: "1.45rem", fontWeight: 800 }}>{eur(cumul.ca)}</span>
                {ecart != null && (
                  <span style={{ color: ecart >= 0 ? "#2e7d32" : "#e8213a", fontWeight: 700, fontSize: "0.95rem" }}>
                    {ecart >= 0 ? "+" : "−"}{eur(Math.abs(ecart))} ({ecart >= 0 ? "+" : "−"}{Math.abs(ecart / cumulAvant!.ca * 100).toFixed(1).replace(".", ",")} %)
                  </span>
                )}
              </div>
              <div style={{ color: "#8a6238", fontSize: "0.78rem", marginTop: "0.2rem", lineHeight: 1.5 }}>
                {ecart != null && <>Aux bornes, contre {eur(cumulAvant!.ca)} l'an passé aux mêmes jours de semaine.<br /></>}
                {declares.length > 0 && <>Tout compris : {eur(totalDeclare)}, soit <b>{eur(totalDeclare / declares.length)}/jour</b>{seuil ? ` pour un seuil de ${eur(seuil)}` : ""}.</>}
              </div>
            </button>
          )}

          {/* Les 7 derniers jours */}
          {sept7 > 0 && (
            <div style={CARTE}>
              <Titre Icon={BarChart3}>Les 7 derniers jours aux bornes</Titre>
              <div style={{ display: "flex", alignItems: "baseline", gap: "0.6rem" }}>
                <span style={{ fontSize: "1.45rem", fontWeight: 800 }}>{eur(sept7)}</span>
                {pct7 != null && <span style={{ color: pct7 >= 0 ? "#2e7d32" : "#e8213a", fontWeight: 700, fontSize: "0.95rem" }}>{pct7 >= 0 ? "+" : "−"}{Math.abs(pct7).toFixed(1).replace(".", ",")} %</span>}
              </div>
              <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.6rem" }}>
                {sept.map(j => (
                  <div key={j.iso} style={{ flex: 1, minWidth: 0, textAlign: "center" }}>
                    <div style={{ height: "64px", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: "2px" }}>
                      <div style={{ width: "38%", height: `${j.avant / maxSept * 100}%`, background: "#dcc7a6", borderRadius: "3px 3px 0 0" }} />
                      <div style={{ width: "38%", height: `${j.ca / maxSept * 100}%`, background: "#e8213a", borderRadius: "3px 3px 0 0" }} />
                    </div>
                    <div style={{ fontSize: "0.7rem", fontWeight: 700, marginTop: "0.25rem" }}>{Math.round(j.ca)}</div>
                    <div style={{ fontSize: "0.7rem", color: "#8a6238" }}>{new Date(j.iso + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "short" }).replace(".", "")}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: "0.9rem", fontSize: "0.74rem", color: "#8a6238", marginTop: "0.45rem" }}>
                <span><i style={{ display: "inline-block", width: 9, height: 9, borderRadius: 2, background: "#e8213a", marginRight: 4 }} />cette année</span>
                <span><i style={{ display: "inline-block", width: 9, height: 9, borderRadius: 2, background: "#dcc7a6", marginRight: 4 }} />l'an passé, même jour</span>
              </div>
            </div>
          )}

          {/* Un événement qui touche l'activité */}
          {evenement && (
            <button onClick={() => allerA("horaires", "week")} style={{ ...CARTE, cursor: "pointer", background: "#fffbe6", borderColor: "#fde68a" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#b45309", fontSize: "0.84rem", fontWeight: 700 }}><AlertTriangle size={15} /> <span style={{ flex: 1 }}>{jourLong(String(evenement.date).slice(0, 10)).replace(/^./, c => c.toUpperCase())}</span><ChevronRight size={16} /></div>
              <div style={{ fontSize: "0.8rem", marginTop: "0.3rem", lineHeight: 1.45, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{evenement.motif}</div>
            </button>
          )}

          {/* À payer */}
          {charges.length > 0 && (
            <button onClick={() => allerA("apayer")} style={{ ...CARTE, cursor: "pointer", borderColor: retards.length ? "#f6c9ce" : "#efe0c9" }}>
              <Titre Icon={ListChecks} lien>À payer d'ici 7 jours</Titre>
              {aVenir.length === 0 ? <div style={{ fontSize: "0.86rem" }}>Rien à payer cette semaine.</div> : (<>
                <div style={{ fontSize: "1.45rem", fontWeight: 800 }}>{eur(aVenir.reduce((a, l) => a + l.montant, 0))}</div>
                {aVenir.slice(0, 4).map(l => {
                  const tard = l.date! < minuit;
                  return (
                    <div key={l.cle + isoLocal(l.date!)} style={{ display: "flex", gap: "0.5rem", fontSize: "0.83rem", marginTop: "0.3rem", color: tard ? "#e8213a" : undefined, fontWeight: tard ? 700 : 400 }}>
                      <span style={{ width: "4.6rem", flexShrink: 0 }}>{jourCourt(isoLocal(l.date!)).replace(/ [^ ]+$/, "")}</span>
                      <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.nom}</span>
                      <span style={{ whiteSpace: "nowrap" }}>{eur(l.montant)}</span>
                    </div>
                  );
                })}
                {(aVenir.length > 4 || retards.length > 0) && (
                  <div style={{ color: "#8a6238", fontSize: "0.76rem", marginTop: "0.4rem" }}>
                    {aVenir.length > 4 ? `et ${aVenir.length - 4} autre${aVenir.length > 5 ? "s" : ""}` : ""}{aVenir.length > 4 && retards.length > 0 ? ", " : ""}{retards.length > 0 ? `dont ${retards.length} non coché${retards.length > 1 ? "s" : ""} après la date` : ""}
                  </div>
                )}
              </>)}
            </button>
          )}

          {/* L'équipe */}
          <button onClick={() => allerA("horaires", "heures")} style={{ ...CARTE, cursor: "pointer" }}>
            <Titre Icon={Users} lien>L'équipe</Titre>
            {[[0, "Aujourd'hui"], [1, "Demain"]].map(([n, nom]: any) => {
              const eq = equipeDuJour(plus(n)), cible = effectifCible(plus(n)), manque = eq.length < cible;
              return (
                <div key={n} style={{ display: "flex", gap: "0.5rem", fontSize: "0.86rem", marginTop: "0.25rem" }}>
                  <span style={{ width: "5.6rem", flexShrink: 0, color: "#8a6238" }}>{nom}</span>
                  <span style={{ flex: 1, minWidth: 0, fontWeight: 600 }}>{eq.join(", ") || "Personne d'encodé"}</span>
                  <span style={{ color: manque ? "#b45309" : "#2e7d32", fontWeight: 700, whiteSpace: "nowrap" }}>{eq.length} sur {cible}</span>
                </div>
              );
            })}
          </button>

          {/* Le stock */}
          {!loading && !error && items.length > 0 && (
            <button onClick={() => allerA("stock", totalAlerts ? "alertes" : undefined)} style={{ ...CARTE, cursor: "pointer" }}>
              <Titre Icon={ShoppingCart} lien>Stock Rue Neuve</Titre>
              <div style={{ fontSize: "0.92rem", fontWeight: 700 }}>{totalAlerts ? `${totalAlerts} article${totalAlerts > 1 ? "s" : ""} à commander` : "Rien à commander"}</div>
              {totalAlerts > 0 && <div style={{ color: "#8a6238", fontSize: "0.8rem", marginTop: "0.15rem" }}>{allAlerts.slice(0, 5).map(i => i.name).join(", ")}{totalAlerts > 5 ? "…" : ""}</div>}
            </button>
          )}
        </div>
        {bandeauCourses}
        <BottomNav />
      </div>
    );
  }

  // ── ACCUEIL EMPLOYÉ ────────────────────────────────────────
  // Ses jours, ses heures, ses papiers. Aucun chiffre du commerce ici.
  // Les jours À VENIR sont dans `heures_jours`, notés d'avance (la table
  // `horaires` est vide en pratique). 0 h = « je ne viens pas » : ce n'est pas un jour de travail.
  if (page === "accueil") {
    const moi = currentUser.prenom;
    const auj = getTodayDateStr();
    const CARTE: React.CSSProperties = { background: "#fff", border: "1px solid #efe0c9", borderRadius: "16px", padding: "0.95rem 1rem", boxShadow: "0 1px 3px rgba(61,26,10,0.05)", width: "100%", boxSizing: "border-box", textAlign: "left", fontFamily: "'Poppins', sans-serif", color: "#3d1a0a" };
    const titre: React.CSSProperties = { display: "flex", alignItems: "center", gap: "6px", color: "#8a6238", fontSize: "0.78rem", fontWeight: 700, marginBottom: "0.45rem" };
    const h = (n: number) => `${String(Math.round(n * 100) / 100).replace(".", ",")} h`;
    const maj = (t: string) => t.replace(/^./, c => c.toUpperCase());
    const jourLong = (iso: string) => maj(new Date(iso + "T12:00:00").toLocaleDateString("fr-BE", { weekday: "long", day: "numeric", month: "long" }));
    const dem = new Date(); dem.setDate(dem.getDate() + 1);
    const nomJour = (iso: string) => iso === auj ? "Aujourd'hui" : iso === isoLocal(dem) ? "Demain" : jourLong(iso);

    const parDate: Record<string, { heures: number; debut?: string; fin?: string }> = {};
    horaires.filter((x: any) => x.employe_nom === moi && x.heure_debut && x.heure_fin).forEach((x: any) => {
      const debut = x.heure_debut.slice(0, 5), fin = x.heure_fin.slice(0, 5);
      parDate[normalizeDate(x.date)] = { heures: parseFloat(calcHeures(debut, fin)), debut, fin };
    });
    const miennes = heuresJours.filter((x: any) => x.employe_nom === moi);
    miennes.forEach((x: any) => {
      const k = String(x.date).slice(0, 10), heures = parseFloat(x.heures) || 0, a = getAutoHoraire(k);
      // L'horaire du magasin n'est affiché que si la journée notée le couvre en entier.
      const plein = parseFloat(calcHeures(a.debut, a.fin)) === heures;
      parDate[k] = { heures, ...(plein ? a : {}) };
    });
    const aVenir = Object.keys(parDate).filter(d => d >= auj && parDate[d].heures > 0).sort();
    const prochain = aVenir[0];
    const collegues = prochain ? equipeDuJour(prochain).filter((n: string) => n !== moi) : [];
    const quand = (d: string) => parDate[d].debut ? `${parDate[d].debut} à ${parDate[d].fin}` : h(parDate[d].heures);

    // Les heures ne comptent que celles notées (`heures_jours`), la table de la paie.
    const total = (f: (d: string) => boolean) => miennes.reduce((a: number, x: any) => a + (f(String(x.date).slice(0, 10)) ? parseFloat(x.heures) || 0 : 0), 0);
    const mois = auj.slice(0, 7), annee = auj.slice(0, 4);
    const faitMois = total(d => d.startsWith(mois) && d <= auj), prevuMois = total(d => d.startsWith(mois) && d > auj);
    const annuel = total(d => d.startsWith(annee));
    const etudiant = (currentUser.type_contrat || "etudiant") === "etudiant";
    const quota = Number(currentUser.quota_heures_annuel) || 650;
    const part = annuel / quota;

    const dateNote = noteDate || auj;
    const deja = miennes.find((x: any) => String(x.date).slice(0, 10) === dateNote);
    const val = parseFloat(noteHeures.replace(",", "."));
    const noteOk = Number.isFinite(val) && val >= 0 && val <= 14;
    const manquants = ficheManquants(currentUser);
    const input: React.CSSProperties = { background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "0.7rem", fontSize: "1rem", color: "#3d1a0a", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box", minWidth: 0 };

    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "6rem" }}>
        {messageToast}
        <EnTete titre={`Bonjour ${moi}`} sous={getTodayStr()} />
        <div style={{ padding: "0.9rem 1.1rem 0", display: "flex", flexDirection: "column", gap: "0.7rem" }}>
          <button onClick={() => allerA("horaires", "heures")} style={{ ...CARTE, cursor: "pointer", background: "#e8213a", border: "none", color: "#fff" }}>
            <div style={{ ...titre, color: "#fff", marginBottom: "0.2rem" }}><Calendar size={15} /> <span style={{ flex: 1 }}>Ton prochain jour</span> <ChevronRight size={16} /></div>
            {!heuresChargees ? <div style={{ fontSize: "0.95rem" }}>Chargement de ton planning…</div>
              : !prochain ? <div style={{ fontSize: "0.95rem", lineHeight: 1.45 }}><b>Aucun jour noté pour l'instant.</b><br />Vois avec Abdel ou Moha.</div>
              : (<>
                <div style={{ fontSize: "1.5rem", fontWeight: 800, lineHeight: 1.25 }}>{nomJour(prochain)}</div>
                <div style={{ fontSize: "0.95rem", fontWeight: 600 }}>{quand(prochain)}</div>
                {collegues.length > 0 && <div style={{ fontSize: "0.82rem", marginTop: "0.25rem" }}>Avec {collegues.join(", ")}</div>}
              </>)}
          </button>

          {fideliteActive && (
            <button onClick={() => allerA("fidelite")} style={{ ...CARTE, cursor: "pointer", display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <Gift size={19} color="#e8213a" style={{ flexShrink: 0 }} />
              <span style={{ flex: 1 }}><b style={{ fontSize: "0.9rem" }}>Carte de fidélité</b><span style={{ display: "block", fontSize: "0.78rem", color: "#8a6238" }}>Donner un tampon ou le cadeau</span></span>
              <ChevronRight size={16} />
            </button>
          )}

          {aVenir.length > 1 && (
            <div style={CARTE}>
              <div style={titre}><CalendarDays size={15} color="#e8213a" /> Ensuite</div>
              {aVenir.slice(1, 5).map(d => (
                <div key={d} style={{ display: "flex", gap: "0.6rem", fontSize: "0.88rem", marginTop: "0.3rem" }}>
                  <span style={{ flex: 1 }}>{nomJour(d)}</span><b style={{ whiteSpace: "nowrap" }}>{quand(d)}</b>
                </div>
              ))}
            </div>
          )}

          <div style={CARTE}>
            <div style={titre}><Clock size={15} color="#e8213a" /> Noter mes heures</div>
            <div style={{ display: "flex", gap: "0.45rem" }}>
              <input type="date" aria-label="Jour" value={dateNote} onChange={e => { setNoteDate(e.target.value); setNoteHeures(""); }} style={{ ...input, flex: "1 1 8rem", fontSize: "0.88rem" }} />
              <input inputMode="decimal" aria-label="Nombre d'heures" placeholder={deja ? String(deja.heures) : "Heures"} value={noteHeures} onChange={e => setNoteHeures(e.target.value)} style={{ ...input, flex: "1 1 5rem", fontWeight: 700 }} />
            </div>
            <div style={{ display: "flex", gap: "0.4rem", margin: "0.5rem 0" }}>
              {["4", "6", "8", "9", "10"].map(n => (
                <button key={n} onClick={() => setNoteHeures(n)} style={{ ...pastille(noteHeures === n), flex: 1, justifyContent: "center", padding: "0.5rem 0" }}>{n} h</button>
              ))}
            </div>
            {deja && <div style={{ color: "#b45309", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.5rem" }}>{nomJour(dateNote)} : {h(parseFloat(deja.heures) || 0)} déjà notées. Enregistrer les remplacera.</div>}
            {noteHeures !== "" && !noteOk && <div style={{ color: "#e8213a", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.5rem" }}>Entre un nombre d'heures entre 0 et 14.</div>}
            <button disabled={!noteOk || noteEnvoi} onClick={() => noterMesHeures(dateNote, val)} style={{ ...btnPrimary, padding: "0.75rem", background: noteOk ? "#e8213a" : "#e8d8c0" }}>{noteEnvoi ? "Enregistrement…" : "Enregistrer"}</button>
          </div>

          {heuresChargees && (
            <div style={CARTE}>
              <div style={titre}><TrendingUp size={15} color="#e8213a" /> Mes heures</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "0.5rem", flexWrap: "wrap" }}>
                <span style={{ fontSize: "1.45rem", fontWeight: 800 }}>{h(faitMois)}</span>
                <span style={{ fontSize: "0.85rem", color: "#8a6238" }}>en {new Date().toLocaleDateString("fr-BE", { month: "long" })}{prevuMois > 0 ? `, et ${h(prevuMois)} à venir` : ""}</span>
              </div>
              {etudiant && (<>
                <div style={{ background: "#f4e8d6", borderRadius: "20px", height: "10px", overflow: "hidden", margin: "0.7rem 0 0.4rem" }}>
                  <div style={{ width: `${Math.min(100, part * 100)}%`, height: "10px", background: part >= 0.9 ? "#e8213a" : part >= 0.75 ? "#f5a623" : "#4caf50" }} />
                </div>
                <div style={{ fontSize: "0.85rem", fontWeight: 600 }}>{h(annuel)} sur {quota} h en {annee}</div>
                {part >= 0.9 && <div style={{ color: "#e8213a", fontSize: "0.8rem", fontWeight: 600, marginTop: "0.2rem" }}>Tu approches de la limite : préviens Abdel.</div>}
                <div style={{ color: "#8a6238", fontSize: "0.76rem", lineHeight: 1.45, marginTop: "0.25rem" }}>
                  Seulement les heures notées dans l'app. Un autre job compte aussi : ton vrai solde est sur <a href="https://www.studentatwork.be" target="_blank" rel="noreferrer" style={{ color: "#e8213a", fontWeight: 600 }}>Student@work</a>.
                </div>
              </>)}
            </div>
          )}

          {(manquants.length > 0 || !currentUser.signature_png) && (
            <button onClick={() => allerA("profil")} style={{ ...CARTE, cursor: "pointer", background: "#fffbe6", borderColor: "#fde68a", display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <FileText size={19} color="#b45309" style={{ flexShrink: 0 }} />
              <span style={{ flex: 1 }}>
                <b style={{ fontSize: "0.9rem" }}>{manquants.length > 0 ? "Complète ta fiche" : "Lis ton contrat"}</b>
                <span style={{ display: "block", fontSize: "0.78rem", color: "#b45309" }}>{manquants.length > 0 ? `${manquants.length} information${manquants.length > 1 ? "s" : ""} à ajouter` : "Il attend ta confirmation de lecture"}</span>
              </span>
              <ChevronRight size={16} color="#b45309" />
            </button>
          )}

          <button onClick={() => allerA("stock", "manquants")} style={{ ...CARTE, cursor: "pointer", display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <Package size={19} color="#e8213a" style={{ flexShrink: 0 }} />
            <span style={{ flex: 1 }}><b style={{ fontSize: "0.9rem" }}>Signaler un manquant</b><span style={{ display: "block", fontSize: "0.78rem", color: "#8a6238" }}>Il manque un produit au magasin ?</span></span>
            <ChevronRight size={16} />
          </button>
        </div>
        <BottomNav />
      </div>
    );
  }

  // ── MENU (admins) : tout le reste, rangé par sujet ─────────
  if (page === "menu" && isAdmin) {
    const groupes: { nom: string; liens: [any, string, string, () => void][] }[] = [
      { nom: "Ventes", liens: [
        [Radio, "En direct", "Ce qui sort des bornes", () => allerA("direct")],
        ...(financesEnMaintenance ? [] : [[BarChart3, "Statistiques", "Mois, jours, produits", () => allerA("finances", "resume", "stats")] as any]),
        [CalendarDays, "La semaine", "Prévision et météo", () => allerA("horaires", "week")],
        [Gift, "Fidélité", "Tampons et cadeaux", () => allerA("fidelite")],
        [Utensils, "Carte", "Prix, recettes, marges", () => allerA("finances", "carte")],
      ] },
      { nom: "Argent", liens: [
        ...(financesEnMaintenance ? [] : [[Heart, "Essentiel", "La santé du mois", () => allerA("finances", "resume", "essentiel")] as any]),
        [Receipt, "Charges et dettes", "Montants et plans", () => allerA("finances", "sorties")],
        ...(canSeeCagnotte ? [[PiggyBank, "Cagnotte", "Le cash à déposer", () => allerA("finances", "cagnotte")] as any] : []),
        ...(canSeeMaroc ? [[Target, "Maroc", "Le projet", () => allerA("finances", "maroc")] as any] : []),
      ] },
      { nom: "Équipe", liens: [
        [Banknote, "Paie", "Fiches et cotisations", () => allerA("paie")],
        [FileText, "Dossiers", "Fiches et contrats", () => allerA("dossiers")],
        [Star, "Suivi", "Points et amendes", () => allerA("horaires", "suivi")],
        [Lock, "Fermeture", "Checklist du soir", () => allerA("horaires", "fermeture")],
        [Users, "Comptes", "Accès à l'app", () => allerA("comptes")],
      ] },
      { nom: "Organisation", liens: [
        [PartyPopper, "Events", "Rentabilité et historique", () => allerA("finances", "event")],
        [ListChecks, "Tâches", "Ce qui reste à faire", () => allerA("finances", "taches")],
        [UserCircle, "Mon profil", "Compte et documents", () => allerA("profil")],
      ] },
    ];
    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: "6rem" }}>
        {messageToast}
        <EnTete Icon={LayoutGrid} titre="Menu" />
        <div style={{ padding: "0.4rem 1.1rem 0" }}>
          {groupes.map(g => (
            <div key={g.nom}>
              <h2 style={{ fontSize: "0.92rem", margin: "0.9rem 0 0.5rem", color: "#3d1a0a" }}>{g.nom}</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.55rem" }}>
                {g.liens.map(([Icon, nom, aide, go]) => (
                  <button key={nom} onClick={go} style={{ background: "#fff", border: "1px solid #efe0c9", borderRadius: "14px", padding: "0.8rem 0.85rem", textAlign: "left", cursor: "pointer", fontFamily: "'Poppins', sans-serif", minWidth: 0 }}>
                    <Icon size={20} color="#e8213a" />
                    <div style={{ color: "#3d1a0a", fontSize: "0.88rem", fontWeight: 700, marginTop: "0.35rem", lineHeight: 1.25 }}>{nom}</div>
                    <div style={{ color: "#8a6238", fontSize: "0.74rem", marginTop: "0.1rem" }}>{aide}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <BottomNav />
      </div>
    );
  }

  if (loading || !restaurant) return (
    <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>⏳</div>
      <p style={{ color: "#e8213a", fontWeight: "600" }}>Chargement...</p>
    </div>
  );

  if (error) return (
    <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <p style={{ color: "#e57373" }}>{error}</p>
      <button onClick={() => loadData(restaurant)} style={{ marginTop: "1rem", background: "#e8213a", color: "#ffffff", border: "none", padding: "0.8rem 2rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", cursor: "pointer" }}>Réessayer</button>
    </div>
  );

  if (showAlerts) {
    const byStore = {};
    allAlerts.forEach(i => { if (!byStore[i.store]) byStore[i.store] = []; byStore[i.store].push(i); });
    return (
      <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: isAdmin ? "5rem" : "2rem" }}>
        {messageToast}
        <EnTete Icon={ShoppingCart} titre={`${totalAlerts} à commander`} sous={restaurant?.subtitle === "Rue Neuve" ? "Rue Neuve" : restaurant?.name} retour={() => setShowAlerts(false)}
          actions={<button onClick={partagerListe} style={{ ...BTN_ENTETE, background: "#e8213a", borderColor: "#e8213a", color: "#fff" }}>Partager</button>} />
        <div style={{ padding: "0.8rem 1.1rem" }}>
          {Math.abs(coef - 1) > 0.05 && (
            <div style={{ background: "#fffdf5", border: "1.5px solid #f5c842", borderRadius: "10px", padding: "0.6rem 0.9rem", marginBottom: "0.7rem", color: "#8a6238", fontSize: "0.75rem" }}>
              Saison {coef > 1 ? "haute" : "basse"} : quantités ajustées de {coef > 1 ? "+" : ""}{Math.round((coef - 1) * 100)} % par rapport à la moyenne annuelle.
            </div>
          )}
          {storeOrder.map(store => {
            const list = byStore[store];
            if (!list) return null;
            return (
              <div key={store} style={{ marginBottom: "0.75rem" }}>
                <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: "bold", margin: "0.5rem 0 0.3rem" }}>{store}</div>
                {list.map(item => {
                  const q = qteACommander(item, coef);
                  return (
                    <div key={item.id} style={{ background: "#fff5f5", border: "1.5px solid #e8213a44", borderRadius: "10px", padding: "0.85rem 1rem", marginBottom: "0.4rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div>
                        <div style={{ color: "#e8213a", fontSize: "0.95rem" }}>{item.name}</div>
                        {item.note && <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>{item.note}</div>}
                        <div style={{ color: "#8a6238", fontSize: "0.72rem" }}>Seuil : {item.threshold_label}</div>
                      </div>
                      <div style={{ textAlign: "right" as const }}>
                        {q != null && (
                          <div style={{ background: "#e8213a", color: "#fff", padding: "0.25rem 0.6rem", borderRadius: "6px", fontSize: "0.85rem", fontWeight: 800, marginBottom: "0.2rem" }}>
                            commander {q} {item.unit || ""}
                          </div>
                        )}
                        <span style={{ background: "#fff0f0", color: "#e57373", padding: "0.25rem 0.6rem", borderRadius: "6px", fontSize: "0.82rem", fontWeight: "bold" }}>reste {item.qty === "" ? "—" : item.qty}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}

          {aVerifier.length > 0 && (
            <>
              <div style={{ color: "#b45309", fontSize: "0.75rem", fontWeight: "bold", margin: "1.2rem 0 0.4rem" }}>
                À VÉRIFIER ({aVerifier.length}) — quantité non chiffrée, aucune alerte possible
              </div>
              {aVerifier.map(item => (
                <div key={item.id} style={{ background: "#fffbe6", border: "1.5px solid #fde68a", borderRadius: "10px", padding: "0.7rem 1rem", marginBottom: "0.35rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: "#b45309", fontSize: "0.9rem", fontWeight: 600 }}>{item.name}</div>
                    <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>{item.store} · seuil {item.threshold_label}</div>
                  </div>
                  <span style={{ background: "#fff8e1", color: "#b45309", padding: "0.25rem 0.6rem", borderRadius: "6px", fontSize: "0.82rem", fontWeight: 700 }}>« {item.qty} »</span>
                </div>
              ))}
            </>
          )}

          {nonComptes.length > 0 && (
            <div style={{ marginTop: "1.2rem", background: "#f5f0e6", border: "1.5px solid #e6d8c2", borderRadius: "10px", padding: "0.8rem 1rem", color: "#8a6238", fontSize: "0.78rem" }}>
              <b>{nonComptes.length} article{nonComptes.length > 1 ? "s" : ""} jamais compté{nonComptes.length > 1 ? "s" : ""}.</b> Ils ne sont pas comptabilisés dans les alertes tant qu'une quantité n'a pas été saisie.
            </div>
          )}
        </div>
        <BottomNav />
      </div>
    );
  }

  if (!activeStore) return (
    <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: isAdmin ? "5rem" : "2rem" }}>
      {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>}
      <EnTete Icon={Package} titre="Stock" sous={getTodayStr()}
        actions={<>
          <select value={restaurant.id} aria-label="Point de vente" onChange={e => { const r = RESTAURANTS.find(x => x.id === e.target.value)!; setRestaurant(r); setItems([]); setManquesSession([]); loadData(r); }}
            style={{ ...BTN_ENTETE, color: "#e8213a", maxWidth: "7rem" }}>
            {RESTAURANTS.map(r => <option key={r.id} value={r.id}>{r.id === "rue-neuve" ? "Rue Neuve" : r.name.replace("Sekai ", "")}</option>)}
          </select>
          <button onClick={() => loadData(restaurant)} aria-label="Actualiser" style={BTN_ENTETE}><RefreshCw size={16} /></button>
        </>} />
      {totalAlerts > 0 && (
        <button onClick={() => { setShowAlerts(true); window.scrollTo(0, 0); }}
          style={{ margin: "0.8rem 1.1rem 0", width: "calc(100% - 2.2rem)", background: "#e8213a", color: "#fff", border: "none", borderRadius: "14px", padding: "0.8rem 1rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "0.92rem", display: "flex", alignItems: "center", gap: "0.6rem", textAlign: "left" }}>
          <ShoppingCart size={18} /> <span style={{ flex: 1 }}>{totalAlerts} article{totalAlerts > 1 ? "s" : ""} à commander</span> <ChevronRight size={18} />
        </button>
      )}
      {!isAdmin && bandeauCourses}
      {/* Reset confirm modal */}
      {showResetConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
          <div style={{ background: "#fff8f0", borderRadius: "16px", padding: "1.5rem", width: "100%", maxWidth: "320px", border: "1px solid #3a1a1a" }}>
            <div style={{ color: "#e57373", fontSize: "1.1rem", fontWeight: "bold", marginBottom: "0.5rem" }}>Remettre à zéro ?</div>
            <p style={{ color: "#94703f", fontSize: "0.85rem", marginBottom: "1.2rem" }}>Toutes les quantités de {restaurant?.name} seront vidées. Cette action est irréversible.</p>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={handleResetAll} style={{ flex: 1, background: "#e57373", color: "#3d1a0a", border: "none", padding: "0.9rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", cursor: "pointer" }}>Confirmer</button>
              <button onClick={() => setShowResetConfirm(false)} style={{ flex: 1, background: "#faebd7", color: "#94703f", border: "none", padding: "0.9rem", borderRadius: "10px", fontFamily: "'Poppins', sans-serif", cursor: "pointer" }}>Annuler</button>
            </div>
          </div>
        </div>
      )}

      {lastSave && <div style={{ margin: "0.8rem 1.1rem 0", background: "#f5fff8", border: "1.5px solid #4caf5033", borderRadius: "8px", padding: "0.6rem 1rem", fontSize: "0.78rem", color: "#4caf50" }}>{lastSave.time} · {lastSave.who}</div>}

      {/* Onglets : par magasin / signalement rapide */}
      <div style={{ display: "flex", gap: "0.4rem", padding: "0.8rem 1.1rem 0" }}>
        {([["magasins","Par magasin"],["manquants","⚡ Manquants"]] as const).map(([id, label]) => (
          <button key={id} onClick={() => { setStockTab(id); setRechercheManque(""); setMagasinNouveau(null); }}
            style={{ flex: 1, background: stockTab===id ? "#e8213a" : "#fff8f0", color: stockTab===id ? "#fff" : "#8a6238", border: `1.5px solid ${stockTab===id ? "#e8213a" : "#f0d8b8"}`, borderRadius: "20px", padding: "0.55rem 0.8rem", fontSize: "0.82rem", fontFamily: "'Poppins', sans-serif", fontWeight: 700, cursor: "pointer" }}>
            {label}
          </button>
        ))}
      </div>

      {stockTab === "manquants" ? (() => {
        const q = normTexte(rechercheManque);
        const dejaSignales = items.filter(i => isLow(i));
        const resultats = q === "" ? [] : items
          .filter(i => normTexte(i.name).includes(q))
          .sort((a, b) => Number(isLow(a)) - Number(isLow(b)))
          .slice(0, 12);
        const existeDeja = q !== "" && items.some(i => normTexte(i.name) === q);
        return (
          <div style={{ padding: "0.8rem 1.1rem" }}>
            <input value={rechercheManque} onChange={e => setRechercheManque(e.target.value)} autoFocus
              placeholder="Chercher un article…" type="text"
              style={{ width: "100%", boxSizing: "border-box" as const, background: "#fff8f0", border: "1.5px solid #f5c842", borderRadius: "10px", padding: "0.85rem 1rem", fontSize: "1rem", color: "#3d1a0a", outline: "none", fontFamily: "'Poppins', sans-serif" }} />

            {/* Ma sélection : ce qui vient d'être signalé, bien en vue */}
            {(() => {
              const selection = manquesSession
                .map(id => items.find(i => i.id === id))
                .filter(Boolean);
              if (selection.length === 0) return null;
              return (
                <div style={{ marginTop: "0.7rem", background: "#f5fff8", border: "2px solid #4caf50", borderRadius: "12px", padding: "0.8rem 0.9rem" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <span style={{ color: "#2e7d32", fontSize: "0.78rem", fontWeight: 800, letterSpacing: "0.02em" }}>
                      🛒 MA LISTE ({selection.length})
                    </span>
                    <button onClick={() => setManquesSession([])}
                      style={{ background: "none", border: "none", color: "#7aab86", fontSize: "0.72rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", textDecoration: "underline" }}>
                      vider l'affichage
                    </button>
                  </div>
                  {selection.map(item => (
                    <div key={item.id} style={{ background: "#fff", border: "1px solid #cde9d4", borderRadius: "9px", padding: "0.6rem 0.8rem", marginBottom: "0.35rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div>
                        <div style={{ color: "#2e7d32", fontSize: "0.92rem", fontWeight: 700 }}>{item.name}</div>
                        <div style={{ color: "#8a6238", fontSize: "0.7rem" }}>
                          {item.store}{qtyAvantManque[item.id] === undefined ? " · nouvel article" : ""}
                        </div>
                      </div>
                      <button onClick={() => annulerManque(item)}
                        style={{ background: "#fff0f0", color: "#e8213a", border: "1px solid #f5c2c2", borderRadius: "8px", padding: "0.3rem 0.6rem", fontSize: "0.74rem", fontWeight: 700, cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>
                        Retirer
                      </button>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* Résultats : un appui = signalé */}
            {resultats.map(item => {
              const deja = isLow(item);
              return (
                <button key={item.id} onClick={() => !deja && signalerManque(item)} disabled={deja}
                  style={{ width: "100%", marginTop: "0.45rem", background: deja ? "#f7f1e6" : "#fff8f0", border: `1.5px solid ${deja ? "#e6d8c2" : "#f0d8b8"}`, borderRadius: "10px", padding: "0.8rem 1rem", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: deja ? "default" : "pointer", textAlign: "left" as const, fontFamily: "'Poppins', sans-serif", opacity: deja ? 0.7 : 1 }}>
                  <div>
                    <div style={{ color: deja ? "#8a6238" : "#3d1a0a", fontSize: "0.95rem", fontWeight: 600 }}>{item.name}</div>
                    <div style={{ color: "#8a6238", fontSize: "0.72rem" }}>{item.store} · reste {item.qty === "" ? "—" : item.qty}</div>
                  </div>
                  <span style={{ background: deja ? "transparent" : "#e8213a", color: deja ? "#8a6238" : "#fff", border: deja ? "1.5px solid #e6d8c2" : "none", borderRadius: "8px", padding: "0.35rem 0.7rem", fontSize: "0.78rem", fontWeight: 700 }}>
                    {deja ? "déjà signalé" : "Manque"}
                  </span>
                </button>
              );
            })}

            {/* Article inconnu : création en deux appuis */}
            {q !== "" && !existeDeja && (
              <div style={{ marginTop: "0.6rem", background: "#fffdf5", border: "1.5px dashed #f5c842", borderRadius: "10px", padding: "0.8rem 1rem" }}>
                <div style={{ color: "#3d1a0a", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                  Créer « {rechercheManque.trim()} » — dans quel magasin ?
                </div>
                <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "0.35rem" }}>
                  {storeOrder.map(st => (
                    <button key={st} disabled={saving} onClick={() => creerArticleManquant(rechercheManque, st)}
                      style={{ background: magasinNouveau===st ? "#e8213a" : "#faebd7", color: magasinNouveau===st ? "#fff" : "#3d1a0a", border: "1.5px solid #f0d8b8", borderRadius: "16px", padding: "0.4rem 0.75rem", fontSize: "0.76rem", fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins', sans-serif" }}>
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Liste de courses en cours */}
            {(() => {
              const autres = dejaSignales.filter(i => !manquesSession.includes(i.id));
              return (
                <>
                  <div style={{ color: "#8a6238", fontSize: "0.75rem", fontWeight: 700, margin: "1.2rem 0 0.4rem" }}>
                    AUTRES ARTICLES À COMMANDER ({autres.length})
                  </div>
                  {autres.length === 0 && (
                    <div style={{ color: "#94703f", fontSize: "0.82rem", textAlign: "center" as const, padding: "1.5rem 0" }}>Rien d'autre à commander.</div>
                  )}
                  {autres.map(item => (
                    <div key={item.id} style={{ background: "#fff5f5", border: "1.5px solid #e8213a44", borderRadius: "10px", padding: "0.7rem 1rem", marginBottom: "0.4rem" }}>
                      <div style={{ color: "#e8213a", fontSize: "0.92rem", fontWeight: 600 }}>{item.name}</div>
                      <div style={{ color: "#8a6238", fontSize: "0.72rem" }}>{item.store} · seuil {item.threshold_label}</div>
                    </div>
                  ))}
                </>
              );
            })()}
          </div>
        );
      })() : (
      <div style={{ padding: "0.8rem 1.1rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
        <input value={rechercheStock} onChange={e => setRechercheStock(e.target.value)} type="text"
          placeholder="Chercher un article par son nom…"
          style={{ width: "100%", boxSizing: "border-box" as const, background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "10px", padding: "0.75rem 1rem", fontSize: "0.92rem", color: "#3d1a0a", outline: "none", fontFamily: "'Poppins', sans-serif" }} />

        {normTexte(rechercheStock) !== "" ? (() => {
          const q = normTexte(rechercheStock);
          const trouves = items.filter(i => normTexte(i.name).includes(q));
          if (trouves.length === 0) return (
            <div style={{ color: "#94703f", fontSize: "0.85rem", textAlign: "center" as const, padding: "2rem 0" }}>
              Aucun article ne correspond à « {rechercheStock.trim()} ».
            </div>
          );
          return trouves.map(item => (
            <button key={item.id} onClick={() => { setActiveStore(item.store); setRechercheStock(""); }}
              style={{ background: isLow(item) ? "#fff5f5" : "#fff8f0", border: `1.5px solid ${isLow(item) ? "#e8213a44" : "#f0d8b8"}`, borderRadius: "12px", padding: "0.85rem 1.1rem", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", textAlign: "left" as const, width: "100%", fontFamily: "'Poppins', sans-serif" }}>
              <div>
                <div style={{ color: isLow(item) ? "#e8213a" : "#3d1a0a", fontSize: "0.95rem", fontWeight: 600 }}>{item.name}</div>
                <div style={{ color: "#8a6238", fontSize: "0.73rem", marginTop: "0.15rem" }}>{item.store} · seuil {item.threshold_label}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span style={{ background: isLow(item) ? "#fff0f0" : "#faebd7", color: isLow(item) ? "#e8213a" : "#8a6238", padding: "0.3rem 0.65rem", borderRadius: "6px", fontSize: "0.88rem", fontWeight: 700 }}>{item.qty === "" ? "—" : item.qty}</span>
                <span style={{ color: "#94703f", fontSize: "1.3rem" }}>›</span>
              </div>
            </button>
          ));
        })() : stores.map(store => {
          const alerts = stock[store].filter(i => isLow(i)).length;
          const verif = stock[store].filter(i => stockStatut(i) === "verifier").length;
          const jours = joursDepuis(dernierComptage[store]);
          const vieux = jours != null && jours > 7;
          return (
            <button key={store} onClick={() => setActiveStore(store)} style={{ background: "#fff8f0", border: `1.5px solid ${alerts > 0 ? "#e8213a44" : "#f0d8b8"}`, borderRadius: "12px", padding: "1rem 1.1rem", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", textAlign: "left", width: "100%" }}>
              <div>
                <div style={{ color: "#3d1a0a", fontSize: "0.98rem", fontWeight: "bold" }}>{store}</div>
                <div style={{ color: "#8a6238", fontSize: "0.73rem", marginTop: "0.15rem" }}>
                  {stock[store].length} articles
                  {jours != null && (
                    <span style={{ color: vieux ? "#b45309" : "#8a6238", fontWeight: vieux ? 700 : 400 }}>
                      {" · "}{jours === 0 ? "compté aujourd'hui" : `compté il y a ${jours} j`}
                    </span>
                  )}
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                {verif > 0 && <span style={{ background: "#fff8e1", color: "#b45309", borderRadius: "10px", padding: "0.2rem 0.55rem", fontSize: "0.75rem", fontWeight: "bold" }}>{verif} ?</span>}
                {alerts > 0 && <span style={{ background: "#e8213a22", color: "#e8213a", borderRadius: "10px", padding: "0.2rem 0.6rem", fontSize: "0.75rem", fontWeight: "bold" }}>{alerts} </span>}
                <span style={{ color: "#94703f", fontSize: "1.3rem" }}>›</span>
              </div>
            </button>
          );
        })}
        {/* Destructif, donc loin des boutons du quotidien. */}
        {isAdmin && (
          <button onClick={() => setShowResetConfirm(true)}
            style={{ background: "none", border: "none", color: "#8a6238", fontSize: "0.78rem", textDecoration: "underline", cursor: "pointer", padding: "1rem 0 0.4rem", fontFamily: "'Poppins', sans-serif" }}>
            Remettre toutes les quantités à zéro…
          </button>
        )}
      </div>
      )}
      <BottomNav />
    </div>
  );

  const storeItems = stock[activeStore] || [];
  return (
    <div style={{ ...s, minHeight: "100dvh", background: "#faebd7", paddingBottom: isAdmin ? "8rem" : "5rem" }}>
      {toast && <div style={{ position: "fixed", top: "1rem", left: "50%", transform: "translateX(-50%)", background: toast.type === "success" ? "#f0fff4" : toast.type === "warn" ? "#fffbe6" : "#fff0f0", color: toast.type === "success" ? "#2e7d32" : toast.type === "warn" ? "#b45309" : "#e8213a", padding: "0.6rem 1.4rem", borderRadius: "20px", fontSize: "0.88rem", zIndex: 999, border: `1.5px solid ${toast.type === "success" ? "#a5d6a7" : toast.type === "warn" ? "#fde68a" : "#f5c8c8"}`, whiteSpace: "nowrap", pointerEvents: "none", fontWeight: "600", boxShadow: "0 2px 12px rgba(0,0,0,0.12)" }}>{toast.msg}</div>}
      <EnTete titre={activeStore} sous={`${storeItems.length} articles`} retour={() => { setActiveStore(null); setEditingId(null); setAddMode(false); }} />
      <div style={{ padding: "0.75rem 1.1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {storeItems.map(item => {
          const low = isLow(item);
          return (
            <div key={item.id} style={{ background: "#fff8f0", border: `1.5px solid ${low ? "#e8213a44" : "#f0d8b8"}`, borderRadius: "12px", overflow: "hidden" }}>
              {editingId === item.id ? (
                <div style={{ padding: "0.9rem 1rem" }}>
                  <div style={{ color: "#e8213a", fontSize: "0.85rem", marginBottom: "0.2rem", fontWeight: "bold" }}>{item.name}</div>
                  {item.note && <div style={{ color: "#7a6a2a", fontSize: "0.72rem", marginBottom: "0.3rem" }}>{item.note}</div>}
                  <div style={{ color: "#8a6238", fontSize: "0.73rem", marginBottom: "0.6rem" }}>Seuil : {item.threshold_label} {item.unit}</div>
                  <input ref={inputRef} value={editVal} onChange={e => setEditVal(e.target.value)} onKeyDown={e => e.key === "Enter" && saveQty(item.id)} placeholder="Quantité..." inputMode="decimal"
                    style={{ background: "#faebd7", border: "2px solid #f5c842", color: "#3d1a0a", padding: "0.8rem 1rem", borderRadius: "8px", fontSize: "1.2rem", width: "100%", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box" }} />
                  <div style={{ display: "flex", gap: "0.4rem", marginTop: "0.6rem", flexWrap: "wrap" }}>
                    {["0","1","2","3","4","5","6","8","10","12","15","20","OK","assez","plein"].map(v => (
                      <button key={v} onClick={() => setEditVal(v)} style={{ background: editVal === v ? "#e8213a" : "#fff", color: editVal === v ? "#fff" : "#3d1a0a", border: `1px solid ${editVal === v ? "#e8213a" : "#efe0c9"}`, borderRadius: "8px", minWidth: "2.5rem", padding: "0.5rem 0.65rem", fontSize: "0.88rem", cursor: "pointer", fontFamily: "'Poppins', sans-serif", fontWeight: editVal === v ? "bold" : "normal" }}>{v}</button>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.75rem" }}>
                    <button onClick={() => saveQty(item.id)} disabled={saving} style={{ flex: 1, background: saving ? "#c8a878" : "#e8213a", color: "#ffffff", border: "none", padding: "0.8rem", borderRadius: "8px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.95rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>{saving ? "..." : <><Save size={15} /> Enregistrer</>}</button>
                    <button onClick={() => setEditingId(null)} style={{ background: "#faebd7", color: "#94703f", border: "none", padding: "0.8rem 1rem", borderRadius: "8px", cursor: "pointer" }}><X size={16} /></button>
                  </div>
                </div>
              ) : editItemId === item.id ? (
                  <div style={{ padding: "0.9rem 1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <div style={{ color: "#e8213a", fontSize: "0.85rem", fontWeight: "bold" }}>Modifier l'article</div>
                    <input value={editItemName} onChange={e => setEditItemName(e.target.value)} placeholder="Nom..."
                      style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.7rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box" as const, width: "100%" }} />
                    <input value={editItemThreshold} onChange={e => setEditItemThreshold(e.target.value)} placeholder="Seuil (ex: 5)..." inputMode="decimal"
                      style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box" as const, width: "100%" }} />
                    <input value={editItemThresholdLabel} onChange={e => setEditItemThresholdLabel(e.target.value)} placeholder="Label seuil (ex: < 5 paquets)..."
                      style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.7rem 1rem", borderRadius: "8px", fontSize: "0.95rem", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box" as const, width: "100%" }} />
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <button onClick={() => handleSaveItemMeta(item.id)} style={{ flex: 1, background: "#e8213a", color: "#ffffff", border: "none", padding: "0.8rem", borderRadius: "8px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", cursor: "pointer" }}>Sauvegarder</button>
                      <button onClick={() => setEditItemId(null)} style={{ background: "#faebd7", color: "#94703f", border: "none", padding: "0.8rem 1rem", borderRadius: "8px", cursor: "pointer" }}><X size={16} /></button>
                    </div>
                    <button onClick={() => handleDeleteItem(item.id, item.name)} style={{ background: "#fff0f0", color: "#e8213a", border: "1px solid #f5c2c2", padding: "0.7rem", borderRadius: "8px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.85rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}><Trash2 size={15} /> Supprimer l'article</button>
                  </div>
                ) : (
                  <div style={{ display: "flex", alignItems: "center", padding: "0.9rem 1rem", gap: "0.75rem", cursor: "pointer" }} onClick={() => { setEditingId(item.id); setEditVal(item.qty); }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ color: low ? "#e8213a" : "#3d1a0a", fontSize: "0.95rem" }}>{item.name}</div>
                      <div style={{ color: "#94703f", fontSize: "0.7rem", marginTop: "0.1rem" }}>
                        {item.note && <span style={{ color: "#8a6238" }}>{item.note} · </span>}
                        Seuil : {item.threshold_label} {item.unit}
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      {low && <span></span>}
                      <span style={{ background: low ? "#fff0f0" : "#faebd7", color: low ? "#e8213a" : "#f5a623", padding: "0.35rem 0.75rem", borderRadius: "6px", fontSize: "0.92rem", fontWeight: "bold", minWidth: "2.2rem", textAlign: "center" }}>{item.qty === "" ? "—" : item.qty}</span>
                      {isAdmin && <button onClick={e => { e.stopPropagation(); setEditItemId(item.id); setEditItemName(item.name); setEditItemThreshold(String(item.threshold)); setEditItemThresholdLabel(item.threshold_label); }} style={{ background: "none", border: "none", color: "#8a6238", cursor: "pointer", fontSize: "0.85rem", padding: 0 }}><Settings size={14} /></button>}
                    </div>
                  </div>
                )}
            </div>
          );
        })}
        {addMode ? (
          <div style={{ background: "#fff8f0", border: "1.5px solid #f0d8b8", borderRadius: "12px", padding: "1rem" }}>
            <input autoFocus value={newName} onChange={e => setNewName(e.target.value)} placeholder="Nom de l'article..."
              style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.75rem 1rem", borderRadius: "8px", fontSize: "1rem", width: "100%", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box", marginBottom: "0.5rem" }} />
            <input value={newQty} onChange={e => setNewQty(e.target.value)} placeholder="Quantité actuelle..." inputMode="decimal"
              style={{ background: "#faebd7", border: "1.5px solid #f0d8b8", color: "#3d1a0a", padding: "0.75rem 1rem", borderRadius: "8px", fontSize: "1rem", width: "100%", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box", marginBottom: "0.5rem" }} />
            <input value={newThreshold} onChange={e => setNewThreshold(e.target.value)} placeholder="Seuil d'alerte (ex: 3)..." inputMode="decimal"
              style={{ background: "#faebd7", border: "1px solid #f5c842", color: "#3d1a0a", padding: "0.75rem 1rem", borderRadius: "8px", fontSize: "1rem", width: "100%", fontFamily: "'Poppins', sans-serif", outline: "none", boxSizing: "border-box", marginBottom: "0.75rem" }} />
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => addItem(activeStore)} style={{ flex: 1, background: "#e8213a", color: "#ffffff", border: "none", padding: "0.8rem", borderRadius: "8px", fontFamily: "'Poppins', sans-serif", fontWeight: "bold", fontSize: "0.95rem", cursor: "pointer" }}>Ajouter</button>
              <button onClick={() => setAddMode(false)} style={{ background: "#faebd7", color: "#94703f", border: "none", padding: "0.8rem 1rem", borderRadius: "8px", cursor: "pointer" }}><X size={16} /></button>
            </div>
          </div>
        ) : (
          <button onClick={() => setAddMode(true)} style={{ background: "none", border: "2px dashed #f0d8b8", color: "#94703f", borderRadius: "14px", padding: "0.9rem", fontFamily: "'Poppins', sans-serif", fontSize: "0.9rem", cursor: "pointer", width: "100%" }}>+ Ajouter un article</button>
        )}
      </div>
      <div style={{ position: "fixed", bottom: isAdmin ? "3.5rem" : 0, left: 0, right: 0, background: "#fff8f0", borderTop: "1.5px solid #f0d8b8", padding: "0.75rem 1.2rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ color: "#8a6238", fontSize: "0.73rem" }}>{lastSave ? `${lastSave.time} · ${lastSave.who}` : "Pas encore sauvegardé"}</div>
        <div style={{ fontSize: "0.78rem", fontWeight: "bold", color: storeItems.filter(i => isLow(i)).length > 0 ? "#e57373" : "#5cb85c" }}>
          {storeItems.filter(i => isLow(i)).length > 0 ? `${storeItems.filter(i => isLow(i)).length} à commander` : "Tout est OK"}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

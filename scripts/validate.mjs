// Prüft die Daten der Raid-Briefing-Seite. Aufruf: node scripts/validate.mjs
import { readFileSync } from "node:fs";

const dir = new URL("../site/data/", import.meta.url);
const read = (f) => JSON.parse(readFileSync(new URL(f, dir), "utf8"));
const errors = [];
const warnings = [];

const KLASSEN = ["Krieger", "Paladin", "Jäger", "Schurke", "Priester", "Schamane", "Magier", "Hexenmeister", "Druide"];
const ROLLEN = ["T", "H", "D"];

const buffs = read("buffs.json");
const kader = read("kader.json");
read("erinnerungen.json");

const kats = new Set(buffs.kategorien.map((k) => k.id));
const buffIds = new Set();
for (const b of buffs.buffs) {
  if (buffIds.has(b.id)) errors.push(`buffs.json: doppelte id ${b.id}`);
  buffIds.add(b.id);
  if (!kats.has(b.kat)) errors.push(`buffs.json: ${b.id} hat unbekannte Kategorie ${b.kat}`);
  for (const k of b.klassen) if (!KLASSEN.includes(k)) errors.push(`buffs.json: ${b.id} unbekannte Klasse ${k}`);
}

const totems = new Map((buffs.totems || []).map((t) => [t.de, t]));
const ELEMENT = { erde: "Erde", feuer: "Feuer", wasser: "Wasser", luft: "Luft" };
function prüfeTotems(kname, wo, plan, spieler) {
  for (const [n, slots] of Object.entries(plan)) {
    if (n === "notiz") continue;
    const p = spieler.get(n);
    if (!p) errors.push(`${kname}: ${wo} – ${n} ist nicht im Kader`);
    else if (p.klasse !== "Schamane") errors.push(`${kname}: ${wo} – ${n} ist kein Schamane`);
    for (const [el, name] of Object.entries(slots)) {
      if (!ELEMENT[el]) { errors.push(`${kname}: ${wo} – ${n} unbekanntes Element ${el}`); continue; }
      const t = totems.get(name);
      if (!t) errors.push(`${kname}: ${wo} – ${n}: "${name}" gibt es nicht in buffs.json → totems`);
      else if (t.element !== ELEMENT[el]) errors.push(`${kname}: ${wo} – ${n}: ${name} ist ${t.element}, nicht ${ELEMENT[el]}`);
    }
  }
}

const raids = new Set();
for (const k of kader.kader) {
  raids.add(k.raid);
  const namen = new Set();
  if (k.gruppen.length > 8) errors.push(`${k.name}: mehr als 8 Gruppen`);
  k.gruppen.forEach((g, i) => { if (g.length > 5) errors.push(`${k.name}: Gruppe ${i + 1} hat mehr als 5 Spieler`); });
  for (const p of k.gruppen.flat().concat(k.ersatz || [])) {
    if (namen.has(p.name)) errors.push(`${k.name}: ${p.name} doppelt`);
    namen.add(p.name);
    if (!KLASSEN.includes(p.klasse)) errors.push(`${k.name}: ${p.name} unbekannte Klasse ${p.klasse}`);
    if (!ROLLEN.includes(p.rolle)) errors.push(`${k.name}: ${p.name} Rolle muss T, H oder D sein`);
  }
  const spieler = new Map(k.gruppen.flat().concat(k.ersatz || []).map((p) => [p.name, p]));
  prüfeTotems(k.name, "totems", k.totems || {}, spieler);
  for (const [boss, plan] of Object.entries(k.totemsBoss || {})) prüfeTotems(k.name, `totemsBoss.${boss}`, plan, spieler);
  for (const id of Object.keys(k.einteilung)) if (!buffIds.has(id)) errors.push(`${k.name}: einteilung.${id} gibt es nicht in buffs.json`);
  for (const id of buffIds) if (!(id in k.einteilung)) warnings.push(`${k.name}: einteilung.${id} fehlt`);
}

for (const r of raids) {
  const raid = read(`${r}.json`);
  const fl = new Set(raid.fluegel.map((f) => f.id));
  for (const b of raid.bosse) {
    if (!fl.has(b.fluegel)) errors.push(`${r}.json: ${b.name} hat unbekannten Flügel ${b.fluegel}`);
    if (!b.mechaniken?.length) warnings.push(`${r}.json: ${b.name} hat keine Mechaniken`);
  }
  for (const k of kader.kader) for (const id of Object.keys(k.totemsBoss || {}))
    if (!raid.bosse.some((b) => b.id === id)) errors.push(`${k.name}: totemsBoss.${id} ist kein Boss in ${r}.json`);
  for (const k of kader.kader) for (const id of Object.keys(k.taktik || {}))
    if (!raid.bosse.some((b) => b.id === id)) errors.push(`${k.name}: taktik.${id} ist kein Boss in ${r}.json`);
}

warnings.forEach((w) => console.warn("Warnung:", w));
errors.forEach((e) => console.error("Fehler:", e));
console.log(errors.length ? `${errors.length} Fehler` : "Daten ok");
process.exit(errors.length ? 1 : 0);

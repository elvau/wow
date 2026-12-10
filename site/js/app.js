/* Raid-Briefing – liest die Daten aus data/*.json und baut die Seite. */
(function () {
  "use strict";

  const KLASSENFARBE = {
    Krieger: "#C69B6D", Paladin: "#F48CBA", "Jäger": "#AAD372", Schurke: "#FFF468",
    Priester: "#FFFFFF", Schamane: "#0070DD", Magier: "#3FC7EB", Hexenmeister: "#8788EE", Druide: "#FF7C0A"
  };
  const HELLE_SCHRIFT = { Schamane: true };
  const ROLLE = { T: "Tank", H: "Heiler", D: "DPS" };
  const ROLLE_FELD = { T: "tank", H: "heal", D: "dps" };
  const TAGE = ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"];
  const REPO = "https://github.com/elvau/wow/blob/main/site/data/";

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* privat */ } }
  };

  let D = null;           // alle Daten
  let kaderId = null;     // aktueller Kader
  let ich = "";           // gewählter Charakter
  let fluegel = "alle";   // Filter Taktiken

  const kader = () => D.kader.kader.find((k) => k.id === kaderId) || D.kader.kader[0];
  const mitglieder = (k) => k.gruppen.flat();
  const ichSpieler = (k) => mitglieder(k).concat(k.ersatz || []).find((p) => p.name === ich);
  const nennt = (text, name) => !!name && !!text && text.indexOf(name) !== -1;

  function anbieter(k, b) {
    return mitglieder(k).filter((p) => b.klassen.includes(p.klasse) && (!b.specs || b.specs.includes(p.spec)));
  }

  function status(k, b) {
    const zuständig = (k.einteilung[b.id] || "").trim();
    const anzahl = anbieter(k, b).length;
    if (zuständig) return ["ok", "eingeteilt"];
    if (!anzahl) return b.optional ? ["opt", "nicht im Kader"] : ["miss", "fehlt im Kader"];
    return b.optional ? ["opt", "optional"] : ["open", "nicht eingeteilt"];
  }

  function nächsterRaid(k) {
    const tag = TAGE.indexOf(k.tag);
    const [h, m] = (k.uhrzeit || "20:00").split(":").map(Number);
    if (tag < 0 || isNaN(h)) return null;
    const jetzt = new Date();
    const t = new Date(jetzt);
    t.setHours(h, m || 0, 0, 0);
    let plus = (tag - jetzt.getDay() + 7) % 7;
    if (plus === 0 && t < jetzt) plus = 7;
    t.setDate(t.getDate() + plus);
    return t;
  }

  function countdown(t) {
    if (!t) return "";
    const ms = t - new Date();
    const h = Math.floor(ms / 36e5), m = Math.floor((ms % 36e5) / 6e4);
    if (h >= 48) return "in " + Math.floor(h / 24) + " Tagen";
    if (h >= 1) return "in " + h + " Std " + m + " Min";
    return "in " + m + " Min";
  }

  /* ---------- Bausteine ---------- */

  function spieler(p) {
    const farbe = KLASSENFARBE[p.klasse] || "#888";
    return '<div class="pl' + (p.name === ich ? " ich" : "") + '" style="background:' + farbe + ";color:" + (HELLE_SCHRIFT[p.klasse] ? "#fff" : "#111") + '" title="' + esc(p.klasse + " · " + p.spec + " · " + ROLLE[p.rolle]) + '">' +
      '<span class="rl" aria-label="' + esc(ROLLE[p.rolle]) + '">' + esc(p.rolle) + "</span>" +
      '<span class="nm">' + esc(p.name) + '</span><span class="sp">' + esc(p.spec) + "</span></div>";
  }

  function gruppenBuffs(k, gruppe, nr) {
    const totemListe = gruppe.filter((p) => (k.totems || {})[p.name]).flatMap((p) => Object.values(k.totems[p.name])
      .filter((t) => { const i = (D.buffs.totems || []).find((x) => x.de === t); return i && i.reichweite === "Gruppe"; })
      .map((t) => "<b>" + esc(kurz(t)) + "</b> (" + esc(p.name) + ")"));
    return totemListe.concat(D.buffs.buffs.filter((b) => b.kat === "gruppe" && !["mspring", "mtide"].includes(b.id)).map((b) => {
      const text = k.einteilung[b.id] || "";
      const wer = gruppe.filter((p) => nennt(text, p.name));
      return wer.length ? "<b>" + esc(b.de) + "</b> (" + esc(wer.map((p) => p.name).join(", ")) + ")" : "";
    }).filter(Boolean));
  }

  function zähle(k, kats) {
    const liste = D.buffs.buffs.filter((b) => kats.includes(b.kat) && !b.optional);
    const fehlt = liste.filter((b) => status(k, b)[0] === "miss").map((b) => b.de);
    const ok = liste.filter((b) => status(k, b)[0] === "ok").length;
    return { ok, gesamt: liste.length, fehlt };
  }

  /* ---------- Abschnitte ---------- */

  function kopf(k) {
    const raid = D.raid;
    $("#raidname").textContent = raid.name + " · " + raid.spieler + " Spieler";
    $("#title").textContent = k.name;
    zeit(k);
    document.title = k.name + " · Raid-Briefing";

    $("#kaderwahl").innerHTML = D.kader.kader.map((x) => '<button type="button" data-kader="' + esc(x.id) + '" aria-pressed="' + (x.id === k.id) + '">' + esc(x.name) + "</button>").join("");

    const alle = mitglieder(k).concat(k.ersatz || []).map((p) => p.name).sort((a, b) => a.localeCompare(b, "de"));
    $("#ich").innerHTML = '<option value="">– Charakter wählen –</option>' + alle.map((n) => '<option' + (n === ich ? " selected" : "") + ">" + esc(n) + "</option>").join("");

    const r = zähle(k, ["raid", "klasse", "gruppe"]);
    const d = zähle(k, ["boss", "tank"]);
    const roles = { T: 0, H: 0, D: 0 };
    mitglieder(k).forEach((p) => roles[p.rolle]++);
    $("#stats").innerHTML =
      stat(r.ok + "/" + r.gesamt, "Buffs eingeteilt", r.fehlt.length) +
      stat(d.ok + "/" + d.gesamt, "Debuffs eingeteilt", d.fehlt.length) +
      stat(roles.T + " · " + roles.H + " · " + roles.D, "Tanks · Heiler · DPS", 0) +
      (r.fehlt.length + d.fehlt.length ? stat(String(r.fehlt.length + d.fehlt.length), "fehlen im Kader: " + r.fehlt.concat(d.fehlt).join(", "), 1) : "");
  }
  function zeit(k) {
    const t = nächsterRaid(k);
    $("#when").textContent = k.tag + ", " + k.uhrzeit + " Uhr" + (t ? " · nächster Raid " + countdown(t) : "") + " · Stand " + D.kader.stand;
  }
  const stat = (zahl, text, schlecht) => '<div class="stat' + (schlecht ? " bad" : "") + '"><b>' + esc(zahl) + "</b><span>" + esc(text) + "</span></div>";

  function meins(k) {
    const p = ichSpieler(k);
    $("#nav-meins").hidden = !p;
    if (!p) return "";
    const gNr = k.gruppen.findIndex((g) => g.some((x) => x.name === p.name));
    const aufgaben = D.buffs.buffs.filter((b) => nennt(k.einteilung[b.id], p.name));
    const gruppe = gNr >= 0 ? gruppenBuffs(k, k.gruppen[gNr], gNr + 1) : [];
    const feld = ROLLE_FELD[p.rolle];
    const bossTipps = D.raid.bosse.filter((b) => b[feld]).map((b) => "<li><b>" + esc(b.name) + ":</b> " + esc(b[feld]) + "</li>").join("");
    return '<section class="band" id="meins"><div class="wrap"><h2>Meine Aufgaben</h2>' +
      '<p class="lead">' + esc(p.name) + " · " + esc(p.klasse) + " " + esc(p.spec) + " · " + esc(ROLLE[p.rolle]) + (gNr >= 0 ? " · Gruppe " + (gNr + 1) : " · Ersatzbank") + "</p>" +
      '<div class="mine">' +
      '<div class="card"><h3>Buffs und Debuffs von dir</h3>' + (aufgaben.length ? "<ul>" + aufgaben.map((b) => "<li><b>" + esc(b.de) + "</b>: " + esc(k.einteilung[b.id]) + "</li>").join("") + "</ul>" : '<p class="note">Keine feste Einteilung.</p>') + "</div>" +
      ((k.totems || {})[p.name] ? '<div class="card"><h3>Deine Totems</h3><ul>' + ELEMENTE.map(([id, lab]) => "<li><b>" + lab + ":</b> " + totemZelle(k.totems[p.name][id]) + "</li>").join("") + "</ul>" +
        D.raid.bosse.filter((b) => totemWechsel(k, b.id, p.name)).map((b) => '<p style="margin:10px 0 0"><b>' + esc(b.name) + "</b></p>" + totemWechsel(k, b.id, p.name)).join("") + "</div>" : "") +
      '<div class="card"><h3>Deine Gruppe bekommt</h3>' + (gruppe.length ? "<ul>" + gruppe.map((x) => "<li>" + x + "</li>").join("") + "</ul>" : '<p class="note">Keine Gruppenbuffs eingeteilt.</p>') + "</div>" +
      '<div class="card"><h3>Als ' + esc(ROLLE[p.rolle]) + " pro Boss</h3><ul>" + bossTipps + "</ul></div>" +
      "</div></div></section>";
  }

  function gruppen(k) {
    const hinweise = (k.hinweise || []).map((h) => '<div class="hint">' + esc(h) + "</div>").join("");
    return '<section class="band" id="gruppen"><div class="wrap"><h2>Gruppen</h2>' +
      '<p class="lead">Klassenfarben wie im Spiel. Unter jeder Gruppe steht, welche Gruppenbuffs sie bekommt.</p>' + hinweise +
      '<div class="groups">' + k.gruppen.map((g, i) => {
        const gb = gruppenBuffs(k, g, i + 1);
        return '<div class="card grp"><h3>Gruppe ' + (i + 1) + "</h3>" + g.map(spieler).join("") +
          (gb.length ? '<div class="gb">' + gb.join("<br>") + "</div>" : "") + "</div>";
      }).join("") + "</div>" +
      (k.ersatz && k.ersatz.length ? '<p class="bench"><b>Ersatz:</b> ' + k.ersatz.map((p) => esc(p.name) + " (" + esc(p.klasse) + " " + esc(p.spec) + ")").join(", ") + "</p>" : "") +
      "</div></section>";
  }

  function tabelle(k, kat) {
    const p = ichSpieler(k);
    const zeilen = D.buffs.buffs.filter((b) => b.kat === kat.id).map((b) => {
      const [cl, lab] = status(k, b);
      const n = anbieter(k, b).length;
      const meine = p && nennt(k.einteilung[b.id], p.name);
      return '<tr class="' + (meine ? "ich" : "") + '"><td><b>' + esc(b.de) + '</b><span class="en">' + esc(b.en) + "</span></td>" +
        '<td class="hide-s">' + esc(b.klassen.join(", ")) + (b.specs ? '<span class="en">' + esc(b.specs.join(", ")) + "</span>" : "") + "</td>" +
        "<td>" + esc(k.einteilung[b.id] || "–") + (b.hinweis ? '<span class="en">' + esc(b.hinweis) + "</span>" : "") + "</td>" +
        '<td><span class="chip ' + cl + '">' + esc(lab) + "</span>" + (n ? '<span class="en">' + n + " im Kader</span>" : "") + "</td></tr>";
    }).join("");
    return '<div class="cat"><h3>' + esc(kat.titel) + "</h3><p>" + esc(kat.text) + "</p>" +
      '<div class="card" style="padding:4px 8px;overflow-x:auto"><table><thead><tr><th>Buff</th><th class="hide-s">Klasse</th><th>Zuständig</th><th>Status</th></tr></thead><tbody>' + zeilen + "</tbody></table></div></div>";
  }

  function buffs(k) {
    const kats = D.buffs.kategorien;
    return '<section class="band" id="buffs"><div class="wrap"><h2>Buffs</h2>' +
      '<p class="lead">Wer welchen Buff gibt. Rot heißt: keine passende Klasse im Kader. Gelb heißt: möglich, aber niemand eingeteilt.</p>' +
      kats.filter((c) => ["raid", "klasse", "gruppe"].includes(c.id)).map((c) => tabelle(k, c)).join("") +
      '</div></section><section class="band" id="debuffs"><div class="wrap"><h2>Debuffs</h2>' +
      kats.filter((c) => ["boss", "tank"].includes(c.id)).map((c) => tabelle(k, c)).join("") +
      "</div></section>";
  }

  function taktiken(k) {
    const raid = D.raid;
    const p = ichSpieler(k);
    const meinFeld = p ? ROLLE_FELD[p.rolle] : "";
    const knöpfe = [{ id: "alle", name: "Alle" }].concat(raid.fluegel).map((f) => '<button type="button" data-fluegel="' + esc(f.id) + '" aria-pressed="' + (fluegel === f.id) + '">' + esc(f.name) + "</button>").join("");
    const liste = raid.bosse.map((b, i) => ({ b, i })).filter((x) => fluegel === "alle" || x.b.fluegel === fluegel);
    const rolle = (feld, titel, text) => text ? '<div class="role' + (feld === meinFeld ? " mine-role" : "") + '"><h4>' + titel + "</h4>" + esc(text) + "</div>" : "";
    const notiz = (k.taktik || {});
    return '<section class="band" id="taktiken"><div class="wrap"><h2>Taktiken ' + esc(raid.name) + "</h2>" +
      '<p class="lead">' + esc(raid.ablauf) + "</p>" +
      '<div class="card" style="margin-bottom:14px"><h3>Für alle Bosse</h3><ul>' + raid.allgemein.map((a) => "<li>" + esc(a) + "</li>").join("") + "</ul></div>" +
      '<div class="wings seg">' + knöpfe + "</div>" +
      liste.map(({ b, i }) => '<details class="card boss" id="boss-' + esc(b.id) + '"><summary><span class="num">' + (i + 1) + "</span><h3>" + esc(b.name) + '</h3><span class="k">' + esc(b.kurz) + "</span></summary>" +
        '<div class="bbody"><div><ul class="mech">' + b.mechaniken.map((m) => "<li><b>" + esc(m.name) + "</b>" + esc(m.tun) + "</li>").join("") + "</ul></div>" +
        '<div class="roles">' + (b.achtung ? '<div class="warn"><b>Achtung:</b> ' + esc(b.achtung) + "</div>" : "") +
        rolle("tank", "Tanks", b.tank) + rolle("heal", "Heiler", b.heal) + rolle("dps", "DPS", b.dps) +
        (totemWechsel(k, b.id) ? '<div class="role"><h4>Totems ' + esc(k.name) + "</h4>" + totemWechsel(k, b.id) + "</div>" : "") +
        (notiz[b.id] ? '<div class="role"><h4>Einteilung ' + esc(k.name) + "</h4>" + esc(notiz[b.id]) + "</div>" : "") +
        "</div></div></details>").join("") +
      '<p class="note">Quelle: ' + esc(raid.quelle).replace(/(https:\/\/\S+)/, '<a href="$1">$1</a>') + "</p>" +
      "</div></section>";
  }

  const ELEMENTE = [["erde", "Erde"], ["feuer", "Feuer"], ["wasser", "Wasser"], ["luft", "Luft"]];
  const totemInfo = (name) => (D.buffs.totems || []).find((t) => t.de === name);
  const kurz = (name) => { const t = totemInfo(name); return t && t.kurz ? t.kurz : name; };
  function totemZelle(name) {
    if (!name) return "–";
    const t = totemInfo(name);
    const rw = t ? t.reichweite : "";
    const cl = rw === "Raid" ? "ok" : rw === "Gruppe" ? "open" : "opt";
    return esc(kurz(name)) + (rw ? ' <span class="chip ' + cl + '">' + esc(rw) + "</span>" : "");
  }
  const gruppeVon = (k, name) => k.gruppen.findIndex((g) => g.some((p) => p.name === name)) + 1;
  function totemWechsel(k, bossId, nurName) {
    const w = (k.totemsBoss || {})[bossId];
    if (!w) return "";
    const zeilen = Object.keys(w).filter((n) => n !== "notiz" && (!nurName || n === nurName)).map((n) =>
      "<li><b>" + esc(n) + ":</b> " + ELEMENTE.filter(([id]) => w[n][id]).map(([id, lab]) => esc(lab) + " → " + esc(kurz(w[n][id]))).join(", ") + "</li>");
    if (!zeilen.length) return "";
    return "<ul>" + zeilen.join("") + "</ul>" + (w.notiz && !nurName ? '<p class="note">' + esc(w.notiz) + "</p>" : "");
  }

  function totems(k) {
    const plan = k.totems || {};
    const namen = Object.keys(plan);
    if (!namen.length && !(D.buffs.totems || []).length) return "";
    const p = ichSpieler(k);
    const zeilen = namen.map((n) => '<tr class="' + (p && p.name === n ? "ich" : "") + '"><td><b>' + esc(n) + '</b><span class="en">Gruppe ' + (gruppeVon(k, n) || "?") + "</span></td>" +
      ELEMENTE.map(([id]) => "<td>" + totemZelle(plan[n][id]) + "</td>").join("") + "</tr>").join("");
    const wechsel = D.raid.bosse.filter((b) => (k.totemsBoss || {})[b.id]).map((b) =>
      '<div class="card"><h3>' + esc(b.name) + "</h3>" + totemWechsel(k, b.id) + "</div>").join("");
    const katalog = ELEMENTE.map(([id, lab]) => '<div class="card"><h3>' + esc(lab) + '</h3><ul class="tl">' +
      D.buffs.totems.filter((t) => t.element === lab).map((t) => "<li>" + totemZelle(t.de) + '<span class="en">' + esc(t.wofuer) + "</span></li>").join("") + "</ul></div>").join("");
    return '<section class="band" id="totems"><div class="wrap"><h2>Totems</h2>' +
      '<p class="lead">Grün wirkt auf den ganzen Raid, gelb nur auf die eigene Gruppe. Gruppentotems stehen deshalb dort, wo sie gebraucht werden: Steinhaut bei den Tanks, Manaquelle bei Heilern und Castern.</p>' +
      '<div class="card" style="padding:4px 8px;overflow-x:auto"><table><thead><tr><th>Schamane</th><th>Erde</th><th>Feuer</th><th>Wasser</th><th>Luft</th></tr></thead><tbody>' + zeilen + "</tbody></table></div>" +
      (wechsel ? '<h3 style="margin:22px 0 8px">Wechsel pro Boss</h3><div class="mine">' + wechsel + "</div>" : "") +
      '<details class="card" style="margin-top:16px"><summary><b>Regeln und alle Totems</b></summary><ul>' + (D.buffs.totemRegeln || []).map((r) => "<li>" + esc(r) + "</li>").join("") + '</ul><div class="groups" style="margin-top:12px">' + katalog + "</div></details>" +
      "</div></section>";
  }

  function erinnerungen() {
    const e = D.erinnerungen;
    return '<section class="band" id="erinnerungen"><div class="wrap"><h2>Erinnerungen</h2><div class="two">' +
      '<div class="card"><h3>Vor dem Raid</h3><ul>' + e.vorher.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
      '<div class="card"><h3>Im Raid</h3><ul>' + e.imRaid.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
      "</div></div></section>";
  }

  function regeln() {
    const b = D.buffs;
    return '<section class="band" id="regeln"><div class="wrap"><h2>Forever-Regeln</h2>' +
      '<p class="lead">WoW Forever ist nicht Classic. ' + esc(b.quelle) + "</p><div class=\"two\">" +
      '<div class="card"><h3>Gibt es in Forever nicht</h3><ul>' + b.gibtEsNicht.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
      '<div class="card"><h3>Hilft nur noch dem Anwender</h3><ul>' + b.nurAnwender.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul></div>" +
      "</div></div></section>";
  }

  /* ---------- Ablauf ---------- */

  function render() {
    const k = kader();
    kopf(k);
    $("#app").innerHTML = meins(k) + gruppen(k) + buffs(k) + totems(k) + taktiken(k) + erinnerungen() + regeln();
    $("#foot").innerHTML = "Daten ändern: <a href=\"" + REPO + "kader.json\">kader.json</a> (Gruppen und Einteilung), " +
      "<a href=\"" + REPO + "buffs.json\">buffs.json</a> (Buff-Regeln), <a href=\"" + REPO + D.raid.id + ".json\">" + esc(D.raid.id) + ".json</a> (Taktiken), " +
      "<a href=\"" + REPO + "erinnerungen.json\">erinnerungen.json</a>. Stand Buffdaten " + esc(D.buffs.stand) + ".";
  }

  document.addEventListener("click", (e) => {
    const kb = e.target.closest("[data-kader]");
    if (kb) { kaderId = kb.dataset.kader; store.set("rb-kader", kaderId); history.replaceState(null, "", "#" + kaderId); if (!ichSpieler(kader())) ich = ""; render(); return; }
    const fb = e.target.closest("[data-fluegel]");
    if (fb) { fluegel = fb.dataset.fluegel; render(); document.getElementById("taktiken").scrollIntoView(); }
  });
  $("#ich").addEventListener("change", (e) => { ich = e.target.value; store.set("rb-ich", ich); render(); if (ich) document.getElementById("meins").scrollIntoView({ behavior: "smooth" }); });

  async function laden(datei) {
    const r = await fetch("data/" + datei, { cache: "no-cache" });
    if (!r.ok) throw new Error(datei + ": " + r.status);
    return r.json();
  }

  Promise.all([laden("kader.json"), laden("buffs.json"), laden("erinnerungen.json")])
    .then(async ([kaderDaten, buffDaten, erinnerungDaten]) => {
      const raidId = kaderDaten.kader[0].raid;
      D = { kader: kaderDaten, buffs: buffDaten, erinnerungen: erinnerungDaten, raid: await laden(raidId + ".json") };
      const hash = location.hash.slice(1);
      const ids = D.kader.kader.map((k) => k.id);
      kaderId = ids.includes(hash) ? hash : (ids.includes(store.get("rb-kader")) ? store.get("rb-kader") : ids[0]);
      ich = store.get("rb-ich") || "";
      if (!ichSpieler(kader())) ich = "";
      render();
      setInterval(() => zeit(kader()), 60000);
    })
    .catch((err) => {
      $("#app").innerHTML = '<div class="band"><div class="wrap"><p class="warn">Daten konnten nicht geladen werden (' + esc(err.message) + "). Die Seite muss über einen Webserver laufen, z. B. GitHub Pages oder <code>npx serve site</code>.</p></div></div>";
    });
})();

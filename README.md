# Raid-Briefing WoW Forever

Eine Seite für unsere zwei 20er Kader (Raid Imba, Raid Lilly): Gruppen, Buff- und Debuff-Einteilung, Taktiken für Hyjal Summit und Erinnerungen. Wer oben bei **Ich bin** seinen Charakter wählt, sieht nur seine Aufgaben.

## Einteilung ändern (Raidleitung)

Alles steht in `site/data/`. Datei auf GitHub öffnen, Stift-Symbol, ändern, speichern. Die Seite aktualisiert sich nach etwa einer Minute.

| Datei | Inhalt |
|-------|--------|
| `kader.json` | Gruppen, Ersatz, Raidtag, Uhrzeit und wer welchen Buff gibt (`einteilung`). Pro Boss eigene Notizen unter `taktik`, z. B. `"kathris": "Kicks: Quisby, Jigen, Celeyne"` |
| `buffs.json` | Welche Buffs es in WoW Forever gibt und wie sie wirken |
| `hyjal.json` | Bosstaktiken |
| `erinnerungen.json` | Checklisten vor und im Raid |

Spieler stehen so drin: `{ "name": "elvau", "klasse": "Schamane", "spec": "Verstärkung", "rolle": "D" }` (Rolle `T`, `H` oder `D`). In der `einteilung` den Charakternamen genau so schreiben wie in den Gruppen, dann erscheint der Buff bei **Ich bin** und unter der richtigen Gruppe.

Nach dem Speichern prüft GitHub die Daten automatisch (Action "Daten prüfen"). Ist sie rot, steht im Log, welche Zeile falsch ist.

## Lokal ansehen

```bash
npx serve site
node scripts/validate.mjs
```

## Weiterentwickeln mit GSD

Das Repo nutzt [GSD Core](https://github.com/open-gsd/gsd-core) für Claude Code. Planung liegt in `.planning/` (Projekt, Anforderungen, Roadmap, Stand). In Claude Code im Repo:

- `/gsd-progress` – wo stehen wir
- `/gsd-discuss-phase` und `/gsd-plan-phase` – nächste Phase planen
- `/gsd-quick` – kleine Änderung schnell umsetzen

Wer GSD lokal frisch braucht: `npx @opengsd/gsd-core@latest --claude --local`.

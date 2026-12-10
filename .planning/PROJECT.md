# Raid-Briefing WoW Forever

## What This Is

Eine statische Webseite für unsere zwei 20er Raidkader (Raid Imba und Raid Lilly) in WoW Forever. Jeder Raider sieht auf einen Blick Gruppen, Buff- und Debuff-Einteilung, Bosstaktiken und Erinnerungen, und kann sich seinen Charakter auswählen, um nur seine Aufgaben zu sehen. Kein Anmelder: die Anmeldung läuft über raid-helper.

## Core Value

Jeder Raider findet vor dem Pull in unter einer Minute heraus, was er buffen muss und was er bei welchem Boss tun soll, und alles stimmt für WoW Forever (nicht Classic).

## Requirements

### Validated

(None yet — ship to validate)

### Active

Siehe `.planning/REQUIREMENTS.md`.

### Out of Scope

- Anmeldung, Teilnehmerverwaltung — läuft über raid-helper.xyz; Kader werden pro Raid einzeln angemeldet.
- Bearbeiten im Browser mit Login — zu viel Aufwand für zwei Kader; Daten werden als JSON im Repo gepflegt.
- Classic-Buffs und -Taktiken — WoW Forever hat eigene Regeln; nur belegte Forever-Daten verwenden.

## Context

- WoW Forever: Stufe-60-Spiel auf eigener Basis (Client 1.60.1), Start 4.11.2026. Raids seit 9.12.2026: Barrow Deeps (10er), Hyjal Summit (20er, 13 Bosse), Onyxia (40er).
- Viele Buffs sind raidweit, einige Classic-Fähigkeiten fehlen (z. B. Segen der Rettung). Mondkin-Aura und Rudelführer sind derselbe Buff. Details: `.planning/research/WOW-FOREVER.md`.
- Kaderdaten stammen aus dem raid-helper-Raidplan 1574512119775371410 (Gruppen 1–4 Imba, 6–9 Lilly; auf der Seite als Gruppe 1–4 je Kader).
- Erste Version entstand als einzelne HTML-Datei ohne GSD; sie mischte Classic-Wissen ein und wird durch dieses Repo ersetzt.
- Raidleitung: Dani (elvau, Verstärkungs-Schamane, Raid Lilly). Discord "Rock Solid Forever", Donnerstag 20:00.

## Constraints

- **Tech stack**: Reines HTML, CSS und JavaScript ohne Build-Schritt — leicht zu pflegen, läuft auf GitHub Pages.
- **Daten**: Alle Inhalte in `site/data/*.json` — Raidleiter ändern Einteilungen direkt auf GitHub, ohne Code anzufassen.
- **Sprache**: Deutsch, Boss- und Fähigkeitsnamen auf Englisch wie im Spiel.
- **Korrektheit**: Buffregeln nur aus Forever-Quellen (Wowhead Forever, Blizzard-Hotfixes) oder Danis Erfahrung im Spiel.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Statische Seite + JSON statt Datenbank | Zwei Kader, wöchentliche Änderungen, kostenlos auf GitHub Pages | — Pending |
| Mondkin-Aura und Rudelführer als ein Buff ("crit") | Wowhead Forever: beide 3 % Krit allgemein; Dani bestätigt | ✓ Good |
| Segen der Rettung, Licht, Refugium, Fluch der Schatten entfernt | Nicht in der Forever-Datenbank, Dani bestätigt Rettung | ✓ Good |
| Schattenwirken, Verb. Versengen, Sturmschlag nicht als Raid-Debuff | Wirken in Forever nur für den Anwender | ✓ Good |
| Hyjal-Taktiken aus Progress-Video (Shindigg) | Einzige Quelle mit echten Kills (9.12.2026) | ⚠️ Revisit nach eigenen Kills |
| "Ich bin"-Auswahl statt Login | Persönliche Sicht ohne Konten, gespeichert im Browser | — Pending |

---
*Last updated: 2026-12-10 after initialization*

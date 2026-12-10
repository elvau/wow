# 01-01 Summary: Datenmodell und Forever-Regeln

**Status:** Complete · 2026-12-10

## Was gebaut wurde

- `site/data/kader.json`: Raid Imba und Raid Lilly aus dem raid-helper-Plan übernommen, Gruppen 6–9 von Lilly auf 1–4 umgestellt, Einteilung bereinigt (Rettung raus, Krit-Buff zusammengelegt, Flammenzunge als "nicht nötig" weil Windzorn läuft).
- `site/data/buffs.json`: 35 Einträge in 5 Kategorien, plus Listen "gibt es nicht" und "nur Anwender".
- `site/data/hyjal.json`: 13 Bosse mit Flügeln, Mechaniken, Rollen und Achtung-Hinweisen aus dem Progress-Video.
- `site/data/erinnerungen.json`
- `scripts/validate.mjs`: prüft Klassen, Rollen, Buff-IDs, Gruppengröße, Bosse.

## Abweichungen

- Ursprünglich geplant: Taktiken aus Datamining. Ersetzt durch Video mit echten Kills (Danis Hinweis).

## Verifikation

`node scripts/validate.mjs` → "Daten ok"
